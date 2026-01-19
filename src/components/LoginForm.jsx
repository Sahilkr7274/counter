import { useState } from 'react';
import { useAuth } from '../context/Context';

export default function LoginForm() {
  const [username, setUsername] = useState('');
  const [role, setRole] = useState('user');
  const { login, logout, isLoggedIn, userName, userRole } = useAuth();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (username.trim()) {
      login(username, role);
      setUsername('');
    }
  };

  if (isLoggedIn) {
    return (
      <div style={{ padding: '20px', border: '1px solid #ccc', margin: '10px' }}>
        <h3>Welcome, {userName}!</h3>
        <p>Role: {userRole}</p>
        <button onClick={logout}>Logout</button>
      </div>
    );
  }

  return (
    <div style={{ padding: '20px', border: '1px solid #ccc', margin: '10px' }}>
      <h3>Login</h3>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          style={{ margin: '5px', padding: '5px' }}
        />
        <select 
          value={role} 
          onChange={(e) => setRole(e.target.value)}
          style={{ margin: '5px', padding: '5px' }}
        >
          <option value="user">User</option>
          <option value="admin">Admin</option>
        </select>
        <button type="submit" style={{ margin: '5px', padding: '5px' }}>Login</button>
      </form>
    </div>
  );
}