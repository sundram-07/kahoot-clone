console.log("INDEX FILE LOADED");
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const roomRoutes = require("./routes/roomRoutes");
const app = express();

app.use(cors());
app.use(express.json());
connectDB();
app.use("/room", roomRoutes);
app.get("/health", (req, res) => {
  res.json({
    status: "ok",
    message: "Server running"
  });
});

const PORT = 3001;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});