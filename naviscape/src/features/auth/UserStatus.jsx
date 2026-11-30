import { Link } from 'react-router-dom';

export function UserStatus({ currentUser, onLogout }) {
    if (!currentUser) { // if no user has logged in, return a log in prompt
        return (
            <div className='user-status'>
                <Link to="/login" className="button-login">Log In</Link>
            </div>
        );
    }

    return ( // if a user is logged in, return user account info and log out prompt
        <div className='user-status'>
            <img src={currentUser.avatar} alt={currentUser.username} className='avatar'/>
            <span>Hi, {currentUser.username}</span>
            <button onClick={onLogout} className='button-login'>Log Out</button>
        </div>
    );
}