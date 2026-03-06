import { useEffect, useMemo, useState } from 'react';
import { Pie, PieChart, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import Card from '../../components/Card';
import QRCodeCard from '../../components/QRCodeCard';
import StatCard from '../../components/StatCard';
import { useAuth } from '../../firebase/AuthContext';
import { completionRate } from '../../utils/gamification';
import { watchCollection } from '../../firebase/services';

const COLORS = ['#00629B', '#00A0D2'];

const VolunteerDashboard = () => {
  const { profile } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [submissions, setSubmissions] = useState([]);

  useEffect(() => {
    const stopTasks = watchCollection('tasks', setTasks);
    const stopSubmissions = watchCollection('taskSubmissions', setSubmissions);
    return () => {
      stopTasks();
      stopSubmissions();
    };
  }, []);

  const ownTasks = useMemo(() => tasks.filter((task) => task.createdByVolunteer === profile.id), [tasks, profile.id]);
  const completion = submissions.filter((sub) => ownTasks.some((task) => task.id === sub.taskId)).length;
  const rate = completionRate(ownTasks.length || 1, completion);

  const chartData = [
    { name: 'Completed', value: completion },
    { name: 'Remaining', value: Math.max(ownTasks.length - completion, 0) },
  ];

  return (
    <div className="space-y-4">
      <div className="grid gap-4 md:grid-cols-3">
        <StatCard label="Tasks Created" value={ownTasks.length} />
        <StatCard label="Submissions" value={completion} />
        <StatCard label="Completion Rate" value={`${rate}%`} />
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <Card title="Participation Overview">
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={chartData} dataKey="value" outerRadius={90} label>
                  {chartData.map((entry, index) => <Cell key={entry.name} fill={COLORS[index % COLORS.length]} />)}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </Card>
        <QRCodeCard eventUrl="https://events.ieee.org/attendance/live" />
      </div>
    </div>
  );
};

export default VolunteerDashboard;
