const express = require("express");
const router = express.Router();




router.get('/upload', (req,res) => {
    res.render('home');
});


router.post("/upload", uploadMiddleware, async (req, res) => {
  
});





module.exports = router;


