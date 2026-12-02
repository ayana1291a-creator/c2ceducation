import Cursor from '@/components/Cursor';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Stats from '@/components/Stats';
import Marquee from '@/components/Marquee';
import Courses from '@/components/Courses';
import WhyUs from '@/components/WhyUs';
import Journey from '@/components/Journey';
import Faqs from '@/components/Faqs';
import Visit from '@/components/Visit';
import ContactCta from '@/components/ContactCta';
import Footer from '@/components/Footer';
import { useReveal } from '@/hooks/useReveal';

export default function App() {
  useReveal();

  return (
    <div className="grain relative">
      <Cursor />
      <Header />
      <main>
        <Hero />
        <Stats />
        <Marquee />
        <Courses />
        <WhyUs />
        <Journey />
        <Faqs />
        <Visit />
        <ContactCta />
      </main>
      <Footer />
    </div>
  );
}
