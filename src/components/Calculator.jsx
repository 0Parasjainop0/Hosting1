import { useState, useMemo } from 'react'
import './Calculator.css'

const hostingTypes = [
    { id: 'minecraft', name: 'Minecraft', basePrice: 0.002 },
    { id: 'nodejs', name: 'Node.js', basePrice: 0.0015 },
    { id: 'python', name: 'Python', basePrice: 0.0015 },
    { id: 'lumenjs', name: 'Lumen.js', basePrice: 0.0018 },
]

const nodes = [
    { id: 'de', name: 'Germany', flag: '🇩🇪', multiplier: 1 },
    { id: 'sg', name: 'Singapore', flag: '🇸🇬', multiplier: 1.4 },
]

export default function Calculator() {
    const [config, setConfig] = useState({
        type: 'minecraft', node: 'de', ram: 2048, cpu: 100, disk: 10, backup: 1, alloc: 0, db: 1
    })

    const nodeMultiplier = nodes.find(n => n.id === config.node)?.multiplier || 1
    const basePrice = hostingTypes.find(t => t.id === config.type)?.basePrice || 0.002

    const price = useMemo(() => {
        const ramPrice = config.ram * basePrice
        const cpuPrice = config.cpu * 0.01
        const diskPrice = config.disk * 0.05
        const backupPrice = config.backup * 0.25
        const allocPrice = config.alloc * 0.15
        const dbPrice = config.db * 0.30
        return ((ramPrice + cpuPrice + diskPrice + backupPrice + allocPrice + dbPrice) * nodeMultiplier).toFixed(2)
    }, [config, nodeMultiplier, basePrice])

    const formatRam = (mb) => mb >= 1024 ? `${(mb / 1024).toFixed(1)} GB` : `${mb} MB`

    return (
        <section className="calculator" id="calculator">
            <div className="container">
                <div className="section-header">
                    <span className="section-tag">Calculator</span>
                    <h2 className="section-title">Build Your <span className="gradient-text">Perfect Plan</span></h2>
                </div>
                <div className="calc-wrapper">
                    <div className="calc-form">
                        <div className="calc-group">
                            <label>Hosting Type</label>
                            <div className="calc-options">
                                {hostingTypes.map(t => (
                                    <button key={t.id} className={`calc-opt ${config.type === t.id ? 'active' : ''}`}
                                        onClick={() => setConfig({ ...config, type: t.id })}>{t.name}</button>
                                ))}
                            </div>
                        </div>
                        <div className="calc-group">
                            <label>Node Location</label>
                            <div className="calc-options">
                                {nodes.map(n => (
                                    <button key={n.id} className={`calc-opt ${config.node === n.id ? 'active' : ''} ${n.id === 'sg' ? 'premium' : ''}`}
                                        onClick={() => setConfig({ ...config, node: n.id })}>
                                        <span className="node-flag">{n.flag}</span> {n.name}
                                        {n.id === 'sg' && <span className="premium-tag">+40%</span>}
                                    </button>
                                ))}
                            </div>
                        </div>
                        <div className="calc-group">
                            <label>RAM <span className="calc-val">{formatRam(config.ram)}</span></label>
                            <input type="range" min="512" max="16384" step="512" value={config.ram}
                                onChange={e => setConfig({ ...config, ram: +e.target.value })} className="calc-slider" />
                        </div>
                        <div className="calc-group">
                            <label>CPU <span className="calc-val">{config.cpu}%</span></label>
                            <input type="range" min="50" max="400" step="50" value={config.cpu}
                                onChange={e => setConfig({ ...config, cpu: +e.target.value })} className="calc-slider" />
                        </div>
                        <div className="calc-group">
                            <label>Disk <span className="calc-val">{config.disk} GB</span></label>
                            <input type="range" min="5" max="100" step="5" value={config.disk}
                                onChange={e => setConfig({ ...config, disk: +e.target.value })} className="calc-slider" />
                        </div>
                        <div className="calc-group">
                            <label>Backups <span className="calc-val">{config.backup}</span></label>
                            <input type="range" min="0" max="10" step="1" value={config.backup}
                                onChange={e => setConfig({ ...config, backup: +e.target.value })} className="calc-slider" />
                        </div>
                        <div className="calc-group">
                            <label>Allocations <span className="calc-val">{config.alloc}</span></label>
                            <input type="range" min="0" max="10" step="1" value={config.alloc}
                                onChange={e => setConfig({ ...config, alloc: +e.target.value })} className="calc-slider" />
                        </div>
                        <div className="calc-group">
                            <label>Databases <span className="calc-val">{config.db}</span></label>
                            <input type="range" min="0" max="5" step="1" value={config.db}
                                onChange={e => setConfig({ ...config, db: +e.target.value })} className="calc-slider" />
                        </div>
                    </div>
                    <div className="calc-summary">
                        <div className="summary-card">
                            <h3>Your Configuration</h3>
                            <div className="summary-items">
                                <div className="summary-row"><span>Type</span><span>{hostingTypes.find(t => t.id === config.type)?.name}</span></div>
                                <div className="summary-row"><span>Node</span><span>{nodes.find(n => n.id === config.node)?.flag} {nodes.find(n => n.id === config.node)?.name}</span></div>
                                <div className="summary-row"><span>RAM</span><span>{formatRam(config.ram)}</span></div>
                                <div className="summary-row"><span>CPU</span><span>{config.cpu}%</span></div>
                                <div className="summary-row"><span>Disk</span><span>{config.disk} GB</span></div>
                                <div className="summary-row"><span>Backups</span><span>{config.backup}</span></div>
                                <div className="summary-row"><span>Allocations</span><span>{config.alloc}</span></div>
                                <div className="summary-row"><span>Databases</span><span>{config.db}</span></div>
                            </div>
                            <div className="summary-price">
                                <span>Monthly Price</span>
                                <span className="price-display">${price}<span>/mo</span></span>
                            </div>
                            {config.node === 'sg' && (
                                <div className="sg-notice">
                                    <span>⚡</span> Singapore nodes have 40% premium for APAC low latency
                                </div>
                            )}
                            <button className="btn-primary btn-block">Deploy Now</button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
