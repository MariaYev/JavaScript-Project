import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './recovery-password.css';

function RecoveryPassword() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();

    const userEmail = email.trim();

    if (!userEmail) {
      return;
    }

    setMessage(
      'If an account exists for this email, a reset link will be sent.'
    );
  };

  return (
    <main className="recovery-container">
      <h1>Password Recovery</h1>

      <form className="recovery-form" onSubmit={handleSubmit}>
        <div>
          <label htmlFor="recovery-email">Email:</label>

          <input
            type="email"
            id="recovery-email"
            name="email"
            placeholder="myemail@example.com"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />
        </div>

        <button type="submit">Send Reset Link</button>

        {message && (
          <p aria-live="polite">{message}</p>
        )}
      </form>

      <button
        type="button"
        className="back-to-login"
        onClick={() => navigate('/login')}>
        Back to Login
      </button>
    </main>
  );
}

export default RecoveryPassword;