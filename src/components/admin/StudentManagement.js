import React, { useState } from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Grid,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Chip,
  IconButton,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Avatar,
  Tooltip
} from '@mui/material';
import {
  Add,
  Edit,
  Delete,
  Visibility,
  Person,
  Email,
  School
} from '@mui/icons-material';
import { mockStudents, mockResults, mockAssessments } from '../../data/mockData';

const StudentManagement = () => {
  const [students] = useState(mockStudents);
  const [openDialog, setOpenDialog] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState(null);

  const handleViewStudent = (student) => {
    setSelectedStudent(student);
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
    setSelectedStudent(null);
  };

  const getStudentPerformance = (studentId) => {
    const studentResults = mockResults.filter(r => r.studentId === studentId);
    if (studentResults.length === 0) return { average: 0, count: 0 };
    
    const totalPercentage = studentResults.reduce((sum, result) => {
      return sum + (result.score / result.maxScore) * 100;
    }, 0);
    
    return {
      average: totalPercentage / studentResults.length,
      count: studentResults.length
    };
  };

  const getPerformanceColor = (average) => {
    if (average >= 90) return 'success';
    if (average >= 70) return 'warning';
    return 'error';
  };

  const getPerformanceLabel = (average) => {
    if (average >= 90) return 'Excellent';
    if (average >= 70) return 'Good';
    return 'Needs Improvement';
  };

  return (
    <Box>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Box>
          <Typography variant="h4" gutterBottom>
            Student Management
          </Typography>
          <Typography variant="subtitle1" color="text.secondary">
            Manage student information and track academic performance
          </Typography>
        </Box>
        <Button
          variant="contained"
          startIcon={<Add />}
          onClick={() => setOpenDialog(true)}
        >
          Add Student
        </Button>
      </Box>

      {/* Statistics Cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box display="flex" alignItems="center">
                <Person sx={{ fontSize: 40, color: 'primary.main', mr: 2 }} />
                <Box>
                  <Typography variant="h4">{students.length}</Typography>
                  <Typography color="text.secondary">Total Students</Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box display="flex" alignItems="center">
                <School sx={{ fontSize: 40, color: 'secondary.main', mr: 2 }} />
                <Box>
                  <Typography variant="h4">
                    {new Set(students.map(s => s.grade)).size}
                  </Typography>
                  <Typography color="text.secondary">Grade Levels</Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box display="flex" alignItems="center">
                <Email sx={{ fontSize: 40, color: 'success.main', mr: 2 }} />
                <Box>
                  <Typography variant="h4">
                    {students.filter(s => getStudentPerformance(s.id).count > 0).length}
                  </Typography>
                  <Typography color="text.secondary">Active Students</Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box display="flex" alignItems="center">
                <School sx={{ fontSize: 40, color: 'info.main', mr: 2 }} />
                <Box>
                  <Typography variant="h4">
                    {students.reduce((sum, s) => sum + s.subjects.length, 0)}
                  </Typography>
                  <Typography color="text.secondary">Total Enrollments</Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Students Table */}
      <Card>
        <CardContent>
          <Typography variant="h6" gutterBottom>
            Student Directory
          </Typography>
          <TableContainer component={Paper} variant="outlined">
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Student</TableCell>
                  <TableCell>Grade</TableCell>
                  <TableCell>Subjects</TableCell>
                  <TableCell>Performance</TableCell>
                  <TableCell>Assessments</TableCell>
                  <TableCell>Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {students.map((student) => {
                  const performance = getStudentPerformance(student.id);
                  return (
                    <TableRow key={student.id} hover>
                      <TableCell>
                        <Box display="flex" alignItems="center">
                          <Avatar sx={{ mr: 2, bgcolor: 'primary.main' }}>
                            {student.name.charAt(0)}
                          </Avatar>
                          <Box>
                            <Typography variant="subtitle2">
                              {student.name}
                            </Typography>
                            <Typography variant="body2" color="text.secondary">
                              {student.email}
                            </Typography>
                          </Box>
                        </Box>
                      </TableCell>
                      <TableCell>
                        <Chip label={student.grade} variant="outlined" />
                      </TableCell>
                      <TableCell>
                        <Box display="flex" flexWrap="wrap" gap={0.5}>
                          {student.subjects.slice(0, 2).map((subject) => (
                            <Chip
                              key={subject}
                              label={subject}
                              size="small"
                              variant="outlined"
                            />
                          ))}
                          {student.subjects.length > 2 && (
                            <Chip
                              label={`+${student.subjects.length - 2}`}
                              size="small"
                              variant="outlined"
                            />
                          )}
                        </Box>
                      </TableCell>
                      <TableCell>
                        {performance.count > 0 ? (
                          <Box>
                            <Chip
                              label={`${performance.average.toFixed(1)}%`}
                              color={getPerformanceColor(performance.average)}
                              size="small"
                            />
                            <Typography variant="caption" display="block" color="text.secondary">
                              {getPerformanceLabel(performance.average)}
                            </Typography>
                          </Box>
                        ) : (
                          <Typography variant="body2" color="text.secondary">
                            No data
                          </Typography>
                        )}
                      </TableCell>
                      <TableCell>
                        <Typography variant="body2">
                          {performance.count} completed
                        </Typography>
                      </TableCell>
                      <TableCell>
                        <Box display="flex" gap={1}>
                          <Tooltip title="View Details">
                            <IconButton
                              size="small"
                              onClick={() => handleViewStudent(student)}
                            >
                              <Visibility />
                            </IconButton>
                          </Tooltip>
                          <Tooltip title="Edit">
                            <IconButton size="small">
                              <Edit />
                            </IconButton>
                          </Tooltip>
                          <Tooltip title="Delete">
                            <IconButton size="small" color="error">
                              <Delete />
                            </IconButton>
                          </Tooltip>
                        </Box>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </TableContainer>
        </CardContent>
      </Card>

      {/* Student Details Dialog */}
      <Dialog open={openDialog} onClose={handleCloseDialog} maxWidth="md" fullWidth>
        <DialogTitle>
          {selectedStudent ? `${selectedStudent.name} - Student Details` : 'Add New Student'}
        </DialogTitle>
        <DialogContent>
          {selectedStudent ? (
            <Box>
              <Grid container spacing={3} sx={{ mt: 1 }}>
                <Grid item xs={12} md={6}>
                  <TextField
                    fullWidth
                    label="Full Name"
                    value={selectedStudent.name}
                    disabled
                    variant="outlined"
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <TextField
                    fullWidth
                    label="Email"
                    value={selectedStudent.email}
                    disabled
                    variant="outlined"
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <TextField
                    fullWidth
                    label="Grade"
                    value={selectedStudent.grade}
                    disabled
                    variant="outlined"
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <TextField
                    fullWidth
                    label="Enrollment Date"
                    value={selectedStudent.enrollmentDate}
                    disabled
                    variant="outlined"
                  />
                </Grid>
                <Grid item xs={12}>
                  <Typography variant="h6" gutterBottom>
                    Assessment Results
                  </Typography>
                  <TableContainer component={Paper} variant="outlined">
                    <Table size="small">
                      <TableHead>
                        <TableRow>
                          <TableCell>Assessment</TableCell>
                          <TableCell>Subject</TableCell>
                          <TableCell>Score</TableCell>
                          <TableCell>Date</TableCell>
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        {mockResults
                          .filter(r => r.studentId === selectedStudent.id)
                          .map((result) => {
                            const assessment = mockAssessments.find(a => a.id === result.assessmentId);
                            return (
                              <TableRow key={result.id}>
                                <TableCell>{assessment?.title}</TableCell>
                                <TableCell>{assessment?.subject}</TableCell>
                                <TableCell>
                                  <Chip
                                    label={`${result.score}/${result.maxScore}`}
                                    color={getPerformanceColor((result.score / result.maxScore) * 100)}
                                    size="small"
                                  />
                                </TableCell>
                                <TableCell>{result.date}</TableCell>
                              </TableRow>
                            );
                          })}
                      </TableBody>
                    </Table>
                  </TableContainer>
                </Grid>
              </Grid>
            </Box>
          ) : (
            <Box sx={{ mt: 2 }}>
              <Grid container spacing={3}>
                <Grid item xs={12} md={6}>
                  <TextField fullWidth label="Full Name" variant="outlined" />
                </Grid>
                <Grid item xs={12} md={6}>
                  <TextField fullWidth label="Email" variant="outlined" />
                </Grid>
                <Grid item xs={12} md={6}>
                  <FormControl fullWidth>
                    <InputLabel>Grade</InputLabel>
                    <Select label="Grade">
                      <MenuItem value="Grade 9">Grade 9</MenuItem>
                      <MenuItem value="Grade 10">Grade 10</MenuItem>
                      <MenuItem value="Grade 11">Grade 11</MenuItem>
                      <MenuItem value="Grade 12">Grade 12</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>
                <Grid item xs={12} md={6}>
                  <TextField fullWidth label="Enrollment Date" type="date" variant="outlined" />
                </Grid>
              </Grid>
            </Box>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseDialog}>Cancel</Button>
          <Button variant="contained">
            {selectedStudent ? 'Update' : 'Add Student'}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default StudentManagement;

