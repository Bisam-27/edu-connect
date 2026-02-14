const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: {
    type: String,
    enum: ["student", "tutor", "admin"],
    default: "student",
  },
  wishlist: [{ type: mongoose.Schema.Types.ObjectId, ref: "TutorProfile" }], // Added for wishlist
});

module.exports = mongoose.model("User", userSchema);
