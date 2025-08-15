import React from 'react';
import Layout from '@/components/Layout';

export default function ContactPage() {
  return (
    <Layout>
      <div className="min-h-screen bg-gray-50">
        {/* Hero Section */}
        <section className="bg-gray-900 text-white py-20">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              CONTACT US
            </h1>
            <p className="text-xl md:text-2xl max-w-3xl mx-auto">
              Get in touch with the OpenInfra Indonesia community
            </p>
          </div>
        </section>

        {/* Contact Content */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                {/* Contact Information */}
                <div>
                  <h2 className="text-3xl font-bold text-gray-900 mb-8">
                    Get In Touch
                  </h2>
                  
                  <div className="space-y-6">
                    <div className="flex items-start">
                      <div className="bg-red-600 text-white rounded-full w-12 h-12 flex items-center justify-center mr-4">
                        <span className="text-xl">📧</span>
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">Email</h3>
                        <p className="text-gray-600">info@openinfra.id</p>
                        <p className="text-sm text-gray-500 mt-1">
                          Untuk pertanyaan umum, kemitraan, dan informasi acara
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start">
                      <div className="bg-blue-600 text-white rounded-full w-12 h-12 flex items-center justify-center mr-4">
                        <span className="text-xl">💬</span>
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">Community Chat</h3>
                        <p className="text-gray-600">Join our Telegram group</p>
                        <p className="text-sm text-gray-500 mt-1">
                          Diskusi real-time dengan anggota komunitas
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start">
                      <div className="bg-green-600 text-white rounded-full w-12 h-12 flex items-center justify-center mr-4">
                        <span className="text-xl">🐙</span>
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">GitHub</h3>
                        <p className="text-gray-600">github.com/openinfra-id</p>
                        <p className="text-sm text-gray-500 mt-1">
                          Kontribusi kode dan laporkan issues
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start">
                      <div className="bg-purple-600 text-white rounded-full w-12 h-12 flex items-center justify-center mr-4">
                        <span className="text-xl">📱</span>
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">Social Media</h3>
                        <p className="text-gray-600">Follow us on social platforms</p>
                        <div className="flex space-x-3 mt-2">
                          <a href="#" className="text-blue-600 hover:text-blue-800">Facebook</a>
                          <a href="#" className="text-blue-400 hover:text-blue-600">Twitter</a>
                          <a href="#" className="text-pink-600 hover:text-pink-800">Instagram</a>
                          <a href="#" className="text-blue-700 hover:text-blue-900">LinkedIn</a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Contact Form */}
                <div className="bg-white rounded-lg shadow-lg p-8">
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">
                    Send us a Message
                  </h2>
                  
                  <form className="space-y-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                        Full Name
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        placeholder="Your full name"
                      />
                    </div>

                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                        Email Address
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        placeholder="your.email@example.com"
                      />
                    </div>

                    <div>
                      <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-2">
                        Subject
                      </label>
                      <select
                        id="subject"
                        name="subject"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                      >
                        <option value="">Select a subject</option>
                        <option value="general">General Inquiry</option>
                        <option value="speaker">Speaker Proposal</option>
                        <option value="sponsor">Sponsorship</option>
                        <option value="partnership">Partnership</option>
                        <option value="technical">Technical Support</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                        Message
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        rows={5}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        placeholder="Tell us more about your inquiry..."
                      ></textarea>
                    </div>

                    <button
                      type="submit"
                      className="w-full bg-red-600 text-white py-3 px-6 rounded-lg hover:bg-red-700 transition-colors font-semibold"
                    >
                      Send Message
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto">
              <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">
                Frequently Asked Questions
              </h2>
              
              <div className="space-y-6">
                <div className="border border-gray-200 rounded-lg p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">
                    How can I join the OpenInfra Indonesia community?
                  </h3>
                  <p className="text-gray-600">
                    Anda dapat bergabung dengan menghadiri meetup kami, bergabung dengan grup Telegram, 
                    atau mendaftar melalui website resmi. Keanggotaan gratis dan terbuka untuk semua.
                  </p>
                </div>

                <div className="border border-gray-200 rounded-lg p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">
                    When are the meetups held?
                  </h3>
                  <p className="text-gray-600">
                    Meetup rutin diadakan setiap bulan, biasanya pada akhir pekan. 
                    Ikuti media sosial kami untuk mendapatkan update terbaru tentang jadwal acara.
                  </p>
                </div>

                <div className="border border-gray-200 rounded-lg p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">
                    Can I become a speaker at your events?
                  </h3>
                  <p className="text-gray-600">
                    Tentu saja! Kami selalu mencari pembicara yang berpengalaman. 
                    Kirimkan proposal presentasi Anda melalui email atau form yang tersedia di website.
                  </p>
                </div>

                <div className="border border-gray-200 rounded-lg p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">
                    How can my company sponsor events?
                  </h3>
                  <p className="text-gray-600">
                    Kami menyambut baik kemitraan dengan perusahaan. 
                    Hubungi kami melalui email untuk mendiskusikan paket sponsorship yang tersedia.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
}

