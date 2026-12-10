
const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");
const upload = require("../middleware/uploadMiddleware");

const {
  uploadResume,
  getMyResumes,
  deleteResume
} = require("../controllers/resumeController");

// Upload resume - Candidate only
router.post(
  "/upload",
  authMiddleware,
  authorizeRoles("candidate"),
  upload.single("resume"),
  uploadResume
);

// Get logged-in candidate's resumes
router.get(
  "/my-resumes",
  authMiddleware,
  authorizeRoles("candidate"),
  getMyResumes
);

// Delete a resume - Candidate only
router.delete(
  "/:id",
  authMiddleware,
  authorizeRoles("candidate"),
  deleteResume
);

module.exports = router;
