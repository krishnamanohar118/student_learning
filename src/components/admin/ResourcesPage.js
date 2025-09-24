import React, { useState } from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Grid,
  Button,
  TextField,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Chip,
  IconButton,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  ListItemSecondaryAction,
  Avatar,
  Tabs,
  Tab,
  Alert,
  AlertTitle,
  LinearProgress
} from '@mui/material';
import {
  Upload,
  Description,
  VideoLibrary,
  Image,
  AudioFile,
  Folder,
  Download,
  Delete,
  Edit,
  Visibility,
  Add,
  CloudUpload,
  FileCopy,
  School
} from '@mui/icons-material';
import { motion } from 'framer-motion';

const ResourcesPage = () => {
  const [activeTab, setActiveTab] = useState(0);
  const [showUploadDialog, setShowUploadDialog] = useState(false);
  const [showFolderDialog, setShowFolderDialog] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isUploading, setIsUploading] = useState(false);
  const [newResource, setNewResource] = useState({
    name: '',
    type: 'document',
    subject: '',
    grade: '',
    description: '',
    file: null
  });
  const [newFolder, setNewFolder] = useState({
    name: '',
    subject: '',
    grade: '',
    description: ''
  });

  const [resources, setResources] = useState([
    {
      id: 1,
      name: 'Mathematics Chapter 1 - Algebra',
      type: 'document',
      subject: 'Mathematics',
      grade: 'Grade 10',
      size: '2.4 MB',
      uploadDate: '2024-01-15',
      downloads: 45,
      description: 'Comprehensive guide to algebraic expressions and equations',
      fileType: 'pdf'
    },
    {
      id: 2,
      name: 'Science Lab Safety Video',
      type: 'video',
      subject: 'Science',
      grade: 'Grade 9',
      size: '15.2 MB',
      uploadDate: '2024-01-14',
      downloads: 23,
      description: 'Important safety procedures for laboratory work',
      fileType: 'mp4'
    },
    {
      id: 3,
      name: 'English Grammar Rules',
      type: 'document',
      subject: 'English',
      grade: 'Grade 11',
      size: '1.8 MB',
      uploadDate: '2024-01-13',
      downloads: 67,
      description: 'Complete guide to English grammar and punctuation',
      fileType: 'docx'
    },
    {
      id: 4,
      name: 'History Timeline Images',
      type: 'image',
      subject: 'History',
      grade: 'Grade 10',
      size: '8.5 MB',
      uploadDate: '2024-01-12',
      downloads: 34,
      description: 'Visual timeline of major historical events',
      fileType: 'zip'
    },
    {
      id: 5,
      name: 'Chemistry Audio Lecture',
      type: 'audio',
      subject: 'Science',
      grade: 'Grade 11',
      size: '12.3 MB',
      uploadDate: '2024-01-11',
      downloads: 19,
      description: 'Audio recording of organic chemistry lecture',
      fileType: 'mp3'
    }
  ]);

  const [folders, setFolders] = useState([
    {
      id: 1,
      name: 'Mathematics Resources',
      subject: 'Mathematics',
      grade: 'Grade 10',
      resourceCount: 8,
      createdDate: '2024-01-10'
    },
    {
      id: 2,
      name: 'Science Experiments',
      subject: 'Science',
      grade: 'Grade 9',
      resourceCount: 12,
      createdDate: '2024-01-08'
    },
    {
      id: 3,
      name: 'English Literature',
      subject: 'English',
      grade: 'Grade 11',
      resourceCount: 6,
      createdDate: '2024-01-05'
    }
  ]);

  const handleTabChange = (event, newValue) => {
    setActiveTab(newValue);
  };

  const handleFileUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      setNewResource({ ...newResource, file: file, name: file.name });
    }
  };

  const handleUpload = () => {
    if (!newResource.file) return;
    
    setIsUploading(true);
    setUploadProgress(0);
    
    // Simulate upload progress
    const interval = setInterval(() => {
      setUploadProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsUploading(false);
          // Add new resource to list
          const resource = {
            id: resources.length + 1,
            name: newResource.name,
            type: newResource.type,
            subject: newResource.subject,
            grade: newResource.grade,
            size: `${(Math.random() * 20 + 1).toFixed(1)} MB`,
            uploadDate: new Date().toISOString().split('T')[0],
            downloads: 0,
            description: newResource.description,
            fileType: newResource.file.name.split('.').pop()
          };
          setResources([resource, ...resources]);
          setShowUploadDialog(false);
          setNewResource({
            name: '',
            type: 'document',
            subject: '',
            grade: '',
            description: '',
            file: null
          });
          return 100;
        }
        return prev + 10;
      });
    }, 200);
  };

  const handleCreateFolder = () => {
    const folder = {
      id: folders.length + 1,
      name: newFolder.name,
      subject: newFolder.subject,
      grade: newFolder.grade,
      resourceCount: 0,
      createdDate: new Date().toISOString().split('T')[0]
    };
    setFolders([folder, ...folders]);
    setShowFolderDialog(false);
    setNewFolder({ name: '', subject: '', grade: '', description: '' });
  };

  const deleteResource = (id) => {
    setResources(resources.filter(resource => resource.id !== id));
  };

  const deleteFolder = (id) => {
    setFolders(folders.filter(folder => folder.id !== id));
  };

  const getFileIcon = (type) => {
    switch (type) {
      case 'document':
        return <Description color="primary" />;
      case 'video':
        return <VideoLibrary color="secondary" />;
      case 'image':
        return <Image color="success" />;
      case 'audio':
        return <AudioFile color="warning" />;
      default:
        return <Description />;
    }
  };

  const getFileTypeColor = (type) => {
    switch (type) {
      case 'document':
        return 'primary';
      case 'video':
        return 'secondary';
      case 'image':
        return 'success';
      case 'audio':
        return 'warning';
      default:
        return 'default';
    }
  };

  const StatCard = ({ title, value, icon, color }) => (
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
            </Box>
            <Avatar sx={{ bgcolor: color, width: 56, height: 56 }}>
              {icon}
            </Avatar>
          </Box>
        </CardContent>
      </Card>
    </motion.div>
  );

  const ResourceCard = ({ resource, index }) => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
    >
      <Card sx={{ height: '100%' }}>
        <CardContent>
          <Box display="flex" alignItems="flex-start" justifyContent="space-between" mb={2}>
            <Box display="flex" alignItems="center">
              <Avatar sx={{ bgcolor: `${getFileTypeColor(resource.type)}.light`, mr: 2 }}>
                {getFileIcon(resource.type)}
              </Avatar>
              <Box>
                <Typography variant="h6" component="h3" gutterBottom>
                  {resource.name}
                </Typography>
                <Box display="flex" gap={1} mb={1}>
                  <Chip label={resource.subject} size="small" color="primary" variant="outlined" />
                  <Chip label={resource.grade} size="small" color="secondary" variant="outlined" />
                </Box>
              </Box>
            </Box>
            <Box display="flex" gap={1}>
              <IconButton size="small" color="primary">
                <Visibility />
              </IconButton>
              <IconButton size="small" color="primary">
                <Download />
              </IconButton>
              <IconButton size="small" color="error" onClick={() => deleteResource(resource.id)}>
                <Delete />
              </IconButton>
            </Box>
          </Box>
          
          <Typography variant="body2" color="textSecondary" paragraph>
            {resource.description}
          </Typography>
          
          <Box display="flex" justifyContent="space-between" alignItems="center">
            <Typography variant="caption" color="textSecondary">
              {resource.size} • {resource.downloads} downloads
            </Typography>
            <Typography variant="caption" color="textSecondary">
              {resource.uploadDate}
            </Typography>
          </Box>
        </CardContent>
      </Card>
    </motion.div>
  );

  const FolderCard = ({ folder, index }) => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
    >
      <Card sx={{ height: '100%' }}>
        <CardContent>
          <Box display="flex" alignItems="center" justifyContent="space-between" mb={2}>
            <Box display="flex" alignItems="center">
              <Avatar sx={{ bgcolor: 'info.light', mr: 2 }}>
                <Folder />
              </Avatar>
              <Box>
                <Typography variant="h6" component="h3" gutterBottom>
                  {folder.name}
                </Typography>
                <Box display="flex" gap={1} mb={1}>
                  <Chip label={folder.subject} size="small" color="primary" variant="outlined" />
                  <Chip label={folder.grade} size="small" color="secondary" variant="outlined" />
                </Box>
              </Box>
            </Box>
            <Box display="flex" gap={1}>
              <IconButton size="small" color="primary">
                <Visibility />
              </IconButton>
              <IconButton size="small" color="error" onClick={() => deleteFolder(folder.id)}>
                <Delete />
              </IconButton>
            </Box>
          </Box>
          
          <Box display="flex" justifyContent="space-between" alignItems="center">
            <Typography variant="body2" color="textSecondary">
              {folder.resourceCount} resources
            </Typography>
            <Typography variant="caption" color="textSecondary">
              Created {folder.createdDate}
            </Typography>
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
            Resources Management
          </Typography>
          <Typography variant="subtitle1" color="textSecondary">
            Upload and organize study materials for students
          </Typography>
        </Box>
        <Box display="flex" gap={2}>
          <Button
            variant="outlined"
            startIcon={<Folder />}
            onClick={() => setShowFolderDialog(true)}
          >
            Create Folder
          </Button>
          <Button
            variant="contained"
            startIcon={<Upload />}
            onClick={() => setShowUploadDialog(true)}
          >
            Upload Resource
          </Button>
        </Box>
      </Box>

      {/* Stats */}
      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Total Resources"
            value={resources.length}
            icon={<Description />}
            color="primary.main"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Total Folders"
            value={folders.length}
            icon={<Folder />}
            color="info.main"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Total Downloads"
            value={resources.reduce((sum, r) => sum + r.downloads, 0)}
            icon={<Download />}
            color="success.main"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Storage Used"
            value="45.2 MB"
            icon={<CloudUpload />}
            color="warning.main"
          />
        </Grid>
      </Grid>

      {/* Tabs */}
      <Card>
        <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
          <Tabs value={activeTab} onChange={handleTabChange}>
            <Tab label="All Resources" icon={<Description />} iconPosition="start" />
            <Tab label="Documents" icon={<Description />} iconPosition="start" />
            <Tab label="Videos" icon={<VideoLibrary />} iconPosition="start" />
            <Tab label="Images" icon={<Image />} iconPosition="start" />
            <Tab label="Audio" icon={<AudioFile />} iconPosition="start" />
            <Tab label="Folders" icon={<Folder />} iconPosition="start" />
          </Tabs>
        </Box>

        <Box sx={{ p: 3 }}>
          {activeTab === 5 ? (
            // Folders Tab
            <Grid container spacing={3}>
              {folders.map((folder, index) => (
                <Grid item xs={12} sm={6} md={4} key={folder.id}>
                  <FolderCard folder={folder} index={index} />
                </Grid>
              ))}
            </Grid>
          ) : (
            // Resources Tabs
            <Grid container spacing={3}>
              {resources
                .filter(resource => {
                  if (activeTab === 0) return true; // All
                  const typeMap = { 1: 'document', 2: 'video', 3: 'image', 4: 'audio' };
                  return resource.type === typeMap[activeTab];
                })
                .map((resource, index) => (
                  <Grid item xs={12} sm={6} md={4} key={resource.id}>
                    <ResourceCard resource={resource} index={index} />
                  </Grid>
                ))}
            </Grid>
          )}
        </Box>
      </Card>

      {/* Upload Dialog */}
      <Dialog
        open={showUploadDialog}
        onClose={() => setShowUploadDialog(false)}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>Upload New Resource</DialogTitle>
        <DialogContent>
          <Box sx={{ pt: 1 }}>
            <input
              accept="*/*"
              style={{ display: 'none' }}
              id="file-upload"
              type="file"
              onChange={handleFileUpload}
            />
            <label htmlFor="file-upload">
              <Button
                variant="outlined"
                component="span"
                startIcon={<CloudUpload />}
                fullWidth
                sx={{ mb: 2, py: 2 }}
              >
                Choose File
              </Button>
            </label>
            
            {newResource.file && (
              <Alert severity="info" sx={{ mb: 2 }}>
                Selected: {newResource.file.name} ({(newResource.file.size / 1024 / 1024).toFixed(2)} MB)
              </Alert>
            )}

            {isUploading && (
              <Box sx={{ mb: 2 }}>
                <Typography variant="body2" gutterBottom>
                  Uploading... {uploadProgress}%
                </Typography>
                <LinearProgress variant="determinate" value={uploadProgress} />
              </Box>
            )}

            <TextField
              fullWidth
              label="Resource Name"
              value={newResource.name}
              onChange={(e) => setNewResource({ ...newResource, name: e.target.value })}
              margin="normal"
            />
            
            <FormControl fullWidth margin="normal">
              <InputLabel>Type</InputLabel>
              <Select
                value={newResource.type}
                onChange={(e) => setNewResource({ ...newResource, type: e.target.value })}
                label="Type"
              >
                <MenuItem value="document">Document</MenuItem>
                <MenuItem value="video">Video</MenuItem>
                <MenuItem value="image">Image</MenuItem>
                <MenuItem value="audio">Audio</MenuItem>
              </Select>
            </FormControl>

            <FormControl fullWidth margin="normal">
              <InputLabel>Subject</InputLabel>
              <Select
                value={newResource.subject}
                onChange={(e) => setNewResource({ ...newResource, subject: e.target.value })}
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
                value={newResource.grade}
                onChange={(e) => setNewResource({ ...newResource, grade: e.target.value })}
                label="Grade"
              >
                <MenuItem value="Grade 9">Grade 9</MenuItem>
                <MenuItem value="Grade 10">Grade 10</MenuItem>
                <MenuItem value="Grade 11">Grade 11</MenuItem>
                <MenuItem value="Grade 12">Grade 12</MenuItem>
              </Select>
            </FormControl>

            <TextField
              fullWidth
              label="Description"
              multiline
              rows={3}
              value={newResource.description}
              onChange={(e) => setNewResource({ ...newResource, description: e.target.value })}
              margin="normal"
            />
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setShowUploadDialog(false)}>Cancel</Button>
          <Button 
            onClick={handleUpload} 
            variant="contained"
            disabled={!newResource.file || isUploading}
          >
            {isUploading ? 'Uploading...' : 'Upload'}
          </Button>
        </DialogActions>
      </Dialog>

      {/* Create Folder Dialog */}
      <Dialog
        open={showFolderDialog}
        onClose={() => setShowFolderDialog(false)}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>Create New Folder</DialogTitle>
        <DialogContent>
          <Box sx={{ pt: 1 }}>
            <TextField
              fullWidth
              label="Folder Name"
              value={newFolder.name}
              onChange={(e) => setNewFolder({ ...newFolder, name: e.target.value })}
              margin="normal"
            />
            
            <FormControl fullWidth margin="normal">
              <InputLabel>Subject</InputLabel>
              <Select
                value={newFolder.subject}
                onChange={(e) => setNewFolder({ ...newFolder, subject: e.target.value })}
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
                value={newFolder.grade}
                onChange={(e) => setNewFolder({ ...newFolder, grade: e.target.value })}
                label="Grade"
              >
                <MenuItem value="Grade 9">Grade 9</MenuItem>
                <MenuItem value="Grade 10">Grade 10</MenuItem>
                <MenuItem value="Grade 11">Grade 11</MenuItem>
                <MenuItem value="Grade 12">Grade 12</MenuItem>
              </Select>
            </FormControl>

            <TextField
              fullWidth
              label="Description"
              multiline
              rows={3}
              value={newFolder.description}
              onChange={(e) => setNewFolder({ ...newFolder, description: e.target.value })}
              margin="normal"
            />
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setShowFolderDialog(false)}>Cancel</Button>
          <Button onClick={handleCreateFolder} variant="contained">
            Create Folder
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default ResourcesPage;
