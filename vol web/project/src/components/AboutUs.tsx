import React from 'react';
import { Award, Target, Users, MapPin } from 'lucide-react';

const AboutUs: React.FC = () => {
  const teamMembers = [
    {
      name: 'Sarah Johnson',
      role: 'Executive Director',
      image: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=400',
      bio: '15+ years in nonprofit management'
    },
    {
      name: 'Michael Chen',
      role: 'Program Manager',
      image: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=400',
      bio: 'Specialist in community development'
    },
    {
      name: 'Emily Rodriguez',
      role: 'Volunteer Coordinator',
      image: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=400',
      bio: 'Passionate about youth engagement'
    },
    {
      name: 'David Park',
      role: 'Field Operations',
      image: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=400',
      bio: 'Expert in international aid logistics'
    }
  ];

  const achievements = [
    { icon: Award, number: '50+', label: 'Awards Received' },
    { icon: Target, number: '95%', label: 'Project Success Rate' },
    { icon: Users, number: '10K+', label: 'Lives Transformed' },
    { icon: MapPin, number: '25+', label: 'Active Countries' }
  ];

  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">About HopeForward</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Founded in 2010, we're a global nonprofit organization dedicated to creating 
            sustainable change in communities that need it most.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-gray-900">Our Story</h3>
            <p className="text-gray-600 text-lg leading-relaxed">
              What started as a small group of volunteers helping their local community has 
              grown into a global movement. Today, HopeForward operates across 25 countries, 
              focusing on sustainable solutions that empower communities to thrive independently.
            </p>
            <p className="text-gray-600 text-lg leading-relaxed">
              We believe in the power of collaboration, innovation, and local leadership. 
              Our approach ensures that every project is designed with and for the communities 
              we serve, creating lasting impact that extends far beyond our direct involvement.
            </p>
            
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-emerald-600 rounded-full mt-2"></div>
                <p className="text-gray-700">Community-led development programs</p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-emerald-600 rounded-full mt-2"></div>
                <p className="text-gray-700">Sustainable environmental initiatives</p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-emerald-600 rounded-full mt-2"></div>
                <p className="text-gray-700">Education and healthcare access programs</p>
              </div>
            </div>
          </div>
          
          <div className="relative">
            <img
              src="https://images.pexels.com/photos/6646918/pexels-photo-6646918.jpeg?auto=compress&cs=tinysrgb&w=800"
              alt="Team working together"
              className="rounded-xl shadow-2xl"
            />
            <div className="absolute -bottom-8 -left-8 bg-emerald-600 text-white p-6 rounded-xl shadow-lg">
              <p className="text-2xl font-bold">15+</p>
              <p className="text-emerald-100">Years of Impact</p>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-4 gap-8 mb-20">
          {achievements.map((achievement, index) => (
            <div key={index} className="text-center">
              <div className="bg-white w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                <achievement.icon className="text-emerald-600" size={32} />
              </div>
              <p className="text-3xl font-bold text-gray-900 mb-2">{achievement.number}</p>
              <p className="text-gray-600">{achievement.label}</p>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-2xl p-12 shadow-lg">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">Meet Our Team</h3>
            <p className="text-xl text-gray-600">
              Passionate individuals dedicated to making a difference
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, index) => (
              <div key={index} className="text-center group">
                <div className="relative mb-4">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-32 h-32 rounded-full mx-auto object-cover shadow-lg group-hover:shadow-xl transition-shadow"
                  />
                  <div className="absolute inset-0 rounded-full bg-emerald-600/20 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                </div>
                <h4 className="text-xl font-semibold text-gray-900 mb-1">{member.name}</h4>
                <p className="text-emerald-600 font-medium mb-2">{member.role}</p>
                <p className="text-gray-600 text-sm">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-20 bg-gradient-to-r from-emerald-600 to-blue-600 rounded-2xl p-12 text-center text-white">
          <h3 className="text-3xl font-bold mb-4">Our Vision</h3>
          <p className="text-xl leading-relaxed max-w-4xl mx-auto">
            "A world where every community has the resources, knowledge, and support 
            to build their own sustainable future. We envision societies where opportunities 
            are accessible to all, regardless of geography, background, or circumstance."
          </p>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;