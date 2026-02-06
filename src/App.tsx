import Hero from "./components/hero/Hero";
import Services from "./components/services/Services";
import Portfolio from "./components/portfolio/Portfolio";
import Achievements from "./components/achievements/Achievements";
import Contact from "./components/contact/Contact";
import StarsCanvas from "./components/canvas/Stars";
import { motion } from "framer-motion";

const Navbar = () => (
  <nav className="fixed top-0 z-50 w-full px-6 py-8">
    <div className="mx-auto max-w-7xl flex items-center justify-between">
      <motion.div 
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex items-center gap-3"
      >
        <img 
          src="/profile.jpg" 
          alt="NVGK"
          className="w-12 h-12 rounded-full object-cover border-2 border-[#00D4FF]/30"
        />
        <span className="text-3xl font-black tracking-tighter">
          NVGK<span className="text-[#00D4FF]">.</span>
        </span>
      </motion.div>
      <ul className="hidden md:flex gap-12 text-[10px] font-black uppercase tracking-[0.3em] text-white/40">
        {['Home', 'Projects', 'Portfolio', 'Achievements', 'Contact'].map((item) => (
          <li key={item} className="hover:text-white transition-colors cursor-pointer">
            <a href={item === 'Home' ? '#home' : item === 'Projects' ? '#services' : `#${item.toLowerCase()}`}>{item}</a>
          </li>
        ))}
      </ul>
      <div className="flex gap-4">
        <button className="px-6 py-2 bg-[#00D4FF] text-primary font-black uppercase tracking-widest text-[10px] rounded-full hover:scale-105 transition-transform">
          Hire
        </button>
      </div>
    </div>
  </nav>
);

const App = () => {
  return (
    <div className="relative text-white selection:bg-accent-pink/30">
      <StarsCanvas />
      <Navbar />
      <Hero />
      <Services />
      <Portfolio />
      <Achievements />
      <Contact />
      <footer className="h-24 bg-[#12071f] flex items-center justify-center border-t border-white/5">
         <p className="text-[10px] font-black uppercase tracking-[0.5em] text-white/10">© 2026 GOWTHAM KUMAR • NVGK</p>
      </footer>
    </div>
  );
};

export default App;
