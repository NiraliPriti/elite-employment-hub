
const Job = require("../models/Job");

// Create a new job
exports.createJob = async (req, res) => {
  try {
    const {
      title,
      company,
      location,
      description,
      salary,
      employmentType,
      skills,
      applicationDeadline
    } = req.body;

    // Validate required fields
    if (
      !title ||
      !company ||
      !location ||
      !description ||
      !employmentType
    ) {
      return res.status(400).json({
        message: "Please provide all required job details"
      });
    }

    // Create job and associate it with logged-in recruiter
    const job = await Job.create({
      title,
      company,
      location,
      description,
      salary,
      employmentType,
      skills,
      applicationDeadline,
      recruiterId: req.user._id
    });

    res.status(201).json({
      message: "Job created successfully",
      job
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};


// Get all active jobs
exports.getAllJobs = async (req, res) => {
  try {
    const jobs = await Job.find({ isActive: true })
      .populate("recruiterId", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json({
      count: jobs.length,
      jobs
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};


// Get a single job by ID
exports.getJobById = async (req, res) => {
  try {
    const job = await Job.findOne({
      _id: req.params.id,
      isActive: true
    }).populate("recruiterId", "name email");

    if (!job) {
      return res.status(404).json({
        message: "Job not found"
      });
    }

    res.status(200).json({
      job
    });

  } catch (error) {
    res.status(400).json({
      message: "Invalid job ID"
    });
  }
};


// Get jobs created by logged-in recruiter
exports.getMyJobs = async (req, res) => {
  try {
    const jobs = await Job.find({
      recruiterId: req.user._id
    }).sort({ createdAt: -1 });

    res.status(200).json({
      count: jobs.length,
      jobs
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};
