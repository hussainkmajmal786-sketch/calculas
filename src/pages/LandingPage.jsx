import { Link } from 'react-router-dom';

const LandingPage = () => (
  <div className="min-h-screen bg-gradient-to-br from-ieee-darkBlue to-ieee-blue p-8 text-white">
    <div className="mx-auto max-w-5xl pt-20">
      <p className="mb-3 text-sm uppercase tracking-widest">IEEE Student Branch Platform</p>
      <h1 className="text-4xl font-black md:text-6xl">IEEE Volunteer Hub</h1>
      <p className="mt-6 max-w-2xl text-lg text-blue-100">
        Manage branch activities, students, volunteers, analytics, and gamified participation from a single professional portal.
      </p>
      <div className="mt-8 flex gap-4">
        <Link to="/login" className="rounded-lg bg-white px-5 py-3 font-semibold text-ieee-darkBlue">Get Started</Link>
        <Link to="/about" className="rounded-lg border border-white px-5 py-3 font-semibold">About IEEE</Link>
      </div>
    </div>
  </div>
);

export default LandingPage;
