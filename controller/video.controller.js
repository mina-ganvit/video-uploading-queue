const { Ok, BadRequest } = require("../response/response");
const ffmpeg = require("fluent-ffmpeg");
let fs = require("fs");

const { videoQueue } = require("../queues/index");
const uploadVideo = async (req, res) => {
  try {
    if (req.files.length == 0) {
      return BadRequest(res, "Somethig went wrong");
    }

    const email = req.body.email;

    console.log(email);

    // if (!email) {
    //   return BadRequest(res, "Please provide email");
    // }

    for (const file of req.files) {
      const inputFilePath = file.path; // Original uploaded file
      const fileOriginalName = file.originalname;
      let fileName = `converted-${Date.now()}-${file.originalname}.mp4`;
      const outputFilePath = `./uploads/${fileName}`; // Converted file

      videoQueue.add({
        inputFilePath,
        outputFilePath,
        email,
        fileName,
        fileOriginalName,
      });
    }

    return Ok(res, "Videos added in queue!", req.files);
  } catch (error) {
    console.log(error);
  }
};

module.exports = {
  uploadVideo,
};
