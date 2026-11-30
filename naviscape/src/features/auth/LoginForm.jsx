import { useState } from 'react';
import { Link } from 'react-router-dom';
// import { MOCK_USERS } from './mockUsers';
import '../../styles/LoginForm.css'

export function LoginForm({ onLoginSuccess, onCancel }) {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [errorMessage, setErrorMessage] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);    // state between user clicking Log In button and login being accepted/rejected (fetching credentials from internal server)

    const handleSubmit = async (e) => {
        e.preventDefault();
        setErrorMessage('');
        setIsSubmitting(true);

        try {
            const response = await fetch('/api/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ username, password })
            });

            const data = await response.json();

            if (!response.ok) {
                setErrorMessage(data.error || 'Invalid username or password');
                return;
            }

            onLoginSuccess(data);
        } catch (err) {
            setErrorMessage('Unable to reach the server');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="login-page-container">
            <form onSubmit={handleSubmit} className="auth-form">
                <h2>Log In</h2>
                {errorMessage && <p className="error-text">{errorMessage}</p>}

                <label>
                    Username
                    <input
                        type='text'
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        placeholder='Username'
                        required
                    />
                </label>

                <label>
                    Password
                    <input
                        type='password'
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder=''
                        required
                    />
                </label>

                <div className="auth-actions">
                    <button type="submit" disabled={isSubmitting}>
                        {isSubmitting ? 'Logging In...' : 'Log In'}
                    </button>
                    {onCancel && (
                        <button type='button' onClick={onCancel} className='secondary'>Cancel</button>
                    )}
                </div>
            </form>

            <p className="auth-switch-text">
                Not a user? <Link to='/register'>Register</Link>
            </p>
        </div>
    );
}