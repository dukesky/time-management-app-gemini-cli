import { useEffect, useState } from 'react';
import './App.css';
import { TaskList } from './features/tasks/TaskList';
// import { Calendar } from './features/calendar/Calendar';
// import { Pomodoro } from './features/focus/Pomodoro';
// import { Analytics } from './features/analytics/Analytics';
// import { SettingsPanel } from './features/settings/SettingsPanel';
import { AddTaskModal } from './features/tasks/AddTaskModal';
import { EditTaskModal } from './features/tasks/EditTaskModal';
import { CommandPalette } from './features/tasks/CommandPalette';
import { useAppStore } from './stores/appStore';
import { exportState, importState } from './services/StorageService';

function App() {
  const { isAddTaskModalOpen, isEditTaskModalOpen, isCommandPaletteOpen, openCommandPalette } = useAppStore();
  const [view, setView] = useState('dashboard'); // Default to dashboard

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        openCommandPalette();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [openCommandPalette]);

  const handleImport = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      importState(file);
    }
  };

  const renderContent = () => {
    switch (view) {
      case 'dashboard':
        return (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <TaskList />
            {/* <div className="flex flex-col gap-4">
              <Calendar />
              <Pomodoro />
            </div> */}
          </div>
        );
      case 'analytics':
        return null; // <Analytics />;
      case 'settings':
        return null; // <SettingsPanel />;
      default:
        return null;
    }
  };

  return (
    <div className="bg-surface-light dark:bg-surface-dark text-black dark:text-white min-h-screen font-sans flex flex-col">
      {/* Top App Bar (Desktop) */}
      <header className="bg-primary text-white p-4 shadow-md hidden lg:flex justify-between items-center">
        <h1 className="text-xl font-bold">Time Management App</h1>
        <nav className="flex items-center gap-4">
          <button onClick={() => setView('dashboard')} className={`px-3 py-1 rounded-input ${view === 'dashboard' ? 'bg-primary-hover' : ''}`}>Dashboard</button>
          {/* <button onClick={() => setView('analytics')} className={`px-3 py-1 rounded-input ${view === 'analytics' ? 'bg-primary-hover' : ''}`}>Analytics</button>
          <button onClick={() => setView('settings')} className={`px-3 py-1 rounded-input ${view === 'settings' ? 'bg-primary-hover' : ''}`}>Settings</button> */}
          <button onClick={exportState} className="px-3 py-1 rounded-input">Export</button>
          <label className="px-3 py-1 rounded-input cursor-pointer">
            Import
            <input type="file" accept=".json" className="hidden" onChange={handleImport} />
          </label>
        </nav>
      </header>

      {/* Main Content */}
      <main className="p-4 flex-grow pb-16 lg:pb-4">
        {renderContent()}
      </main>

      {/* Bottom Nav Bar (Mobile) */}
      <nav className="fixed bottom-0 left-0 right-0 bg-primary text-white p-2 shadow-lg flex justify-around lg:hidden z-40">
        <button onClick={() => setView('dashboard')} className={`flex-1 py-2 rounded-input ${view === 'dashboard' ? 'bg-primary-hover' : ''}`}>Dashboard</button>
        {/* <button onClick={() => setView('analytics')} className={`flex-1 py-2 rounded-input ${view === 'analytics' ? 'bg-primary-hover' : ''}`}>Analytics</button>
        <button onClick={() => setView('settings')} className={`flex-1 py-2 rounded-input ${view === 'settings' ? 'bg-primary-hover' : ''}`}>Settings</button> */}
      </nav>

      {isAddTaskModalOpen && <AddTaskModal />}
      {isEditTaskModalOpen && <EditTaskModal />}
      {isCommandPaletteOpen && <CommandPalette />}
    </div>
  );
}

export default App;