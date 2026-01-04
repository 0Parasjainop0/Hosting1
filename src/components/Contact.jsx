import { useState } from 'react'
import './Contact.css'

export default function Contact() {
    const [submitted, setSubmitted] = useState(false)

    const handleSubmit = (e) => {
        e.preventDefault()
        setSubmitted(true)
        setTimeout(() => setSubmitted(false), 3000)
    }

    return (
        <section className="contact" id="contact">
            <div className="container">
                <div className="section-header">
                    <span className="section-tag">Contact</span>
                    <h2 className="section-title">Get in <span className="gradient-text">Touch</span></h2>
                </div>
                <div className="contact-wrapper">
                    <div className="contact-info">
                        <div className="contact-card">
                            <div className="contact-icon">📧</div>
                            <h4>Email</h4>
                            <p>support@primevault.host</p>
                        </div>
                        <div className="contact-card">
                            <div className="contact-icon">💬</div>
                            <h4>Discord</h4>
                            <p>discord.gg/primevault</p>
                        </div>
                        <div className="contact-card">
                            <div className="contact-icon">⏱️</div>
                            <h4>Response Time</h4>
                            <p>Usually within 1 hour</p>
                        </div>
                    </div>
                    <form className="contact-form" onSubmit={handleSubmit}>
                        {submitted ? (
                            <div className="success-msg">
                                <span>✅</span>
                                <p>Message sent! We'll get back to you soon.</p>
                            </div>
                        ) : (
                            <>
                                <div className="form-row">
                                    <div className="form-group">
                                        <label>Name</label>
                                        <input type="text" required placeholder="Your name" />
                                    </div>
                                    <div className="form-group">
                                        <label>Email</label>
                                        <input type="email" required placeholder="you@example.com" />
                                    </div>
                                </div>
                                <div className="form-group">
                                    <label>Subject</label>
                                    <select required>
                                        <option value="">Select a topic</option>
                                        <option>Sales Inquiry</option>
                                        <option>Technical Support</option>
                                        <option>Billing Question</option>
                                        <option>Partnership</option>
                                    </select>
                                </div>
                                <div className="form-group">
                                    <label>Message</label>
                                    <textarea rows="5" required placeholder="How can we help?"></textarea>
                                </div>
                                <button type="submit" className="btn-primary btn-block">Send Message</button>
                            </>
                        )}
                    </form>
                </div>
            </div>
        </section>
    )
}
