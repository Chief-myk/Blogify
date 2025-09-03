// comments.js

const {Schema , model} = require('mongoose');

const commentSchema = new Schema({
    content: {
        type: String,
        required: true
    },
    createdBy: {
        type: Schema.Types.ObjectId,
        ref: "Blogs-User", // Match your user model name
        required: true
    },
    BlogId: {
        type: Schema.Types.ObjectId,
        ref: "Blogs", // Match your blog model name
        required: true
    }
}, { timestamps: true });

const Comment = model('Comment', commentSchema);

module.exports = Comment;
