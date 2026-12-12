export const serviceGroups = [
  {
    title: 'Software Development',
    cards: [
      {
        slug: 'app-solution-migration',
        icon: '/service--page-icons/migration-workflow-icon.png',
        title: 'App Solution Migration',
        description:
          'Move legacy systems to modern, secure digital infrastructure with zero business disruption.',
        heroDescription:
          'Migrate your critical systems to modern architecture without downtime, data loss, or workflow chaos.',
      },
      {
        slug: 'website-web-app-development',
        icon: '/service--page-icons/gears-icon.png',
        title: 'Website & Web App Development',
        description:
          'Build web platforms that improve operations, engage users, and scale reliably.',
        heroDescription:
          'Build modern websites and web applications that are fast, scalable, and designed to convert.',
      },
      {
        slug: 'user-experience-design',
        icon: '/service--page-icons/brand-palette-icon.png',
        title: 'User Experience (UX) Design',
        description:
          'Turn complex workflows into intuitive experiences that reduce friction and increase customer conversion.',
        heroDescription:
          'Design intuitive digital experiences that reduce friction, improve usability, and increase conversions.',
      },
      {
        slug: 'mobile-app-development',
        icon: '/service--page-icons/process-optimization-icon.png',
        title: 'Mobile App Development',
        description:
          'Launch high-performing iOS and Android apps with speed, robust stability, and long-term support.',
        heroDescription:
          'Launch high-performance mobile apps that deliver smooth user experiences across iOS and Android.',
      },
      {
        slug: 'software-testing-maintenance',
        icon: '/service--page-icons/shield-check-mark-icon.png',
        title: 'Software Testing & Maintenance',
        description:
          'Keep your product secure and stable with thorough pre-launch QA, updates, and ongoing support.',
        heroDescription:
          'Protect your product with QA, release hardening, and ongoing maintenance that keeps everything running.',
      },
      {
        slug: 'automation',
        icon: '/service--page-icons/bot-ai-and-digital-transformation-icon.png',
        title: 'Automation',
        description:
          'Connect your systems and automate repetitive tasks to improve productivity and reduce human error.',
        heroDescription:
          'Replace slow manual processes with smart, automated workflows that cut admin overhead and eliminate human error.',
      },
    ],
  },
  {
    title: 'Business Consulting',
    cards: [
      {
        slug: 'business-analysis-process-optimization',
        icon: '/service--page-icons/process-optimization-icon.png',
        title: 'Business Analysis & Process Optimization',
        description:
          'Identify operational bottlenecks and replace repetitive manual work with streamlined workflows.',
        heroDescription:
          'Uncover bottlenecks, map stronger workflows, and improve execution speed across your operation.',
      },
      {
        slug: 'ai-digital-transformation-consulting',
        icon: '/service--page-icons/bot-ai-and-digital-transformation-icon.png',
        title: 'AI & Digital Transformation Consulting',
        description:
          'Map out practical AI and software roadmaps that cut overhead and accelerate new revenue channels.',
        heroDescription:
          'Turn AI strategy into practical implementation plans that improve efficiency and unlock new growth.',
      },
      {
        slug: 'tech-ai-implementation',
        icon: '/service--page-icons/cpu-icon-for-tech-and-ai-implemntation.png',
        title: 'Tech & AI Implementation',
        description:
          'Integrate custom software, SaaS tools, and automation into a cohesive strategy your team can execute.',
        heroDescription:
          'Integrate software, AI, and automation into a clear execution model your team can actually use.',
      },
      {
        slug: 'it-project-management',
        icon: '/service--page-icons/it-project-management-icon.png',
        title: 'IT Project Management',
        description:
          'Keep complex technical builds on schedule and budget with transparent sprint-based delivery.',
        heroDescription:
          'Deliver technical projects with clear milestones, faster decisions, and transparent sprint accountability.',
      },
      {
        slug: 'strategy-operations-consulting',
        icon: '/service--page-icons/compass-icon-for-strategy-and-operations-consulting.png',
        title: 'Strategy & Operations Consulting',
        description:
          'Align your technology stack with clear commercial goals so every build drives measurable ROI.',
        heroDescription:
          'Align your technology investments with commercial outcomes and operational priorities that scale.',
      },
    ],
  },
  {
    title: 'Digital Marketing',
    cards: [
      {
        slug: 'conversion-rate-optimization',
        icon: '/service--page-icons/gears-icon.png',
        title: 'Conversion Rate Optimization (CRO)',
        description:
          'Turn traffic into qualified leads with evidence-based UX changes and copy updates.',
        heroDescription:
          'Convert more visitors into leads through data-backed UX, messaging, and funnel optimization.',
      },
      {
        slug: 'analytics-tracking',
        icon: '/service--page-icons/graph-icon-for-analytics-and-tracking-card.png',
        title: 'Analytics & Tracking (GA4 & PostHog)',
        description:
          'Track every click, funnel drop-off, and conversion with clean data dashboards that guide smart decisions.',
        heroDescription:
          'Track the full customer journey with clean analytics and dashboards that guide better decisions.',
      },
      {
        slug: 'technical-seo-website-optimization',
        icon: '/service--page-icons/globe-search-icon-for-seo-card.png',
        title: 'Technical SEO & Website Optimization',
        description:
          'Optimize architecture, performance, and indexation to improve your search ranking in Google and AI results.',
        heroDescription:
          'Improve speed, indexation, and technical health so your website ranks stronger in search and AI results.',
      },
      {
        slug: 'content-strategy-local-seo',
        icon: '/service--page-icons/pin-map-icon-for-content-strategy-and-local-seo.png',
        title: 'Content Strategy & Local SEO',
        description:
          'Attract high-intent local customers with consistent content and search visibility that compounds over time.',
        heroDescription:
          'Build visibility with local-first content strategies that attract high-intent customers consistently.',
      },
      {
        slug: 'brand-identity-visual-design',
        icon: '/service--page-icons/brand-palette-icon.png',
        title: 'Brand Identity & Visual Design',
        description:
          'Stand out with a cohesive logo, color system, and visual identity built for conversion and trust.',
        heroDescription:
          'Create a distinctive visual identity that builds trust, recognition, and stronger conversion outcomes.',
      },
    ],
  },
];

export const allServices = serviceGroups.flatMap((group) =>
  group.cards.map((service) => ({
    ...service,
    groupTitle: group.title,
  }))
);

export const serviceBySlug = allServices.reduce((acc, service) => {
  acc[service.slug] = service;
  return acc;
}, {});
