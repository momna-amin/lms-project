import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';
import { Box, Container, Typography, Tab, Tabs, Button, Paper, Table, TableBody, TableHead, TableCell, TableRow, Dialog, DialogTitle, DialogContent, DialogActions, TextField } from '@mui/material';
import axios from 'axios';

const StudentSubjectDetails = () => {
    const { subjectID } = useParams();
    const { currentUser } = useSelector((state) => state.user);
    const [subjectDetails, setSubjectDetails] = useState(null);

    const [value, setValue] = useState('1');
    const [lectures, setLectures] = useState([]);
    const [assignments, setAssignments] = useState([]);

    const [openSubmit, setOpenSubmit] = useState(false);
    const [submissionFile, setSubmissionFile] = useState(null);
    const [selectedAssignment, setSelectedAssignment] = useState(null);
    const REACT_APP_BASE_URL = "http://localhost:5000";

    const fetchSubjectDetails = async () => {
        try {
            const result = await axios.get(`${REACT_APP_BASE_URL}/Subject/${subjectID}`);
            setSubjectDetails(result.data);
        } catch (error) {
            console.error(error);
        }
    }

    const fetchLectures = async () => {
        try {
            const result = await axios.get(`${REACT_APP_BASE_URL}/LectureList/${subjectID}`);
            setLectures(result.data);
        } catch (error) {
            console.error(error);
        }
    }

    const fetchAssignments = async () => {
        try {
            const result = await axios.get(`${REACT_APP_BASE_URL}/AssignmentList/${subjectID}`);
            setAssignments(result.data);
        } catch (error) {
            console.error(error);
        }
    }

    useEffect(() => {
        fetchSubjectDetails();
        fetchLectures();
        fetchAssignments();
    }, [subjectID]);

    const handleChange = (event, newValue) => {
        setValue(newValue);
    };
    const handleSubmissionSubmit = async () => {
        if (!selectedAssignment || !submissionFile) return;

        const formData = new FormData();
        formData.append('assignment', selectedAssignment._id);
        formData.append('student', currentUser._id);
        formData.append('file', submissionFile);

        try {
            await axios.post(`${REACT_APP_BASE_URL}/SubmissionCreate`, formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });
            setOpenSubmit(false);
            setSubmissionFile(null);
            alert('Assignment submitted successfully!');
        } catch (error) {
            console.error(error);
            alert('Failed to submit assignment.');
        }
    };

    const openSubmissionDialog = (assignment) => {
        setSelectedAssignment(assignment);
        setOpenSubmit(true);
    };

    const LectureSection = () => (
        <Box>
            <Paper>
                <Table>
                    <TableHead>
                        <TableRow>
                            <TableCell>Title</TableCell>
                            <TableCell>Description</TableCell>
                            <TableCell>Material</TableCell>
                            <TableCell>Date</TableCell>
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
                                            View Material
                                        </a>
                                    ) : '-'}
                                </TableCell>
                                <TableCell>{new Date(item.date).toLocaleDateString()}</TableCell>
                            </TableRow>
                        ))}
                        {lectures.length === 0 && <TableRow><TableCell colSpan={4} align="center">No lectures yet.</TableCell></TableRow>}
                    </TableBody>
                </Table>
            </Paper>
        </Box>
    );

    const AssignmentSection = () => (
        <Box>
            <Paper>
                <Table>
                    <TableHead>
                        <TableRow>
                            <TableCell>Title</TableCell>
                            <TableCell>Description</TableCell>
                            <TableCell>Deadline</TableCell>
                            <TableCell>Action</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {assignments.map((item) => (
                            <TableRow key={item._id}>
                                <TableCell>{item.title}</TableCell>
                                <TableCell>{item.description}</TableCell>
                                <TableCell>{new Date(item.deadline).toLocaleDateString()}</TableCell>
                                <TableCell>
                                    <Button variant="contained" size="small" onClick={() => openSubmissionDialog(item)}>Submit</Button>
                                </TableCell>
                            </TableRow>
                        ))}
                        {assignments.length === 0 && <TableRow><TableCell colSpan={4} align="center">No assignments yet.</TableCell></TableRow>}
                    </TableBody>
                </Table>
            </Paper>

            <Dialog open={openSubmit} onClose={() => setOpenSubmit(false)}>
                <DialogTitle>Submit Assignment: {selectedAssignment?.title}</DialogTitle>
                <DialogContent>
                    <input
                        type="file"
                        accept="application/pdf,image/*"
                        onChange={(e) => setSubmissionFile(e.target.files[0])}
                        style={{ marginTop: '20px', width: '100%' }}
                    />
                    {submissionFile && (
                        <Typography variant="body2" sx={{ mt: 1, color: 'text.secondary' }}>
                            Selected file: {submissionFile.name}
                        </Typography>
                    )}
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setOpenSubmit(false)}>Cancel</Button>
                    <Button onClick={handleSubmissionSubmit} disabled={!submissionFile}>Submit</Button>
                </DialogActions>
            </Dialog>
        </Box>
    );

    return (
        <Container>
            <Typography variant="h4" align="center" gutterBottom>
                {subjectDetails ? subjectDetails.subName : 'Subject Details'}
            </Typography>
            <Box sx={{ width: '100%', typography: 'body1' }}>
                <Tabs value={value} onChange={handleChange} centered>
                    <Tab label="Lectures" value="1" />
                    <Tab label="Assignments" value="2" />
                </Tabs>
                <Box sx={{ p: 3 }}>
                    {value === '1' && <LectureSection />}
                    {value === '2' && <AssignmentSection />}
                </Box>
            </Box>
        </Container>
    );
};

export default StudentSubjectDetails;
