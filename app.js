require("dotenv").config();
let express = require("express");
let path = require("path");

let mongoose = require("mongoose");
const index = require("./routes/index");
console.log(process.env.MONGO_URI);
const http = require("http");
const { Server } = require("socket.io");
let app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: "*", // Allow all origins for testing
    methods: ["GET", "POST"], // Allow these HTTP methods
  },
});
let { setupQueue } = require("./queues/index");

setupQueue(io);
io.on("connection", (socket) => {
  console.log("A user connected");

  // Emit progress updates
  socket.emit("progress", { jobId: 1, progress: 50 });
  socket.emit("completed", { jobId: 1 });

  socket.on("disconnect", () => {
    console.log("User disconnected");
  });
});
mongoose
  .connect("mongodb://127.0.0.1:27017/db", {})
  .then(() => {
    console.log("database connected successfully");
  })
  .catch((err) => {
    console.log(err);

    console.error("App starting error:", err.message);
    process.exit(1);
  });
const cors = require("cors");
app.use(cors());
app.use(
  cors({
    origin: (origin, callback) => {
      // Allow requests from 'null' origin (local HTML files)
      if (!origin || origin === "null") {
        callback(null, true);
      } else {
        callback(new Error("Not allowed by CORS"));
      }
    },
    methods: ["GET", "POST"], // Allow these HTTP methods
  })
);

app.use(express.json());
console.log("------------>", path.join(__dirname, "uploads"));

app.use("/uploads", express.static(path.join(__dirname, "uploads")));
app.use("/", index);

const PORT = process.env.PORT || 8000;
server.listen(PORT, console.log(`server running on port ${PORT}`));
