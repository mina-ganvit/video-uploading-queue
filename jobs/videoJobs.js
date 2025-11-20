const ffmpeg = require("fluent-ffmpeg");
const fs = require("fs");
const nodemailer = require("nodemailer");
const Videos = require("../model/videos.model");

const convertVideo = async (job) => {
  const { inputFilePath, outputFilePath, email, jobId, fileName } = job;

  return new Promise((resolve, reject) => {
    ffmpeg(inputFilePath)
      .output(outputFilePath)
      .on("start", async () => {
        if (email) {
          const transporter = nodemailer.createTransport({
            service: "gmail",
            auth: {
              user: process.env.EMAIL,
              pass: process.env.PASSWORD,
            },
          });

          await transporter.sendMail({
            from: process.env.EMAIL,
            to: email,
            subject: "Conversion Started",
            text: `Your video conversion has been started.`,
          });
        }
      })
      .on("end", async () => {
        const result = await Videos.findOneAndUpdate(
          { email: email },
          {
            $addToSet: { filePath: fileName }, // Add filePath to the array, avoiding duplicates
            $set: { updated_at: Date.now() }, // Update the updated_at field
          },
          {
            new: true, // Return the updated document
            upsert: true, // If no document is found, create a new one
          }
        );

        fs.unlinkSync(inputFilePath); // Clean up original file
        resolve();
      })
      .on("error", (err) => {
        console.error(`Job ${jobId}: Conversion error`, err);
        reject(err);
      })
      .run();
  });
};

module.exports = convertVideo;
