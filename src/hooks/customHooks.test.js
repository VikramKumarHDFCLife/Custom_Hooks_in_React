import { renderHook, act } from '@testing-library/react';
import { useForm, useLocalStorage, useWindowSize } from '../hooks/customHooks';

// Simple tests to demonstrate hook functionality

describe('Custom Hooks Tests', () => {
  
  // Test useForm hook
  test('useForm should handle form state correctly', () => {
    const initialValues = { name: '', email: '' };
    const { result } = renderHook(() => useForm(initialValues));

    // Initial state
    expect(result.current.values).toEqual(initialValues);

    // Simulate form input change
    act(() => {
      result.current.handleChange({
        target: { name: 'name', value: 'John Doe' }
      });
    });

    expect(result.current.values.name).toBe('John Doe');

    // Test reset functionality
    act(() => {
      result.current.resetForm();
    });

    expect(result.current.values).toEqual(initialValues);
  });

  // Test useLocalStorage hook
  test('useLocalStorage should persist data', () => {
    const { result } = renderHook(() => useLocalStorage('test-key', 'initial'));

    // Initial value
    expect(result.current[0]).toBe('initial');

    // Set new value
    act(() => {
      result.current[1]('new value');
    });

    expect(result.current[0]).toBe('new value');
    expect(localStorage.getItem('test-key')).toBe('"new value"');
  });

  // Test useWindowSize hook
  test('useWindowSize should return current window dimensions', () => {
    const { result } = renderHook(() => useWindowSize());

    expect(result.current).toHaveProperty('width');
    expect(result.current).toHaveProperty('height');
    expect(typeof result.current.width).toBe('number');
    expect(typeof result.current.height).toBe('number');
  });

});
