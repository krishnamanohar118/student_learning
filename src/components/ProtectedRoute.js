import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Box, CircularProgress, Typography } from '@mui/material';

const ProtectedRoute = ({ children, role }) => {
  const { user, loading, isAdmin, isStudent } = useAuth();

  if (loading) {
    return (
      <Box 
        display="flex" 
        flexDirection="column" 
        alignItems="center" 
        justifyContent="center" 
        minHeight="100vh"
      >
        <CircularProgress size={60} />
        <Typography variant="h6" sx={{ mt: 2 }}>
          Loading...
        </Typography>
      </Box>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // Check role-based access
  if (role === 'admin' && !isAdmin) {
    return <Navigate to="/student" replace />;
  }

  if (role === 'student' && !isStudent) {
    return <Navigate to="/admin" replace />;
  }

  return children;
};

export default ProtectedRoute;

