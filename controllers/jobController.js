
const Job = require("../models/Job");

// 1. Create a new job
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
    if (!title || !company || !location || !description || !employmentType) {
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


// 2. Get all active jobs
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


// 3. Get a single job by ID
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


// 4. Get jobs created by logged-in recruiter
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


// 5. Update a job
exports.updateJob = async (req, res) => {
  try {
    const {
      title,
      company,
      location,
      description,
      salary,
      employmentType,
      skills,
      applicationDeadline,
      isActive
    } = req.body;

    // Find job belonging to logged-in recruiter
    const job = await Job.findOne({
      _id: req.params.id,
      recruiterId: req.user._id
    });

    if (!job) {
      return res.status(404).json({
        message: "Job not found or you are not authorized to update it"
      });
    }

    // Update only the fields provided
    const updates = {
      title,
      company,
      location,
      description,
      salary,
      employmentType,
      skills,
      applicationDeadline,
      isActive
    };

    Object.keys(updates).forEach((key) => {
      if (updates[key] !== undefined) {
        job[key] = updates[key];
      }
    });

    await job.save();

    res.status(200).json({
      message: "Job updated successfully",
      job
    });

  } catch (error) {
    res.status(400).json({
      message: error.message
    });
  }
};


// 6. Delete a job
exports.deleteJob = async (req, res) => {
  try {
    const job = await Job.findOne({
      _id: req.params.id,
      recruiterId: req.user._id
    });

    if (!job) {
      return res.status(404).json({
        message: "Job not found or you are not authorized to delete it"
      });
    }

    // Permanently delete the job
    await Job.deleteOne({ _id: job._id });

    res.status(200).json({
      message: "Job deleted successfully"
    });

  } catch (error) {
    res.status(400).json({
      message: error.message
    });
  }
};
