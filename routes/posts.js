const mongoose = require("mongoose");

const postSchema = new mongoose.Schema({
  imageText: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
  image: { type: String, required: true },
  likes: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
});

module.exports = mongoose.model("Post", postSchema);
