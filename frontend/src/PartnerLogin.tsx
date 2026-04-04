import './shared.css';
import { Link } from 'react-router-dom';

export default function PartnerLogin() {
  return (
    <main className="auth-container">
      <div className="glass-card">
        <div className="auth-header">
          <span className="partner-badge">Partner</span>
          <h1>Partner Login</h1>
          <p>Manage your food business</p>
        </div>
        <form>
          <div className="form-group">
            <label htmlFor="email">Business Email</label>
            <input type="email" id="email" name="email" placeholder="partner@example.com" required />
          </div>
          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input type="password" id="password" name="password" placeholder="••••••••" required />
          </div>
          <button type="submit" className="btn-primary">Log In</button>
        </form>
        <div className="auth-footer">
          Don't have a partner account? <Link to="/partner-registration">Sign up</Link>
          <div className="role-switcher">
            Looking to order? <Link to="/user-registration">Register as User</Link>
          </div>
        </div>
      </div>
    </main>
  );
}