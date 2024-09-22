import multer from 'multer';
import dotenv from 'dotenv';
import { v2 as cloudinary } from 'cloudinary';
import { CloudinaryStorage } from 'multer-storage-cloudinary';

dotenv.config();

// Cloudinary configuration
cloudinary.config({
    cloud_name: process.env.CLOUD_NAME,
    api_key: process.env.API_KEY,
    api_secret: process.env.api_secret
});

// Define storage for both image and video uploads
const storage = new CloudinaryStorage({
    cloudinary: cloudinary,
    params: async (req, file) => {
        const ext = file.mimetype.split('/')[1]; 
        
        if (ext.match(/(jpg|jpeg|png)/)) {
            // For image uploads
            return {
                folder: 'images',  
                allowed_formats: ['jpg', 'png', 'jpeg'],
                public_id: Date.now().toString(), 
                resource_type: 'image',  
            };
        } else if (ext.match(/(mp4|avi|mkv|mov)/)) {
            // For video uploads
            return {
                folder: 'videos', 
                allowed_formats: ['mp4', 'avi', 'mkv', 'mov'],
                public_id: Date.now().toString(),  
                resource_type: 'video',  
            };
        } else {
            
            throw new Error('Unsupported file type. Only image and video files are allowed.');
        }
    },
});

// Define multer upload middleware
const upload = multer({
    storage: storage,
    // limits: { fileSize: 50 * 1024 * 1024 }, //limit of the file size current it is 50mb
});

export default upload;
