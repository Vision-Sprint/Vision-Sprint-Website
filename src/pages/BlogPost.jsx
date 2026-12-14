import { useEffect, useState } from 'react';
import { PortableText } from '@portabletext/react';
import { Helmet } from 'react-helmet-async';
import { useNavigate, useParams, Link } from 'react-router-dom';
import Banner from '../components/Banner/Banner';
import Header from '../components/Header/Header';
import Footer from '../components/Footer/Footer';
import { sanityClient } from '../sanity/client';
import { blogPostQuery } from '../sanity/queries';
import './BlogPost.css';

const portableTextComponents = {
  types: {
    image: ({ value }) => value?.url ? (
      <figure className="blog-article-inline-image">
        <img src={value.url} alt={value.alt || ''} loading="lazy" />
        {value.caption && <figcaption>{value.caption}</figcaption>}
      </figure>
    ) : null,
  },
  block: {
    h2: ({ children, value }) => {
      const text = (value?.children || []).map((child) => child.text || '').join('');
      return <h2 id={slugify(text)}>{children}</h2>;
    },
    h3: ({ children, value }) => {
      const text = (value?.children || []).map((child) => child.text || '').join('');
      return <h3 id={slugify(text)}>{children}</h3>;
    },
  },
  marks: {
    link: ({ children, value }) => (
      <a href={value?.href} target="_blank" rel="noreferrer">
        {children}
      </a>
    ),
  },
};

const slugify = (value) => String(value)
  .toLowerCase()
  .replace(/[^a-z0-9]+/g, '-')
  .replace(/^-|-$/g, '');

const portableTextToText = (blocks = []) => blocks
  .filter((block) => block._type === 'block')
  .map((block) => (block.children || []).map((child) => child.text || '').join(''))
  .join(' ');

