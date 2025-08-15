'use client';

import React from 'react';
import Link from 'next/link';

interface SocialLink {
  name: string;
  href: string;
  icon: string;
}

interface FooterProps {
  email?: string;
  socialLinks?: SocialLink[];
  githubLink?: string;
}

const Footer: React.FC<FooterProps> = ({
  email = 'info@openinfra.id',
  socialLinks = [
    { name: 'Facebook', href: '#', icon: '📘' },
    { name: 'Twitter', href: '#', icon: '🐦' },
    { name: 'Instagram', href: '#', icon: '📷' },
    { name: 'GitHub', href: '#', icon: '🐙' },
    { name: 'LinkedIn', href: '#', icon: '💼' },
  ],
  githubLink = 'https://github.com/openinfra-id',
}) => {
  return (
    <footer className="bg-gray-900 text-white">
      {/* Sponsors Section */}
      <div className="bg-gray-100 py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-8 items-center">
            <div className="text-center">
              <div className="bg-green-100 border-2 border-green-500 rounded-lg p-6 h-24 flex items-center justify-center">
                <span className="text-green-700 font-bold">Biznet</span>
              </div>
            </div>
            <div className="text-center">
              <div className="bg-red-100 border-2 border-red-500 rounded-lg p-6 h-24 flex items-center justify-center">
                <span className="text-red-700 font-bold">ION</span>
              </div>
            </div>
            <div className="text-center">
              <div className="bg-blue-100 border-2 border-blue-500 rounded-lg p-6 h-24 flex items-center justify-center">
                <span className="text-blue-700 font-bold">Sponsor Slot</span>
              </div>
            </div>
            <div className="text-center">
              <div className="bg-pink-100 border-2 border-pink-500 rounded-lg p-6 h-24 flex items-center justify-center">
                <span className="text-pink-700 font-bold">Sponsor Slot</span>
              </div>
            </div>
            <div className="text-center">
              <div className="bg-green-100 border-2 border-green-500 rounded-lg p-6 h-24 flex items-center justify-center">
                <span className="text-green-700 font-bold">Sponsor Slot</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Recent Posts */}
            <div>
              <h3 className="text-xl font-bold mb-6">RECENT POSTS</h3>
              <div className="space-y-4">
                <div>
                  <Link href="#" className="text-red-400 hover:text-red-300 transition-colors">
                    <h4 className="font-semibold mb-2">
                      OPENSTACK & OPENINFRA INDONESIA MEETUP #17 WITH DOMINESIA - OFFLINE MEETUP
                    </h4>
                  </Link>
                  <p className="text-gray-400 text-sm">
                    Posted by <span className="text-orange-400">Admin F</span> in <span className="text-orange-400">Meetup</span>
                  </p>
                </div>
                <div>
                  <Link href="#" className="text-red-400 hover:text-red-300 transition-colors">
                    <h4 className="font-semibold mb-2">
                      OPENSTACK & OPENINFRA INDONESIA AND SOUTH KOREA USER GROUP - ONLINE MEETUP
                    </h4>
                  </Link>
                  <p className="text-gray-400 text-sm">
                    Posted by <span className="text-orange-400">Admin A</span> in <span className="text-orange-400">Meetup</span>
                  </p>
                </div>
              </div>
            </div>

            {/* About Us */}
            <div>
              <h3 className="text-xl font-bold mb-6">ABOUT US</h3>
              <p className="text-gray-300 mb-6">
                Group for anyone in Indonesia that interested in OpenInfra Foundation project.
              </p>
              <div className="mb-6">
                <h4 className="text-red-400 font-semibold mb-2">EMAIL:</h4>
                <Link 
                  href={`mailto:${email}`}
                  className="text-red-400 hover:text-red-300 transition-colors"
                >
                  {email}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-gray-700 py-6">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between">
            {/* Social Links */}
            <div className="flex space-x-4 mb-4 md:mb-0">
              {socialLinks.map((social) => (
                <Link
                  key={social.name}
                  href={social.href}
                  className="w-10 h-10 bg-red-600 rounded-full flex items-center justify-center hover:bg-red-700 transition-colors"
                  title={social.name}
                >
                  <span className="text-white text-sm">{social.icon}</span>
                </Link>
              ))}
            </div>

            {/* GitHub Link */}
            <div className="text-center text-gray-400 text-sm">
              Find an issue with anything on this site? send Issue on{' '}
              <Link 
                href={githubLink}
                className="text-red-400 hover:text-red-300 transition-colors"
              >
                GitHub
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

