import { create } from 'zustand';
import { Task, TimeBlock, Settings, FocusSession } from '../lib/types';
import { saveState } from '../services/StorageService';
import { intervalToDuration, isWithinInterval, parseISO } from 'date-fns';

interface AppState {
  tasks: Task[];
  timeBlocks: TimeBlock[];
  focusSessions: FocusSession[];
  settings: Settings;
  isAddTaskModalOpen: boolean;
  isEditTaskModalOpen: boolean;
  isCommandPaletteOpen: boolean;
  editingTask: Task | null;
  openAddTaskModal: () => void;
  closeAddTaskModal: () => void;
  openEditTaskModal: (task: Task) => void;
  closeEditTaskModal: () => void;
  openCommandPalette: () => void;
  closeCommandPalette: () => void;
  addTask: (task: Task) => void;
  updateTask: (task: Task) => void;
  deleteTask: (taskId: string) => void;
  addTimeBlock: (block: TimeBlock) => void;
  updateTimeBlock: (block: TimeBlock) => void;
  addFocusSession: (session: FocusSession) => void;
  setSettings: (settings: Settings) => void;
}

const checkConflict = (newBlock: TimeBlock, existingBlocks: TimeBlock[]): boolean => {
  const newStart = parseISO(newBlock.start);
  const newEnd = parseISO(newBlock.end);

  for (const existingBlock of existingBlocks) {
    // Skip checking against itself during update
    if (existingBlock.id === newBlock.id) continue;

    const existingStart = parseISO(existingBlock.start);
    const existingEnd = parseISO(existingBlock.end);

    const overlap = 
      isWithinInterval(newStart, { start: existingStart, end: existingEnd }) ||
      isWithinInterval(newEnd, { start: existingStart, end: existingEnd }) ||
      isWithinInterval(existingStart, { start: newStart, end: newEnd }) ||
      isWithinInterval(existingEnd, { start: newStart, end: newEnd });

    if (overlap) return true;
  }
  return false;
};

export const useAppStore = create<AppState>((set, get) => ({
  tasks: [],
  timeBlocks: [],
  focusSessions: [],
  settings: {
    theme: 'system',
    pomodoro: {
      focusMin: 25,
      breakMin: 5,
      longBreakMin: 15,
      cyclesToLongBreak: 4,
      autoStartNext: false,
      sound: false,
    },
  },
  isAddTaskModalOpen: false,
  isEditTaskModalOpen: false,
  isCommandPaletteOpen: false,
  editingTask: null,
  openAddTaskModal: () => set({ isAddTaskModalOpen: true }),
  closeAddTaskModal: () => set({ isAddTaskModalOpen: false }),
  openEditTaskModal: (task) => set({ isEditTaskModalOpen: true, editingTask: task }),
  closeEditTaskModal: () => set({ isEditTaskModalOpen: false, editingTask: null }),
  openCommandPalette: () => set({ isCommandPaletteOpen: true }),
  closeCommandPalette: () => set({ isCommandPaletteOpen: false }),
  addTask: (task) => set((state) => ({ tasks: [...state.tasks, task] })),
  updateTask: (updatedTask) =>
    set((state) => ({
      tasks: state.tasks.map((task) =>
        task.id === updatedTask.id ? updatedTask : task
      ),
    })),
  deleteTask: (taskId) =>
    set((state) => ({ tasks: state.tasks.filter((task) => task.id !== taskId) })),
  addTimeBlock: (block) => {
    if (checkConflict(block, get().timeBlocks)) {
      alert('Conflict detected! This time slot overlaps with an existing block.');
      return;
    }
    set((state) => ({ timeBlocks: [...state.timeBlocks, block] }));
  },
  updateTimeBlock: (updatedBlock) => {
    if (checkConflict(updatedBlock, get().timeBlocks)) {
      alert('Conflict detected! This time slot overlaps with an existing block.');
      return;
    }
    set((state) => ({
      timeBlocks: state.timeBlocks.map((block) =>
        block.id === updatedBlock.id ? updatedBlock : block
      ),
    }));
  },
  addFocusSession: (session) => set((state) => ({ focusSessions: [...state.focusSessions, session] })),
  setSettings: (newSettings) => set({ settings: newSettings }),
}));

useAppStore.subscribe(saveState);
