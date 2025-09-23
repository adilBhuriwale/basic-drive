const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const userSchema = require('../models/user.model');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');



router.get('/register', (req,res) => {
    res.render('index')
})

router.post('/register',
    
    body('password').trim().isLength({ min : 8}),
    body('username').trim().isLength({ min :4}),
    body('email').trim().isEmail().isLength({ min : 13}),

    async (req,res)=> {
        const error = validationResult(req);
        if(!error.isEmpty()) {
            
            return res.status(400).json({
                errors: error.array(),
                message: 'invalid '
            });
        }

        const { username, email, password } = req.body;

        const hashPassword = await bcrypt.hash(password, 10);


        const newUser = await userSchema.create({
            username,
            email,
            password: hashPassword
        });
                 res.json(newUser);

});

router.get("/login",(req,res) => {
    res.render("login")
})


router.post('/login',
    body('username').trim().isLength({ min :4}),
    body('password').trim().isLength({ min : 8}),

async (req,res) => {
    const error = validationResult(req)
    if(!error.isEmpty()) {
        return res.status(400).json({
            errors : error.array(),
            message: 'invalid login credentials'
        });
    }

    const { username,password } = req.body;
    const user = await userSchema.findOne({
        username : username
    })

    if (!user) {
        return res.status(400).json({
            message : "username or password is incorrect"
        })
    }
    
    const isMatch = await bcrypt.compare(password, user.password);
    
    if (!isMatch) {
        return res.status(400).json({
            message : "username or password is incorrect"
        })
    }
    
    const token = jwt.sign({
        userId: user._id,
        username: user.username,
        email: user.email
    }, process.env.JWT_SECRET)

    res.cookie('token', token)
    res.redirect('/upload');
})


module.exports = router;
