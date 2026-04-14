import type { Course } from "../types";

export const mokCourses: Course[] =[
{
    id: '1',
    courseId: 'CS401',
    title: 'Advanced Data Structures',
    instructor: 'Dr. Sarah Johnson',
    department: 'Computer Science',
    schedule: 'Mon, Wed 10:00 AM',
    room: 'Lab 204',
    enrolled: 45,
    capacity: 50,
    credits: 4,
    status: 'Active',
  },
   {
    id: '2',
    courseId: 'BUS301',
    title: 'Business Analytics',
    instructor: 'Prof. Michael Chen',
    department: 'Business',
    schedule: 'Tue, Thu 2:00 PM',
    room: 'Room 301',
    enrolled: 38,
    capacity: 40,
    credits: 3,
    status: 'Active',
  },
  {
    id: '3',
    courseId: 'ENG201',
    title: 'Thermodynamics',
    instructor: 'Dr. Emily Davis',
    department: 'Engineering',
    schedule: 'Mon, Wed, Fri 9:00 AM',
    room: 'Room 205',
    enrolled: 50,
    capacity: 50,
    credits: 4,
    status: 'Full',
  },
  {
    id: '4',
    courseId: 'MED101',
    title: 'Human Anatomy',
    instructor: 'Dr. James Wilson',
    department: 'Medicine',
    schedule: 'Tue, Thu 10:00 AM',
    room: 'Lab 101',
    enrolled: 35,
    capacity: 40,
    credits: 5,
    status: 'Active',
  },
  {
    id: '5',
    courseId: 'ART205',
    title: 'Digital Design',
    instructor: 'Prof. Olivia Brown',
    department: 'Arts',
    schedule: 'Mon, Wed 2:00 PM',
    room: 'Studio 3',
    enrolled: 28,
    capacity: 35,
    credits: 3,
    status: 'Active',
  },
  {
    id: '6',
    courseId: 'SCI302',
    title: 'Organic Chemistry',
    instructor: 'Dr. Daniel Kim',
    department: 'Sciences',
    schedule: 'Tue, Thu, Fri 11:00 AM',
    room: 'Lab 302',
    enrolled: 42,
    capacity: 45,
    credits: 4,
    status: 'Active',
  },

]
    

export const courseStats = {
  total: 147,
  trend: '+3.2%',
}

export const instructorCourses = [
  {
    id: '1',
    courseId: 'CS401',
    title: 'Advanced Data Structures',
    semester: 'Spring 2026',
    schedule: 'Mon, Wed 10:00 AM - 11:30 AM',
    room: 'Lab 204',
    enrolled: 45,
    capacity: 50,
    credits: 4,
    lectures: 24,
    assignments: 8,
    attendance: 91,
    avgGrade: 3.6,
  },
  {
    id: '2',
    courseId: 'CS301',
    title: 'Database Systems',
    semester: 'Spring 2026',
    schedule: 'Tue, Thu 2:00 PM - 3:30 PM',
    room: 'Room 301',
    enrolled: 38,
    capacity: 40,
    credits: 3,
    lectures: 20,
    assignments: 6,
    attendance: 88,
    avgGrade: 3.4,
  },
  {
    id: '3',
    courseId: 'CS201',
    title: 'Data Structures',
    semester: 'Spring 2026',
    schedule: 'Wed 11:00 AM - 12:30 PM',
    room: 'Lab 201',
    enrolled: 42,
    capacity: 45,
    credits: 3,
    lectures: 18,
    assignments: 7,
    attendance: 90,
    avgGrade: 3.5,
  },
]


