import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Container,
  TextField,
  Button,
  Typography,
  Box,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Alert,
  Card,
  CardContent
} from '@mui/material';
import { School, Person } from '@mui/icons-material';
import { useAuth } from '../context/AuthContext';

const LoginPage = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    role: 'student'
  });
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    // Simple mock authentication
    const mockUsers = {
      admin: {
        id: 1,
        name: 'Dr. Alice Wilson',
        email: 'admin@teacher.edu',
        role: 'admin',
        subjects: ['Mathematics', 'Science', 'English']
      },
      student: {
        id: 1,
        name: 'John Smith',
        email: 'student@student.edu',
        role: 'student',
        grade: 'Grade 10',
        subjects: ['Mathematics', 'Science', 'English', 'History']
      }
    };

    // Check credentials (simplified for demo)
    if (formData.email && formData.password) {
      const user = mockUsers[formData.role];
      if (user) {
        login(user);
        navigate(`/${formData.role}`);
      } else {
        setError('Invalid credentials');
      }
    } else {
      setError('Please fill in all fields');
    }
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 2
      }}
    >
      <Container maxWidth="sm">
        <Card elevation={10} sx={{ borderRadius: 3 }}>
          <CardContent sx={{ p: 4 }}>
            <Box textAlign="center" mb={4}>
              <School sx={{ fontSize: 60, color: 'primary.main', mb: 2 }} />
              <Typography variant="h4" component="h1" gutterBottom>
                Learning Outcomes Platform
              </Typography>
              <Typography variant="subtitle1" color="text.secondary">
                Track and manage student learning outcomes
              </Typography>
            </Box>

            {error && (
              <Alert severity="error" sx={{ mb: 2 }}>
                {error}
              </Alert>
            )}

            <form onSubmit={handleSubmit}>
              <FormControl fullWidth margin="normal">
                <InputLabel>Role</InputLabel>
                <Select
                  name="role"
                  value={formData.role}
                  onChange={handleChange}
                  label="Role"
                >
                  <MenuItem value="student">
                    <Box display="flex" alignItems="center">
                      <Person sx={{ mr: 1 }} />
                      Student
                    </Box>
                  </MenuItem>
                  <MenuItem value="admin">
                    <Box display="flex" alignItems="center">
                      <School sx={{ mr: 1 }} />
                      Teacher/Admin
                    </Box>
                  </MenuItem>
                </Select>
              </FormControl>

              <TextField
                fullWidth
                margin="normal"
                label="Email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder={formData.role === 'admin' ? 'admin@teacher.edu' : 'student@student.edu'}
              />

              <TextField
                fullWidth
                margin="normal"
                label="Password"
                name="password"
                type="password"
                value={formData.password}
                onChange={handleChange}
                required
                placeholder="Enter any password for demo"
              />

              <Button
                type="submit"
                fullWidth
                variant="contained"
                size="large"
                sx={{ mt: 3, mb: 2, py: 1.5 }}
              >
                Sign In
              </Button>
            </form>

            <Box mt={3} textAlign="center">
              <Typography variant="body2" color="text.secondary">
                Demo Credentials:
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Admin: admin@teacher.edu | Student: student@student.edu
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Password: any password works for demo
              </Typography>
            </Box>
          </CardContent>
        </Card>
      </Container>
    </Box>
  );
};

export default LoginPage;

