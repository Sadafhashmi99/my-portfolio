import React, { useState } from 'react';
import { Images } from '../assets/Images';

// Tech SVG Icons
const Icons = {
    react: () => (
        <svg width="46" height="46" viewBox="0 0 115.3 100" fill="#61DAFB">
            <path d="M57.65 65.25c10.4 0 18.85-6.85 18.85-15.25s-8.45-15.25-18.85-15.25S38.8 41.6 38.8 50s8.45 15.25 18.85 15.25z" />
            <path fill="none" stroke="#61DAFB" strokeWidth="4.5" d="M57.65 83.25c27.5 0 49.8-14.9 49.8-33.25S85.15 16.75 57.65 16.75 7.85 31.65 7.85 50s22.3 33.25 49.8 33.25z" />
            <path fill="none" stroke="#61DAFB" strokeWidth="4.5" transform="rotate(60 57.65 50)" d="M57.65 83.25c27.5 0 49.8-14.9 49.8-33.25S85.15 16.75 57.65 16.75 7.85 31.65 7.85 50s22.3 33.25 49.8 33.25z" />
            <path fill="none" stroke="#61DAFB" strokeWidth="4.5" transform="rotate(120 57.65 50)" d="M57.65 83.25c27.5 0 49.8-14.9 49.8-33.25S85.15 16.75 57.65 16.75 7.85 31.65 7.85 50s22.3 33.25 49.8 33.25z" />
        </svg>
    ),
    nextjs: () => (
        <svg width="44" height="44" viewBox="0 0 180 180" fill="none">
            <circle cx="90" cy="90" r="90" fill="#000000" />
            <path d="M149.508 157.438L69.142 54H54V125.97H66.1136V69.3836L139.999 164.845C143.333 162.614 146.509 160.134 149.508 157.438Z" fill="url(#next-grad)" />
            <rect x="115" y="54" width="12" height="72" fill="url(#next-grad2)" />
            <defs>
                <linearGradient id="next-grad" x1="109" y1="116.5" x2="144.5" y2="160.5" gradientUnits="userSpaceOnUse">
                    <stop stopColor="white" />
                    <stop offset="1" stopColor="white" stopOpacity="0" />
                </linearGradient>
                <linearGradient id="next-grad2" x1="121" y1="54" x2="120.799" y2="106.875" gradientUnits="userSpaceOnUse">
                    <stop stopColor="white" />
                    <stop offset="1" stopColor="white" stopOpacity="0" />
                </linearGradient>
            </defs>
        </svg>
    ),
    javascript: () => (
        <svg width="44" height="44" viewBox="0 0 24 24">
            <rect width="24" height="24" rx="4" fill="#F7DF1E" />
            <path d="M6.75 18.5c-.8 0-1.4-.4-1.7-1l1.3-.8c.2.3.4.6.8.6.4 0 .7-.2.7-.8V11h1.6v5.8c0 1.1-.7 1.7-1.7 1.7zm6.2 0c-1.3 0-2.2-.9-2.2-2.2l1.6-.2c.1.6.5 1 1 1 .5 0 .9-.3.9-.7 0-.5-.3-.7-1.1-.9l-.6-.2c-1.2-.4-1.7-1.1-1.7-2 0-1.2.9-2.1 2.2-2.1 1 0 1.8.5 2.1 1.4l-1.4.6c-.2-.4-.4-.6-.8-.6-.4 0-.7.2-.7.6 0 .4.3.6.9.8l.5.2c1.4.5 1.9 1.1 1.9 2.2 0 1.3-1 2.1-2.6 2.1z" fill="#000000" />
        </svg>
    ),
    html5: () => (
        <svg width="44" height="44" viewBox="0 0 24 24" fill="#E34F26">
            <path d="M2.2 0l1.8 20.3L12 24l8-3.7L21.8 0H2.2zm15.7 6.3h-8.2l.2 2.6h7.7l-.7 8.3L12 18.6l-4.9-1.4-.3-3.6h2.6l.2 1.8 2.4.7 2.4-.7.3-3.3H6.8L6 3.7h12.2l-.3 2.6z" />
        </svg>
    ),
    css3: () => (
        <svg width="44" height="44" viewBox="0 0 24 24" fill="#1572B6">
            <path d="M1.5 0h21l-1.91 21.563L11.977 24l-8.565-2.438L1.5 0zm17.09 4.413L5.41 4.41l.213 2.622 10.125.002-.255 2.716h-6.64l.24 2.573h6.182l-.366 3.523-2.91.804-2.956-.81-.188-2.11h-2.61l.29 3.855L12 19.288l5.373-1.53L18.59 4.414z" />
        </svg>
    ),
    tailwind: () => (
        <svg width="46" height="46" viewBox="0 0 24 24" fill="#38BDF8">
            <path d="M12.001 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C13.666 10.618 15.027 12 18.001 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C16.336 6.182 14.975 4.8 12.001 4.8zm-6 7.2c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624 1.177 1.194 2.538 2.576 5.512 2.576 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C10.336 13.382 8.975 12 6.001 12z" />
        </svg>
    ),
    reactnative: () => (
        <svg width="46" height="46" viewBox="0 0 24 24" fill="none" stroke="#61DAFB" strokeWidth="1.8">
            <circle cx="12" cy="12" r="2.5" fill="#61DAFB" />
            <ellipse cx="12" cy="12" rx="9" ry="4" transform="rotate(30 12 12)" />
            <ellipse cx="12" cy="12" rx="9" ry="4" transform="rotate(90 12 12)" />
            <ellipse cx="12" cy="12" rx="9" ry="4" transform="rotate(150 12 12)" />
        </svg>
    ),
    navigation: () => (
        <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="#7B61FF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polygon points="3 11 22 2 13 21 11 13 3 11" fill="rgba(123, 97, 255, 0.25)" />
        </svg>
    ),
    mui: () => (
        <img
            src={Images.MaterialLogo}
            alt="Material UI"
            width="44"
            height="44"
            style={{ objectFit: 'contain' }}
        />
    ),
    bootstrap: () => (
        <img
            src={Images.BootstrapLogo}
            alt="Bootstrap"
            width="44"
            height="44"
            style={{ objectFit: 'contain' }}
        />
    ),
    sass: () => (
        <img
            src={Images.SassLogo}
            alt="Sass"
            width="46"
            height="46"
            style={{ objectFit: 'contain' }}
        />
    ),
};

