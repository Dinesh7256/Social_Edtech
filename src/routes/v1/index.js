import express from 'express';

import { createPost, getPost } from '../../controllers/post-controller.js';
import { toggleLike } from '../../controllers/like-controller.js';
import { createComment } from '../../controllers/comment-controller.js';
import { signup, login } from '../../controllers/auth-controller.js';

import { authenticate } from '../../middlewares/authenticate.js'


const router = express.Router();

router.post('/posts', createPost);
router.get('/posts/:id', getPost);

router.post('/likes/toggle',toggleLike);


router.post('/comments', authenticate,createComment);

router.post('/signup', signup);

router.post('/login', login);

export default router;
