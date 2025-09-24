import React from 'react';
import {
  Grid,
  Card,
  CardContent,
  Typography,
  Box,
  LinearProgress,
  Chip,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Divider,
  Avatar
} from '@mui/material';
import {
  People,
  Assessment,
  TrendingUp,
  School,
  CheckCircle,
  Warning,
  Error
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import { mockStudents, mockAssessments, mockResults } from '../../data/mockData';

const DashboardOverview = () => {
  // Calculate statistics
  const totalStudents = mockStudents.length;
  const totalAssessments = mockAssessments.length;
  const totalResults = mockResults.length;
  
  // Calculate average performance
  const averageScore = mockResults.reduce((sum, result) => sum + (result.score / result.maxScore) * 100, 0) / totalResults;
  
  // Calculate performance distribution
  const excellentCount = mockResults.filter(r => (r.score / r.maxScore) * 100 >= 90).length;
  const goodCount = mockResults.filter(r => {
    const percentage = (r.score / r.maxScore) * 100;
    return percentage >= 70 && percentage < 90;
  }).length;
  const needsImprovementCount = mockResults.filter(r => (r.score / r.maxScore) * 100 < 70).length;

  const statsCards = [
    {
      title: 'Total Students',
      value: totalStudents,
      icon: <People />,
      color: 'primary'
    },
    {
      title: 'Active Assessments',
      value: totalAssessments,
      icon: <Assessment />,
      color: 'secondary'
    },
    {
      title: 'Completed Results',
      value: totalResults,
      icon: <TrendingUp />,
      color: 'success'
    },
    {
      title: 'Average Performance',
      value: `${averageScore.toFixed(1)}%`,
      icon: <School />,
      color: 'info'
    }
  ];

  const recentAssessments = mockAssessments.slice(0, 3);
  const recentResults = mockResults.slice(0, 5);

  const StatCard = ({ stat, index }) => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      whileHover={{ scale: 1.05, transition: { duration: 0.2 } }}
    >
      <Card sx={{ height: '100%' }}>
        <CardContent>
          <Box display="flex" alignItems="center" justifyContent="space-between">
            <Box>
              <Typography color="text.secondary" gutterBottom>
                {stat.title}
              </Typography>
              <Typography variant="h4" component="div">
                {stat.value}
              </Typography>
            </Box>
            <Avatar
              sx={{
                backgroundColor: `${stat.color}.main`,
                width: 56,
                height: 56
              }}
            >
              {stat.icon}
            </Avatar>
          </Box>
        </CardContent>
      </Card>
    </motion.div>
  );

  return (
    <Box>
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <Typography variant="h4" gutterBottom>
          Dashboard Overview
        </Typography>
        <Typography variant="subtitle1" color="text.secondary" gutterBottom>
          Monitor student learning outcomes and academic progress
        </Typography>
      </motion.div>

      {/* Statistics Cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        {statsCards.map((stat, index) => (
          <Grid item xs={12} sm={6} md={3} key={index}>
            <StatCard stat={stat} index={index} />
          </Grid>
        ))}
      </Grid>

      <Grid container spacing={3}>
        {/* Performance Distribution */}
        <Grid item xs={12} md={6}>
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
          >
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  Performance Distribution
                </Typography>
              <Box sx={{ mb: 2 }}>
                <Box display="flex" justifyContent="space-between" alignItems="center" mb={1}>
                  <Typography variant="body2">Excellent (90%+)</Typography>
                  <Chip 
                    icon={<CheckCircle />} 
                    label={`${excellentCount} students`} 
                    color="success" 
                    size="small" 
                  />
                </Box>
                <LinearProgress 
                  variant="determinate" 
                  value={(excellentCount / totalResults) * 100} 
                  color="success"
                  sx={{ height: 8, borderRadius: 4 }}
                />
              </Box>
              
              <Box sx={{ mb: 2 }}>
                <Box display="flex" justifyContent="space-between" alignItems="center" mb={1}>
                  <Typography variant="body2">Good (70-89%)</Typography>
                  <Chip 
                    icon={<Warning />} 
                    label={`${goodCount} students`} 
                    color="warning" 
                    size="small" 
                  />
                </Box>
                <LinearProgress 
                  variant="determinate" 
                  value={(goodCount / totalResults) * 100} 
                  color="warning"
                  sx={{ height: 8, borderRadius: 4 }}
                />
              </Box>
              
              <Box>
                <Box display="flex" justifyContent="space-between" alignItems="center" mb={1}>
                  <Typography variant="body2">Needs Improvement (&lt;70%)</Typography>
                  <Chip 
                    icon={<Error />} 
                    label={`${needsImprovementCount} students`} 
                    color="error" 
                    size="small" 
                  />
                </Box>
                <LinearProgress 
                  variant="determinate" 
                  value={(needsImprovementCount / totalResults) * 100} 
                  color="error"
                  sx={{ height: 8, borderRadius: 4 }}
                />
              </Box>
            </CardContent>
          </Card>
          </motion.div>
        </Grid>

        {/* Recent Assessments */}
        <Grid item xs={12} md={6}>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5, duration: 0.5 }}
          >
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  Recent Assessments
                </Typography>
              <List>
                {recentAssessments.map((assessment, index) => (
                  <React.Fragment key={assessment.id}>
                    <ListItem>
                      <ListItemIcon>
                        <Assessment />
                      </ListItemIcon>
                      <ListItemText
                        primary={assessment.title}
                        secondary={`${assessment.subject} • ${assessment.type} • ${assessment.date}`}
                      />
                    </ListItem>
                    {index < recentAssessments.length - 1 && <Divider />}
                  </React.Fragment>
                ))}
              </List>
            </CardContent>
          </Card>
          </motion.div>
        </Grid>

        {/* Recent Results */}
        <Grid item xs={12}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.5 }}
          >
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  Recent Assessment Results
                </Typography>
              <List>
                {recentResults.map((result, index) => {
                  const student = mockStudents.find(s => s.id === result.studentId);
                  const assessment = mockAssessments.find(a => a.id === result.assessmentId);
                  const percentage = (result.score / result.maxScore) * 100;
                  
                  return (
                    <React.Fragment key={result.id}>
                      <ListItem>
                        <ListItemIcon>
                          <Assessment />
                        </ListItemIcon>
                        <ListItemText
                          primary={`${student?.name} - ${assessment?.title}`}
                          secondary={
                            <Box>
                              <Typography variant="body2" component="span">
                                Score: {result.score}/{result.maxScore} ({percentage.toFixed(1)}%)
                              </Typography>
                              <Chip 
                                label={percentage >= 90 ? 'Excellent' : percentage >= 70 ? 'Good' : 'Needs Improvement'}
                                color={percentage >= 90 ? 'success' : percentage >= 70 ? 'warning' : 'error'}
                                size="small"
                                sx={{ ml: 1 }}
                              />
                            </Box>
                          }
                        />
                      </ListItem>
                      {index < recentResults.length - 1 && <Divider />}
                    </React.Fragment>
                  );
                })}
              </List>
            </CardContent>
          </Card>
          </motion.div>
        </Grid>
      </Grid>
    </Box>
  );
};

export default DashboardOverview;

