import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Login() {
  const navigate = useNavigate();

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();

    const user = username.trim();
    const pass = password;

    if (user === '' || pass === '') {
      setMessage('Please fill in all fields.');
      return;
    }

    setMessage('');
    navigate('/dashboard');
  };

  return (
    <main className="login-container">
      <h1 className="login-title">Welcome to Linkin Bank</h1>

      <form className="login-form" onSubmit={handleSubmit}>
        <h2>Sign in</h2>

        <div className="form-group">
          <label htmlFor="username">Email or username</label>
          <input
            type="text"
            id="username"
            name="username"
            placeholder="myemail@example.com"
            autoComplete="email"
            value={username}
            onChange={(event) => setUsername(event.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="password">Password</label>
          <input
            type="password"
            id="password"
            name="password"
            placeholder="Password123$"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
          />
        </div>

        <button type="submit">Login</button>

        {message && (
          <p className="form-message" aria-live="polite">
            {message}
          </p>
        )}

        <div className="form-group">
          <button
            type="button"
            className="forgot-password-button"
            onClick={() => navigate('/recovery-password')}
          >
            Forgot your password?
          </button>
        </div>

        <div className="form-group">
          <button
            type="button"
            className="register-button"
            onClick={() => navigate('/register')}
          >
            Don't have an account?
          </button>
        </div>
      </form>
    </main>
  );
}

export default Login;