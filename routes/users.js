const mongoose = require('mongoose');
const plm = require('passport-local-mongoose');

mongoose.connect("mongodb://127.0.0.1:27017/PinterestClone");

const userSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true },
  // password: { type: String, required: true },
  email:    { type: String, required: true, unique: true },
  fullName: { type: String, required: true },
  bio:      { type: String, default: 'Front-end Developer & UI/UX Designer. Love building web apps! 🚀' },
  dp:       { type: String, default: 'https://via.placeholder.com/150' }, // profile picture URL
  posts:    [{ type: mongoose.Schema.Types.ObjectId, ref: 'Post' }], 
  followers: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  following: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
});



userSchema.plugin(plm.default || plm);
module.exports = mongoose.model('User', userSchema);