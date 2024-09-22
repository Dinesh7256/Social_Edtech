import multer from 'multer';
import dotenv from 'dotenv';
import {v2 as cloudinary} from 'cloudinary';
import { CloudinaryStorage } from 'multer-storage-cloudinary';

dotenv.config();

cloudinary.config({
    cloud_name: process.env.CLOUD_NAME,
    api_key: process.env.API_KEY,
    api_secret: process.env.api_secret
});


const storage = new CloudinaryStorage({
    cloudinary: cloudinary,
    params: {
        allowed_formats: ['jpg', 'png', 'jpeg'],
        public_id: (req, file) => Date.now().toString()
    }
});

const upload = multer({
    storage: storage,
});

export default upload;