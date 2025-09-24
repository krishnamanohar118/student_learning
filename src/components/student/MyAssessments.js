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
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Divider,
  Alert
} from '@mui/material';
import {
  Assessment,
  Assignment,
  Quiz,
  CheckCircle,
  Schedule,
  Visibility,
  Download,
  School
} from '@mui/icons-material';
import { useAuth } from '../../context/AuthContext';
import { mockAssessments, mockResults } from '../../data/mockData';

const MyAssessments = () => {
  const { user } = useAuth();
  const [selectedAssessment, setSelectedAssessment] = useState(null);
  const [openDialog, setOpenDialog] = useState(false);

  // Get student's results
  const studentResults = mockResults.filter(r => r.studentId === user?.id);
  
  // Get all assessments with student's results
  const assessmentsWithResults = mockAssessments.map(assessment => {
    const result = studentResults.find(r => r.assessmentId === assessment.id);
    return {
      ...assessment,
      result: result || null,
      isCompleted: !!result,
      isUpcoming: new Date(assessment.date) > new Date() && !result
    };
  });

  const handleViewAssessment = (assessment) => {
    setSelectedAssessment(assessment);
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
    setSelectedAssessment(null);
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

  const getStatusColor = (assessment) => {
    if (assessment.isCompleted) return 'success';
    if (assessment.isUpcoming) return 'info';
    return 'default';
  };

  const getStatusLabel = (assessment) => {
    if (assessment.isCompleted) return 'Completed';
    if (assessment.isUpcoming) return 'Upcoming';
    return 'Overdue';
  };

  const completedCount = assessmentsWithResults.filter(a => a.isCompleted).length;
  const upcomingCount = assessmentsWithResults.filter(a => a.isUpcoming).length;
  const overdueCount = assessmentsWithResults.filter(a => !a.isCompleted && !a.isUpcoming).length;

  return (
    <Box>
      <Box mb={3}>
        <Typography variant="h4" gutterBottom>
          My Assessments
        </Typography>
        <Typography variant="subtitle1" color="text.secondary">
          Track your assessment progress and view results
        </Typography>
      </Box>

      {/* Summary Cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box display="flex" alignItems="center">
                <CheckCircle sx={{ fontSize: 40, color: 'success.main', mr: 2 }} />
                <Box>
                  <Typography variant="h4">{completedCount}</Typography>
                  <Typography color="text.secondary">Completed</Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box display="flex" alignItems="center">
                <Schedule sx={{ fontSize: 40, color: 'info.main', mr: 2 }} />
                <Box>
                  <Typography variant="h4">{upcomingCount}</Typography>
                  <Typography color="text.secondary">Upcoming</Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box display="flex" alignItems="center">
                <Assessment sx={{ fontSize: 40, color: 'warning.main', mr: 2 }} />
                <Box>
                  <Typography variant="h4">{overdueCount}</Typography>
                  <Typography color="text.secondary">Overdue</Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box display="flex" alignItems="center">
                <School sx={{ fontSize: 40, color: 'primary.main', mr: 2 }} />
                <Box>
                  <Typography variant="h4">{assessmentsWithResults.length}</Typography>
                  <Typography color="text.secondary">Total</Typography>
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
            Assessment List
          </Typography>
          <TableContainer component={Paper} variant="outlined">
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Assessment</TableCell>
                  <TableCell>Subject</TableCell>
                  <TableCell>Type</TableCell>
                  <TableCell>Date</TableCell>
                  <TableCell>Status</TableCell>
                  <TableCell>Score</TableCell>
                  <TableCell>Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {assessmentsWithResults.map((assessment) => {
                  const percentage = assessment.result 
                    ? (assessment.result.score / assessment.result.maxScore) * 100 
                    : 0;
                  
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
                        <Chip
                          label={getStatusLabel(assessment)}
                          color={getStatusColor(assessment)}
                          size="small"
                        />
                      </TableCell>
                      <TableCell>
                        {assessment.result ? (
                          <Box>
                            <Typography variant="body2">
                              {assessment.result.score}/{assessment.result.maxScore}
                            </Typography>
                            <Chip
                              label={`${percentage.toFixed(1)}%`}
                              color={percentage >= 70 ? 'success' : percentage >= 50 ? 'warning' : 'error'}
                              size="small"
                            />
                          </Box>
                        ) : (
                          <Typography variant="body2" color="text.secondary">
                            Not completed
                          </Typography>
                        )}
                      </TableCell>
                      <TableCell>
                        <Button
                          size="small"
                          startIcon={<Visibility />}
                          onClick={() => handleViewAssessment(assessment)}
                        >
                          View Details
                        </Button>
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
          {selectedAssessment?.title} - Assessment Details
        </DialogTitle>
        <DialogContent>
          {selectedAssessment && (
            <Box>
              <Grid container spacing={3} sx={{ mt: 1 }}>
                <Grid item xs={12} md={6}>
                  <Typography variant="subtitle2" color="text.secondary">
                    Subject
                  </Typography>
                  <Typography variant="body1" gutterBottom>
                    {selectedAssessment.subject}
                  </Typography>
                </Grid>
                <Grid item xs={12} md={6}>
                  <Typography variant="subtitle2" color="text.secondary">
                    Type
                  </Typography>
                  <Typography variant="body1" gutterBottom>
                    {selectedAssessment.type}
                  </Typography>
                </Grid>
                <Grid item xs={12} md={6}>
                  <Typography variant="subtitle2" color="text.secondary">
                    Date
                  </Typography>
                  <Typography variant="body1" gutterBottom>
                    {new Date(selectedAssessment.date).toLocaleDateString()}
                  </Typography>
                </Grid>
                <Grid item xs={12} md={6}>
                  <Typography variant="subtitle2" color="text.secondary">
                    Total Marks
                  </Typography>
                  <Typography variant="body1" gutterBottom>
                    {selectedAssessment.totalMarks} marks ({selectedAssessment.weight}% weight)
                  </Typography>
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

                {selectedAssessment.result && (
                  <Grid item xs={12}>
                    <Divider sx={{ my: 2 }} />
                    <Typography variant="h6" gutterBottom>
                      Your Results
                    </Typography>
                    <Alert severity="info" sx={{ mb: 2 }}>
                      <Typography variant="subtitle2">
                        Score: {selectedAssessment.result.score}/{selectedAssessment.result.maxScore} 
                        ({(selectedAssessment.result.score / selectedAssessment.result.maxScore * 100).toFixed(1)}%)
                      </Typography>
                    </Alert>
                    <Typography variant="subtitle2" gutterBottom>
                      Feedback:
                    </Typography>
                    <Typography variant="body2" sx={{ fontStyle: 'italic', mb: 2 }}>
                      "{selectedAssessment.result.feedback}"
                    </Typography>
                    <Button
                      variant="outlined"
                      startIcon={<Download />}
                      size="small"
                    >
                      Download Results
                    </Button>
                  </Grid>
                )}

                {!selectedAssessment.result && selectedAssessment.isUpcoming && (
                  <Grid item xs={12}>
                    <Divider sx={{ my: 2 }} />
                    <Alert severity="info">
                      <Typography variant="body2">
                        This assessment is scheduled for {new Date(selectedAssessment.date).toLocaleDateString()}. 
                        Make sure to prepare well!
                      </Typography>
                    </Alert>
                  </Grid>
                )}

                {!selectedAssessment.result && !selectedAssessment.isUpcoming && (
                  <Grid item xs={12}>
                    <Divider sx={{ my: 2 }} />
                    <Alert severity="warning">
                      <Typography variant="body2">
                        This assessment was due on {new Date(selectedAssessment.date).toLocaleDateString()}. 
                        Please contact your teacher if you need to submit late.
                      </Typography>
                    </Alert>
                  </Grid>
                )}
              </Grid>
            </Box>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseDialog}>Close</Button>
          {selectedAssessment?.result && (
            <Button variant="contained" startIcon={<Download />}>
              Download Results
            </Button>
          )}
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default MyAssessments;
