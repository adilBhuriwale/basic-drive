const dotenv = require('dotenv');
dotenv.config();
const express = require('express');
const app = express();
const userRouter = require('./routes/user.routes');
const cookieParser = require('cookie-parser');
const indexRouter = require('./route/index.routes');


const connectionDB = require('./config/db');
connectionDB();



app.set('view engine', 'ejs');
app.use(cookieParser())
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/user', userRouter);
app.use('/', indexRouter);




app.listen(3000,()=>{
    console.log('Server running on http://localhost:3000')
    console.log('Server started successfully')
})

