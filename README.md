# Student Learning Outcomes Platform (FEDF-PS40)

A comprehensive React-based web platform for tracking and managing student learning outcomes in educational institutions. This platform enables teachers to monitor assessments, analyze academic progress, and generate reports, while providing students with access to their progress, assignments, and study resources.

## 🎯 Features

### Admin/Teacher Features
- **Dashboard Overview**: Monitor student performance, assessment statistics, and academic progress
- **Student Management**: Add, edit, and manage student information and enrollment
- **Assessment Management**: Create, manage, and evaluate assignments and quizzes
- **Class Management**: Organize students into classes and manage class-specific resources
- **Reports & Analytics**: Generate comprehensive reports and analyze class performance
- **Resource Management**: Upload and organize study materials for students
- **Notifications**: Receive alerts for pending submissions and important updates
- **Profile Management**: Manage personal and professional information

### Student Features
- **Personal Dashboard**: View progress, upcoming assignments, and recent grades
- **My Assessments**: Submit assignments and view graded results
- **Progress Tracking**: Monitor academic performance across different subjects
- **Resource Access**: Download and view study materials uploaded by teachers
- **Notifications**: Stay updated with new assignments, grades, and announcements
- **Profile Management**: Update personal information and academic goals

## 🛠️ Technology Stack

- **Frontend**: React 19.1.1
- **UI Framework**: Material-UI (MUI) 7.3.2
- **Routing**: React Router DOM 7.9.1
- **Charts**: Recharts 3.2.1, MUI X Charts 8.11.3
- **Animations**: Framer Motion 11.0.0
- **PDF Generation**: jsPDF 2.5.1
- **Excel Export**: xlsx 0.18.5
- **HTTP Client**: Axios 1.12.2

## 🚀 Getting Started

### Prerequisites
- Node.js (version 16 or higher)
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd student-learning-platform
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000` to view the application.

### Demo Credentials

**Admin/Teacher Login:**
- Email: `admin@teacher.edu`
- Password: Any password (demo mode)

**Student Login:**
- Email: `student@student.edu`
- Password: Any password (demo mode)

## 📁 Project Structure

```
src/
├── components/
│   ├── admin/
│   │   ├── AssessmentManagement.js
│   │   ├── ClassManagement.js
│   │   ├── DashboardOverview.js
│   │   ├── NotificationsPage.js
│   │   ├── ProfilePage.js
│   │   ├── ReportsAnalytics.js
│   │   ├── ResourcesPage.js
│   │   └── StudentManagement.js
│   ├── student/
│   │   ├── MyAssessments.js
│   │   ├── MyProgress.js
│   │   ├── NotificationsPage.js
│   │   ├── ProfilePage.js
│   │   ├── ResourcesPage.js
│   │   └── StudentOverview.js
│   └── ProtectedRoute.js
├── context/
│   └── AuthContext.js
├── data/
│   └── mockData.js
├── pages/
│   ├── AdminDashboard.js
│   ├── LoginPage.js
│   └── StudentDashboard.js
├── App.js
├── App.css
├── index.js
└── index.css
```

## 🎨 Design Guidelines

### Color Palette
- **Primary**: Blue (#1976d2) - Professional and trustworthy
- **Secondary**: Green (#22c55e) - Success and growth
- **Gray**: Various shades for text and backgrounds
- **Accent Colors**: Warning (orange), Error (red), Info (light blue)

### UI Components
- **Cards**: Clean, elevated design with subtle shadows
- **Typography**: Inter font family for modern readability
- **Icons**: Material-UI icons for consistency
- **Animations**: Smooth transitions using Framer Motion
- **Responsive**: Mobile-first design approach

## 📊 Key Features

### Dashboard Analytics
- Real-time performance metrics
- Interactive charts and graphs
- Progress tracking across subjects
- Performance distribution analysis

### Assessment Management
- Create and manage assignments
- Grade submissions with feedback
- Track learning outcomes
- Generate performance reports

### Resource Management
- Upload various file types (PDF, video, audio, images)
- Organize resources by subject and grade
- Track download statistics
- Folder-based organization

### Notification System
- Real-time alerts for important events
- Priority-based notification system
- Email and in-app notifications
- Customizable notification preferences

## 🔧 Available Scripts

- `npm start` - Runs the app in development mode
- `npm build` - Builds the app for production
- `npm test` - Launches the test runner
- `npm eject` - Ejects from Create React App (one-way operation)

## 📱 Responsive Design

The platform is fully responsive and optimized for:
- **Desktop**: Full-featured experience with sidebar navigation
- **Tablet**: Adapted layout with collapsible navigation
- **Mobile**: Touch-friendly interface with bottom navigation

## 🔐 Authentication

Currently uses mock authentication for demonstration purposes. In a production environment, you would integrate with:
- JWT tokens
- OAuth providers
- Role-based access control
- Session management

## 📈 Performance Features

- **Lazy Loading**: Components loaded on demand
- **Code Splitting**: Optimized bundle sizes
- **Caching**: Efficient data caching strategies
- **Animations**: Hardware-accelerated animations

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

### Deploy to Static Hosting
The `build` folder contains static files that can be deployed to:
- Netlify
- Vercel
- GitHub Pages
- AWS S3
- Any static hosting service

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

For support and questions:
- Create an issue in the repository
- Contact the development team
- Check the documentation

## 🔮 Future Enhancements

- **Real-time Collaboration**: Live editing and collaboration features
- **Advanced Analytics**: Machine learning-powered insights
- **Mobile App**: Native mobile applications
- **Integration**: LMS and SIS system integrations
- **AI Features**: Automated grading and feedback generation

---

**Built with ❤️ for educational excellence**