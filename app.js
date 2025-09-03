require('dotenv').config();


const express = require('express')
const path = require("path")
const mongoose = require('mongoose')
const userRouter = require('./routes/user');
const BlogRouter = require('./routes/blog');
const { checkforAuthentication } = require('./middlewares/authentication');
const cookieParser = require("cookie-parser");
const Blogs = require('./models/Blog');

// mongoose.connect('mongodb://localhost:27017/blogify')
mongoose.connect(process.env.MONGO_URL)
  .then(() => {
    console.log("Connected to MongoDB")
  })
  .catch((error) => {
    console.error("MongoDB connection error:", error)
  })

const app = express()
const port = process.env.PORT || 3000

// Middleware for parsing form data and JSON
app.use(express.urlencoded({ extended: true }))
app.use(express.json())
app.use(cookieParser())

// Set up EJS
app.set("view engine", "ejs")
app.set("views", path.resolve("./views"))


// Serve static files
app.use(express.static(path.resolve("./public")))

app.use(checkforAuthentication("token"))


app.get('/', async (req, res) => {
  const blogs = await Blogs.find({}).sort({ createdAt: -1 });
  res.render("homepage", {
    user: req.user,
    blogs: blogs
  })
  // console.log("User data:", req.user);
})

app.use('/user', userRouter)
app.use('/blog', BlogRouter)

app.listen(port, () => {
  console.log(`Example app listening on port ${port}, check : http://localhost:3000/`)
})