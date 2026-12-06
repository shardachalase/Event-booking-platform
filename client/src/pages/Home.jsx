import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../utils/axios';
import { FaCalendarAlt, FaMapMarkerAlt, FaSearch, FaRegClock, FaTicketAlt, FaShieldAlt } from 'react-icons/fa';

const initialContactForm = { name: '', email: '', subject: '', message: '' };

const Home = () => {
    const [search, setSearch] = useState('');
    const [events, setEvents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [reloadKey, setReloadKey] = useState(0);
    const [contactForm, setContactForm] = useState(initialContactForm);
    const [contactSubmitting, setContactSubmitting] = useState(false);
    const [contactError, setContactError] = useState('');
    const [contactSuccess, setContactSuccess] = useState('');

    useEffect(() => {
        const controller = new AbortController();
        setLoading(true);
        setError('');

        const timeoutId = setTimeout(() => {
            api.get('/events', {
                params: { search: search.trim() },
                signal: controller.signal,
            }).then(({ data }) => {
                if (!Array.isArray(data)) throw new Error('Invalid event response');
                setEvents(data);
            }).catch((requestError) => {
                if (requestError.code !== 'ERR_CANCELED') {
                    console.error('Error fetching events:', requestError);
                    setError('Unable to load events. Check the backend and MongoDB connection, then try again.');
                }
            }).finally(() => {
                if (!controller.signal.aborted) setLoading(false);
            });
        }, 300);

        return () => {
            clearTimeout(timeoutId);
            controller.abort();
        };
    }, [search, reloadKey]);

    const handleContactSubmit = async (event) => {
        event.preventDefault();
        setContactSubmitting(true);
        setContactError('');
        setContactSuccess('');

        try {
            const { data } = await api.post('/contact', contactForm);
            setContactSuccess(data.message);
            setContactForm(initialContactForm);
        } catch (requestError) {
            setContactError(requestError.response?.data?.message || 'Unable to send your message. Check the backend and database connection, then try again.');
        } finally {
            setContactSubmitting(false);
        }
    };

    const handleContactChange = (event) => {
        const { name, value } = event.target;
        setContactForm((current) => ({ ...current, [name]: value }));
    };

    return (
        <div className="flex flex-col min-h-screen">
            {/* Hero Section */}
            <div className="relative bg-black text-white rounded-3xl overflow-hidden mb-12 shadow-2xl">
                <div className="absolute inset-0 opacity-40 bg-[url('https://images.unsplash.com/photo-1459749411175-04bf5292ceea?q=80&w=3000&auto=format&fit=crop')] bg-cover bg-center"></div>
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-transparent"></div>
                <div className="relative p-10 md:p-20 text-center flex flex-col items-center z-10">
                    <span className="bg-white/20 text-white backdrop-blur-md px-4 py-1.5 rounded-full text-xs font-bold tracking-widest uppercase mb-6 border border-white/20">Discover experiences worth sharing</span>
                    <h1 className="text-5xl md:text-7xl font-black mb-6 leading-tight tracking-tight drop-shadow-lg">
                        Find Your Next <br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-200 to-gray-500">Unforgettable</span> Experience
                    </h1>
                    <p className="text-gray-300 text-lg md:text-xl mb-10 max-w-2xl mx-auto font-light leading-relaxed">
                        Discover events, request tickets, and keep every booking in one place. Find your next memorable experience with Eventora.
                    </p>

                    <div className="w-full max-w-2xl mx-auto relative flex items-center shadow-2xl group">
                        <FaSearch className="absolute left-6 text-gray-500 text-xl group-focus-within:text-black transition-colors" />
                        <input
                            type="text"
                            placeholder="Search events by title..."
                            className="w-full pl-16 pr-6 py-5 rounded-full text-lg text-black bg-white/95 backdrop-blur-sm border-2 border-transparent focus:border-gray-500 focus:outline-none transition-all placeholder-gray-400 font-medium"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>
                </div>
            </div>

            {/* Why Choose Us / Features row */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16 px-4">
                <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center text-center hover:-translate-y-1 transition duration-300">
                    <div className="w-16 h-16 bg-gray-900 text-white rounded-2xl flex items-center justify-center text-2xl mb-6 shadow-md shadow-gray-200/50">
                        <FaRegClock />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3">Discover Events</h3>
                    <p className="text-gray-500 text-sm leading-relaxed">Search upcoming events by title, review the details, and request a booking.</p>
                </div>
                <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center text-center hover:-translate-y-1 transition duration-300">
                    <div className="w-16 h-16 bg-gray-900 text-white rounded-2xl flex items-center justify-center text-2xl mb-6 shadow-md shadow-gray-200/50">
                        <FaTicketAlt />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3">Easy Booking</h3>
                    <p className="text-gray-500 text-sm leading-relaxed">Request tickets and follow booking status from your personal dashboard.</p>
                </div>
                <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center text-center hover:-translate-y-1 transition duration-300">
                    <div className="w-16 h-16 bg-gray-900 text-white rounded-2xl flex items-center justify-center text-2xl mb-6 shadow-md shadow-gray-200/50">
                        <FaShieldAlt />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3">Event Management</h3>
                    <p className="text-gray-500 text-sm leading-relaxed">Organizers can publish events and review booking requests from one dashboard.</p>
                </div>
            </div>

            <div id="events" className="flex items-center justify-between mb-8 px-2 border-b border-gray-200 pb-4">
                <h2 className="text-3xl font-extrabold text-gray-900">Upcoming Events</h2>
                <div className="text-gray-500 font-medium">{events.length} results found</div>
            </div>

            {loading ? (
                <div className="text-center py-20 text-xl font-semibold text-gray-600">Loading events...</div>
            ) : error ? (
                <div role="alert" className="text-center py-20">
                    <p className="text-xl text-red-600 mb-4">{error}</p>
                    <button onClick={() => setReloadKey((key) => key + 1)} className="bg-gray-900 text-white px-5 py-2 rounded-lg font-semibold hover:bg-black transition">
                        Try again
                    </button>
                </div>
            ) : events.length === 0 ? (
                <div className="text-center py-20 text-xl text-gray-500">No events found matching your search.</div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {events.map(event => (
                        <div key={event._id} className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition flex flex-col">
                            <div className="h-48 bg-gray-200 overflow-hidden relative">
                                {event.image ? (
                                    <img src={event.image} alt={event.title} className="w-full h-full object-cover" />
                                ) : (
                                    <div className="w-full h-full flex items-center justify-center bg-gray-200 text-gray-600 font-bold text-2xl">
                                        {event.category || 'Event'}
                                    </div>
                                )}
                                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-bold shadow-sm">
                                    {event.ticketPrice === 0 ? <span className="text-green-600">FREE</span> : <span className="text-gray-900">₹{event.ticketPrice}</span>}
                                </div>
                            </div>
                            <div className="p-6 flex-grow flex flex-col">
                                <div className="text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">{event.category}</div>
                                <h2 className="text-xl font-bold text-gray-800 mb-3">{event.title}</h2>
                                <div className="flex flex-col gap-2 mb-4 text-gray-600 text-sm">
                                    <div className="flex items-center gap-2">
                                        <FaCalendarAlt className="text-gray-400" />
                                        <span>{new Date(event.date).toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <FaMapMarkerAlt className="text-gray-400" />
                                        <span>{event.location}</span>
                                    </div>
                                </div>
                                <div className="mt-auto">
                                    <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
                                        <div className="bg-gray-700 h-2 rounded-full" style={{ width: `${(event.availableSeats / event.totalSeats) * 100}%` }}></div>
                                    </div>
                                    <p className="text-xs text-gray-500 mb-4">{event.availableSeats} of {event.totalSeats} seats remaining</p>
                                    <Link to={`/events/${event._id}`} className="block w-full text-center bg-gray-100 hover:bg-gray-200 text-gray-900 font-semibold py-2 rounded-lg transition">
                                        View Details
                                    </Link>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            <section id="contact" className="mt-20 mb-16 grid grid-cols-1 lg:grid-cols-2 gap-10 bg-white rounded-2xl shadow-sm border border-gray-100 p-8 md:p-12">
                <div>
                    <p className="text-sm font-bold uppercase tracking-widest text-gray-500 mb-3">Contact</p>
                    <h2 className="text-3xl font-extrabold text-gray-900 mb-4">Let’s make your next event memorable</h2>
                    <p className="text-gray-600 leading-relaxed">
                        Have a question about an event or want to work with us? Send a message and our team will review your inquiry.
                    </p>
                </div>
                <form onSubmit={handleContactSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <label className="block text-sm font-semibold text-gray-700">
                            Name
                            <input
                                name="name"
                                type="text"
                                autoComplete="name"
                                minLength={2}
                                maxLength={80}
                                required
                                value={contactForm.name}
                                onChange={handleContactChange}
                                className="mt-1 w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-gray-700 outline-none"
                            />
                        </label>
                        <label className="block text-sm font-semibold text-gray-700">
                            Email
                            <input
                                name="email"
                                type="email"
                                autoComplete="email"
                                maxLength={254}
                                required
                                value={contactForm.email}
                                onChange={handleContactChange}
                                className="mt-1 w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-gray-700 outline-none"
                            />
                        </label>
                    </div>
                    <label className="block text-sm font-semibold text-gray-700">
                        Subject
                        <input
                            name="subject"
                            type="text"
                            minLength={3}
                            maxLength={120}
                            required
                            value={contactForm.subject}
                            onChange={handleContactChange}
                            className="mt-1 w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-gray-700 outline-none"
                        />
                    </label>
                    <label className="block text-sm font-semibold text-gray-700">
                        Message
                        <textarea
                            name="message"
                            minLength={10}
                            maxLength={2000}
                            rows={5}
                            required
                            value={contactForm.message}
                            onChange={handleContactChange}
                            className="mt-1 w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-gray-700 outline-none resize-y"
                        />
                    </label>
                    {contactError && <p role="alert" className="text-sm text-red-600">{contactError}</p>}
                    {contactSuccess && <p role="status" className="text-sm text-green-700">{contactSuccess}</p>}
                    <button
                        type="submit"
                        disabled={contactSubmitting}
                        className="bg-gray-900 text-white font-bold px-6 py-3 rounded-lg hover:bg-black disabled:opacity-60 transition"
                    >
                        {contactSubmitting ? 'Sending...' : 'Send message'}
                    </button>
                </form>
            </section>

            {/* Footer Section */}
            <footer className="mt-auto pt-16 pb-8 border-t border-gray-200 text-center">
                <div className="flex justify-center items-center gap-2 mb-4">
                    <FaTicketAlt className="text-gray-800 text-2xl" />
                    <span className="text-xl font-bold text-gray-900">Eventora</span>
                </div>
                <p className="text-gray-500 text-sm mb-6 max-w-md mx-auto">
                    Discover events, manage bookings, and connect with organizers on Eventora.
                </p>
                <div className="text-xs text-gray-400 font-medium uppercase tracking-wider">
                    &copy; {new Date().getFullYear()} Eventora Platform. All rights reserved.
                </div>
            </footer>
        </div>
    );
};

export default Home;
