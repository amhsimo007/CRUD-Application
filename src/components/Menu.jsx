import React, { useState, useEffect, useRef } from 'react';
import { ChevronRight, Leaf, Flame, ChefHat } from 'lucide-react';

const Menu = () => {
  const [activeCategory, setActiveCategory] = useState('appetizers');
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

  const categories = [
    { id: 'appetizers', name: 'Appetizers', icon: ChefHat },
    { id: 'mains', name: 'Main Courses', icon: Flame },
    { id: 'desserts', name: 'Desserts', icon: Leaf },
    { id: 'drinks', name: 'Drinks', icon: ChevronRight },
  ];

  const menuItems = {
    appetizers: [
      {
        name: 'Truffle Arancini',
        description: 'Crispy risotto balls infused with black truffle, served with garlic aioli',
        price: '$18',
        tags: ['Vegetarian'],
        image: 'https://images.unsplash.com/photo-1541529086526-db283c563270?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80'
      },
      {
        name: 'Beef Carpaccio',
        description: 'Thinly sliced premium beef, parmesan shavings, capers, truffle oil',
        price: '$24',
        tags: ['GF'],
        image: 'https://images.unsplash.com/photo-1544025162-d76694265947?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80'
      },
      {
        name: 'Seared Scallops',
        description: 'Pan-seared Hokkaido scallops, cauliflower purée, crispy pancetta',
        price: '$28',
        tags: ['GF'],
        image: 'https://images.unsplash.com/photo-1599084993091-1cb5c0721cc6?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80'
      },
      {
        name: 'Burrata Salad',
        description: 'Creamy burrata, heirloom tomatoes, basil pesto, balsamic glaze',
        price: '$22',
        tags: ['Vegetarian', 'GF'],
        image: 'https://images.unsplash.com/photo-1529312266912-b33cf6227e24?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80'
      },
    ],
    mains: [
      {
        name: 'Wagyu Beef Tenderloin',
        description: 'A5 Wagyu, truffle mashed potatoes, seasonal vegetables, red wine reduction',
        price: '$95',
        tags: ['GF', 'Chef\'s Choice'],
        image: 'https://images.unsplash.com/photo-1546833998-877b37c2e5c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80'
      },
      {
        name: 'Pan-Roasted Duck',
        description: 'Confit duck leg, wild berry compote, roasted root vegetables',
        price: '$42',
        tags: ['GF'],
        image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80'
      },
      {
        name: 'Lobster Thermidor',
        description: 'Whole lobster, cognac cream sauce, gruyère cheese, herbed breadcrumbs',
        price: '$68',
        tags: ['Signature'],
        image: 'https://images.unsplash.com/photo-1551248429-40975aa4de74?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80'
      },
      {
        name: 'Mushroom Risotto',
        description: 'Arborio rice, porcini mushrooms, parmesan crisp, truffle oil',
        price: '$34',
        tags: ['Vegetarian', 'GF'],
        image: 'https://images.unsplash.com/photo-1476124369491-e7addf5db371?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80'
      },
      {
        name: 'Pan-Seared Salmon',
        description: 'Atlantic salmon, lemon butter sauce, asparagus, herb quinoa',
        price: '$38',
        tags: ['GF', 'Healthy'],
        image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80'
      },
      {
        name: 'Rack of Lamb',
        description: 'Herb-crusted lamb, mint jus, fondant potatoes, glazed carrots',
        price: '$52',
        tags: ['GF'],
        image: 'https://images.unsplash.com/photo-1544025162-d76694265947?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80'
      },
    ],
    desserts: [
      {
        name: 'Chocolate Fondant',
        description: 'Molten dark chocolate center, vanilla bean ice cream, raspberry coulis',
        price: '$16',
        tags: ['Vegetarian'],
        image: 'https://images.unsplash.com/photo-1624353365286-3f8d62daad51?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80'
      },
      {
        name: 'Crème Brûlée',
        description: 'Classic vanilla bean custard, caramelized sugar crust, fresh berries',
        price: '$14',
        tags: ['Vegetarian', 'GF'],
        image: 'https://images.unsplash.com/photo-1470324161839-ce2bb6fa6bc3?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80'
      },
      {
        name: 'Tiramisu',
        description: 'Espresso-soaked ladyfingers, mascarpone cream, cocoa dust',
        price: '$15',
        tags: ['Vegetarian', 'Signature'],
        image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80'
      },
      {
        name: 'Lemon Tart',
        description: 'Zesty lemon curd, buttery pastry, italian meringue, candied peel',
        price: '$13',
        tags: ['Vegetarian'],
        image: 'https://images.unsplash.com/photo-1519915028121-7d3463d20b13?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80'
      },
    ],
    drinks: [
      {
        name: 'Signature Bellini',
        description: 'Prosecco, white peach purée, fresh mint',
        price: '$16',
        tags: ['Cocktail'],
        image: 'https://images.unsplash.com/photo-1551538827-9c037cb4f32d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80'
      },
      {
        name: 'Old Fashioned',
        description: 'Bourbon, bitters, brown sugar, orange peel',
        price: '$18',
        tags: ['Cocktail', 'Classic'],
        image: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80'
      },
      {
        name: 'Wine Selection',
        description: 'Ask our sommelier for the perfect pairing from our cellar of 500+ wines',
        price: 'From $12/glass',
        tags: ['Wine'],
        image: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80'
      },
      {
        name: 'Artisan Coffee',
        description: 'Single-origin espresso, cappuccino, or pour-over selection',
        price: '$6',
        tags: ['Non-Alcoholic'],
        image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80'
      },
      {
        name: 'Fresh Juices',
        description: 'Orange, grapefruit, or green detox blend',
        price: '$8',
        tags: ['Non-Alcoholic', 'Healthy'],
        image: 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80'
      },
      {
        name: 'Premium Spirits',
        description: 'Aged scotch, japanese whisky, or rare cognac',
        price: 'From $25',
        tags: ['Spirits'],
        image: 'https://images.unsplash.com/photo-1527281400683-1aae777175f8?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80'
      },
    ],
  };

  const currentItems = menuItems[activeCategory] || [];

  return (
    <section id="menu" ref={sectionRef} className="py-20 md:py-32 bg-primary-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12 animate-on-scroll">
          <span className="text-primary-600 font-medium tracking-wider uppercase text-sm">Our Menu</span>
          <h2 className="font-serif text-4xl md:text-5xl text-gray-900 mt-2 mb-4">
            Culinary Masterpieces
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Each dish is crafted with passion, using only the finest ingredients sourced from trusted suppliers
          </p>
          <div className="w-24 h-1 bg-gold-400 mx-auto mt-6" />
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-12 animate-on-scroll">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`flex items-center space-x-2 px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                activeCategory === category.id
                  ? 'bg-primary-600 text-white shadow-lg'
                  : 'bg-white text-gray-700 hover:bg-primary-100'
              }`}
            >
              <category.icon className="w-4 h-4" />
              <span>{category.name}</span>
            </button>
          ))}
        </div>

        {/* Legend */}
        <div className="flex flex-wrap justify-center gap-6 mb-10 text-sm text-gray-600 animate-on-scroll">
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 bg-green-500 rounded-full" /> Vegetarian
          </span>
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 bg-orange-500 rounded-full" /> Gluten-Free (GF)
          </span>
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 bg-red-500 rounded-full" /> Signature
          </span>
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 bg-blue-500 rounded-full" /> Chef&apos;s Choice
          </span>
        </div>

        {/* Menu Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 animate-on-scroll">
          {currentItems.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 group"
            >
              <div className="img-zoom h-48 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-serif text-xl text-gray-900 group-hover:text-primary-600 transition-colors">
                    {item.name}
                  </h3>
                  <span className="font-semibold text-primary-600">{item.price}</span>
                </div>
                <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                  {item.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {item.tags.map((tag, tagIndex) => (
                    <span
                      key={tagIndex}
                      className={`text-xs px-3 py-1 rounded-full ${
                        tag === 'Vegetarian'
                          ? 'bg-green-100 text-green-700'
                          : tag === 'GF'
                          ? 'bg-orange-100 text-orange-700'
                          : tag === 'Signature' || tag === "Chef's Choice"
                          ? 'bg-red-100 text-red-700'
                          : 'bg-blue-100 text-blue-700'
                      }`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Full Menu CTA */}
        <div className="text-center mt-12 animate-on-scroll">
          <p className="text-gray-600 mb-4">
            Our menu changes seasonally to feature the freshest ingredients
          </p>
          <button className="inline-flex items-center space-x-2 px-8 py-3 bg-primary-600 text-white rounded-full hover:bg-primary-700 transition-all duration-300 hover:scale-105">
            <span>View Full Menu PDF</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Menu;
