import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { registerUser } from '../firebase/services';

const RegisterPage = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    role: 'student',
    className: 'CSE-A',
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await registerUser(form);
      toast.success('Registration complete. Please login.');
      navigate('/login');
    } catch (error) {
      toast.error(error.message);
    }
  };

  return (
    <div className="grid min-h-screen place-content-center bg-slate-100 p-4 dark:bg-slate-900">
      <form onSubmit={handleSubmit} className="w-full min-w-80 rounded-2xl bg-white p-8 shadow dark:bg-slate-800">
        <h1 className="mb-6 text-2xl font-bold">Create account</h1>
        <input className="mb-3 w-full rounded-lg border p-2" placeholder="Full name" required onChange={(e) => setForm({ ...form, name: e.target.value })} />
        <input className="mb-3 w-full rounded-lg border p-2" placeholder="Email" type="email" required onChange={(e) => setForm({ ...form, email: e.target.value })} />
        <input className="mb-3 w-full rounded-lg border p-2" placeholder="Password" type="password" required onChange={(e) => setForm({ ...form, password: e.target.value })} />
        <select className="mb-3 w-full rounded-lg border p-2" onChange={(e) => setForm({ ...form, role: e.target.value })} defaultValue="student">
          <option value="student">Student</option>
          <option value="volunteer">Volunteer</option>
          <option value="admin">Admin</option>
        </select>
        <input className="mb-4 w-full rounded-lg border p-2" placeholder="Class (e.g CSE-A)" onChange={(e) => setForm({ ...form, className: e.target.value })} />
        <button className="w-full rounded-lg bg-ieee-blue py-2 font-semibold text-white">Register</button>
        <p className="mt-4 text-sm">Already have account? <Link to="/login" className="text-ieee-blue underline">Login</Link></p>
      </form>
    </div>
  );
};

export default RegisterPage;
