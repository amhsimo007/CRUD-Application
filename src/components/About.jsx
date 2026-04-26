import React, { useEffect, useRef } from 'react';
import { Award, Users, Utensils, Heart } from 'lucide-react';

const About = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = sectionRef.current?.querySelectorAll('.animate-on-scroll');
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const stats = [
    { icon: Award, value: '15+', label: 'Years of Excellence' },
    { icon: Users, value: '50K+', label: 'Happy Guests' },
    { icon: Utensils, value: '200+', label: 'Unique Dishes' },
    { icon: Heart, value: '4.9', label: 'Average Rating' },
  ];

  return (
    <section id="about" ref={sectionRef} className="py-20 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 animate-on-scroll">
          <span className="text-primary-600 font-medium tracking-wider uppercase text-sm">Our Story</span>
          <h2 className="font-serif text-4xl md:text-5xl text-gray-900 mt-2 mb-4">
            A Legacy of Culinary Excellence
          </h2>
          <div className="w-24 h-1 bg-gold-400 mx-auto" />
        </div>

        {/* Content Grid */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
          {/* Images Grid */}
          <div className="grid grid-cols-2 gap-4 animate-on-scroll">
            <div className="space-y-4">
              <div className="img-zoom rounded-2xl overflow-hidden shadow-lg">
                <img
                  src="https://images.unsplash.com/photo-1600891964092-4316c288032e?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
                  alt="Chef preparing gourmet dish"
                  className="w-full h-64 object-cover"
                />
              </div>
              <div className="img-zoom rounded-2xl overflow-hidden shadow-lg">
                <img
                  src="https://images.unsplash.com/photo-1559339352-11d035aa65de?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
                  alt="Elegant restaurant interior"
                  className="w-full h-48 object-cover"
                />
              </div>
            </div>
            <div className="space-y-4 pt-8">
              <div className="img-zoom rounded-2xl overflow-hidden shadow-lg">
                <img
                  src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
                  alt="Fine dining presentation"
                  className="w-full h-48 object-cover"
                />
              </div>
              <div className="img-zoom rounded-2xl overflow-hidden shadow-lg">
                <img
                  src="https://images.unsplash.com/photo-1550966871-3ed3c47e2ce2?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
                  alt="Fresh ingredients"
                  className="w-full h-64 object-cover"
                />
              </div>
            </div>
          </div>

          {/* Text Content */}
          <div className="animate-on-scroll">
            <h3 className="font-serif text-3xl text-gray-900 mb-6">
              Where Passion Meets Perfection
            </h3>
            <p className="text-gray-600 text-lg leading-relaxed mb-6">
              Founded in 2008, La Bella Vista has been a beacon of culinary artistry in the heart of the city. 
              Our executive chef, Marco Antonio, brings over two decades of experience from Michelin-starred 
              restaurants across Europe and Asia.
            </p>
            <p className="text-gray-600 text-lg leading-relaxed mb-6">
              We believe that dining is not just about sustenance—it's an experience that engages all senses. 
              Every ingredient is handpicked from local farms and international markets, ensuring the freshest 
              flavors reach your plate.
            </p>
            <p className="text-gray-600 text-lg leading-relaxed mb-8">
              Our team of passionate chefs and dedicated service staff work tirelessly to create moments 
              of joy, celebration, and connection around every table.
            </p>
            <div className="flex flex-wrap gap-4">
              <div className="flex items-center space-x-2 text-primary-700">
                <Award className="w-5 h-5" />
                <span className="font-medium">Michelin Star 2023</span>
              </div>
              <div className="flex items-center space-x-2 text-primary-700">
                <Award className="w-5 h-5" />
                <span className="font-medium">Best Fine Dining 2024</span>
              </div>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 animate-on-scroll">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="text-center p-6 bg-primary-50 rounded-2xl hover:bg-primary-100 transition-colors duration-300"
            >
              <stat.icon className="w-8 h-8 text-primary-600 mx-auto mb-4" />
              <div className="font-serif text-3xl md:text-4xl font-bold text-gray-900 mb-2">
                {stat.value}
              </div>
              <div className="text-gray-600 text-sm">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
