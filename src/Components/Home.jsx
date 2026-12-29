import React from 'react';
import { Download, Code2, Palette, Send, Smartphone } from 'lucide-react';
import { Images } from '../assets/Images';

export default function Home() {
    return (
        <section id="home" className="hero-section">
            <div className="container">
                <div className="row align-items-center">
                    {/* Left Column: Text & CTA */}
                    <div className="col-lg-6 mb-5 mb-lg-0">
                        {/* Status Pill Badge */}
                        <div className="hero-status-pill">
                            <span className="status-dot"></span>
                            <span>Open to full-time and freelance work</span>
                        </div>

                        <h4 className="hero-subtitle">Hi, I'm Sadaf</h4>

                        <h1 className="hero-title">
                            <span className="hero-title-line hero-title-line-nowrap">I build mobile and web</span>{' '}
                            <span className="hero-title-line hero-title-line-nowrap">apps <span className="gradient-text">people enjoy using.</span></span>
                        </h1>

                        <p className="hero-desc">
                            Frontend and mobile developer with 4+ years of experience in React Native and
                            React.js. From clean UI to REST API integration, I ship apps that are live on
                            the Play Store and the web.
                        </p>

                        {/* Tech Stack Pills */}
                        <div className="hero-tech-pills">
                            <span className="tech-pill">React Native</span>
                            <span className="tech-pill">React.js</span>
                            <span className="tech-pill">Next.js</span>
                            <span className="tech-pill">Redux Toolkit</span>
                        </div>

                        <div className="d-flex align-items-center gap-3 hero-actions flex-wrap">
                            {/* Download CV CTA */}
                            <a
                                href="/Sadaf%20React%20Native%20Dev%20Resume.pdf"
                                download="Sadaf React Native Dev Resume.pdf"
                                className="btn-download-cv"
                            >
                                <span>Download CV</span>
                                <Download size={18} strokeWidth={2.2} />
                            </a>

                            {/* Hire Me CTA */}
                            <a href="#contact" className="btn-hire-me">
                                <span>Hire Me</span>
                                <Send size={16} strokeWidth={2.2} />
                            </a>
                        </div>
                    </div>

                    {/* Right Column: Hero Image with Floating Badges */}
                    <div className="col-lg-6">
                        <div className="hero-image-wrapper">
                            {/* Backdrop Circle Accent */}
                            <div className="hero-backdrop-circle"></div>

                            {/* Floating Box 1 (Left): React Native */}
                            <div className="floating-badge badge-top-left">
                                <span className="floating-badge-icon">
                                    <Smartphone size={20} strokeWidth={2.2} />
                                </span>
                                <span className="floating-badge-text">React Native</span>
                            </div>

                            {/* Main Profile Image */}
                            <div className="hero-image-card">
                                <img
                                    src={Images.ProfilePhoto2}
                                    alt="Sadaf - Portfolio"
                                    loading="eager"
                                />
                            </div>

                            {/* Floating Box 2 (Bottom Right): React.js & Next.js */}
                            <div className="floating-badge badge-bottom-right">
                                <span className="floating-badge-icon">
                                    <Code2 size={20} strokeWidth={2.2} />
                                </span>
                                <span className="floating-badge-text">React.js & Next.js</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
