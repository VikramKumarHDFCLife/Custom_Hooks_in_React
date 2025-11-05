import React from 'react';
import { useFetch } from '../hooks/customHooks';

const Posts = () => {
  const { data: posts, loading, error } = useFetch('https://jsonplaceholder.typicode.com/posts');

  if (loading) return <div className="loading">Loading posts... 🔄</div>;
  if (error) return <div className="error">Error: {error} ❌</div>;

  return (
    <div className="page">
      <h1>📄 Posts</h1>
      <p>This page demonstrates the <code>useFetch</code> custom hook fetching posts from JSONPlaceholder API.</p>
      
      <div className="grid">
        {posts?.slice(0, 12).map(post => (
          <div key={post.id} className="card">
            <h3>{post.title}</h3>
            <p>{post.body}</p>
            <small>Post ID: {post.id} | User ID: {post.userId}</small>
          </div>
        ))}
      </div>
      
      <div className="card" style={{ marginTop: '2rem', textAlign: 'center' }}>
        <p>✨ <strong>Custom Hook in Action:</strong> The <code>useFetch</code> hook handles loading states, error handling, and data fetching automatically!</p>
      </div>
    </div>
  );
};

export default Posts;
