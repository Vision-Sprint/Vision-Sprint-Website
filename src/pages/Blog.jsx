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
  const featuredPost = posts.find((post) => post.featured) || null;
  const latestPosts = featuredPost
    ? posts.filter((post) => post._id !== featuredPost._id)
    : posts;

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

          <div className="blog-content">
            {!loading && featuredPost && (
              <section className="blog-featured" aria-labelledby="featured-article-title">
                <p className="blog-content-eyebrow">Featured insight</p>
                <article className="blog-featured-card">
                  <Link
                    to={`/blog/${featuredPost.slug}`}
                    className={featuredPost.coverImage ? 'blog-featured-link' : 'blog-featured-link blog-featured-link-no-image'}
                  >
                    {featuredPost.coverImage && (
                      <img
                        className="blog-featured-image"
                        src={featuredPost.coverImage}
                        alt={featuredPost.coverImageAlt || featuredPost.title}
                        loading="lazy"
                      />
                    )}
                    <div className="blog-featured-content">
                      <div className="blog-featured-author">
                        {featuredPost.authorImage ? (
                          <img src={featuredPost.authorImage} alt={featuredPost.authorImageAlt || ''} />
                        ) : (
                          <span aria-hidden="true">{featuredPost.author?.charAt(0) || 'V'}</span>
                        )}
                        <div>
                          {featuredPost.author && <p>{featuredPost.author}</p>}
                          {featuredPost.publishedAt && (
                            <time dateTime={featuredPost.publishedAt}>
                              {new Date(featuredPost.publishedAt).toLocaleDateString('en-US', {
                                day: '2-digit', month: 'short', year: 'numeric',
                              })}
                            </time>
                          )}
                        </div>
                      </div>
                      <div className="blog-featured-main">
                        <div className="blog-card-title-row">
                          <h2 id="featured-article-title">{featuredPost.title}</h2>
                          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
                            <path d="M7 17 17 7M7 7h10v10" />
                          </svg>
                        </div>
                        {featuredPost.excerpt && <p className="blog-featured-excerpt">{featuredPost.excerpt}</p>}
                      </div>
                      {featuredPost.categories?.length > 0 && (
                        <div className="blog-featured-tags" aria-label="Article categories">
                          {featuredPost.categories.map((category) => (
                            <span key={`${featuredPost._id}-${category}`}>{category}</span>
                          ))}
                        </div>
                      )}
                    </div>
                  </Link>
                </article>
              </section>
            )}

            <section aria-label="Latest articles">
              <p className="blog-content-eyebrow">Latest insights</p>
              {loading ? (
                <p className="blog-empty-state">Loading the latest articles…</p>
              ) : latestPosts.length ? (
                <div className="blog-grid">
                  {latestPosts.map((post) => (
                    <article className="blog-card" key={post._id}>
                      <Link to={`/blog/${post.slug}`} className="blog-card-link">
                        {post.coverImage && (
                          <img className="blog-card-image" src={post.coverImage} alt={post.coverImageAlt || post.title} loading="lazy" />
                        )}
                        <div className="blog-card-content">
                          {(post.categories?.length > 0 || post.publishedAt) && (
                            <div className="blog-card-label-row">
                              {post.categories?.length > 0 && (
                                <p className="blog-card-category">{post.categories[0]}</p>
                              )}
                              {post.publishedAt && (
                                <time dateTime={post.publishedAt}>
                                  {new Date(post.publishedAt).toLocaleDateString('en-US', {
                                    day: '2-digit', month: 'short', year: 'numeric',
                                  })}
                                </time>
                              )}
                            </div>
                          )}
                          <div className="blog-card-title-row">
                            <h2>{post.title}</h2>
                            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
                              <path d="M7 17 17 7M7 7h10v10" />
                            </svg>
                          </div>
                          <div className="blog-card-meta">
                            {post.author && <span>{post.author}</span>}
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
          </div>
        </main>

        <Footer />
      </div>
    </div>
  );
};

export default Blog;
