import { useState, useEffect } from 'react';
import { useAppStore } from '../../stores/appStore';
import { requestNotificationPermission, showNotification } from '../../lib/notifications';

export function Pomodoro() {
  const { settings, addFocusSession } = useAppStore();
  const [timer, setTimer] = useState(settings.pomodoro.focusMin * 60);
  const [isActive, setIsActive] = useState(false);
  const [isBreak, setIsBreak] = useState(false);
  const [cycle, setCycle] = useState(1);

  const currentSessionType = isBreak ? 'Break' : 'Focus';

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;

    if (isActive && timer > 0) {
      interval = setInterval(() => {
        setTimer((timer) => timer - 1);
      }, 1000);
    } else if (timer === 0) {
      // Timer finished
      addFocusSession({
        id: `session-${Date.now()}`,
        startedAt: new Date().toISOString(),
        durationMin: isBreak ? settings.pomodoro.breakMin : settings.pomodoro.focusMin,
        type: isBreak ? 'break' : 'focus',
      });
      setIsActive(false);
      showNotification('Pomodoro Timer', `${currentSessionType} is over!`);

      if (!isBreak && cycle % settings.pomodoro.cyclesToLongBreak === 0) {
        // Long break
        setIsBreak(true);
        setTimer(settings.pomodoro.longBreakMin * 60);
        setCycle(1); // Reset cycle for long break
      } else {
        // Regular break or next focus
        setIsBreak(!isBreak);
        setTimer((!isBreak ? settings.pomodoro.breakMin : settings.pomodoro.focusMin) * 60);
        if (isBreak) setCycle(cycle + 1); // Increment cycle only after a break
      }

      if (settings.pomodoro.autoStartNext) {
        setIsActive(true);
      }
    }

    return () => {
      if (interval) {
        clearInterval(interval);
      }
    };
  }, [isActive, timer, addFocusSession, isBreak, cycle, settings.pomodoro, currentSessionType]);

  const toggle = () => {
    setIsActive(!isActive);
  };

  const reset = () => {
    setIsActive(false);
    setIsBreak(false);
    setCycle(1);
    setTimer(settings.pomodoro.focusMin * 60);
  };

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="bg-white dark:bg-gray-800 p-4 rounded-card shadow-md text-center">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold">{currentSessionType}</h2>
        <button onClick={requestNotificationPermission} className="text-xs text-muted">Enable Notifications</button>
      </div>
      <div className="text-6xl font-bold mb-4">{formatTime(timer)}</div>
      <div className="flex justify-center gap-4">
        <button onClick={toggle} className="bg-primary text-white px-4 py-2 rounded-input hover:bg-primary-hover">
          {isActive ? 'Pause' : 'Start'}
        </button>
        <button onClick={reset} className="px-4 py-2 rounded-input">
          Reset
        </button>
      </div>
    </div>
  );
}