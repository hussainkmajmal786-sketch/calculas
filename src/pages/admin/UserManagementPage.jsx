import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import Card from '../../components/Card';
import { removeUser, toggleBanUser, updateUserRole, watchCollection } from '../../firebase/services';

const UserManagementPage = () => {
  const [users, setUsers] = useState([]);

  useEffect(() => watchCollection('users', setUsers), []);

  return (
    <Card title="User Management">
      <div className="space-y-3">
        {users.map((user) => (
          <div key={user.id} className="rounded-lg border border-slate-200 p-3 dark:border-slate-600">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p>
                <strong>{user.name}</strong> ({user.email}) - {user.role}
              </p>
              <div className="flex gap-2">
                <select
                  className="rounded border px-2 py-1 text-sm"
                  value={user.role}
                  onChange={async (e) => {
                    await updateUserRole(user.id, e.target.value);
                    toast.success('Role updated');
                  }}
                >
                  <option value="student">student</option>
                  <option value="volunteer">volunteer</option>
                  <option value="admin">admin</option>
                </select>
                <button
                  className="rounded bg-yellow-500 px-2 py-1 text-xs font-semibold text-white"
                  onClick={async () => {
                    await toggleBanUser(user.id, !user.banned);
                    toast.success(user.banned ? 'User unbanned' : 'User banned');
                  }}
                >
                  {user.banned ? 'Unban' : 'Ban'}
                </button>
                <button
                  className="rounded bg-red-600 px-2 py-1 text-xs font-semibold text-white"
                  onClick={async () => {
                    await removeUser(user.id);
                    toast.success('User removed');
                  }}
                >
                  Remove
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
};

export default UserManagementPage;
