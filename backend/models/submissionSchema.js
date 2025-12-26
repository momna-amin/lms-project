const mongoose = require("mongoose");

const submissionSchema = new mongoose.Schema({
    assignment: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'assignment',
        required: true,
    },
    student: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'student',
        required: true,
    },
    submission: {
        type: String, // URL or text content
        required: true,
    },
    date: {
        type: Date,
        default: Date.now,
    },
    // Optional: Grade/Feedback
    grade: {
        type: Number,
    },
    feedback: {
        type: String,
    }
}, { timestamps: true });

module.exports = mongoose.model("submission", submissionSchema);
