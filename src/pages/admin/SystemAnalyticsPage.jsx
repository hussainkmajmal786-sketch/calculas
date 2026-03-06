import { useEffect, useMemo, useState } from 'react';
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import Card from '../../components/Card';
import { watchCollection } from '../../firebase/services';

const SystemAnalyticsPage = () => {
  const [tasks, setTasks] = useState([]);
  const [submissions, setSubmissions] = useState([]);

  useEffect(() => {
    const a = watchCollection('tasks', setTasks);
    const b = watchCollection('taskSubmissions', setSubmissions);
    return () => {
      a();
      b();
    };
  }, []);

  const analytics = useMemo(() => tasks.map((task) => ({
    task: task.title.slice(0, 10),
    reward: task.rewardPoints,
    completions: submissions.filter((sub) => sub.taskId === task.id).length,
  })), [tasks, submissions]);

  return (
    <Card title="System-wide Task Analytics">
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={analytics}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="task" />
            <YAxis />
            <Tooltip />
            <Area dataKey="completions" fill="#00629B" stroke="#003C63" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
};

export default SystemAnalyticsPage;
