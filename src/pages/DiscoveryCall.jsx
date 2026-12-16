import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import Banner from '../components/Banner/Banner';
import Header from '../components/Header/Header';
import Footer from '../components/Footer/Footer';
import './DiscoveryCall.css';

const DiscoveryCall = () => {
  const [isNoteOpen, setIsNoteOpen] = useState(false);

  return (
    <div className="App">
      <Helmet>
        <title>Book a Discovery Call | Vision Sprint</title>
        <meta name="description" content="Book a discovery call with Vision Sprint to discuss your website, mobile app, UI/UX, or business analysis project." />
        <link rel="canonical" href="https://www.visionsprint.co.za/discovery-call" />
        <meta property="og:title" content="Book a Discovery Call | Vision Sprint" />
        <meta property="og:description" content="Choose a convenient time to speak with the Vision Sprint team." />
        <meta property="og:url" content="https://www.visionsprint.co.za/discovery-call" />
        <meta property="og:image" content="https://www.visionsprint.co.za/og-cover.png" />
      </Helmet>

      <div>
        <div className="white-gradient" />
        <Banner />
        <Header />

        <main className="discovery-call-page">
          <section className="booking-picker booking-picker-single" aria-label="Appointment booking">
            <div className="booking-card booking-calendar-card booking-embed-card booking-embed-card-main">
              <div className="booking-card-header">
                <span>Book a call</span>
              </div>
              <div className="booking-embed-shell">
                <iframe
                  src="https://calendar.google.com/calendar/appointments/schedules/AcZssZ3mEiZkwZqBK782R7fDligNSuKEdl3_jstUO_HZRaC1Snh6Rl7HkZ6fAfu4eRFCtwvcnUlX3qYw?gv=true"
                  width="100%"
                  height="600"
                  frameBorder="0"
                  title="Google Calendar appointment scheduling"
                  style={{ border: 0 }}
                  loading="lazy"
                />
              </div>
            </div>

            <button
              type="button"
              className="booking-note-toggle"
              aria-expanded={isNoteOpen}
              aria-controls="booking-note-panel"
              onClick={() => setIsNoteOpen((open) => !open)}
            >
              <span>What to expect</span>
              <span aria-hidden="true">{isNoteOpen ? '−' : '+'}</span>
            </button>

            {isNoteOpen && (
              <div id="booking-note-panel" className="booking-note-popover" role="dialog" aria-label="What to expect">
                <div className="booking-note-popover-header">
                  <span>What to expect</span>
                  <button
                    type="button"
                    className="booking-note-close"
                    aria-label="Close note"
                    onClick={() => setIsNoteOpen(false)}
                  >
                    ×
                  </button>
                </div>
                <div className="booking-notes">
                  <p>Use the calendar to book a call directly. Once you confirm, the event is added to your calendar automatically.</p>
                  <ul>
                    <li>Choose a time that suits your timezone.</li>
                    <li>Share a short note about the project or question.</li>
                    <li>Expect a calendar invite and reminder from Google Calendar.</li>
                  </ul>
                  <p className="booking-note-footer">
                    If the embed does not load, open the booking link in a new tab from your browser.
                  </p>
                </div>
              </div>
            )}
          </section>
        </main>

        <Footer />
      </div>
    </div>
  );
};

export default DiscoveryCall;
