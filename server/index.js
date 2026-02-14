const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const dotenv = require("dotenv");

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.log("MongoDB connection error:", err));

const apiRoutes = require("./routes/api");
const authRoutes = require("./routes/auth");
const tutorRoutes = require("./routes/tutor");
const sessionRoutes = require("./routes/session");
const adminRoutes = require("./routes/admin");
const reviewRoutes = require("./routes/review");
const wishlistRoutes = require("./routes/wishlist");

app.use("/api", apiRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/tutor", tutorRoutes);
app.use("/api/session", sessionRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/review", reviewRoutes);
app.use("/api/wishlist", wishlistRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
