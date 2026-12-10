
const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");

const {
  applyForJob,
  getMyApplications,
  getApplicationById,
  getApplicantsForJob,
  updateApplicationStatus
} = require("../controllers/applicationController");

// Candidate applies for a job
router.post(
  "/:jobId",
  authMiddleware,
  authorizeRoles("candidate"),
  applyForJob
);

// Candidate views all their applications
router.get(
  "/my-applications",
  authMiddleware,
  authorizeRoles("candidate"),
  getMyApplications
);

// Recruiter views applicants for their job
router.get(
  "/job/:jobId",
  authMiddleware,
  authorizeRoles("recruiter"),
  getApplicantsForJob
);

// Recruiter updates application status
router.patch(
  "/:id/status",
  authMiddleware,
  authorizeRoles("recruiter"),
  updateApplicationStatus
);

// Candidate views one application
router.get(
  "/:id",
  authMiddleware,
  authorizeRoles("candidate"),
  getApplicationById
);

module.exports = router;
