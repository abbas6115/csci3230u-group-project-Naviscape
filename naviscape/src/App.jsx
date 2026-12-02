import { useState } from 'react'
import { lazy, Suspense } from 'react';
import { Routes, Route, useNavigate } from 'react-router-dom';
import './styles/App.css'
import { LoginForm } from './features/auth/LoginForm'
import { RegisterForm } from './features/auth/RegisterForm'
import { UserStatus } from './features/auth/UserStatus'
import HeroSection from './components/HeroSection'
import cityBg from './assets/city-background.png';

const STORAGE_KEY = 'currentUser';

const DetailsPage = lazy(() => import('./location-details.jsx'));

function App() {
    // initialize webpage state from localStorage on first render
    const [currentUser, setCurrentUser] = useState(() => {
        try {
            const savedUser = localStorage.getItem(STORAGE_KEY);
            return savedUser ? JSON.parse(savedUser) : null;
        } catch {
            return null;
        }
    });
    const navigate = useNavigate();
    const handleLoginSuccess = (user) => {
        setCurrentUser(user);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
        navigate('/');
    }

    const handleLogout = () => {
        setCurrentUser(null);
        localStorage.removeItem(STORAGE_KEY);
    }

    const handleCancelLogin = () => {
        navigate('/'); // set to return to home page
    };

    return (
        <>
            <header className="site-header">
                <nav id="site-navigation" className="site-navigation" aria-label="Main navigation">
                    <UserStatus
                        currentUser={currentUser}
                        onLogout={handleLogout}
                    />
                </nav>
            </header>

            <main id="top">
                <Suspense fallback={<p>Loading...</p>}>
                    <Routes>
                        <Route path="/" element={ <HeroSection />}/>
                        <Route path="/location-details/:id" element={<DetailsPage />} />
                        <Route // login route
                            path="/login"
                            element={
                                <LoginForm
                                    onLoginSuccess={handleLoginSuccess}
                                    onCancel={handleCancelLogin}
                                />
                            }
                        />
                        <Route // registration route
                            path="/register"
                            element={
                                <RegisterForm
                                    onLoginSuccess={handleLoginSuccess}
                                    onCancel={handleCancelLogin}
                                />
                            }
                        />
                    </Routes>
                </Suspense>

                <div className="bottom-city-fader">
                    <img src={cityBg} alt="City Skyline Background" className="faded-city-img"></img>
                </div>
            </main>
        </>
    )
}

export default App
