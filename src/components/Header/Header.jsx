import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { serviceGroups } from '../../data/serviceCatalog';
import './Header.css';

const megaMenuGroups = [
  {
    title: 'Software Development Services',
    links: [
      ['Website/web app development', 'website-web-app-development'],
      ['User Experience Design', 'user-experience-design'],
      ['Software Testing', 'software-testing-maintenance'],
      ['Application Migration', 'app-solution-migration'],
      ['Mobile app development', 'mobile-app-development'],
    ],
  },
  {
    title: 'Business Consulting Services',
    links: [
      ['AI and Digital Transformation Consulting', 'ai-digital-transformation-consulting'],
      ['IT Project Management', 'it-project-management'],
      ['Business Analysis Consulting Services', 'business-analysis-process-optimization'],
      ['Tech and AI Implementation', 'tech-ai-implementation'],
      ['Strategy and Operations Consulting', 'strategy-operations-consulting'],
    ],
  },
  {
    title: 'Digital marketing Services',
    links: [
      ['Technical SEO & AI Search Optimization (AEO/GEO)', 'technical-seo-website-optimization'],
      ['Analytics & Conversion Tracking (GA4 & PostHog)', 'analytics-tracking'],
      ['Brand Identity & Visual Design', 'brand-identity-visual-design'],
      ['Conversion Rate Optimization (CRO)', 'conversion-rate-optimization'],
      ['Content Strategy & Local SEO', 'content-strategy-local-seo'],
    ],
  },
];

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isMobileServicesOpen, setIsMobileServicesOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <section className="header-root relative bg-white w-full">
      <div className="header-container w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo section */}
          <Link to="/" className="flex items-center">
            <img src="/vision_sprint_logo123.png" alt="logo" className="w-10" />
            <h3 className="ml-4 font-semibold text-black">Vision Sprint</h3>
          </Link>

          {/* Desktop Navigation - Hidden below 815px */}
          <nav className="header-desktop-nav hidden min-[815px]:flex items-center" aria-label="Main navigation">
            <div className="services-nav-item">
              <Link to="/services" className="header-nav-link" aria-haspopup="true">
                Our Services
              </Link>
            </div>
            <a href="/#Portfolio" className="header-nav-link">
              Portfolio
            </a>
            <Link to="/blog" className="header-nav-link">
              Blog
            </Link>
            <Link to="/discuss-project" className="header-nav-link">
              Contact Us
            </Link>
          </nav>

          {/* Desktop Button - Hidden below 815px */}
          <div className="header-desktop-cta hidden min-[815px]:flex items-center">
            <Link to="/discovery-call" className="header-cta">
              Discuss a Project
            </Link>
          </div>

          {/* Mobile menu button - Visible below 815px */}
          <div className="min-[815px]:hidden">
            <button
              onClick={toggleMenu}
              className="p-2 rounded-md text-gray-600 hover:text-orange-500 focus:outline-none"
            >
              {isMenuOpen ? (
                // X icon
                <svg
                  className="h-6 w-6"
                  fill="none"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path d="M6 18L18 6M6 6l12 12"></path>
                </svg>
              ) : (
                // Hamburger icon
                <svg
                  className="h-6 w-6"
                  fill="none"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path d="M4 6h16M4 12h16M4 18h16"></path>
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      <div className="services-dropdown" aria-label="Services menu">
        <div className="services-dropdown-grid">
          {megaMenuGroups.map((group) => (
            <section className="services-dropdown-group" key={group.title}>
              <h2 className="services-dropdown-heading">{group.title}</h2>
              <ul>
                {group.links.map(([title, slug]) => (
                  <li key={slug}>
                    <Link to={`/services/${slug}`}>{title}</Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
          <section className="services-dropdown-promo">
            <h2>Launch in 14 Days</h2>
            <p>
              Need a <strong>high-converting website</strong> or <strong>MVP fast?</strong> See how our fixed-scope design &amp; dev sprints work.
            </p>
            <Link to="/discuss-project" className="services-dropdown-button">View Sprint Packages</Link>
          </section>
        </div>
      </div>

      {/* Mobile menu - Visible below 815px */}
      {isMenuOpen && (
        <div className="mobile-menu min-[815px]:hidden absolute top-16 left-0 w-full bg-white shadow-lg z-50">
          <div className="px-4 pt-2 pb-4 space-y-4">
            <div className="mobile-services">
              <div className="mobile-services-row">
                <Link to="/services" onClick={closeMenu}>Our Services</Link>
                <button
                  type="button"
                  aria-label="Toggle service links"
                  aria-expanded={isMobileServicesOpen}
                  onClick={() => setIsMobileServicesOpen((open) => !open)}
                >
                  {isMobileServicesOpen ? '−' : '+'}
                </button>
              </div>
              {isMobileServicesOpen && (
                <div className="mobile-service-links">
                  {serviceGroups.flatMap((group) => group.cards).map((service) => (
                    <Link key={service.slug} to={`/services/${service.slug}`} onClick={closeMenu}>
                      {service.title}
                    </Link>
                  ))}
                </div>
              )}
            </div>
            <a
              href="/#Portfolio"
              onClick={closeMenu}
              className="block text-gray-600 hover:text-orange-500 transition-colors duration-300"
            >
              Portfolio
            </a>
            <Link
              to="/blog"
              onClick={closeMenu}
              className="block text-gray-600 hover:text-orange-500 transition-colors duration-300"
            >
              Blog
            </Link>
            <Link
              to="/discuss-project"
              onClick={closeMenu}
              className="block text-gray-600 hover:text-orange-500 transition-colors duration-300"
            >
              Contact Us
            </Link>
          </div>
        </div>
      )}
    </section>
  );
};

export default Header;
