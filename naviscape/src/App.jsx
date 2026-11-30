import { useState } from 'react'
import { lazy, Suspense } from 'react';
import { Routes, Route, useNavigate } from 'react-router-dom';
import './styles/App.css'
import DetailsPage from './location-details'
import { LoginForm } from './features/auth/LoginForm'
import { RegisterForm } from './features/auth/RegisterForm'
import { UserStatus } from './features/auth/UserStatus'
import HeroSection from './components/HeroSection'

function App() {
    const [currentUser, setCurrentUser] = useState(null)
    const navigate = useNavigate();
    const handleLoginSuccess = (user) => {
        setCurrentUser(user);
        navigate('/');
    }

    const handleLogout = () => {
        setCurrentUser(null)
    }

    const handleCancelLogin = () => {
        navigate(-1); // currently set to return to previous page; can also try '/' (return to home page)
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
                    <img src="src/assets/city-background.png" alt="City Skyline Background" className="faded-city-img"></img>
                </div>
            </main>
        </>
    )
}

export default App
