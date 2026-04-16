import './shared.css';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { useState } from 'react';
import PageWrapper from './components/ui/PageWrapper';
export default function PartnerRegistration() {
    const [formData, setFormData] = useState({
    name: '',
    phone: '',
    contactName: '',
    email: '',
    address: '',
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
      const response = await axios.post('http://localhost:3000/api/food-partner/register', formData,{
// this saves the cookie in the response  
      withCredentials: true,
    });
    if (response.status === 201) {
      setSuccess(true);
    }
    } catch (error) {
      if (axios.isAxiosError(error)) {
        const message = error.response?.data?.message || error.message;
        setError(message === "Partner already exists" ? "Partner exists" : message);
        console.error("Server Error:", message);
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
            <span className="partner-badge">Partner</span>
            <h1>Partner with Bowlz</h1>
            <p>Join our network of food partners</p>
          </div>

          {error && <div className="error-message" style={{ color: '#ff4d4d', marginBottom: '1rem', textAlign: 'center', fontSize: '0.9rem' }}>{error}</div>}
          {success && <div className="success-message" style={{ color: '#2ed573', marginBottom: '1rem', textAlign: 'center', fontSize: '0.9rem' }}>Partner registered successfully! <Link to="/partner-login" style={{ color: '#2ed573', fontWeight: 'bold' }}>Login now</Link></div>}

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Business Name</label>
              <input
                type="text"
                id="name"
                name="name"
                placeholder="My Awesome Restaurant"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="phone">Phone Number</label>
              <input
                type="text"
                id="phone"
                name="phone"
                placeholder="+1 123 456 7890"
                value={formData.phone}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="contactName">Contact Person</label>
              <input
                type="text"
                id="contactName"
                name="contactName"
                placeholder="Jane Smith"
                value={formData.contactName}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Business Email</label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="partner@example.com"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>
           <div className="form-group">
              <label htmlFor="address">Business Address</label>
              <input
                type="text"
                id="address"
                name="address"
                placeholder="Address Line 1"
                value={formData.address}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="password">Password</label>
              <input
                type="password"
                id="password"
                name="password"
                placeholder="••••••••"
                value={formData.password}
                onChange={handleChange}
                required
              />
            </div>

            <button type="submit" className="btn-primary">
              Register Business
            </button>
          </form>

          <div className="auth-footer">
            Already have a partner account?{" "}
            <Link to="/partner-login">Log In</Link>

            <div className="role-switcher">
              Looking to order?{" "}
              <Link to="/user-registration">Register as User</Link>
            </div>
          </div>
        </div>
      </main>
    </PageWrapper>
  );
}