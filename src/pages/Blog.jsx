import React from 'react';
import { Helmet } from 'react-helmet-async';
import Banner from '../components/Banner/Banner';
import Header from '../components/Header/Header';
import Footer from '../components/Footer/Footer';
import './Blog.css';

const Blog = () => {
  return (
    <div className="App">
      <Helmet>
        <title>Blog | Vision Sprint</title>
        <meta
          name="description"
          content="Explore practical insights from Vision Sprint on software, digital strategy, AI, UX, web development, and business growth."
        />
        <link rel="canonical" href="https://www.visionsprint.co.za/blog" />
        <meta property="og:title" content="Blog | Vision Sprint" />
        <meta
          property="og:description"
          content="Practical insights on software, digital strategy, AI, UX, and business growth."
        />
        <meta property="og:url" content="https://www.visionsprint.co.za/blog" />
        <meta property="og:image" content="https://www.visionsprint.co.za/og-cover.png" />
      </Helmet>

      <div>
        <div className="white-gradient" />
        <Banner />
        <Header />

        <main className="blog-page">
          <section className="blog-hero" aria-labelledby="blog-title">
            <img
              src="/blog-page/Blog-page-hero.webp"
              alt=""
              className="blog-hero-background"
            />
            <div className="blog-hero-overlay">
              <p className="blog-hero-eyebrow">Vision Sprint Journal</p>
              <h1 id="blog-title">Ideas for building what comes next</h1>
              <p className="blog-hero-copy">
                Practical perspectives on software, digital strategy, AI, design,
                and sustainable business growth.
              </p>
            </div>
          </section>

          <section className="blog-content" aria-label="Latest articles">
            <p className="blog-content-eyebrow">Latest insights</p>
            <h2>More helpful ideas are coming soon.</h2>
          </section>
        </main>

        <Footer />
      </div>
    </div>
  );
};

export default Blog;
