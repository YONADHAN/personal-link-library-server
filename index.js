const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
require("dotenv").config();

const linkRoutes = require("./src/routes/link.route");
const topicRoutes = require("./src/routes/topic.route");
const authRoutes = require("./src/routes/auth.route");

const app = express();

app.use(cors({
  origin: process.env.FRONTEND_URL,
  credentials: true,
}));
app.use(express.json());

// routes
app.use("/auth", authRoutes);
app.use("/topic", topicRoutes);
app.use("/link", linkRoutes);

// mongo connect
console.log("MONGO_URL", process.env.MONGO_URL);
mongoose
  .connect(process.env.MONGO_URL)
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.error(err));

app.listen(4000, () => {
  console.log("Server running on port 4000");
});