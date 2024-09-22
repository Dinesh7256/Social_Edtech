import express from 'express';
// import multer from 'multer';

import { createPost, getPost } from '../../controllers/post-controller.js';
import { toggleLike } from '../../controllers/like-controller.js';
import { createComment } from '../../controllers/comment-controller.js';
import { signup, login } from '../../controllers/auth-controller.js';
import { uploadShort, getAllShorts } from '../../controllers/short-controller.js';

import { authenticate } from '../../middlewares/authenticate.js'


const router = express.Router();

// const upload = multer({ dest: 'uploads/' });
router.post('/shorts', uploadShort);
router.get('/getshorts', getAllShorts);

router.post('/posts', createPost);
router.get('/posts/:id', getPost);

router.post('/likes/toggle',toggleLike);


router.post('/comments', authenticate,createComment);

router.post('/signup', signup);

router.post('/login', login);

export default router;
