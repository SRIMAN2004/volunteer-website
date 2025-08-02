import React from 'react';
import { ArrowRight, Heart, Users, Globe } from 'lucide-react';

interface HeroProps {
  onVolunteerClick: () => void;
}

const Hero: React.FC<HeroProps> = ({ onVolunteerClick }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-blue-50 pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                Building a{' '}
                <span className="text-emerald-600">Better Tomorrow</span>{' '}
                Together
              </h1>
              <p className="text-xl text-gray-600 leading-relaxed">
                Join our mission to create lasting change in communities worldwide. 
                Together, we can tackle poverty, education gaps, and environmental challenges.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={onVolunteerClick}
                className="bg-emerald-600 text-white px-8 py-4 rounded-lg font-semibold flex items-center justify-center gap-2 hover:bg-emerald-700 transition-colors shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
              >
                Become a Volunteer
                <ArrowRight size={20} />
              </button>
              <button className="border-2 border-emerald-600 text-emerald-600 px-8 py-4 rounded-lg font-semibold hover:bg-emerald-600 hover:text-white transition-colors">
                Learn More
              </button>
            </div>

            <div className="grid grid-cols-3 gap-8 pt-8">
              <div className="text-center">
                <div className="bg-emerald-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Heart className="text-emerald-600" size={28} />
                </div>
                <p className="text-2xl font-bold text-gray-900">10K+</p>
                <p className="text-gray-600">Lives Impacted</p>
              </div>
              <div className="text-center">
                <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Users className="text-blue-600" size={28} />
                </div>
                <p className="text-2xl font-bold text-gray-900">500+</p>
                <p className="text-gray-600">Volunteers</p>
              </div>
              <div className="text-center">
                <div className="bg-orange-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Globe className="text-orange-600" size={28} />
                </div>
                <p className="text-2xl font-bold text-gray-900">25+</p>
                <p className="text-gray-600">Countries</p>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="aspect-square rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.pexels.com/photos/6646917/pexels-photo-6646917.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Volunteers helping in community"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-lg">
              <p className="text-sm text-gray-600">Next Mission</p>
              <p className="font-semibold text-gray-900">Clean Water Project</p>
              <p className="text-emerald-600 font-medium">Starting Feb 2025</p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Mission Areas</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We focus on creating sustainable impact across multiple areas that matter most to communities
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-gradient-to-br from-emerald-50 to-emerald-100 p-8 rounded-xl">
              <div className="w-12 h-12 bg-emerald-600 rounded-lg flex items-center justify-center mb-4">
                <Heart className="text-white" size={24} />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Healthcare Access</h3>
              <p className="text-gray-600">
                Providing medical care and health education to underserved communities worldwide.
              </p>
            </div>
            
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-8 rounded-xl">
              <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center mb-4">
                <Users className="text-white" size={24} />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Education</h3>
              <p className="text-gray-600">
                Building schools, training teachers, and providing educational resources for children.
              </p>
            </div>
            
            <div className="bg-gradient-to-br from-orange-50 to-orange-100 p-8 rounded-xl">
              <div className="w-12 h-12 bg-orange-600 rounded-lg flex items-center justify-center mb-4">
                <Globe className="text-white" size={24} />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Environment</h3>
              <p className="text-gray-600">
                Protecting ecosystems and promoting sustainable practices for future generations.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;