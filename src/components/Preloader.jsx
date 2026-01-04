import './Preloader.css'

export default function Preloader({ visible }) {
    return (
        <div className={`preloader ${!visible ? 'hidden' : ''}`}>

            {/* 3D Floating Objects Layer - Reused from Hero for consistency but scoped to preloader */}
            <div className="preloader-objects">
                <div className="p-floating-cube p-cube-1">
                    <div className="p-cube-face p-front"></div>
                    <div className="p-cube-face p-back"></div>
                    <div className="p-cube-face p-top"></div>
                    <div className="p-cube-face p-bottom"></div>
                    <div className="p-cube-face p-left"></div>
                    <div className="p-cube-face p-right"></div>
                </div>
                <div className="p-floating-cube p-cube-2">
                    <div className="p-cube-face p-front"></div>
                    <div className="p-cube-face p-back"></div>
                    <div className="p-cube-face p-top"></div>
                    <div className="p-cube-face p-bottom"></div>
                    <div className="p-cube-face p-left"></div>
                    <div className="p-cube-face p-right"></div>
                </div>
                <div className="p-floating-sphere p-sphere-1"></div>
                <div className="p-floating-sphere p-sphere-2"></div>
                <div className="p-floating-ring p-ring-1"></div>
                <div className="p-floating-ring p-ring-2"></div>
            </div>

            <div className="preloader-particles">
                {[...Array(12)].map((_, i) => (
                    <div key={i} className="preloader-particle" style={{
                        left: `${50 + Math.cos(i * 30 * Math.PI / 180) * 45}%`,
                        top: `${50 + Math.sin(i * 30 * Math.PI / 180) * 45}%`,
                        '--tx': `${Math.cos(i * 30 * Math.PI / 180) * 30}px`,
                        '--ty': `${Math.sin(i * 30 * Math.PI / 180) * 30}px`,
                        animationDelay: `${i * 0.2}s`
                    }}></div>
                ))}
            </div>
            <div className="preloader-content">
                <div className="preloader-rings">
                    <div className="ring ring-1"></div>
                    <div className="ring ring-2"></div>
                    <div className="ring ring-3"></div>
                    <div className="ring ring-4"></div>
                    <div className="preloader-core"></div>
                </div>
                <div className="preloader-logo">
                    <svg viewBox="0 0 40 40" fill="none">
                        <defs>
                            <linearGradient id="preloaderGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                                <stop offset="0%" stopColor="#00f5ff" />
                                <stop offset="50%" stopColor="#0891b2" />
                                <stop offset="100%" stopColor="#22d3ee" />
                            </linearGradient>
                        </defs>
                        <path d="M20 4L36 12V28L20 36L4 28V12L20 4Z" fill="url(#preloaderGrad)" stroke="#00f5ff" strokeWidth="1.5" />
                    </svg>
                </div>
                <div className="preloader-text">
                    {'PrimeVault'.split('').map((letter, i) => (
                        <span key={i}>{letter}</span>
                    ))}
                </div>
                <div className="preloader-bar">
                    <div className="preloader-progress"></div>
                </div>
                <div className="preloader-status">Initializing Systems</div>
            </div>
        </div>
    )
}
