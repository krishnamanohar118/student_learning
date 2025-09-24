import React, { useState } from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Grid,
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
  Chip,
  Avatar,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  IconButton,
  Tabs,
  Tab,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Fab
} from '@mui/material';
import {
  Add,
  Edit,
  Delete,
  School,
  People,
  Person,
  Group,
  Assessment
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import { mockStudents, mockTeachers } from '../../data/mockData';

const ClassManagement = () => {
  const [activeTab, setActiveTab] = useState(0);
  const [showAddClassDialog, setShowAddClassDialog] = useState(false);
  const [showClassDetailDialog, setShowClassDetailDialog] = useState(false);
  const [selectedClass, setSelectedClass] = useState(null);
  const [newClass, setNewClass] = useState({
    name: '',
    subject: '',
    grade: '',
    teacher: '',
    description: ''
  });

  const mockClasses = [
    {
      id: 1,
      name: 'Mathematics 10A',
      subject: 'Mathematics',
      grade: 'Grade 10',
      teacher: 'Dr. Alice Wilson',
      studentCount: 25,
      description: 'Advanced Mathematics for Grade 10 students',
      students: mockStudents.slice(0, 3)
    },
    {
      id: 2,
      name: 'Science 9B',
      subject: 'Science',
      grade: 'Grade 9',
      teacher: 'Prof. Robert Chen',
      studentCount: 22,
      description: 'General Science course covering physics, chemistry, and biology',
      students: mockStudents.slice(1, 4)
    },
    {
      id: 3,
      name: 'English 11C',
      subject: 'English',
      grade: 'Grade 11',
      teacher: 'Ms. Jennifer Taylor',
      studentCount: 28,
      description: 'Advanced English Literature and Composition',
      students: mockStudents
    }
  ];

  const handleTabChange = (event, newValue) => {
    setActiveTab(newValue);
  };

  const handleAddClass = () => {
    // Here you would typically save to backend
    console.log('Adding new class:', newClass);
    setShowAddClassDialog(false);
    setNewClass({ name: '', subject: '', grade: '', teacher: '', description: '' });
  };

  const handleViewClass = (classItem) => {
    setSelectedClass(classItem);
    setShowClassDetailDialog(true);
  };

  const StatCard = ({ title, value, icon, color, change }) => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Card sx={{ height: '100%' }}>
        <CardContent>
          <Box display="flex" alignItems="center" justifyContent="space-between">
            <Box>
              <Typography color="textSecondary" gutterBottom variant="h6">
                {title}
              </Typography>
              <Typography variant="h4" component="h2">
                {value}
              </Typography>
              {change && (
                <Typography
                  variant="body2"
                  color={change > 0 ? 'success.main' : 'error.main'}
                  sx={{ mt: 1 }}
                >
                  {change > 0 ? '+' : ''}{change}% from last month
                </Typography>
              )}
            </Box>
            <Avatar sx={{ bgcolor: color, width: 56, height: 56 }}>
              {icon}
            </Avatar>
          </Box>
        </CardContent>
      </Card>
    </motion.div>
  );

  const ClassCard = ({ classItem, index }) => (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.1 }}
    >
      <Card 
        sx={{ 
          cursor: 'pointer',
          '&:hover': { 
            boxShadow: 6,
            transform: 'translateY(-2px)',
            transition: 'all 0.3s ease-in-out'
          }
        }}
        onClick={() => handleViewClass(classItem)}
      >
        <CardContent>
          <Box display="flex" alignItems="center" justifyContent="space-between">
            <Box display="flex" alignItems="center" spacing={2}>
              <Avatar sx={{ bgcolor: 'primary.main', mr: 2 }}>
                <School />
              </Avatar>
              <Box>
                <Typography variant="h6" component="h2">
                  {classItem.name}
                </Typography>
                <Typography color="textSecondary">
                  {classItem.subject} • {classItem.grade}
                </Typography>
                <Typography variant="body2" color="textSecondary">
                  Teacher: {classItem.teacher}
                </Typography>
              </Box>
            </Box>
            <Box textAlign="center">
              <Typography variant="h4" color="primary">
                {classItem.studentCount}
              </Typography>
              <Typography variant="body2" color="textSecondary">
                Students
              </Typography>
            </Box>
          </Box>
        </CardContent>
      </Card>
    </motion.div>
  );

  return (
    <Box sx={{ p: 3 }}>
      {/* Header */}
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Box>
          <Typography variant="h4" component="h1" gutterBottom>
            Class Management
          </Typography>
          <Typography variant="subtitle1" color="textSecondary">
            Manage classes, students, and teachers
          </Typography>
        </Box>
        <Button
          variant="contained"
          startIcon={<Add />}
          onClick={() => setShowAddClassDialog(true)}
          sx={{ borderRadius: 2 }}
        >
          Add New Class
        </Button>
      </Box>

      {/* Stats */}
      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Total Classes"
            value={mockClasses.length}
            icon={<School />}
            color="primary.main"
            change={12}
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Total Students"
            value={mockStudents.length}
            icon={<People />}
            color="success.main"
            change={8}
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Active Teachers"
            value={mockTeachers.length}
            icon={<Person />}
            color="secondary.main"
            change={5}
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Average Class Size"
            value="25"
            icon={<Assessment />}
            color="warning.main"
            change={-2}
          />
        </Grid>
      </Grid>

      {/* Tabs */}
      <Card>
        <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
          <Tabs value={activeTab} onChange={handleTabChange}>
            <Tab label="Classes" icon={<School />} iconPosition="start" />
            <Tab label="Students" icon={<People />} iconPosition="start" />
            <Tab label="Teachers" icon={<Person />} iconPosition="start" />
          </Tabs>
        </Box>

        <Box sx={{ p: 3 }}>
          {activeTab === 0 && (
            <Grid container spacing={3}>
              {mockClasses.map((classItem, index) => (
                <Grid item xs={12} md={6} lg={4} key={classItem.id}>
                  <ClassCard classItem={classItem} index={index} />
                </Grid>
              ))}
            </Grid>
          )}

          {activeTab === 1 && (
            <TableContainer component={Paper}>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>Student</TableCell>
                    <TableCell>Grade</TableCell>
                    <TableCell>Subjects</TableCell>
                    <TableCell>Enrollment Date</TableCell>
                    <TableCell>Actions</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {mockStudents.map((student, index) => (
                    <motion.tr
                      key={student.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <TableCell>
                        <Box display="flex" alignItems="center">
                          <Avatar sx={{ mr: 2, bgcolor: 'success.main' }}>
                            {student.name.charAt(0)}
                          </Avatar>
                          <Box>
                            <Typography variant="subtitle2">{student.name}</Typography>
                            <Typography variant="body2" color="textSecondary">
                              {student.email}
                            </Typography>
                          </Box>
                        </Box>
                      </TableCell>
                      <TableCell>{student.grade}</TableCell>
                      <TableCell>
                        <Box display="flex" flexWrap="wrap" gap={0.5}>
                          {student.subjects.slice(0, 2).map((subject) => (
                            <Chip
                              key={subject}
                              label={subject}
                              size="small"
                              color="primary"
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
                      <TableCell>{student.enrollmentDate}</TableCell>
                      <TableCell>
                        <IconButton color="primary" size="small">
                          <Edit />
                        </IconButton>
                        <IconButton color="error" size="small">
                          <Delete />
                        </IconButton>
                      </TableCell>
                    </motion.tr>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          )}

          {activeTab === 2 && (
            <Grid container spacing={3}>
              {mockTeachers.map((teacher, index) => (
                <Grid item xs={12} sm={6} md={4} key={teacher.id}>
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Card>
                      <CardContent>
                        <Box display="flex" alignItems="center" mb={2}>
                          <Avatar sx={{ bgcolor: 'secondary.main', mr: 2 }}>
                            {teacher.name.charAt(0)}
                          </Avatar>
                          <Box>
                            <Typography variant="h6">{teacher.name}</Typography>
                            <Typography variant="body2" color="textSecondary">
                              {teacher.department}
                            </Typography>
                          </Box>
                        </Box>
                        <Typography variant="body2" color="textSecondary" mb={2}>
                          Subjects:
                        </Typography>
                        <Box display="flex" flexWrap="wrap" gap={0.5} mb={2}>
                          {teacher.subjects.map((subject) => (
                            <Chip
                              key={subject}
                              label={subject}
                              size="small"
                              color="secondary"
                              variant="outlined"
                            />
                          ))}
                        </Box>
                        <Box display="flex" gap={1}>
                          <Button
                            variant="contained"
                            size="small"
                            fullWidth
                            startIcon={<Person />}
                          >
                            View Profile
                          </Button>
                          <Button
                            variant="outlined"
                            size="small"
                            fullWidth
                          >
                            Message
                          </Button>
                        </Box>
                      </CardContent>
                    </Card>
                  </motion.div>
                </Grid>
              ))}
            </Grid>
          )}
        </Box>
      </Card>

      {/* Add Class Dialog */}
      <Dialog
        open={showAddClassDialog}
        onClose={() => setShowAddClassDialog(false)}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>Add New Class</DialogTitle>
        <DialogContent>
          <Box sx={{ pt: 1 }}>
            <TextField
              fullWidth
              label="Class Name"
              value={newClass.name}
              onChange={(e) => setNewClass({ ...newClass, name: e.target.value })}
              margin="normal"
            />
            <FormControl fullWidth margin="normal">
              <InputLabel>Subject</InputLabel>
              <Select
                value={newClass.subject}
                onChange={(e) => setNewClass({ ...newClass, subject: e.target.value })}
                label="Subject"
              >
                <MenuItem value="Mathematics">Mathematics</MenuItem>
                <MenuItem value="Science">Science</MenuItem>
                <MenuItem value="English">English</MenuItem>
                <MenuItem value="History">History</MenuItem>
                <MenuItem value="Art">Art</MenuItem>
              </Select>
            </FormControl>
            <FormControl fullWidth margin="normal">
              <InputLabel>Grade</InputLabel>
              <Select
                value={newClass.grade}
                onChange={(e) => setNewClass({ ...newClass, grade: e.target.value })}
                label="Grade"
              >
                <MenuItem value="Grade 9">Grade 9</MenuItem>
                <MenuItem value="Grade 10">Grade 10</MenuItem>
                <MenuItem value="Grade 11">Grade 11</MenuItem>
                <MenuItem value="Grade 12">Grade 12</MenuItem>
              </Select>
            </FormControl>
            <FormControl fullWidth margin="normal">
              <InputLabel>Teacher</InputLabel>
              <Select
                value={newClass.teacher}
                onChange={(e) => setNewClass({ ...newClass, teacher: e.target.value })}
                label="Teacher"
              >
                {mockTeachers.map((teacher) => (
                  <MenuItem key={teacher.id} value={teacher.name}>
                    {teacher.name}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
            <TextField
              fullWidth
              label="Description"
              multiline
              rows={3}
              value={newClass.description}
              onChange={(e) => setNewClass({ ...newClass, description: e.target.value })}
              margin="normal"
            />
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setShowAddClassDialog(false)}>Cancel</Button>
          <Button onClick={handleAddClass} variant="contained">
            Add Class
          </Button>
        </DialogActions>
      </Dialog>

      {/* Class Detail Dialog */}
      <Dialog
        open={showClassDetailDialog}
        onClose={() => setShowClassDetailDialog(false)}
        maxWidth="md"
        fullWidth
      >
        <DialogTitle>
          <Box display="flex" alignItems="center">
            <School sx={{ mr: 1 }} />
            {selectedClass?.name}
          </Box>
        </DialogTitle>
        <DialogContent>
          {selectedClass && (
            <Box>
              <Grid container spacing={2} sx={{ mb: 3 }}>
                <Grid item xs={6}>
                  <Typography variant="subtitle2" color="textSecondary">
                    Subject
                  </Typography>
                  <Typography variant="body1">{selectedClass.subject}</Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="subtitle2" color="textSecondary">
                    Grade
                  </Typography>
                  <Typography variant="body1">{selectedClass.grade}</Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="subtitle2" color="textSecondary">
                    Teacher
                  </Typography>
                  <Typography variant="body1">{selectedClass.teacher}</Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="subtitle2" color="textSecondary">
                    Student Count
                  </Typography>
                  <Typography variant="body1">{selectedClass.studentCount}</Typography>
                </Grid>
              </Grid>
              
              <Typography variant="subtitle2" color="textSecondary" gutterBottom>
                Description
              </Typography>
              <Typography variant="body1" paragraph>
                {selectedClass.description}
              </Typography>

              <Typography variant="h6" gutterBottom>
                Students in this class
              </Typography>
              <List>
                {selectedClass.students.map((student) => (
                  <ListItem key={student.id}>
                    <ListItemAvatar>
                      <Avatar sx={{ bgcolor: 'success.main' }}>
                        {student.name.charAt(0)}
                      </Avatar>
                    </ListItemAvatar>
                    <ListItemText
                      primary={student.name}
                      secondary={student.email}
                    />
                  </ListItem>
                ))}
              </List>
            </Box>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setShowClassDetailDialog(false)}>Close</Button>
          <Button variant="contained" startIcon={<Edit />}>
            Edit Class
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default ClassManagement;



