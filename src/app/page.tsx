import Hero from '@/components/Hero';
import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="page-fade">
      {/* 1. HERO BÖLÜMÜ (Zaten var olan bileşen) */}
      <Hero />

      {/* 2. BÖLÜM: BİZ KİMİZ? (Metin odaklı, dolu duran bir alan) */}
      <section className="py-32 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-20 items-center">
            <div className="space-y-6">
              <h2 className="text-5xl font-black tracking-tighter leading-tight">
                WE DON'T JUST BUILD, <br />
                <span className="text-amber-500">WE ARCHITECT LEGACIES.</span>
              </h2>
              <div className="w-20 h-1 bg-black"></div>
            </div>
            <div className="text-gray-600 text-lg leading-relaxed">
              <p className="mb-6">
                Arco, Belçika genelinde tarihi yapıların restorasyonu ve modern inşaat projelerinde 20 yıllık tecrübeyle hizmet vermektedir. 
                Estetiği mühendislik disipliniyle birleştiriyoruz.
              </p>
              <Link href="/contact" className="text-black font-bold border-b-2 border-amber-500 pb-1 hover:text-amber-600 transition-all">
                Learn our history →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 3. BÖLÜM: HİZMETLERİMİZE GÖZ ATIN (Kartlar yerine şık bir liste) */}
      <section className="py-32 bg-gray-50">
        <div className="container mx-auto px-6">
          <h2 className="text-sm font-bold tracking-[0.3em] text-gray-400 mb-16 uppercase">Core Expertise</h2>
          
          <div className="space-y-12">
            <div className="group flex flex-col md:flex-row justify-between items-start md:items-center border-b border-gray-200 pb-12">
              <h3 className="text-4xl font-bold group-hover:text-amber-500 transition-colors">Residential Renovation</h3>
              <p className="text-gray-400 max-w-sm">Eski evleri modern yaşam alanlarına dönüştüren kapsamlı tadilat çözümleri.</p>
              <Link href="/services" className="mt-4 md:mt-0 opacity-0 group-hover:opacity-100 transition-opacity font-bold">Details +</Link>
            </div>

            <div className="group flex flex-col md:flex-row justify-between items-start md:items-center border-b border-gray-200 pb-12">
              <h3 className="text-4xl font-bold group-hover:text-amber-500 transition-colors">Heritage Restoration</h3>
              <p className="text-gray-400 max-w-sm">Tarihi dokuyu bozmadan, aslına uygun koruma ve yenileme çalışmaları.</p>
              <Link href="/services" className="mt-4 md:mt-0 opacity-0 group-hover:opacity-100 transition-opacity font-bold">Details +</Link>
            </div>
          </div>
        </div>
      </section>

      {/* 4. BÖLÜM: NEDEN BİZ? (İkonik kutular) */}
      <section className="py-32 bg-black text-white">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-16">
            <div className="space-y-4">
              <span className="text-amber-500 text-4xl font-light">01.</span>
              <h4 className="text-xl font-bold">Quality First</h4>
              <p className="text-gray-500 text-sm">Her detayda en üst segment malzemeler ve titiz işçilik kullanıyoruz.</p>
            </div>
            <div className="space-y-4">
              <span className="text-amber-500 text-4xl font-light">02.</span>
              <h4 className="text-xl font-bold">On Time</h4>
              <p className="text-gray-500 text-sm">Projelerimizi söz verdiğimiz tarihte, bütçenize sadık kalarak teslim ediyoruz.</p>
            </div>
            <div className="space-y-4">
              <span className="text-amber-500 text-4xl font-light">03.</span>
              <h4 className="text-xl font-bold">Legal Support</h4>
              <p className="text-gray-500 text-sm">Belçika'daki inşaat izinleri ve yasal süreçler konusunda tam destek veriyoruz.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. BÖLÜM: BÜYÜK BİR FİNAL BUTONU */}
      <section className="py-40 bg-white text-center">
        <h2 className="text-7xl md:text-[100px] font-black tracking-tighter mb-12">HAVE A PROJECT?</h2>
        <Link href="/contact" className="inline-block bg-amber-500 text-black px-16 py-6 font-black text-xl hover:bg-black hover:text-white transition-all transform hover:scale-105">
          WORK WITH US
        </Link>
      </section>
    </div>
  );
}