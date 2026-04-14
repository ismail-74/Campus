import type { Grade } from '../types'

// ===========================
// GRADES PER COURSE
// ===========================
export const mockGrades: Record<string, Grade[]> = {
  CS401: [
    {
      studentId: 'STU001',
      studentName: 'Alex Martinez',
      midterm: 85,
      assignments: 88,
      project: 90,
      current: 87.5,
      letter: 'A-',
    },
    {
      studentId: 'STU002',
      studentName: 'Sarah Johnson',
      midterm: 92,
      assignments: 95,
      project: 94,
      current: 93.5,
      letter: 'A',
    },
    {
      studentId: 'STU003',
      studentName: 'Michael Chen',
      midterm: 78,
      assignments: 82,
      project: 80,
      current: 80.0,
      letter: 'B',
    },
    {
      studentId: 'STU004',
      studentName: 'Emily Davis',
      midterm: 88,
      assignments: 90,
      project: 87,
      current: 88.5,
      letter: 'A-',
    },
    {
      studentId: 'STU005',
      studentName: 'Daniel Kim',
      midterm: 75,
      assignments: 78,
      project: 76,
      current: 76.5,
      letter: 'B-',
    },
    {
      studentId: 'STU006',
      studentName: 'Sofia Rodriguez',
      midterm: 95,
      assignments: 97,
      project: 96,
      current: 96.0,
      letter: 'A+',
    },
  ],
  CS301: [
    {
      studentId: 'STU001',
      studentName: 'Alex Martinez',
      midterm: 82,
      assignments: 85,
      project: 83,
      current: 83.3,
      letter: 'B+',
    },
    {
      studentId: 'STU002',
      studentName: 'Sarah Johnson',
      midterm: 90,
      assignments: 92,
      project: 91,
      current: 91.0,
      letter: 'A',
    },
    {
      studentId: 'STU003',
      studentName: 'Michael Chen',
      midterm: 76,
      assignments: 79,
      project: 77,
      current: 77.5,
      letter: 'B-',
    },
  ],
}

// ===========================
// GRADE DISTRIBUTION
// ===========================
export const gradeDistribution = [
  { letter: 'A+', count: 1 },
  { letter: 'A',  count: 1 },
  { letter: 'A-', count: 2 },
  { letter: 'B+', count: 1 },
  { letter: 'B',  count: 1 },
  { letter: 'B-', count: 1 },
]

// ===========================
// GRADING SCALE
// ===========================
export const gradingScale = [
  { letter: 'A+', points: 4.0, range: '95-100' },
  { letter: 'A',  points: 4.0, range: '90-94'  },
  { letter: 'A-', points: 3.7, range: '87-89'  },
  { letter: 'B+', points: 3.3, range: '83-86'  },
  { letter: 'B',  points: 3.0, range: '80-82'  },
  { letter: 'B-', points: 2.7, range: '75-79'  },
]

// ===========================
// CLASS STATS
// ===========================
export const classStats = {
  average: 85.3,
  highest: 95.8,
  lowest:  76.5,
  passRate: 100,
}

// ===========================
// STUDENT GRADES (student portal)
// ===========================
export const studentGrades = [
  {
    courseId: 'CS401',
    courseName: 'Advanced Data Structures',
    credits: 4,
    midterm: 85,
    assignments: 88,
    project: 90,
    final: undefined,
    current: 87.5,
    letter: 'A-',
  },
  {
    courseId: 'CS301',
    courseName: 'Database Systems',
    credits: 3,
    midterm: 82,
    assignments: 85,
    project: 83,
    final: undefined,
    current: 83.3,
    letter: 'B',
  },
  {
    courseId: 'BUS201',
    courseName: 'Business Analytics',
    credits: 3,
    midterm: 92,
    assignments: 95,
    project: 94,
    final: undefined,
    current: 93.5,
    letter: 'A',
  },
]

// ===========================
// GPA STATS (student portal)
// ===========================
export const gpaStats = {
  current: 3.46,
  cumulative: 3.85,
  creditsEarned: 87,
  totalCredits: 104,
  classRank: 'Top 10%',
}


// GPA HISTORY (student portal)
export const gpaHistory = [
  { semester: 'Fall 2023',   gpa: 3.45 },
  { semester: 'Spring 2024', gpa: 3.60 },
  { semester: 'Fall 2024',   gpa: 3.72 },
  { semester: 'Spring 2025', gpa: 3.85 },
]

// GRADE DISTRIBUTION (student portal)
export const gradeDistributionStudent = [
  { name: 'A/A+', value: 2, color: '#00C48C' },
  { name: 'A-',   value: 2, color: '#5B4FE8' },
  { name: 'B',    value: 2, color: '#4F7FE8' },
]

// PERFORMANCE BREAKDOWN
export const performanceBreakdown = [
  { label: 'A Grades',  courses: 2, percent: 40, color: 'bg-green-500' },
  { label: 'A- Grades', courses: 2, percent: 40, color: 'bg-blue-500'  },
  { label: 'B Grades',  courses: 1, percent: 20, color: 'bg-indigo-500'},
]



// GPA SCALE
export const gpaScale = [
  { letter: 'A+ / A (4.0)', range: '90-100' },
  { letter: 'A- (3.7)',     range: '87-89'  },
  { letter: 'B+ (3.3)',     range: '83-86'  },
  { letter: 'B (3.0)',      range: '80-82'  },
]
