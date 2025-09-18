const express = require("express");
const { imagekit } = require("../config/imageKit");
const { upload } = require("../config/imageKit");
const router = express.Router();



router.get('/upload', (req,res) => {
    res.render('home');
});


router.post("/upload", upload.single("file"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: "No file uploaded" });
    }

    // Upload to ImageKit
     const response = await imagekit.upload({
      file: req.file.buffer, // file buffer from multer
      fileName: req.file.originalname,
    });
    console.log(response);

    // Send response
    
    res.json({
      success: true,
      url: response.url,
      fileId: response.fileId,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
});






module.exports = router;


