import type { Student } from '../types'

export const mockStudents: Student[] = [
  {
    id: '1',
    studentId: 'STU001',
    name: 'Alex Martinez',
    email: 'alex.m@campus.edu',
    department: 'Engineering',
    year: '3rd Year',
    gpa: 3.85,
    status: 'Active',
  },
  {
    id: '2',
    studentId: 'STU002',
    name: 'Sarah Johnson',
    email: 'sarah.j@campus.edu',
    department: 'Business',
    year: '2nd Year',
    gpa: 3.92,
    status: 'Active',
  },
  {
    id: '3',
    studentId: 'STU003',
    name: 'Michael Chen',
    email: 'michael.c@campus.edu',
    department: 'Sciences',
    year: '4th Year',
    gpa: 3.67,
    status: 'Active',
  },
  {
    id: '4',
    studentId: 'STU004',
    name: 'Emily Davis',
    email: 'emily.d@campus.edu',
    department: 'Arts',
    year: '1st Year',
    gpa: 3.78,
    status: 'Active',
  },
  {
    id: '5',
    studentId: 'STU005',
    name: 'Daniel Kim',
    email: 'daniel.k@campus.edu',
    department: 'Engineering',
    year: '3rd Year',
    gpa: 3.54,
    status: 'Active',
  },
  {
    id: '6',
    studentId: 'STU006',
    name: 'Sofia Rodriguez',
    email: 'sofia.r@campus.edu',
    department: 'Medicine',
    year: '2nd Year',
    gpa: 3.89,
    status: 'Inactive',
  },
  {
    id: '7',
    studentId: 'STU007',
    name: 'James Wilson',
    email: 'james.w@campus.edu',
    department: 'Business',
    year: '4th Year',
    gpa: 3.45,
    status: 'Active',
  },
  {
    id: '8',
    studentId: 'STU008',
    name: 'Olivia Brown',
    email: 'olivia.b@campus.edu',
    department: 'Sciences',
    year: '2nd Year',
    gpa: 3.91,
    status: 'Active',
  },
]

// ===========================
// STATS
// ===========================
export const studentStats = {
  total: 2847,
  trend: '+12.5%',
  byDepartment: [
    { name: 'Engineering', value: 890 },
    { name: 'Business',    value: 720 },
    { name: 'Sciences',    value: 650 },
    { name: 'Arts',        value: 387 },
    { name: 'Medicine',    value: 200 },
  ],
}





// ===========================
// REPORTS DATA
// ===========================

// Attendance tab chart data
export const attendanceTrends = [
  { week: 'Week 1', rate: 92 },
  { week: 'Week 2', rate: 89 },
  { week: 'Week 3', rate: 91 },
  { week: 'Week 4', rate: 87 },
  { week: 'Week 5', rate: 88 },
  { week: 'Week 6', rate: 90 },
]

// Performance tab chart data
export const performanceTrends = [
  { semester: 'Fall 2023',   gpa: 3.42 },
  { semester: 'Spring 2024', gpa: 3.52 },
  { semester: 'Summer 2024', gpa: 3.48 },
  { semester: 'Fall 2024',   gpa: 3.58 },
  { semester: 'Spring 2025', gpa: 3.62 },
  { semester: 'Summer 2025', gpa: 3.65 },
]

// Departments tab data
export const departmentMetrics = [
  {
    name: 'Engineering',
    students: 890,
    avgGpa: 3.52,
    retentionRate: 94,
    enrollment: 890,
  },
  {
    name: 'Business',
    students: 720,
    avgGpa: 3.61,
    retentionRate: 92,
    enrollment: 720,
  },
  {
    name: 'Sciences',
    students: 650,
    avgGpa: 3.58,
    retentionRate: 91,
    enrollment: 650,
  },
  {
    name: 'Arts',
    students: 387,
    avgGpa: 3.65,
    retentionRate: 89,
    enrollment: 387,
  },
  {
    name: 'Medicine',
    students: 200,
    avgGpa: 3.71,
    retentionRate: 96,
    enrollment: 200,
  },
]

// Reports stat cards
export const reportStats = {
  retentionRate: 92.4,
  avgGpa: 3.65,
  courseCompletion: 88.7,
  collectionRate: 94.2,
}