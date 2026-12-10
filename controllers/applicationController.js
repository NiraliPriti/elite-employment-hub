
const mongoose = require("mongoose");
const Application = require("../models/Application");
const Job = require("../models/Job");
const Resume = require("../models/Resume");

// 1. Candidate applies for a job
exports.applyForJob = async (req, res) => {
  try {
    const { resumeId } = req.body;
    const jobId = req.params.jobId;

    // Validate job ID
    if (!mongoose.isValidObjectId(jobId)) {
      return res.status(400).json({
        message: "Invalid job ID"
      });
    }

    // Validate resume ID
    if (!mongoose.isValidObjectId(resumeId)) {
      return res.status(400).json({
        message: "Please provide a valid resume ID"
      });
    }

    // Check whether job exists and is active
    const job = await Job.findOne({
      _id: jobId,
      isActive: true
    });

    if (!job) {
      return res.status(404).json({
        message: "Job not found or no longer active"
      });
    }

    // Check application deadline
    if (
      job.applicationDeadline &&
      new Date(job.applicationDeadline) < new Date()
    ) {
      return res.status(400).json({
        message: "Application deadline has passed"
      });
    }

    // Check whether resume belongs to logged-in candidate
    const resume = await Resume.findOne({
      _id: resumeId,
      userId: req.user._id
    });

    if (!resume) {
      return res.status(404).json({
        message: "Resume not found or does not belong to you"
      });
    }

    // Prevent duplicate application
    const existingApplication = await Application.findOne({
      candidateId: req.user._id,
      jobId: jobId
    });

    if (existingApplication) {
      return res.status(409).json({
        message: "You have already applied for this job"
      });
    }

    // Create application
    const application = await Application.create({
      candidateId: req.user._id,
      jobId: jobId,
      resumeId: resumeId
    });

    res.status(201).json({
      message: "Job application submitted successfully",
      application
    });

  } catch (error) {
    // Handle duplicate-key error from unique index
    if (error.code === 11000) {
      return res.status(409).json({
        message: "You have already applied for this job"
      });
    }

    res.status(500).json({
      message: error.message
    });
  }
};


// 2. Get all applications of logged-in candidate
exports.getMyApplications = async (req, res) => {
  try {
    const applications = await Application.find({
      candidateId: req.user._id
    })
      .populate("jobId")
      .populate("resumeId", "originalName fileUrl fileType")
      .sort({ appliedAt: -1 });

    res.status(200).json({
      count: applications.length,
      applications
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};


// 3. Get a single application by ID
exports.getApplicationById = async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        message: "Invalid application ID"
      });
    }

    const application = await Application.findOne({
      _id: req.params.id,
      candidateId: req.user._id
    })
      .populate("jobId")
      .populate("resumeId", "originalName fileUrl fileType");

    if (!application) {
      return res.status(404).json({
        message: "Application not found"
      });
    }

    res.status(200).json({
      application
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

exports.getApplicantsForJob = async (req, res) => {
  try {
    const job = await Job.findOne({
      _id: req.params.jobId,
      recruiterId: req.user._id
    });

    if (!job) {
      return res.status(404).json({
        message: "Job not found or you are not authorized"
      });
    }

    const applications = await Application.find({
      jobId: job._id
    })
      .populate("candidateId", "name email")
      .populate("resumeId", "originalName fileUrl fileType")
      .sort({ appliedAt: -1 });

    res.status(200).json({
      jobTitle: job.title,
      count: applications.length,
      applications
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


exports.updateApplicationStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const allowedStatuses = [
      "Applied",
      "Under Review",
      "Shortlisted",
      "Rejected",
      "Selected"
    ];

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        message: "Invalid application status"
      });
    }

    const application = await Application.findById(req.params.id);

    if (!application) {
      return res.status(404).json({
        message: "Application not found"
      });
    }

    const job = await Job.findOne({
      _id: application.jobId,
      recruiterId: req.user._id
    });

    if (!job) {
      return res.status(403).json({
        message: "You are not authorized to update this application"
      });
    }

    application.status = status;
    await application.save();

    res.status(200).json({
      message: "Application status updated successfully",
      application
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
