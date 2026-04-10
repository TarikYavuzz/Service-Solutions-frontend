import Services from '@/components/Services';

export default function ServicesPage() {
  return (
    <main className="pt-32 pb-20 px-6 container mx-auto">
      <div className="mb-20">
        <h2 className="text-5xl font-bold tracking-tighter mb-4 text-black">What We Do</h2>
        <p className="text-gray-500 max-w-xl">Our expertise spans across various domains of construction and design.</p>
      </div>
      <Services />
    </main>
  );
}