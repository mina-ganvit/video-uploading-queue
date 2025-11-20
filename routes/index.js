const express = require("express");
var router = express.Router();

const videoRoutes = require("./videoRoutes/video.routes");

router.use("/", videoRoutes);

module.exports = router;
