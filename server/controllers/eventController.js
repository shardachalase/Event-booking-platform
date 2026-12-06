const Event = require('../models/Event');
const mongoose = require('mongoose');

exports.getEvents = async (req, res) => {
    try {
        const filters = {};
        if (req.query.category) filters.category = req.query.category;
        if (typeof req.query.search === 'string' && req.query.search.trim()) {
            const search = req.query.search.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
            filters.title = { $regex: search, $options: 'i' };
        }

        const events = await Event.find(filters).populate('createdBy', 'name email');
        res.json(events);
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
};

exports.getEventById = async (req, res) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(404).json({ message: 'Event not found' });
        }
        const event = await Event.findById(req.params.id).populate('createdBy', 'name email');
        if (!event) return res.status(404).json({ message: 'Event not found' });
        res.json(event);
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
};

exports.createEvent = async (req, res) => {
    try {
        const { title, description, date, location, category, totalSeats, ticketPrice, image } = req.body || {};
        const seats = Number(totalSeats);
        const price = ticketPrice === undefined || ticketPrice === '' ? 0 : Number(ticketPrice);
        if (!Number.isInteger(seats) || seats < 1 || !Number.isFinite(price) || price < 0) {
            return res.status(400).json({ message: 'Total seats must be a positive whole number and ticket price cannot be negative' });
        }

        const event = await Event.create({
            title,
            description,
            date,
            location,
            category,
            totalSeats: seats,
            availableSeats: seats,
            ticketPrice: price,
            image: image || '',
            createdBy: req.user.id
        });
        res.status(201).json(event);
    } catch (error) {
        const statusCode = ['ValidationError', 'CastError'].includes(error.name) ? 400 : 500;
        res.status(statusCode).json({ message: statusCode === 400 ? error.message : 'Server Error' });
    }
};

exports.updateEvent = async (req, res) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(404).json({ message: 'Event not found' });
        }
        const updates = req.body && typeof req.body === 'object' && !Array.isArray(req.body) ? req.body : {};
        const editableFields = ['title', 'description', 'date', 'location', 'category', 'ticketPrice', 'image'];
        const requestedFields = Object.keys(updates);
        if (requestedFields.some(field => !editableFields.includes(field))) {
            return res.status(400).json({ message: 'One or more event fields cannot be updated' });
        }
        if (requestedFields.length === 0) {
            return res.status(400).json({ message: 'At least one editable event field is required' });
        }
        if (Object.prototype.hasOwnProperty.call(updates, 'ticketPrice')) {
            const rawPrice = updates.ticketPrice;
            const price = typeof rawPrice === 'number' || typeof rawPrice === 'string' && rawPrice.trim()
                ? Number(rawPrice)
                : NaN;
            if (!Number.isFinite(price) || price < 0) {
                return res.status(400).json({ message: 'Ticket price must be a non-negative number' });
            }
            updates.ticketPrice = price;
        }

        const event = await Event.findByIdAndUpdate(
            req.params.id,
            { $set: updates },
            { new: true, runValidators: true }
        );
        if (!event) return res.status(404).json({ message: 'Event not found' });
        res.json(event);
    } catch (error) {
        const statusCode = ['ValidationError', 'CastError'].includes(error.name) ? 400 : 500;
        res.status(statusCode).json({ message: statusCode === 400 ? error.message : 'Server Error' });
    }
};

exports.deleteEvent = async (req, res) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(404).json({ message: 'Event not found' });
        }
        const event = await Event.findByIdAndDelete(req.params.id);
        if (!event) return res.status(404).json({ message: 'Event not found' });
        res.json({ message: 'Event deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
};
