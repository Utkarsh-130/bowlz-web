import './shared.css';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { useState } from 'react';
export default function PartnerRegistration() {
    const [formData, setFormData] = useState({
    businessName: '',
    phone: '',
    name: '',
    email: '',
    address: '',
    password: ''
  });
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:3000/api/food-partner/register', formData,{
// this saves the cookie in the response  
      withCredentials: true,
    });
    } catch (error) {
      if (axios.isAxiosError(error)) {
     
        console.error("Server Error:", error.response?.data || error.message);
      } else {
     
        console.error("Unexpected Error:", error);
      }
    } 
     
   
  };
  return (
  <main className="auth-container">
    <div className="glass-card">
      <div className="auth-header">
        <span className="partner-badge">Partner</span>
        <h1>Partner with Bowlz</h1>
        <p>Join our network of food partners</p>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="businessName">Business Name</label>
          <input
            type="text"
            id="businessName"
            name="businessName"
            placeholder="My Awesome Restaurant"
            value={formData.businessName}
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
          <label htmlFor="name">Contact Person</label>
          <input
            type="text"
            id="name"
            name="name"
            placeholder="Jane Smith"
            value={formData.name}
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
);
}