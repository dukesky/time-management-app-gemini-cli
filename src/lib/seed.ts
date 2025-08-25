import { useAppStore } from '../stores/appStore';
import { Task, TimeBlock, Settings } from './types';

const seedData = {
  tasks: [
    {
      id: 't1',
      title: 'Plan Q3 roadmap',
      project: 'Work',
      priority: 'P1',
      estimateMin: 60,
      due: '2025-08-30T17:00:00Z',
      tags: ['planning'],
      status: 'todo',
      createdAt: '2025-08-20T10:00:00Z',
      updatedAt: '2025-08-20T10:00:00Z',
    },
    {
      id: 't2',
      title: 'Grocery run',
      project: 'Home',
      priority: 'P3',
      estimateMin: 45,
      tags: ['errand'],
      status: 'todo',
      createdAt: '2025-08-20T10:05:00Z',
      updatedAt: '2025-08-20T10:05:00Z',
    },
    {
      id: 't3',
      title: 'Write proposal draft',
      project: 'Work',
      priority: 'P2',
      estimateMin: 90,
      tags: ['writing'],
      status: 'in-progress',
      createdAt: '2025-08-21T09:00:00Z',
      updatedAt: '2025-08-21T09:30:00Z',
    },
  ] as Task[],
  blocks: [
    {
      id: 'b1',
      taskId: 't3',
      title: '',
      start: '2025-08-24T16:00:00Z',
      end: '2025-08-24T17:30:00Z',
    },
    {
      id: 'b2',
      title: 'Deep focus',
      start: '2025-08-25T15:00:00Z',
      end: '2025-08-25T16:00:00Z',
    },
  ] as TimeBlock[],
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
  } as Settings,
};

export function seedStore() {
  useAppStore.setState({
    tasks: seedData.tasks,
    timeBlocks: seedData.blocks,
    settings: seedData.settings,
  });
}
