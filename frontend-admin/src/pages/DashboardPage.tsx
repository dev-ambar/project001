import React from 'react';
import {
  Box,
  Typography,
  Container,
  Paper,
  Button,
} from '@mui/material';
import { useNavigate } from 'react-router-dom';

const DashboardPage: React.FC = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <Container maxWidth="lg">
      <Box sx={{ mt: 4 }}>
        <Paper sx={{ p: 4 }}>
          <Typography component="h1" variant="h4" gutterBottom>
            Admin Dashboard
          </Typography>
          <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 2 }}>
            <Button variant="outlined" color="primary" onClick={handleLogout}>
              Logout
            </Button>
          </Box>
          <Box sx={{ mt: 4 }}>
            <Typography variant="body1">
              Welcome to the Admin Dashboard. More features coming soon!
            </Typography>
          </Box>
        </Paper>
      </Box>
    </Container>
  );
};

export default DashboardPage;
