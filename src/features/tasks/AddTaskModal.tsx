import { useState } from 'react';
import { useAppStore } from '../../stores/appStore';
import { Task } from '../../lib/types';

export function AddTaskModal() {
  const { addTask, closeAddTaskModal } = useAppStore();
  const [title, setTitle] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    const newTask: Task = {
      id: `task-${Date.now()}`,
      title,
      priority: 'P4',
      status: 'todo',
      tags: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    addTask(newTask);
    closeAddTaskModal();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center" role="dialog" aria-modal="true">
      <div className="bg-white dark:bg-gray-800 p-6 rounded-card shadow-lg w-full max-w-md">
        <h2 className="text-2xl font-bold mb-4">Add New Task</h2>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Task title..."
            className="w-full p-2 border rounded-input mb-4 bg-transparent"
            autoFocus
          />
          <div className="flex justify-end gap-4">
            <button type="button" onClick={closeAddTaskModal} className="px-4 py-2 rounded-input">
              Cancel
            </button>
            <button type="submit" className="bg-primary text-white px-4 py-2 rounded-input hover:bg-primary-hover">
              Add Task
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}