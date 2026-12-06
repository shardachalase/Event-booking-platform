const Booking = require('../models/Booking');
const Event = require('../models/Event');
const mongoose = require('mongoose');

exports.bookEvent = async (req, res) => {
    try {
        const eventId = req.body?.eventId;
        if (!mongoose.isValidObjectId(eventId)) {
            return res.status(400).json({ message: 'A valid event ID is required' });
        }

        const event = await Event.findById(eventId);
        if (!event) return res.status(404).json({ message: 'Event not found' });
        if (event.availableSeats <= 0) return res.status(400).json({ message: 'No seats available' });

        const existingBooking = await Booking.findOne({
            userId: req.user.id,
            eventId,
            status: { $ne: 'cancelled' }
        });
        if (existingBooking) {
            return res.status(400).json({ message: 'Already booked or pending' });
        }

        const booking = await Booking.create({
            userId: req.user.id,
            eventId,
            status: 'pending',
            paymentStatus: 'not_paid',
            amount: event.ticketPrice
        });

        res.status(201).json({ message: 'Booking request submitted', booking });
    } catch (error) {
        console.error('Booking request failed:', error);
        res.status(500).json({ message: 'Unable to submit the booking request right now.' });
    }
};

exports.confirmBooking = async (req, res) => {
    let reservedEventId;
    try {
        const paymentStatus = req.body?.paymentStatus ?? 'not_paid';
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({ message: 'A valid booking ID is required' });
        }
        if (!['paid', 'not_paid'].includes(paymentStatus)) {
            return res.status(400).json({ message: 'Invalid payment status' });
        }

        const booking = await Booking.findById(req.params.id);
        if (!booking) return res.status(404).json({ message: 'Booking not found' });
        if (booking.status !== 'pending') {
            return res.status(400).json({ message: 'Only pending bookings can be confirmed' });
        }

        const event = await Event.findOneAndUpdate(
            { _id: booking.eventId, availableSeats: { $gt: 0 } },
            { $inc: { availableSeats: -1 } },
            { new: true }
        );
        if (!event) {
            return res.status(400).json({ message: 'No seats available to confirm this booking' });
        }
        reservedEventId = event._id;

        const confirmedBooking = await Booking.findOneAndUpdate(
            { _id: booking._id, status: 'pending' },
            { $set: { status: 'confirmed', paymentStatus } },
            { new: true }
        );
        if (!confirmedBooking) {
            await Event.updateOne({ _id: event._id }, { $inc: { availableSeats: 1 } });
            reservedEventId = null;
            return res.status(409).json({ message: 'Booking has already been processed' });
        }

        reservedEventId = null;
        await confirmedBooking.populate('userId');
        await confirmedBooking.populate('eventId');
        res.json({ message: 'Booking confirmed successfully', booking: confirmedBooking });
    } catch (error) {
        if (reservedEventId) {
            try {
                await Event.updateOne({ _id: reservedEventId }, { $inc: { availableSeats: 1 } });
            } catch (rollbackError) {
                console.error('Failed to restore event seat after booking confirmation error:', rollbackError);
            }
        }
        console.error('Booking confirmation failed:', error);
        res.status(500).json({ message: 'Server Error' });
    }
};

exports.getMyBookings = async (req, res) => {
    try {
        const bookings = req.user.role === 'admin'
            ? await Booking.find().populate('eventId').populate('userId', 'name email').sort({ createdAt: -1 })
            : await Booking.find({ userId: req.user.id }).populate('eventId').sort({ createdAt: -1 });
        res.json(bookings);
    } catch (error) {
        console.error('Booking list retrieval failed:', error);
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
};

exports.cancelBooking = async (req, res) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({ message: 'A valid booking ID is required' });
        }

        const booking = await Booking.findById(req.params.id);
        if (!booking) return res.status(404).json({ message: 'Booking not found' });
        if (booking.userId.toString() !== req.user.id && req.user.role !== 'admin') {
            return res.status(403).json({ message: 'Not authorized' });
        }
        if (booking.status === 'cancelled') return res.status(400).json({ message: 'Already cancelled' });

        const cancelledBooking = await Booking.findOneAndUpdate(
            { _id: booking._id, status: booking.status },
            { $set: { status: 'cancelled' } },
            { new: false }
        );
        if (!cancelledBooking) {
            return res.status(409).json({ message: 'Booking has already been processed' });
        }

        if (cancelledBooking.status === 'confirmed') {
            await Event.updateOne(
                { _id: cancelledBooking.eventId },
                { $inc: { availableSeats: 1 } }
            );
        }

        res.json({ message: 'Booking cancelled successfully' });
    } catch (error) {
        console.error('Booking cancellation failed:', error);
        res.status(500).json({ message: 'Server Error' });
    }
};
