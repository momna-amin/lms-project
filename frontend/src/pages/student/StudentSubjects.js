import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { getSubjectList } from '../../redux/sclassRelated/sclassHandle';
import { BottomNavigation, BottomNavigationAction, Container, Paper, Table, TableBody, TableHead, Typography } from '@mui/material';
import { getUserDetails } from '../../redux/userRelated/userHandle';
import CustomBarChart from '../../components/CustomBarChart'
import { useNavigate } from 'react-router-dom';

import InsertChartIcon from '@mui/icons-material/InsertChart';
import InsertChartOutlinedIcon from '@mui/icons-material/InsertChartOutlined';
import TableChartIcon from '@mui/icons-material/TableChart';
import TableChartOutlinedIcon from '@mui/icons-material/TableChartOutlined';
import { StyledTableCell, StyledTableRow } from '../../components/styles';

const StudentSubjects = () => {

    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { subjectsList, sclassDetails } = useSelector((state) => state.sclass);
    const { currentUser, loading, response, error } = useSelector((state) => state.user);

    useEffect(() => {
        dispatch(getUserDetails(currentUser._id, "Student"));
        if (currentUser.sclassName) {
            dispatch(getSubjectList(currentUser.sclassName._id, "ClassSubjects"));
        }
    }, [dispatch, currentUser._id, currentUser.sclassName]);

    if (response) { console.log(response) }
    else if (error) { console.log(error) }

    return (
        <Container sx={{ mt: 4, mb: 4 }}>
            {loading ? (
                <div>Loading...</div>
            ) : (
                <Paper sx={{ p: 2, display: 'flex', flexDirection: 'column' }}>
                    <Typography variant="h4" align="center" gutterBottom>
                        Class Details
                    </Typography>
                    <Typography variant="h5" gutterBottom>
                        You are currently in Class {sclassDetails && sclassDetails.sclassName}
                    </Typography>
                    <Typography variant="h6" gutterBottom>
                        And these are the subjects:
                    </Typography>
                    <Table>
                        <TableHead>
                            <StyledTableRow>
                                <StyledTableCell>Subject Name</StyledTableCell>
                                <StyledTableCell>Subject Code</StyledTableCell>
                                <StyledTableCell>Action</StyledTableCell>
                            </StyledTableRow>
                        </TableHead>
                        <TableBody>
                            {subjectsList && subjectsList.map((subject, index) => (
                                <StyledTableRow key={index}>
                                    <StyledTableCell>{subject.subName}</StyledTableCell>
                                    <StyledTableCell>{subject.subCode}</StyledTableCell>
                                    <StyledTableCell>
                                        <div style={{ cursor: 'pointer', textDecoration: 'underline', color: 'blue' }} onClick={() => navigate(`/Student/subjects/${subject._id}`)}>
                                            View Details
                                        </div>
                                    </StyledTableCell>
                                </StyledTableRow>
                            ))}
                        </TableBody>
                    </Table>
                </Paper>
            )}
        </Container>
    );
};

export default StudentSubjects;