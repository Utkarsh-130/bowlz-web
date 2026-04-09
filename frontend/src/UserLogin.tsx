import './shared.css';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useState } from 'react';
import PageWrapper from './components/ui/PageWrapper';

export default function UserLogin() {
    const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
const navigate = useNavigate();
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const response = await axios.post('http://localhost:3000/api/auth/user/login', formData,{
      withCredentials: true,
    });
    if (response.status === 200) {
      navigate('/');
    }
    } catch (error) {
      if (axios.isAxiosError(error)) {
        console.error("Login Error:", error.response?.data || error.message);
      } else {
        console.error("Unexpected Error:", error);
      }
    } 
  };
  const handleSampleCredentials = () => {
    setFormData({
      email: 'user@bowlz.com',
      password: 'password123'
    });
  };

  return (
    <PageWrapper>
      <main className="auth-container">
        <div className="glass-card">
          <div className="auth-header">
            <span className="user-badge">User</span>  
            <h1>Welcome Back</h1>
            <p>Login to your account</p>
          </div>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input type="email" id="email" name="email" placeholder="you@example.com" value={formData.email} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label htmlFor="password">Password</label>
              <input type="password" id="password" name="password" placeholder="••••••••" value={formData.password} onChange={handleChange} required />
            </div>
            <button type="submit" className="btn-primary">Log In</button>
            <button type="button" className="btn-secondary" onClick={handleSampleCredentials} style={{ marginTop: '0.5rem', width: '100%' }}>Sample Credentials</button>
          </form>
          <div className="auth-footer">
            Don't have an account? <Link to="/user-registration">Sign up</Link>
            <div className="role-switcher">
              Looking to partner? <Link to="/partner-registration">Register as Food Partner</Link>
            </div>
          </div>
        </div>
      </main>
    </PageWrapper>
  );
}