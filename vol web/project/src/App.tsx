import React, { useState } from 'react';
import { Menu, X, Heart, Users, Globe, Send, MapPin, Phone, Mail } from 'lucide-react';

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [volunteerForm, setVolunteerForm] = useState({
    name: '',
    email: '',
    phone: '',
    interests: ''
  });
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleVolunteerSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Thank you for volunteering! We will contact you soon.');
    setVolunteerForm({ name: '', email: '', phone: '', interests: '' });
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Message sent! We will get back to you within 24 hours.');
    setContactForm({ name: '', email: '', message: '' });
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="bg-white shadow-sm fixed w-full top-0 z-50">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex justify-between items-center h-16">
            <h1 className="text-2xl font-bold text-green-600">HopeForward</h1>
            
            {/* Desktop Menu */}
            <div className="hidden md:flex space-x-8">
              <a href="#home" className="text-gray-700 hover:text-green-600">Home</a>
              <a href="#about" className="text-gray-700 hover:text-green-600">About</a>
              <a href="#volunteer" className="text-gray-700 hover:text-green-600">Volunteer</a>
              <a href="#contact" className="text-gray-700 hover:text-green-600">Contact</a>
            </div>

            {/* Mobile Menu Button */}
            <button 
              className="md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="md:hidden bg-white border-t">
              <a href="#home" className="block px-4 py-2 text-gray-700 hover:bg-gray-50">Home</a>
              <a href="#about" className="block px-4 py-2 text-gray-700 hover:bg-gray-50">About</a>
              <a href="#volunteer" className="block px-4 py-2 text-gray-700 hover:bg-gray-50">Volunteer</a>
              <a href="#contact" className="block px-4 py-2 text-gray-700 hover:bg-gray-50">Contact</a>
            </div>
          )}
        </div>
      </nav>

      {/* Home Section */}
      <section id="home" className="pt-16 bg-green-50 min-h-screen flex items-center">
        <div className="max-w-6xl mx-auto px-4 py-20">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
                Building a Better Tomorrow
              </h1>
              <p className="text-xl text-gray-600 mb-8">
                Join our mission to create positive change in communities worldwide through education, healthcare, and environmental protection.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a href="#volunteer" className="bg-green-600 text-white px-8 py-3 rounded-lg text-center hover:bg-green-700">
                  Become a Volunteer
                </a>
                <a href="#about" className="border-2 border-green-600 text-green-600 px-8 py-3 rounded-lg text-center hover:bg-green-600 hover:text-white">
                  Learn More
                </a>
              </div>
            </div>
            <div>
              <img 
                src="https://images.pexels.com/photos/6646917/pexels-photo-6646917.jpeg?auto=compress&cs=tinysrgb&w=800" 
                alt="Volunteers helping community"
                className="rounded-lg shadow-lg w-full"
              />
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 mt-20 text-center">
            <div>
              <Heart className="w-12 h-12 text-green-600 mx-auto mb-2" />
              <p className="text-2xl font-bold">10K+</p>
              <p className="text-gray-600">Lives Impacted</p>
            </div>
            <div>
              <Users className="w-12 h-12 text-blue-600 mx-auto mb-2" />
              <p className="text-2xl font-bold">500+</p>
              <p className="text-gray-600">Volunteers</p>
            </div>
            <div>
              <Globe className="w-12 h-12 text-orange-600 mx-auto mb-2" />
              <p className="text-2xl font-bold">25+</p>
              <p className="text-gray-600">Countries</p>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">About HopeForward</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Founded in 2010, we're a global nonprofit organization dedicated to creating sustainable change in communities that need it most.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h3>
              <p className="text-gray-600 mb-4">
                We believe in empowering communities through education, healthcare access, and environmental protection. Our approach focuses on sustainable solutions that create lasting impact.
              </p>
              <p className="text-gray-600">
                Working across 25 countries, we partner with local organizations to ensure our programs meet the specific needs of each community we serve.
              </p>
            </div>
            <div>
              <img 
                src="https://images.pexels.com/photos/6646918/pexels-photo-6646918.jpeg?auto=compress&cs=tinysrgb&w=800" 
                alt="Team working together"
                className="rounded-lg shadow-lg w-full"
              />
            </div>
          </div>

          {/* Mission Areas */}
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-green-50 p-6 rounded-lg text-center">
              <Heart className="w-12 h-12 text-green-600 mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-2">Healthcare</h3>
              <p className="text-gray-600">Providing medical care and health education to underserved communities.</p>
            </div>
            <div className="bg-blue-50 p-6 rounded-lg text-center">
              <Users className="w-12 h-12 text-blue-600 mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-2">Education</h3>
              <p className="text-gray-600">Building schools and providing educational resources for children.</p>
            </div>
            <div className="bg-orange-50 p-6 rounded-lg text-center">
              <Globe className="w-12 h-12 text-orange-600 mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-2">Environment</h3>
              <p className="text-gray-600">Protecting ecosystems and promoting sustainable practices.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Volunteer Section */}
      <section id="volunteer" className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Become a Volunteer</h2>
            <p className="text-xl text-gray-600">
              Ready to make a difference? Join our team of dedicated volunteers working to create positive change.
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-8">
            <form onSubmit={handleVolunteerSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                  <input
                    type="text"
                    required
                    value={volunteerForm.name}
                    onChange={(e) => setVolunteerForm({...volunteerForm, name: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                    placeholder="Enter your full name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                  <input
                    type="email"
                    required
                    value={volunteerForm.email}
                    onChange={(e) => setVolunteerForm({...volunteerForm, email: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                    placeholder="your.email@example.com"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
                <input
                  type="tel"
                  required
                  value={volunteerForm.phone}
                  onChange={(e) => setVolunteerForm({...volunteerForm, phone: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                  placeholder="+1 (555) 123-4567"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Areas of Interest</label>
                <textarea
                  required
                  value={volunteerForm.interests}
                  onChange={(e) => setVolunteerForm({...volunteerForm, interests: e.target.value})}
                  rows={4}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                  placeholder="Tell us about your interests and how you'd like to help..."
                />
              </div>

              <button
                type="submit"
                className="w-full bg-green-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-green-700 flex items-center justify-center gap-2"
              >
                Submit Application
                <Send size={20} />
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Contact Us</h2>
            <p className="text-xl text-gray-600">
              Have questions? We'd love to hear from you. Get in touch with us.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <MapPin className="w-6 h-6 text-green-600 mt-1" />
                <div>
                  <h3 className="font-semibold text-gray-900">Address</h3>
                  <p className="text-gray-600">123 Hope Street<br />Global City, GC 12345</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Phone className="w-6 h-6 text-green-600 mt-1" />
                <div>
                  <h3 className="font-semibold text-gray-900">Phone</h3>
                  <p className="text-gray-600">+1 (555) 123-4567</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Mail className="w-6 h-6 text-green-600 mt-1" />
                <div>
                  <h3 className="font-semibold text-gray-900">Email</h3>
                  <p className="text-gray-600">info@hopeforward.org</p>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-gray-50 rounded-lg p-8">
              <form onSubmit={handleContactSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Name</label>
                  <input
                    type="text"
                    required
                    value={contactForm.name}
                    onChange={(e) => setContactForm({...contactForm, name: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                  <input
                    type="email"
                    required
                    value={contactForm.email}
                    onChange={(e) => setContactForm({...contactForm, email: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                    placeholder="your.email@example.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                  <textarea
                    required
                    value={contactForm.message}
                    onChange={(e) => setContactForm({...contactForm, message: e.target.value})}
                    rows={4}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                    placeholder="Your message..."
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-green-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-green-700 flex items-center justify-center gap-2"
                >
                  Send Message
                  <Send size={20} />
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-2xl font-bold text-green-400 mb-4">HopeForward</h3>
              <p className="text-gray-300">
                Building a better tomorrow through community-driven initiatives and global collaboration.
              </p>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2">
                <li><a href="#home" className="text-gray-300 hover:text-green-400">Home</a></li>
                <li><a href="#about" className="text-gray-300 hover:text-green-400">About</a></li>
                <li><a href="#volunteer" className="text-gray-300 hover:text-green-400">Volunteer</a></li>
                <li><a href="#contact" className="text-gray-300 hover:text-green-400">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Contact</h4>
              <p className="text-gray-300">123 Hope Street<br />Global City, GC 12345</p>
              <p className="text-gray-300 mt-2">info@hopeforward.org</p>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2025 HopeForward. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;