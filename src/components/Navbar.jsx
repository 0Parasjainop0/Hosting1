import { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import './Navbar.css'

export default function Navbar({ onLogin, onSignup }) {
    const [menuOpen, setMenuOpen] = useState(false)
    const { user, signout } = useAuth()

    // Get display name from Supabase user
    const displayName = user?.user_metadata?.full_name || user?.email?.split('@')[0] || 'User'
    const initials = displayName.charAt(0).toUpperCase()

    return (
        <>
            <nav className="navbar">
                <div className="nav-container">
                    <a href="#" className="logo">
                        <svg viewBox="0 0 40 40" fill="none">
                            <defs>
                                <linearGradient id="navLogo" x1="0%" y1="0%" x2="100%" y2="100%">
                                    <stop offset="0%" stopColor="#00f5ff" />
                                    <stop offset="100%" stopColor="#0891b2" />
                                </linearGradient>
                            </defs>
                            <path d="M20 4L36 12V28L20 36L4 28V12L20 4Z" fill="url(#navLogo)" stroke="#00f5ff" strokeWidth="1.5" />
                        </svg>
                        <span>PrimeVault</span>
                    </a>
                    <ul className="nav-links">
                        <li><a href="#hosting">Hosting</a></li>
                        <li><a href="#calculator">Calculator</a></li>
                        <li><a href="#pricing">Pricing</a></li>
                        <li><a href="#nodes">Nodes</a></li>
                        <li><a href="#contact">Contact</a></li>
                    </ul>
                    <div className="nav-actions">
                        {user ? (
                            <div className="user-menu">
                                <div className="user-avatar">{initials}</div>
                                <span className="user-name">{displayName}</span>
                                <button className="btn-ghost" onClick={signout}>Logout</button>
                            </div>
                        ) : (
                            <>
                                <button className="btn-ghost" onClick={onLogin}>Login</button>
                                <button className="btn-primary" onClick={onSignup}>Get Started</button>
                            </>
                        )}
                    </div>
                    <button className={`mobile-menu-btn ${menuOpen ? 'active' : ''}`} onClick={() => setMenuOpen(!menuOpen)}>
                        <span></span><span></span><span></span>
                    </button>
                </div>
            </nav>
            <div className={`mobile-menu ${menuOpen ? 'active' : ''}`}>
                <ul>
                    <li><a href="#hosting" onClick={() => setMenuOpen(false)}>Hosting</a></li>
                    <li><a href="#calculator" onClick={() => setMenuOpen(false)}>Calculator</a></li>
                    <li><a href="#pricing" onClick={() => setMenuOpen(false)}>Pricing</a></li>
                    <li><a href="#nodes" onClick={() => setMenuOpen(false)}>Nodes</a></li>
                    <li><a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a></li>
                    {user ? (
                        <li><button onClick={() => { signout(); setMenuOpen(false); }}>Logout ({displayName})</button></li>
                    ) : (
                        <>
                            <li><button onClick={() => { onLogin(); setMenuOpen(false); }}>Login</button></li>
                            <li><button onClick={() => { onSignup(); setMenuOpen(false); }}>Sign Up</button></li>
                        </>
                    )}
                </ul>
            </div>
        </>
    )
}
