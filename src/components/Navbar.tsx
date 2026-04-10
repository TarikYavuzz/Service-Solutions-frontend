import Link from 'next/link';

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 w-full z-50 bg-white/90 backdrop-blur-md border-b border-gray-100">
      <div className="container mx-auto px-6 h-20 flex justify-between items-center">
        {/* ARCO Logo */}
        <Link href="/" className="text-2xl font-black tracking-tighter text-black hover:opacity-70 transition-opacity">
          ARCO<span className="text-amber-500">.</span>
        </Link>

        {/* Linkler */}
        <div className="flex gap-10 text-[11px] font-bold uppercase tracking-[0.2em] text-gray-500">
          <Link href="/services" className="hover:text-black transition-colors">Services</Link>
          <Link href="/projects" className="hover:text-black transition-colors">Projects</Link>
          <Link href="/contact" className="hover:text-black transition-colors">Contact</Link>
        </div>

        {/* CTA Buton */}
        <Link href="/contact" className="hidden md:block bg-black text-white px-6 py-2.5 text-[10px] font-bold uppercase tracking-widest hover:bg-amber-500 transition-all">
          Start a Project
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;