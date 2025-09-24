import React, { useState } from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Grid,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  LinearProgress,
  Chip,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Divider,
  Alert
} from '@mui/material';
import {
  TrendingUp,
  TrendingDown,
  Assessment,
  School,
  CheckCircle,
  Warning,
  Star,
  Lightbulb,
  Flag
} from '@mui/icons-material';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts';
import { useAuth } from '../../context/AuthContext';
import { mockResults, mockAssessments, mockLearningOutcomes } from '../../data/mockData';

const MyProgress = () => {
  const { user } = useAuth();
  const [selectedSubject, setSelectedSubject] = useState('all');
  const [timeRange, setTimeRange] = useState('6months');

  // Get student's results
  const studentResults = mockResults.filter(r => r.studentId === user?.id);
  
  // Calculate overall progress
  const totalAssessments = studentResults.length;
  const averageScore = totalAssessments > 0 
    ? studentResults.reduce((sum, result) => sum + (result.score / result.maxScore) * 100, 0) / totalAssessments 
    : 0;

  // Subject-wise progress
  const subjectProgress = studentResults.reduce((acc, result) => {
    const assessment = mockAssessments.find(a => a.id === result.assessmentId);
    if (assessment) {
      if (!acc[assessment.subject]) {
        acc[assessment.subject] = { scores: [], count: 0 };
      }
      acc[assessment.subject].scores.push((result.score / result.maxScore) * 100);
      acc[assessment.subject].count += 1;
    }
    return acc;
  }, {});

  const subjectStats = Object.entries(subjectProgress).map(([subject, data]) => ({
    subject,
    average: data.scores.reduce((sum, score) => sum + score, 0) / data.scores.length,
    trend: data.scores.length > 1 ? 
      (data.scores[data.scores.length - 1] - data.scores[0]) : 0,
    count: data.count
  }));

  // Mock progress over time data
  const progressOverTime = [
    { month: 'Jan', score: 75 },
    { month: 'Feb', score: 78 },
    { month: 'Mar', score: 82 },
    { month: 'Apr', score: 85 },
    { month: 'May', score: 88 },
    { month: 'Jun', score: 90 }
  ];

  // Learning outcomes progress
  const learningOutcomesProgress = mockLearningOutcomes.map(outcome => ({
    ...outcome,
    achievement: Math.random() * 30 + 70, // Mock data
    studentProgress: Math.random() * 40 + 60 // Mock student progress
  }));

  // Areas for improvement
  const areasForImprovement = subjectStats
    .filter(subject => subject.average < 80)
    .map(subject => ({
      subject: subject.subject,
      currentScore: subject.average,
      targetScore: 85,
      improvement: 85 - subject.average
    }));

  // Achievements
  const achievements = [
    { title: 'Consistent Performer', description: 'Maintained above 80% average', icon: <Star />, earned: true },
    { title: 'Improvement Champion', description: 'Showed significant improvement', icon: <TrendingUp />, earned: true },
    { title: 'Subject Master', description: 'Excelled in Mathematics', icon: <School />, earned: false },
    { title: 'Perfect Score', description: 'Achieved 100% in an assessment', icon: <CheckCircle />, earned: false }
  ];

  const getPerformanceColor = (score) => {
    if (score >= 90) return 'success';
    if (score >= 70) return 'warning';
    return 'error';
  };

  const getTrendIcon = (trend) => {
    if (trend > 5) return <TrendingUp color="success" />;
    if (trend < -5) return <TrendingDown color="error" />;
    return <TrendingUp color="disabled" />;
  };

  return (
    <Box>
      <Box mb={3}>
        <Typography variant="h4" gutterBottom>
          My Progress
        </Typography>
        <Typography variant="subtitle1" color="text.secondary">
          Track your learning journey and identify areas for improvement
        </Typography>
      </Box>

      {/* Filters */}
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Grid container spacing={3}>
            <Grid item xs={12} sm={6}>
              <FormControl fullWidth>
                <InputLabel>Subject</InputLabel>
                <Select
                  value={selectedSubject}
                  onChange={(e) => setSelectedSubject(e.target.value)}
                  label="Subject"
                >
                  <MenuItem value="all">All Subjects</MenuItem>
                  {subjectStats.map((subject) => (
                    <MenuItem key={subject.subject} value={subject.subject}>
                      {subject.subject}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} sm={6}>
              <FormControl fullWidth>
                <InputLabel>Time Range</InputLabel>
                <Select
                  value={timeRange}
                  onChange={(e) => setTimeRange(e.target.value)}
                  label="Time Range"
                >
                  <MenuItem value="3months">Last 3 Months</MenuItem>
                  <MenuItem value="6months">Last 6 Months</MenuItem>
                  <MenuItem value="1year">Last Year</MenuItem>
                </Select>
              </FormControl>
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      {/* Progress Overview */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box display="flex" alignItems="center">
                <TrendingUp sx={{ fontSize: 40, color: 'success.main', mr: 2 }} />
                <Box>
                  <Typography variant="h4">{averageScore.toFixed(1)}%</Typography>
                  <Typography color="text.secondary">Overall Average</Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box display="flex" alignItems="center">
                <Assessment sx={{ fontSize: 40, color: 'primary.main', mr: 2 }} />
                <Box>
                  <Typography variant="h4">{totalAssessments}</Typography>
                  <Typography color="text.secondary">Assessments Completed</Typography>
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
                  <Typography variant="h4">{subjectStats.length}</Typography>
                  <Typography color="text.secondary">Subjects Tracked</Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box display="flex" alignItems="center">
                <Flag sx={{ fontSize: 40, color: 'warning.main', mr: 2 }} />
                <Box>
                  <Typography variant="h4">{areasForImprovement.length}</Typography>
                  <Typography color="text.secondary">Areas to Improve</Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      <Grid container spacing={3}>
        {/* Progress Over Time Chart */}
        <Grid item xs={12} md={8}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Progress Over Time
              </Typography>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={progressOverTime}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis domain={[0, 100]} />
                  <Tooltip formatter={(value) => [`${value}%`, 'Score']} />
                  <Legend />
                  <Line 
                    type="monotone" 
                    dataKey="score" 
                    stroke="#1976d2" 
                    strokeWidth={3}
                    dot={{ fill: '#1976d2', strokeWidth: 2, r: 6 }}
                    name="Average Score"
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>

        {/* Subject Performance */}
        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Subject Performance
              </Typography>
              {subjectStats.length > 0 ? (
                <List>
                  {subjectStats.map((subject, index) => (
                    <React.Fragment key={subject.subject}>
                      <ListItem>
                        <ListItemIcon>
                          {getTrendIcon(subject.trend)}
                        </ListItemIcon>
                        <ListItemText
                          primary={subject.subject}
                          secondary={
                            <Box>
                              <Typography variant="body2" color="text.secondary">
                                {subject.count} assessments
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
                  No assessment data available
                </Typography>
              )}
            </CardContent>
          </Card>
        </Grid>

        {/* Learning Outcomes Progress */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Learning Outcomes Progress
              </Typography>
              <List>
                {learningOutcomesProgress.map((outcome, index) => (
                  <React.Fragment key={outcome.id}>
                    <ListItem>
                      <ListItemIcon>
                        <Lightbulb />
                      </ListItemIcon>
                      <ListItemText
                        primary={outcome.title}
                        secondary={
                          <Box>
                            <Typography variant="body2" color="text.secondary">
                              {outcome.subject} • {outcome.grade}
                            </Typography>
                            <Box display="flex" alignItems="center" mt={1}>
                              <LinearProgress
                                variant="determinate"
                                value={outcome.studentProgress}
                                color={outcome.studentProgress >= 80 ? 'success' : outcome.studentProgress >= 60 ? 'warning' : 'error'}
                                sx={{ flexGrow: 1, mr: 2, height: 6, borderRadius: 3 }}
                              />
                              <Typography variant="body2">
                                {outcome.studentProgress.toFixed(1)}%
                              </Typography>
                            </Box>
                          </Box>
                        }
                      />
                    </ListItem>
                    {index < learningOutcomesProgress.length - 1 && <Divider />}
                  </React.Fragment>
                ))}
              </List>
            </CardContent>
          </Card>
        </Grid>

        {/* Areas for Improvement */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Areas for Improvement
              </Typography>
              {areasForImprovement.length > 0 ? (
                <List>
                  {areasForImprovement.map((area, index) => (
                    <React.Fragment key={area.subject}>
                      <ListItem>
                        <ListItemIcon>
                          <Warning color="warning" />
                        </ListItemIcon>
                        <ListItemText
                          primary={area.subject}
                          secondary={
                            <Box>
                              <Typography variant="body2" color="text.secondary">
                                Current: {area.currentScore.toFixed(1)}% • Target: {area.targetScore}%
                              </Typography>
                              <Box display="flex" alignItems="center" mt={1}>
                                <LinearProgress
                                  variant="determinate"
                                  value={(area.currentScore / area.targetScore) * 100}
                                  color="warning"
                                  sx={{ flexGrow: 1, mr: 2, height: 6, borderRadius: 3 }}
                                />
                                <Typography variant="body2">
                                  +{area.improvement.toFixed(1)}% needed
                                </Typography>
                              </Box>
                            </Box>
                          }
                        />
                      </ListItem>
                      {index < areasForImprovement.length - 1 && <Divider />}
                    </React.Fragment>
                  ))}
                </List>
              ) : (
                <Alert severity="success">
                  <Typography variant="body2">
                    Great job! You're performing well in all subjects. Keep up the excellent work!
                  </Typography>
                </Alert>
              )}
            </CardContent>
          </Card>
        </Grid>

        {/* Achievements */}
        <Grid item xs={12}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Achievements & Milestones
              </Typography>
              <Grid container spacing={2}>
                {achievements.map((achievement, index) => (
                  <Grid item xs={12} sm={6} md={3} key={index}>
                    <Card 
                      variant="outlined" 
                      sx={{ 
                        opacity: achievement.earned ? 1 : 0.5,
                        backgroundColor: achievement.earned ? 'success.light' : 'grey.50'
                      }}
                    >
                      <CardContent sx={{ textAlign: 'center', py: 2 }}>
                        <Box sx={{ color: achievement.earned ? 'success.main' : 'grey.400', mb: 1 }}>
                          {achievement.icon}
                        </Box>
                        <Typography variant="subtitle2" gutterBottom>
                          {achievement.title}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          {achievement.description}
                        </Typography>
                        {achievement.earned && (
                          <Chip 
                            label="Earned" 
                            color="success" 
                            size="small" 
                            sx={{ mt: 1 }}
                          />
                        )}
                      </CardContent>
                    </Card>
                  </Grid>
                ))}
              </Grid>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default MyProgress;
