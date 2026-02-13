import express from "express";
import auth from "../middleware/authMiddleware.js";
import upload from "../config/multer.js";
import {
  saveProfile,
  getProfile,
  deleteProfile,
  addSkill,
  deleteSkill
} from "../controller/profileController.js";

const router = express.Router();

router.get("/", auth, getProfile);
router.post("/", auth, upload.single("profileImage"), saveProfile);
router.delete("/", auth, deleteProfile);

router.post("/skill", auth, addSkill);
router.delete("/skill/:skillId", auth, deleteSkill);

export default router;
