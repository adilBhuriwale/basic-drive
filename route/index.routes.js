const express = require("express");
const { imagekit } = require("../config/imageKit");
const { upload } = require("../config/imageKit");
const router = express.Router();
const fileModel = require("../models/file.model");
const authMiddleware = require("../middlewares/auth");


router.get('/upload',authMiddleware, async (req,res) => {
  const userFiles = await fileModel.find({user: req.user._id});
      
  console.log(userFiles);
  res.render('home', { files: userFiles });
});


router.post("/upload", authMiddleware, upload.single("file"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: "No file uploaded" });
    }

    const response = await imagekit.upload({
      file: req.file.buffer,
      fileName: req.file.originalname,
    });

    const newFile = await fileModel.create({
      originalName: req.file.originalname,
      path: response.url,
      user: req.user._id  // This should now work with the updated auth middleware
    });

    res.json({
      success: true,
      url: response.url,
      fileId: response.fileId,
      file: newFile
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
});






module.exports = router;


