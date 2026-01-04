import { useState } from 'react'
import './Pricing.css'

const plans = {
    de: [
        { name: 'Starter', desc: 'Perfect for small projects', price: 2.99, features: ['1 GB RAM', '50% CPU', '10 GB SSD', '1 Backup', '1 Database'] },
        { name: 'Standard', desc: 'Most popular choice', price: 5.99, popular: true, features: ['4 GB RAM', '150% CPU', '25 GB SSD', '3 Backups', '2 Databases'] },
        { name: 'Premium', desc: 'For demanding apps', price: 12.99, features: ['8 GB RAM', '300% CPU', '50 GB SSD', '5 Backups', '5 Databases'] }
    ],
    sg: [
        { name: 'Starter', desc: 'Perfect for small projects', price: 4.19, features: ['1 GB RAM', '50% CPU', '10 GB SSD', '1 Backup', '1 Database'] },
        { name: 'Standard', desc: 'Most popular choice', price: 8.39, popular: true, features: ['4 GB RAM', '150% CPU', '25 GB SSD', '3 Backups', '2 Databases'] },
        { name: 'Premium', desc: 'For demanding apps', price: 18.19, features: ['8 GB RAM', '300% CPU', '50 GB SSD', '5 Backups', '5 Databases'] }
    ]
}

export default function Pricing() {
    const [region, setRegion] = useState('de')

    return (
        <section className="pricing" id="pricing">
            <div className="container">
                <div className="section-header">
                    <span className="section-tag">Pricing</span>
                    <h2 className="section-title">Regional <span className="gradient-text">Pricing</span></h2>
                    <p className="section-subtitle">Choose your preferred data center</p>
                </div>
                <div className="region-tabs">
                    <button className={`region-tab ${region === 'de' ? 'active' : ''}`} onClick={() => setRegion('de')}>
                        <span>🇩🇪</span> Germany (DE)
                    </button>
                    <button className={`region-tab ${region === 'sg' ? 'active' : ''}`} onClick={() => setRegion('sg')}>
                        <span>🇸🇬</span> Singapore (SG) <span className="premium-badge">Premium</span>
                    </button>
                </div>
                <div className="pricing-grid">
                    {plans[region].map((plan, i) => (
                        <div key={i} className={`pricing-card ${plan.popular ? 'popular' : ''}`}>
                            {plan.popular && <div className="popular-badge">Most Popular</div>}
                            <h3>{plan.name}</h3>
                            <p className="plan-desc">{plan.desc}</p>
                            <div className="plan-price">
                                <span className="amount">${plan.price.toFixed(2)}</span>
                                <span className="period">/mo</span>
                            </div>
                            <ul className="plan-features">
                                {plan.features.map((f, j) => (
                                    <li key={j}>
                                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <polyline points="20 6 9 17 4 12" />
                                        </svg>
                                        {f}
                                    </li>
                                ))}
                            </ul>
                            <a href="#calculator" className={`btn-${plan.popular ? 'primary' : 'outline'} btn-block`}>Get Started</a>
                        </div>
                    ))}
                </div>
                <p className="pricing-note">💳 30-day money-back guarantee. No questions asked.</p>
            </div>
        </section>
    )
}
