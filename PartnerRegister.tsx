import React from 'react';
import '../styles/auth.css';

export default function PartnerRegister() {
  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-header">
          <h1>Become a Partner</h1>
          <p>Grow your business with our platform</p>
        </div>
        <form className="auth-form" onSubmit={(e) => e.preventDefault()}>
          <div className="form-group">
            <label htmlFor="restaurant-name">Restaurant Name</label>
            <input type="text" id="restaurant-name" placeholder="Tasty Bites" />
          </div>
          <div className="form-group">
            <label htmlFor="email">Business Email</label>
            <input type="email" id="email" placeholder="contact@restaurant.com" />
          </div>
          <div className="form-group">
            <label htmlFor="phone">Phone Number</label>
            <input type="tel" id="phone" placeholder="+1 (555) 000-0000" />
          </div>
          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input type="password" id="password" placeholder="Create a strong password" />
          </div>
          <button type="submit" className="submit-btn">Apply Now</button>
        </form>
        <div className="auth-footer">
          <p>Already a partner? <a href="/partner/login">Sign in here</a></p>
        </div>
      </div>
    </div>
  );
}