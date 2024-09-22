import mongoose from 'mongoose';

const shortSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
  },
  videoUrl: {
    type: String,
    required: true,
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  likes: [
    {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Like',
  }
],

  comments: [
    {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Comment',
  }
],
  
  views: {
    type: Number,
    default: 0,
  },
}, { timestamps: true });

const Short = mongoose.model('Short', shortSchema);
export default Short;
