import { describe, it, expect } from 'vitest';
import { parseTaskFromString } from './parser';

describe('parseTaskFromString', () => {
  it('should parse the title', () => {
    const result = parseTaskFromString('This is a task');
    expect(result.title).toBe('This is a task');
  });

  it('should parse tags', () => {
    const result = parseTaskFromString('This is a task #home #work');
    expect(result.tags).toEqual(['home', 'work']);
    expect(result.title).toBe('This is a task');
  });

  it('should parse priority', () => {
    const result = parseTaskFromString('This is a task p2');
    expect(result.priority).toBe('P2');
    expect(result.title).toBe('This is a task');
  });

  it('should parse estimate in minutes', () => {
    const result = parseTaskFromString('This is a task 30m');
    expect(result.estimateMin).toBe(30);
    expect(result.title).toBe('This is a task');
  });

  it('should parse estimate in hours', () => {
    const result = parseTaskFromString('This is a task 2h');
    expect(result.estimateMin).toBe(120);
    expect(result.title).toBe('This is a task');
  });

  it('should parse a complex string', () => {
    const result = parseTaskFromString('Pay bills #home p2 30m');
    expect(result.title).toBe('Pay bills');
    expect(result.tags).toEqual(['home']);
    expect(result.priority).toBe('P2');
    expect(result.estimateMin).toBe(30);
  });
});
