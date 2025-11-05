import React from 'react';
import { useWindowSize } from '../hooks/customHooks';

const Home = () => {
  const { width, height } = useWindowSize();

  return (
    <div className="page">
      <h1>Welcome to Custom Hooks Demo</h1>
      <p>This React application demonstrates the power of custom hooks by reusing logic across multiple components.</p>
      
      <div className="grid">
        <div className="card">
          <h3>🎣 useFetch Hook</h3>
          <p>Handles API calls with loading states and error handling. Used in Posts and Users pages.</p>
        </div>
        
        <div className="card">
          <h3>📝 useForm Hook</h3>
          <p>Manages form state and provides handlers for form inputs. Used in Login and Signup forms.</p>
        </div>
        
        <div className="card">
          <h3>💾 useLocalStorage Hook</h3>
          <p>Persists state in browser's localStorage. Used for theme toggle functionality.</p>
        </div>
        
        <div className="card">
          <h3>📏 useWindowSize Hook</h3>
          <p>Tracks window dimensions in real-time. Currently showing: {width} x {height}px</p>
          <p><strong>View Type:</strong> {width < 768 ? 'Mobile View 📱' : 'Desktop View 🖥️'}</p>
        </div>
      </div>

      <div className="card" style={{ marginTop: '2rem' }}>
        <h3>🎯 Learning Outcomes</h3>
        <ul style={{ paddingLeft: '2rem', lineHeight: '1.6' }}>
          <li>Extract reusable logic into custom hooks</li>
          <li>Handle API calls, forms, local storage, and window events with hooks</li>
          <li>Write clean, maintainable, reusable React code</li>
          <li>Understand how hooks make components smaller and focused</li>
        </ul>
      </div>
    </div>
  );
};

export default Home;
