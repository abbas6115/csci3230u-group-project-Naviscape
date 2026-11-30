import { useState } from 'react';
import { Link } from 'react-router-dom';
import '../../styles/LoginForm.css';

export function RegisterForm({ onLoginSuccess, onCancel }) {
    const [name, setName] = useState('');
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [errorMessage, setErrorMessage] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setErrorMessage('');
        setIsSubmitting(true);

        try {
            const response = await fetch('/api/register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ name, username, password })
            });

            const data = await response.json();

            if (!response.ok) {
                setErrorMessage(data.error || 'Registration failed. Please try again.');
                return;
            }

            onLoginSuccess(data); // automatically log the user in after they successfully register
        } catch (err) {
            setErrorMessage('Unable to reach server.');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className='login-page-container'>
            <form onSubmit={handleSubmit} className='auth-form'>
                <h2>Register</h2>
                {errorMessage && <p className='error-text'>{errorMessage}</p>}

                <label>
                    Name
                    <input
                        type='text'
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder='Full Name'
                        required
                    />
                </label>

                <label>
                    Username
                    <input
                        type='text'
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        placeholder='Your username'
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

                <div className='auth-actions'>
                    <button type='submit' disabled={isSubmitting}>
                        {isSubmitting ? 'Creating account...' : 'Register'}
                    </button>
                    {onCancel && (
                        <button type='button' onClick={onCancel} className='secondary'>Cancel</button>
                    )}
                </div>
            </form>

            <p className='auth-switch-text'>
                Already a user? <Link to='/login'>Log In</Link>
            </p>
        </div>
    );
}