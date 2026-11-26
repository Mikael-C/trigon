import { Assistant } from './components/Assistant';
import { Contact, Faq, Footer } from './components/Contact';
import { Hero, Marquee } from './components/Hero';
import { Journey } from './components/Journey';
import { Nav } from './components/Nav';
import { Ecosystem, Forces, Global, Leadership, Opportunities } from './components/Sections';
import { useRevealAll } from './hooks/useReveal';

export default function App() {
  useRevealAll();
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <Forces />
        <Ecosystem />
        <Opportunities />
        <Journey />
        <Leadership />
        <Global />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <Assistant />
    </>
  );
}
