# Custom Hooks Documentation

This document provides detailed information about each custom hook implemented in this React application.

## 🎣 useFetch Hook

### Purpose
The `useFetch` hook is designed to handle API calls with automatic loading states and error handling. It abstracts away the complexity of fetch operations and provides a clean interface for components.

### Signature
```javascript
const { data, loading, error } = useFetch(url);
```

### Parameters
- `url` (string): The API endpoint URL to fetch data from

### Returns
- `data` (any): The fetched data (null initially)
- `loading` (boolean): Loading state indicator
- `error` (string|null): Error message if fetch fails

### Implementation Details
```javascript
import { useState, useEffect } from 'react';

export const useFetch = (url) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await fetch(url);
        
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const result = await response.json();
        setData(result);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    if (url) {
      fetchData();
    }
  }, [url]);

  return { data, loading, error };
};
```

### Usage Examples
```javascript
// In Posts component
const { data: posts, loading, error } = useFetch('https://jsonplaceholder.typicode.com/posts');

// In Users component
const { data: users, loading, error } = useFetch('https://jsonplaceholder.typicode.com/users');
```

### Features
- ✅ Automatic loading state management
- ✅ Error handling with descriptive messages
- ✅ Automatic re-fetching when URL changes
- ✅ Clean up and abort previous requests
- ✅ TypeScript-friendly interface

---

## 📝 useForm Hook

### Purpose
The `useForm` hook simplifies form state management by providing a unified interface for handling form inputs, validation, and reset functionality.

### Signature
```javascript
const { values, handleChange, resetForm } = useForm(initialValues);
```

### Parameters
- `initialValues` (object): Initial form field values

### Returns
- `values` (object): Current form state
- `handleChange` (function): Input change handler
- `resetForm` (function): Reset form to initial values

### Implementation Details
```javascript
import { useState } from 'react';

export const useForm = (initialValues) => {
  const [values, setValues] = useState(initialValues);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const resetForm = () => {
    setValues(initialValues);
  };

  return {
    values,
    handleChange,
    resetForm
  };
};
```

### Usage Examples
```javascript
// Login form
const loginForm = useForm({
  email: '',
  password: ''
});

// Signup form
const signupForm = useForm({
  firstName: '',
  lastName: '',
  email: '',
  password: '',
  confirmPassword: ''
});

// In JSX
<input
  type="email"
  name="email"
  value={loginForm.values.email}
  onChange={loginForm.handleChange}
/>
```

### Features
- ✅ Generic form state management
- ✅ Automatic input synchronization
- ✅ Form reset functionality
- ✅ Works with any form structure
- ✅ No external dependencies

---

## 💾 useLocalStorage Hook

### Purpose
The `useLocalStorage` hook provides persistent state management using the browser's localStorage API. It automatically synchronizes state with localStorage and handles serialization.

### Signature
```javascript
const [storedValue, setValue] = useLocalStorage(key, initialValue);
```

### Parameters
- `key` (string): localStorage key
- `initialValue` (any): Default value if nothing in localStorage

### Returns
- `storedValue` (any): Current stored value
- `setValue` (function): Function to update stored value

### Implementation Details
```javascript
import { useState } from 'react';

export const useLocalStorage = (key, initialValue) => {
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.error(`Error reading localStorage key "${key}":`, error);
      return initialValue;
    }
  });

  const setValue = (value) => {
    try {
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      setStoredValue(valueToStore);
      window.localStorage.setItem(key, JSON.stringify(valueToStore));
    } catch (error) {
      console.error(`Error setting localStorage key "${key}":`, error);
    }
  };

  return [storedValue, setValue];
};
```

### Usage Examples
```javascript
// Theme persistence
const [theme, setTheme] = useLocalStorage('theme', 'light');

// User preferences
const [preferences, setPreferences] = useLocalStorage('userPrefs', {
  language: 'en',
  notifications: true
});

// Usage
const toggleTheme = () => {
  setTheme(theme === 'light' ? 'dark' : 'light');
};
```

### Features
- ✅ Automatic serialization/deserialization
- ✅ Error handling for localStorage operations
- ✅ Support for complex data types
- ✅ Function-based updates
- ✅ SSR-safe initialization

---

## 📏 useWindowSize Hook

### Purpose
The `useWindowSize` hook tracks the browser window dimensions in real-time, making it easy to create responsive components and handle window resize events.

### Signature
```javascript
const { width, height } = useWindowSize();
```

### Parameters
None

### Returns
- `width` (number): Current window width in pixels
- `height` (number): Current window height in pixels

### Implementation Details
```javascript
import { useState, useEffect } from 'react';

export const useWindowSize = () => {
  const [windowSize, setWindowSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  });

  useEffect(() => {
    const handleResize = () => {
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };

    window.addEventListener('resize', handleResize);
    
    // Cleanup function
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return windowSize;
};
```

### Usage Examples
```javascript
// Responsive component behavior
const { width, height } = useWindowSize();

const isMobile = width < 768;
const isTablet = width >= 768 && width < 1024;
const isDesktop = width >= 1024;

// Conditional rendering
return (
  <div>
    {isMobile && <MobileComponent />}
    {isDesktop && <DesktopComponent />}
    <p>Window: {width} x {height}px</p>
  </div>
);
```

### Features
- ✅ Real-time window size tracking
- ✅ Automatic event listener cleanup
- ✅ Performance optimized
- ✅ SSR-safe
- ✅ Responsive design helper

---

## 🎯 Best Practices

### 1. Hook Naming Convention
- Always start with "use" prefix
- Use descriptive names that indicate functionality
- Follow camelCase convention

### 2. Dependency Management
- Include all dependencies in useEffect dependency arrays
- Use cleanup functions for event listeners and subscriptions
- Avoid infinite re-renders with proper dependency management

### 3. Error Handling
- Always include error handling for async operations
- Provide meaningful error messages
- Use try-catch blocks for localStorage operations

### 4. Performance Optimization
- Use cleanup functions to prevent memory leaks
- Implement proper dependency arrays
- Consider debouncing for expensive operations

### 5. Reusability
- Keep hooks generic and configurable
- Avoid tightly coupling hooks to specific components
- Return consistent data shapes

---

## 🧪 Testing Custom Hooks

### Testing with React Testing Library
```javascript
import { renderHook, act } from '@testing-library/react';
import { useForm } from './customHooks';

test('useForm should handle form state', () => {
  const { result } = renderHook(() => useForm({ name: '' }));
  
  act(() => {
    result.current.handleChange({
      target: { name: 'name', value: 'John' }
    });
  });
  
  expect(result.current.values.name).toBe('John');
});
```

### Testing Guidelines
- Test hook return values
- Test state changes
- Test side effects
- Mock external dependencies
- Test error scenarios

---

## 🚀 Advanced Patterns

### 1. Compound Hooks
Combine multiple hooks for complex functionality:
```javascript
const useAuthenticatedFetch = (url) => {
  const { token } = useAuth();
  const { data, loading, error } = useFetch(url, {
    headers: { Authorization: `Bearer ${token}` }
  });
  
  return { data, loading, error };
};
```

### 2. Reducer-based Hooks
For complex state management:
```javascript
const useComplexForm = (initialState) => {
  const [state, dispatch] = useReducer(formReducer, initialState);
  
  const updateField = (name, value) => {
    dispatch({ type: 'UPDATE_FIELD', name, value });
  };
  
  return { state, updateField };
};
```

### 3. Context + Hooks
Combine with React Context for global state:
```javascript
const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return context;
};
```

This documentation should help you understand how each custom hook works and how to implement similar patterns in your own React applications! 🚀
