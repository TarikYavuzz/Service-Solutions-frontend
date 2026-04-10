const Hero = () => {
  return (
    <section className="min-h-[90vh] flex flex-col justify-center px-6 container mx-auto page-fade">
      <div className="max-w-5xl">
        <div className="flex items-center gap-2 mb-6">
          <span className="w-12 h-[1px] bg-amber-500"></span>
          <span className="text-amber-600 font-bold uppercase tracking-widest text-xs">Premium Restoration</span>
        </div>
        
        <h1 className="text-7xl md:text-[100px] font-black leading-[0.85] tracking-tighter mb-10">
          WE REVIVE <br /> <span className="text-gray-300">HERITAGE.</span>
        </h1>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          <p className="text-lg text-gray-600 leading-relaxed border-l-2 border-gray-100 pl-6">
            Arco stands at the intersection of historical preservation and future-proof engineering. 
            Based in Belgium, we transform centuries-old structures into modern masterpieces.
          </p>
          
          <div className="flex gap-10">
            <div>
              <p className="text-4xl font-bold">150+</p>
              <p className="text-xs uppercase tracking-widest text-gray-400 font-bold">Projects</p>
            </div>
            <div>
              <p className="text-4xl font-bold">25</p>
              <p className="text-xs uppercase tracking-widest text-gray-400 font-bold">Awards</p>
            </div>
            <div>
              <p className="text-4xl font-bold">12</p>
              <p className="text-xs uppercase tracking-widest text-gray-400 font-bold">Architects</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;