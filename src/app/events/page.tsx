import React from 'react';
import Layout from '@/components/Layout';
import EventsSection from '@/components/EventsSection';
import { events } from '@/data/events';

export default function EventsPage() {
  return (
    <Layout>
      <div className="min-h-screen bg-gray-50">
        {/* Hero Section */}
        <section className="bg-gray-900 text-white py-20">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              EVENTS
            </h1>
            <p className="text-xl md:text-2xl max-w-3xl mx-auto">
              Discover our upcoming events, meetups, and conferences
            </p>
          </div>
        </section>

        {/* Events Section */}
        <EventsSection
          title=""
          subtitle=""
          events={events}
          showFilters={true}
        />

        {/* Call to Action */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              Want to Speak at Our Events?
            </h2>
            <p className="text-gray-600 text-lg mb-8 max-w-2xl mx-auto">
              Kami selalu mencari pembicara yang berpengalaman untuk berbagi pengetahuan 
              dengan komunitas. Kirimkan proposal presentasi Anda!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-red-600 text-white px-8 py-3 rounded-full hover:bg-red-700 transition-colors font-semibold">
                Submit Proposal
              </button>
              <button className="bg-transparent border-2 border-red-600 text-red-600 px-8 py-3 rounded-full hover:bg-red-600 hover:text-white transition-colors font-semibold">
                Speaker Guidelines
              </button>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
}

