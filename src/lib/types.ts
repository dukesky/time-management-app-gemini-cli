export type Task = {
  id: string;
  title: string;
  notes?: string;
  project?: string;
  priority: 'P1' | 'P2' | 'P3' | 'P4';
  estimateMin?: number;
  due?: string; // ISO
  tags: string[];
  status: 'todo' | 'in-progress' | 'done';
  createdAt: string; // ISO
  updatedAt: string; // ISO
};

export type TimeBlock = {
  id: string;
  taskId?: string; // if linked to a task
  title: string; // if free-form focus session
  start: string; // ISO
  end: string; // ISO
};

export type FocusSession = {
  id: string;
  startedAt: string; // ISO
  durationMin: number;
  type: 'focus' | 'break';
  taskId?: string;
};

export type Settings = {
  theme: 'light' | 'dark' | 'system';
  pomodoro: {
    focusMin: number;
    breakMin: number;
    longBreakMin: number;
    cyclesToLongBreak: number;
    autoStartNext: boolean;
    sound: boolean;
  };
};
