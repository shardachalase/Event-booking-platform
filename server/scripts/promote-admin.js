const dotenv = require('dotenv');
const mongoose = require('mongoose');
const path = require('path');
const User = require('../models/User');

dotenv.config({ path: path.join(__dirname, '..', '.env.local') });
dotenv.config({ path: path.join(__dirname, '..', '.env') });

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const email = process.argv[2]?.trim().toLowerCase();

const promoteAdmin = async () => {
    if (!email || !emailPattern.test(email)) {
        console.error('Usage: npm run promote-admin -- <existing-account-email>');
        process.exitCode = 1;
        return;
    }

    try {
        const mongoUri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/eventora';
        await mongoose.connect(mongoUri, { serverSelectionTimeoutMS: 10000 });

        const user = await User.findOneAndUpdate(
            { email },
            { $set: { role: 'admin' } },
            { new: true, runValidators: true }
        );
        if (!user) {
            console.error('No account was found with that email. Register the account before promoting it.');
            process.exitCode = 1;
            return;
        }

        console.log('Administrator role granted to the existing account.');
    } catch (error) {
        if (error.name === 'MongoServerSelectionError') {
            console.error('MongoDB is unreachable. Check MONGO_URI and Atlas Network Access.');
        } else {
            console.error(`Admin promotion failed: ${error.message}`);
        }
        process.exitCode = 1;
    } finally {
        if (mongoose.connection.readyState !== 0) {
            await mongoose.disconnect();
        }
    }
};

promoteAdmin();
