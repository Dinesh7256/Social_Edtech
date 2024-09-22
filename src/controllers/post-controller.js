import PostService from "../services/post-service.js";
import upload from '../config/file-upload-cloudinary.js';

const singleUploader = upload.single('image');
const postService = new PostService();

export const createPost = async (req, res) => {
    try {
            // const response = await postService.create(req.body);
            // return res.status(201).json({
            //     success: true,
            //     message: 'Successfully created a new Post',
            //     data: response,
            //     err: {}
            // });

            singleUploader(req, res, async function (err, data) {
                if(err) {
                    return res.status(500).json({error: err});
                }
                const payload = {...req.body};
                payload.image = req.file.path;
                const response = await postService.create(payload);
                return res.status(201).json({
                    success: true,
                    message: 'Successfully created a new Post',
                    data: response,
                    err: {}
                });
            });

        }
    catch (error) {
        return res.status(500).json({
            success: false,
            message: 'something went wrong',
            data: {},
            err: error
        });
        // console.log(error);
        
    }
}

export const getPost = async (req, res) => {
    try {
        const response = await postService.get(req.params.id);
        return res.status(200).json({
            success: true,
            message: 'Successfully fetched a Post from service',
            data: response,
            err: {}
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: 'something went wrong',
            data: {},
            err: error
        });
    }
}

