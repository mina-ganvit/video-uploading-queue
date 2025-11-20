const multer = require("multer");
const path = require("path");

// Configure storage for uploaded files
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "./uploads"); // Directory to store videos
  },
  filename: (req, file, cb) => {
    cb(null, `${Date.now()}-${file.originalname}`); // Save with unique filename
  },
});

// Configure Multer to allow only video files
const videoFileFilter = (req, file, cb) => {
  const fileTypes = /mp4|avi|mkv|mov/; // Allowed video file extensions
  const extName = fileTypes.test(path.extname(file.originalname).toLowerCase());
  const mimeType = file.mimetype.startsWith("video/");

  if (extName && mimeType) {
    cb(null, true); // Accept the file
  } else {
    cb(new Error("Only video files are allowed!"), false); // Reject the file
  }
};

// Initialize Multer
const upload = multer({
  storage: storage,
  limits: { fileSize: 100 * 1024 * 1024 }, // Limit file size to 100 MB
  fileFilter: videoFileFilter,
});

module.exports = upload;
