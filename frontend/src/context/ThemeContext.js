import React, { createContext, useState, useContext, useMemo } from 'react';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import { CssBaseline } from '@mui/material';

const ThemeContext = createContext();

export const useThemeContext = () => useContext(ThemeContext);

export const CustomThemeProvider = ({ children }) => {
    const [mode, setMode] = useState(localStorage.getItem('themeMode') || 'light');

    const toggleTheme = () => {
        setMode((prevMode) => {
            const newMode = prevMode === 'light' ? 'dark' : 'light';
            localStorage.setItem('themeMode', newMode);
            return newMode;
        });
    };

    const theme = useMemo(
        () =>
            createTheme({
                palette: {
                    mode,
                    primary: {
                        main: mode === 'light' ? '#4f46e5' : '#818cf8', // Indigo 600 / 400
                        contrastText: '#ffffff',
                    },
                    secondary: {
                        main: mode === 'light' ? '#7c3aed' : '#a78bfa', // Violet 600 / 400
                        contrastText: '#ffffff',
                    },
                    background: {
                        default: mode === 'light' ? '#f8fafc' : '#0f172a', // Slate 50 / 900
                        paper: mode === 'light' ? '#ffffff' : '#1e293b',   // White / Slate 800
                    },
                    text: {
                        primary: mode === 'light' ? '#1e293b' : '#f8fafc', // Slate 800 / 50
                        secondary: mode === 'light' ? '#64748b' : '#94a3b8', // Slate 500 / 400
                    },
                },
                shape: {
                    borderRadius: 10, // Refined global radius
                },
                typography: {
                    fontFamily: "'Poppins', sans-serif",
                    button: {
                        textTransform: 'none',
                        fontWeight: 600,
                    },
                },
                components: {
                    MuiButton: {
                        styleOverrides: {
                            root: {
                                borderRadius: 25, // Soft pill for buttons
                                textTransform: 'none',
                                transition: 'all 0.3s ease-in-out',
                                boxShadow: mode === 'light'
                                    ? '0 4px 6px -1px rgba(79, 70, 229, 0.2), 0 2px 4px -1px rgba(79, 70, 229, 0.1)'
                                    : '0 4px 6px -1px rgba(0, 0, 0, 0.5)',
                            },
                            containedPrimary: {
                                background: 'linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)', // Gradient
                                '&:hover': {
                                    background: 'linear-gradient(135deg, #4338ca 0%, #6d28d9 100%)',
                                    boxShadow: '0 10px 15px -3px rgba(79, 70, 229, 0.3), 0 4px 6px -2px rgba(79, 70, 229, 0.1)',
                                },
                            },
                        },
                    },
                    MuiPaper: {
                        styleOverrides: {
                            root: {
                                borderRadius: 12, // Professional curve
                                backgroundImage: 'none', // Remove default MUI dark mode overlay
                                boxShadow: mode === 'light'
                                    ? '0 10px 15px -3px rgba(0, 0, 0, 0.05), 0 4px 6px -4px rgba(0, 0, 0, 0.025)'
                                    : '0 10px 15px -3px rgba(0, 0, 0, 0.5)',
                                border: mode === 'light'
                                    ? '1px solid rgba(226, 232, 240, 0.8)'
                                    : '1px solid rgba(255, 255, 255, 0.1)',
                            },
                        },
                    },
                    MuiCard: {
                        styleOverrides: {
                            root: {
                                borderRadius: 12,
                                boxShadow: mode === 'light'
                                    ? '0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 2px 4px -1px rgba(0, 0, 0, 0.03)'
                                    : '0 4px 6px -1px rgba(0, 0, 0, 0.5)',
                            },
                        },
                    },
                    MuiOutlinedInput: {
                        styleOverrides: {
                            root: {
                                borderRadius: 10,
                                '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                                    borderColor: mode === 'light' ? '#4f46e5' : '#818cf8',
                                    borderWidth: '2px',
                                },
                            },
                        },
                    },
                },
            }),
        [mode]
    );

    return (
        <ThemeContext.Provider value={{ mode, toggleTheme }}>
            <ThemeProvider theme={theme}>
                <CssBaseline />
                {children}
            </ThemeProvider>
        </ThemeContext.Provider>
    );
};
