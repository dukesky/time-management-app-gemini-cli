import { useState } from 'react';
import { Task } from '../../lib/types';
import { useAppStore } from '../../stores/appStore';

interface TaskItemProps {
  task: Task;
}

export function TaskItem({ task }: TaskItemProps) {
  const { deleteTask, openEditTaskModal, updateTask } = useAppStore();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleStatusChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newStatus = e.target.checked ? 'done' : 'todo';
    updateTask({
      ...task,
      status: newStatus,
      updatedAt: new Date().toISOString(),
    });
  };

  return (
    <div className="grid grid-cols-12 gap-4 items-center p-2 border-b hover:bg-gray-100 dark:hover:bg-gray-700 relative">
      <div className="col-span-1">
        <input
          type="checkbox"
          checked={task.status === 'done'}
          onChange={handleStatusChange}
          className="form-checkbox h-5 w-5 text-primary"
        />
      </div>
      <div className={`col-span-5 ${task.status === 'done' ? 'line-through text-muted' : ''}`}>{task.title}</div>
      <div className="col-span-2">
        {task.tags.map(tag => <span key={tag} className="bg-gray-200 dark:bg-gray-600 text-xs px-2 py-1 rounded-full mr-1">{tag}</span>)}
      </div>
      <div className="col-span-2">{task.due ? new Date(task.due).toLocaleDateString() : 'N/A'}</div>
      <div className="col-span-1">{task.estimateMin ? `${task.estimateMin}m` : '-'}</div>
      <div className="col-span-1">
        <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-muted">...</button>
        {isMenuOpen && (
          <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-md shadow-lg z-10">
            <a href="#" onClick={() => { openEditTaskModal(task); setIsMenuOpen(false); }} className="block px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700">Edit</a>
            <a href="#" onClick={() => deleteTask(task.id)} className="block px-4 py-2 text-sm text-red-600 hover:bg-gray-100 dark:hover:bg-gray-700">Delete</a>
          </div>
        )}
      </div>
    </div>
  );
}