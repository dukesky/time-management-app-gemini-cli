import { useState } from 'react';
import { useAppStore } from '../../stores/appStore';
import { TaskItem } from './TaskItem';

export function TaskList() {
  const tasks = useAppStore((state) => state.tasks);
  const openAddTaskModal = useAppStore((state) => state.openAddTaskModal);
  const [searchTerm, setSearchTerm] = useState('');

  const filteredTasks = tasks.filter((task) => {
    const lowerCaseSearchTerm = searchTerm.toLowerCase();
    return (
      task.title.toLowerCase().includes(lowerCaseSearchTerm) ||
      task.tags.some((tag) => tag.toLowerCase().includes(lowerCaseSearchTerm)) ||
      task.project?.toLowerCase().includes(lowerCaseSearchTerm) ||
      task.priority.toLowerCase().includes(lowerCaseSearchTerm)
    );
  });

  return (
    <div className="bg-white dark:bg-gray-800 p-4 rounded-card shadow-md">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold">Tasks</h2>
        <button
          onClick={openAddTaskModal}
          className="bg-primary text-white px-4 py-2 rounded-input hover:bg-primary-hover"
        >
          Add Task
        </button>
      </div>
      <input
        type="text"
        placeholder="Search tasks..."
        className="w-full p-2 border rounded-input mb-4 bg-transparent"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />
      <div className="grid grid-cols-12 gap-4 text-muted font-bold border-b pb-2 mb-2">
        <div className="col-span-1"></div>
        <div className="col-span-5">Title</div>
        <div className="col-span-2">Tags</div>
        <div className="col-span-2">Due Date</div>
        <div className="col-span-1">Estimate</div>
        <div className="col-span-1"></div>
      </div>
      <div>
        {filteredTasks.map((task) => (
          <TaskItem key={task.id} task={task} />
        ))}
        {filteredTasks.length === 0 && (
          <p className="text-center text-muted py-4">No tasks found. Try adjusting your search or add a new task!</p>
        )}
      </div>
    </div>
  );
}