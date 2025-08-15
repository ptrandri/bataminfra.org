'use client';

import React, { useState } from 'react';
import EventCard from './EventCard';

interface Event {
  id: string;
  title: string;
  description?: string;
  date?: string;
  category: string;
  href: string;
}

interface EventsSectionProps {
  title?: string;
  subtitle?: string;
  events: Event[];
  showFilters?: boolean;
}

const EventsSection: React.FC<EventsSectionProps> = ({
  title = 'EVENTS',
  subtitle = 'Recent Meetups & Events',
  events,
  showFilters = true,
}) => {
  const [activeFilter, setActiveFilter] = useState('All');

  const categories = ['All', 'Annual event', 'Open infra days', 'Regular meetup'];

  const filteredEvents = activeFilter === 'All' 
    ? events 
    : events.filter(event => event.category === activeFilter);

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            {title}
          </h2>
          <p className="text-xl text-gray-600">
            {subtitle}
          </p>
        </div>

        {showFilters && (
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveFilter(category)}
                className={`
                  px-6 py-2 rounded-full font-medium transition-all duration-300
                  ${activeFilter === category
                    ? 'bg-red-600 text-white'
                    : 'bg-white text-gray-700 hover:bg-gray-100'
                  }
                `}
              >
                {category}
              </button>
            ))}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredEvents.map((event) => (
            <EventCard
              key={event.id}
              title={event.title}
              description={event.description}
              date={event.date}
              category={event.category}
              href={event.href}
            />
          ))}
        </div>

        {filteredEvents.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">
              No events found for the selected category.
            </p>
          </div>
        )}
      </div>
    </section>
  );
};

export default EventsSection;

