import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Register() {
  const navigate = useNavigate();
  const { register } = useAuth();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setMessage('');
    const res = register(name.trim(), email.trim(), password);
    if (res.ok) {
      setMessage('Registration successful. You can now login.');
      setTimeout(() => navigate('/login/user'), 800);
    } else {
      setError(res.message || 'Registration failed');
    }
  };

  return (
    <div>
      <h2 style={{ color: '#3730a3' }}>Create your account</h2>
      <form onSubmit={handleSubmit} style={{ maxWidth: 480, margin: '0 auto' }}>
        <div>
          <label>Name</label>
          <input value={name} onChange={(e) => setName(e.target.value)} placeholder="John Doe" required />
        </div>
        <div>
          <label>Email</label>
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@email.com" required />
        </div>
        <div>
          <label>Password</label>
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" required />
        </div>
        {error && <div className="form-error">{error}</div>}
        {message && <div className="success">{message}</div>}
        <button type="submit" style={{ width: '100%' }}>Register</button>
      </form>
    </div>
  );
}


