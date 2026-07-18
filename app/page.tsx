import NavBar from '@/components/layout/NavBar';
import Footer from '@/components/layout/Footer';
import Hero from '@/components/section/Hero';
import ProjectGallery from '@/components/section/ProjectGallery';
import About from '@/components/section/About';
import SkillMarquee from '@/components/section/SkillMarquee';
import ContactForm from '@/components/section/ContactForm';

export default function Home() {
  return (
    <div className="portfolio-shell">
      <NavBar />
      <main>
        <Hero />
        <ProjectGallery />
        <About />
        <SkillMarquee />
        <ContactForm />
      </main>
      <Footer />
    </div>
  );
}
