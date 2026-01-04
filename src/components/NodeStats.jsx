import { useState, useEffect } from 'react'
import './NodeStats.css'

const API_KEY = 'ptla_YMILA7Ax0UyqmUgZGaQHVgOS5ADSJ5qwUxNhQScIamR'

export default function NodeStats() {
    const [nodes, setNodes] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)
    const [lastUpdate, setLastUpdate] = useState(null)

    useEffect(() => {
        fetchNodes()
        const interval = setInterval(fetchNodes, 30000)
        return () => clearInterval(interval)
    }, [])

    const fetchNodes = async () => {
        try {
            // Use Vite proxy to bypass CORS
            const res = await fetch('/api/application/nodes', {
                headers: {
                    'Authorization': `Bearer ${API_KEY}`,
                    'Accept': 'application/json',
                    'Content-Type': 'application/json'
                }
            })
            if (!res.ok) throw new Error('API Error')
            const data = await res.json()

            const processedNodes = (data.data || []).map(node => {
                const n = node.attributes
                return {
                    id: n.id,
                    name: n.name,
                    fqdn: n.fqdn,
                    memory: n.memory,
                    disk: n.disk,
                    allocatedMemory: n.allocated_resources?.memory || 0,
                    allocatedDisk: n.allocated_resources?.disk || 0,
                    serverCount: n.allocated_resources?.servers || 0,
                    maintenance: n.maintenance_mode,
                    location: n.location_id
                }
            })

            setNodes(processedNodes)
            setError(null)
            setLastUpdate(new Date())
        } catch (err) {
            console.error('Fetch error:', err)
            setError('Demo Mode')
            setNodes([
                { id: 1, name: 'Germany Node', fqdn: 'de-01.victuscloud.xyz', memory: 65536, disk: 512000, allocatedMemory: 28672, allocatedDisk: 163840, serverCount: 14, maintenance: false, location: 1 },
                { id: 2, name: 'Singapore Node', fqdn: 'sg-01.victuscloud.xyz', memory: 65536, disk: 512000, allocatedMemory: 45056, allocatedDisk: 286720, serverCount: 22, maintenance: false, location: 2 }
            ])
            setLastUpdate(new Date())
        } finally {
            setLoading(false)
        }
    }

    const isGermany = (node) => node.location === 1 || node.name.toLowerCase().includes('germany') || node.name.toLowerCase().includes('de')
    const getFlag = (node) => isGermany(node) ? '🇩🇪' : '🇸🇬'
    const getLocation = (node) => isGermany(node) ? 'Frankfurt, Germany' : 'Singapore'
    const formatMB = (mb) => mb >= 1024 ? `${(mb / 1024).toFixed(1)} GB` : `${mb} MB`

    return (
        <section className="node-stats" id="nodes">
            <div className="container">
                <div className="section-header">
                    <span className="section-tag">⚡ Live Status</span>
                    <h2 className="section-title">Node <span className="gradient-text">Statistics</span></h2>
                    <p className="section-subtitle">Real-time data from Pterodactyl Panel</p>
                </div>

                <div className="status-bar">
                    <div className={`status-indicator ${error ? 'warning' : 'live'}`}>
                        <span className="status-dot"></span>
                        <span>{error || 'Live API Connected'}</span>
                        {lastUpdate && <span className="last-update">• {lastUpdate.toLocaleTimeString()}</span>}
                    </div>
                    <button className="refresh-btn" onClick={fetchNodes} disabled={loading}>
                        <svg className={loading ? 'spinning' : ''} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M23 4v6h-6M1 20v-6h6" /><path d="M3.51 9a9 9 0 0114.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0020.49 15" />
                        </svg>
                        Refresh
                    </button>
                </div>

                <div className="nodes-grid">
                    {loading ? (
                        <div className="loading-state">
                            <div className="loader"></div>
                            <p>Connecting to Pterodactyl API...</p>
                        </div>
                    ) : nodes.map(node => {
                        const memPercent = Math.round((node.allocatedMemory / node.memory) * 100)
                        const diskPercent = Math.round((node.allocatedDisk / node.disk) * 100)
                        const isSG = !isGermany(node)

                        return (
                            <div key={node.id} className={`node-card ${isSG ? 'sg' : ''}`}>
                                <div className="node-header">
                                    <span className="node-flag-lg">{getFlag(node)}</span>
                                    <div className="node-info">
                                        <h3>{node.name}</h3>
                                        <span className="node-location">{getLocation(node)}</span>
                                    </div>
                                    <span className={`node-status ${node.maintenance ? 'offline' : 'online'}`}>
                                        {node.maintenance ? 'Maintenance' : 'Online'}
                                    </span>
                                </div>

                                <div className="node-metrics">
                                    <div className="metric">
                                        <div className="metric-header">
                                            <span>Memory Usage</span>
                                            <span className="metric-value">{memPercent}%</span>
                                        </div>
                                        <div className="metric-bar">
                                            <div className={`metric-fill ${isSG ? 'sg' : ''}`} style={{ width: `${Math.min(memPercent, 100)}%` }}></div>
                                        </div>
                                        <span className="metric-detail">{formatMB(node.allocatedMemory)} / {formatMB(node.memory)}</span>
                                    </div>

                                    <div className="metric">
                                        <div className="metric-header">
                                            <span>Disk Usage</span>
                                            <span className="metric-value">{diskPercent}%</span>
                                        </div>
                                        <div className="metric-bar">
                                            <div className={`metric-fill ${isSG ? 'sg' : ''}`} style={{ width: `${Math.min(diskPercent, 100)}%` }}></div>
                                        </div>
                                        <span className="metric-detail">{formatMB(node.allocatedDisk)} / {formatMB(node.disk)}</span>
                                    </div>

                                    <div className="metric servers-metric">
                                        <span className="servers-label">Active Servers</span>
                                        <span className="servers-count">{node.serverCount}</span>
                                    </div>
                                </div>

                                <div className="node-footer">
                                    <span className="node-fqdn">📡 {node.fqdn}</span>
                                </div>
                            </div>
                        )
                    })}
                </div>
            </div>
        </section>
    )
}
