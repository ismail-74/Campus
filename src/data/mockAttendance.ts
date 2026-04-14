import type { AttendanceRecord } from '../types'

// ===========================
// ATTENDANCE PER COURSE
// ===========================
export const mockAttendance: Record<string, AttendanceRecord[]> = {
  CS401: [
    {
      studentId: 'STU001',
      studentName: 'Alex Martinez',
      present: true,
      attendanceRate: 87.5,
      lastEightSessions: [true, true, false, true, true, true, true, true],
    },
    {
      studentId: 'STU002',
      studentName: 'Sarah Johnson',
      present: true,
      attendanceRate: 100.0,
      lastEightSessions: [true, true, true, true, true, true, true, true],
    },
    {
      studentId: 'STU003',
      studentName: 'Michael Chen',
      present: true,
      attendanceRate: 75.0,
      lastEightSessions: [true, false, true, true, true, false, true, true],
    },
    {
      studentId: 'STU004',
      studentName: 'Emily Davis',
      present: true,
      attendanceRate: 100.0,
      lastEightSessions: [true, true, true, true, true, true, true, true],
    },
    {
      studentId: 'STU005',
      studentName: 'Daniel Kim',
      present: true,
      attendanceRate: 87.5,
      lastEightSessions: [true, true, true, false, true, true, true, true],
    },
    {
      studentId: 'STU006',
      studentName: 'Sofia Rodriguez',
      present: true,
      attendanceRate: 87.5,
      lastEightSessions: [false, true, true, true, true, true, true, true],
    },
    {
      studentId: 'STU007',
      studentName: 'James Wilson',
      present: true,
      attendanceRate: 87.5,
      lastEightSessions: [true, true, true, true, false, true, true, true],
    },
    {
      studentId: 'STU008',
      studentName: 'Olivia Brown',
      present: true,
      attendanceRate: 100.0,
      lastEightSessions: [true, true, true, true, true, true, true, true],
    },
  ],
  CS301: [
    {
      studentId: 'STU001',
      studentName: 'Alex Martinez',
      present: true,
      attendanceRate: 90.0,
      lastEightSessions: [true, true, true, true, false, true, true, true],
    },
    {
      studentId: 'STU002',
      studentName: 'Sarah Johnson',
      present: true,
      attendanceRate: 95.0,
      lastEightSessions: [true, true, true, true, true, true, false, true],
    },
    {
      studentId: 'STU003',
      studentName: 'Michael Chen',
      present: false,
      attendanceRate: 80.0,
      lastEightSessions: [true, true, false, true, true, false, true, true],
    },
  ],
}

// ===========================
// ATTENDANCE STATS (instructor)
// ===========================
export const attendanceStats = {
  totalPresent: 42,
  totalStudents: 45,
  percentage: 93.3,
  date: 'Friday, February 20, 2026',
}

// ===========================
// STUDENT ATTENDANCE STATS
// ===========================
export const studentAttendanceStats = {
  overall: 91.1,
  classesAttended: 92,
  totalClasses: 101,
  currentStreak: 15,
  longestStreak: 22,
}

// ===========================
// STUDENT ATTENDANCE PER COURSE
// ===========================
export const studentCourseAttendance = [
  {
    courseId: 'CS401',
    courseName: 'Advanced Data Structures',
    percentage: 91.7,
    attended: 22,
    total: 24,
    present: 22,
    absent: 2,
    lastSession: 'Today',
  },
  {
    courseId: 'CS301',
    courseName: 'Database Systems',
    percentage: 90.0,
    attended: 18,
    total: 20,
    present: 18,
    absent: 2,
    lastSession: 'Yesterday',
  },
  {
    courseId: 'BUS201',
    courseName: 'Business Analytics',
    percentage: 95.0,
    attended: 19,
    total: 20,
    present: 19,
    absent: 1,
    lastSession: 'Wed, 11:00 AM',
  },
]