import { useEffect, useMemo, useState } from 'react';
import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import Card from '../../components/Card';
import StatCard from '../../components/StatCard';
import { useAuth } from '../../firebase/AuthContext';
import { watchCollection } from '../../firebase/services';
import { getUnlockedBadges } from '../../utils/gamification';

const StudentDashboard = () => {
  const { profile } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [badges, setBadges] = useState([]);

  useEffect(() => {
    const stopTasks = watchCollection('tasks', setTasks);
    const stopBadges = watchCollection('badges', setBadges);
    return () => {
      stopTasks();
      stopBadges();
    };
  }, []);

  const assigned = useMemo(() => tasks.filter((task) => task.targetClass === profile.class), [tasks, profile.class]);
  const unlocked = getUnlockedBadges(profile.points, badges);

  return (
    <div className="space-y-4">
      <div className="grid gap-4 md:grid-cols-3">
        <StatCard label="Points" value={profile.points} hint="Gamification score" />
        <StatCard label="Assigned Tasks" value={assigned.length} />
        <StatCard label="Badges Unlocked" value={unlocked.length} />
      </div>
      <Card title="Participation by Task Rewards">
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={assigned.slice(0, 6)}>
              <XAxis dataKey="title" hide />
              <YAxis />
              <Tooltip />
              <Bar dataKey="rewardPoints" fill="#00629B" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Card>
    </div>
  );
};

export default StudentDashboard;
