const { Router } = require('express');
const Blog = require("../models/Blog"); // Make sure this path is correct
const multer = require('multer');
const path = require('path');
const Comment = require('../models/comments');
const router = Router();

// Authentication middleware to check if user is logged in
function requireAuth(req, res, next) {
  if (!req.user) {
    return res.redirect('/user/signin');
  }
  next();
}

// First Create an Upload Folder Manually
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, path.resolve(`./public/upload/`))
  },
  filename: function (req, file, cb) {
    const fileName = Date.now() + '-' + file.originalname;
    cb(null, fileName)
  }
})

const upload = multer({ storage: storage })

router.get('/add-Blog', requireAuth, (req, res) => {
  return res.render('AddBlog', {
    user: req.user
  });
});

router.post('/', requireAuth, upload.single('CoverImage'), async (req, res) => {
  try {
    const { Title, Description } = req.body;
    const CoverImageUrl = `/upload/${req.file.filename}`;

    const newBlog = await Blog.create({
      Title,
      Description,
      CoverImageUrl,
      createdBy: req.user._id // Use _id instead of id
    });

    console.log('Blog created:', newBlog);
    return res.redirect(`/`);
  } catch (error) {
    console.error('Error creating blog:', error);
    return res.status(500).send('Error creating blog');
  }
});

router.get('/:id', async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id).populate('createdBy');
    const comments = await Comment.find({ BlogId: req.params.id }).populate('createdBy');

    if (!blog) {
      return res.status(404).send('Blog not found');
    }

    res.render('Blog', {
      user: req.user,
      blog,
      comments 
    });
  } catch (error) {
    console.error('Error fetching blog:', error);
    return res.status(500).send('Error fetching blog');
  }
});

router.post("/comment/:blogId", requireAuth, async (req, res) => {
  try {
    const { content } = req.body;
    const { blogId } = req.params;

    // Validate content
    if (!content || content.trim() === '') {
      return res.status(400).send('Comment content cannot be empty');
    }

    const newComment = await Comment.create({
      content: content.trim(),
      createdBy: req.user._id, // Use _id instead of id
      BlogId: blogId
    });

    console.log('Comment created:', newComment);
    return res.redirect(`/blog/${blogId}`);
  } catch (error) {
    console.error('Error creating comment:', error);
    return res.status(500).send('Error creating comment');
  }
});

module.exports = router;