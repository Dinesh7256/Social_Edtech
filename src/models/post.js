import mongoose from "mongoose";
const postSchema = new mongoose.Schema({
    description: {
        type: String,
        required: true,
        max: [250, 'Post cannot be more than 250 characters']
    },
    title:{
        type:String,
    },

    likes: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Like'
        }
    ],
    comments: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Comment'
        }
    ],
    image: {
        type: String
    }
}, {timestamps: true});

const Post = mongoose.model('Post', postSchema);
export default Post;