import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import Card from '../../components/Card';
import { upsertBadge, watchCollection } from '../../firebase/services';

const BadgeManagerPage = () => {
  const [badges, setBadges] = useState([]);
  const [form, setForm] = useState({ name: '', icon: '🏅', requiredPoints: 100 });

  useEffect(() => watchCollection('badges', setBadges), []);

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <Card title="Create / Edit Badge">
        <form
          className="grid gap-3"
          onSubmit={async (e) => {
            e.preventDefault();
            await upsertBadge({ ...form, requiredPoints: Number(form.requiredPoints) });
            toast.success('Badge saved');
            setForm({ name: '', icon: '🏅', requiredPoints: 100 });
          }}
        >
          <input className="rounded-lg border p-2" placeholder="Badge name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
          <input className="rounded-lg border p-2" placeholder="Icon" value={form.icon} onChange={(e) => setForm({ ...form, icon: e.target.value })} required />
          <input className="rounded-lg border p-2" type="number" placeholder="Required points" value={form.requiredPoints} onChange={(e) => setForm({ ...form, requiredPoints: e.target.value })} required />
          <button className="rounded-lg bg-ieee-blue py-2 font-semibold text-white">Save Badge</button>
        </form>
      </Card>
      <Card title="All Badges">
        <ul className="space-y-2">
          {badges.map((badge) => (
            <li key={badge.id} className="flex items-center justify-between rounded bg-slate-50 p-2 dark:bg-slate-700">
              <span>{badge.icon} {badge.name}</span>
              <strong>{badge.requiredPoints} pts</strong>
            </li>
          ))}
        </ul>
      </Card>
    </div>
  );
};

export default BadgeManagerPage;
