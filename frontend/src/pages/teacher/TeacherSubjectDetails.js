import React, { useState, useEffect, useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useParams, useNavigate } from 'react-router-dom';
import { Box, Container, Typography, Tab, Tabs, TextField, Button, Paper, Table, TableBody, TableHead, TableCell, TableRow, Dialog, DialogTitle, DialogContent, DialogActions } from '@mui/material';
import { BlueButton } from '../../components/buttonStyles';
import axios from 'axios';
import { Delete } from '@mui/icons-material'; // Import Delete icon

const TeacherSubjectDetails = () => {
    const { currentUser } = useSelector((state) => state.user);
    const { teachSubject, teachSclass } = currentUser;

    // Ensure properly handling both populated object and ID string
    const subjectID = teachSubject?._id || (typeof teachSubject === 'string' ? teachSubject : null);
    const classID = teachSclass?._id || (typeof teachSclass === 'string' ? teachSclass : null);

    // State Hooks - Must be at top level
    const [value, setValue] = useState('1');
    const [lectures, setLectures] = useState([]);
    const [assignments, setAssignments] = useState([]);
    const [submissions, setSubmissions] = useState([]); // Placeholder for now

    // Form states
    const [openLecture, setOpenLecture] = useState(false);
    const [lectureData, setLectureData] = useState({ title: '', description: '', videoUrl: '' });

    const [openAssignment, setOpenAssignment] = useState(false);
    const [assignmentData, setAssignmentData] = useState({ title: '', description: '', deadline: '' });

    // View Submissions state
    const [openSubmissions, setOpenSubmissions] = useState(false);
    const [currentAssignmentId, setCurrentAssignmentId] = useState(null);

    const REACT_APP_BASE_URL = "http://localhost:5000"; // Should come from env or context

    // Callback Wrappers for Fetch Functions
    const fetchLectures = useCallback(async () => {
        if (!subjectID) return;
        try {
            const result = await axios.get(`${REACT_APP_BASE_URL}/LectureList/${subjectID}`);
            setLectures(result.data);
        } catch (error) {
            console.error(error);
        }
    }, [subjectID, REACT_APP_BASE_URL]);

    const fetchAssignments = useCallback(async () => {
        if (!subjectID) return;
        try {
            const result = await axios.get(`${REACT_APP_BASE_URL}/AssignmentList/${subjectID}`);
            setAssignments(result.data);
        } catch (error) {
            console.error(error);
        }
    }, [subjectID, REACT_APP_BASE_URL]);

    useEffect(() => {
        fetchLectures();
        fetchAssignments();
    }, [fetchLectures, fetchAssignments]);

    const handleChange = (event, newValue) => {
        setValue(newValue);
    };

    const handleLectureSubmit = async () => {
        try {
            await axios.post(`${REACT_APP_BASE_URL}/LectureCreate`, {
                ...lectureData,
                subject: subjectID,
                teacher: currentUser._id,
            });
            setOpenLecture(false);
            fetchLectures();
            setLectureData({ title: '', description: '', videoUrl: '' });
        } catch (error) {
            console.error(error);
        }
    }

    const handleAssignmentSubmit = async () => {
        try {
            await axios.post(`${REACT_APP_BASE_URL}/AssignmentCreate`, {
                ...assignmentData,
                subject: subjectID,
                teacher: currentUser._id,
            });
            setOpenAssignment(false);
            fetchAssignments();
            setAssignmentData({ title: '', description: '', deadline: '' });
        } catch (error) {
            console.error(error);
        }
    }

    const fetchSubmissions = async (assignmentId) => {
        setCurrentAssignmentId(assignmentId);
        try {
            const result = await axios.get(`${REACT_APP_BASE_URL}/SubmissionList/${assignmentId}`);
            setSubmissions(result.data);
            setOpenSubmissions(true);
        } catch (error) {
            console.error(error);
        }
    }

    const handleGradeSubmission = async (submissionId, grade, feedback) => {
        try {
            await axios.put(`${REACT_APP_BASE_URL}/SubmissionGrade/${submissionId}`, {
                grade,
                feedback
            });
            // Optionally refresh submissions or show success feedback
        } catch (error) {
            console.error(error);
        }
    }

    // Delete Handlers
    const handleDeleteLecture = async (id) => {
        if (window.confirm("Are you sure you want to delete this lecture?")) {
            try {
                await axios.delete(`${REACT_APP_BASE_URL}/Lecture/${id}`);
                fetchLectures();
            } catch (error) {
                console.error(error);
            }
        }
    }

    const handleDeleteAssignment = async (id) => {
        if (window.confirm("Are you sure you want to delete this assignment?")) {
            try {
                await axios.delete(`${REACT_APP_BASE_URL}/Assignment/${id}`);
                fetchAssignments();
            } catch (error) {
                console.error(error);
            }
        }
    }

    // Check if teacher has a subject assigned
    if (!subjectID) {
        return <Container><Typography variant="h5">No subject assigned.</Typography></Container>;
    }

    return (
        <Container>
            <Typography variant="h4" align="center" gutterBottom>
                Subject: {teachSubject?.subName}
            </Typography>
            <Box sx={{ width: '100%', typography: 'body1' }}>
                <Tabs value={value} onChange={handleChange} centered>
                    <Tab label="Lectures" value="1" />
                    <Tab label="Assignments" value="2" />
                </Tabs>
                <Box sx={{ p: 3 }}>
                    {value === '1' && (
                        <Box>
                            <Box sx={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 2 }}>
                                <BlueButton onClick={() => setOpenLecture(true)}>Add Lecture</BlueButton>
                            </Box>
                            <Paper>
                                <Table>
                                    <TableHead>
                                        <TableRow>
                                            <TableCell>Title</TableCell>
                                            <TableCell>Description</TableCell>
                                            <TableCell>Material</TableCell>
                                            <TableCell>Date</TableCell>
                                            <TableCell>Actions</TableCell>
                                        </TableRow>
                                    </TableHead>
                                    <TableBody>
                                        {lectures.map((item) => (
                                            <TableRow key={item._id}>
                                                <TableCell>{item.title}</TableCell>
                                                <TableCell>{item.description}</TableCell>
                                                <TableCell>
                                                    {item.material ? (
                                                        <a href={`${REACT_APP_BASE_URL}/${item.material}`} target="_blank" rel="noopener noreferrer">
                                                            View
                                                        </a>
                                                    ) : '-'}
                                                </TableCell>
                                                <TableCell>{new Date(item.date).toLocaleDateString()}</TableCell>
                                                <TableCell>
                                                    <Button color="error" onClick={() => handleDeleteLecture(item._id)}>
                                                        <Delete />
                                                    </Button>
                                                </TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            </Paper>

                            <Dialog open={openLecture} onClose={() => setOpenLecture(false)}>
                                <DialogTitle>Add Lecture</DialogTitle>
                                <DialogContent>
                                    <TextField autoFocus margin="dense" label="Title" fullWidth value={lectureData.title} onChange={(e) => setLectureData({ ...lectureData, title: e.target.value })} />
                                    <TextField margin="dense" label="Description" fullWidth multiline rows={4} value={lectureData.description} onChange={(e) => setLectureData({ ...lectureData, description: e.target.value })} />
                                    <input type="file" style={{ marginTop: '10px' }} onChange={(e) => setLectureData({ ...lectureData, file: e.target.files[0] })} />
                                    {lectureData.file && (
                                        <Typography variant="body2" sx={{ mt: 1, color: 'text.secondary' }}>
                                            Selected file: {lectureData.file.name}
                                        </Typography>
                                    )}
                                    <TextField margin="dense" label="Video URL (Optional)" fullWidth value={lectureData.videoUrl} onChange={(e) => setLectureData({ ...lectureData, videoUrl: e.target.value })} />
                                </DialogContent>
                                <DialogActions>
                                    <Button onClick={() => setOpenLecture(false)}>Cancel</Button>
                                    <Button onClick={() => {
                                        const formData = new FormData();
                                        formData.append('title', lectureData.title);
                                        formData.append('description', lectureData.description);
                                        formData.append('subject', subjectID);
                                        formData.append('teacher', currentUser._id);
                                        if (lectureData.videoUrl) formData.append('videoUrl', lectureData.videoUrl);
                                        if (lectureData.file) formData.append('file', lectureData.file);

                                        axios.post(`${REACT_APP_BASE_URL}/LectureCreate`, formData, {
                                            headers: { 'Content-Type': 'multipart/form-data' }
                                        })
                                            .then(() => {
                                                setOpenLecture(false);
                                                fetchLectures();
                                                setLectureData({ title: '', description: '', videoUrl: '', file: null });
                                            })
                                            .catch((error) => console.error(error));
                                    }}>Add</Button>
                                </DialogActions>
                            </Dialog>
                        </Box>
                    )}
                    {value === '2' && (
                        <Box>
                            <Box sx={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 2 }}>
                                <BlueButton onClick={() => setOpenAssignment(true)}>Create Assignment</BlueButton>
                            </Box>
                            <Paper>
                                <Table>
                                    <TableHead>
                                        <TableRow>
                                            <TableCell>Title</TableCell>
                                            <TableCell>Before Deadline</TableCell>
                                            <TableCell>Actions</TableCell>
                                        </TableRow>
                                    </TableHead>
                                    <TableBody>
                                        {assignments.map((item) => (
                                            <TableRow key={item._id}>
                                                <TableCell>{item.title}</TableCell>
                                                <TableCell>{new Date(item.deadline).toLocaleDateString()}</TableCell>
                                                <TableCell>
                                                    <Button onClick={() => fetchSubmissions(item._id)}>View Submissions</Button>
                                                    <Button color="error" onClick={() => handleDeleteAssignment(item._id)}>
                                                        <Delete />
                                                    </Button>
                                                </TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            </Paper>

                            <Dialog open={openAssignment} onClose={() => setOpenAssignment(false)}>
                                <DialogTitle>Create Assignment</DialogTitle>
                                <DialogContent>
                                    <TextField autoFocus margin="dense" label="Title" fullWidth value={assignmentData.title} onChange={(e) => setAssignmentData({ ...assignmentData, title: e.target.value })} />
                                    <TextField margin="dense" label="Description" fullWidth multiline rows={4} value={assignmentData.description} onChange={(e) => setAssignmentData({ ...assignmentData, description: e.target.value })} />
                                    <TextField margin="dense" label="Deadline" type="date" fullWidth InputLabelProps={{ shrink: true }} value={assignmentData.deadline} onChange={(e) => setAssignmentData({ ...assignmentData, deadline: e.target.value })} />
                                </DialogContent>
                                <DialogActions>
                                    <Button onClick={() => setOpenAssignment(false)}>Cancel</Button>
                                    <Button onClick={handleAssignmentSubmit}>Create</Button>
                                </DialogActions>
                            </Dialog>

                            <Dialog open={openSubmissions} onClose={() => setOpenSubmissions(false)} fullWidth maxWidth="md">
                                <DialogTitle>Submissions</DialogTitle>
                                <DialogContent>
                                    <Table>
                                        <TableHead>
                                            <TableRow>
                                                <TableCell>Student Name</TableCell>
                                                <TableCell>Roll Num</TableCell>
                                                <TableCell>Submission</TableCell>
                                                <TableCell>Date</TableCell>
                                                <TableCell>Grade</TableCell>
                                            </TableRow>
                                        </TableHead>
                                        <TableBody>
                                            {submissions.map((sub) => (
                                                <TableRow key={sub._id}>
                                                    <TableCell>{sub.student?.name}</TableCell>
                                                    <TableCell>{sub.student?.rollNum}</TableCell>
                                                    <TableCell>
                                                        {sub.submission ? (
                                                            <a href={`${REACT_APP_BASE_URL}/${sub.submission}`} target="_blank" rel="noopener noreferrer">
                                                                View Submission
                                                            </a>
                                                        ) : 'No file'}
                                                    </TableCell>
                                                    <TableCell>{new Date(sub.date).toLocaleDateString()}</TableCell>
                                                    <TableCell>
                                                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                                            <TextField
                                                                type="number"
                                                                label="Marks"
                                                                size="small"
                                                                variant="outlined"
                                                                defaultValue={sub.grade}
                                                                onBlur={(e) => handleGradeSubmission(sub._id, e.target.value, sub.feedback)}
                                                            />
                                                            <TextField
                                                                label="Feedback"
                                                                size="small"
                                                                variant="outlined"
                                                                defaultValue={sub.feedback}
                                                                onBlur={(e) => handleGradeSubmission(sub._id, sub.grade, e.target.value)}
                                                            />
                                                        </Box>
                                                    </TableCell>
                                                </TableRow>
                                            ))}
                                            {submissions.length === 0 && <TableRow><TableCell colSpan={5} align="center">No submissions yet.</TableCell></TableRow>}
                                        </TableBody>
                                    </Table>
                                </DialogContent>
                                <DialogActions>
                                    <Button onClick={() => setOpenSubmissions(false)}>Close</Button>
                                </DialogActions>
                            </Dialog>
                        </Box>
                    )}
                </Box>
            </Box>
        </Container>
    );
};

export default TeacherSubjectDetails;
