import './shared.css';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { useState } from 'react';
import PageWrapper from './components/ui/PageWrapper';

export default function PartnerLogin() {
    const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const response = await axios.post('http://localhost:3000/api/food-partner/login', formData,{
// this saves the cookie in the response  
      withCredentials: true,
    });
    if (response.status === 200) {

      window.location.href = '/partner-dashboard';
    }
    } catch (error) {
      console.error(error);
    } 
   
  };


  const handleSampleCredentials = () => {
    setFormData({
      email: 'partner@bowlz.com',
      password: 'password123'
    });
  };

  return (
    <PageWrapper>
      <main className="auth-container">
        <div className="glass-card">
          <div className="auth-header">
            <span className="partner-badge">Partner</span>
            <h1>Partner Login</h1>
            <p>Manage your food business</p>
          </div>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="email">Business Email</label>
              <input type="email" id="email" name="email" placeholder="partner@example.com" value={formData.email} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label htmlFor="password">Password</label>
              <input type="password" id="password" name="password" placeholder="••••••••" value={formData.password} onChange={handleChange} required />
            </div>
            <button type="submit" className="btn-primary">Log In</button>
            <button type="button" className="btn-secondary" onClick={handleSampleCredentials} style={{ marginTop: '0.5rem', width: '100%' }}>Sample Credentials</button>
          </form>
          <div className="auth-footer">
            Don't have a partner account? <Link to="/partner-registration">Sign up</Link>
            <div className="role-switcher">
              Looking to order? <Link to="/user-registration">Register as User</Link>
            </div>
          </div>
        </div>
      </main>
    </PageWrapper>
  );
}