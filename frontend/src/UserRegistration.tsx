import './shared.css';
import { Link } from 'react-router-dom';

export default function UserRegistration() {
  return (
    <main className="auth-container">
      <div className="glass-card">
        <div className="auth-header">
          <h1>Join Bowlz</h1>
          <p>Create an account to get started</p>
        </div>
        <form>
          <div className="form-group">
            <label htmlFor="name">Full Name</label>
            <input type="text" id="name" name="name" placeholder="John Doe" required />
          </div>
          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input type="email" id="email" name="email" placeholder="you@example.com" required />
          </div>
          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input type="password" id="password" name="password" placeholder="••••••••" required />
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