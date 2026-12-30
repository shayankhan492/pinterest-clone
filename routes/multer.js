const multer = require("multer");
const { v4: uuidv4 } = require("uuid");
const path = require("path");

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "./public/images/uploads"); // destination folder for uploads
  },
  filename: function (req, file, cb) {
    const uniquename = uuidv4(); //generating a unique filename using UUID
    cb(null, uniquename + path.extname(file.originalname)); //use the unique filename for the uploaded file
  },
});

module.exports = multer({ storage: storage });
