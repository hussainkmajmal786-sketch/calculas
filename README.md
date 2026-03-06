# IEEE Volunteer Hub

Production-ready React + Firebase portal for IEEE student branch management.

## Features
- Authentication (Firebase Auth) with role-based access: admin, volunteer, student.
- Firestore-backed modules for users, tasks, task submissions, badges.
- Student dashboard: assigned tasks, completion submission, rewards, badges, leaderboard.
- Volunteer dashboard: create tasks, completion analytics, class performance, QR attendance card.
- Admin dashboard: user management, role promotions, ban/remove actions, badge manager, system analytics.
- Gamification engine: points + automatic badge unlock logic.
- Professional responsive UI with dark/light theme, sidebar layout, and chart visualizations.
- Notification bell, email reminder placeholder hooks, and real-time Firestore listeners.

## Stack
- Frontend: React + Vite + TailwindCSS
- Backend/Auth/Database: Firebase + Firestore + Firebase Auth
- Charts: Recharts

## Project Structure
```
src/
  components/
  pages/
  dashboard/
  firebase/
  utils/
  styles/
```

## Setup
1. Install dependencies:
   ```bash
   npm install
   ```
2. Configure env:
   ```bash
   cp .env.example .env
   ```
3. Fill Firebase values in `.env`.
4. Start dev server:
   ```bash
   npm run dev
   ```
5. Build for production:
   ```bash
   npm run build
   ```

## Firestore Collections
### `users`
- id, name, email, role, class, points, badges, joinedDate, banned

### `tasks`
- id, title, description, eventLink, createdByVolunteer, targetClass, rewardPoints, deadline, createdAt

### `taskSubmissions`
- id, taskId, studentId, completedAt

### `badges`
- id, name, icon, requiredPoints

## Deployment
- Host on Firebase Hosting, Vercel, or Netlify after setting env vars.
- For production security, add Firestore rules for role-based writes and validate fields.
