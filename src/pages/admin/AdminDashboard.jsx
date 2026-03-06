import { useEffect, useMemo, useState } from 'react';
import { Line, LineChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import Card from '../../components/Card';
import StatCard from '../../components/StatCard';
import { watchCollection } from '../../firebase/services';

const AdminDashboard = () => {
  const [users, setUsers] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [submissions, setSubmissions] = useState([]);

  useEffect(() => {
    const a = watchCollection('users', setUsers);
    const b = watchCollection('tasks', setTasks);
    const c = watchCollection('taskSubmissions', setSubmissions);
    return () => {
      a();
      b();
      c();
    };
  }, []);

  const roleCount = useMemo(
    () => ({
      students: users.filter((u) => u.role === 'student').length,
      volunteers: users.filter((u) => u.role === 'volunteer').length,
      admins: users.filter((u) => u.role === 'admin').length,
    }),
    [users]
  );

  const trend = tasks.slice(0, 8).map((task) => ({
    task: task.title.slice(0, 8),
    submissions: submissions.filter((sub) => sub.taskId === task.id).length,
  }));

  return (
    <div className="space-y-4">
      <div className="grid gap-4 md:grid-cols-4">
        <StatCard label="Total Users" value={users.length} />
        <StatCard label="Students" value={roleCount.students} />
        <StatCard label="Volunteers" value={roleCount.volunteers} />
        <StatCard label="Tasks" value={tasks.length} />
      </div>
      <Card title="System Participation Trend">
        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={trend}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="task" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="submissions" stroke="#00629B" strokeWidth={3} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </Card>
    </div>
  );
};

export default AdminDashboard;
