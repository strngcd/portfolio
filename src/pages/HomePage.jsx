import { getRouteMeta } from '../config/routes';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import About from '../sections/About';
import Contact from '../sections/Contact';
import Experience from '../sections/Experience';
import Hero from '../sections/Hero';
import Process from '../sections/Process';
import SelectedWork from '../sections/SelectedWork';
import Services from '../sections/Services';
import TechStack from '../sections/TechStack';
import Testimonials from '../sections/Testimonials';

export default function HomePage() {
  useDocumentMeta(getRouteMeta('/'));

  return (
    <>
      <Hero />
      <Services />
      <SelectedWork />
      <Process />
      <Testimonials />
      <Experience />
      <About />
      <TechStack />
      <Contact />
    </>
  );
}
