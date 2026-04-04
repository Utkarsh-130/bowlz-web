import React from 'react';
import '../styles/auth.css';

export default function PartnerLogin() {
  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-header">
          <h1>Partner Portal</h1>
          <p>Manage your restaurant business</p>
        </div>
        <form className="auth-form" onSubmit={(e) => e.preventDefault()}>
          <div className="form-group">
            <label htmlFor="business-email">Business Email</label>
            <input type="email" id="business-email" placeholder="restaurant@example.com" />
          </div>
          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input type="password" id="password" placeholder="Enter your password" />
          </div>
          <button type="submit" className="submit-btn">Access Dashboard</button>
        </form>
        <div className="auth-footer">
          <p>Want to partner with us? <a href="/partner/register">Register your restaurant</a></p>
        </div>
      </div>
    </div>
  );
}