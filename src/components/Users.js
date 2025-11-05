import React from 'react';
import { useFetch } from '../hooks/customHooks';

const Users = () => {
  const { data: users, loading, error } = useFetch('https://jsonplaceholder.typicode.com/users');

  if (loading) return <div className="loading">Loading users... 🔄</div>;
  if (error) return <div className="error">Error: {error} ❌</div>;

  return (
    <div className="page">
      <h1>👤 Users</h1>
      <p>This page also uses the <code>useFetch</code> custom hook, demonstrating reusability by fetching users data.</p>
      
      <div className="grid">
        {users?.map(user => (
          <div key={user.id} className="card">
            <h3>{user.name}</h3>
            <p><strong>Username:</strong> {user.username}</p>
            <p><strong>Email:</strong> {user.email}</p>
            <p><strong>Phone:</strong> {user.phone}</p>
            <p><strong>Website:</strong> {user.website}</p>
            <p><strong>Company:</strong> {user.company.name}</p>
            <p><strong>Address:</strong> {user.address.city}, {user.address.zipcode}</p>
          </div>
        ))}
      </div>
      
      <div className="card" style={{ marginTop: '2rem', textAlign: 'center' }}>
        <p>🔄 <strong>Reusable Logic:</strong> Same <code>useFetch</code> hook, different endpoint! This shows how custom hooks promote code reuse.</p>
      </div>
    </div>
  );
};

export default Users;
