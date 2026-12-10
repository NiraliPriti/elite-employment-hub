
const cloudinary = require("../config/cloudinary");
const Resume = require("../models/Resume");
const { Readable } = require("stream");

// Helper function: Upload file buffer to Cloudinary
const uploadToCloudinary = (file) => {
  return new Promise((resolve, reject) => {
    const uploadStream = cloudinary.uploader.upload_stream(
      {
        folder: "elite-employment-hub/resumes",
        resource_type: "raw",
        use_filename: true,
        unique_filename: true
      },
      (error, result) => {
        if (error) {
          return reject(error);
        }

        resolve(result);
      }
    );

    Readable.from(file.buffer).pipe(uploadStream);
  });
};


// 1. Upload candidate resume
exports.uploadResume = async (req, res) => {
  let uploadedFile;

  try {
    // Check whether a file was uploaded
    if (!req.file) {
      return res.status(400).json({
        message: "Please upload a resume"
      });
    }

    // Upload file to Cloudinary
    uploadedFile = await uploadToCloudinary(req.file);

    // Save resume information in MongoDB
    const resume = await Resume.create({
      userId: req.user._id,
      originalName: req.file.originalname,
      fileUrl: uploadedFile.secure_url,
      publicId: uploadedFile.public_id,
      fileType: req.file.mimetype,
      fileSize: req.file.size
    });

    res.status(201).json({
      message: "Resume uploaded successfully",
      resume
    });

  } catch (error) {

    // Remove Cloudinary file if MongoDB saving fails
    if (uploadedFile) {
      try {
        await cloudinary.uploader.destroy(uploadedFile.public_id, {
          resource_type: "raw"
        });
      } catch (cleanupError) {
        console.error("Cloudinary cleanup failed:", cleanupError.message);
      }
    }

    res.status(500).json({
      message: error.message
    });
  }
};


// 2. Get resumes uploaded by logged-in candidate
exports.getMyResumes = async (req, res) => {
  try {
    const resumes = await Resume.find({
      userId: req.user._id
    }).sort({ createdAt: -1 });

    res.status(200).json({
      count: resumes.length,
      resumes
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};


// 3. Delete candidate resume
exports.deleteResume = async (req, res) => {
  try {
    // Find resume belonging to logged-in candidate
    const resume = await Resume.findOne({
      _id: req.params.id,
      userId: req.user._id
    });

    if (!resume) {
      return res.status(404).json({
        message: "Resume not found or you are not authorized to delete it"
      });
    }

    // Delete file from Cloudinary
    await cloudinary.uploader.destroy(resume.publicId, {
      resource_type: "raw"
    });

    // Delete resume information from MongoDB
    await Resume.deleteOne({
      _id: resume._id
    });

    res.status(200).json({
      message: "Resume deleted successfully"
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};
