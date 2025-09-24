import React from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Grid,
  LinearProgress,
  Chip,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Divider
} from '@mui/material';
import {
  TrendingUp,
  Assessment,
  School,
  CheckCircle,
  Warning,
  Error,
  Star
} from '@mui/icons-material';
import { useAuth } from '../../context/AuthContext';
import { mockResults, mockAssessments } from '../../data/mockData';

const StudentOverview = () => {
  const { user } = useAuth();
  
  // Get student's results
  const studentResults = mockResults.filter(r => r.studentId === user?.id);
  const totalAssessments = studentResults.length;
  
  // Calculate performance metrics
  const averageScore = totalAssessments > 0 
    ? studentResults.reduce((sum, result) => sum + (result.score / result.maxScore) * 100, 0) / totalAssessments 
    : 0;
  
  const excellentCount = studentResults.filter(r => (r.score / r.maxScore) * 100 >= 90).length;
  const goodCount = studentResults.filter(r => {
    const percentage = (r.score / r.maxScore) * 100;
    return percentage >= 70 && percentage < 90;
  }).length;
  const needsImprovementCount = studentResults.filter(r => (r.score / r.maxScore) * 100 < 70).length;

  // Recent assessments
  const recentResults = studentResults.slice(0, 5);

  // Subject performance
  const subjectPerformance = studentResults.reduce((acc, result) => {
    const assessment = mockAssessments.find(a => a.id === result.assessmentId);
    if (assessment) {
      if (!acc[assessment.subject]) {
        acc[assessment.subject] = { total: 0, count: 0 };
      }
      acc[assessment.subject].total += (result.score / result.maxScore) * 100;
      acc[assessment.subject].count += 1;
    }
    return acc;
  }, {});

  const subjectStats = Object.entries(subjectPerformance).map(([subject, data]) => ({
    subject,
    average: data.total / data.count,
    count: data.count
  }));

  const getPerformanceColor = (score) => {
    if (score >= 90) return 'success';
    if (score >= 70) return 'warning';
    return 'error';
  };

  const getPerformanceIcon = (score) => {
    if (score >= 90) return <CheckCircle />;
    if (score >= 70) return <Warning />;
    return <Error />;
  };

  return (
    <Box>
      <Box mb={3}>
        <Typography variant="h4" gutterBottom>
          Welcome back, {user?.name}!
        </Typography>
        <Typography variant="subtitle1" color="text.secondary">
          Here's your learning progress overview
        </Typography>
      </Box>

      {/* Performance Summary Cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box display="flex" alignItems="center">
                <Assessment sx={{ fontSize: 40, color: 'primary.main', mr: 2 }} />
                <Box>
                  <Typography variant="h4">{totalAssessments}</Typography>
                  <Typography color="text.secondary">Completed Assessments</Typography>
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
                  <Typography variant="h4">{averageScore.toFixed(1)}%</Typography>
                  <Typography color="text.secondary">Average Score</Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box display="flex" alignItems="center">
                <Star sx={{ fontSize: 40, color: 'warning.main', mr: 2 }} />
                <Box>
                  <Typography variant="h4">{excellentCount}</Typography>
                  <Typography color="text.secondary">Excellent Grades</Typography>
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
                  <Typography variant="h4">{user?.subjects?.length || 0}</Typography>
                  <Typography color="text.secondary">Enrolled Subjects</Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      <Grid container spacing={3}>
        {/* Performance Distribution */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Your Performance Breakdown
              </Typography>
              <Box sx={{ mb: 2 }}>
                <Box display="flex" justifyContent="space-between" alignItems="center" mb={1}>
                  <Typography variant="body2">Excellent (90%+)</Typography>
                  <Chip 
                    icon={<CheckCircle />} 
                    label={`${excellentCount} assessments`} 
                    color="success" 
                    size="small" 
                  />
                </Box>
                <LinearProgress 
                  variant="determinate" 
                  value={totalAssessments > 0 ? (excellentCount / totalAssessments) * 100 : 0} 
                  color="success"
                  sx={{ height: 8, borderRadius: 4 }}
                />
              </Box>
              
              <Box sx={{ mb: 2 }}>
                <Box display="flex" justifyContent="space-between" alignItems="center" mb={1}>
                  <Typography variant="body2">Good (70-89%)</Typography>
                  <Chip 
                    icon={<Warning />} 
                    label={`${goodCount} assessments`} 
                    color="warning" 
                    size="small" 
                  />
                </Box>
                <LinearProgress 
                  variant="determinate" 
                  value={totalAssessments > 0 ? (goodCount / totalAssessments) * 100 : 0} 
                  color="warning"
                  sx={{ height: 8, borderRadius: 4 }}
                />
              </Box>
              
              <Box>
                <Box display="flex" justifyContent="space-between" alignItems="center" mb={1}>
                  <Typography variant="body2">Needs Improvement (&lt;70%)</Typography>
                  <Chip 
                    icon={<Error />} 
                    label={`${needsImprovementCount} assessments`} 
                    color="error" 
                    size="small" 
                  />
                </Box>
                <LinearProgress 
                  variant="determinate" 
                  value={totalAssessments > 0 ? (needsImprovementCount / totalAssessments) * 100 : 0} 
                  color="error"
                  sx={{ height: 8, borderRadius: 4 }}
                />
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Subject Performance */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Subject-wise Performance
              </Typography>
              {subjectStats.length > 0 ? (
                <List>
                  {subjectStats.map((subject, index) => (
                    <React.Fragment key={subject.subject}>
                      <ListItem>
                        <ListItemIcon>
                          {getPerformanceIcon(subject.average)}
                        </ListItemIcon>
                        <ListItemText
                          primary={subject.subject}
                          secondary={
                            <Box>
                              <Typography variant="body2" color="text.secondary">
                                {subject.count} assessments completed
                              </Typography>
                              <Box display="flex" alignItems="center" mt={1}>
                                <LinearProgress
                                  variant="determinate"
                                  value={subject.average}
                                  color={getPerformanceColor(subject.average)}
                                  sx={{ flexGrow: 1, mr: 2, height: 6, borderRadius: 3 }}
                                />
                                <Typography variant="body2">
                                  {subject.average.toFixed(1)}%
                                </Typography>
                              </Box>
                            </Box>
                          }
                        />
                      </ListItem>
                      {index < subjectStats.length - 1 && <Divider />}
                    </React.Fragment>
                  ))}
                </List>
              ) : (
                <Typography variant="body2" color="text.secondary" textAlign="center" py={4}>
                  No assessment data available yet
                </Typography>
              )}
            </CardContent>
          </Card>
        </Grid>

        {/* Recent Results */}
        <Grid item xs={12}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Recent Assessment Results
              </Typography>
              {recentResults.length > 0 ? (
                <List>
                  {recentResults.map((result, index) => {
                    const assessment = mockAssessments.find(a => a.id === result.assessmentId);
                    const percentage = (result.score / result.maxScore) * 100;
                    
                    return (
                      <React.Fragment key={result.id}>
                        <ListItem>
                          <ListItemIcon>
                            <Assessment />
                          </ListItemIcon>
                          <ListItemText
                            primary={assessment?.title}
                            secondary={
                              <Box>
                                <Typography variant="body2" component="span">
                                  {assessment?.subject} • {result.date}
                                </Typography>
                                <Box display="flex" alignItems="center" mt={1} gap={2}>
                                  <Typography variant="body2">
                                    Score: {result.score}/{result.maxScore}
                                  </Typography>
                                  <Chip 
                                    label={`${percentage.toFixed(1)}%`}
                                    color={getPerformanceColor(percentage)}
                                    size="small"
                                  />
                                  <Chip 
                                    label={percentage >= 90 ? 'Excellent' : percentage >= 70 ? 'Good' : 'Needs Improvement'}
                                    color={getPerformanceColor(percentage)}
                                    variant="outlined"
                                    size="small"
                                  />
                                </Box>
                                {result.feedback && (
                                  <Typography variant="body2" color="text.secondary" sx={{ mt: 1, fontStyle: 'italic' }}>
                                    "{result.feedback}"
                                  </Typography>
                                )}
                              </Box>
                            }
                          />
                        </ListItem>
                        {index < recentResults.length - 1 && <Divider />}
                      </React.Fragment>
                    );
                  })}
                </List>
              ) : (
                <Typography variant="body2" color="text.secondary" textAlign="center" py={4}>
                  No recent assessment results available
                </Typography>
              )}
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default StudentOverview;
