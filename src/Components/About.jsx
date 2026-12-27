import React from 'react';
import { MessageSquare, Download, Clock, MapPin, Briefcase, Mail } from 'lucide-react';
import { Images } from '../assets/Images';

export default function About() {
    const infoCards = [
        {
            icon: Clock,
            label: 'Experience',
            value: '4+ Years',
        },
        {
            icon: MapPin,
            label: 'Location',
            value: 'New Delhi, India',
        },
        {
            icon: Briefcase,
            label: 'Availability',
            value: 'Full-time / Freelance',
        },
        {
            icon: Mail,
            label: 'Email',
            value: 'sadafhashmi735@gmail.com',
            href: 'mailto:sadafhashmi735@gmail.com',
        },
    ];

    const expertiseData = [
        {
            category: 'Mobile',
            skills: ['React Native', 'React Navigation'],
        },
        {
            category: 'Frontend',
            skills: ['React.js', 'Next.js', 'JavaScript (ES6+)', 'HTML5/CSS3', 'Tailwind CSS', 'Bootstrap'],
        },
        {
            category: 'State & APIs & Real time integrations',
            skills: ['Redux Toolkit', 'REST APIs', 'Axios', 'Firebase', "Socket.io", "Crashlytics"],
        },
        {
            category: 'Integrations & Tools',
            skills: ['Git', 'Postman', "VS Code", "Google ML Kit", "Google Maps", "Google ML Kit", "Stripe Integration"],
        },
    ];

    return (
        <section id="about" className="about-section position-relative">
            <div className="container">
                {/* Section Header */}
                <div className="text-center mb-5">
                    <h2 className="work-main-title">
                        About <span className="gradient-text">Me</span>
                    </h2>
                    <p className="contact-subtitle">
                        Get to know my background, technical expertise, and what drives my work
                    </p>
                </div>

                {/* Top Bento Row: Profile Card + Bio Card */}
                <div className="row g-4 align-items-stretch">
                    {/* Left Column: Profile Photo Card */}
                    <div className="col-lg-4 col-md-5">
                        <div className="about-profile-card">
                            <img
                                src={Images.ProfilePhoto1}
                                alt="Sadaf - Mobile App & Frontend Developer"
                                className="about-profile-img"
                            />
                            <div className="about-profile-overlay">
                                <h3 className="about-profile-name">Sadaf</h3>
                                <p className="about-profile-role">Mobile App &amp; Frontend Developer</p>
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Bio Card */}
                    <div className="col-lg-8 col-md-7">
                        <div className="about-bio-card">
                            <h3 className="about-title">
                                I'm Sadaf, a{' '}
                                <span className="gradient-text">Mobile App &amp; Frontend Developer</span>
                            </h3>

                            <p className="about-desc">
                                I'm a passionate developer with over 4 years of experience building scalable
                                mobile applications and web applications. I've worked on live products like
                                MSME Global Mart, TiffinStash, and CareStyle, from clean UI to REST API integration.
                            </p>
                            <p className="about-desc">
                                I focus on writing clean, reusable code and delivering responsive, pixel-perfect
                                interfaces across Android, iOS, and the web. I enjoy collaborating with backend
                                teams to ship smooth, end-to-end features.
                            </p>

                            {/* Action Buttons */}
                            <div className="about-actions">
                                <a href="#contact" className="btn-lets-talk">
                                    <MessageSquare size={18} className="btn-icon" />
                                    <span>Let's Talk</span>
                                </a>
                                <a
                                    href="/Sadaf%20React%20Native%20Dev%20Resume.pdf"
                                    download="Sadaf React Native Dev Resume.pdf"
                                    className="btn-download-resume-pill"
                                >
                                    <Download size={18} className="btn-icon" />
                                    <span>Download Resume</span>
                                </a>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Middle Row: Quick Info Cards */}
                <div className="about-info-grid">
                    {infoCards.map((item) => {
                        const IconComponent = item.icon;
                        return (
                            <div key={item.label} className="about-info-card">
                                <div className="about-info-icon">
                                    <IconComponent size={20} />
                                </div>
                                <div className="about-info-text">
                                    <span className="info-label">{item.label}</span>
                                    {item.href ? (
                                        <a href={item.href} className="info-value info-link">
                                            {item.value}
                                        </a>
                                    ) : (
                                        <span className="info-value">{item.value}</span>
                                    )}
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* Bottom Section: My Expertise Cards */}
                <div className="about-expertise-section">
                    <div className="about-expertise-header">
                        <h3 className="about-expertise-title">My expertise</h3>
                        <span className="about-expertise-line"></span>
                    </div>

                    <div className="about-expertise-grid">
                        {expertiseData.map((item) => (
                            <div key={item.category} className="expertise-card">
                                <div className="expertise-card-head">
                                    <span className="expertise-dot"></span>
                                    <span className="expertise-category-label">{item.category}</span>
                                </div>
                                <div className="expertise-tags">
                                    {item.skills.map((skill) => (
                                        <span key={skill} className="expertise-pill">
                                            {skill}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
