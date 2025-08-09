import AboutSection from '@/components/about-section';
import ContactSection from '@/components/contact-section';
import Hero from '@/components/hero';
import HomeMenu from '@/components/home-menu';

export default function Home() {
  return (
    <div className='flex flex-col gap-12'>
      <Hero />
      <HomeMenu />
      <AboutSection />
      <ContactSection />
    </div>
  );
}
