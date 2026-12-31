var express = require("express");
var router = express.Router();
const userModel = require("./users");
const postModel = require("./posts");
const passport = require('passport');
const upload = require('./multer');

const localStrategy = require("passport-local");
passport.use(new localStrategy(userModel.authenticate()));
/* GET home page. */
router.get("/", function (req, res, next) {
  res.render("index", { title: "Express" });
});

router.get("/profile", isLoggedIn, async function (req, res, next) {
  const user = await userModel.findOne({
    username: req.session.passport.user
  })
  .populate("posts");
  res.render("profile", {user});
});


router.get("/login", function(req, res){
  res.render("login", {error: req.flash('error')}); 
})


router.post("/register", function (req, res) {
  // const { username, email, fullName } = req.body;
  // const userData = new userModel({ username, email, fullName });
  const userData = new userModel({
    username: req.body.username,
    email: req.body.email,
    fullName: req.body.fullName,
  });

  userModel.register(userData, req.body.password)
  .then(function(){
    passport.authenticate("local")(req, res, function(){
      res.redirect("/profile");
    })
  })
});

router.get("/feed", isLoggedIn, async function(req, res){
  try{
    // all posts with users data(name,dp) in newest in first order
    const posts = await postModel.find().populate("user").sort({createdAt: -1})

    //loggedin user data
    const currentUser = await userModel.findOne({ username: req.session.passport.user });

    res.render("feed", { posts, currentUser });

  }catch (err) {
    res.status(500).send("Error: " + err.message);
  }
});

router.get("/user/:username", isLoggedIn, async function(req, res){
  try{
    const user = await userModel.findOne({username: req.params.username}).populate("posts");
    const currentUser = await userModel.findOne({username: req.session.passport.user});
    if (!user) return res.status(404).send("User not found");
    res.render("userProfile", { user, currentUser });
  }catch(err){
    res.status(500).send("Error: " + err.message);
  }
});

// Follow / Unfollow route
router.post("/follow/:userId", isLoggedIn, async function (req, res) {
  try {
    const targetId = req.params.userId;
    const currentUser = await userModel.findOne({ username: req.session.passport.user });
    const targetUser = await userModel.findById(targetId);

    if (!targetUser) return res.status(404).json({ error: "User not found" });
    if (currentUser._id.equals(targetUser._id)) {
      return res.status(400).json({ error: "Cannot follow yourself" });
    }

    const isFollowing = currentUser.following.includes(targetId);

    if (isFollowing) {
      currentUser.following.pull(targetId);
      targetUser.followers.pull(currentUser._id);
    } else {
      currentUser.following.push(targetId);
      targetUser.followers.push(currentUser._id);
    }

    await currentUser.save();
    await targetUser.save();

    res.json({
      following: !isFollowing,
      followersCount: targetUser.followers.length,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get("/upload", isLoggedIn, function (req, res) {
  res.render("upload");
});

router.post("/upload", isLoggedIn, upload.single("file"), async function (req, res) {
  // try {
  //   const createdpost = await postModel.create({
  //     postText: req.body.postText,
  //     image: "/images/" + req.file.filename,
  //     user: req.user._id,
  //   });

  //   req.user.posts.push(createdpost._id);
  //   await req.user.save();

  //   res.redirect("/profile");
  // } catch (err) {
  //   res.status(500).send("Error: " + err.message);
  // }
  if(!req.file){
    return res.status(404).send('No files were uploaded.');
  }
  const user = await userModel.findOne({ username: req.session.passport.user})
  const post = await postModel.create({
    image: req.file.filename,
    imageText: req.body.postText,
    user: user._id
  })
  user.posts.push(post._id);
  await user.save();
  res.redirect("/profile");
});

// POST /upload-dp -> Profile picture update karega
router.post("/upload-dp", isLoggedIn, upload.single("dp"), async function(req, res){
  try{
    if(!req.file){
      return res.status(404).send("No File Uploaded")
    }

    const user = await userModel.findOne({username: req.session.passport.user });
    user.dp = req.file.filename; // Sirf filename save kar rahe hain (baaki path EJS mein lagega)
    await user.save();

    res.redirect("/profile");
  } catch (err) {
    res.status(500).send("Error: " + err.message);
  
  }
} )

router.post("/login", passport.authenticate("local", {
  successRedirect: "/profile",
  failureRedirect: "/login",
  failureFlash: true
}), function(req, res){
});

router.post("/like/:postId", async function(req, res){
  try{
    const postId = req.params.postId;
    const user = await userModel.findOne({username: req.session.passport.user});
    const post = await postModel.findById(postId);

    if (!post) {
      return res.status(404).json({ error: "Post not found" });
    }

    // Check karo ki user ne pehle like kiya hai ya nahi
    const alreadyLiked = post.likes.includes(user._id);

    if (alreadyLiked) {
      // Unlike karo (array se hatao)
      post.likes.pull(user._id);
    } else {
      // Like karo (array mein daalo)
      post.likes.push(user._id);
    }

    await post.save();
    res.json({ liked: !alreadyLiked, likesCount: post.likes.length });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
    
  });


// GET /edit-profile -> form dikhata hai
router.get("/edit-profile", isLoggedIn, async function(req, res){
  const user = await userModel.findOne({ username: req.session.passport.user });
  res.render("editProfile", { user });
})

// POST /edit-profile -> data update karta hai
router.post("/edit-profile", isLoggedIn, async function(req, res){
   try {
    const { fullName, username, email, bio } = req.body;
    const currentUsername = req.session.passport.user;

    await userModel.findOneAndUpdate(
      { username: currentUsername },
      { fullName, username, email, bio },
      { new: true }
    );

    res.redirect("/profile");
  } catch (err) {
    res.status(500).send("Error: " + err.message);
  }
});



router.get("/logout", function(req, res){
  req.logout(function(err) {
    if (err) { return next(err); }
    res.redirect('/');
  });
})

function isLoggedIn(req, res, next){
  if(req.isAuthenticated()) return next();
  res.redirect("/");
}
module.exports = router;
