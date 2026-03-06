import { Navigate, Route, Routes } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import AboutPage from './pages/AboutPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import ProtectedRoute from './components/ProtectedRoute';
import DashboardLayout from './dashboard/DashboardLayout';
import StudentDashboard from './pages/student/StudentDashboard';
import StudentTasksPage from './pages/student/StudentTasksPage';
import RewardsPage from './pages/student/RewardsPage';
import LeaderboardPage from './pages/student/LeaderboardPage';
import VolunteerDashboard from './pages/volunteer/VolunteerDashboard';
import CreateTaskPage from './pages/volunteer/CreateTaskPage';
import TaskAnalyticsPage from './pages/volunteer/TaskAnalyticsPage';
import AdminDashboard from './pages/admin/AdminDashboard';
import UserManagementPage from './pages/admin/UserManagementPage';
import BadgeManagerPage from './pages/admin/BadgeManagerPage';
import SystemAnalyticsPage from './pages/admin/SystemAnalyticsPage';

const App = () => (
  <Routes>
    <Route path="/" element={<LandingPage />} />
    <Route path="/about" element={<AboutPage />} />
    <Route path="/login" element={<LoginPage />} />
    <Route path="/register" element={<RegisterPage />} />

    <Route
      path="/student"
      element={
        <ProtectedRoute role="student">
          <DashboardLayout />
        </ProtectedRoute>
      }
    >
      <Route index element={<StudentDashboard />} />
      <Route path="tasks" element={<StudentTasksPage />} />
      <Route path="rewards" element={<RewardsPage />} />
      <Route path="leaderboard" element={<LeaderboardPage />} />
    </Route>

    <Route
      path="/volunteer"
      element={
        <ProtectedRoute role="volunteer">
          <DashboardLayout />
        </ProtectedRoute>
      }
    >
      <Route index element={<VolunteerDashboard />} />
      <Route path="create-task" element={<CreateTaskPage />} />
      <Route path="analytics" element={<TaskAnalyticsPage />} />
    </Route>

    <Route
      path="/admin"
      element={
        <ProtectedRoute role="admin">
          <DashboardLayout />
        </ProtectedRoute>
      }
    >
      <Route index element={<AdminDashboard />} />
      <Route path="users" element={<UserManagementPage />} />
      <Route path="badges" element={<BadgeManagerPage />} />
      <Route path="analytics" element={<SystemAnalyticsPage />} />
    </Route>

    <Route path="*" element={<Navigate to="/" replace />} />
  </Routes>
);

export default App;
