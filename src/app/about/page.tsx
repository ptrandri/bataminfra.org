import React from 'react';
import Layout from '@/components/Layout';

export default function AboutPage() {
  return (
    <Layout>
      <div className="min-h-screen bg-gray-50">
        {/* Hero Section */}
        <section className="bg-gray-900 text-white py-20">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              ABOUT US
            </h1>
            <p className="text-xl md:text-2xl max-w-3xl mx-auto">
              Group for anyone in Indonesia that interested in OpenInfra Foundation project.
            </p>
          </div>
        </section>

        {/* Main Content */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
                <div>
                  <h2 className="text-3xl font-bold text-gray-900 mb-6">
                    Our Mission
                  </h2>
                  <p className="text-gray-600 text-lg leading-relaxed mb-6">
                    OpenInfra Indonesia User Group adalah komunitas yang didedikasikan untuk 
                    mengembangkan dan mempromosikan teknologi open source infrastructure di Indonesia. 
                    Kami berkomitmen untuk membangun ekosistem yang kuat dan berkelanjutan.
                  </p>
                  <p className="text-gray-600 text-lg leading-relaxed">
                    Melalui berbagai kegiatan seperti meetup, workshop, dan konferensi, 
                    kami berusaha untuk meningkatkan pengetahuan dan keterampilan anggota 
                    komunitas dalam bidang cloud computing dan infrastructure as code.
                  </p>
                </div>
                
                <div>
                  <h2 className="text-3xl font-bold text-gray-900 mb-6">
                    What We Do
                  </h2>
                  <ul className="space-y-4">
                    <li className="flex items-start">
                      <div className="bg-red-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold mr-4 mt-1">
                        1
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900 mb-2">Regular Meetups</h3>
                        <p className="text-gray-600">Mengadakan pertemuan rutin untuk berbagi pengetahuan dan pengalaman</p>
                      </div>
                    </li>
                    <li className="flex items-start">
                      <div className="bg-red-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold mr-4 mt-1">
                        2
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900 mb-2">Workshops & Training</h3>
                        <p className="text-gray-600">Menyelenggarakan workshop dan pelatihan teknis</p>
                      </div>
                    </li>
                    <li className="flex items-start">
                      <div className="bg-red-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold mr-4 mt-1">
                        3
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900 mb-2">Annual Conference</h3>
                        <p className="text-gray-600">Mengorganisir OpenInfra Days Indonesia setiap tahun</p>
                      </div>
                    </li>
                    <li className="flex items-start">
                      <div className="bg-red-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold mr-4 mt-1">
                        4
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900 mb-2">Community Building</h3>
                        <p className="text-gray-600">Membangun jaringan profesional dan kolaborasi</p>
                      </div>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Values Section */}
              <div className="bg-white rounded-lg shadow-lg p-8 mb-16">
                <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">
                  Our Values
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  <div className="text-center">
                    <div className="bg-blue-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                      <span className="text-2xl">🤝</span>
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-3">Collaboration</h3>
                    <p className="text-gray-600">
                      Kami percaya pada kekuatan kolaborasi dan berbagi pengetahuan untuk mencapai tujuan bersama.
                    </p>
                  </div>
                  <div className="text-center">
                    <div className="bg-green-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                      <span className="text-2xl">🌱</span>
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-3">Innovation</h3>
                    <p className="text-gray-600">
                      Mendorong inovasi dan adopsi teknologi terbaru dalam infrastruktur open source.
                    </p>
                  </div>
                  <div className="text-center">
                    <div className="bg-red-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                      <span className="text-2xl">🎯</span>
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-3">Excellence</h3>
                    <p className="text-gray-600">
                      Berkomitmen untuk memberikan kualitas terbaik dalam setiap kegiatan dan program.
                    </p>
                  </div>
                </div>
              </div>

              {/* Contact Section */}
              <div className="text-center">
                <h2 className="text-3xl font-bold text-gray-900 mb-6">
                  Get In Touch
                </h2>
                <p className="text-gray-600 text-lg mb-8">
                  Tertarik untuk bergabung atau ingin tahu lebih lanjut tentang komunitas kami?
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <a
                    href="mailto:info@openinfra.id"
                    className="bg-red-600 text-white px-8 py-3 rounded-full hover:bg-red-700 transition-colors font-semibold"
                  >
                    Contact Us
                  </a>
                  <a
                    href="/join"
                    className="bg-transparent border-2 border-red-600 text-red-600 px-8 py-3 rounded-full hover:bg-red-600 hover:text-white transition-colors font-semibold"
                  >
                    Join Community
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
}

