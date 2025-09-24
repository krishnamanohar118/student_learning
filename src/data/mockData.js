// Mock data for the learning outcomes platform

export const mockStudents = [
  {
    id: 1,
    name: 'John Smith',
    email: 'john.smith@student.edu',
    grade: 'Grade 10',
    subjects: ['Mathematics', 'Science', 'English', 'History'],
    enrollmentDate: '2024-01-15'
  },
  {
    id: 2,
    name: 'Sarah Johnson',
    email: 'sarah.johnson@student.edu',
    grade: 'Grade 9',
    subjects: ['Mathematics', 'Science', 'English', 'Art'],
    enrollmentDate: '2024-01-15'
  },
  {
    id: 3,
    name: 'Michael Brown',
    email: 'michael.brown@student.edu',
    grade: 'Grade 10',
    subjects: ['Mathematics', 'Science', 'English', 'History'],
    enrollmentDate: '2024-01-15'
  },
  {
    id: 4,
    name: 'Emily Davis',
    email: 'emily.davis@student.edu',
    grade: 'Grade 11',
    subjects: ['Mathematics', 'Science', 'English', 'Chemistry'],
    enrollmentDate: '2024-01-15'
  }
];

export const mockAssessments = [
  {
    id: 1,
    title: 'Mathematics Midterm Exam',
    subject: 'Mathematics',
    type: 'Exam',
    date: '2024-02-15',
    totalMarks: 100,
    weight: 30,
    learningOutcomes: [
      'Solve quadratic equations',
      'Apply algebraic concepts',
      'Use mathematical reasoning'
    ]
  },
  {
    id: 2,
    title: 'Science Lab Report',
    subject: 'Science',
    type: 'Assignment',
    date: '2024-02-20',
    totalMarks: 50,
    weight: 20,
    learningOutcomes: [
      'Conduct scientific experiments',
      'Analyze data',
      'Write scientific reports'
    ]
  },
  {
    id: 3,
    title: 'English Essay',
    subject: 'English',
    type: 'Assignment',
    date: '2024-02-25',
    totalMarks: 75,
    weight: 25,
    learningOutcomes: [
      'Write persuasive essays',
      'Use proper grammar',
      'Develop critical thinking'
    ]
  }
];

export const mockResults = [
  {
    id: 1,
    studentId: 1,
    assessmentId: 1,
    score: 85,
    maxScore: 100,
    date: '2024-02-15',
    feedback: 'Good understanding of quadratic equations. Work on algebraic manipulation.'
  },
  {
    id: 2,
    studentId: 1,
    assessmentId: 2,
    score: 42,
    maxScore: 50,
    date: '2024-02-20',
    feedback: 'Excellent lab work. Data analysis could be more detailed.'
  },
  {
    id: 3,
    studentId: 2,
    assessmentId: 1,
    score: 92,
    maxScore: 100,
    date: '2024-02-15',
    feedback: 'Outstanding performance. Shows strong mathematical reasoning.'
  },
  {
    id: 4,
    studentId: 2,
    assessmentId: 2,
    score: 48,
    maxScore: 50,
    date: '2024-02-20',
    feedback: 'Very good scientific method application.'
  },
  {
    id: 5,
    studentId: 3,
    assessmentId: 1,
    score: 78,
    maxScore: 100,
    date: '2024-02-15',
    feedback: 'Good progress. Focus on problem-solving strategies.'
  },
  {
    id: 6,
    studentId: 4,
    assessmentId: 1,
    score: 88,
    maxScore: 100,
    date: '2024-02-15',
    feedback: 'Strong mathematical foundation. Keep up the good work.'
  }
];

export const mockLearningOutcomes = [
  {
    id: 1,
    title: 'Mathematical Problem Solving',
    description: 'Students can solve complex mathematical problems using appropriate strategies',
    subject: 'Mathematics',
    grade: 'Grade 10',
    criteria: [
      'Identifies the problem correctly',
      'Selects appropriate solution method',
      'Shows clear working steps',
      'Arrives at correct answer'
    ]
  },
  {
    id: 2,
    title: 'Scientific Inquiry',
    description: 'Students can conduct scientific investigations and analyze results',
    subject: 'Science',
    grade: 'Grade 9-11',
    criteria: [
      'Formulates testable hypotheses',
      'Designs appropriate experiments',
      'Collects and analyzes data',
      'Draws valid conclusions'
    ]
  },
  {
    id: 3,
    title: 'Written Communication',
    description: 'Students can communicate effectively through written text',
    subject: 'English',
    grade: 'Grade 9-11',
    criteria: [
      'Uses clear and coherent language',
      'Organizes ideas logically',
      'Applies proper grammar and spelling',
      'Supports arguments with evidence'
    ]
  }
];

export const mockTeachers = [
  {
    id: 1,
    name: 'Dr. Alice Wilson',
    email: 'alice.wilson@teacher.edu',
    subjects: ['Mathematics', 'Statistics'],
    department: 'Mathematics'
  },
  {
    id: 2,
    name: 'Prof. Robert Chen',
    email: 'robert.chen@teacher.edu',
    subjects: ['Science', 'Physics', 'Chemistry'],
    department: 'Science'
  },
  {
    id: 3,
    name: 'Ms. Jennifer Taylor',
    email: 'jennifer.taylor@teacher.edu',
    subjects: ['English', 'Literature'],
    department: 'English'
  }
];

