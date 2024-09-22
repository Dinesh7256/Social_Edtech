// import { LikeRespository, PostRepository } from '../repository/index.js';
// import Post from '../models/post.js';

// class LikeService {
//     constructor() {
//         this.likeRepository = new LikeRespository();
//         this.postRepository = new PostRepository();
//     }

//     async toggleLike(modelId, modelType, userId) { // /api/v1/likes/toggle?id=modelid&type=Post
//         console.log(modelId, modelType, userId);
//         if(modelType == 'Post') {
//             var likeable = await this.postRepository.find(modelId)
//         } else if(modelType == 'Comment') {
//             // TODO
//         } else {
//             throw new Error('unknown model type');
//         }
//         const exists = await this.likeRepository.findByUserAndLikeable({
//             user: userId,
//             onModel: modelType,
//             likeable: modelId
//         });
        
//         if(exists) {
//             likeable.likes.pull(exists.id);
//             await likeable.save();
//             await exists.remove();
//             // await this.likeRepository.delete(exists._id);
//             var isAdded = false;

//         } else {
//             const newLike = await this.likeRepository.create({
//                 user: userId,
//                 onModel: modelType,
//                 likeable: modelId
//             });
//             likeable.likes.push(newLike);
//             await likeable.save();

//             var isAdded = true;
//         }
//         return isAdded;
//     }   
// }

// export default LikeService;




import { LikeRespository, PostRepository } from '../repository/index.js';
import Post from '../models/post.js';

class LikeService {
    constructor() {
        this.likeRepository = new LikeRespository();
        this.postRepository = new PostRepository();
    }

    async toggleLike(modelId, modelType, userId) { 
        console.log(modelId, modelType, userId);
        
        let likeable;
        if (modelType == 'Post') {
            likeable = await this.postRepository.find(modelId);
        } else if (modelType == 'Comment') {
            // TODO: Handle comment case
        } else {
            throw new Error('unknown model type');
        }

        const exists = await this.likeRepository.findByUserAndLikeable({
            user: userId,
            onModel: modelType,
            likeable: modelId
        });
        
        if (exists) {
            // Remove like if exists
            likeable.likes.pull(exists._id);
            await likeable.save();
            // await this.likeRepository.delete(exists._id);  // Corrected here
            await this.likeRepository.findByIdAndDelete(exists._id);
            var isAdded = false;
        } else {
            // Add new like
            const newLike = await this.likeRepository.create({
                user: userId,
                onModel: modelType,
                likeable: modelId
            });
            likeable.likes.push(newLike);
            await likeable.save();
            var isAdded = true;
        }

        return isAdded;
    }
}

export default LikeService;






