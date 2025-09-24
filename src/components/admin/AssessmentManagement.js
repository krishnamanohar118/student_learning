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
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Tooltip
} from '@mui/material';
import {
  Add,
  Edit,
  Delete,
  Visibility,
  Assessment,
  Assignment,
  Quiz,
  School,
  CalendarToday,
  TrendingUp
} from '@mui/icons-material';
import { mockAssessments, mockResults, mockStudents } from '../../data/mockData';

const AssessmentManagement = () => {
  const [assessments] = useState(mockAssessments);
  const [openDialog, setOpenDialog] = useState(false);
  const [selectedAssessment, setSelectedAssessment] = useState(null);

  const handleViewAssessment = (assessment) => {
    setSelectedAssessment(assessment);
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
    setSelectedAssessment(null);
  };

  const getAssessmentStats = (assessmentId) => {
    const results = mockResults.filter(r => r.assessmentId === assessmentId);
    if (results.length === 0) return { count: 0, average: 0, completion: 0 };
    
    const totalScore = results.reduce((sum, result) => sum + result.score, 0);
    const maxScore = results.reduce((sum, result) => sum + result.maxScore, 0);
    const average = (totalScore / maxScore) * 100;
    const completion = (results.length / mockStudents.length) * 100;
    
    return { count: results.length, average, completion };
  };

  const getAssessmentIcon = (type) => {
    switch (type.toLowerCase()) {
      case 'exam':
        return <Assessment />;
      case 'assignment':
        return <Assignment />;
      case 'quiz':
        return <Quiz />;
      default:
        return <Assessment />;
    }
  };

  const getTypeColor = (type) => {
    switch (type.toLowerCase()) {
      case 'exam':
        return 'error';
      case 'assignment':
        return 'primary';
      case 'quiz':
        return 'success';
      default:
        return 'default';
    }
  };

  return (
    <Box>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Box>
          <Typography variant="h4" gutterBottom>
            Assessment Management
          </Typography>
          <Typography variant="subtitle1" color="text.secondary">
            Create and manage assessments, track completion and performance
          </Typography>
        </Box>
        <Button
          variant="contained"
          startIcon={<Add />}
          onClick={() => setOpenDialog(true)}
        >
          Create Assessment
        </Button>
      </Box>

      {/* Statistics Cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box display="flex" alignItems="center">
                <Assessment sx={{ fontSize: 40, color: 'primary.main', mr: 2 }} />
                <Box>
                  <Typography variant="h4">{assessments.length}</Typography>
                  <Typography color="text.secondary">Total Assessments</Typography>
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
                    {new Set(assessments.map(a => a.subject)).size}
                  </Typography>
                  <Typography color="text.secondary">Subjects</Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box display="flex" alignItems="center">
                <TrendingUp sx={{ fontSize: 40, color: 'success.main', mr: 2 }} />
                <Box>
                  <Typography variant="h4">
                    {mockResults.length}
                  </Typography>
                  <Typography color="text.secondary">Completed Results</Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box display="flex" alignItems="center">
                <CalendarToday sx={{ fontSize: 40, color: 'info.main', mr: 2 }} />
                <Box>
                  <Typography variant="h4">
                    {assessments.filter(a => new Date(a.date) >= new Date()).length}
                  </Typography>
                  <Typography color="text.secondary">Upcoming</Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Assessments Table */}
      <Card>
        <CardContent>
          <Typography variant="h6" gutterBottom>
            Assessment Directory
          </Typography>
          <TableContainer component={Paper} variant="outlined">
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Assessment</TableCell>
                  <TableCell>Subject</TableCell>
                  <TableCell>Type</TableCell>
                  <TableCell>Date</TableCell>
                  <TableCell>Completion</TableCell>
                  <TableCell>Average Score</TableCell>
                  <TableCell>Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {assessments.map((assessment) => {
                  const stats = getAssessmentStats(assessment.id);
                  return (
                    <TableRow key={assessment.id} hover>
                      <TableCell>
                        <Box display="flex" alignItems="center">
                          <Box sx={{ mr: 2, color: 'primary.main' }}>
                            {getAssessmentIcon(assessment.type)}
                          </Box>
                          <Box>
                            <Typography variant="subtitle2">
                              {assessment.title}
                            </Typography>
                            <Typography variant="body2" color="text.secondary">
                              {assessment.totalMarks} marks • {assessment.weight}% weight
                            </Typography>
                          </Box>
                        </Box>
                      </TableCell>
                      <TableCell>
                        <Chip label={assessment.subject} variant="outlined" />
                      </TableCell>
                      <TableCell>
                        <Chip
                          label={assessment.type}
                          color={getTypeColor(assessment.type)}
                          size="small"
                        />
                      </TableCell>
                      <TableCell>
                        <Typography variant="body2">
                          {new Date(assessment.date).toLocaleDateString()}
                        </Typography>
                      </TableCell>
                      <TableCell>
                        <Box>
                          <Typography variant="body2">
                            {stats.count}/{mockStudents.length} students
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            {stats.completion.toFixed(1)}% complete
                          </Typography>
                        </Box>
                      </TableCell>
                      <TableCell>
                        {stats.count > 0 ? (
                          <Chip
                            label={`${stats.average.toFixed(1)}%`}
                            color={stats.average >= 70 ? 'success' : stats.average >= 50 ? 'warning' : 'error'}
                            size="small"
                          />
                        ) : (
                          <Typography variant="body2" color="text.secondary">
                            No data
                          </Typography>
                        )}
                      </TableCell>
                      <TableCell>
                        <Box display="flex" gap={1}>
                          <Tooltip title="View Details">
                            <IconButton
                              size="small"
                              onClick={() => handleViewAssessment(assessment)}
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

      {/* Assessment Details Dialog */}
      <Dialog open={openDialog} onClose={handleCloseDialog} maxWidth="md" fullWidth>
        <DialogTitle>
          {selectedAssessment ? `${selectedAssessment.title} - Assessment Details` : 'Create New Assessment'}
        </DialogTitle>
        <DialogContent>
          {selectedAssessment ? (
            <Box>
              <Grid container spacing={3} sx={{ mt: 1 }}>
                <Grid item xs={12} md={6}>
                  <TextField
                    fullWidth
                    label="Assessment Title"
                    value={selectedAssessment.title}
                    disabled
                    variant="outlined"
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <TextField
                    fullWidth
                    label="Subject"
                    value={selectedAssessment.subject}
                    disabled
                    variant="outlined"
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <TextField
                    fullWidth
                    label="Type"
                    value={selectedAssessment.type}
                    disabled
                    variant="outlined"
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <TextField
                    fullWidth
                    label="Date"
                    value={selectedAssessment.date}
                    disabled
                    variant="outlined"
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <TextField
                    fullWidth
                    label="Total Marks"
                    value={selectedAssessment.totalMarks}
                    disabled
                    variant="outlined"
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <TextField
                    fullWidth
                    label="Weight (%)"
                    value={selectedAssessment.weight}
                    disabled
                    variant="outlined"
                  />
                </Grid>
                <Grid item xs={12}>
                  <Typography variant="h6" gutterBottom>
                    Learning Outcomes
                  </Typography>
                  <List>
                    {selectedAssessment.learningOutcomes.map((outcome, index) => (
                      <ListItem key={index}>
                        <ListItemIcon>
                          <Assessment />
                        </ListItemIcon>
                        <ListItemText primary={outcome} />
                      </ListItem>
                    ))}
                  </List>
                </Grid>
                <Grid item xs={12}>
                  <Typography variant="h6" gutterBottom>
                    Student Results
                  </Typography>
                  <TableContainer component={Paper} variant="outlined">
                    <Table size="small">
                      <TableHead>
                        <TableRow>
                          <TableCell>Student</TableCell>
                          <TableCell>Score</TableCell>
                          <TableCell>Percentage</TableCell>
                          <TableCell>Feedback</TableCell>
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        {mockResults
                          .filter(r => r.assessmentId === selectedAssessment.id)
                          .map((result) => {
                            const student = mockStudents.find(s => s.id === result.studentId);
                            const percentage = (result.score / result.maxScore) * 100;
                            return (
                              <TableRow key={result.id}>
                                <TableCell>{student?.name}</TableCell>
                                <TableCell>{result.score}/{result.maxScore}</TableCell>
                                <TableCell>
                                  <Chip
                                    label={`${percentage.toFixed(1)}%`}
                                    color={percentage >= 70 ? 'success' : percentage >= 50 ? 'warning' : 'error'}
                                    size="small"
                                  />
                                </TableCell>
                                <TableCell>
                                  <Typography variant="body2" noWrap>
                                    {result.feedback}
                                  </Typography>
                                </TableCell>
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
                  <TextField fullWidth label="Assessment Title" variant="outlined" />
                </Grid>
                <Grid item xs={12} md={6}>
                  <FormControl fullWidth>
                    <InputLabel>Subject</InputLabel>
                    <Select label="Subject">
                      <MenuItem value="Mathematics">Mathematics</MenuItem>
                      <MenuItem value="Science">Science</MenuItem>
                      <MenuItem value="English">English</MenuItem>
                      <MenuItem value="History">History</MenuItem>
                      <MenuItem value="Art">Art</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>
                <Grid item xs={12} md={6}>
                  <FormControl fullWidth>
                    <InputLabel>Type</InputLabel>
                    <Select label="Type">
                      <MenuItem value="Exam">Exam</MenuItem>
                      <MenuItem value="Assignment">Assignment</MenuItem>
                      <MenuItem value="Quiz">Quiz</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>
                <Grid item xs={12} md={6}>
                  <TextField fullWidth label="Date" type="date" variant="outlined" />
                </Grid>
                <Grid item xs={12} md={6}>
                  <TextField fullWidth label="Total Marks" type="number" variant="outlined" />
                </Grid>
                <Grid item xs={12} md={6}>
                  <TextField fullWidth label="Weight (%)" type="number" variant="outlined" />
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label="Learning Outcomes (one per line)"
                    multiline
                    rows={4}
                    variant="outlined"
                    placeholder="Enter learning outcomes, one per line..."
                  />
                </Grid>
              </Grid>
            </Box>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseDialog}>Cancel</Button>
          <Button variant="contained">
            {selectedAssessment ? 'Update' : 'Create Assessment'}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default AssessmentManagement;

