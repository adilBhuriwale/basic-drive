const cloudinary = require('cloudinary').v2;


cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME, // e.g. 'your-cloud-name'
    api_key: process.env.CLOUDINARY_API_KEY,       // e.g. 'your-api-key'
    api_secret: process.env.CLOUDINARY_API_SECRET, // e.g. 'your-api-secret'
});


   const upload = async (filePath) => {
    try {
        if (!filePath) {
            throw new Error('File path is required for upload.');
        }

        const result = await cloudinary.uploader.upload(filePath);
        console.log('File uploaded to Cloudinary:', result);
        return result;
    } catch (error) {
        console.error('Error uploading file to Cloudinary:', error);
        throw error;
    }
};

module.exports = upload;