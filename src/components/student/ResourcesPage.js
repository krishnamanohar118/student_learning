import React, { useState } from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Grid,
  Button,
  TextField,
  Chip,
  IconButton,
  Avatar,
  Tabs,
  Tab,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  ListItemSecondaryAction,
  InputAdornment,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Alert,
  AlertTitle,
  LinearProgress
} from '@mui/material';
import {
  Search,
  Download,
  Visibility,
  Description,
  VideoLibrary,
  Image,
  AudioFile,
  Folder,
  Star,
  StarBorder,
  Bookmark,
  BookmarkBorder,
  FilterList,
  Sort,
  School,
  TrendingUp,
  AccessTime
} from '@mui/icons-material';
import { motion } from 'framer-motion';

const ResourcesPage = () => {
  const [activeTab, setActiveTab] = useState(0);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('recent');
  const [showResourceDialog, setShowResourceDialog] = useState(false);
  const [selectedResource, setSelectedResource] = useState(null);
  const [favorites, setFavorites] = useState([1, 3, 5]);
  const [bookmarks, setBookmarks] = useState([2, 4]);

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
      fileType: 'pdf',
      teacher: 'Dr. Alice Wilson',
      rating: 4.8,
      isFavorite: true,
      isBookmarked: false,
      tags: ['algebra', 'equations', 'mathematics']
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
      fileType: 'mp4',
      teacher: 'Prof. Robert Chen',
      rating: 4.6,
      isFavorite: false,
      isBookmarked: true,
      tags: ['safety', 'laboratory', 'science']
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
      fileType: 'docx',
      teacher: 'Ms. Jennifer Taylor',
      rating: 4.9,
      isFavorite: true,
      isBookmarked: false,
      tags: ['grammar', 'punctuation', 'english']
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
      fileType: 'zip',
      teacher: 'Dr. Michael Brown',
      rating: 4.5,
      isFavorite: false,
      isBookmarked: true,
      tags: ['timeline', 'history', 'visual']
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
      fileType: 'mp3',
      teacher: 'Prof. Robert Chen',
      rating: 4.7,
      isFavorite: true,
      isBookmarked: false,
      tags: ['chemistry', 'lecture', 'audio']
    },
    {
      id: 6,
      name: 'Mathematics Practice Problems',
      type: 'document',
      subject: 'Mathematics',
      grade: 'Grade 10',
      size: '3.1 MB',
      uploadDate: '2024-01-10',
      downloads: 52,
      description: 'Practice problems with solutions for algebra and geometry',
      fileType: 'pdf',
      teacher: 'Dr. Alice Wilson',
      rating: 4.8,
      isFavorite: false,
      isBookmarked: false,
      tags: ['practice', 'problems', 'mathematics']
    }
  ]);

  const [folders] = useState([
    {
      id: 1,
      name: 'Mathematics Resources',
      subject: 'Mathematics',
      grade: 'Grade 10',
      resourceCount: 8,
      createdDate: '2024-01-10',
      teacher: 'Dr. Alice Wilson'
    },
    {
      id: 2,
      name: 'Science Experiments',
      subject: 'Science',
      grade: 'Grade 9',
      resourceCount: 12,
      createdDate: '2024-01-08',
      teacher: 'Prof. Robert Chen'
    },
    {
      id: 3,
      name: 'English Literature',
      subject: 'English',
      grade: 'Grade 11',
      resourceCount: 6,
      createdDate: '2024-01-05',
      teacher: 'Ms. Jennifer Taylor'
    }
  ]);

  const handleTabChange = (event, newValue) => {
    setActiveTab(newValue);
  };

  const handleSearch = (event) => {
    setSearchTerm(event.target.value);
  };

  const toggleFavorite = (id) => {
    setFavorites(prev => 
      prev.includes(id) 
        ? prev.filter(favId => favId !== id)
        : [...prev, id]
    );
  };

  const toggleBookmark = (id) => {
    setBookmarks(prev => 
      prev.includes(id) 
        ? prev.filter(bookmarkId => bookmarkId !== id)
        : [...prev, id]
    );
  };

  const handleViewResource = (resource) => {
    setSelectedResource(resource);
    setShowResourceDialog(true);
  };

  const handleDownload = (resource) => {
    // Simulate download
    console.log('Downloading:', resource.name);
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

  const filteredResources = resources.filter(resource => {
    const matchesSearch = resource.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         resource.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         resource.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    
    if (activeTab === 0) return matchesSearch; // All
    if (activeTab === 1) return matchesSearch && favorites.includes(resource.id); // Favorites
    if (activeTab === 2) return matchesSearch && bookmarks.includes(resource.id); // Bookmarks
    if (activeTab === 3) return matchesSearch && resource.type === 'document'; // Documents
    if (activeTab === 4) return matchesSearch && resource.type === 'video'; // Videos
    if (activeTab === 5) return matchesSearch && resource.type === 'image'; // Images
    if (activeTab === 6) return matchesSearch && resource.type === 'audio'; // Audio
    if (activeTab === 7) return matchesSearch; // Folders
    
    return matchesSearch;
  });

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
              <IconButton 
                size="small" 
                color={favorites.includes(resource.id) ? "warning" : "default"}
                onClick={() => toggleFavorite(resource.id)}
              >
                {favorites.includes(resource.id) ? <Star /> : <StarBorder />}
              </IconButton>
              <IconButton 
                size="small" 
                color={bookmarks.includes(resource.id) ? "primary" : "default"}
                onClick={() => toggleBookmark(resource.id)}
              >
                {bookmarks.includes(resource.id) ? <Bookmark /> : <BookmarkBorder />}
              </IconButton>
            </Box>
          </Box>
          
          <Typography variant="body2" color="textSecondary" paragraph>
            {resource.description}
          </Typography>
          
          <Box display="flex" flexWrap="wrap" gap={0.5} mb={2}>
            {resource.tags.map((tag) => (
              <Chip
                key={tag}
                label={tag}
                size="small"
                variant="outlined"
                color="default"
              />
            ))}
          </Box>
          
          <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
            <Typography variant="caption" color="textSecondary">
              {resource.size} • {resource.downloads} downloads
            </Typography>
            <Box display="flex" alignItems="center">
              <Star sx={{ fontSize: 16, color: 'warning.main', mr: 0.5 }} />
              <Typography variant="caption" color="textSecondary">
                {resource.rating}
              </Typography>
            </Box>
          </Box>
          
          <Box display="flex" justifyContent="space-between" alignItems="center">
            <Typography variant="caption" color="textSecondary">
              By {resource.teacher}
            </Typography>
            <Box display="flex" gap={1}>
              <Button
                size="small"
                startIcon={<Visibility />}
                onClick={() => handleViewResource(resource)}
              >
                View
              </Button>
              <Button
                size="small"
                variant="contained"
                startIcon={<Download />}
                onClick={() => handleDownload(resource)}
              >
                Download
              </Button>
            </Box>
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
            <IconButton size="small" color="primary">
              <Visibility />
            </IconButton>
          </Box>
          
          <Box display="flex" justifyContent="space-between" alignItems="center">
            <Typography variant="body2" color="textSecondary">
              {folder.resourceCount} resources
            </Typography>
            <Typography variant="caption" color="textSecondary">
              By {folder.teacher}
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
            Study Resources
          </Typography>
          <Typography variant="subtitle1" color="textSecondary">
            Access and download study materials from your teachers
          </Typography>
        </Box>
      </Box>

      {/* Search and Filter */}
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Box display="flex" gap={2} alignItems="center">
            <TextField
              fullWidth
              placeholder="Search resources..."
              value={searchTerm}
              onChange={handleSearch}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Search />
                  </InputAdornment>
                ),
              }}
            />
            <Button
              variant="outlined"
              startIcon={<FilterList />}
            >
              Filter
            </Button>
            <Button
              variant="outlined"
              startIcon={<Sort />}
            >
              Sort
            </Button>
          </Box>
        </CardContent>
      </Card>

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
            title="Favorites"
            value={favorites.length}
            icon={<Star />}
            color="warning.main"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Bookmarks"
            value={bookmarks.length}
            icon={<Bookmark />}
            color="info.main"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Downloads"
            value={resources.reduce((sum, r) => sum + r.downloads, 0)}
            icon={<Download />}
            color="success.main"
          />
        </Grid>
      </Grid>

      {/* Tabs */}
      <Card>
        <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
          <Tabs value={activeTab} onChange={handleTabChange}>
            <Tab label="All Resources" icon={<Description />} iconPosition="start" />
            <Tab label="Favorites" icon={<Star />} iconPosition="start" />
            <Tab label="Bookmarks" icon={<Bookmark />} iconPosition="start" />
            <Tab label="Documents" icon={<Description />} iconPosition="start" />
            <Tab label="Videos" icon={<VideoLibrary />} iconPosition="start" />
            <Tab label="Images" icon={<Image />} iconPosition="start" />
            <Tab label="Audio" icon={<AudioFile />} iconPosition="start" />
            <Tab label="Folders" icon={<Folder />} iconPosition="start" />
          </Tabs>
        </Box>

        <Box sx={{ p: 3 }}>
          {activeTab === 7 ? (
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
              {filteredResources.map((resource, index) => (
                <Grid item xs={12} sm={6} md={4} key={resource.id}>
                  <ResourceCard resource={resource} index={index} />
                </Grid>
              ))}
            </Grid>
          )}
          
          {filteredResources.length === 0 && activeTab !== 7 && (
            <Box textAlign="center" py={4}>
              <Description sx={{ fontSize: 64, color: 'text.secondary', mb: 2 }} />
              <Typography variant="h6" color="textSecondary">
                No resources found
              </Typography>
              <Typography variant="body2" color="textSecondary">
                {searchTerm ? 'Try adjusting your search terms' : 'No resources match the current filter'}
              </Typography>
            </Box>
          )}
        </Box>
      </Card>

      {/* Resource Detail Dialog */}
      <Dialog
        open={showResourceDialog}
        onClose={() => setShowResourceDialog(false)}
        maxWidth="md"
        fullWidth
      >
        <DialogTitle>
          <Box display="flex" alignItems="center">
            <Avatar sx={{ bgcolor: 'primary.light', mr: 2 }}>
              {selectedResource && getFileIcon(selectedResource.type)}
            </Avatar>
            {selectedResource?.name}
          </Box>
        </DialogTitle>
        <DialogContent>
          {selectedResource && (
            <Box>
              <Typography variant="body1" paragraph>
                {selectedResource.description}
              </Typography>
              
              <Grid container spacing={2} sx={{ mb: 2 }}>
                <Grid item xs={6}>
                  <Typography variant="subtitle2" color="textSecondary">
                    Subject
                  </Typography>
                  <Typography variant="body1">{selectedResource.subject}</Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="subtitle2" color="textSecondary">
                    Grade
                  </Typography>
                  <Typography variant="body1">{selectedResource.grade}</Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="subtitle2" color="textSecondary">
                    File Size
                  </Typography>
                  <Typography variant="body1">{selectedResource.size}</Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="subtitle2" color="textSecondary">
                    Downloads
                  </Typography>
                  <Typography variant="body1">{selectedResource.downloads}</Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="subtitle2" color="textSecondary">
                    Teacher
                  </Typography>
                  <Typography variant="body1">{selectedResource.teacher}</Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="subtitle2" color="textSecondary">
                    Rating
                  </Typography>
                  <Box display="flex" alignItems="center">
                    <Star sx={{ fontSize: 16, color: 'warning.main', mr: 0.5 }} />
                    <Typography variant="body1">{selectedResource.rating}</Typography>
                  </Box>
                </Grid>
              </Grid>
              
              <Typography variant="subtitle2" color="textSecondary" gutterBottom>
                Tags
              </Typography>
              <Box display="flex" flexWrap="wrap" gap={0.5} mb={2}>
                {selectedResource.tags.map((tag) => (
                  <Chip
                    key={tag}
                    label={tag}
                    size="small"
                    variant="outlined"
                  />
                ))}
              </Box>
            </Box>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setShowResourceDialog(false)}>Close</Button>
          <Button 
            variant="contained" 
            startIcon={<Download />}
            onClick={() => {
              handleDownload(selectedResource);
              setShowResourceDialog(false);
            }}
          >
            Download
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default ResourcesPage;



