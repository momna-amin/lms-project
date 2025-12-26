import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Button, Grid, Box, Typography, Paper, Checkbox, FormControlLabel, TextField, CssBaseline, IconButton, InputAdornment, CircularProgress, Backdrop } from '@mui/material';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import { Visibility, VisibilityOff, AccountCircle, Lock, Person, School } from '@mui/icons-material';
import { lightBlue, deepPurple } from '@mui/material/colors';
import styled from 'styled-components';
import { loginUser } from '../redux/userRelated/userHandle';
import Popup from '../components/Popup';

const defaultTheme = createTheme();

const LoginPage = ({ role }) => {

    const dispatch = useDispatch()
    const navigate = useNavigate()

    const { status, currentUser, response, error, currentRole } = useSelector(state => state.user);;

    const [toggle, setToggle] = useState(false)
    const [guestLoader, setGuestLoader] = useState(false)
    const [loader, setLoader] = useState(false)
    const [showPopup, setShowPopup] = useState(false);
    const [message, setMessage] = useState("");

    const [emailError, setEmailError] = useState(false);
    const [passwordError, setPasswordError] = useState(false);
    const [rollNumberError, setRollNumberError] = useState(false);
    const [studentNameError, setStudentNameError] = useState(false);

    const handleSubmit = (event) => {
        event.preventDefault();

        if (role === "Student") {
            const rollNum = event.target.rollNumber.value;
            const studentName = event.target.studentName.value;
            const password = event.target.password.value;

            if (!rollNum || !studentName || !password) {
                if (!rollNum) setRollNumberError(true);
                if (!studentName) setStudentNameError(true);
                if (!password) setPasswordError(true);
                return;
            }
            const fields = { rollNum, studentName, password }
            setLoader(true)
            dispatch(loginUser(fields, role))
        }

        else {
            const email = event.target.email.value;
            const password = event.target.password.value;

            if (!email || !password) {
                if (!email) setEmailError(true);
                if (!password) setPasswordError(true);
                return;
            }

            const fields = { email, password }
            setLoader(true)
            dispatch(loginUser(fields, role))
        }
    };

    const handleInputChange = (event) => {
        const { name } = event.target;
        if (name === 'email') setEmailError(false);
        if (name === 'password') setPasswordError(false);
        if (name === 'rollNumber') setRollNumberError(false);
        if (name === 'studentName') setStudentNameError(false);
    };

    const guestModeHandler = () => {
        const password = "zxc"

        if (role === "Admin") {
            const email = "yogendra@12"
            const fields = { email, password }
            setGuestLoader(true)
            dispatch(loginUser(fields, role))
        }
        else if (role === "Student") {
            const rollNum = "1"
            const studentName = "Dipesh Awasthi"
            const fields = { rollNum, studentName, password }
            setGuestLoader(true)
            dispatch(loginUser(fields, role))
        }
        else if (role === "Teacher") {
            const email = "tony@12"
            const fields = { email, password }
            setGuestLoader(true)
            dispatch(loginUser(fields, role))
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
        else if (status === 'failed') {
            setMessage(response)
            setShowPopup(true)
            setLoader(false)
        }
        else if (status === 'error') {
            setMessage("Network Error")
            setShowPopup(true)
            setLoader(false)
            setGuestLoader(false)
        }
    }, [status, currentRole, navigate, error, response, currentUser]);

    // Custom Input Style to match the dark bar look from the image
    const customInputStyle = {
        '& .MuiOutlinedInput-root': {
            backgroundColor: '#334155', // Dark slate
            color: 'white',
            borderRadius: '4px',
            marginBottom: '10px',
            '& fieldset': { border: 'none' }, // Remove default border
            '&:hover fieldset': { border: 'none' },
            '&.Mui-focused fieldset': { border: 'none' },
        },
        '& .MuiInputBase-input': {
            color: 'white', // Text color
            '&:-webkit-autofill': {
                WebkitBoxShadow: '0 0 0 1000px #334155 inset', // Force dark background
                WebkitTextFillColor: 'white', // Force white text
                transition: 'background-color 5000s ease-in-out 0s',
            },
        },
        '& .MuiInputLabel-root': { color: '#94a3b8' }, // Light gray placeholder
        '& .MuiInputLabel-root.Mui-focused': { color: '#94a3b8' },
        '& .MuiInputAdornment-root': { color: 'white' }
    };

    return (
        <ThemeProvider theme={defaultTheme}>
            <Box sx={{
                minHeight: '100vh',
                background: 'linear-gradient(45deg, #a18cd1 0%, #fbc2eb 100%)', // Colorful Blur Gradient
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                padding: 2
            }}>
                <CssBaseline />

                <Paper elevation={10} sx={{
                    position: 'relative',
                    width: '100%',
                    maxWidth: '400px',
                    borderRadius: '20px',
                    background: 'rgba(255, 255, 255, 0.2)', // Glass effect
                    backdropFilter: 'blur(15px)',
                    border: '1px solid rgba(255, 255, 255, 0.3)',
                    padding: '60px 30px 30px 30px',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.37)',
                    marginTop: '40px' // Extra space for top icon
                }}>
                    {/* Floating Top Icon */}
                    <Box sx={{
                        position: 'absolute',
                        top: '-50px',
                        width: '100px',
                        height: '100px',
                        borderRadius: '50%',
                        backgroundColor: '#0f172a', // Dark Navy
                        display: 'flex',
                        justifyContent: 'center',
                        alignItems: 'center',
                        boxShadow: '0 4px 20px rgba(0,0,0,0.3)',
                        border: '4px solid rgba(255,255,255,0.2)'
                    }}>
                        <Person sx={{ fontSize: '50px', color: 'white' }} />
                    </Box>

                    {/* Role Title */}
                    <Typography variant="h5" sx={{ mb: 3, fontWeight: 'bold', color: '#1e293b' }}>
                        {role} Login
                    </Typography>

                    <Box component="form" noValidate onSubmit={handleSubmit} sx={{ width: '100%' }}>

                        {role === "Student" ? (
                            <>
                                <TextField
                                    margin="none"
                                    required
                                    fullWidth
                                    id="rollNumber"
                                    placeholder="Roll Number"
                                    name="rollNumber"
                                    autoComplete="off"
                                    type="number"
                                    autoFocus
                                    error={rollNumberError}
                                    sx={customInputStyle}
                                    InputProps={{
                                        startAdornment: (
                                            <InputAdornment position="start">
                                                <School sx={{ color: 'white' }} />
                                            </InputAdornment>
                                        ),
                                    }}
                                />
                                <TextField
                                    margin="none"
                                    required
                                    fullWidth
                                    id="studentName"
                                    placeholder="Student Name"
                                    name="studentName"
                                    autoComplete="name"
                                    error={studentNameError}
                                    sx={customInputStyle}
                                    InputProps={{
                                        startAdornment: (
                                            <InputAdornment position="start">
                                                <AccountCircle sx={{ color: 'white' }} />
                                            </InputAdornment>
                                        ),
                                    }}
                                />
                            </>
                        ) : (
                            <TextField
                                margin="none"
                                required
                                fullWidth
                                id="email"
                                placeholder="Email ID"
                                name="email"
                                autoComplete="email"
                                autoFocus
                                error={emailError}
                                sx={customInputStyle}
                                InputProps={{
                                    startAdornment: (
                                        <InputAdornment position="start">
                                            <Person sx={{ color: 'white' }} />
                                        </InputAdornment>
                                    ),
                                }}
                            />
                        )}

                        <TextField
                            margin="none"
                            required
                            fullWidth
                            name="password"
                            placeholder="Password"
                            type={toggle ? 'text' : 'password'}
                            id="password"
                            autoComplete="current-password"
                            error={passwordError}
                            sx={customInputStyle}
                            InputProps={{
                                startAdornment: (
                                    <InputAdornment position="start">
                                        <Lock sx={{ color: 'white' }} />
                                    </InputAdornment>
                                ),
                                endAdornment: (
                                    <InputAdornment position="end">
                                        <IconButton onClick={() => setToggle(!toggle)} edge="end" sx={{ color: 'white' }}>
                                            {toggle ? <Visibility /> : <VisibilityOff />}
                                        </IconButton>
                                    </InputAdornment>
                                ),
                            }}
                        />

                        <Grid container sx={{ display: "flex", justifyContent: "space-between", alignItems: 'center', mt: 1, mb: 3 }}>
                            <FormControlLabel
                                control={<Checkbox value="remember" sx={{ color: '#334155' }} />}
                                label={<Typography variant="body2" sx={{ color: '#334155' }}>Remember me</Typography>}
                            />
                            <StyledLink href="#">
                                Forgot Password?
                            </StyledLink>
                        </Grid>

                        <Button
                            type="submit"
                            fullWidth
                            variant="contained"
                            sx={{
                                mt: 1,
                                mb: 2,
                                height: '50px',
                                borderRadius: '8px',
                                background: 'linear-gradient(90deg, #4b6cb7 0%, #182848 100%)', // Blue gradient
                                fontSize: '1.1rem',
                                fontWeight: 'bold',
                                textTransform: 'uppercase',
                                boxShadow: '0 4px 15px rgba(0,0,0,0.2)'
                            }}
                        >
                            {loader ? <CircularProgress size={24} color="inherit" /> : "LOGIN"}
                        </Button>

                        <Button
                            fullWidth
                            onClick={guestModeHandler}
                            sx={{ color: '#334155', borderColor: '#334155', borderRadius: '8px' }}
                            variant="outlined"
                        >
                            Login as Guest
                        </Button>

                        {role === "Admin" &&
                            <Box sx={{ display: 'flex', justifyContent: 'center', mt: 2 }}>
                                <Typography variant="body2" color="#334155">
                                    Don't have an account?{' '}
                                    <Link to="/Adminregister" style={{ color: '#182848', textDecoration: 'none', fontWeight: 'bold' }}>
                                        Sign up
                                    </Link>
                                </Typography>
                            </Box>
                        }
                    </Box>
                </Paper>
            </Box>

            <Backdrop
                sx={{ color: '#fff', zIndex: (theme) => theme.zIndex.drawer + 1 }}
                open={guestLoader}
            >
                <CircularProgress color="primary" />
                Please Wait
            </Backdrop>
            <Popup message={message} setShowPopup={setShowPopup} showPopup={showPopup} />
        </ThemeProvider>
    );
}

export default LoginPage

const StyledLink = styled(Link)`
  text-decoration: none;
  color: #334155;
  font-size: 0.9rem;
  font-weight: 500;
  &:hover {
    text-decoration: underline;
  }
`;
