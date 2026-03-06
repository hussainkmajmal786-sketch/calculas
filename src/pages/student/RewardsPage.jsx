import { useEffect, useMemo, useState } from 'react';
import Card from '../../components/Card';
import { useAuth } from '../../firebase/AuthContext';
import { watchCollection } from '../../firebase/services';
import { getUnlockedBadges } from '../../utils/gamification';

const RewardsPage = () => {
  const { profile } = useAuth();
  const [badges, setBadges] = useState([]);

  useEffect(() => watchCollection('badges', setBadges), []);

  const unlocked = useMemo(() => getUnlockedBadges(profile.points, badges), [profile.points, badges]);

  return (
    <div className="grid gap-4 md:grid-cols-2">
      {badges.map((badge) => {
        const earned = unlocked.some((b) => b.id === badge.id);
        return (
          <Card key={badge.id} title={badge.name}>
            <p className="text-3xl">{badge.icon}</p>
            <p className="text-sm text-slate-500">Required points: {badge.requiredPoints}</p>
            <p className={`mt-2 text-sm font-semibold ${earned ? 'text-green-600' : 'text-slate-500'}`}>
              {earned ? 'Unlocked' : 'Locked'}
            </p>
          </Card>
        );
      })}
    </div>
  );
};

export default RewardsPage;
