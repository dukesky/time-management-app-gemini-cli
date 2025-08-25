import '../../test/setup';
import { render, screen } from '@testing-library/react';
import { describe, it, expect, beforeAll } from 'vitest';
import { TaskList } from './TaskList';
import { useAppStore } from '../../stores/appStore';
import { seedStore } from '../../lib/seed';

describe('TaskList', () => {
  beforeAll(() => {
    seedStore();
  });

  it('should render the task list', () => {
    render(<TaskList />);
    expect(screen.getByText('Plan Q3 roadmap')).toBeInTheDocument();
    expect(screen.getByText('Grocery run')).toBeInTheDocument();
    expect(screen.getByText('Write proposal draft')).toBeInTheDocument();
  });
});
