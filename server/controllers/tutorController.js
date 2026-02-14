const TutorProfile = require("../models/tutorProfile");

const createTutorProfile = async (req, res) => {
  if (req.user.role !== "tutor") {
    return res
      .status(403)
      .json({ message: "Access denied. Only tutors can create profiles." });
  }

  const { subjects, hourlyRate, location, availability, bio, profilePicture } =
    req.body;

  // Validation
  if (!subjects || !Array.isArray(subjects) || subjects.length === 0) {
    return res
      .status(400)
      .json({ message: "Subjects are required and must be an array" });
  }
  if (!hourlyRate || isNaN(hourlyRate) || hourlyRate < 0) {
    return res.status(400).json({ message: "Valid hourly rate is required" });
  }
  if (availability && !validateAvailability(availability)) {
    return res.status(400).json({ message: "Invalid availability format" });
  }

  try {
    let profile = await TutorProfile.findOne({ user: req.user.id });
    if (profile) {
      return res.status(400).json({ message: "Tutor profile already exists" });
    }

    profile = new TutorProfile({
      user: req.user.id,
      subjects,
      hourlyRate,
      location,
      availability: availability || [],
      bio,
      profilePicture,
    });

    await profile.save();
    res
      .status(201)
      .json({ message: "Tutor profile created successfully", profile });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

const getTutorProfile = async (req, res) => {
  if (req.user.role !== "tutor") {
    return res
      .status(403)
      .json({ message: "Access denied. Only tutors can view their profile." });
  }

  try {
    const profile = await TutorProfile.findOne({ user: req.user.id }).populate(
      "user",
      "name email"
    );
    if (!profile) {
      return res.status(404).json({ message: "Tutor profile not found" });
    }
    res.json(profile);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

const searchTutors = async (req, res) => {
  try {
    const { subject, location, minRate, maxRate, day, time } = req.query;

    let query = { verificationStatus: "approved" };

    if (subject) {
      query.subjects = { $in: [subject] };
    }
    if (location) {
      query.location = location;
    }
    if (minRate || maxRate) {
      query.hourlyRate = {};
      if (minRate) query.hourlyRate.$gte = Number(minRate);
      if (maxRate) query.hourlyRate.$lte = Number(maxRate);
    }
    if (day || time) {
      query.availability = {
        $elemMatch: {
          ...(day && { day }),
          ...(time && {
            timeSlots: {
              $elemMatch: {
                start: { $lte: time },
                end: { $gte: time },
              },
            },
          }),
        },
      };
    }

    const tutors = await TutorProfile.find(query)
      .populate("user", "name email")
      .select("-password");

    res.json(tutors);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

const getApprovedTutors = async (req, res) => {
  try {
    const tutors = await TutorProfile.find({
      verificationStatus: "approved",
    }).populate("user", "name email");
    res.json(tutors);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

const updateTutorProfile = async (req, res) => {
  const { subjects, hourlyRate, location, availability, bio } = req.body;

  // Validation
  if (subjects && (!Array.isArray(subjects) || subjects.length === 0)) {
    return res
      .status(400)
      .json({ message: "Subjects must be a non-empty array" });
  }
  if (hourlyRate && (isNaN(hourlyRate) || hourlyRate < 0)) {
    return res.status(400).json({ message: "Valid hourly rate is required" });
  }
  if (availability && !validateAvailability(availability)) {
    return res.status(400).json({ message: "Invalid availability format" });
  }

  try {
    const profile = await TutorProfile.findOne({ user: req.user.id });
    if (!profile) {
      return res.status(404).json({ message: "Tutor profile not found" });
    }

    profile.subjects = subjects || profile.subjects;
    profile.hourlyRate = hourlyRate || profile.hourlyRate;
    profile.location = location || profile.location;
    profile.availability = availability || profile.availability;
    profile.bio = bio || profile.bio;

    await profile.save();
    res.json(profile);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// Helper function to validate availability
const validateAvailability = (availability) => {
  if (!Array.isArray(availability)) return false;
  const validDays = [
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
    "Sunday",
  ];
  return availability.every((slot) => {
    if (!slot.day || !validDays.includes(slot.day)) return false;
    if (!Array.isArray(slot.timeSlots)) return false;
    return slot.timeSlots.every((time) => {
      const timeRegex = /^([01]\d|2[0-3]):([0-5]\d)$/; // HH:MM format
      return (
        time.start &&
        time.end &&
        timeRegex.test(time.start) &&
        timeRegex.test(time.end)
      );
    });
  });
};

module.exports = {
  createTutorProfile,
  getTutorProfile,
  getApprovedTutors,
  searchTutors,
  updateTutorProfile,
};
