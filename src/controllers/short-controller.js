import ShortService from '../services/short-service.js';
import upload from '../config/file-upload-cloudinary.js';

const singleUploader = upload.single('videoUrl');

const shortService = new ShortService();

export const uploadShort = async (req, res) => {
  try {
 singleUploader(req, res, async function (err, data) {
    if(err) {
        return res.status(500).json({error: err});
    }
    const payload = {...req.body};
    payload.videoUrl = req.file.path;
    const response = await shortService.uploadShort(payload);
    return res.status(201).json({
        success: true,
        message: 'Successfully upload the video',
        data: response,
        err: {}
    });
 });

  }
   catch (error) {
    return res.status(500).json({ 
        success: false, 
        message: error.message 
    });
    // console.log(error);
  }
};

export const getAllShorts = async (req, res) => {
  try {
    const shorts = await shortService.getAllShorts();
    return res.status(200).json({ 
        success: true, 
        data: shorts 
    });
  } catch (error) {
    return res.status(500).json({ 
        success: false, 
        message: error.message 
    });
  }
};



