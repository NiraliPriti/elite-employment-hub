
const mongoose = require("mongoose");

const resumeSchema = new mongoose.Schema(
  {
    // Candidate who uploaded the resume
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    // Original name of uploaded file
    originalName: {
      type: String,
      required: true
    },

    // Cloudinary file URL
    fileUrl: {
      type: String,
      required: true
    },

    // Cloudinary public ID
    publicId: {
      type: String,
      required: true
    },

    // File format (pdf, doc, docx)
    fileType: {
      type: String,
      required: true
    },

    // File size in bytes
    fileSize: {
      type: Number,
      required: true
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("Resume", resumeSchema);
