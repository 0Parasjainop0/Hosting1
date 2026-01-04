import './HostingTypes.css'

const hostingTypes = [
    { id: 'minecraft', name: 'Minecraft Server', icon: '🎮', desc: 'Vanilla, Spigot, Paper, Forge, Fabric with instant setup', price: 2.99 },
    { id: 'nodejs', name: 'Node.js Apps', icon: '⚡', desc: 'Discord bots, APIs, web apps with auto-restart', price: 1.99 },
    { id: 'python', name: 'Python Apps', icon: '🐍', desc: 'Discord bots, scripts, Flask/Django support', price: 1.99 },
    { id: 'lumenjs', name: 'Lumen.js Apps', icon: '🚀', desc: 'Full-stack applications with database support', price: 2.49 },
]

export default function HostingTypes() {
    return (
        <section className="hosting-types" id="hosting">
            <div className="container">
                <div className="section-header">
                    <span className="section-tag">Hosting Types</span>
                    <h2 className="section-title">Choose Your <span className="gradient-text">Platform</span></h2>
                    <p className="section-subtitle">Optimized hosting for every application type</p>
                </div>
                <div className="hosting-grid">
                    {hostingTypes.map((type, i) => (
                        <div key={type.id} className="hosting-card" style={{ animationDelay: `${i * 0.1}s` }}>
                            <div className="hosting-icon">{type.icon}</div>
                            <h3>{type.name}</h3>
                            <p>{type.desc}</p>
                            <span className="hosting-price">From ${type.price}/mo</span>
                            <a href="#calculator" className="hosting-link">Configure →</a>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
