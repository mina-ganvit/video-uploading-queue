const express = require("express");
var router = express.Router();

const videoController = require("../../controller/video.controller");
const upload = require("../../helper/upload");
router.use("/upload", upload.array("video"), videoController.uploadVideo);

module.exports = router;
