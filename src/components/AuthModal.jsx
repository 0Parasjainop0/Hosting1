import { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import './AuthModal.css'

export default function AuthModal({ isOpen, onClose, initialMode = 'signin' }) {
    const [mode, setMode] = useState(initialMode)
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')
    const [success, setSuccess] = useState('')
    const { signup, signin, signInWithDiscord, signInWithGoogle } = useAuth()

    const [form, setForm] = useState({ name: '', email: '', password: '', confirmPassword: '' })

    if (!isOpen) return null

    const handleSubmit = async (e) => {
        e.preventDefault()
        setError('')
        setSuccess('')
        setLoading(true)

        try {
            if (mode === 'signup') {
                if (form.password !== form.confirmPassword) {
                    throw new Error('Passwords do not match')
                }
                if (form.password.length < 6) {
                    throw new Error('Password must be at least 6 characters')
                }
                await signup(form.email, form.password, form.name)
                setSuccess('Check your email to confirm your account!')
            } else {
                await signin(form.email, form.password)
                setSuccess('Welcome back!')
                setTimeout(() => onClose(), 1000)
            }
        } catch (err) {
            setError(err.message)
        } finally {
            setLoading(false)
        }
    }

    const handleOAuth = async (provider) => {
        setError('')
        setLoading(true)
        try {
            if (provider === 'discord') {
                await signInWithDiscord()
            } else if (provider === 'google') {
                await signInWithGoogle()
            }
        } catch (err) {
            setError(err.message)
            setLoading(false)
        }
    }

    const switchMode = () => {
        setMode(mode === 'signin' ? 'signup' : 'signin')
        setError('')
        setSuccess('')
    }

    return (
        <div className="auth-overlay" onClick={onClose}>
            <div className="auth-modal" onClick={e => e.stopPropagation()}>
                <button className="auth-close" onClick={onClose}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M18 6L6 18M6 6l12 12" />
                    </svg>
                </button>

                <div className="auth-header">
                    <div className="auth-logo">
                        <svg viewBox="0 0 40 40" fill="none">
                            <defs><linearGradient id="authLogo" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stopColor="#00f5ff" /><stop offset="100%" stopColor="#0891b2" /></linearGradient></defs>
                            <path d="M20 4L36 12V28L20 36L4 28V12L20 4Z" fill="url(#authLogo)" stroke="#00f5ff" strokeWidth="1.5" />
                        </svg>
                    </div>
                    <h2>{mode === 'signin' ? 'Welcome Back' : 'Create Account'}</h2>
                    <p>{mode === 'signin' ? 'Sign in to your PrimeVault account' : 'Join PrimeVault and start hosting'}</p>
                </div>

                {/* OAuth Buttons First */}
                <div className="auth-social">
                    <button type="button" className="social-btn discord" onClick={() => handleOAuth('discord')} disabled={loading}>
                        <svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515a.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0a12.64 12.64 0 0 0-.617-1.25a.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057a19.9 19.9 0 0 0 5.993 3.03a.078.078 0 0 0 .084-.028a14.09 14.09 0 0 0 1.226-1.994a.076.076 0 0 0-.041-.106a13.107 13.107 0 0 1-1.872-.892a.077.077 0 0 1-.008-.128a10.2 10.2 0 0 0 .372-.292a.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127a12.299 12.299 0 0 1-1.873.892a.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028a19.839 19.839 0 0 0 6.002-3.03a.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419c0-1.333.956-2.419 2.157-2.419c1.21 0 2.176 1.096 2.157 2.42c0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419c0-1.333.955-2.419 2.157-2.419c1.21 0 2.176 1.096 2.157 2.42c0 1.333-.946 2.418-2.157 2.418z" /></svg>
                        Continue with Discord
                    </button>
                    <button type="button" className="social-btn google" onClick={() => handleOAuth('google')} disabled={loading}>
                        <svg viewBox="0 0 24 24"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" /><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" /><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" /><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" /></svg>
                        Continue with Google
                    </button>
                </div>

                <div className="auth-divider"><span>or with email</span></div>

                <form className="auth-form" onSubmit={handleSubmit}>
                    {mode === 'signup' && (
                        <div className="form-group">
                            <label>Full Name</label>
                            <input type="text" placeholder="John Doe" required value={form.name}
                                onChange={e => setForm({ ...form, name: e.target.value })} />
                        </div>
                    )}

                    <div className="form-group">
                        <label>Email Address</label>
                        <input type="email" placeholder="you@example.com" required value={form.email}
                            onChange={e => setForm({ ...form, email: e.target.value })} />
                    </div>

                    <div className="form-group">
                        <label>Password</label>
                        <input type="password" placeholder="••••••••" required value={form.password}
                            onChange={e => setForm({ ...form, password: e.target.value })} />
                    </div>

                    {mode === 'signup' && (
                        <div className="form-group">
                            <label>Confirm Password</label>
                            <input type="password" placeholder="••••••••" required value={form.confirmPassword}
                                onChange={e => setForm({ ...form, confirmPassword: e.target.value })} />
                        </div>
                    )}

                    {error && <div className="auth-error">{error}</div>}
                    {success && <div className="auth-success">{success}</div>}

                    <button type="submit" className="auth-submit" disabled={loading}>
                        {loading ? (
                            <span className="auth-spinner"></span>
                        ) : mode === 'signin' ? 'Sign In' : 'Create Account'}
                    </button>
                </form>

                <div className="auth-footer">
                    <p>
                        {mode === 'signin' ? "Don't have an account?" : 'Already have an account?'}
                        <button type="button" onClick={switchMode}>
                            {mode === 'signin' ? 'Sign Up' : 'Sign In'}
                        </button>
                    </p>
                </div>
            </div>
        </div>
    )
}
