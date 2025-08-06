import { PostRepository, HashtagRepository } from '../repository/index.js'

class PostService {
    constructor() {
        this.postRepository = new PostRepository();
        this.hashtagRepository = new HashtagRepository();
    }

    async create(data) {
        console.log(data);
        const description = data.description;
        // const tags = description.match(/#[a-zA-Z0-9_]+/g)
        //                 .map((tag) => tag.substring(1).toLowerCase());

                        const tags = description 
                        ? (description.match(/#[a-zA-Z0-9_]+/g) || []).map((tag) => tag.substring(1).toLowerCase())
                        : [];


        const post = await this.postRepository.create(data);
        let alreadyPresentTags = await this.hashtagRepository.findByName(tags);
        let titleOfPresenttags = alreadyPresentTags.map(tags => tags.title);
        let newTags = tags.filter(tag => !titleOfPresenttags.includes(tag));
        newTags = newTags.map(tag => {
            return {title: tag, posts: [post.id]}
        });
        await this.hashtagRepository.bulkCreate(newTags);
        alreadyPresentTags.forEach((tag) => {
            tag.posts.push(post.id);
            tag.save();
        });
        return post;
    }

    async get(postId) {
        const Post = await this.postRepository.getWithComments(postId);
        return Post;
    }
}

export default PostService;



