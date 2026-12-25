import { Capabilities } from './components/Capabilities';
import { CustomCursor } from './components/CustomCursor';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Manifesto } from './components/Manifesto';
import { Process } from './components/Process';
import { Ticker } from './components/Ticker';
import { Work } from './components/Work';
import { useReveal } from './hooks/useReveal';
import { useSmoothScroll } from './hooks/useSmoothScroll';

export default function App() {
  useReveal();
  useSmoothScroll();

  return (
    <>
      <a className="skip-link mono" href="#work">
        Skip to selected work
      </a>
      <Header />
      <main id="main">
        <Hero />
        <Manifesto />
        <Ticker />
        <Work />
        <Capabilities />
        <Process />
      </main>
      <Footer />
      <CustomCursor />
    </>
  );
}
