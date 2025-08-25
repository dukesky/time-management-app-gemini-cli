import { useEffect, useState } from 'react';
import { useAppStore } from '../../stores/appStore';
import { parseTaskFromString } from '../../lib/parser';
import { Task } from '../../lib/types';

export function CommandPalette() {
  const { closeCommandPalette, addTask } = useAppStore();
  const [inputValue, setInputValue] = useState('');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeCommandPalette();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [closeCommandPalette]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && inputValue.trim()) {
      const parsed = parseTaskFromString(inputValue);

      const newTask: Task = {
        id: `task-${Date.now()}`,
        title: parsed.title || 'Untitled Task',
        priority: parsed.priority || 'P4',
        status: 'todo',
        tags: parsed.tags || [],
        estimateMin: parsed.estimateMin,
        due: parsed.due,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      addTask(newTask);
      closeCommandPalette();
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-start justify-center pt-20" role="dialog" aria-modal="true">
      <div className="bg-white dark:bg-gray-800 p-4 rounded-card shadow-lg w-full max-w-xl">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder='e.g., "Pay bills #home p2 30m tomorrow 5pm"'
          className="w-full p-2 border rounded-input mb-4 bg-transparent"
          autoFocus
        />
        {/* Search results and commands will go here */}
      </div>
    </div>
  );
}