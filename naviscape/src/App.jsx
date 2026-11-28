import { Suspense, useState } from 'react'
import './styles/App.css'
import DetailsPage from './location-details'
import { LoginForm } from './features/auth/LoginForm'
import { UserStatus } from './features/auth/UserStatus'
import { Route, Routes } from 'react-router-dom'
import HeroSection from './components/HeroSection'

function App() {
    const [viewLocationDetail, setViewLocationDetail] = useState(null)
    const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false)
    const [currentUser, setCurrentUser] = useState(null)
    const [isLoginModalOpen, setIsLoginModalOpen] = useState(false)
    const handleLoginSuccess = (user) => {
        setCurrentUser(user)
        setIsLoginModalOpen(false)
    }

    const handleLogout = () => {
        setCurrentUser(null)
    }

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
                        <Route path="/" element={ <HeroSection onLocationSelect={(location) => {
                                        setViewLocationDetail(location)
                                        setIsDetailsModalOpen(true)
                                    }}
                                />
                            }
                        />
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

                {/* details page modal */}
                {isDetailsModalOpen && (<div className='item-details' onClick={() => { setIsDetailsModalOpen(false); }}>
                    <DetailsPage key={viewLocationDetail.id} {...viewLocationDetail} onDetailsClick={(e) => { e.stopPropagation() }} />
                </div>)}
            </main>
        </>
    )
}

export default App
