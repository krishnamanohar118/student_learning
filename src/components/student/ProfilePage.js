import React, { useState } from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Grid,
  Button,
  TextField,
  Avatar,
  Chip,
  Switch,
  FormControlLabel,
  Tabs,
  Tab,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  LinearProgress
} from '@mui/material';
import {
  Person,
  Email,
  Phone,
  LocationOn,
  School,
  Edit,
  Save,
  Security,
  Notifications,
  Language,
  Palette,
  Grade,
  TrendingUp,
  Assignment
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';

const ProfilePage = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState(0);
  const [isEditing, setIsEditing] = useState(false);
  const [showChangePasswordDialog, setShowChangePasswordDialog] = useState(false);
  const [profileData, setProfileData] = useState({
    name: user?.name || 'John Smith',
    email: user?.email || 'john.smith@student.edu',
    phone: '+1 (555) 987-6543',
    address: '456 Student Avenue, Learning City, LC 12345',
    grade: user?.grade || 'Grade 10',
    subjects: user?.subjects || ['Mathematics', 'Science', 'English', 'History'],
    studentId: 'STU2024001',
    parentName: 'Robert Smith',
    parentPhone: '+1 (555) 987-6544',
    emergencyContact: 'Mary Smith - +1 (555) 987-6545',
    bio: 'Passionate student interested in mathematics and science. Always eager to learn and explore new concepts.',
    goals: ['Improve in Mathematics', 'Participate in Science Fair', 'Maintain A+ average']
  });

  const [settings, setSettings] = useState({
    emailNotifications: true,
    smsNotifications: false,
    assignmentReminders: true,
    gradeAlerts: true,
    darkMode: false,
    language: 'English',
    timezone: 'UTC-5'
  });

  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });

  const [academicStats] = useState({
    currentGPA: 3.8,
    totalAssignments: 45,
    completedAssignments: 42,
    averageScore: 87.5,
    attendanceRate: 96.2
  });

  const handleTabChange = (event, newValue) => {
    setActiveTab(newValue);
  };

  const handleInputChange = (field, value) => {
    setProfileData({
      ...profileData,
      [field]: value
    });
  };

  const handleSaveProfile = () => {
    // Here you would typically save to backend
    console.log('Saving profile:', profileData);
    setIsEditing(false);
  };

  const handleChangePassword = () => {
    // Here you would typically change password via backend
    console.log('Changing password');
    setShowChangePasswordDialog(false);
    setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' });
  };

  const handleSettingsChange = (setting, value) => {
    setSettings({
      ...settings,
      [setting]: value
    });
  };

  const StatCard = ({ title, value, icon, color, subtitle }) => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Card>
        <CardContent>
          <Box display="flex" alignItems="center" justifyContent="space-between">
            <Box>
              <Typography color="textSecondary" gutterBottom variant="h6">
                {title}
              </Typography>
              <Typography variant="h4" component="h2">
                {value}
              </Typography>
              {subtitle && (
                <Typography variant="body2" color="textSecondary">
                  {subtitle}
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

  const ProgressCard = ({ title, value, max, color }) => (
    <Card>
      <CardContent>
        <Box display="flex" justifyContent="space-between" alignItems="center" mb={1}>
          <Typography variant="subtitle1">{title}</Typography>
          <Typography variant="h6" color={color}>
            {value}%
          </Typography>
        </Box>
        <LinearProgress 
          variant="determinate" 
          value={value} 
          sx={{ 
            height: 8, 
            borderRadius: 4,
            backgroundColor: 'grey.200',
            '& .MuiLinearProgress-bar': {
              backgroundColor: color
            }
          }} 
        />
      </CardContent>
    </Card>
  );

  return (
    <Box sx={{ p: 3 }}>
      {/* Header */}
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Box>
          <Typography variant="h4" component="h1" gutterBottom>
            My Profile
          </Typography>
          <Typography variant="subtitle1" color="textSecondary">
            Manage your profile and academic information
          </Typography>
        </Box>
        <Button
          variant={isEditing ? "contained" : "outlined"}
          startIcon={isEditing ? <Save /> : <Edit />}
          onClick={isEditing ? handleSaveProfile : () => setIsEditing(true)}
          sx={{ borderRadius: 2 }}
        >
          {isEditing ? 'Save Changes' : 'Edit Profile'}
        </Button>
      </Box>

      {/* Academic Stats */}
      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Current GPA"
            value={academicStats.currentGPA}
            icon={<Grade />}
            color="success.main"
            subtitle="Out of 4.0"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Assignments"
            value={`${academicStats.completedAssignments}/${academicStats.totalAssignments}`}
            icon={<Assignment />}
            color="primary.main"
            subtitle="Completed"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Average Score"
            value={`${academicStats.averageScore}%`}
            icon={<TrendingUp />}
            color="info.main"
            subtitle="This semester"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Attendance"
            value={`${academicStats.attendanceRate}%`}
            icon={<School />}
            color="warning.main"
            subtitle="This year"
          />
        </Grid>
      </Grid>

      {/* Progress Cards */}
      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12} md={4}>
          <ProgressCard
            title="Mathematics Progress"
            value={85}
            color="primary.main"
          />
        </Grid>
        <Grid item xs={12} md={4}>
          <ProgressCard
            title="Science Progress"
            value={92}
            color="success.main"
          />
        </Grid>
        <Grid item xs={12} md={4}>
          <ProgressCard
            title="English Progress"
            value={78}
            color="info.main"
          />
        </Grid>
      </Grid>

      {/* Profile Content */}
      <Card>
        <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
          <Tabs value={activeTab} onChange={handleTabChange}>
            <Tab label="Profile" icon={<Person />} iconPosition="start" />
            <Tab label="Academic" icon={<School />} iconPosition="start" />
            <Tab label="Settings" icon={<Palette />} iconPosition="start" />
            <Tab label="Security" icon={<Security />} iconPosition="start" />
          </Tabs>
        </Box>

        <Box sx={{ p: 3 }}>
          {activeTab === 0 && (
            <Grid container spacing={3}>
              {/* Profile Picture and Basic Info */}
              <Grid item xs={12} md={4}>
                <Card>
                  <CardContent sx={{ textAlign: 'center' }}>
                    <Avatar
                      sx={{ 
                        width: 120, 
                        height: 120, 
                        mx: 'auto', 
                        mb: 2,
                        bgcolor: 'primary.main',
                        fontSize: '3rem'
                      }}
                    >
                      {profileData.name.charAt(0)}
                    </Avatar>
                    <Typography variant="h5" gutterBottom>
                      {profileData.name}
                    </Typography>
                    <Typography color="textSecondary" gutterBottom>
                      {profileData.grade} Student
                    </Typography>
                    <Typography variant="body2" color="textSecondary" paragraph>
                      Student ID: {profileData.studentId}
                    </Typography>
                    <Box display="flex" flexWrap="wrap" gap={0.5} justifyContent="center">
                      {profileData.subjects.map((subject) => (
                        <Chip
                          key={subject}
                          label={subject}
                          size="small"
                          color="primary"
                          variant="outlined"
                        />
                      ))}
                    </Box>
                  </CardContent>
                </Card>
              </Grid>

              {/* Profile Details */}
              <Grid item xs={12} md={8}>
                <Card>
                  <CardContent>
                    <Typography variant="h6" gutterBottom>
                      Personal Information
                    </Typography>
                    <Grid container spacing={2}>
                      <Grid item xs={12} sm={6}>
                        <TextField
                          fullWidth
                          label="Full Name"
                          value={profileData.name}
                          onChange={(e) => handleInputChange('name', e.target.value)}
                          disabled={!isEditing}
                          InputProps={{
                            startAdornment: <Person sx={{ mr: 1, color: 'text.secondary' }} />
                          }}
                        />
                      </Grid>
                      <Grid item xs={12} sm={6}>
                        <TextField
                          fullWidth
                          label="Email"
                          value={profileData.email}
                          onChange={(e) => handleInputChange('email', e.target.value)}
                          disabled={!isEditing}
                          InputProps={{
                            startAdornment: <Email sx={{ mr: 1, color: 'text.secondary' }} />
                          }}
                        />
                      </Grid>
                      <Grid item xs={12} sm={6}>
                        <TextField
                          fullWidth
                          label="Phone"
                          value={profileData.phone}
                          onChange={(e) => handleInputChange('phone', e.target.value)}
                          disabled={!isEditing}
                          InputProps={{
                            startAdornment: <Phone sx={{ mr: 1, color: 'text.secondary' }} />
                          }}
                        />
                      </Grid>
                      <Grid item xs={12} sm={6}>
                        <TextField
                          fullWidth
                          label="Grade"
                          value={profileData.grade}
                          onChange={(e) => handleInputChange('grade', e.target.value)}
                          disabled={!isEditing}
                          InputProps={{
                            startAdornment: <School sx={{ mr: 1, color: 'text.secondary' }} />
                          }}
                        />
                      </Grid>
                      <Grid item xs={12}>
                        <TextField
                          fullWidth
                          label="Address"
                          value={profileData.address}
                          onChange={(e) => handleInputChange('address', e.target.value)}
                          disabled={!isEditing}
                          InputProps={{
                            startAdornment: <LocationOn sx={{ mr: 1, color: 'text.secondary' }} />
                          }}
                        />
                      </Grid>
                      <Grid item xs={12}>
                        <TextField
                          fullWidth
                          label="Bio"
                          multiline
                          rows={4}
                          value={profileData.bio}
                          onChange={(e) => handleInputChange('bio', e.target.value)}
                          disabled={!isEditing}
                        />
                      </Grid>
                    </Grid>
                  </CardContent>
                </Card>

                {/* Contact Information */}
                <Card sx={{ mt: 2 }}>
                  <CardContent>
                    <Typography variant="h6" gutterBottom>
                      Contact Information
                    </Typography>
                    <Grid container spacing={2}>
                      <Grid item xs={12} sm={6}>
                        <TextField
                          fullWidth
                          label="Parent/Guardian Name"
                          value={profileData.parentName}
                          onChange={(e) => handleInputChange('parentName', e.target.value)}
                          disabled={!isEditing}
                        />
                      </Grid>
                      <Grid item xs={12} sm={6}>
                        <TextField
                          fullWidth
                          label="Parent/Guardian Phone"
                          value={profileData.parentPhone}
                          onChange={(e) => handleInputChange('parentPhone', e.target.value)}
                          disabled={!isEditing}
                        />
                      </Grid>
                      <Grid item xs={12}>
                        <TextField
                          fullWidth
                          label="Emergency Contact"
                          value={profileData.emergencyContact}
                          onChange={(e) => handleInputChange('emergencyContact', e.target.value)}
                          disabled={!isEditing}
                        />
                      </Grid>
                    </Grid>
                  </CardContent>
                </Card>
              </Grid>
            </Grid>
          )}

          {activeTab === 1 && (
            <Box>
              <Typography variant="h6" gutterBottom>
                Academic Goals
              </Typography>
              <Card sx={{ mb: 3 }}>
                <CardContent>
                  <List>
                    {profileData.goals.map((goal, index) => (
                      <ListItem key={index}>
                        <ListItemIcon>
                          <School color="primary" />
                        </ListItemIcon>
                        <ListItemText primary={goal} />
                      </ListItem>
                    ))}
                  </List>
                </CardContent>
              </Card>

              <Typography variant="h6" gutterBottom>
                Subject Performance
              </Typography>
              <Grid container spacing={2}>
                {profileData.subjects.map((subject, index) => (
                  <Grid item xs={12} sm={6} md={4} key={subject}>
                    <ProgressCard
                      title={subject}
                      value={Math.floor(Math.random() * 30) + 70}
                      color="primary.main"
                    />
                  </Grid>
                ))}
              </Grid>
            </Box>
          )}

          {activeTab === 2 && (
            <Box>
              <Typography variant="h6" gutterBottom>
                Notification Settings
              </Typography>
              <Card sx={{ mb: 3 }}>
                <CardContent>
                  <List>
                    <ListItem>
                      <ListItemIcon>
                        <Email />
                      </ListItemIcon>
                      <ListItemText
                        primary="Email Notifications"
                        secondary="Receive notifications via email"
                      />
                      <Switch
                        checked={settings.emailNotifications}
                        onChange={(e) => handleSettingsChange('emailNotifications', e.target.checked)}
                      />
                    </ListItem>
                    <ListItem>
                      <ListItemIcon>
                        <Phone />
                      </ListItemIcon>
                      <ListItemText
                        primary="SMS Notifications"
                        secondary="Receive notifications via SMS"
                      />
                      <Switch
                        checked={settings.smsNotifications}
                        onChange={(e) => handleSettingsChange('smsNotifications', e.target.checked)}
                      />
                    </ListItem>
                    <ListItem>
                      <ListItemIcon>
                        <Assignment />
                      </ListItemIcon>
                      <ListItemText
                        primary="Assignment Reminders"
                        secondary="Get reminded about upcoming assignments"
                      />
                      <Switch
                        checked={settings.assignmentReminders}
                        onChange={(e) => handleSettingsChange('assignmentReminders', e.target.checked)}
                      />
                    </ListItem>
                    <ListItem>
                      <ListItemIcon>
                        <Grade />
                      </ListItemIcon>
                      <ListItemText
                        primary="Grade Alerts"
                        secondary="Get notified when grades are posted"
                      />
                      <Switch
                        checked={settings.gradeAlerts}
                        onChange={(e) => handleSettingsChange('gradeAlerts', e.target.checked)}
                      />
                    </ListItem>
                  </List>
                </CardContent>
              </Card>

              <Typography variant="h6" gutterBottom>
                Appearance Settings
              </Typography>
              <Card>
                <CardContent>
                  <List>
                    <ListItem>
                      <ListItemIcon>
                        <Palette />
                      </ListItemIcon>
                      <ListItemText
                        primary="Dark Mode"
                        secondary="Switch to dark theme"
                      />
                      <Switch
                        checked={settings.darkMode}
                        onChange={(e) => handleSettingsChange('darkMode', e.target.checked)}
                      />
                    </ListItem>
                    <ListItem>
                      <ListItemIcon>
                        <Language />
                      </ListItemIcon>
                      <ListItemText
                        primary="Language"
                        secondary={settings.language}
                      />
                      <Button variant="outlined" size="small">
                        Change
                      </Button>
                    </ListItem>
                  </List>
                </CardContent>
              </Card>
            </Box>
          )}

          {activeTab === 3 && (
            <Box>
              <Typography variant="h6" gutterBottom>
                Security Settings
              </Typography>
              <Card>
                <CardContent>
                  <List>
                    <ListItem>
                      <ListItemIcon>
                        <Security />
                      </ListItemIcon>
                      <ListItemText
                        primary="Change Password"
                        secondary="Update your account password"
                      />
                      <Button
                        variant="outlined"
                        onClick={() => setShowChangePasswordDialog(true)}
                      >
                        Change
                      </Button>
                    </ListItem>
                    <ListItem>
                      <ListItemIcon>
                        <Security />
                      </ListItemIcon>
                      <ListItemText
                        primary="Two-Factor Authentication"
                        secondary="Add an extra layer of security"
                      />
                      <Button variant="outlined" size="small">
                        Enable
                      </Button>
                    </ListItem>
                  </List>
                </CardContent>
              </Card>
            </Box>
          )}
        </Box>
      </Card>

      {/* Change Password Dialog */}
      <Dialog
        open={showChangePasswordDialog}
        onClose={() => setShowChangePasswordDialog(false)}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>Change Password</DialogTitle>
        <DialogContent>
          <Box sx={{ pt: 1 }}>
            <TextField
              fullWidth
              label="Current Password"
              type="password"
              value={passwordData.currentPassword}
              onChange={(e) => setPasswordData({ ...passwordData, currentPassword: e.target.value })}
              margin="normal"
            />
            <TextField
              fullWidth
              label="New Password"
              type="password"
              value={passwordData.newPassword}
              onChange={(e) => setPasswordData({ ...passwordData, newPassword: e.target.value })}
              margin="normal"
            />
            <TextField
              fullWidth
              label="Confirm New Password"
              type="password"
              value={passwordData.confirmPassword}
              onChange={(e) => setPasswordData({ ...passwordData, confirmPassword: e.target.value })}
              margin="normal"
            />
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setShowChangePasswordDialog(false)}>Cancel</Button>
          <Button onClick={handleChangePassword} variant="contained">
            Change Password
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default ProfilePage;
