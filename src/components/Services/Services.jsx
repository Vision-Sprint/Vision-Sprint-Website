import React from 'react';
import ServiceCard from '../ServiceCard/ServiceCard';

const Services = () => {
  const services = [
    {
      href: '/services/business-analysis-process-optimization',
      imgSrc: '/bulb-svgrepo-com.svg', // Updated icon for Business Analysis
      title: 'Business Analysis',
      description:
        'Develop, grow and improve your business with trained experts',
    },
    {
      href: '/services/user-experience-design',
      imgSrc: '/magic-stick-3-svgrepo-com.svg', // Updated icon for Design Your App
      title: 'Design Your App',
      description:
        'Elevate your digital presence with world-class mobile and web app design.',
    },
    {
      href: '/services/user-experience-design',
      imgSrc: '/pen-tool-svgrepo-com.svg', // Updated icon for UX/UI Audit & Redesign
      title: 'UX/UI Audit & Redesign',
      description:
        'Enhance user experience and drive conversions with a comprehensive product audit and redesign.',
    },
    {
      href: '/services/mobile-app-development',
      imgSrc: '/phone-modern-svgrepo-com.svg', // Updated icon for Mobile App Development
      title: 'Mobile App Development',
      description:
        'Build fast, functional, and scalable mobile applications that leverage the latest technologies.',
    },
    {
      href: '/services/website-web-app-development',
      imgSrc: '/web-svgrepo-com.svg', // Updated icon for Web App Development
      title: 'Web App Development',
      description:
        'Develop customised web applications that drive business growth, improve efficiency, and optimise processes.',
    },
    {
      href: '/services/low-code-development',
      imgSrc: '/lightning-svgrepo-com.svg', // Updated icon for Low-/No-Code Development
      title: 'Low-/No-Code Development',
      description:
        'Develop customised systems that drive business growth and improve operational efficiencies.',
    },
  ];

  return (
    <div id="Services" className="bg-white py-0 px-4 md:px-8 lg:px-16">
      <div className="max-w-7xl mx-auto text-center mb-12">
        <p className="text-orange-500 uppercase font-semibold text-sm">
          Our Software Services
        </p>
        <h2 className="text-gray-800 font-bold text-2xl sm:text-3xl mt-2">
          Our services are <br /> customised to your needs
        </h2>
      </div>

      {/* Services Grid */}
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service, index) => (
          <ServiceCard
            key={index}
            href={service.href}
            imgSrc={service.imgSrc}
            title={service.title}
            description={service.description}
          />
        ))}
      </div>
    </div>
  );
};

export default Services;
