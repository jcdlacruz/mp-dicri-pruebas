// frontend/dicri-frontend/src/components/Navbar.jsx
import React, { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { 
    AppBar, 
    Toolbar, 
    Typography, 
    Button, 
    Box,
    Avatar,
    Menu,
    MenuItem,
    IconButton
} from '@mui/material';
import { 
    Logout as LogoutIcon,
    AccountCircle as AccountCircleIcon,
    Dashboard as DashboardIcon
} from '@mui/icons-material';

const Navbar = () => {
    const navigate = useNavigate();
    const { user, logout } = useContext(AuthContext);
    const [anchorEl, setAnchorEl] = React.useState(null);

    const handleMenu = (event) => {
        setAnchorEl(event.currentTarget);
    };

    const handleClose = () => {
        setAnchorEl(null);
    };

    const handleLogout = () => {
        logout();
        navigate('/login');
        handleClose();
    };

    const handleDashboard = () => {
        navigate('/dashboard');
        handleClose();
    };

    return (
        <AppBar position="static" sx={{ backgroundColor: '#1976d2' }}>
            <Toolbar>
                {/* Logo/Título */}
                <DashboardIcon sx={{ mr: 2, fontSize: 30 }} />
                <Typography 
                    variant="h6" 
                    component="div" 
                    sx={{ flexGrow: 1, fontWeight: 'bold', cursor: 'pointer' }}
                    onClick={() => navigate('/dashboard')}
                >
                    DICRI - Sistema de Expedientes
                </Typography>

                {/* Información del usuario */}
                {user && (
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                        <Box sx={{ textAlign: 'right', display: { xs: 'none', sm: 'block' } }}>
                            <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
                                {user.nombre}
                            </Typography>
                            <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.7)' }}>
                                {user.rol}
                            </Typography>
                        </Box>

                        {/* Menú de usuario */}
                        <IconButton
                            size="large"
                            onClick={handleMenu}
                            color="inherit"
                        >
                            <AccountCircleIcon sx={{ fontSize: 35 }} />
                        </IconButton>

                        <Menu
                            anchorEl={anchorEl}
                            open={Boolean(anchorEl)}
                            onClose={handleClose}
                            anchorOrigin={{
                                vertical: 'bottom',
                                horizontal: 'right',
                            }}
                            transformOrigin={{
                                vertical: 'top',
                                horizontal: 'right',
                            }}
                        >
                            <MenuItem onClick={handleDashboard}>
                                <DashboardIcon sx={{ mr: 1 }} fontSize="small" />
                                Dashboard
                            </MenuItem>
                            <MenuItem onClick={handleLogout} sx={{ color: 'error.main' }}>
                                <LogoutIcon sx={{ mr: 1 }} fontSize="small" />
                                Cerrar Sesión
                            </MenuItem>
                        </Menu>

                        {/* Botón de Logout directo (alternativa) */}
                        <Button
                            color="inherit"
                            startIcon={<LogoutIcon />}
                            onClick={handleLogout}
                            sx={{ 
                                ml: 1,
                                display: { xs: 'none', md: 'flex' },
                                '&:hover': { backgroundColor: 'rgba(255,255,255,0.1)' }
                            }}
                        >
                            Cerrar Sesión
                        </Button>
                    </Box>
                )}
            </Toolbar>
        </AppBar>
    );
};

export default Navbar;