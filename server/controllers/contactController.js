const ContactMessage = require('../models/ContactMessage');

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

exports.createContactMessage = async (req, res) => {
    const { name, email, subject, message } = req.body || {};
    const values = [name, email, subject, message];
    if (values.some(value => typeof value !== 'string')) {
        return res.status(400).json({ message: 'Please complete all contact fields.' });
    }

    const contact = {
        name: name.trim(),
        email: email.trim().toLowerCase(),
        subject: subject.trim(),
        message: message.trim()
    };

    if (contact.name.length < 2 || contact.name.length > 80) {
        return res.status(400).json({ message: 'Name must be between 2 and 80 characters.' });
    }
    if (contact.email.length > 254 || !emailPattern.test(contact.email)) {
        return res.status(400).json({ message: 'Please enter a valid email address.' });
    }
    if (contact.subject.length < 3 || contact.subject.length > 120) {
        return res.status(400).json({ message: 'Subject must be between 3 and 120 characters.' });
    }
    if (contact.message.length < 10 || contact.message.length > 2000) {
        return res.status(400).json({ message: 'Message must be between 10 and 2000 characters.' });
    }

    try {
        await ContactMessage.create(contact);
        res.status(201).json({ message: 'Your message has been received. The event team will review your inquiry.' });
    } catch (error) {
        console.error('Contact message submission failed:', error);
        const statusCode = error.name === 'ValidationError' ? 400 : 500;
        res.status(statusCode).json({
            message: statusCode === 400 ? 'Please check the contact details and try again.' : 'Unable to save your message right now.'
        });
    }
};

exports.getContactMessages = async (req, res) => {
    try {
        const messages = await ContactMessage.find().sort({ createdAt: -1 }).limit(100).lean();
        res.json(messages);
    } catch (error) {
        console.error('Contact message retrieval failed:', error);
        res.status(500).json({ message: 'Unable to load contact messages right now.' });
    }
};
