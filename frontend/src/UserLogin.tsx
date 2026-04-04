import './shared.css';
import { Link } from 'react-router-dom';

export default function UserLogin() {
  return (
    <main className="auth-container">
      <div className="glass-card">
        <div className="auth-header">
          <h1>Welcome Back</h1>
          <p>Login to your account</p>
        </div>
        <form>
          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input type="email" id="email" name="email" placeholder="you@example.com" required />
          </div>
          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input type="password" id="password" name="password" placeholder="••••••••" required />
          </div>
          <button type="submit" className="btn-primary">Log In</button>
        </form>
        <div className="auth-footer">
          Don't have an account? <Link to="/user-registration">Sign up</Link>
          <div className="role-switcher">
            Looking to partner? <Link to="/partner-registration">Register as Food Partner</Link>
          </div>
        </div>
      </div>
    </main>
  );
}