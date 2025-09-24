import React, { useState } from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Grid,
  Button,
  Chip,
  Avatar,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  ListItemSecondaryAction,
  IconButton,
  Badge,
  Tabs,
  Tab,
  Alert,
  AlertTitle,
  Divider
} from '@mui/material';
import {
  Notifications,
  Assignment,
  Grade,
  Warning,
  CheckCircle,
  Info,
  Delete,
  MarkEmailRead,
  Schedule,
  School,
  TrendingUp,
  Announcement
} from '@mui/icons-material';
import { motion } from 'framer-motion';

const NotificationsPage = () => {
  const [activeTab, setActiveTab] = useState(0);
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      type: 'assignment',
      title: 'New Assignment Posted',
      message: 'Mathematics Assignment #4 has been posted. Due date: March 15, 2024',
      time: '30 minutes ago',
      priority: 'high',
      read: false,
      subject: 'Mathematics',
      dueDate: 'March 15, 2024',
      points: 100
    },
    {
      id: 2,
      type: 'grade',
      title: 'Grade Posted',
      message: 'Your Science Lab Report has been graded. Score: 92/100',
      time: '2 hours ago',
      priority: 'medium',
      read: false,
      subject: 'Science',
      score: 92,
      maxScore: 100
    },
    {
      id: 3,
      type: 'deadline',
      title: 'Assignment Deadline Reminder',
      message: 'English Essay is due tomorrow at 11:59 PM',
      time: '4 hours ago',
      priority: 'high',
      read: false,
      subject: 'English',
      dueDate: 'Tomorrow 11:59 PM'
    },
    {
      id: 4,
      type: 'announcement',
      title: 'Class Announcement',
      message: 'Mathematics class will be held in Room 205 tomorrow',
      time: '6 hours ago',
      priority: 'low',
      read: true,
      subject: 'Mathematics',
      teacher: 'Dr. Alice Wilson'
    },
    {
      id: 5,
      type: 'achievement',
      title: 'Achievement Unlocked',
      message: 'Congratulations! You\'ve completed 10 assignments this month',
      time: '1 day ago',
      priority: 'medium',
      read: true,
      achievement: '10 Assignments Completed'
    },
    {
      id: 6,
      type: 'grade',
      title: 'Grade Posted',
      message: 'Your History Quiz has been graded. Score: 88/100',
      time: '2 days ago',
      priority: 'medium',
      read: true,
      subject: 'History',
      score: 88,
      maxScore: 100
    }
  ]);

  const handleTabChange = (event, newValue) => {
    setActiveTab(newValue);
  };

  const markAsRead = (id) => {
    setNotifications(notifications.map(notif => 
      notif.id === id ? { ...notif, read: true } : notif
    ));
  };

  const deleteNotification = (id) => {
    setNotifications(notifications.filter(notif => notif.id !== id));
  };

  const markAllAsRead = () => {
    setNotifications(notifications.map(notif => ({ ...notif, read: true })));
  };

  const getNotificationIcon = (type) => {
    switch (type) {
      case 'assignment':
        return <Assignment color="primary" />;
      case 'grade':
        return <Grade color="success" />;
      case 'deadline':
        return <Schedule color="warning" />;
      case 'announcement':
        return <Announcement color="info" />;
      case 'achievement':
        return <TrendingUp color="secondary" />;
      default:
        return <Notifications />;
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high':
        return 'error';
      case 'medium':
        return 'warning';
      case 'low':
        return 'info';
      default:
        return 'default';
    }
  };

  const getTypeColor = (type) => {
    switch (type) {
      case 'assignment':
        return 'primary';
      case 'grade':
        return 'success';
      case 'deadline':
        return 'warning';
      case 'announcement':
        return 'info';
      case 'achievement':
        return 'secondary';
      default:
        return 'default';
    }
  };

  const unreadCount = notifications.filter(notif => !notif.read).length;
  const highPriorityCount = notifications.filter(notif => !notif.read && notif.priority === 'high').length;
  const assignmentCount = notifications.filter(notif => notif.type === 'assignment').length;
  const gradeCount = notifications.filter(notif => notif.type === 'grade').length;

  const filteredNotifications = notifications.filter(notif => {
    switch (activeTab) {
      case 0: return true; // All
      case 1: return !notif.read; // Unread
      case 2: return notif.priority === 'high'; // High Priority
      case 3: return notif.type === 'assignment'; // Assignments
      case 4: return notif.type === 'grade'; // Grades
      case 5: return notif.type === 'announcement'; // Announcements
      default: return true;
    }
  });

  const NotificationItem = ({ notification, index }) => (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.1 }}
    >
      <Card 
        sx={{ 
          mb: 2,
          borderLeft: notification.priority === 'high' ? '4px solid' : 'none',
          borderLeftColor: notification.priority === 'high' ? 'error.main' : 'transparent',
          backgroundColor: !notification.read ? 'action.hover' : 'background.paper'
        }}
      >
        <ListItem>
          <ListItemAvatar>
            <Avatar sx={{ bgcolor: `${getTypeColor(notification.type)}.light` }}>
              {getNotificationIcon(notification.type)}
            </Avatar>
          </ListItemAvatar>
          <ListItemText
            primary={
              <Box display="flex" alignItems="center" gap={1} mb={1}>
                <Typography variant="subtitle1" fontWeight={!notification.read ? 'bold' : 'normal'}>
                  {notification.title}
                </Typography>
                <Chip
                  label={notification.type.charAt(0).toUpperCase() + notification.type.slice(1)}
                  size="small"
                  color={getTypeColor(notification.type)}
                  variant="outlined"
                />
                {notification.priority === 'high' && (
                  <Chip
                    label="High Priority"
                    size="small"
                    color={getPriorityColor(notification.priority)}
                    variant="outlined"
                  />
                )}
                {!notification.read && (
                  <Badge color="primary" variant="dot" />
                )}
              </Box>
            }
            secondary={
              <Box>
                <Typography variant="body2" color="textSecondary" paragraph>
                  {notification.message}
                </Typography>
                {notification.subject && (
                  <Chip
                    label={notification.subject}
                    size="small"
                    color="primary"
                    variant="outlined"
                    sx={{ mr: 1, mb: 1 }}
                  />
                )}
                {notification.dueDate && (
                  <Chip
                    label={`Due: ${notification.dueDate}`}
                    size="small"
                    color="warning"
                    variant="outlined"
                    sx={{ mr: 1, mb: 1 }}
                  />
                )}
                {notification.score && (
                  <Chip
                    label={`Score: ${notification.score}/${notification.maxScore}`}
                    size="small"
                    color="success"
                    variant="outlined"
                    sx={{ mr: 1, mb: 1 }}
                  />
                )}
                <Typography variant="caption" color="textSecondary" display="block">
                  {notification.time}
                </Typography>
              </Box>
            }
          />
          <ListItemSecondaryAction>
            <Box display="flex" flexDirection="column" gap={1}>
              {!notification.read && (
                <IconButton
                  size="small"
                  onClick={() => markAsRead(notification.id)}
                  color="primary"
                >
                  <MarkEmailRead />
                </IconButton>
              )}
              <IconButton
                size="small"
                onClick={() => deleteNotification(notification.id)}
                color="error"
              >
                <Delete />
              </IconButton>
            </Box>
          </ListItemSecondaryAction>
        </ListItem>
      </Card>
    </motion.div>
  );

  return (
    <Box sx={{ p: 3 }}>
      {/* Header */}
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Box>
          <Typography variant="h4" component="h1" gutterBottom>
            My Notifications
          </Typography>
          <Typography variant="subtitle1" color="textSecondary">
            Stay updated with your academic activities and important announcements
          </Typography>
        </Box>
        <Button
          variant="contained"
          startIcon={<CheckCircle />}
          onClick={markAllAsRead}
          disabled={unreadCount === 0}
        >
          Mark All as Read
        </Button>
      </Box>

      {/* Stats */}
      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box display="flex" alignItems="center" justifyContent="space-between">
                <Box>
                  <Typography color="textSecondary" gutterBottom variant="h6">
                    Total Notifications
                  </Typography>
                  <Typography variant="h4" component="h2">
                    {notifications.length}
                  </Typography>
                </Box>
                <Avatar sx={{ bgcolor: 'primary.main' }}>
                  <Notifications />
                </Avatar>
              </Box>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box display="flex" alignItems="center" justifyContent="space-between">
                <Box>
                  <Typography color="textSecondary" gutterBottom variant="h6">
                    Unread
                  </Typography>
                  <Typography variant="h4" component="h2" color="primary">
                    {unreadCount}
                  </Typography>
                </Box>
                <Avatar sx={{ bgcolor: 'warning.main' }}>
                  <Badge badgeContent={unreadCount} color="error">
                    <MarkEmailRead />
                  </Badge>
                </Avatar>
              </Box>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box display="flex" alignItems="center" justifyContent="space-between">
                <Box>
                  <Typography color="textSecondary" gutterBottom variant="h6">
                    New Assignments
                  </Typography>
                  <Typography variant="h4" component="h2" color="info">
                    {assignmentCount}
                  </Typography>
                </Box>
                <Avatar sx={{ bgcolor: 'info.main' }}>
                  <Assignment />
                </Avatar>
              </Box>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box display="flex" alignItems="center" justifyContent="space-between">
                <Box>
                  <Typography color="textSecondary" gutterBottom variant="h6">
                    Grades Posted
                  </Typography>
                  <Typography variant="h4" component="h2" color="success">
                    {gradeCount}
                  </Typography>
                </Box>
                <Avatar sx={{ bgcolor: 'success.main' }}>
                  <Grade />
                </Avatar>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Priority Alert */}
      {highPriorityCount > 0 && (
        <Alert severity="warning" sx={{ mb: 3 }}>
          <AlertTitle>High Priority Notifications</AlertTitle>
          You have {highPriorityCount} high priority notification{highPriorityCount > 1 ? 's' : ''} that require immediate attention.
        </Alert>
      )}

      {/* Tabs */}
      <Card>
        <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
          <Tabs value={activeTab} onChange={handleTabChange}>
            <Tab 
              label="All" 
              icon={<Notifications />} 
              iconPosition="start"
            />
            <Tab 
              label={`Unread (${unreadCount})`} 
              icon={<MarkEmailRead />} 
              iconPosition="start"
            />
            <Tab 
              label={`High Priority (${highPriorityCount})`} 
              icon={<Warning />} 
              iconPosition="start"
            />
            <Tab 
              label="Assignments" 
              icon={<Assignment />} 
              iconPosition="start"
            />
            <Tab 
              label="Grades" 
              icon={<Grade />} 
              iconPosition="start"
            />
            <Tab 
              label="Announcements" 
              icon={<Announcement />} 
              iconPosition="start"
            />
          </Tabs>
        </Box>

        <Box sx={{ p: 3 }}>
          {filteredNotifications.length === 0 ? (
            <Box textAlign="center" py={4}>
              <Notifications sx={{ fontSize: 64, color: 'text.secondary', mb: 2 }} />
              <Typography variant="h6" color="textSecondary">
                No notifications found
              </Typography>
              <Typography variant="body2" color="textSecondary">
                {activeTab === 1 ? 'All notifications have been read' : 'No notifications match the current filter'}
              </Typography>
            </Box>
          ) : (
            <List>
              {filteredNotifications.map((notification, index) => (
                <NotificationItem
                  key={notification.id}
                  notification={notification}
                  index={index}
                />
              ))}
            </List>
          )}
        </Box>
      </Card>
    </Box>
  );
};

export default NotificationsPage;
