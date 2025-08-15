import React from 'react';
import Layout from '@/components/Layout';

export default function JoinPage() {
  return (
    <Layout>
      <div className="min-h-screen bg-gray-50">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-red-600 to-red-700 text-white py-20">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              JOIN US
            </h1>
            <p className="text-xl md:text-2xl max-w-3xl mx-auto">
              Become part of the OpenInfra Indonesia community and connect with like-minded professionals
            </p>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center mb-16">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Why Join Our Community?
              </h2>
              <p className="text-gray-600 text-lg">
                Bergabunglah dengan komunitas yang berkembang pesat dan dapatkan akses ke berbagai keuntungan eksklusif
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
              <div className="bg-white rounded-lg shadow-md p-8 text-center hover:shadow-lg transition-shadow">
                <div className="bg-blue-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6">
                  <span className="text-2xl">🎓</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Learning Opportunities</h3>
                <p className="text-gray-600">
                  Akses ke workshop, training, dan sesi sharing knowledge dari para ahli di bidang cloud computing
                </p>
              </div>

              <div className="bg-white rounded-lg shadow-md p-8 text-center hover:shadow-lg transition-shadow">
                <div className="bg-green-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6">
                  <span className="text-2xl">🤝</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Networking</h3>
                <p className="text-gray-600">
                  Bangun jaringan profesional dengan praktisi, developer, dan decision maker di industri teknologi
                </p>
              </div>

              <div className="bg-white rounded-lg shadow-md p-8 text-center hover:shadow-lg transition-shadow">
                <div className="bg-red-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6">
                  <span className="text-2xl">🚀</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Career Growth</h3>
                <p className="text-gray-600">
                  Tingkatkan skill dan pengetahuan untuk mengembangkan karir di bidang cloud infrastructure
                </p>
              </div>

              <div className="bg-white rounded-lg shadow-md p-8 text-center hover:shadow-lg transition-shadow">
                <div className="bg-yellow-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6">
                  <span className="text-2xl">💡</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Innovation</h3>
                <p className="text-gray-600">
                  Berpartisipasi dalam proyek open source dan berkontribusi pada teknologi masa depan
                </p>
              </div>

              <div className="bg-white rounded-lg shadow-md p-8 text-center hover:shadow-lg transition-shadow">
                <div className="bg-purple-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6">
                  <span className="text-2xl">🎤</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Speaking Opportunities</h3>
                <p className="text-gray-600">
                  Kesempatan untuk berbagi pengalaman dan pengetahuan sebagai pembicara di berbagai acara
                </p>
              </div>

              <div className="bg-white rounded-lg shadow-md p-8 text-center hover:shadow-lg transition-shadow">
                <div className="bg-indigo-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6">
                  <span className="text-2xl">🎁</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Exclusive Access</h3>
                <p className="text-gray-600">
                  Akses prioritas ke acara, early bird pricing, dan konten eksklusif untuk anggota komunitas
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* How to Join Section */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">
                How to Join
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
                <div className="text-center">
                  <div className="bg-red-600 text-white rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                    1
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Register</h3>
                  <p className="text-gray-600">
                    Daftar melalui form di bawah ini atau kirim email ke info@openinfra.id
                  </p>
                </div>

                <div className="text-center">
                  <div className="bg-red-600 text-white rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                    2
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Connect</h3>
                  <p className="text-gray-600">
                    Bergabung dengan grup Telegram dan follow media sosial kami
                  </p>
                </div>

                <div className="text-center">
                  <div className="bg-red-600 text-white rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                    3
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Participate</h3>
                  <p className="text-gray-600">
                    Hadiri meetup dan acara kami untuk mulai berinteraksi dengan komunitas
                  </p>
                </div>
              </div>

              {/* Registration Form */}
              <div className="bg-gray-50 rounded-lg p-8">
                <h3 className="text-2xl font-bold text-gray-900 text-center mb-8">
                  Join OpenInfra Indonesia
                </h3>

                <form className="max-w-2xl mx-auto space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 mb-2">
                        First Name *
                      </label>
                      <input
                        type="text"
                        id="firstName"
                        name="firstName"
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        placeholder="John"
                      />
                    </div>

                    <div>
                      <label htmlFor="lastName" className="block text-sm font-medium text-gray-700 mb-2">
                        Last Name *
                      </label>
                      <input
                        type="text"
                        id="lastName"
                        name="lastName"
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        placeholder="Doe"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                      placeholder="john.doe@example.com"
                    />
                  </div>

                  <div>
                    <label htmlFor="company" className="block text-sm font-medium text-gray-700 mb-2">
                      Company/Organization
                    </label>
                    <input
                      type="text"
                      id="company"
                      name="company"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                      placeholder="Your company name"
                    />
                  </div>

                  <div>
                    <label htmlFor="role" className="block text-sm font-medium text-gray-700 mb-2">
                      Job Title/Role
                    </label>
                    <input
                      type="text"
                      id="role"
                      name="role"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                      placeholder="e.g., Software Engineer, DevOps Engineer"
                    />
                  </div>

                  <div>
                    <label htmlFor="experience" className="block text-sm font-medium text-gray-700 mb-2">
                      Experience Level
                    </label>
                    <select
                      id="experience"
                      name="experience"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                    >
                      <option value="">Select your experience level</option>
                      <option value="beginner">Beginner (0-2 years)</option>
                      <option value="intermediate">Intermediate (2-5 years)</option>
                      <option value="advanced">Advanced (5+ years)</option>
                      <option value="expert">Expert (10+ years)</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="interests" className="block text-sm font-medium text-gray-700 mb-2">
                      Areas of Interest
                    </label>
                    <textarea
                      id="interests"
                      name="interests"
                      rows={3}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                      placeholder="e.g., OpenStack, Kubernetes, Cloud Computing, DevOps..."
                    ></textarea>
                  </div>

                  <div className="flex items-start">
                    <input
                      type="checkbox"
                      id="newsletter"
                      name="newsletter"
                      className="mt-1 mr-3"
                    />
                    <label htmlFor="newsletter" className="text-sm text-gray-600">
                      I agree to receive newsletters and updates about OpenInfra Indonesia events and activities
                    </label>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-red-600 text-white py-3 px-6 rounded-lg hover:bg-red-700 transition-colors font-semibold text-lg"
                  >
                    Join Community
                  </button>
                </form>
              </div>
            </div>
          </div>
        </section>

        {/* Community Links */}
        <section className="py-16 bg-gray-900 text-white">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-8">
              Connect With Us
            </h2>
            <div className="flex flex-wrap justify-center gap-6">
              <a
                href="#"
                className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-lg transition-colors font-semibold"
              >
                📱 Telegram Group
              </a>
              <a
                href="#"
                className="bg-blue-800 hover:bg-blue-900 px-6 py-3 rounded-lg transition-colors font-semibold"
              >
                📘 Facebook Page
              </a>
              <a
                href="#"
                className="bg-blue-400 hover:bg-blue-500 px-6 py-3 rounded-lg transition-colors font-semibold"
              >
                🐦 Twitter
              </a>
              <a
                href="#"
                className="bg-blue-700 hover:bg-blue-800 px-6 py-3 rounded-lg transition-colors font-semibold"
              >
                💼 LinkedIn
              </a>
              <a
                href="#"
                className="bg-gray-800 hover:bg-gray-700 px-6 py-3 rounded-lg transition-colors font-semibold"
              >
                🐙 GitHub
              </a>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
}

