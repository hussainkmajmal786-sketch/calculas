import { useState } from 'react';
import toast from 'react-hot-toast';
import { useAuth } from '../../firebase/AuthContext';
import Card from '../../components/Card';
import { createTask } from '../../firebase/services';

const CreateTaskPage = () => {
  const { profile } = useAuth();
  const [form, setForm] = useState({
    title: '',
    description: '',
    eventLink: '',
    targetClass: 'CSE-A',
    rewardPoints: 20,
    deadline: '',
  });

  const onSubmit = async (e) => {
    e.preventDefault();
    await createTask({
      ...form,
      rewardPoints: Number(form.rewardPoints),
      createdByVolunteer: profile.id,
    });
    toast.success('Task published and notifications sent.');
    setForm({ title: '', description: '', eventLink: '', targetClass: 'CSE-A', rewardPoints: 20, deadline: '' });
  };

  return (
    <Card title="Create Event Task">
      <form className="grid gap-3" onSubmit={onSubmit}>
        <input className="rounded-lg border p-2" placeholder="Task title" value={form.title} required onChange={(e) => setForm({ ...form, title: e.target.value })} />
        <textarea className="rounded-lg border p-2" placeholder="Description" value={form.description} required onChange={(e) => setForm({ ...form, description: e.target.value })} />
        <input className="rounded-lg border p-2" placeholder="Event link" type="url" value={form.eventLink} required onChange={(e) => setForm({ ...form, eventLink: e.target.value })} />
        <input className="rounded-lg border p-2" placeholder="Target class" value={form.targetClass} required onChange={(e) => setForm({ ...form, targetClass: e.target.value })} />
        <input className="rounded-lg border p-2" type="number" min="1" placeholder="Reward points" value={form.rewardPoints} required onChange={(e) => setForm({ ...form, rewardPoints: e.target.value })} />
        <input className="rounded-lg border p-2" type="datetime-local" value={form.deadline} required onChange={(e) => setForm({ ...form, deadline: e.target.value })} />
        <button className="rounded-lg bg-ieee-blue px-4 py-2 font-semibold text-white">Create Task</button>
      </form>
    </Card>
  );
};

export default CreateTaskPage;
