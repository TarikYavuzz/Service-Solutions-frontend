// src/app/projects/page.tsx
import Projects from '@/components/Projects'; // <-- EKSİK OLAN SATIR BU

export default function ProjectsPage() {
  return (
    <main className="container mx-auto px-6 py-24 page-fade"> 
      {/* Başlık Bölümü */}
      <div className="mb-16">
        <span className="text-amber-500 font-bold tracking-widest text-xs uppercase">Portfolio</span>
        <h1 className="text-6xl font-black tracking-tighter mt-2 text-black">Our Projects</h1>
      </div>

      {/* Proje Listesi Bileşeni */}
      <Projects />
    </main>
  );
}