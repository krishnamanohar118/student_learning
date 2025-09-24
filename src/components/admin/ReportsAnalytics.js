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
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Chip,
  LinearProgress,
  List,
  ListItem,
  ListItemText,
  Divider
} from '@mui/material';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line
} from 'recharts';
import {
  TrendingUp,
  Assessment,
  People,
  School,
  Download,
  Print
} from '@mui/icons-material';
import { mockStudents, mockAssessments, mockResults, mockLearningOutcomes } from '../../data/mockData';

const ReportsAnalytics = () => {
  const [selectedSubject, setSelectedSubject] = useState('all');
  const [selectedGrade, setSelectedGrade] = useState('all');
  const [reportType, setReportType] = useState('overview');

  // Calculate overall statistics
  const totalStudents = mockStudents.length;
  const totalAssessments = mockAssessments.length;
  const totalResults = mockResults.length;
  
  const averageScore = mockResults.reduce((sum, result) => sum + (result.score / result.maxScore) * 100, 0) / totalResults;
  
  // Performance distribution data
  const performanceData = [
    { name: 'Excellent (90%+)', value: mockResults.filter(r => (r.score / r.maxScore) * 100 >= 90).length, color: '#4caf50' },
    { name: 'Good (70-89%)', value: mockResults.filter(r => {
      const percentage = (r.score / r.maxScore) * 100;
      return percentage >= 70 && percentage < 90;
    }).length, color: '#ff9800' },
    { name: 'Needs Improvement (<70%)', value: mockResults.filter(r => (r.score / r.maxScore) * 100 < 70).length, color: '#f44336' }
  ];

  // Subject-wise performance data
  const subjectPerformance = mockAssessments.map(assessment => {
    const results = mockResults.filter(r => r.assessmentId === assessment.id);
    const avgScore = results.length > 0 
      ? results.reduce((sum, result) => sum + (result.score / result.maxScore) * 100, 0) / results.length 
      : 0;
    return {
      subject: assessment.subject,
      averageScore: avgScore,
      totalAssessments: 1,
      completedResults: results.length
    };
  });

  // Group by subject
  const subjectStats = subjectPerformance.reduce((acc, curr) => {
    if (acc[curr.subject]) {
      acc[curr.subject].averageScore = (acc[curr.subject].averageScore + curr.averageScore) / 2;
      acc[curr.subject].totalAssessments += curr.totalAssessments;
      acc[curr.subject].completedResults += curr.completedResults;
    } else {
      acc[curr.subject] = { ...curr };
    }
    return acc;
  }, {});

  const subjectChartData = Object.values(subjectStats).map(subject => ({
    subject: subject.subject,
    averageScore: subject.averageScore.toFixed(1),
    completedResults: subject.completedResults
  }));

  // Learning outcomes achievement data
  const learningOutcomesData = mockLearningOutcomes.map(outcome => ({
    outcome: outcome.title,
    subject: outcome.subject,
    achievement: Math.random() * 40 + 60 // Mock data for demonstration
  }));

  // Student performance trends (mock data)
  const studentTrends = [
    { month: 'Jan', average: 75 },
    { month: 'Feb', average: 78 },
    { month: 'Mar', average: 82 },
    { month: 'Apr', average: 85 },
    { month: 'May', average: 88 },
    { month: 'Jun', average: 90 }
  ];

  const handleExportReport = () => {
    // Mock export functionality
    console.log('Exporting report...');
  };

  const handlePrintReport = () => {
    window.print();
  };

  return (
    <Box>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Box>
          <Typography variant="h4" gutterBottom>
            Reports & Analytics
          </Typography>
          <Typography variant="subtitle1" color="text.secondary">
            Analyze learning outcomes and generate comprehensive reports
          </Typography>
        </Box>
        <Box display="flex" gap={2}>
          <Button
            variant="outlined"
            startIcon={<Download />}
            onClick={handleExportReport}
          >
            Export Report
          </Button>
          <Button
            variant="outlined"
            startIcon={<Print />}
            onClick={handlePrintReport}
          >
            Print Report
          </Button>
        </Box>
      </Box>

      {/* Filters */}
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Typography variant="h6" gutterBottom>
            Report Filters
          </Typography>
          <Grid container spacing={3}>
            <Grid item xs={12} sm={4}>
              <FormControl fullWidth>
                <InputLabel>Subject</InputLabel>
                <Select
                  value={selectedSubject}
                  onChange={(e) => setSelectedSubject(e.target.value)}
                  label="Subject"
                >
                  <MenuItem value="all">All Subjects</MenuItem>
                  <MenuItem value="Mathematics">Mathematics</MenuItem>
                  <MenuItem value="Science">Science</MenuItem>
                  <MenuItem value="English">English</MenuItem>
                  <MenuItem value="History">History</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} sm={4}>
              <FormControl fullWidth>
                <InputLabel>Grade Level</InputLabel>
                <Select
                  value={selectedGrade}
                  onChange={(e) => setSelectedGrade(e.target.value)}
                  label="Grade Level"
                >
                  <MenuItem value="all">All Grades</MenuItem>
                  <MenuItem value="Grade 9">Grade 9</MenuItem>
                  <MenuItem value="Grade 10">Grade 10</MenuItem>
                  <MenuItem value="Grade 11">Grade 11</MenuItem>
                  <MenuItem value="Grade 12">Grade 12</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} sm={4}>
              <FormControl fullWidth>
                <InputLabel>Report Type</InputLabel>
                <Select
                  value={reportType}
                  onChange={(e) => setReportType(e.target.value)}
                  label="Report Type"
                >
                  <MenuItem value="overview">Overview</MenuItem>
                  <MenuItem value="detailed">Detailed Analysis</MenuItem>
                  <MenuItem value="comparative">Comparative Study</MenuItem>
                </Select>
              </FormControl>
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      {/* Key Metrics */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box display="flex" alignItems="center">
                <People sx={{ fontSize: 40, color: 'primary.main', mr: 2 }} />
                <Box>
                  <Typography variant="h4">{totalStudents}</Typography>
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
                <Assessment sx={{ fontSize: 40, color: 'secondary.main', mr: 2 }} />
                <Box>
                  <Typography variant="h4">{totalAssessments}</Typography>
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
                <TrendingUp sx={{ fontSize: 40, color: 'success.main', mr: 2 }} />
                <Box>
                  <Typography variant="h4">{averageScore.toFixed(1)}%</Typography>
                  <Typography color="text.secondary">Average Performance</Typography>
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
                  <Typography variant="h4">{totalResults}</Typography>
                  <Typography color="text.secondary">Completed Results</Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      <Grid container spacing={3}>
        {/* Performance Distribution Chart */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Performance Distribution
              </Typography>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={performanceData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {performanceData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>

        {/* Subject Performance Chart */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Subject-wise Performance
              </Typography>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={subjectChartData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="subject" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="averageScore" fill="#1976d2" name="Average Score (%)" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>

        {/* Performance Trends */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Performance Trends
              </Typography>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={studentTrends}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="average" stroke="#4caf50" strokeWidth={2} name="Average Score (%)" />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>

        {/* Learning Outcomes Achievement */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Learning Outcomes Achievement
              </Typography>
              <List>
                {learningOutcomesData.map((outcome, index) => (
                  <React.Fragment key={index}>
                    <ListItem>
                      <ListItemText
                        primary={outcome.outcome}
                        secondary={
                          <Box>
                            <Typography variant="body2" color="text.secondary">
                              {outcome.subject}
                            </Typography>
                            <Box display="flex" alignItems="center" mt={1}>
                              <LinearProgress
                                variant="determinate"
                                value={outcome.achievement}
                                sx={{ flexGrow: 1, mr: 2, height: 8, borderRadius: 4 }}
                              />
                              <Typography variant="body2">
                                {outcome.achievement.toFixed(1)}%
                              </Typography>
                            </Box>
                          </Box>
                        }
                      />
                    </ListItem>
                    {index < learningOutcomesData.length - 1 && <Divider />}
                  </React.Fragment>
                ))}
              </List>
            </CardContent>
          </Card>
        </Grid>

        {/* Detailed Performance Table */}
        <Grid item xs={12}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Student Performance Summary
              </Typography>
              <TableContainer component={Paper} variant="outlined">
                <Table>
                  <TableHead>
                    <TableRow>
                      <TableCell>Student</TableCell>
                      <TableCell>Grade</TableCell>
                      <TableCell>Total Assessments</TableCell>
                      <TableCell>Average Score</TableCell>
                      <TableCell>Performance Level</TableCell>
                      <TableCell>Areas for Improvement</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {mockStudents.map((student) => {
                      const studentResults = mockResults.filter(r => r.studentId === student.id);
                      const avgScore = studentResults.length > 0 
                        ? studentResults.reduce((sum, result) => sum + (result.score / result.maxScore) * 100, 0) / studentResults.length 
                        : 0;
                      
                      return (
                        <TableRow key={student.id}>
                          <TableCell>{student.name}</TableCell>
                          <TableCell>
                            <Chip label={student.grade} variant="outlined" />
                          </TableCell>
                          <TableCell>{studentResults.length}</TableCell>
                          <TableCell>
                            <Typography variant="body2">
                              {avgScore.toFixed(1)}%
                            </Typography>
                          </TableCell>
                          <TableCell>
                            <Chip
                              label={avgScore >= 90 ? 'Excellent' : avgScore >= 70 ? 'Good' : 'Needs Improvement'}
                              color={avgScore >= 90 ? 'success' : avgScore >= 70 ? 'warning' : 'error'}
                              size="small"
                            />
                          </TableCell>
                          <TableCell>
                            <Typography variant="body2" color="text.secondary">
                              {avgScore < 70 ? 'Focus on core concepts' : 'Continue current progress'}
                            </Typography>
                          </TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              </TableContainer>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default ReportsAnalytics;
