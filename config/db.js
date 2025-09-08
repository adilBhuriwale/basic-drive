const mongoose = require('mongoose');

function connectDB() {
    mongoose.connect(process.env.MONGO_URL).then(()=> {
        console.log('connected to database')
    })
}

module.exports = connectDB;
