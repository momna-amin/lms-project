import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Box, Container, Typography, Table, TableBody, TableHead, TableCell, TableRow, Paper } from '@mui/material';
import axios from 'axios';

const StudentMarks = () => {
    const { currentUser } = useSelector((state) => state.user);
    const [assignments, setAssignments] = useState([]);
    const REACT_APP_BASE_URL = "http://localhost:5000";

    useEffect(() => {
        const fetchMarks = async () => {
            try {
                // We need to fetch all assignments for the student's class/subjects
                // OR we can fetch submissions directly if we want to show only submitted ones.
                // However, a 'Marks' page usually shows all graded work.
                // Let's assume we can fetch all assignments and then match with submissions.

                // For simplicity given the current API, getting submissions by Student ID would be ideal,
                // but we only have `SubmissionList/:assignmentId`.
                // A better approach with current APIs: Get all assignments, then check for submissions.
                // But getting all assignments for all subjects might be tricky without a loop.

                // Let's use the `StudentSubjects` logic: get subjects -> get assignments for subjects -> get submissions.
                // Actually, let's just create a new specialized frontend logic here:
                // 1. Get Student Class/Subjects.
                // 2. Fetch all assignments for those subjects.
                // 3. For each assignment, check if there's a submission for this student.
                // This might be heavy. 

                // ALTERNATIVE: Just show what we can easily get. 
                // Let's fetch the Subject List first.
                // Then fetch assignments for each subject.
                // Then see if we can find the student's submission.

                // Wait, `StudentSubjectDetails` fetches assignments. When we open it, we see "Submit" button.
                // If we want a "Marks" page, we want a list of grades.
                // I will assume for now we just want to see the list of assignments and if they are graded.

                // Correct approach with current standard APIs:
                // We don't have a single "Get All Student Grades" API.
                // I will add a simple loop here because I cannot change backend easily without permission and it's safer to reuse APIs.

                // Actually, I can use `axios.get(url/Student/id)` to get details but that doesn't return grades.

                // Let's fetch all subjects first.
                const studentID = currentUser._id;
                // We need to know the subjects. `currentUser.examResult` exists? `currentUser.attendance`?
                // The student schema has `sclassName` but subjects are linked to class.
                // Let's fetch `ClassSubjects/:id` using `currentUser.sclassName._id`.

                const classId = currentUser.sclassName._id;
                const subjectsResult = await axios.get(`${REACT_APP_BASE_URL}/ClassSubjects/${classId}`);
                const subjects = subjectsResult.data;

                let allData = [];

                for (const subject of subjects) {
                    const assignmentsResult = await axios.get(`${REACT_APP_BASE_URL}/AssignmentList/${subject._id}`);
                    const subjectAssignments = assignmentsResult.data;

                    for (const assignment of subjectAssignments) {
                        // Check submissions for this assignment
                        // We need to find *this student's* submission
                        const submissionsResult = await axios.get(`${REACT_APP_BASE_URL}/SubmissionList/${assignment._id}`);
                        const mySubmission = submissionsResult.data.find(sub => sub.student?._id === studentID);

                        if (mySubmission) {
                            allData.push({
                                subject: subject.subName,
                                assignment: assignment.title,
                                date: mySubmission.date,
                                grade: mySubmission.grade,
                                feedback: mySubmission.feedback,
                            });
                        }
                    }
                }
                setAssignments(allData);

            } catch (error) {
                console.error(error);
            }
        };

        if (currentUser && currentUser.sclassName) {
            fetchMarks();
        }
    }, [currentUser, REACT_APP_BASE_URL]);

    return (
        <Container sx={{ mt: 4, mb: 4 }}>
            <Typography variant="h4" align="center" gutterBottom>
                My Marks
            </Typography>
            <Paper sx={{ p: 2 }}>
                <Table>
                    <TableHead>
                        <TableRow>
                            <TableCell>Subject</TableCell>
                            <TableCell>Assignment</TableCell>
                            <TableCell>Date Submitted</TableCell>
                            <TableCell>Marks</TableCell>
                            <TableCell>Feedback</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {assignments.map((row, index) => (
                            <TableRow key={index}>
                                <TableCell>{row.subject}</TableCell>
                                <TableCell>{row.assignment}</TableCell>
                                <TableCell>{new Date(row.date).toLocaleDateString()}</TableCell>
                                <TableCell>{row.grade || "Not Graded"}</TableCell>
                                <TableCell>{row.feedback || "-"}</TableCell>
                            </TableRow>
                        ))}
                        {assignments.length === 0 && (
                            <TableRow>
                                <TableCell colSpan={5} align="center">No graded assignments found yet.</TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
            </Paper>
        </Container>
    );
};

export default StudentMarks;
