import { useEffect, useState } from 'react';
import Card from '../../components/Card';
import { watchCollection } from '../../firebase/services';

const LeaderboardPage = () => {
  const [users, setUsers] = useState([]);

  useEffect(() => watchCollection('users', setUsers), []);

  const sorted = users.filter((u) => u.role === 'student').sort((a, b) => b.points - a.points);

  return (
    <Card title="Student Leaderboard">
      <ul className="space-y-2">
        {sorted.map((user, index) => (
          <li key={user.id} className="flex items-center justify-between rounded-lg bg-slate-50 px-4 py-2 dark:bg-slate-700">
            <span>{index + 1}. {user.name} ({user.class})</span>
            <strong>{user.points} pts</strong>
          </li>
        ))}
      </ul>
    </Card>
  );
};

export default LeaderboardPage;
