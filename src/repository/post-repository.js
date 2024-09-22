import Post from '../models/post.js'
import CrudRepository from './crud-repository.js';

class PostRepository extends CrudRepository {
    constructor() {
        super(Post);
    }
    
    async create(data) {
        try {
            const post = await Post.create(data);
            return post;
        } catch (error) {
            // console.log(error);
            throw error;
        }
    }

    async getWithComments(id) {
        try {
            const post = await Post.findById(id).populate({
                path: 'comments',
                populate: {
                    path: 'comments'
                }
            }).lean();
            return post;
        } catch (error) {
            console.log(error);
        }
    }

    async getAll(offset, limit) {
        try {
            const post = await Post.find().skip(offset).limit(limit);
            return post;
        } catch (error) {
            console.log(error);
        }
    }

    async find(id) {
        try {
            const post = await Post.findById(id).populate({path: 'likes'});
            return post;
        } catch (error) {
            console.log(error);
        }
    }
}

export default PostRepository;