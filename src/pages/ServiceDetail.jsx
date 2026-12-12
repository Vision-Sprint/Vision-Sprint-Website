import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link, Navigate, useParams } from 'react-router-dom';
import Banner from '../components/Banner/Banner';
import Header from '../components/Header/Header';
import Footer from '../components/Footer/Footer';
import { serviceBySlug } from '../data/serviceCatalog';
import './ServiceDetail.css';

function ServiceDetail() {
  const { slug } = useParams();
  const service = serviceBySlug[slug];

  if (!service) {
    return <Navigate to="/services" replace />;
  }

  return (
    <div className="App">
      <Helmet>
        <title>{`${service.title} | Vision Sprint Services`}</title>
        <meta name="description" content={service.description} />
        <link rel="canonical" href={`https://www.visionsprint.co.za/services/${service.slug}`} />
      </Helmet>

      <div>
        <div className="white-gradient" />
        <Banner />
        <Header />

        <main className="service-detail-page">
          <section className="service-detail-hero" aria-label={`${service.title} hero`}>
            <div className="service-detail-hero-shell">
              <div className="service-detail-hero-copy">
                <p className="service-detail-eyebrow">{service.groupTitle}</p>
                <h1>{service.title}</h1>
                <p>{service.heroDescription}</p>
                <Link to="/discuss-project" className="service-detail-hero-cta">
                  Book a 15 min call
                </Link>
              </div>

              <div className="service-detail-hero-icon-wrap" aria-hidden="true">
                <img src={service.icon} alt="" className="service-detail-hero-icon" />
              </div>
            </div>
          </section>

          <section className="service-detail-content">
            <h2>What this service helps you achieve</h2>
            <p>{service.description}</p>
            <p>
              We deliver this through focused sprint execution, transparent communication, and
              practical implementation aligned to your business goals.
            </p>
            <div className="service-detail-actions">
              <Link to="/discuss-project" className="service-detail-primary-btn">
                Discuss this service
              </Link>
              <Link to="/services" className="service-detail-secondary-btn">
                Back to all services
              </Link>
            </div>
          </section>
        </main>

        <Footer />
      </div>
    </div>
  );
}

export default ServiceDetail;
