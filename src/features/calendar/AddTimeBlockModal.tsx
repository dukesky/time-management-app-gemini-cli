import { useState } from 'react';
import { useAppStore } from '../../stores/appStore';
import { TimeBlock } from '../../lib/types';

interface AddTimeBlockModalProps {
  start: string;
  end: string;
  onClose: () => void;
}

export function AddTimeBlockModal({ start, end, onClose }: AddTimeBlockModalProps) {
  const { addTimeBlock, tasks } = useAppStore();
  const [title, setTitle] = useState('');
  const [selectedTaskId, setSelectedTaskId] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const newBlock: TimeBlock = {
      id: `block-${Date.now()}`,
      start,
      end,
    };

    if (selectedTaskId) {
      newBlock.taskId = selectedTaskId;
      newBlock.title = tasks.find(t => t.id === selectedTaskId)?.title || '';
    } else if (title.trim()) {
      newBlock.title = title.trim();
    } else {
      alert('Please enter a title or select a task.');
      return;
    }

    addTimeBlock(newBlock);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50" role="dialog" aria-modal="true">
      <div className="bg-white dark:bg-gray-800 p-6 rounded-card shadow-lg w-full max-w-md">
        <h2 className="text-2xl font-bold mb-4">Add Time Block</h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label htmlFor="task-select" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Link to Task (Optional)</label>
            <select
              id="task-select"
              value={selectedTaskId}
              onChange={(e) => {
                setSelectedTaskId(e.target.value);
                setTitle(''); // Clear title if task is selected
              }}
              className="w-full p-2 border rounded-input bg-transparent"
            >
              <option value="">-- Select a Task --</option>
              {tasks.filter(t => t.status !== 'done').map(task => (
                <option key={task.id} value={task.id}>{task.title}</option>
              ))}
            </select>
          </div>

          <div className="mb-4">
            <label htmlFor="title-input" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Or Enter Title for Focus Session</label>
            <input
              id="title-input"
              type="text"
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                setSelectedTaskId(''); // Clear selected task if title is entered
              }}
              placeholder="e.g., Deep work on project X"
              className="w-full p-2 border rounded-input bg-transparent"
              disabled={!!selectedTaskId}
            />
          </div>

          <div className="flex justify-end gap-4">
            <button type="button" onClick={onClose} className="px-4 py-2 rounded-input">
              Cancel
            </button>
            <button type="submit" className="bg-primary text-white px-4 py-2 rounded-input hover:bg-primary-hover">
              Add Block
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}