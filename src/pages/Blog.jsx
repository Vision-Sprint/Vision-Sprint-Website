import React, { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import Banner from '../components/Banner/Banner';
import Header from '../components/Header/Header';
import Footer from '../components/Footer/Footer';
import { sanityClient } from '../sanity/client';
import { blogPostsQuery } from '../sanity/queries';
import './Blog.css';

const Blog = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    sanityClient.fetch(blogPostsQuery)
      .then((result) => {
        if (active) setPosts(result);
      })
      .catch(() => {
        if (active) setPosts([]);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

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
            {loading ? (
              <p className="blog-empty-state">Loading the latest articles…</p>
            ) : posts.length ? (
              <div className="blog-grid">
                {posts.map((post) => (
                  <article className="blog-card" key={post._id}>
                    <Link to={`/blog/${post.slug}`} className="blog-card-link">
                      {post.coverImage && (
                        <img className="blog-card-image" src={post.coverImage} alt={post.coverImageAlt || post.title} loading="lazy" />
                      )}
                      <div className="blog-card-content">
                        {post.categories?.length > 0 && (
                          <p className="blog-card-category">{post.categories[0]}</p>
                        )}
                        <h2>{post.title}</h2>
                        {post.excerpt && <p>{post.excerpt}</p>}
                        <div className="blog-card-meta">
                          {post.author && <span>{post.author}</span>}
                          {post.publishedAt && (
                            <time dateTime={post.publishedAt}>
                              {new Date(post.publishedAt).toLocaleDateString('en-ZA', {
                                day: 'numeric', month: 'long', year: 'numeric',
                              })}
                            </time>
                          )}
                        </div>
                      </div>
                    </Link>
                  </article>
                ))}
              </div>
            ) : (
              <h2>More helpful ideas are coming soon.</h2>
            )}
          </section>
        </main>

        <Footer />
      </div>
    </div>
  );
};

export default Blog;
