'use client';

import React from 'react';
import Link from 'next/link';

interface EventCardProps {
  title: string;
  description?: string;
  date?: string;
  category: string;
  href: string;
  isHighlighted?: boolean;
}

const EventCard: React.FC<EventCardProps> = ({
  title,
  description,
  date,
  category,
  href,
  isHighlighted = false,
}) => {
  const getCategoryColor = (category: string) => {
    switch (category.toLowerCase()) {
      case 'annual event':
        return 'bg-purple-600';
      case 'open infra days':
        return 'bg-orange-600';
      case 'regular meetup':
        return 'bg-blue-600';
      case 'meetup':
        return 'bg-green-600';
      default:
        return 'bg-gray-600';
    }
  };

  return (
    <Link href={href}>
      <div className={`
        bg-white rounded-lg shadow-md hover:shadow-lg transition-all duration-300 p-6 h-full
        ${isHighlighted ? 'border-2 border-red-500' : 'border border-gray-200'}
        hover:transform hover:scale-105
      `}>
        <div className="flex items-start justify-between mb-4">
          <span className={`
            ${getCategoryColor(category)} text-white px-3 py-1 rounded-full text-xs font-semibold
          `}>
            {category}
          </span>
          {date && (
            <span className="text-gray-500 text-sm">
              {date}
            </span>
          )}
        </div>
        
        <h3 className="text-lg font-semibold text-gray-900 mb-3 line-clamp-2">
          {title}
        </h3>
        
        {description && (
          <p className="text-gray-600 text-sm line-clamp-3 mb-4">
            {description}
          </p>
        )}
        
        <div className="flex items-center text-red-600 text-sm font-medium">
          <span>Learn More</span>
          <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </div>
      </div>
    </Link>
  );
};

export default EventCard;

