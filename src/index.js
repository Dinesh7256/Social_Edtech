import express from "express";
// import mongoose from "mongoose";
import bodyParser from "body-parser";
import passport from 'passport';
import dotenv from 'dotenv';
import { connect } from "./config/database.js"
import { passportAuth } from './config/jwt-middleware.js';
import apiRoutes from './routes/index.js';


// import PostRepository from './models/post.js';
// import Post from './models/post.js';
// import  { PostRepository, UserRepository, } from './repository/index.js'
// import  LikeService  from './services/like-service.js';


dotenv.config();
const PORT = process.env.PORT;
const app = express();


app.use(bodyParser.json());
app.use(bodyParser.urlencoded({extended:true}));

app.use(passport.initialize());
passportAuth(passport);
app.use('/api', apiRoutes);

app.listen(PORT, async()=>{
    console.log(`Server started : ${PORT}`);
    await connect();
    console.log("MongoDB Connected");

    // const userRepo = new UserRepository();
    // const postRepo = new PostRepository();
    // postRepo.create({
    //     title: "web development",
    //     description: "This is my first project in web development using MERN stack"
    // })
    // const posts = await postRepo.getAll();
    // const users = await userRepo.getAll();

    // const likeService = new LikeService();
    // await likeService.toggleLike(posts[0].id, 'Post', users[0].id);

    // try {
    //     // Await the result of Post.create() to get the created document
    //     const newPost = await Post.create({
    //         title: "web development",
    //         description: "This is my first project in web development using MERN stack"
    //     });

    //     console.log('New Post:', newPost); // Log the created post document

    // } catch (error) {
    //     console.error("Error creating post:", error);
    // }
})

