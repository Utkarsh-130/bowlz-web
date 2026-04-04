import './shared.css';
import { Link } from 'react-router-dom';

export default function PartnerRegistration() {
  return (
    <main className="auth-container">
      <div className="glass-card">
        <div className="auth-header">
          <span className="partner-badge">Partner</span>
          <h1>Partner with Bowlz</h1>
          <p>Join our network of food partners</p>
        </div>
        <form>
          <div className="form-group">
            <label htmlFor="businessName">Business Name</label>
            <input type="text" id="businessName" name="businessName" placeholder="My Awesome Restaurant" required />
          </div>
             <div className="form-group">
            <label htmlFor="phone">Phone Number</label>
            <input type="text" id="phone" name="phone" placeholder="+1 123 456 7890" required />
          </div>
          <div className="form-group">
            <label htmlFor="name">Contact Person</label>
            <input type="text" id="name" name="name" placeholder="Jane Smith" required />
          </div>
          <div className="form-group">
            <label htmlFor="email">Business Email</label>
            <input type="email" id="email" name="email" placeholder="partner@example.com" required />
          </div>
          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input type="password" id="password" name="password" placeholder="••••••••" required />
          </div>
        
          <button type="submit" className="btn-primary">Register Business</button>
        </form>
        <div className="auth-footer">
          Already have a partner account? <Link to="/partner-login">Log In</Link>
          <div className="role-switcher">
            Looking to order? <Link to="/user-registration">Register as User</Link>
          </div>
        </div>
      </div>
    </main>
  );
}