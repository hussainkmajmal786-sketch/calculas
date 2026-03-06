import { Link } from 'react-router-dom';

const AboutPage = () => (
  <div className="min-h-screen bg-slate-50 p-8 dark:bg-slate-900 dark:text-white">
    <div className="mx-auto max-w-3xl rounded-2xl bg-white p-8 shadow dark:bg-slate-800">
      <h1 className="text-3xl font-bold text-ieee-blue">About IEEE Student Branch</h1>
      <p className="mt-4 text-slate-600 dark:text-slate-200">
        IEEE Volunteer Hub empowers student branches to organize events, track volunteer impact, and reward active members through badges and leaderboard recognition.
      </p>
      <Link to="/" className="mt-6 inline-block text-ieee-blue underline">Back to home</Link>
    </div>
  </div>
);

export default AboutPage;
