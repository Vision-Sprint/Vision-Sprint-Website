<div align="center">
  <br />
    <a href="https://visionsprint.co.za/" target="_blank">
      <img src="public/VISION_SPRINT_MARKETING_MATERIAL01.png" alt="Vision Sprint Banner" style="border-radius: 20px;">
    </a>
  <br />

  <div>
    <img src="https://img.shields.io/badge/-React-black?style=for-the-badge&logoColor=white&logo=react&color=61DAFB" alt="react" />
    <img src="https://img.shields.io/badge/-Vite-black?style=for-the-badge&logoColor=white&logo=vite&color=646CFF" alt="vite" />
    <img src="https://img.shields.io/badge/-Tailwind-black?style=for-the-badge&logoColor=white&logo=tailwindcss&color=06B6D4" alt="tailwind" />
  </div>

  <h3 align="center">Vision Sprint - Your Digital Innovation Partner</h3>

   <div align="center">
     A modern software technology company website showcasing our expertise in graphic design, UI/UX, software development, and business analysis.
    </div>
</div>

## 📋 Table of Contents

1. 🚀 [Introduction](#introduction)
2. ⚙️ [Tech Stack](#tech-stack)
3. 🔋 [Services](#services)
4. 🎨 [Design](#design)
5. 🔗 [Live Demo](#live-demo)

## <a name="introduction">🚀 Introduction</a>

Vision Sprint is a cutting-edge software technology company website built with React + Vite and styled with Tailwind CSS. We specialize in delivering comprehensive digital solutions, from stunning visual designs to robust software implementations.

## <a name="tech-stack">⚙️ Tech Stack</a>

- React.js
- Vite
- Tailwind CSS
- JavaScript
- HTML5

## <a name="services">🔋 Services</a>

- **Graphic Design**: Creative visual solutions that captivate and communicate
- **UI/UX Design**: Intuitive and engaging user experiences
- **Software Development**: Custom software solutions tailored to your needs
- **Web Development**: Responsive and modern web applications
- **Business Analysis**: Strategic insights to drive your digital transformation

## <a name="design">🎨 Design</a>

The website's UI elements and visual design were crafted by Thokozani Tshabalala, creating a cohesive and modern digital experience that reflects Vision Sprint's commitment to excellence in design and functionality.

## <a name="live-demo">🔗 Live Demo</a>

Experience Vision Sprint live at [https://visionsprint.co.za/](https://visionsprint.co.za/)

## Sanity CMS

Sanity Studio lives in `studio/vision-sprint-website` and is connected to project `0839qgrf`, dataset `production`. Blog content is modeled separately from general site content: the Studio includes blog posts, authors, categories, reusable site pages, and global site settings. The public website currently reads only published blog posts from Sanity; its existing page copy remains in the website source until those page types are intentionally migrated.

### Local development

1. Copy `.env.example` to `.env.local` and retain the Sanity project ID and dataset values (they are public configuration, not secrets).
2. From the repository root, run `npm run dev` for the website.
3. In a separate terminal, enter `studio/vision-sprint-website`, run `npm run dev`, and open the printed Studio URL. Sign in with an account that has access to the project.
4. Create an author and category, then create a blog post and publish it. The published post will appear on `/blog`; its article page is `/blog/<slug>`.

Sanity Studio commands should be run from `studio/vision-sprint-website`. The hosted development Studio uses the private `development` dataset; production uses the `production` dataset that powers the live website. Deploy them independently from the repository root with `npm run sanity:deploy:dev` and `npm run sanity:deploy:production`. The development Studio is available at `https://vision-sprint-dev.sanity.studio` and production at `https://vision-sprint-production.sanity.studio` once their first deployments complete. Configure the website's `VITE_SANITY_PROJECT_ID` and `VITE_SANITY_DATASET=production` build variables in Cloudflare Pages; do not point the live website at the development dataset.

---

<div align="center">
  Developed with ❤️ by Thokozani Tshabalala
</div>
