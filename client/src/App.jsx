import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import EventDetail from './pages/EventDetail';

const DemoOnlyNotice = () => (
    <div className="max-w-xl mx-auto mt-16 bg-white p-8 rounded-xl shadow-lg border border-gray-100 text-center">
        <p className="text-sm font-bold uppercase tracking-widest text-gray-500 mb-3">Browse-only demo</p>
        <h1 className="text-3xl font-extrabold text-gray-900 mb-3">Accounts and bookings are disabled</h1>
        <p className="text-gray-600 mb-6">Explore the sample event listings and details. This demo does not use a database.</p>
        <Link to="/" className="inline-block bg-gray-900 text-white font-semibold px-5 py-3 rounded-lg hover:bg-black transition">
            Browse events
        </Link>
    </div>
);

function App() {
    return (
        <Router>
            <div className="min-h-screen bg-gray-50 flex flex-col">
                <Navbar />
                <main className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 py-8">
                    <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/events/:id" element={<EventDetail />} />
                        <Route path="/login" element={<DemoOnlyNotice />} />
                        <Route path="/register" element={<DemoOnlyNotice />} />
                        <Route path="/dashboard" element={<DemoOnlyNotice />} />
                        <Route path="/admin" element={<DemoOnlyNotice />} />
                        <Route path="/payment-success" element={<DemoOnlyNotice />} />
                        <Route path="/payment-failed" element={<DemoOnlyNotice />} />
                        <Route path="*" element={<h1 className="text-3xl font-bold text-center mt-20">404 - Page Not Found</h1>} />
                    </Routes>
                </main>
            </div>
        </Router>
    );
}

export default App;
