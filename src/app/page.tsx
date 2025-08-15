import React from 'react';
import Layout from '@/components/Layout';
import Hero from '@/components/Hero';
import EventsSection from '@/components/EventsSection';
import { events } from '@/data/events';

export default function HomePage() {
  // Show only the latest 6 events on homepage
  const recentEvents = events.slice(0, 6);

  return (
    <Layout>
      <Hero
        title="OPENINFRA INDONESIA USER GROUP"
        subtitle="WE ARE OPENINFRA | KAMI OPENINFRA"
        backgroundImage="/hero-bg.jpg"
      />
      
      <EventsSection
        title="EVENTS"
        subtitle="Recent Meetups & Events"
        events={recentEvents}
        showFilters={true}
      />

      {/* Call to Action Sections */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Participate Section */}
            <div className="text-center p-8 bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-lg">
              <div className="text-4xl mb-4">🎯</div>
              <h3 className="text-xl font-bold mb-4">PARTICIPATE IN A COMMUNITY EVENT</h3>
              <p className="mb-6">COME AND JOIN US!</p>
              <button className="bg-white text-blue-600 px-6 py-3 rounded-full font-semibold hover:bg-gray-100 transition-colors">
                UPCOMING EVENT
              </button>
            </div>

            {/* Share Ideas Section */}
            <div className="text-center p-8 bg-gradient-to-br from-red-500 to-red-600 text-white rounded-lg">
              <div className="text-4xl mb-4">💡</div>
              <h3 className="text-xl font-bold mb-4">SHARE YOUR IDEAS, KNOWLEDGE, AND EXPERIENCES</h3>
              <p className="mb-6">BECOME A SPEAKER!</p>
              <div className="space-y-2">
                <button className="bg-white text-red-600 px-6 py-2 rounded-full font-semibold hover:bg-gray-100 transition-colors block w-full">
                  Guideline
                </button>
                <button className="bg-white text-red-600 px-6 py-2 rounded-full font-semibold hover:bg-gray-100 transition-colors block w-full">
                  Submit
                </button>
              </div>
            </div>

            {/* Community Section */}
            <div className="text-center p-8 bg-gradient-to-br from-green-500 to-green-600 text-white rounded-lg">
              <div className="text-4xl mb-4">🌟</div>
              <h3 className="text-xl font-bold mb-4">JOIN OUR COMMUNITY</h3>
              <p className="mb-6">BE PART OF OPENINFRA INDONESIA!</p>
              <button className="bg-white text-green-600 px-6 py-3 rounded-full font-semibold hover:bg-gray-100 transition-colors">
                JOIN NOW
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-16 bg-gray-900 text-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-red-400 mb-2">500+</div>
              <div className="text-gray-300">MEMBERS</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-blue-400 mb-2">50+</div>
              <div className="text-gray-300">ANNUAL EVENTS</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-green-400 mb-2">100+</div>
              <div className="text-gray-300">MEETUP</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-yellow-400 mb-2">25+</div>
              <div className="text-gray-300">SPEAKER</div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
