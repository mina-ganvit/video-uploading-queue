const Bull = require("bull");
const convertVideo = require("../jobs/videoJobs");

const videoQueue = new Bull("videoQueue", {
  redis: { host: "127.0.0.1", port: 6380 },
});

const setupQueue = (io) => {
  // Process the queue
  videoQueue.process(async (job) => {
    console.log("---------------------->Pending queue", job.data);

    const { inputFilePath, outputFilePath, email, fileName, fileOriginalName } =
      job.data;
    // Emit progress event to clients
    io.emit("statusUpdate", {
      jobId: job.id,
      status: "Processing",
      path: fileOriginalName,
    });

    try {
      await convertVideo({
        inputFilePath,
        outputFilePath,
        email,
        jobId: job.id,
        fileName,
      });
    } catch (error) {
      io.emit("statusUpdate", { status: "failed", path: fileOriginalName });
    }
  });

  // Event listeners
  videoQueue.on("completed", (job) => {
    console.log(`-------------------------------> completed.`);
    io.emit("statusUpdate", {
      status: "Completed",
      path: job.data.fileOriginalName,
    });
  });

  videoQueue.on("failed", (job, err) => {
    io.emit("statusUpdate", {
      status: "failed",
      path: job.data.fileOriginalName,
    });
  });
};

module.exports = { videoQueue, setupQueue };
