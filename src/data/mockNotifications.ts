import type { Notification } from '../types'

export const mockNotifications: Notification[] = [
  {
    id: '1',
    message: 'New assignment submitted in CS401',
    time: '10 min ago',
    read: false,
  },
  {
    id: '2',
    message: 'Attendance marked for CS301',
    time: '2 hours ago',
    read: false,
  },
  {
    id: '3',
    message: 'Grades updated for CS201',
    time: '5 hours ago',
    read: false,
  },
  {
    id: '4',
    message: 'Lecture video uploaded to CS401',
    time: '1 day ago',
    read: true,
  },
  {
    id: '5',
    message: 'New student enrolled in CS401',
    time: '2 days ago',
    read: true,
  },
]