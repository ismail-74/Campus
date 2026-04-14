import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
//auth pages
import RoleSelection from "../features/auth/RoleSelectionPage";
import LoginPage from "../features/auth/LoginPage";
//admin Pages
import AdminDashboardPage from "../features/admin/dashboard/AdminDashboardPage";
import StudentsPage from "../features/admin/students/StudentsPage";
import InstructorsPage from "../features/admin/instructors/InstructorsPage";
import CoursesPage from "../features/admin/courses/CoursesPage";
import ReportsPage from "../features/admin/reports/ReportsPage";
import AdminProfilePage from "../features/admin/profile/AdminProfilePage";
//instractor pages
import InstructorDashboardPage from "../features/instructor/dashboard/InstructorDashboardPage";
import InstructorCoursesPage from "../features/instructor/courses/InstructorCoursesPage";
import AttendancePage from "../features/instructor/attendance/AttendancePage";
import GradesPage from "../features/instructor/grades/GradesPage";
import LecturesPage from "../features/instructor/lectures/LecturesPage";
import InstructorProfilePage from "../features/instructor/profile/InstructorProfilePage";

//students pages
import StudentDashboardPage from "../features/student/dashboard/StudentDashboardPage";
import StudentCoursesPage from "../features/student/courses/StudentCoursesPage";
import StudentAttendancePage from "../features/student/attendance/StudentAttendancePage";
import StudentGradesPage from "../features/student/grades/StudentGradesPage";
import PaymentsPage from "../features/student/payments/PaymentsPage";
import StudentLecturesPage from "../features/student/lectures/StudentLecturesPage";
import StudentProfilePage from "../features/student/profile/StudentProfilePage";

// SHARED PAGES
import CourseDetailPage from "../components/course/CourseDetailPage";

//layout + grid
import DashboardLayout from "../components/layout/DashboardLayout";
import ProtectedRoute from "./ProtectedRoute";

const AppRouter = () => {
  return (
    <BrowserRouter>
      <Routes>
        //public routes
        <Route path="/" element={<RoleSelection />} />
        <Route path="/login" element={<LoginPage />} />
        //admin routes
        <Route
          path="/admin"
          element={
            <ProtectedRoute allowedRole="admin">
              <DashboardLayout />
            </ProtectedRoute>
          }
        >
          <Route path="courses/:courseId" element={<CourseDetailPage />} />
          <Route index element={<Navigate to="dashboard" replace />} />
          <Route path="dashboard" element={<AdminDashboardPage />} />
          <Route path="students" element={<StudentsPage />} />
          <Route path="instructors" element={<InstructorsPage />} />
          <Route path="courses/:courseId" element={<CourseDetailPage />} />
          <Route path="courses" element={<CoursesPage />} />
          <Route path="reports" element={<ReportsPage />} />
          <Route path="profile" element={<AdminProfilePage />} />
        </Route>
        //instractor routes
        <Route
          path="/instructor"
          element={
            <ProtectedRoute allowedRole="instructor">
              <DashboardLayout />
            </ProtectedRoute>
          }
        >
          <Route path="courses/:courseId" element={<CourseDetailPage />} />
          <Route index element={<Navigate to="dashboard" replace />} />
          <Route path="dashboard" element={<InstructorDashboardPage />} />
          <Route path="courses" element={<InstructorCoursesPage />} />
          <Route path="attendance" element={<AttendancePage />} />
          <Route path="grades" element={<GradesPage />} />
          <Route path="lectures" element={<LecturesPage />} />
          <Route path="profile" element={<InstructorProfilePage />} />
        </Route>
        //student routes
        <Route
          path="/student"
          element={
            <ProtectedRoute allowedRole="student">
              <DashboardLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<Navigate to="dashboard" replace />} />
          <Route path="dashboard" element={<StudentDashboardPage />} />
          <Route path="courses" element={<StudentCoursesPage />} />
          <Route path="attendance" element={<StudentAttendancePage />} />
          <Route path="grades" element={<StudentGradesPage />} />
          <Route path="payments" element={<PaymentsPage />} />
          <Route path="lectures" element={<StudentLecturesPage />} />
          <Route path="profile" element={<StudentProfilePage />} />
        </Route>
        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
};

export default AppRouter;
