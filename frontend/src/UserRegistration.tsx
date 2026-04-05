import './shared.css';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { useState } from 'react';
export default function UserRegistration() {
    const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:3000/api/auth/user', formData,{
// this saves the cookie in the response  
      withCredentials: true,
    });
    } catch (error) {
      console.error(error);
    } 
     
  };
  return (
    <main className="auth-container">
      <div className="glass-card">
        <div className="auth-header">
          <h1>Join Bowlz</h1>
          <p>Create an account to get started</p>
        </div>
         <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name">Full Name</label>
            <input type="text" id="name" name="name" placeholder="John Doe"  value={formData.name} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input type="email" id="email" name="email" placeholder="you@example.com" value={formData.email} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input type="password" id="password" name="password" placeholder="••••••••" value={formData.password} onChange={handleChange} required />
          </div>
          <button type="submit" className="btn-primary">Create Account</button>
        </form>
        <div className="auth-footer">
          Already have an account? <Link to="/user-login">Log In</Link>
          <div className="role-switcher">
            Looking to partner? <Link to="/partner-registration">Register as Food Partner</Link>
          </div>
        </div>
      </div>
    </main>
  );
}