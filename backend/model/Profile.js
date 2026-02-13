import mongoose from "mongoose";

const skillSchema = new mongoose.Schema({
  name: String,
  level: String,
});

const profileSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  name: String,
  bio: String,
  profileImage: String,
  skills: [skillSchema],
});

export default mongoose.model("Profile", profileSchema);
