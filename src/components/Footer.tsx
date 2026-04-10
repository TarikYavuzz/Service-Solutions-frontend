export default function Footer() {
  return (
    <footer className="bg-black text-white py-16 border-t border-gray-800">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-10">
          <div>
            <div className="text-3xl font-black tracking-tighter mb-4">
              ARCO<span className="text-amber-500">.</span>
            </div>
            <p className="text-gray-500 max-w-sm text-sm leading-relaxed">
              Professional restoration and renovation services across Belgium. 
              Building the future while honoring the architectural heritage of the past.
            </p>
          </div>
          
          <div className="grid grid-cols-2 gap-16">
            <div className="space-y-4">
              <h4 className="text-xs font-bold uppercase tracking-widest text-amber-500">Navigation</h4>
              <ul className="text-sm space-y-2 text-gray-400 font-medium">
                <li><a href="/services" className="hover:text-white transition-colors">Services</a></li>
                <li><a href="/projects" className="hover:text-white transition-colors">Projects</a></li>
                <li><a href="/contact" className="hover:text-white transition-colors">Contact</a></li>
              </ul>
            </div>
            <div className="space-y-4">
              <h4 className="text-xs font-bold uppercase tracking-widest text-amber-500">Social</h4>
              <ul className="text-sm space-y-2 text-gray-400 font-medium">
                <li><a href="#" className="hover:text-white transition-colors">Instagram</a></li>
                <li><a href="#" className="hover:text-white transition-colors">LinkedIn</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Facebook</a></li>
              </ul>
            </div>
          </div>
        </div>
        
        <div className="mt-16 pt-8 border-t border-gray-900 flex justify-between items-center text-[10px] uppercase tracking-[0.2em] text-gray-600 font-bold">
          <p>© 2026 ARCO BELGIUM</p>
          <p>Privacy Policy</p>
        </div>
      </div>
    </footer>
  );
}