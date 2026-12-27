import React, { useState, useEffect } from 'react';
import { Phone } from 'lucide-react';
import { Images } from '../assets/Images';

const navItems = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Works', href: '#works' },
    { name: 'Skills', href: '#skills' },
    { name: 'Contact', href: '#contact' },
];

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [activeItem, setActiveItem] = useState('Home');

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 20) {
                setScrolled(true);
            } else {
                setScrolled(false);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleLinkClick = (name) => {
        setActiveItem(name);
        setIsOpen(false);
    };

    return (
        <nav className={`navbar navbar-expand-lg custom-navbar ${scrolled ? 'scrolled' : ''}`}>
            <div className="container d-flex align-items-center justify-content-between flex-wrap">
                {/* Brand / Logo */}
                <a className="navbar-brand d-flex align-items-center py-0 me-0" href="#home">
                    <img
                        src={Images.Logo}
                        alt="Logo"
                        className="navbar-brand-logo"
                    />
                </a>

                {/* Mobile Hamburger Toggle Button */}
                <button
                    className={`navbar-toggler-custom d-lg-none ${isOpen ? 'open' : ''}`}
                    type="button"
                    onClick={() => setIsOpen(!isOpen)}
                    aria-expanded={isOpen}
                    aria-label="Toggle navigation"
                >
                    <span className="toggler-bar"></span>
                    <span className="toggler-bar"></span>
                    <span className="toggler-bar"></span>
                </button>

                {/* Collapsible Nav Links & CTA */}
                <div className={`navbar-collapse ${isOpen ? 'show' : ''}`}>
                    <ul className="navbar-nav ms-auto align-items-lg-center">
                        {navItems.map((item) => {
                            const isActive = activeItem === item.name;
                            return (
                                <li className="nav-item" key={item.name}>
                                    <a
                                        href={item.href}
                                        className={`nav-link-item ${isActive ? 'active' : ''}`}
                                        onClick={() => handleLinkClick(item.name)}
                                    >
                                        {item.name}
                                    </a>
                                </li>
                            );
                        })}

                        {/* CTA "Call Now" Button */}
                        <li className="nav-item ms-lg-3 mt-2 mt-lg-0">
                            <a
                                href="tel:+918826637875"
                                className="btn-call-now"
                                onClick={() => setIsOpen(false)}
                            >
                                <Phone size={16} fill="white" strokeWidth={0} />
                                <span>Call Now</span>
                            </a>
                        </li>
                    </ul>
                </div>
            </div>
        </nav>
    );
}
