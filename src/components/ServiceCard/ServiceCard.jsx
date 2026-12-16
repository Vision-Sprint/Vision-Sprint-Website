import React from 'react';
import { Link } from 'react-router-dom';

function ServiceCard({
  href,
  imgSrc,
  title,
  description,
  showLearnMore = true,
  compact = false,
  useSplitRatio = false,
  splitRatio = 1.15,
  minHeight = '',
}) {
  const cardClass = compact
    ? 'group flex flex-col bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300'
    : 'group flex flex-col bg-gray-50 rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300';

  const iconWrapClass = compact
    ? 'flex items-center justify-center h-28 bg-orange-500'
    : 'flex items-center justify-center h-40 bg-orange-500';

  const iconClass = compact
    ? 'h-10 w-10 object-contain'
    : 'h-16 w-16 object-contain group-hover:scale-105 transition-transform duration-300';

  const contentClass = compact ? 'p-4' : 'p-6';
  const titleClass = compact
    ? 'text-sm font-semibold text-orange-500 group-hover:text-orange-600 mb-2'
    : 'text-lg font-bold text-orange-500 group-hover:text-orange-600 mb-2';
  const descriptionClass = compact
    ? 'text-gray-600 text-xs leading-5 mb-0'
    : 'text-gray-600 text-sm mb-4';

  const ratioCardClass = useSplitRatio
    ? 'flex flex-col min-h-[360px] md:min-h-[380px]'
    : '';

  const iconRatioClass = useSplitRatio
    ? 'h-auto min-h-[190px]'
    : '';

  const contentRatioClass = useSplitRatio
    ? 'flex flex-col justify-start'
    : '';

  const mediaStyle = useSplitRatio ? { flex: `${splitRatio} 1 0%` } : undefined;
  const contentStyle = useSplitRatio ? { flex: '1 1 0%' } : undefined;
  const minHeightClass = minHeight ? minHeight : '';
  const isInternalHref = href && href.startsWith('/');
  const cardClasses = `${cardClass} ${ratioCardClass} ${minHeightClass}`.trim();
  const cardInner = (
    <>
      <div className={`${iconWrapClass} ${iconRatioClass}`.trim()} style={mediaStyle}>
        <img src={imgSrc} alt={title} className={iconClass} />
      </div>
      <div className={`${contentClass} ${contentRatioClass}`.trim()} style={contentStyle}>
        <h3 className={titleClass}>{title}</h3>
        <p className={descriptionClass}>{description}</p>
        {showLearnMore && (
          <div className="text-orange-500 font-semibold text-sm mt-4 group-hover:text-orange-600 transition-colors duration-300">
            Learn More →
          </div>
        )}
      </div>
    </>
  );

  if (isInternalHref) {
    return (
      <Link to={href} className={cardClasses}>
        {cardInner}
      </Link>
    );
  }

  return (
    <a href={href} className={cardClasses}>
      {cardInner}
    </a>
  );
}

export default ServiceCard;