// ===========================
// COURSE DETAIL (admin course detail page)
// ===========================
export const courseDetails: Record<string, {
  description: string
  semester: string
  room: string
}> = {
  CS401: {
    description: 'Advanced study of data structures including trees, graphs, hash tables, and algorithm analysis.',
    semester: 'Fall 2026',
    room: 'Engineering Building, Room 201',
  },
  BUS301: {
    description: 'Introduction to business analytics, data-driven decision making, and statistical analysis.',
    semester: 'Fall 2026',
    room: 'Business Building, Room 301',
  },
  ENG201: {
    description: 'Fundamentals of thermodynamics including energy transfer, heat engines, and entropy.',
    semester: 'Fall 2026',
    room: 'Engineering Building, Room 105',
  },
  MED101: {
    description: 'Comprehensive study of human anatomy systems including skeletal, muscular, and nervous systems.',
    semester: 'Fall 2026',
    room: 'Medical Building, Lab 101',
  },
  ART205: {
    description: 'Digital design principles, tools, and techniques for modern graphic and UI/UX design.',
    semester: 'Fall 2026',
    room: 'Arts Building, Studio 3',
  },
  SCI302: {
    description: 'Study of organic compounds, reactions, mechanisms, and laboratory techniques.',
    semester: 'Fall 2026',
    room: 'Science Building, Lab 302',
  },
}

// ===========================
// ADMIN GRADE ROWS PER COURSE
// ===========================
export const adminCourseGrades: Record<string, {
  studentId: string
  studentName: string
  midterm: number
  assignments: number
  project: number
  final: number
  currentGrade: number
  letter: string
}[]> = {
  CS401: [
    {
      studentId: 'STU001',
      studentName: 'Alex Martinez',
      midterm: 85,
      assignments: 92,
      project: 88,
      final: 90,
      currentGrade: 88.4,
      letter: 'B+',
    },
    {
      studentId: 'STU002',
      studentName: 'Sarah Johnson',
      midterm: 92,
      assignments: 95,
      project: 94,
      final: 93,
      currentGrade: 93.3,
      letter: 'A',
    },
    {
      studentId: 'STU003',
      studentName: 'Michael Chen',
      midterm: 78,
      assignments: 82,
      project: 85,
      final: 80,
      currentGrade: 81.0,
      letter: 'B-',
    },
    {
      studentId: 'STU005',
      studentName: 'Daniel Kim',
      midterm: 75,
      assignments: 80,
      project: 78,
      final: 76,
      currentGrade: 77.0,
      letter: 'C+',
    },
    {
      studentId: 'STU008',
      studentName: 'Olivia Brown',
      midterm: 90,
      assignments: 93,
      project: 91,
      final: 92,
      currentGrade: 91.5,
      letter: 'A-',
    },
  ],
}

// ===========================
// ADMIN ATTENDANCE ROWS PER COURSE
// ===========================
export const adminCourseAttendance: Record<string, {
  studentId: string
  studentName: string
  attendanceRate: number
  classesAttended: number
  totalClasses: number
  absent: number
}[]> = {
  CS401: [
    {
      studentId: 'STU001',
      studentName: 'Alex Martinez',
      attendanceRate: 92,
      classesAttended: 22,
      totalClasses: 24,
      absent: 2,
    },
    {
      studentId: 'STU002',
      studentName: 'Sarah Johnson',
      attendanceRate: 100,
      classesAttended: 24,
      totalClasses: 24,
      absent: 0,
    },
    {
      studentId: 'STU003',
      studentName: 'Michael Chen',
      attendanceRate: 83,
      classesAttended: 20,
      totalClasses: 24,
      absent: 4,
    },
    {
      studentId: 'STU005',
      studentName: 'Daniel Kim',
      attendanceRate: 88,
      classesAttended: 21,
      totalClasses: 24,
      absent: 3,
    },
    {
      studentId: 'STU008',
      studentName: 'Olivia Brown',
      attendanceRate: 96,
      classesAttended: 23,
      totalClasses: 24,
      absent: 1,
    },
  ],
}

// ===========================
// OVERALL ATTENDANCE PER COURSE
// ===========================
export const courseOverallAttendance: Record<string, number> = {
  CS401: 91.7,
  BUS301: 88.5,
  ENG201: 85.0,
  MED101: 93.2,
  ART205: 87.8,
  SCI302: 90.1,
}