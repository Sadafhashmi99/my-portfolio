import React, { useState } from 'react';
import { ExternalLink, ArrowRight, Smartphone, ChevronDown, ChevronUp } from 'lucide-react';
import { Images } from '../assets/Images';

const projects = [
  {
    id: 1,
    title: 'CareStyle',
    category: 'Mobile App',
    tech: 'React Native',
    image: Images.CareStyle,
    description:
      'On-demand service booking app for beauty, repair, and cleaning services. Integrated Firebase and Redux for real-time state & backend management, allowing users to schedule home or service center visits.',
    liveUrl: 'https://play.google.com/store/apps/details?id=com.carestyle',
    type: 'mobile',
  },
  {
    id: 2,
    title: 'MSME Global Mart',
    category: 'Mobile App',
    tech: 'React Native',
    image: Images.Msme,
    description:
      'A cross-platform B2B mobile marketplace connecting MSMEs with buyers & suppliers. Integrated business enrollment, trade leads, tender listings, advertisements, and success stories with custom responsive UI.',
    liveUrl: 'https://play.google.com/store/apps/details?id=com.msmeglobalmart',
    type: 'mobile',
  },
  {
    id: 3,
    title: 'PushTime',
    category: 'Web App',
    tech: 'React JS',
    image: Images.PushTime,
    description:
      'Developed a comprehensive user management system with full CRUD operations, advanced search, filtering, and data export. Designed a responsive UI with dark/light theme and role-based access control.',
    liveUrl: 'https://pushtimeapp.com/dashboard',
    type: 'web',
  },
  {
    id: 4,
    title: 'Glenssy',
    category: 'Mobile App',
    tech: 'React Native',
    image: Images.Glenssy,
    description:
      'Cross-platform print, passport photo, and studio booking app. Built with Redux Toolkit, Google ML Kit face validation, Stripe checkout, Firebase notifications, and Socket.io for real-time tracking and chat.',
    liveUrl: 'https://play.google.com/store/apps/details?id=com.glenssy_app&pcampaignid=web_share',
    type: 'mobile',
  },
];

export default function Work() {
  const [showAll, setShowAll] = useState(false);
  const visibleProjects = showAll ? projects : projects.slice(0, 3);
  return (
    <section id="works" className="work-section position-relative">
      {/* Background Glow Accents */}
      <div className="work-glow-top"></div>
      <div className="work-glow-bottom"></div>

      <div className="container position-relative">
        {/* Section Header */}
        <div className="text-center mb-5">
          <h2 className="work-main-title">
            Selected <span className="gradient-text">Work</span>
          </h2>
          <p className="work-subtitle">
            A collection of my recent work showcasing creativity and technical expertise
          </p>
        </div>

        {/* Projects Grid */}
        <div className="row g-4 justify-content-center">
          {visibleProjects.map((project) => (
            <div key={project.id} className="col-lg-4 col-md-6 col-12">
              <div className="project-card">
                {/* Project Image Box (Clean, no blur, no hover overlay button) */}
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-image-box d-block"
                  title={`Open ${project.title}`}
                >
                  <img
                    src={project.image}
                    alt={project.title}
                    className="project-img"
                  />
                </a>

                {/* Project Content */}
                <div className="project-card-body">
                  {/* Category & Tech Badges */}
                  <div className="project-tags-row">
                    <span className="badge-category">{project.category}</span>
                    <span className="badge-tech">{project.tech}</span>
                  </div>

                  {/* Title */}
                  <h3 className="project-card-title">{project.title}</h3>

                  {/* Description */}
                  <p className="project-card-desc">{project.description}</p>

                  {/* Card Footer with Links */}
                  <div className="project-card-footer">
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-view-link"
                    >
                      <span>View Project</span>
                      <ArrowRight size={17} className="arrow-icon" />
                    </a>

                    <div className="project-action-icons">
                      {project.type === 'mobile' ? (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="icon-link-btn"
                          title="Play Store App"
                        >
                          <Smartphone size={18} />
                        </a>
                      ) : (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="icon-link-btn"
                          title="Open Live Website"
                        >
                          <ExternalLink size={18} />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View More / Show Less Button */}
        {projects.length > 3 && (
          <div className="text-center mt-5">
            <button
              type="button"
              className="btn-lets-talk"
              onClick={() => setShowAll((prev) => !prev)}
            >
              <span>{showAll ? 'View Less' : 'View More'}</span>
              {showAll ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
