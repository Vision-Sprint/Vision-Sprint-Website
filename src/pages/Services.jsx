import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import Banner from '../components/Banner/Banner';
import Header from '../components/Header/Header';
import Footer from '../components/Footer/Footer';
import ServiceCard from '../components/ServiceCard/ServiceCard';
import { serviceGroups } from '../data/serviceCatalog';
import './Services.css';

const sprintSteps = [
  {
    title: 'Audit & Scope',
    description:
      'We diagnose your bottlenecks and lock in fixed deliverables and timelines with no vague hourly billing.',
  },
  {
    title: 'Rapid Sprint Build',
    description:
      'Bi-weekly demos and transparent progress keep your product, workflow, and campaign improving in real time.',
  },
  {
    title: 'Launch & Optimize',
    description:
      'We deploy, connect your analytics stack, and tune for performance and conversion from day one.',
  },
];

const faqItems = [
  {
    question: 'Not sure whether I need custom software, process consulting, or marketing first?',
    answer:
      'Start with a strategy call. We will assess your bottlenecks, current systems, and growth targets, then recommend the fastest sprint path.',
  },
  {
    question: 'How fast can we launch?',
    answer:
      'Most sprint engagements launch a measurable improvement in weeks, not months. Final timing depends on scope and integrations.',
  },
  {
    question: 'Can you work with our existing website or tools?',
    answer:
      'Yes. We integrate with your current stack where possible, then modernize only what is needed to improve speed, reliability, and ROI.',
  },
  {
    question: 'How does pricing work?',
    answer:
      'Projects are scoped into sprint deliverables with transparent pricing so you know exactly what is being delivered before build starts.',
  },
];

function Services() {
  const [openFaq, setOpenFaq] = useState(null);

  const toggleFaq = (index) => {
    setOpenFaq((current) => (current === index ? null : index));
  };

  return (
    <div className="App">
      <Helmet>
        <title>Services | Vision Sprint</title>
        <meta
          name="description"
          content="Explore Vision Sprint services across software development, business consulting, and digital marketing delivered in focused sprint cycles."
        />
        <link rel="canonical" href="https://www.visionsprint.co.za/services" />
        <meta property="og:title" content="Services | Vision Sprint" />
        <meta
          property="og:description"
          content="Software development, business consulting, and growth marketing services delivered in high-impact sprints."
        />
        <meta property="og:url" content="https://www.visionsprint.co.za/services" />
        <meta property="og:image" content="https://www.visionsprint.co.za/og-cover.png" />
      </Helmet>

      <div>
        <div className="white-gradient" />
        <Banner />
        <Header />

        <main className="services-page">
          <section className="services-hero" aria-label="Services hero">
            <img
              src="/services-page-hero-images/vision-sprint_footer-cta-stop-guessing.png"
              alt="Vision Sprint services hero"
              className="services-hero-image"
            />
          </section>

          <section className="services-intro">
            <p className="services-intro-lead">
              High-impact Software, Strategy & Growth, delivered in sprints.
            </p>
            <p className="services-intro-copy">
              We help ambitious businesses launch modern web apps, automate operations,
              and dominate search without bloated agency timelines.
            </p>
          </section>

          {serviceGroups.map((group) => (
            <section key={group.title} className="service-group">
              {group.title === 'Software Development' && <p className="service-group-eyebrow">Services</p>}
              <h2>{group.title}</h2>
              <div className="service-grid-wide">
                {group.cards.map((card) => (
                  <ServiceCard
                    key={card.title}
                    href={`/services/${card.slug}`}
                    imgSrc={card.icon}
                    title={card.title}
                    description={card.description}
                    useSplitRatio
                    splitRatio={1.15}
                  />
                ))}
              </div>
            </section>
          ))}

          <section className="sprint-process">
            <h2>How We Work (Your 3-Step Sprint Process)</h2>
            <div className="process-steps">
              {sprintSteps.map((step, index) => (
                <div key={step.title} className="process-step">
                  <div className="process-step-index">{index + 1}</div>
                  <div className="process-step-content">
                    <h3>{step.title}</h3>
                    <p>{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="services-faq">
            <h2>FAQ Section</h2>
            <div className="faq-list">
              {faqItems.map((item, index) => (
                <button
                  key={item.question}
                  type="button"
                  className="faq-item"
                  onClick={() => toggleFaq(index)}
                  aria-expanded={openFaq === index}
                >
                  <span>{item.question}</span>
                  <span className="faq-arrow">{openFaq === index ? '−' : '+'}</span>
                  {openFaq === index && <p className="faq-answer">{item.answer}</p>}
                </button>
              ))}
            </div>
          </section>

          <section className="services-cta">
            <p className="services-cta-eyebrow">
              Not sure which service fits your business right now?
            </p>
            <div className="services-cta-main">
              <div className="services-cta-icon" aria-hidden="true">
                <img src="/service--page-icons/call-received-svgrepo-com 1.png" alt="" />
              </div>
              <div className="services-cta-copy">
                <h2>Book a free 15-minute strategy call.</h2>
                <p>
                  We will look at your current setup and recommend the fastest path forward.
                </p>
                <Link to="/discuss-project" className="services-cta-button">
                  <span>Book a Free Strategy Call</span>
                  <span className="services-cta-button-arrow" aria-hidden="true">&rsaquo;</span>
                </Link>
              </div>
            </div>
          </section>
        </main>

        <Footer />
      </div>
    </div>
  );
}

export default Services;
