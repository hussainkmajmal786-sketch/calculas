import { Award, BarChart3, ClipboardList, Home, ShieldCheck, Sparkles, Users } from 'lucide-react';

export const roleRoutes = {
  student: '/student',
  volunteer: '/volunteer',
  admin: '/admin',
};

export const navConfig = {
  student: [
    { to: '/student', label: 'Dashboard', icon: Home },
    { to: '/student/tasks', label: 'Tasks', icon: ClipboardList },
    { to: '/student/rewards', label: 'Rewards', icon: Award },
    { to: '/student/leaderboard', label: 'Leaderboard', icon: BarChart3 },
  ],
  volunteer: [
    { to: '/volunteer', label: 'Dashboard', icon: Home },
    { to: '/volunteer/create-task', label: 'Create Task', icon: Sparkles },
    { to: '/volunteer/analytics', label: 'Analytics', icon: BarChart3 },
  ],
  admin: [
    { to: '/admin', label: 'Dashboard', icon: Home },
    { to: '/admin/users', label: 'Users', icon: Users },
    { to: '/admin/badges', label: 'Badges', icon: Award },
    { to: '/admin/analytics', label: 'Analytics', icon: ShieldCheck },
  ],
};

export const defaultBadges = [
  { name: 'Beginner', icon: '🥉', requiredPoints: 50 },
  { name: 'Active Member', icon: '🥈', requiredPoints: 200 },
  { name: 'IEEE Star', icon: '🌟', requiredPoints: 500 },
  { name: 'Super Volunteer', icon: '🏆', requiredPoints: 1000 },
];
