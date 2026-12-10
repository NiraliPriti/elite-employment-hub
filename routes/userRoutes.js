const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");
const { getProfile } = require("../controllers/userController");

router.get("/profile", authMiddleware, getProfile);

router.get(
  "/candidate/dashboard",
  authMiddleware,
  authorizeRoles("candidate"),
  (req, res) => {
    res.status(200).json({
      message: "Welcome to Candidate Dashboard",
      user: req.user.name,
      role: req.user.role
    });
  }
);

// Only recruiters can access this route
router.get(
  "/recruiter/dashboard",
  authMiddleware,
  authorizeRoles("recruiter"),
  (req, res) => {
    res.status(200).json({
      message: "Welcome to Recruiter Dashboard",
      user: req.user.name,
      role: req.user.role
    });
  }
);

module.exports = router;