const technicalSkills = [
    // Frontend
    { name: 'React.js', category: 'Frontend', icon: 'react' },
    { name: 'Next.js', category: 'Frontend', icon: 'nextjs' },
    { name: 'JavaScript (ES6+)', category: 'Frontend', icon: 'javascript' },
    { name: 'HTML5', category: 'Frontend', icon: 'html5' },
    { name: 'CSS3', category: 'Frontend', icon: 'css3' },
    { name: 'Tailwind CSS', category: 'Frontend', icon: 'tailwind' },

    // Mobile
    { name: 'React Native', category: 'Mobile', icon: 'reactnative' },
    { name: 'React Navigation', category: 'Mobile', icon: 'navigation' },

    // UI Libraries
    { name: 'Material UI', category: 'UI Libraries', icon: 'mui' },
    { name: 'Bootstrap', category: 'UI Libraries', icon: 'bootstrap' },
    { name: 'Sass', category: 'UI Libraries', icon: 'sass' },
];

const categories = [
    'All',
    'Frontend',
    'Mobile',
    'UI Libraries',
];

export default function Skills() {
    const [selectedCategory, setSelectedCategory] = useState('All');

    const filteredSkills =
        selectedCategory === 'All'
            ? technicalSkills
            : technicalSkills.filter((skill) => skill.category === selectedCategory);

    return (
        <section id="skills" className="skills-section">
            <div className="container">
                {/* Section Header */}
                <div className="skills-header">
                    <h2 className="skills-title">
                        My <span className="gradient-text">Skills</span>
                    </h2>
                    <p className="skills-desc">
                        We put your ideas and thus your wishes in the form of a unique web project that inspires you and your customers.
                    </p>
                </div>

                {/* Filter Tabs */}
                <div className="skills-filter-container">
                    {categories.map((cat) => (
                        <button
                            key={cat}
                            className={`skills-filter-btn ${selectedCategory === cat ? 'active' : ''}`}
                            onClick={() => setSelectedCategory(cat)}
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                {/* Technical Skills Cards Grid */}
                <div className="skills-grid">
                    {filteredSkills.map((skill) => {
                        const IconComponent = Icons[skill.icon] || Icons.react;
                        return (
                            <div key={skill.name} className="skill-card">
                                <div className="skill-icon-wrapper">
                                    <IconComponent />
                                </div>
                                <h4 className="skill-name">{skill.name}</h4>
                                <span className="skill-category">{skill.category}</span>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
