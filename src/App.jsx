import { MotionConfig } from 'framer-motion';
import { useLanguage } from './context/LanguageContext.jsx';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import Marquee from './components/Marquee.jsx';
import Problem from './components/Problem.jsx';
import Benefits from './components/Benefits.jsx';
import Portfolio from './components/Portfolio.jsx';
import Process from './components/Process.jsx';
import Pricing from './components/Pricing.jsx';
import FAQ from './components/FAQ.jsx';
import FinalCTA from './components/FinalCTA.jsx';
import Footer from './components/Footer.jsx';
import CustomCursor from './components/motion/CustomCursor.jsx';
import ScrollProgress from './components/motion/ScrollProgress.jsx';
import SmoothScroll from './components/motion/SmoothScroll.jsx';

export default function App() {
  const { t } = useLanguage();

  return (
    <MotionConfig reducedMotion="user">
      <SmoothScroll />
      <ScrollProgress />
      <CustomCursor />
      <a
        href="#conteudo"
        className="sr-only rounded-full bg-paper px-5 py-3 text-[14px] font-semibold text-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-[60]"
      >
        {t.a11y.skip}
      </a>
      <Navbar />
      <main id="conteudo" data-lang-fade>
        <Hero />
        <Marquee />
        <Problem />
        <Benefits />
        <Portfolio />
        <Process />
        <Pricing />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </MotionConfig>
  );
}
