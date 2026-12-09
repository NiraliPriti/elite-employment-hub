
const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");

const {
  createJob,
  getAllJobs,
  getJobById,
  getMyJobs
} = require("../controllers/jobController");

// Anyone can view all active jobs
router.get("/", getAllJobs);

// Recruiter can view their own jobs
router.get(
  "/my-jobs",
  authMiddleware,
  authorizeRoles("recruiter"),
  getMyJobs
);

// Only recruiter can create a job
router.post(
  "/",
  authMiddleware,
  authorizeRoles("recruiter"),
  createJob
);

// Anyone can view a particular active job
router.get("/:id", getJobById);

module.exports = router;
