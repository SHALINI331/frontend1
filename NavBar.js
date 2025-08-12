import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { AppBar, Toolbar, Typography, Button, Stack } from '@mui/material';

export default function NavBar() {
  const { currentUser, logout } = useAuth();

  return (
    <AppBar position="sticky" color="transparent" sx={{ backdropFilter: 'blur(8px)', borderBottom: '1px solid', borderColor: 'divider' }}>
      <Toolbar sx={{ display: 'flex', justifyContent: 'space-between' }}>
        <Stack direction="row" spacing={1} alignItems="center">
          <img src="/logo192.png" alt="StayEase Logo" width={28} height={28} style={{ borderRadius: 6 }} />
          <Typography component={Link} to="/" color="inherit" sx={{ textDecoration: 'none', fontWeight: 800, letterSpacing: 1 }}>
            StayEase
          </Typography>
        </Stack>

        <Stack direction="row" spacing={2} alignItems="center">
          <Button component={NavLink} to="/" color="inherit">Home</Button>
          <Button component={NavLink} to="/rooms" color="inherit">Rooms</Button>
          <Button component={NavLink} to="/about" color="inherit">About</Button>
          <Button component={NavLink} to="/contact" color="inherit">Contact</Button>
          {!currentUser ? (
            <Stack direction="row" spacing={1}>
              <Button component={NavLink} to="/login" variant="outlined" color="secondary">Login</Button>
              <Button component={NavLink} to="/register" variant="contained" color="primary">Register</Button>
            </Stack>
          ) : (
            <Stack direction="row" spacing={1}>
              <Button component={NavLink} to={currentUser.role === 'admin' ? '/admin' : '/dashboard'} color="inherit">
                {currentUser.role === 'admin' ? 'Admin' : 'Dashboard'}
              </Button>
              <Button onClick={logout} color="error" variant="contained">Logout</Button>
            </Stack>
          )}
        </Stack>
      </Toolbar>
    </AppBar>
  );
}


