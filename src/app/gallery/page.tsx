import React from 'react';
import Layout from '@/components/Layout';

export default function GalleryPage() {
  const galleryImages = [
    {
      id: 1,
      title: 'OpenInfra Days Indonesia 2024',
      description: 'Keynote session at our annual conference',
      category: 'Conference',
    },
    {
      id: 2,
      title: 'OpenStack Meetup #17',
      description: 'Community gathering and networking',
      category: 'Meetup',
    },
    {
      id: 3,
      title: 'Workshop Session',
      description: 'Hands-on workshop on OpenStack deployment',
      category: 'Workshop',
    },
    {
      id: 4,
      title: 'Panel Discussion',
      description: 'Industry experts discussing cloud trends',
      category: 'Conference',
    },
    {
      id: 5,
      title: 'Networking Break',
      description: 'Community members connecting and sharing ideas',
      category: 'Meetup',
    },
    {
      id: 6,
      title: 'Technical Presentation',
      description: 'Deep dive into OpenInfra technologies',
      category: 'Meetup',
    },
  ];

  return (
    <Layout>
      <div className="min-h-screen bg-gray-50">
        {/* Hero Section */}
        <section className="bg-gray-900 text-white py-20">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              GALLERY
            </h1>
            <p className="text-xl md:text-2xl max-w-3xl mx-auto">
              Moments from our events, meetups, and community activities
            </p>
          </div>
        </section>

        {/* Gallery Grid */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {galleryImages.map((image) => (
                <div key={image.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
                  <div className="bg-gradient-to-br from-gray-300 to-gray-400 h-64 flex items-center justify-center">
                    <div className="text-center text-gray-600">
                      <div className="text-4xl mb-2">📷</div>
                      <p className="text-sm">Image Placeholder</p>
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-3">
                      <span className="bg-red-600 text-white px-3 py-1 rounded-full text-xs font-semibold">
                        {image.category}
                      </span>
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">
                      {image.title}
                    </h3>
                    <p className="text-gray-600 text-sm">
                      {image.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              Share Your Photos
            </h2>
            <p className="text-gray-600 text-lg mb-8 max-w-2xl mx-auto">
              Punya foto menarik dari acara kami? Bagikan dengan komunitas! 
              Kirimkan foto Anda dan jadilah bagian dari galeri kami.
            </p>
            <button className="bg-red-600 text-white px-8 py-3 rounded-full hover:bg-red-700 transition-colors font-semibold">
              Submit Photos
            </button>
          </div>
        </section>
      </div>
    </Layout>
  );
}

