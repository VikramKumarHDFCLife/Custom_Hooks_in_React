import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, NavLink } from 'react-router-dom';
import { useLocalStorage, useWindowSize } from './hooks/customHooks';
import Posts from './components/Posts';
import Users from './components/Users';
import AuthForms from './components/AuthForms';
import Home from './components/Home';

function App() {
  const [theme, setTheme] = useLocalStorage('theme', 'light');
  const { width, height } = useWindowSize();

  useEffect(() => {
    document.body.className = theme === 'dark' ? 'dark' : '';
  }, [theme]);

  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  };

  const getViewType = () => {
    return width < 768 ? 'Mobile View' : 'Desktop View';
  };

  return (
    <Router>
      <div className="App">
        <nav className="nav">
          <div className="nav-container">
            <ul className="nav-links">
              <li>
                <NavLink to="/" className={({ isActive }) => isActive ? 'active' : ''}>
                  🏠 Home
                </NavLink>
              </li>
              <li>
                <NavLink to="/posts" className={({ isActive }) => isActive ? 'active' : ''}>
                  📄 Posts
                </NavLink>
              </li>
              <li>
                <NavLink to="/users" className={({ isActive }) => isActive ? 'active' : ''}>
                  👤 Users
                </NavLink>
              </li>
              <li>
                <NavLink to="/auth" className={({ isActive }) => isActive ? 'active' : ''}>
                  🔑 Auth
                </NavLink>
              </li>
            </ul>
            <button className="theme-toggle" onClick={toggleTheme}>
              🎨 {theme === 'light' ? 'Dark' : 'Light'} Mode
            </button>
          </div>
        </nav>

        <div className="window-info">
          📏 {getViewType()} - {width} x {height}px
        </div>

        <div className="container">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/posts" element={<Posts />} />
            <Route path="/users" element={<Users />} />
            <Route path="/auth" element={<AuthForms />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
