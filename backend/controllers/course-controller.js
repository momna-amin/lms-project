const Lecture = require('../models/lectureSchema.js');
const Assignment = require('../models/assignmentSchema.js');
const Submission = require('../models/submissionSchema.js');

// Lecture Controllers

const createLecture = async (req, res) => {
    try {
        const lectureData = {
            ...req.body,
            material: req.file ? req.file.path : req.body.material
        };
        const lecture = new Lecture(lectureData);
        const result = await lecture.save();
        res.send(result);
    } catch (err) {
        res.status(500).json(err);
    }
};

const getLectures = async (req, res) => {
    try {
        const lectures = await Lecture.find({ subject: req.params.id });
        res.send(lectures);
    } catch (err) {
        res.status(500).json(err);
    }
};

// Assignment Controllers

const createAssignment = async (req, res) => {
    try {
        const assignment = new Assignment(req.body);
        const result = await assignment.save();
        res.send(result);
    } catch (err) {
        res.status(500).json(err);
    }
};

const getAssignments = async (req, res) => {
    try {
        const assignments = await Assignment.find({ subject: req.params.id });
        res.send(assignments);
    } catch (err) {
        res.status(500).json(err);
    }
};

// Submission Controllers

const createSubmission = async (req, res) => {
    try {
        const submissionData = {
            ...req.body,
            submission: req.file ? req.file.path : req.body.submission // Use file path if valid
        };
        const submission = new Submission(submissionData);
        const result = await submission.save();
        res.send(result);
    } catch (err) {
        res.status(500).json(err);
    }
};

const getSubmissions = async (req, res) => { // Get submissions for a specific assignment
    try {
        const submissions = await Submission.find({ assignment: req.params.id }).populate('student', 'name rollNum');
        res.send(submissions);
    } catch (err) {
        res.status(500).json(err);
    }
};

const gradeSubmission = async (req, res) => {
    try {
        const submission = await Submission.findById(req.params.id);
        if (!submission) return res.status(404).json({ message: "Submission not found" });

        submission.grade = req.body.grade;
        submission.feedback = req.body.feedback;
        await submission.save();
        res.status(200).json(submission);
    } catch (err) {
        res.status(500).json(err);
    }
};

const deleteLecture = async (req, res) => {
    try {
        const result = await Lecture.findByIdAndDelete(req.params.id);
        if (!result) return res.status(404).json({ message: "Lecture not found" });
        res.status(200).json({ message: "Lecture deleted successfully" });
    } catch (error) {
        res.status(500).json(error);
    }
};

const deleteAssignment = async (req, res) => {
    try {
        const result = await Assignment.findByIdAndDelete(req.params.id);
        if (!result) return res.status(404).json({ message: "Assignment not found" });

        // Optionally delete associated submissions here if needed
        await Submission.deleteMany({ assignment: req.params.id });

        res.status(200).json({ message: "Assignment deleted successfully" });
    } catch (error) {
        res.status(500).json(error);
    }
};

const deleteSubmission = async (req, res) => {
    try {
        const result = await Submission.findByIdAndDelete(req.params.id);
        if (!result) return res.status(404).json({ message: "Submission not found" });
        res.status(200).json({ message: "Submission deleted successfully" });
    } catch (error) {
        res.status(500).json(error);
    }
};

module.exports = {
    createLecture,
    getLectures,
    createAssignment,
    getAssignments,
    createSubmission,
    getSubmissions,
    gradeSubmission,
    deleteLecture,
    deleteAssignment,
    deleteSubmission
};
