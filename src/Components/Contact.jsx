import React, { useState } from 'react';
import { Mail, Phone, MapPin, ArrowRight, CheckCircle2 } from 'lucide-react';

export default function Contact() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: '',
    });

    const [submitted, setSubmitted] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [errorMsg, setErrorMsg] = useState('');

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!formData.name || !formData.email || !formData.message || isSubmitting) return;

        setIsSubmitting(true);
        setErrorMsg('');

        try {
            const response = await fetch('https://api.web3forms.com/submit', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Accept: 'application/json',
                },
                body: JSON.stringify({
                    access_key: 'adc93e2d-4b22-40cc-a987-4b5dac256536',
                    name: formData.name,
                    email: formData.email,
                    subject: formData.subject || 'New Portfolio Inquiry',
                    message: formData.message,
                }),
            });

            const result = await response.json();

            if (result.success) {
                setSubmitted(true);
                setFormData({ name: '', email: '', subject: '', message: '' });
                setTimeout(() => {
                    setSubmitted(false);
                }, 4000);
            } else {
                setErrorMsg(result.message || 'Failed to send message. Please try again.');
            }
        } catch {
            setErrorMsg('Network error. Please try again later.');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <section id="contact" className="contact-section position-relative">
            {/* Background Glow Accents */}
            <div className="contact-glow-top"></div>
            <div className="contact-glow-bottom"></div>

            <div className="container position-relative">
                {/* Main Section Header */}
                <div className="text-center mb-5">
                    <h2 className="contact-main-title">
                        Let's Work <span className="gradient-text">Together</span>
                    </h2>
                    <p className="contact-subtitle">
                        Have a project in mind? Let's discuss how I can help bring your ideas to life
                    </p>
                </div>

                <div className="row g-5 align-items-start">
                    {/* Left Column: Contact Info & Details */}
                    <div className="col-lg-5">
                        <div className="contact-left-content">
                            <h3 className="contact-heading">Let's talk about your project</h3>
                            <p className="contact-desc">
                                I'm always interested in hearing about new projects and opportunities.
                                Whether you have a question or just want to say hi, feel free to reach out!
                            </p>

                            {/* Contact Info Cards */}
                            <div className="contact-info-list">
                                {/* Email Card */}
                                <a href="mailto:sadafhashmi735@gmail.com" className="contact-info-card">
                                    <div className="contact-icon-box icon-email">
                                        <Mail size={22} />
                                    </div>
                                    <div className="contact-info-text">
                                        <span className="contact-info-label">Email</span>
                                        <span className="contact-info-value">sadafhashmi735@gmail.com</span>
                                    </div>
                                </a>

                                {/* Phone Card */}
                                <a href="tel:+1234567890" className="contact-info-card">
                                    <div className="contact-icon-box icon-phone">
                                        <Phone size={22} />
                                    </div>
                                    <div className="contact-info-text">
                                        <span className="contact-info-label">Phone</span>
                                        <span className="contact-info-value">+91 8826637875</span>
                                    </div>
                                </a>

                                {/* Location Card */}
                                <div className="contact-info-card">
                                    <div className="contact-icon-box icon-location">
                                        <MapPin size={22} />
                                    </div>
                                    <div className="contact-info-text">
                                        <span className="contact-info-label">Location</span>
                                        <span className="contact-info-value">New Delhi, India</span>
                                    </div>
                                </div>
                            </div>

                            {/* Social Media Links */}
                            <div className="contact-social-section">
                                <p className="social-label">Follow me on social media</p>
                                <div className="social-icons-row">
                                    {/* GitHub */}
                                    <a
                                        href="https://github.com"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="social-icon-btn"
                                        aria-label="GitHub"
                                    >
                                        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                                            <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                                        </svg>
                                    </a>

                                    {/* LinkedIn */}
                                    <a
                                        href="https://www.linkedin.com/in/sadaf-hashmi-096122169"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="social-icon-btn"
                                        aria-label="LinkedIn"
                                    >
                                        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                                            <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451c.979 0 1.778-.773 1.778-1.729V1.73C24 .774 23.205 0 22.222 0h.003z" />
                                        </svg>
                                    </a>

                                    {/* Instagram */}
                                    <a
                                        href="https://instagram.com"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="social-icon-btn"
                                        aria-label="Instagram"
                                    >
                                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                            <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                                            <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                                            <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                                        </svg>
                                    </a>

                                    {/* Portfolio / Website */}
                                    <a
                                        href="#home"
                                        className="social-icon-btn"
                                        aria-label="Website"
                                    >
                                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                            <circle cx="12" cy="12" r="10" />
                                            <line x1="2" y1="12" x2="22" y2="12" />
                                            <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                                        </svg>
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Contact Form Card */}
                    <div className="col-lg-7">
                        <div className="contact-form-card">
                            {submitted ? (
                                <div className="contact-success-state text-center py-5">
                                    <CheckCircle2 size={56} className="text-success mb-3 animate-bounce" />
                                    <h4 className="text-white fw-bold mb-2">Message Sent Successfully!</h4>
                                    <p className="text-secondary">
                                        Thank you for reaching out. I'll get back to you as soon as possible.
                                    </p>
                                </div>
                            ) : (
                                <form onSubmit={handleSubmit} className="contact-form">
                                    {/* Name and Email Row */}
                                    <div className="row g-3 mb-3">
                                        <div className="col-md-6">
                                            <label htmlFor="name" className="form-label-custom">
                                                Your Name
                                            </label>
                                            <input
                                                type="text"
                                                id="name"
                                                name="name"
                                                value={formData.name}
                                                onChange={handleChange}
                                                placeholder="e.g. Rahul Sharma"
                                                required
                                                className="form-control-custom"
                                            />
                                        </div>
                                        <div className="col-md-6">
                                            <label htmlFor="email" className="form-label-custom">
                                                Your Email
                                            </label>
                                            <input
                                                type="email"
                                                id="email"
                                                name="email"
                                                value={formData.email}
                                                onChange={handleChange}
                                                placeholder="you@example.com"
                                                required
                                                className="form-control-custom"
                                            />
                                        </div>
                                    </div>

                                    {/* Subject Input */}
                                    <div className="mb-3">
                                        <label htmlFor="subject" className="form-label-custom">
                                            Subject
                                        </label>
                                        <input
                                            type="text"
                                            id="subject"
                                            name="subject"
                                            value={formData.subject}
                                            onChange={handleChange}
                                            placeholder="Project Inquiry"
                                            className="form-control-custom"
                                        />
                                    </div>

                                    {/* Message Input */}
                                    <div className="mb-4">
                                        <label htmlFor="message" className="form-label-custom">
                                            Message
                                        </label>
                                        <textarea
                                            id="message"
                                            name="message"
                                            rows="5"
                                            value={formData.message}
                                            onChange={handleChange}
                                            placeholder="Tell me about your project..."
                                            required
                                            className="form-control-custom form-textarea-custom"
                                        ></textarea>
                                    </div>

                                    {errorMsg && (
                                        <p className="text-danger small mb-3">{errorMsg}</p>
                                    )}

                                    {/* Submit Button */}
                                    <button
                                        type="submit"
                                        className="btn-send-message w-100"
                                        disabled={isSubmitting}
                                    >
                                        <span>{isSubmitting ? 'Sending...' : 'Send Message'}</span>
                                        <ArrowRight size={18} className="btn-send-icon" />
                                    </button>
                                </form>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
