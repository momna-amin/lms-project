import { Link } from 'react-router-dom';
import { Container, Grid, Box, Button, IconButton } from '@mui/material';
import { Brightness4, Brightness7 } from '@mui/icons-material';
import styled from 'styled-components';
import { LightPurpleButton } from '../components/buttonStyles';
import { useThemeContext } from '../context/ThemeContext';

const Homepage = () => {
    const { mode, toggleTheme } = useThemeContext();

    return (
        <StyledContainer>
            <ThemeToggleBox>
                <IconButton onClick={toggleTheme} sx={{ color: 'white', bgcolor: 'rgba(255,255,255,0.2)', '&:hover': { bgcolor: 'rgba(255,255,255,0.3)' } }}>
                    {mode === 'dark' ? <Brightness7 /> : <Brightness4 />}
                </IconButton>
            </ThemeToggleBox>

            <Grid container spacing={0} justifyContent="center" sx={{ zIndex: 1 }}>
                <Grid item xs={12} md={6}>
                    <GlassPaper elevation={3}>
                        <StyledTitle>
                            Welcome to
                            <br />
                            <GradientText>
                                Learning Management
                                <br />
                                System
                            </GradientText>
                        </StyledTitle>
                        <StyledText>
                            Streamline school management, class organization, and add students and faculty.
                            Assess performance and provide feedback seamlessly.
                        </StyledText>
                        <StyledBox>
                            <StyledLink to="/choose">
                                <LightPurpleButton variant="contained" fullWidth sx={{
                                    background: 'linear-gradient(90deg, #4b6cb7 0%, #182848 100%)',
                                    color: 'white',
                                    padding: '12px',
                                    fontWeight: 'bold',
                                    fontSize: '1rem',
                                    boxShadow: '0 4px 15px rgba(0,0,0,0.2)'
                                }}>
                                    Login
                                </LightPurpleButton>
                            </StyledLink>
                            <StyledLink to="/chooseasguest">
                                <Button variant="outlined" fullWidth
                                    sx={{
                                        mt: 2,
                                        mb: 3,
                                        color: "#334155",
                                        borderColor: "#334155",
                                        padding: '10px',
                                        fontWeight: '600',
                                        '&:hover': {
                                            borderColor: '#182848',
                                            backgroundColor: 'rgba(25, 118, 210, 0.04)'
                                        }
                                    }}
                                >
                                    Login as Guest
                                </Button>
                            </StyledLink>
                            <StyledText>
                                Don't have an account?{' '}
                                <Link to="/Adminregister" style={{ color: "#182848", fontWeight: 'bold', textDecoration: 'none' }}>
                                    Sign up
                                </Link>
                            </StyledText>
                        </StyledBox>
                    </GlassPaper>
                </Grid>
            </Grid>
        </StyledContainer>
    );
};

export default Homepage;

const StyledContainer = styled(Container)`
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  width: 100vw;
  max-width: 100% !important;
  position: relative;
  background: linear-gradient(45deg, #a18cd1 0%, #fbc2eb 100%);
`;

const ThemeToggleBox = styled(Box)`
  position: absolute;
  top: 20px;
  right: 20px;
  z-index: 10;
`;

const GlassPaper = styled.div`
  padding: 40px;
  width: 100%;
  border-radius: 24px;
  background: rgba(255, 255, 255, 0.25);
  backdrop-filter: blur(15px);
  -webkit-backdrop-filter: blur(15px);
  box-shadow: 0 8px 32px 0 rgba(31, 38, 135, 0.37);
  border: 1px solid rgba(255, 255, 255, 0.18);
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  margin: 20px;
  text-align: center;
`;

const StyledBox = styled(Box)`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content:center;
  gap: 16px;
  padding: 24px;
  width: 100%;
  max-width: 400px;
`;

const StyledTitle = styled.h1`
  font-size: 3rem;
  color: #1e293b;
  font-family: 'Poppins', sans-serif;
  font-weight: 800;
  letter-spacing: -1px;
  line-height: 1.2;
  margin-bottom: 20px;
`;

const GradientText = styled.span`
  background: linear-gradient(to right, #ff9966, #ff5e62);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
`;

const StyledText = styled.p`
  color: #475569;
  margin-top: 10px;
  margin-bottom: 20px; 
  font-family: 'Poppins', sans-serif;
  font-size: 1.1rem;
  line-height: 1.6;
  max-width: 80%;
`;

const StyledLink = styled(Link)`
  text-decoration: none;
  width: 100%;
`;
