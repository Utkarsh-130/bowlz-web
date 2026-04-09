import './shared.css';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { useState } from 'react';
import PageWrapper from './components/ui/PageWrapper';
export default function UserRegistration() {
    const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: ''
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setError('');
      setSuccess(false);
      const response = await axios.post('http://localhost:3000/api/auth/user/register', formData,{
// this saves the cookie in the response  
      withCredentials: true,
    });
    if (response.status === 201) {
      setSuccess(true);
    }
    } catch (error) {
      if (axios.isAxiosError(error)) {
        const message = error.response?.data?.message || error.message;
        setError(message === "User already exists" ? "User exists" : message);
        console.error("Registration Error:", message);
      } else {
        setError("An unexpected error occurred");
        console.error("Unexpected Error:", error);
      }
    } 
     
  };
  return (
    <PageWrapper>
      <main className="auth-container">
        <div className="glass-card">
          <div className="auth-header">
            <h1>Join Bowlz</h1>
            <p>Create an account to get started</p>
          </div>
          {error && <div className="error-message" style={{ color: '#ff4d4d', marginBottom: '1rem', textAlign: 'center', fontSize: '0.9rem' }}>{error}</div>}
          {success && <div className="success-message" style={{ color: '#2ed573', marginBottom: '1rem', textAlign: 'center', fontSize: '0.9rem' }}>User registered successfully! <Link to="/user-login" style={{ color: '#2ed573', fontWeight: 'bold' }}>Login now</Link></div>}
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
    </PageWrapper>
  );
}