// src/app/contact/page.tsx
import Contact from '@/components/Contact';

export default function ContactPage() {
  return (
    <main className="container mx-auto px-4 py-16">
      <h1 className="text-4xl font-bold mb-10 text-center">Contact Us</h1>
      <Contact />
    </main>
  );
}