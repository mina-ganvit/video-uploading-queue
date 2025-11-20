const mongoose = require("mongoose");
const { Schema } = mongoose;
const videos = new Schema({
  filePath: {
    type: [String],
    required: false,
  },
  email: {
    type: String,
    required: false,
  },

  created_at: {
    type: Date,
    default: Date.now,
    required: true,
  },
  updated_at: {
    type: Date,
    default: Date.now,
    required: true,
  },
});
module.exports = mongoose.model("videos", videos);
