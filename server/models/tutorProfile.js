const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const tutorProfileSchema = new Schema(
  {
    user: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
    },
    subjects: [
      {
        type: String,
        required: true,
        trim: true,
      },
    ],
    hourlyRate: {
      type: Number,
      required: true,
      min: 0,
    },
    location: {
      type: String,
      trim: true,
    },
    availability: [
      {
        day: {
          type: String,
          enum: [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday",
            "Sunday",
          ],
        },
        timeSlots: [
          {
            start: String,
            end: String,
          },
        ],
      },
    ],
    bio: {
      type: String,
      trim: true,
    },
    profilePicture: {
      type: String,
    },
    verificationStatus: {
      type: String,
      enum: ["pending", "approved", "rejected"],
      default: "pending",
    },
    averageRating: { type: Number, default: 0, min: 0, max: 5 }, // Added
    reviews: [{ type: Schema.Types.ObjectId, ref: "Review" }], // Added
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("TutorProfile", tutorProfileSchema);
