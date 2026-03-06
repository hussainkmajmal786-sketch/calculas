import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { loginUser } from '../firebase/services';
import { useAuth } from '../firebase/AuthContext';
import { roleRoutes } from '../utils/constants';

const LoginPage = () => {
  const navigate = useNavigate();
  const { profile } = useAuth();
  const [form, setForm] = useState({ email: '', password: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await loginUser(form);
      toast.success('Logged in successfully');
      if (profile?.role) navigate(roleRoutes[profile.role]);
      else navigate('/');
    } catch (error) {
      toast.error(error.message);
    }
  };

  return (
    <div className="grid min-h-screen place-content-center bg-slate-100 p-4 dark:bg-slate-900">
      <form onSubmit={handleSubmit} className="w-full min-w-80 rounded-2xl bg-white p-8 shadow dark:bg-slate-800">
        <h1 className="mb-6 text-2xl font-bold">Sign in</h1>
        <input className="mb-3 w-full rounded-lg border p-2" placeholder="Email" type="email" required onChange={(e) => setForm({ ...form, email: e.target.value })} />
        <input className="mb-4 w-full rounded-lg border p-2" placeholder="Password" type="password" required onChange={(e) => setForm({ ...form, password: e.target.value })} />
        <button className="w-full rounded-lg bg-ieee-blue py-2 font-semibold text-white">Login</button>
        <p className="mt-4 text-sm">No account? <Link to="/register" className="text-ieee-blue underline">Register</Link></p>
      </form>
    </div>
  );
};

export default LoginPage;
