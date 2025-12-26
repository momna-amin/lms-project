import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Grid,
  Paper,
  Box,
  Container,
  CircularProgress,
  Backdrop,
  Typography
} from '@mui/material';
import { AccountCircle, School, Group } from '@mui/icons-material';
import styled from 'styled-components';
import { useDispatch, useSelector } from 'react-redux';
import { loginUser } from '../redux/userRelated/userHandle';
import Popup from '../components/Popup';

const ChooseUser = ({ visitor }) => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const password = "zxc"

  const { status, currentUser, currentRole } = useSelector(state => state.user);;

  const [loader, setLoader] = useState(false)
  const [showPopup, setShowPopup] = useState(false);
  const [message, setMessage] = useState("");

  const navigateHandler = (user) => {
    if (user === "Admin") {
      if (visitor === "guest") {
        const email = "yogendra@12"
        const fields = { email, password }
        setLoader(true)
        dispatch(loginUser(fields, user))
      }
      else {
        navigate('/Adminlogin');
      }
    }

    else if (user === "Student") {
      if (visitor === "guest") {
        const rollNum = "1"
        const studentName = "Dipesh Awasthi"
        const fields = { rollNum, studentName, password }
        setLoader(true)
        dispatch(loginUser(fields, user))
      }
      else {
        navigate('/Studentlogin');
      }
    }

    else if (user === "Teacher") {
      if (visitor === "guest") {
        const email = "tony@12"
        const fields = { email, password }
        setLoader(true)
        dispatch(loginUser(fields, user))
      }
      else {
        navigate('/Teacherlogin');
      }
    }
  }

  useEffect(() => {
    if (status === 'success' || currentUser !== null) {
      if (currentRole === 'Admin') {
        navigate('/Admin/dashboard');
      }
      else if (currentRole === 'Student') {
        navigate('/Student/dashboard');
      } else if (currentRole === 'Teacher') {
        navigate('/Teacher/dashboard');
      }
    }
    else if (status === 'error') {
      setLoader(false)
      setMessage("Network Error")
      setShowPopup(true)
    }
  }, [status, currentRole, navigate, currentUser]);

  return (
    <StyledContainer>
      <Container maxWidth="lg">
        <Box sx={{ mb: 6, textAlign: 'center' }}>
          <Typography variant="h3" sx={{ fontWeight: 'bold', color: 'white', textShadow: '0 2px 4px rgba(0,0,0,0.2)' }}>
            Select User
          </Typography>
        </Box>
        <Grid container spacing={4} justifyContent="center" alignItems="stretch">
          <Grid item xs={12} sm={6} md={4}>
            <GlassCard elevation={3} onClick={() => navigateHandler("Admin")}>
              <Box>
                <IconBox>
                  <AccountCircle sx={{ fontSize: '60px', color: '#4b6cb7' }} />
                </IconBox>
                <StyledTypography>
                  Admin
                </StyledTypography>
              </Box>
              <Description>
                Login as an administrator to access the dashboard to manage app data.
              </Description>
            </GlassCard>
          </Grid>
          <Grid item xs={12} sm={6} md={4}>
            <GlassCard elevation={3} onClick={() => navigateHandler("Student")}>
              <Box>
                <IconBox>
                  <School sx={{ fontSize: '60px', color: '#4b6cb7' }} />
                </IconBox>
                <StyledTypography>
                  Student
                </StyledTypography>
              </Box>
              <Description>
                Login as a student to explore course materials and assignments.
              </Description>
            </GlassCard>
          </Grid>
          <Grid item xs={12} sm={6} md={4}>
            <GlassCard elevation={3} onClick={() => navigateHandler("Teacher")}>
              <Box>
                <IconBox>
                  <Group sx={{ fontSize: '60px', color: '#4b6cb7' }} />
                </IconBox>
                <StyledTypography>
                  Teacher
                </StyledTypography>
              </Box>
              <Description>
                Login as a teacher to create courses, assignments, and track student progress.
              </Description>
            </GlassCard>
          </Grid>
        </Grid>
      </Container>
      <Backdrop
        sx={{ color: '#fff', zIndex: (theme) => theme.zIndex.drawer + 1 }}
        open={loader}
      >
        <CircularProgress color="inherit" />
        Please Wait
      </Backdrop>
      <Popup message={message} setShowPopup={setShowPopup} showPopup={showPopup} />
    </StyledContainer>
  );
};

export default ChooseUser;

const StyledContainer = styled.div`
  background: linear-gradient(45deg, #a18cd1 0%, #fbc2eb 100%);
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 2rem;
`;

const GlassCard = styled(Paper)`
  padding: 40px 20px;
  text-align: center;
  background: rgba(255, 255, 255, 0.25) !important;
  backdrop-filter: blur(15px);
  border-radius: 20px !important;
  border: 1px solid rgba(255, 255, 255, 0.3);
  cursor: pointer;
  transition: all 0.3s ease-in-out;
  color: #1e293b;
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: center;

  &:hover {
    transform: translateY(-10px);
    background: rgba(255, 255, 255, 0.4) !important;
    box-shadow: 0 8px 32px 0 rgba(31, 38, 135, 0.37);
  }
`;

const IconBox = styled.div`
  margin-bottom: 20px;
  background: rgba(255,255,255,0.5);
  width: 100px;
  height: 100px;
  border-radius: 50%;
  display: flex;
  justify-content: center;
  align-items: center;
  margin-left: auto;
  margin-right: auto;
`;

const StyledTypography = styled.h2`
  margin-bottom: 10px;
  color: #1e293b;
  font-family: 'Poppins', sans-serif;
`;

const Description = styled.p`
  color: #475569;
  font-family: 'Poppins', sans-serif;
  line-height: 1.5;
`;