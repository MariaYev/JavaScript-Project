import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './register.css';

function Register() {
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    const user = username.trim();
    const userEmail = email.trim();

    if (!user || !userEmail || !password) {
      setMessage('Please fill in all fields.');
      return;
    }

    if (password.length < 8) {
      setMessage('Password must be at least 8 characters long.');
      return;
    }

    setMessage('');
    navigate('/dashboard');
  };

  return (
    <main className="register-container">
      <h1>Register</h1>

      <form className="register-form" onSubmit={handleSubmit}>
        <div>
          <label htmlFor="reg-username">Username or email:</label>
          <input
            type="text"
            id="reg-username"
            name="username"
            placeholder="myuser123"
            value={username}
            onChange={(event) => setUsername(event.target.value)}
            required
          />
        </div>

        <div>
          <label htmlFor="reg-email">Email:</label>
          <input
            type="email"
            id="reg-email"
            name="email"
            placeholder="myemail@example.com"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required/>
        </div>

        <div>
          <label htmlFor="reg-password">Password:</label>
          <input
            type="password"
            id="reg-password"
            name="password"
            placeholder="Password123$"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
          />
        </div>

        <button type="submit">Register</button>
        {message && (
          <p className="register-message" aria-live="polite">{message}</p>
        )}
      </form>
    </main>
  );
}

export default Register;