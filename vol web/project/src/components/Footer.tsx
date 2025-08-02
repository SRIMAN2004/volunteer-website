import React from 'react';
import { Heart, Facebook, Twitter, Instagram, Linkedin, Mail } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <h3 className="text-2xl font-bold text-emerald-400">HopeForward</h3>
            <p className="text-gray-300 leading-relaxed">
              Building a better tomorrow through community-driven initiatives, 
              sustainable development, and global collaboration.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-emerald-400 transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-emerald-400 transition-colors">
                <Twitter size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-emerald-400 transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-emerald-400 transition-colors">
                <Linkedin size={20} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><a href="#about" className="text-gray-300 hover:text-emerald-400 transition-colors">About Us</a></li>
              <li><a href="#volunteer" className="text-gray-300 hover:text-emerald-400 transition-colors">Volunteer</a></li>
              <li><a href="#contact" className="text-gray-300 hover:text-emerald-400 transition-colors">Contact</a></li>
              <li><a href="#" className="text-gray-300 hover:text-emerald-400 transition-colors">Donate</a></li>
              <li><a href="#" className="text-gray-300 hover:text-emerald-400 transition-colors">News</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Our Work</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-300 hover:text-emerald-400 transition-colors">Education</a></li>
              <li><a href="#" className="text-gray-300 hover:text-emerald-400 transition-colors">Healthcare</a></li>
              <li><a href="#" className="text-gray-300 hover:text-emerald-400 transition-colors">Environment</a></li>
              <li><a href="#" className="text-gray-300 hover:text-emerald-400 transition-colors">Community Development</a></li>
              <li><a href="#" className="text-gray-300 hover:text-emerald-400 transition-colors">Disaster Relief</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Contact Info</h4>
            <div className="space-y-2 text-gray-300">
              <p>123 Hope Street</p>
              <p>Global City, GC 12345</p>
              <p>+1 (555) 123-4567</p>
              <div className="flex items-center gap-2">
                <Mail size={16} />
                <span>info@hopeforward.org</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center gap-2 text-gray-300 mb-4 md:mb-0">
              <span>Made with</span>
              <Heart size={16} className="text-red-500" />
              <span>for a better world</span>
            </div>
            <div className="flex flex-col md:flex-row items-center gap-4 text-sm text-gray-400">
              <span>&copy; 2025 HopeForward. All rights reserved.</span>
              <div className="flex gap-4">
                <a href="#" className="hover:text-emerald-400 transition-colors">Privacy Policy</a>
                <a href="#" className="hover:text-emerald-400 transition-colors">Terms of Service</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;