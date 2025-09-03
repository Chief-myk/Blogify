// User Routes

const { Router } = require('express');
const Users = require('../models/user');
const { createHmac } = require("crypto");

const router = Router();

router.get('/signin', (req, res) => {
  return res.render('signin', { user: null });
});

router.get('/signup', (req, res) => {
  return res.render('signup', { user: null });
});

router.post('/signup', async (req, res) => {
  const { fullName, email, password } = req.body;
  await Users.create({
    fullName,
    email,
    password
  });
  return res.redirect('/user/signin');
  // return res.redirect('/');
});

router.get('/signout', (req, res) => {
  res.clearCookie("token").redirect('/user/signin');
});

router.post('/signin', async (req, res) => {
  const { email, password } = req.body;
  const User = await Users.MatchPassWordAndGenerateToken(email, password);
  if (!User) {
    // return res.status(401).send("Invalid email or password");
    return res.render('signin', {
      error: "Incorrect Email Or Password",
      user: null
    });
  }
  // return res.cookie("token", User, { httpOnly: true }).send();
  return res.cookie("token", User).redirect('/');
});



// router.post('/signin', async (req, res) => {
//   const { email, password } = req.body;
//   const user = await Users.findOne({ email });
//   if (!user) {
//     return res.status(401).send("Invalid email");
//   }
//   const hashPassword = createHmac("sha512", user.salt)
//     .update(password)
//     .digest("hex");
//   if (hashPassword !== user.password) {
//     return res.status(401).send("Invalid password");
//   }
//   return res.redirect('/');
// });

module.exports = router;