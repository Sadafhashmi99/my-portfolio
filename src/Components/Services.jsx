import React, { useState } from 'react';
import { Code2, Palette, Smartphone, ArrowRight } from 'lucide-react';

const servicesCards = [
    {
        number: '01',
        title: 'Mobile Apps',
        desc: 'I build cross-platform mobile apps for iOS and Android using React Native, with smooth, native-like performance.',
        icon: Smartphone,
    },
    {
        number: '02',
        title: 'UI Implementation',
        desc: 'I turn Figma and XD designs into pixel-perfect, responsive screens for mobile and web, matching every spacing, color, and font so the final product looks exactly like the design',
        icon: Palette,
    },
    {
        number: '03',
        title: 'Web Development',
        desc: 'I build fast, responsive websites and web applications using React.js and Next.js, with clean UI and smooth performance',
        icon: Code2,
    },

];

export default function Services() {
    const [activeCard, setActiveCard] = useState(0);

    return (
        <section id="services" className="services-section">
            <div className="container">
                {/* Section Header */}
                <div className="services-header">
                    <h2 className="services-title">
                        <span className="gradient-text">My Quality</span> Services
                    </h2>
                    <p className="services-desc">
                        I create modern, responsive web and mobile experiences with clean code, intuitive design, and seamless functionality.
                    </p>
                </div>

                {/* 3-Column Services Card Grid */}
                <div className="services-grid">
                    {servicesCards.map((service, index) => {
                        const IconComponent = service.icon;
                        const isActive = activeCard === index;

                        return (
                            <div
                                key={service.number}
                                className={`service-card ${isActive ? 'active' : ''}`}
                                onMouseEnter={() => setActiveCard(index)}
                            >
                                {/* Top Content */}
                                <div>
                                    {/* Icon Badge */}
                                    <div className="service-card-icon-box">
                                        <IconComponent size={28} strokeWidth={2.2} />
                                    </div>

                                    {/* Title */}
                                    <h3 className="service-card-title">{service.title}</h3>

                                    {/* Description */}
                                    <p className="service-card-desc">{service.desc}</p>
                                </div>

                                {/* Bottom Row: Learn More + Watermark Number */}
                                <div className="service-card-bottom">
                                    <a href="#contact" className="service-learn-more">
                                        <span>Learn More</span>
                                        <ArrowRight size={17} strokeWidth={2.2} />
                                    </a>

                                    <span className="service-watermark-number">
                                        {service.number}
                                    </span>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
