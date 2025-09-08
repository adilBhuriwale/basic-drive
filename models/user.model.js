const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true,
        lowercase: true,
        trim: true,
        minLength: [3, 'Username must be at least 3 characters long'],
        isUnique: true
    },
    email: {
        type: String,
        required: true,
        lowercase: true,
        trim: true,
        isUnique: true,
        minLength: [13, 'Email must be at least 13 characters long']
    },
    password: {
        type: String,
        trim: true,
        minLength: [8, 'Password must be at least 8 characters long'],
        required: true,
        
    }
});

mongoose.model('User', userSchema);
module.exports = mongoose.model('User', userSchema);