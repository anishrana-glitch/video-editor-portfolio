import { MotionConfig } from 'framer-motion';
import { About } from './components/About';
import { Capabilities } from './components/Capabilities';
import { Contact } from './components/Contact';
import { CreativeProcess } from './components/CreativeProcess';
import { Experience } from './components/Experience';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { SelectedWork } from './components/SelectedWork';

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#09090C] text-[#F4F1EA]">
        <a
          href="#work"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:border focus:border-[#E5A952] focus:bg-[#09090C] focus:px-4 focus:py-2 focus:text-xs focus:tracking-[0.16em] focus:text-[#F4F1EA] focus:uppercase"
        >
          Skip to selected work
        </a>

        <Navbar />

        <main>
          <Hero />
          <SelectedWork />
          <About />
          <Capabilities />
          <CreativeProcess />
          <Experience />
          <Contact />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}

export default App;
