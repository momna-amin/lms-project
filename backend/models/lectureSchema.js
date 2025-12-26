const mongoose = require("mongoose");

const lectureSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
    },
    description: {
        type: String,
        required: true,
    },
    date: {
        type: Date,
        default: Date.now,
        required: true,
    },
    subject: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'subject',
        required: true,
    },
    teacher: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'teacher',
        required: true,
    },
    material: {
        type: String, // Path to the uploaded file
    },
    // Optional: Add video URL or file path if needed later
    videoUrl: {
        type: String,
    }
}, { timestamps: true });

module.exports = mongoose.model("lecture", lectureSchema);
