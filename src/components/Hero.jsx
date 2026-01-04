import './Hero.css'

export default function Hero({ onGetStarted }) {
    return (
        <section className="hero">
            {/* Floating 3D Objects */}
            <div className="hero-objects">
                <div className="floating-cube cube-1">
                    <div className="cube-face front"></div>
                    <div className="cube-face back"></div>
                    <div className="cube-face top"></div>
                    <div className="cube-face bottom"></div>
                    <div className="cube-face left"></div>
                    <div className="cube-face right"></div>
                </div>
                <div className="floating-cube cube-2">
                    <div className="cube-face front"></div>
                    <div className="cube-face back"></div>
                    <div className="cube-face top"></div>
                    <div className="cube-face bottom"></div>
                    <div className="cube-face left"></div>
                    <div className="cube-face right"></div>
                </div>
                <div className="floating-sphere sphere-1"></div>
                <div className="floating-sphere sphere-2"></div>
                <div className="floating-ring ring-1"></div>
                <div className="floating-ring ring-2"></div>
                <div className="server-rack">
                    <div className="rack-unit"><span className="led"></span><span className="led"></span><span className="led"></span></div>
                    <div className="rack-unit"><span className="led active"></span><span className="led"></span><span className="led active"></span></div>
                    <div className="rack-unit"><span className="led active"></span><span className="led active"></span><span className="led"></span></div>
                    <div className="rack-unit"><span className="led"></span><span className="led active"></span><span className="led active"></span></div>
                </div>
                <div className="code-block">
                    <span className="code-line">npm run deploy</span>
                    <span className="code-line">✓ Server online</span>
                    <span className="code-line">✓ 99.9% uptime</span>
                </div>
            </div>

            <div className="hero-content">
                <div className="hero-badge">
                    <span className="badge-pulse"></span>
                    <span>Multi-Region Premium Hosting</span>
                </div>
                <h1 className="hero-title">
                    <span className="gradient-text">Next-Gen</span> Game &<br />App Hosting
                </h1>
                <p className="hero-subtitle">
                    Deploy Minecraft servers, Node.js apps, Python bots, and more across
                    Germany and Singapore with blazing-fast NVMe storage and 99.9% uptime.
                </p>
                <div className="hero-cta">
                    <button className="btn-primary btn-lg" onClick={onGetStarted}>
                        <span>Get Started Free</span>
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M5 12h14M12 5l7 7-7 7" />
                        </svg>
                    </button>
                    <a href="#calculator" className="btn-outline btn-lg">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <rect x="4" y="2" width="16" height="20" rx="2" /><path d="M8 6h8M8 10h8M8 14h4" />
                        </svg>
                        <span>Calculate Price</span>
                    </a>
                </div>
                <div className="hero-stats">
                    <div className="stat"><span className="stat-value">99.9%</span><span className="stat-label">Uptime</span></div>
                    <div className="stat-divider"></div>
                    <div className="stat"><span className="stat-value">2</span><span className="stat-label">Regions</span></div>
                    <div className="stat-divider"></div>
                    <div className="stat"><span className="stat-value">&lt;50ms</span><span className="stat-label">Latency</span></div>
                    <div className="stat-divider"></div>
                    <div className="stat"><span className="stat-value">24/7</span><span className="stat-label">Support</span></div>
                </div>
            </div>
        </section>
    )
}
