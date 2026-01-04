import './Footer.css'

export default function Footer() {
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-grid">
                    <div className="footer-brand">
                        <a href="#" className="logo">
                            <svg viewBox="0 0 40 40" fill="none">
                                <defs><linearGradient id="fLogo" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stopColor="#00f5ff" /><stop offset="100%" stopColor="#0891b2" /></linearGradient></defs>
                                <path d="M20 4L36 12V28L20 36L4 28V12L20 4Z" fill="url(#fLogo)" stroke="#00f5ff" strokeWidth="1.5" />
                            </svg>
                            <span>PrimeVault</span>
                        </a>
                        <p>Premium hosting solutions across Germany and Singapore with Pterodactyl-powered management.</p>
                    </div>
                    <div className="footer-links">
                        <h4>Hosting</h4>
                        <ul><li><a href="#">Minecraft</a></li><li><a href="#">Node.js</a></li><li><a href="#">Python</a></li><li><a href="#">Lumen.js</a></li></ul>
                    </div>
                    <div className="footer-links">
                        <h4>Company</h4>
                        <ul><li><a href="#">About</a></li><li><a href="#">Blog</a></li><li><a href="#">Status</a></li><li><a href="#">Careers</a></li></ul>
                    </div>
                    <div className="footer-links">
                        <h4>Support</h4>
                        <ul><li><a href="#">Help Center</a></li><li><a href="#">Discord</a></li><li><a href="#">API Docs</a></li><li><a href="#">Terms</a></li></ul>
                    </div>
                </div>
                <div className="footer-bottom">
                    <p>© 2026 PrimeVault. All rights reserved.</p>
                    <div className="footer-socials">
                        <a href="#" aria-label="Discord">💬</a>
                        <a href="#" aria-label="Twitter">🐦</a>
                        <a href="#" aria-label="GitHub">⚡</a>
                    </div>
                </div>
            </div>
        </footer>
    )
}
