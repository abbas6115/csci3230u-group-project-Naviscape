import { useState } from 'react'
import { lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import './styles/App.css'
import { LoginForm } from './features/auth/LoginForm'
import { UserStatus } from './features/auth/UserStatus'
import HeroSection from './components/HeroSection'

function App() {
    const [currentUser, setCurrentUser] = useState(null)
    const [isLoginModalOpen, setIsLoginModalOpen] = useState(false)
    const handleLoginSuccess = (user) => {
        setCurrentUser(user)
        setIsLoginModalOpen(false)
    }

    const handleLogout = () => {
        setCurrentUser(null)
    }

    const DetailsPage = lazy(() => import('./location-details.jsx'));

    return (
        <>
            <header className="site-header">
                <nav id="site-navigation" className="site-navigation" aria-label="Main navigation">
                    <UserStatus
                        currentUser={currentUser}
                        onLogout={handleLogout}
                        onRequestLogin={() => setIsLoginModalOpen(true)}
                    />
                </nav>
            </header>

            <main id="top">
                <Suspense fallback={<p>Loading...</p>}>
                    <Routes>
                        <Route path="/" element={ <HeroSection />
                            }
                        />
                        <Route path="/location-details/:id" element={<DetailsPage />} />
                    </Routes>
                </Suspense>

                <div className="bottom-city-fader">
                    <img src="src/assets/city-background.png" alt="City Skyline Background" className="faded-city-img"></img>
                </div>

                {isLoginModalOpen && (
                    <div className='modal-overlay'>
                        <div className='modal-content'>
                            <LoginForm
                                onLoginSuccess={handleLoginSuccess}
                                onCancel={() => setIsLoginModalOpen(false)}
                            />
                        </div>
                    </div>
                )} 
            </main>
        </>
    )
}

export default App
