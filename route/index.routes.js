const express = require("express");
const router = express.Router();
const multer = require("multer");
const upload = require("../config/cloudinary");

const storage = multer.memoryStorage();
const uploadMiddleware = multer({ storage }).single("file");



router.get('/upload', (req,res) => {
    res.render('home');
});


router.post("/upload", uploadMiddleware, async (req, res) => {
    try {
        const result = await upload(req.file.buffer);
        res.json(result);
    } catch (error) {
        console.error("Error uploading file:", error);
        res.status(500).json({ error: "Failed to upload file" });
    }
});





module.exports = router;


