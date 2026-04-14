import type { Lecture } from '../types'

// ===========================
// ALL LECTURES
// ===========================
export const mockLectures: Lecture[] = [
  {
    id: '1',
    title: 'Introduction to Binary Trees',
    courseId: 'CS401',
    courseName: 'Advanced Data Structures',
    instructor: 'Dr. Johnson',
    duration: '1:45:30',
    views: 42,
    size: '245 MB',
    uploadDate: 'Feb 18, 2026',
    status: 'Published',
    progress: 100,
  },
  {
    id: '2',
    title: 'AVL Trees and Balancing',
    courseId: 'CS401',
    courseName: 'Advanced Data Structures',
    instructor: 'Dr. Johnson',
    duration: '2:10:15',
    views: 45,
    size: '312 MB',
    uploadDate: 'Feb 15, 2026',
    status: 'Published',
    progress: 65,
  },
  {
    id: '3',
    title: 'Graph Algorithms - DFS & BFS',
    courseId: 'CS401',
    courseName: 'Advanced Data Structures',
    instructor: 'Dr. Johnson',
    duration: '1:55:45',
    views: 45,
    size: '287 MB',
    uploadDate: 'Feb 12, 2026',
    status: 'Published',
    progress: 0,
  },
  {
    id: '4',
    title: 'Dynamic Programming Fundamentals',
    courseId: 'CS401',
    courseName: 'Advanced Data Structures',
    instructor: 'Dr. Johnson',
    duration: '2:20:00',
    views: 43,
    size: '335 MB',
    uploadDate: 'Feb 10, 2026',
    status: 'Published',
    progress: 0,
  },
  {
    id: '5',
    title: 'Hash Tables and Collision Resolution',
    courseId: 'CS401',
    courseName: 'Advanced Data Structures',
    instructor: 'Dr. Johnson',
    duration: '1:38:22',
    views: 44,
    size: '198 MB',
    uploadDate: 'Feb 8, 2026',
    status: 'Published',
    progress: 0,
  },
  {
    id: '6',
    title: 'Database Design Principles',
    courseId: 'CS301',
    courseName: 'Database Systems',
    instructor: 'Dr. Johnson',
    duration: '1:50:00',
    views: 38,
    size: '220 MB',
    uploadDate: 'Feb 5, 2026',
    status: 'Published',
    progress: 100,
  },
]

// ===========================
// LECTURE STATS (instructor)
// ===========================
export const instructorLectureStats = {
  totalVideos: 24,
  totalViews: 1047,
  totalDuration: '42h 15m',
  thisWeek: 3,
}

// ===========================
// LECTURE STATS (student)
// ===========================
export const studentLectureStats = {
  total: 6,
  watched: 4,
  inProgress: 2,
  notStarted: 2,
}