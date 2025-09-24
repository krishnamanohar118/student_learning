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
  Divider,
  Alert,
  AlertTitle
} from '@mui/material';
import {
  Notifications,
  Assignment,
  Person,
  Warning,
  CheckCircle,
  Info,
  Delete,
  MarkEmailRead,
  Schedule,
  PriorityHigh
} from '@mui/icons-material';
import { motion } from 'framer-motion';

const NotificationsPage = () => {
  const [activeTab, setActiveTab] = useState(0);
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      type: 'assignment',
      title: 'New Assignment Submission',
      message: 'John Smith submitted Mathematics Assignment #3',
      time: '2 minutes ago',
      priority: 'high',
      read: false,
      student: 'John Smith',
      assignment: 'Mathematics Assignment #3'
    },
    {
      id: 2,
      type: 'deadline',
      title: 'Assignment Deadline Approaching',
      message: 'Science Lab Report deadline is in 2 hours',
      time: '15 minutes ago',
      priority: 'high',
      read: false,
      deadline: 'Science Lab Report',
      timeLeft: '2 hours'
    },
    {
      id: 3,
      type: 'student',
      title: 'Student Performance Alert',
      message: 'Sarah Johnson needs attention in Mathematics',
      time: '1 hour ago',
      priority: 'medium',
      read: true,
      student: 'Sarah Johnson',
      subject: 'Mathematics'
    },
    {
      id: 4,
      type: 'system',
      title: 'System Maintenance',
      message: 'Scheduled maintenance will occur tonight at 11 PM',
      time: '3 hours ago',
      priority: 'low',
      read: true,
      maintenanceTime: '11 PM'
    },
    {
      id: 5,
      type: 'assignment',
      title: 'Assignment Graded',
      message: 'Michael Brown received feedback on English Essay',
      time: '4 hours ago',
      priority: 'medium',
      read: true,
      student: 'Michael Brown',
      assignment: 'English Essay'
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
      case 'deadline':
        return <Schedule color="warning" />;
      case 'student':
        return <Person color="info" />;
      case 'system':
        return <Info color="secondary" />;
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

  const getPriorityIcon = (priority) => {
    if (priority === 'high') {
      return <PriorityHigh fontSize="small" />;
    }
    return null;
  };

  const unreadCount = notifications.filter(notif => !notif.read).length;
  const highPriorityCount = notifications.filter(notif => !notif.read && notif.priority === 'high').length;

  const filteredNotifications = notifications.filter(notif => {
    switch (activeTab) {
      case 0: return true; // All
      case 1: return !notif.read; // Unread
      case 2: return notif.priority === 'high'; // High Priority
      case 3: return notif.type === 'assignment'; // Assignments
      case 4: return notif.type === 'student'; // Students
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
            <Avatar sx={{ bgcolor: 'primary.light' }}>
              {getNotificationIcon(notification.type)}
            </Avatar>
          </ListItemAvatar>
          <ListItemText
            primary={
              <Box display="flex" alignItems="center" gap={1}>
                <Typography variant="subtitle1" fontWeight={!notification.read ? 'bold' : 'normal'}>
                  {notification.title}
                </Typography>
                {notification.priority === 'high' && (
                  <Chip
                    icon={getPriorityIcon(notification.priority)}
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
                <Typography variant="caption" color="textSecondary">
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
            Notifications
          </Typography>
          <Typography variant="subtitle1" color="textSecondary">
            Stay updated with important alerts and activities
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
                    High Priority
                  </Typography>
                  <Typography variant="h4" component="h2" color="error">
                    {highPriorityCount}
                  </Typography>
                </Box>
                <Avatar sx={{ bgcolor: 'error.main' }}>
                  <Warning />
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
                    Assignment Alerts
                  </Typography>
                  <Typography variant="h4" component="h2">
                    {notifications.filter(n => n.type === 'assignment').length}
                  </Typography>
                </Box>
                <Avatar sx={{ bgcolor: 'info.main' }}>
                  <Assignment />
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
              label="Students" 
              icon={<Person />} 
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



