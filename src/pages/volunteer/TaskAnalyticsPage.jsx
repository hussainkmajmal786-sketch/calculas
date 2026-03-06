import { useEffect, useMemo, useState } from 'react';
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import Card from '../../components/Card';
import { useAuth } from '../../firebase/AuthContext';
import { watchCollection } from '../../firebase/services';

const TaskAnalyticsPage = () => {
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

  const data = ownTasks.map((task) => ({
    title: task.title.slice(0, 8),
    completions: submissions.filter((submission) => submission.taskId === task.id).length,
  }));

  return (
    <Card title="Task Completion Analytics">
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="title" />
            <YAxis allowDecimals={false} />
            <Tooltip />
            <Bar dataKey="completions" fill="#00629B" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
};

export default TaskAnalyticsPage;
