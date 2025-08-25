import { useState, useEffect } from 'react';
import { useAppStore } from '../../stores/appStore';
import { Task } from '../../lib/types';

export function EditTaskModal() {
  const { updateTask, closeEditTaskModal, editingTask } = useAppStore();
  const [title, setTitle] = useState('');

  useEffect(() => {
    if (editingTask) {
      setTitle(editingTask.title);
    }
  }, [editingTask]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !editingTask) return;

    const updatedTask: Task = {
      ...editingTask,
      title,
      updatedAt: new Date().toISOString(),
    };

    updateTask(updatedTask);
    closeEditTaskModal();
  };

  if (!editingTask) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center" role="dialog" aria-modal="true">
      <div className="bg-white dark:bg-gray-800 p-6 rounded-card shadow-lg w-full max-w-md">
        <h2 className="text-2xl font-bold mb-4">Edit Task</h2>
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
            <button type="button" onClick={closeEditTaskModal} className="px-4 py-2 rounded-input">
              Cancel
            </button>
            <button type="submit" className="bg-primary text-white px-4 py-2 rounded-input hover:bg-primary-hover">
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}