const BlogPost = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    setLoading(true);
    sanityClient.fetch(blogPostQuery, { slug })
      .then((result) => {
        if (active) setPost(result || null);
      })
      .catch(() => {
        if (active) setPost(null);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [slug]);

  const title = post?.seoTitle || post?.title || 'Article | Vision Sprint';
  const description = post?.seoDescription || post?.excerpt || 'Insights and ideas from Vision Sprint.';
  const canonical = `https://www.visionsprint.co.za/blog/${slug}`;
  const headings = (post?.body || [])
    .filter((block) => block._type === 'block' && ['h2', 'h3'].includes(block.style))
    .map((block) => (block.children || []).map((child) => child.text || '').join(''))
    .filter(Boolean);
  const wordCount = portableTextToText(post?.body).trim().split(/\s+/).filter(Boolean).length;
  const readingTime = Math.max(1, Math.ceil(wordCount / 220));
  const category = post?.categories?.[0] || 'Insights';

  const shareArticle = (network) => {
    const url = window.location.href;
    const urls = {
      x: `https://x.com/intent/post?text=${encodeURIComponent(post?.title || title)}&url=${encodeURIComponent(url)}`,
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
      linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`,
    };
    if (urls[network]) window.open(urls[network], '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="App">
      <Helmet>
        <title>{title} | Vision Sprint</title>
        <meta name="description" content={description} />
        <link rel="canonical" href={canonical} />
        <meta property="og:type" content="article" />
        <meta property="og:title" content={`${title} | Vision Sprint`} />
        <meta property="og:description" content={description} />
        <meta property="og:url" content={canonical} />
        {post?.coverImage && <meta property="og:image" content={post.coverImage} />}
      </Helmet>

      <div>
        <div className="white-gradient" />
        <Banner />
        <Header />
        <main className="blog-page-shell">
          {loading ? (
            <p className="blog-article-message">Loading article…</p>
          ) : post ? (
            <>
              <section className="blog-page-hero">
                {post.coverImage && <img className="blog-page-hero-image" src={post.coverImage} alt="" fetchPriority="high" loading="eager" decoding="async" />}
                <div className="blog-page-hero-overlay" />
                <div className="blog-page-content-wrap">
                  <div className="blog-page-copy">
                    <p className="blog-page-kicker"><span>Blog</span><span className="separator">&gt;</span><span>{category}</span></p>
                    <h1 className="blog-page-title">{post.title}</h1>
                    <p className="blog-page-summary">{description}</p>
                  </div>
                  {post.coverImage && (
                    <div className="blog-page-visual" aria-hidden="true">
                      <div className="blog-page-visual-glow" />
                      <div className="blog-page-visual-frame"><img src={post.coverImage} alt="" fetchPriority="high" loading="eager" decoding="async" /></div>
                    </div>
                  )}
                </div>
              </section>

              <article className="blog-article">
                <div className="blog-article-layout">
                  <aside className="blog-article-sidebar">
                    <div className="blog-article-published">
                      <div className="blog-article-published-header">Published by</div>
                      <div className="blog-article-published-list">
                        <div className="blog-article-published-item">
                          {post.authorImage ? (
                            <img className="blog-article-published-avatar blog-article-published-avatar--image" src={post.authorImage} alt={post.authorImageAlt || post.author || 'Vision Sprint author'} />
                          ) : (
                            <div className="blog-article-published-avatar blog-article-published-avatar--one">VS</div>
                          )}
                          <div className="blog-article-published-copy"><span className="blog-article-published-name">{post.author || 'Vision Sprint'}</span><span className="blog-article-published-company">Digital Product Studio</span></div>
                        </div>
                      </div>
                    </div>

                    {headings.length > 0 && (
                      <div className="blog-article-toc-wrap">
                        <h3>Table of contents</h3>
                        <ul className="blog-article-toc">
                          {headings.map((heading) => <li key={heading}><a href={`#${slugify(heading)}`}>{heading}</a></li>)}
                        </ul>
                        <div className="blog-article-toc-meta" aria-label="Reading time">
                          <span>Reading time: {readingTime} min</span>
                          <div className="blog-article-toc-progress" aria-hidden="true"><span /></div>
                        </div>
                      </div>
                    )}

                    <div className="blog-article-share">
                      <h3>Share</h3>
                      <div className="blog-article-share-icons" aria-label="Share options">
                        <button type="button" aria-label="Share on X" className="blog-share-icon" onClick={() => shareArticle('x')}>X</button>
                        <button type="button" aria-label="Share on Facebook" className="blog-share-icon blog-share-icon-fb" onClick={() => shareArticle('facebook')}>f</button>
                        <button type="button" aria-label="Share on LinkedIn" className="blog-share-icon blog-share-icon-in" onClick={() => shareArticle('linkedin')}>in</button>
                      </div>
                    </div>
                  </aside>

                  <div className="blog-article-body">
                    <p className="blog-article-intro">{description}</p>
                    <div className="blog-article-content"><PortableText value={post.body || []} components={portableTextComponents} /></div>
                  </div>
                </div>
              </article>

              <section className="blog-cta-section" aria-label="Project call to action">
                <div className="blog-cta-inner">
                  <div className="blog-cta-copy"><h2>Ready to build something<br />that works?</h2></div>
                  <div className="blog-cta-message">
                    <p>Turn the idea behind this article into a practical digital product.</p>
                    <div className="blog-cta-actions">
                      <button type="button" className="blog-cta-button blog-cta-button-primary" onClick={() => navigate('/discuss-project')}>Discuss a project</button>
                      <button type="button" className="blog-cta-button blog-cta-button-secondary" onClick={() => navigate('/services')}>View our services</button>
                    </div>
                  </div>
                </div>
              </section>
            </>
          ) : (
            <section className="blog-article-message" aria-live="polite">
              <h1>We couldn’t find that article.</h1>
              <p>It may have been unpublished or moved.</p>
            </section>
          )}
        </main>
        <Footer />
      </div>
    </div>
  );
};

export default BlogPost;
