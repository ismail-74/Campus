// import { Role, Student } from './index';



export type Role = 'admin' | 'student' | 'instructor'


export interface User{
    id:string,
    name:string,
    email:string,
    Role:Role,
    avatar?:string
}


//student
export interface Student {
    id: string,
    studentId:string,
    name:string,
    email:string,
    department:string,
    gpa:number,
    status:'Active' | 'Inactive',
    avatar?:string,
    year: string
}
// ===========================
// INSTRUCTOR
// ===========================
export interface Instructor {
  id: string
  instructorId: string
  name: string
  email: string
  phone?: string
  title: string
  department: string
  specialization: string
  experience: number
  courses: number
  status: 'Active' | 'On Leave' | 'Inactive'
}

//course
export interface Course {
    id: string,
    courseId:string,
    title:string,
    instructor:string,
    schedule:string,
    room:string,
    enrolled:number,
    capacity:number,
    department:string,
    credits:number,
    status:'Active' | 'Full',
    description?: string,
    semester?: string
}
// ===========================
// COURSE DETAIL
// ===========================
export interface CourseDetail extends Course {
  description?: string
  semester: string
  room: string
}

export interface Grade {
  studentId: string
  studentName: string
  avatar?: string
  midterm: number
  assignments: number
  project: number
  final?: number
  current: number
  letter: string
}
// ===========================
// COURSE GRADE ROW (admin view)
// ===========================
export interface AdminGradeRow {
  studentId: string
  studentName: string
  midterm: number
  assignments: number
  project: number
  final: number
  currentGrade: number
  letter: string
}
// ===========================
// COURSE ATTENDANCE ROW (admin view)
// ===========================
export interface AdminAttendanceRow {
  studentId: string
  studentName: string
  attendanceRate: number
  classesAttended: number
  totalClasses: number
  absent: number
}

export interface AttendanceRecord {
  studentId: string
  studentName: string
  avatar?: string
  present: boolean
  attendanceRate: number
  lastEightSessions: boolean[]
}
export interface Payment {
  id: string
  transactionId: string
  date: string
  description: string
  method: string
  amount: number
  status: 'Completed' | 'Pending' | 'Upcoming'
}
export interface Installment {
  id: number
  dueDate: string
  amount: number
  status: 'Paid' | 'Pending' | 'Upcoming'
  paidDate?: string
}


export interface Lecture {
  id: string
  title: string
  courseId: string
  courseName: string
  instructor: string
  duration: string
  views: number
  size: string
  uploadDate: string
  status: 'Published' | 'Draft'
  progress?: number      // 0 = not started, 1-99 = in progress, 100 = watched
  thumbnail?: string
  videoUrl?: string        // link to YouTube or Google Drive video till now
}
export interface Notification {
  id: string
  message: string
  time: string
  read: boolean
}


