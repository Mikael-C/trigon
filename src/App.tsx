import { Assistant } from './components/Assistant';
import { Contact, Faq, Footer } from './components/Contact';
import { GoldChart } from './components/GoldChart';
import { Hero, Marquee } from './components/Hero';
import { Journey } from './components/Journey';
import { Nav } from './components/Nav';
import { Ecosystem, Forces, Global, Leadership, Opportunities, Socials, WhyGold } from './components/Sections';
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
        <WhyGold />
        <GoldChart />
        <Ecosystem />
        <Opportunities />
        <Journey />
        <Leadership />
        <Global />
        <Faq />
        <Contact />
        <Socials />
      </main>
      <Footer />
      <Assistant />
    </>
  );
}
