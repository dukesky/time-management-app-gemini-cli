import { useAppStore } from '../../stores/appStore';

export function SettingsPanel() {
  const { settings } = useAppStore();
  const setSettings = useAppStore((state) => state.setSettings); // Need to add this action to store

  const handlePomodoroChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setSettings({
      ...settings,
      pomodoro: {
        ...settings.pomodoro,
        [name]: type === 'checkbox' ? checked : Number(value),
      },
    });
  };

  return (
    <div className="bg-white dark:bg-gray-800 p-4 rounded-card shadow-md">
      <h2 className="text-2xl font-bold mb-4">Settings</h2>

      <div className="mb-6">
        <h3 className="text-xl font-semibold mb-2">Pomodoro Timer</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="focusMin" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Focus Duration (minutes)</label>
            <input
              type="number"
              id="focusMin"
              name="focusMin"
              value={settings.pomodoro.focusMin}
              onChange={handlePomodoroChange}
              className="w-full p-2 border rounded-input bg-transparent"
            />
          </div>
          <div>
            <label htmlFor="breakMin" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Break Duration (minutes)</label>
            <input
              type="number"
              id="breakMin"
              name="breakMin"
              value={settings.pomodoro.breakMin}
              onChange={handlePomodoroChange}
              className="w-full p-2 border rounded-input bg-transparent"
            />
          </div>
          <div>
            <label htmlFor="longBreakMin" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Long Break Duration (minutes)</label>
            <input
              type="number"
              id="longBreakMin"
              name="longBreakMin"
              value={settings.pomodoro.longBreakMin}
              onChange={handlePomodoroChange}
              className="w-full p-2 border rounded-input bg-transparent"
            />
          </div>
          <div>
            <label htmlFor="cyclesToLongBreak" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Cycles to Long Break</label>
            <input
              type="number"
              id="cyclesToLongBreak"
              name="cyclesToLongBreak"
              value={settings.pomodoro.cyclesToLongBreak}
              onChange={handlePomodoroChange}
              className="w-full p-2 border rounded-input bg-transparent"
            />
          </div>
          <div className="md:col-span-2 flex items-center">
            <input
              type="checkbox"
              id="autoStartNext"
              name="autoStartNext"
              checked={settings.pomodoro.autoStartNext}
              onChange={handlePomodoroChange}
              className="form-checkbox h-5 w-5 text-primary mr-2"
            />
            <label htmlFor="autoStartNext" className="text-sm font-medium text-gray-700 dark:text-gray-300">Auto-start next session</label>
          </div>
          <div className="md:col-span-2 flex items-center">
            <input
              type="checkbox"
              id="sound"
              name="sound"
              checked={settings.pomodoro.sound}
              onChange={handlePomodoroChange}
              className="form-checkbox h-5 w-5 text-primary mr-2"
            />
            <label htmlFor="sound" className="text-sm font-medium text-gray-700 dark:text-gray-300">Play sound at end of session</label>
          </div>
        </div>
      </div>
    </div>
  );
}