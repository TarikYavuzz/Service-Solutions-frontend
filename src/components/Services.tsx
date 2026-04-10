const Services = () => {
  const services = [
    { title: 'Full Renovation', icon: '🏗️', tags: ['Residential', 'Commercial'] },
    { title: 'Historical Restoration', icon: '🏛️', tags: ['Churches', 'Monuments'] },
    { title: 'Interior Architecture', icon: '📐', tags: ['Bespoke', 'Modern'] },
  ];

  return (
    <div className="grid md:grid-cols-3 gap-6 py-12">
      {services.map((s, index) => (
        <div key={index} className="group bg-white p-10 border border-gray-100 shadow-sm hover:shadow-2xl hover:border-amber-500 transition-all duration-500 cursor-pointer relative overflow-hidden">
          {/* Arka plan süsü */}
          <div className="absolute -right-4 -bottom-4 text-8xl opacity-[0.03] group-hover:opacity-[0.08] transition-opacity">
            {s.icon}
          </div>
          
          <div className="text-4xl mb-6">{s.icon}</div>
          <h3 className="text-2xl font-bold mb-4">{s.title}</h3>
          
          <div className="flex gap-2 mb-6">
            {s.tags.map(tag => (
              <span key={tag} className="text-[10px] uppercase font-bold tracking-wider px-2 py-1 bg-gray-50 text-gray-400">
                {tag}
              </span>
            ))}
          </div>

          <p className="text-gray-500 font-light text-sm leading-relaxed mb-8">
            Superior craftsmanship meets modern durability in every square meter we touch.
          </p>
          
          <div className="w-8 h-[2px] bg-black group-hover:w-full transition-all duration-500"></div>
        </div>
      ))}
    </div>
  );
};

export default Services;