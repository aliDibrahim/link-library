const express = require("express");
const cors = require("cors");
const path = require("path");
const fs = require("fs");
const connectDB = require("./config/db");
require("dotenv").config();

const app = express();

// Connect DB
connectDB();

// Middleware
app.use(cors());
app.use(express.json());
app.use("/uploads", express.static("uploads"));

// Routes
app.use("/api/groups", require("./routes/groupRoutes"));
app.use("/api/links", require("./routes/linkRoutes"));

// ---- NEW: serve the built frontend ----
const distPath = path.join(__dirname, "../frontend/dist");
app.use(express.static(distPath));
app.use((req, res) => {
  res.sendFile(path.join(distPath, "index.html"));
});
console.log("Serving from:", distPath);
console.log("index.html exists?", fs.existsSync(path.join(distPath, "index.html")));
// ---------------------------------------

const PORT = process.env.PORT || 5250;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});