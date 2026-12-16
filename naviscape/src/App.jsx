import { useState } from 'react'
import { lazy, Suspense } from 'react';
import RouteTransition from './components/RouteTransition.jsx';
import { Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import './styles/App.css'
import { LoginForm } from './features/auth/LoginForm'
import { RegisterForm } from './features/auth/RegisterForm'
import { UserStatus } from './features/auth/UserStatus'
import HeroSection from './components/HeroSection'
import cityBg from './assets/city-background.png';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';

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
    const routerLocation = useLocation();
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
        <MotionConfig reducedMotion="user">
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
                        <AnimatePresence mode="wait">
                            <Routes location={routerLocation} key={routerLocation.pathname}>
                                <Route 
                                    path="/" 
                                    element={
                                    <RouteTransition>
                                        <HeroSection />
                                        </RouteTransition> 
                                    }
                                />
                                <Route
                                    path="/location-details/:id" 
                                    element={
                                    <RouteTransition>
                                        <DetailsPage />
                                        </RouteTransition>
                                    } 
                                />
                                <Route // login route
                                    path="/login"
                                    element={
                                        <RouteTransition>
                                            <LoginForm
                                                onLoginSuccess={handleLoginSuccess}
                                                onCancel={handleCancelLogin}
                                            />
                                        </RouteTransition> 
                                    }
                                />
                                <Route // registration route
                                    path="/register"
                                    element={
                                        <RouteTransition>
                                            <RegisterForm
                                                onLoginSuccess={handleLoginSuccess}
                                                onCancel={handleCancelLogin}
                                            />
                                        </RouteTransition> 
                                    }
                                />
                            </Routes>
                        </AnimatePresence>
                    </Suspense>

                    <motion.div 
                        className="bottom-city-fader"
                        initial={{ opacity: 0, y: 24 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: false, amount: 'some' }}
                        transition={{ duration: 0.6, ease: 'easeOut' }}
                    >
                        <img src={cityBg} alt="City Skyline Background" className="faded-city-img" loading='lazy' decoding="async"></img>
                    </motion.div>
                </main>
            </>
        </MotionConfig>
    )
}

export default App
