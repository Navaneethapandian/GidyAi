import Profile from "../model/Profile.js";

export const saveProfile = async (req, res) => {
  const { name, bio } = req.body;

  if (!name || !bio)
    return res.status(400).json({ message: "Required" });

  const profileImage = req.file
    ? `/uploads/${req.file.filename}`
    : undefined;

  let profile = await Profile.findOne({ userId: req.user.id });

  if (!profile) {
    profile = new Profile({
      userId: req.user.id,
      name,
      bio,
      profileImage,
      skills: [],
    });
  } else {
    profile.name = name;
    profile.bio = bio;
    if (profileImage) profile.profileImage = profileImage;
  }

  await profile.save();
  res.json(profile);
};

export const getProfile = async (req, res) => {
  const profile = await Profile.findOne({ userId: req.user.id });
  res.json(profile);
};

export const deleteProfile = async (req, res) => {
  await Profile.deleteOne({ userId: req.user.id });
  res.json({ message: "Profile deleted" });
};

export const addSkill = async (req, res) => {
  const { name, level } = req.body;

  const profile = await Profile.findOne({ userId: req.user.id });
  if (!profile) return res.status(404).json({ message: "No profile" });

  profile.skills.push({ name, level });
  await profile.save();
  res.json(profile);
};

export const deleteSkill = async (req, res) => {
  const { skillId } = req.params;

  const profile = await Profile.findOne({ userId: req.user.id });
  profile.skills = profile.skills.filter(
    s => s._id.toString() !== skillId
  );

  await profile.save();
  res.json(profile);
};
