import { useEffect, useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import Card from '../../components/Card';
import { useAuth } from '../../firebase/AuthContext';
import { submitTask, watchCollection } from '../../firebase/services';

const StudentTasksPage = () => {
  const { firebaseUser, profile } = useAuth();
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

  const assignedTasks = useMemo(
    () => tasks.filter((task) => task.targetClass === profile.class),
    [tasks, profile.class]
  );

  const completed = new Set(submissions.filter((sub) => sub.studentId === firebaseUser.uid).map((s) => s.taskId));

  const handleSubmit = async (task) => {
    if (completed.has(task.id)) return toast('Already submitted');
    await submitTask({ task, studentId: firebaseUser.uid });
    toast.success('Task submitted. Points added!');
  };

  return (
    <div className="grid gap-4 md:grid-cols-2">
      {assignedTasks.map((task) => (
        <Card key={task.id} title={task.title}>
          <p className="text-sm text-slate-500">{task.description}</p>
          <a className="mt-2 block text-sm text-ieee-blue underline" href={task.eventLink} target="_blank" rel="noreferrer">Event Link</a>
          <p className="mt-2 text-sm">Reward: {task.rewardPoints} points</p>
          <button
            className="mt-3 rounded-lg bg-ieee-blue px-4 py-2 text-sm font-semibold text-white disabled:bg-slate-400"
            disabled={completed.has(task.id)}
            onClick={() => handleSubmit(task)}
          >
            {completed.has(task.id) ? 'Completed' : 'Submit Completion'}
          </button>
        </Card>
      ))}
    </div>
  );
};

export default StudentTasksPage;
