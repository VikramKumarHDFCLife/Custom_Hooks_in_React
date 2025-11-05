import React, { useState } from 'react';
import { useForm } from '../hooks/customHooks';

const AuthForms = () => {
  const [activeTab, setActiveTab] = useState('login');
  
  // Login form using useForm hook
  const loginForm = useForm({
    email: '',
    password: ''
  });
  
  // Signup form using useForm hook
  const signupForm = useForm({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: ''
  });

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    alert(`Login attempt with:\nEmail: ${loginForm.values.email}\nPassword: ${loginForm.values.password}`);
    console.log('Login form values:', loginForm.values);
  };

  const handleSignupSubmit = (e) => {
    e.preventDefault();
    if (signupForm.values.password !== signupForm.values.confirmPassword) {
      alert('Passwords do not match!');
      return;
    }
    alert(`Signup attempt with:\nName: ${signupForm.values.firstName} ${signupForm.values.lastName}\nEmail: ${signupForm.values.email}`);
    console.log('Signup form values:', signupForm.values);
  };

  return (
    <div className="page">
      <h1>🔑 Authentication Forms</h1>
      <p>This page demonstrates the <code>useForm</code> custom hook managing form state for both login and signup forms.</p>

      <div className="form">
        <div className="form-tabs">
          <button 
            className={`form-tab ${activeTab === 'login' ? 'active' : ''}`}
            onClick={() => setActiveTab('login')}
          >
            Login
          </button>
          <button 
            className={`form-tab ${activeTab === 'signup' ? 'active' : ''}`}
            onClick={() => setActiveTab('signup')}
          >
            Signup
          </button>
        </div>

        {activeTab === 'login' ? (
          <form onSubmit={handleLoginSubmit}>
            <h2>Login</h2>
            
            <div className="form-group">
              <label htmlFor="email">Email:</label>
              <input
                type="email"
                id="email"
                name="email"
                value={loginForm.values.email}
                onChange={loginForm.handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="password">Password:</label>
              <input
                type="password"
                id="password"
                name="password"
                value={loginForm.values.password}
                onChange={loginForm.handleChange}
                required
              />
            </div>

            <button type="submit" className="btn">Login</button>
            <button type="button" className="btn btn-secondary" onClick={loginForm.resetForm}>
              Reset
            </button>
          </form>
        ) : (
          <form onSubmit={handleSignupSubmit}>
            <h2>Sign Up</h2>
            
            <div className="form-group">
              <label htmlFor="firstName">First Name:</label>
              <input
                type="text"
                id="firstName"
                name="firstName"
                value={signupForm.values.firstName}
                onChange={signupForm.handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="lastName">Last Name:</label>
              <input
                type="text"
                id="lastName"
                name="lastName"
                value={signupForm.values.lastName}
                onChange={signupForm.handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email:</label>
              <input
                type="email"
                id="email"
                name="email"
                value={signupForm.values.email}
                onChange={signupForm.handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="password">Password:</label>
              <input
                type="password"
                id="password"
                name="password"
                value={signupForm.values.password}
                onChange={signupForm.handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="confirmPassword">Confirm Password:</label>
              <input
                type="password"
                id="confirmPassword"
                name="confirmPassword"
                value={signupForm.values.confirmPassword}
                onChange={signupForm.handleChange}
                required
              />
            </div>

            <button type="submit" className="btn">Sign Up</button>
            <button type="button" className="btn btn-secondary" onClick={signupForm.resetForm}>
              Reset
            </button>
          </form>
        )}
      </div>

      <div className="card" style={{ marginTop: '2rem', textAlign: 'center' }}>
        <p>📝 <strong>Form Management Made Easy:</strong> The <code>useForm</code> hook handles form state, input changes, and form reset functionality for both forms!</p>
        <p>Try filling out the forms and using the reset buttons to see the hook in action.</p>
      </div>
    </div>
  );
};

export default AuthForms;
