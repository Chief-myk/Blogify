// Blog.js

const mongoose = require("mongoose")
const Schema = mongoose.Schema

const BlogSchema = new mongoose.Schema({
    Title: {
        required: true,
        type: String,
    },
    Description: {
        required: true,
        type: String,
    },
    CoverImageUrl: {
        type: String,
    },
    createdBy: {
        type: Schema.Types.ObjectId,
        ref: "Blogs-User"
    }
}, { timestamps: true })

const Blogs = mongoose.model("Blogs", BlogSchema)
module.exports = Blogs