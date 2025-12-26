import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Box, Container, Typography, Table, TableBody, TableHead, TableCell, TableRow, Paper, Button, TextField, Collapse } from '@mui/material';
import { BlueButton } from '../../components/buttonStyles';
import axios from 'axios';

const TeacherMarks = () => {
    const { currentUser } = useSelector((state) => state.user);
    const { teachSubject } = currentUser;
    const subjectID = teachSubject?._id || (typeof teachSubject === 'string' ? teachSubject : null);

    const [assignments, setAssignments] = useState([]);
    const [submissions, setSubmissions] = useState([]);
    const [openAssignmentId, setOpenAssignmentId] = useState(null);

    const REACT_APP_BASE_URL = "http://localhost:5000";

    const fetchAssignments = async () => {
        if (!subjectID) return;
        try {
            const result = await axios.get(`${REACT_APP_BASE_URL}/AssignmentList/${subjectID}`);
            setAssignments(result.data);
        } catch (error) {
            console.error(error);
        }
    };

    useEffect(() => {
        fetchAssignments();
    }, [subjectID]);

    const handleViewSubmissions = async (assignmentId) => {
        if (openAssignmentId === assignmentId) {
            setOpenAssignmentId(null); // Toggle close
            setSubmissions([]);
            return;
        }
        try {
            const result = await axios.get(`${REACT_APP_BASE_URL}/SubmissionList/${assignmentId}`);
            setSubmissions(result.data);
            setOpenAssignmentId(assignmentId);
        } catch (error) {
            console.error(error);
        }
    };

    const handleGradeSubmission = async (submissionId, grade, feedback) => {
        try {
            await axios.put(`${REACT_APP_BASE_URL}/SubmissionGrade/${submissionId}`, {
                grade,
                feedback
            });
        } catch (error) {
            console.error(error);
        }
    };

    if (!subjectID) {
        return <Container sx={{ mt: 4 }}><Typography variant="h5">No subject assigned.</Typography></Container>;
    }

    return (
        <Container sx={{ mt: 4, mb: 4 }}>
            <Typography variant="h4" align="center" gutterBottom>
                Marks & Grading
            </Typography>
            <Paper sx={{ p: 2, display: 'flex', flexDirection: 'column' }}>
                <Table>
                    <TableHead>
                        <TableRow>
                            <TableCell>Assignment Title</TableCell>
                            <TableCell>Deadline</TableCell>
                            <TableCell>Action</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {assignments.map((assignment) => (
                            <React.Fragment key={assignment._id}>
                                <TableRow>
                                    <TableCell>{assignment.title}</TableCell>
                                    <TableCell>{new Date(assignment.deadline).toLocaleDateString()}</TableCell>
                                    <TableCell>
                                        <BlueButton onClick={() => handleViewSubmissions(assignment._id)}>
                                            {openAssignmentId === assignment._id ? 'Hide Submissions' : 'View & Grade'}
                                        </BlueButton>
                                    </TableCell>
                                </TableRow>
                                <TableRow>
                                    <TableCell style={{ paddingBottom: 0, paddingTop: 0 }} colSpan={3}>
                                        <Collapse in={openAssignmentId === assignment._id} timeout="auto" unmountOnExit>
                                            <Box sx={{ margin: 1 }}>
                                                <Typography variant="h6" gutterBottom component="div">
                                                    Submissions for: {assignment.title}
                                                </Typography>
                                                <Table size="small" aria-label="purchases">
                                                    <TableHead>
                                                        <TableRow>
                                                            <TableCell>Student</TableCell>
                                                            <TableCell>Submission</TableCell>
                                                            <TableCell>Marks</TableCell>
                                                            <TableCell>Feedback</TableCell>
                                                        </TableRow>
                                                    </TableHead>
                                                    <TableBody>
                                                        {submissions.map((sub) => (
                                                            <TableRow key={sub._id}>
                                                                <TableCell>{sub.student?.name} ({sub.student?.rollNum})</TableCell>
                                                                <TableCell>
                                                                    {sub.submission ? (
                                                                        <a href={`${REACT_APP_BASE_URL}/${sub.submission}`} target="_blank" rel="noopener noreferrer">
                                                                            View File
                                                                        </a>
                                                                    ) : 'No file'}
                                                                </TableCell>
                                                                <TableCell>
                                                                    <TextField
                                                                        type="number"
                                                                        size="small"
                                                                        defaultValue={sub.grade}
                                                                        onBlur={(e) => handleGradeSubmission(sub._id, e.target.value, sub.feedback)}
                                                                        placeholder="Marks"
                                                                    />
                                                                </TableCell>
                                                                <TableCell>
                                                                    <TextField
                                                                        size="small"
                                                                        defaultValue={sub.feedback}
                                                                        onBlur={(e) => handleGradeSubmission(sub._id, sub.grade, e.target.value)}
                                                                        placeholder="Feedback"
                                                                        fullWidth
                                                                    />
                                                                </TableCell>
                                                            </TableRow>
                                                        ))}
                                                        {submissions.length === 0 && (
                                                            <TableRow>
                                                                <TableCell colSpan={4} align="center">No submissions found</TableCell>
                                                            </TableRow>
                                                        )}
                                                    </TableBody>
                                                </Table>
                                            </Box>
                                        </Collapse>
                                    </TableCell>
                                </TableRow>
                            </React.Fragment>
                        ))}
                    </TableBody>
                </Table>
            </Paper>
        </Container>
    );
};

export default TeacherMarks;
