import { Task } from './types';
import { addDays, setDay, setHours, setMinutes, isToday, isTomorrow, formatISO } from 'date-fns';

export function parseTaskFromString(input: string): Partial<Task> {
  const task: Partial<Task> = {};

  const tagRegex = /#(\w+)/g;
  const priorityRegex = /p([1-4])/;
  const estimateRegex = /(\d+)(m|h)/;
  const dueDateRegex = /(today|tomorrow|mon|tue|wed|thu|fri|sat|sun)(?:\s+(\d{1,2})(?:([ap])m)?)?/i;

  let remainingInput = input;

  // Extract tags
  task.tags = [];
  let match;
  while ((match = tagRegex.exec(remainingInput)) !== null) {
    task.tags.push(match[1]);
  }
  remainingInput = remainingInput.replace(tagRegex, '').trim();

  // Extract priority
  const priorityMatch = remainingInput.match(priorityRegex);
  if (priorityMatch) {
    task.priority = `P${priorityMatch[1]}` as Task['priority'];
    remainingInput = remainingInput.replace(priorityRegex, '').trim();
  }

  // Extract estimate
  const estimateMatch = remainingInput.match(estimateRegex);
  if (estimateMatch) {
    const value = parseInt(estimateMatch[1], 10);
    const unit = estimateMatch[2];
    task.estimateMin = unit === 'h' ? value * 60 : value;
    remainingInput = remainingInput.replace(estimateRegex, '').trim();
  }

  // Extract due date
  const dueDateMatch = remainingInput.match(dueDateRegex);
  if (dueDateMatch) {
    const dayKeyword = dueDateMatch[1].toLowerCase();
    let date = new Date();

    if (dayKeyword === 'today') {
      // date is already today
    } else if (dayKeyword === 'tomorrow') {
      date = addDays(date, 1);
    } else {
      // Day of week (mon, tue, etc.)
      const daysOfWeek = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];
      const targetDay = daysOfWeek.indexOf(dayKeyword.substring(0, 3));
      if (targetDay !== -1) {
        date = setDay(date, targetDay, { weekStartsOn: 0 }); // Sunday is 0
        // If the target day is in the past, set it to next week
        if (date.getTime() < new Date().getTime() && !isToday(date)) {
          date = addDays(date, 7);
        }
      }
    }

    // Parse time (e.g., 5pm, 9am)
    const timeValue = dueDateMatch[2] ? parseInt(dueDateMatch[2], 10) : null;
    const ampm = dueDateMatch[3] ? dueDateMatch[3].toLowerCase() : null;

    if (timeValue !== null) {
      let hours = timeValue;
      if (ampm === 'pm' && hours < 12) hours += 12;
      if (ampm === 'am' && hours === 12) hours = 0; // 12am is 0 hours

      date = setHours(date, hours);
      date = setMinutes(date, 0); // Default to 0 minutes
    } else {
      // If no time specified, set to end of day for due dates
      date = setHours(date, 23);
      date = setMinutes(date, 59);
    }

    task.due = formatISO(date);
    remainingInput = remainingInput.replace(dueDateRegex, '').trim();
  }

  // The rest is the title
  task.title = remainingInput;

  return task;
}
