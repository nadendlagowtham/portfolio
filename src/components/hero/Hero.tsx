import { motion } from "framer-motion";
import Shape from "../canvas/Shape";
import Speech from "./Speech";
import { Github, Linkedin, Mail } from "lucide-react";

const Hero = () => {
  return (
    <section id="home" className="relative h-screen flex items-center justify-center px-6 overflow-hidden">
      <div className="mx-auto max-w-7xl w-full grid md:grid-cols-2 items-center gap-12 h-full pt-20">
        {/* Left Side */}
        <motion.div
          initial={{ x: -100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 1 }}
          className="flex flex-col gap-8 z-10"
        >
          <h1 className="text-7xl md:text-9xl font-black uppercase tracking-tighter leading-[0.85]">
            Think. <br />
            Design. <br />
            <span className="text-accent-pink">Develop.</span>
          </h1>
          
          <div className="flex items-center gap-4">
            <div className="w-12 h-[2px] bg-[#00D4FF]"></div>
            <p className="text-white/40 font-bold uppercase tracking-widest text-sm italic">
              What I do
            </p>
          </div>
          
          <p className="text-white/50 max-w-md leading-relaxed">
            I'm Nadendla Venkata Gowtham Kumar, an Integrated M.Tech student crafting premium digital experiences with a focus on performance and minimalist design.
          </p>

          <div className="flex gap-4">
             <a href="#portfolio" className="px-10 py-4 bg-accent-pink text-primary font-black uppercase tracking-widest text-xs rounded-lg hover:brightness-110 transition-all">
              See Projects
            </a>
          </div>
        </motion.div>

        {/* Right Side */}
        <div className="relative h-full flex items-center justify-center">
          <div className="absolute inset-0 z-0 opacity-50">
            <Shape />
          </div>
          
          <div className="relative z-10 w-full h-[80%] flex items-center justify-center">
             <Speech />
             {/* Character Image */}
             <div className="w-full h-full flex items-center justify-center">
                <div className="w-64 h-64 md:w-96 md:h-96 bg-gradient-to-br from-[#00D4FF]/20 to-transparent rounded-full blur-3xl absolute animate-pulse"></div>
                <motion.div
                  animate={{ y: [0, -20, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  className="relative"
                >
                   <div className="relative group">
                      <div className="absolute inset-0 bg-gradient-to-br from-[#00D4FF] to-purple-500 rounded-3xl blur-2xl opacity-30 group-hover:opacity-50 transition-opacity"></div>
                      <img 
                        src="/profile.jpg" 
                        alt="Nadendla Venkata Gowtham Kumar"
                        className="relative w-48 h-48 md:w-80 md:h-80 rounded-3xl object-cover border-2 border-white/10 shadow-2xl"
                      />
                   </div>
                </motion.div>
             </div>

             {/* Rotating Contact Button */}
             <motion.a 
                href="#contact"
                animate={{ rotate: 360 }}
                transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                className="absolute bottom-10 right-0 w-32 h-32 md:w-40 md:h-40 flex items-center justify-center"
             >
                <svg viewBox="0 0 100 100" className="w-full h-full fill-white/20">
                  <path id="circlePath" d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0" />
                  <text className="text-[8px] font-black uppercase tracking-[0.2em]">
                    <textPath href="#circlePath">
                      Hire Now • Contact Me • Hire Now • Contact Me •
                    </textPath>
                  </text>
                </svg>
                <div className="absolute w-2 h-2 bg-[#00D4FF] rounded-full"></div>
             </motion.a>

             {/* Social Links on Right Side */}
             <div className="absolute right-0 top-1/2 -translate-y-1/2 flex flex-col gap-6 text-white/20">
                <a href="https://github.com/nadendlagowtham" target="_blank" rel="noopener noreferrer" className="hover:text-[#00D4FF] transition-colors" title="GitHub"><Github size={20} /></a>
                <a href="https://www.linkedin.com/in/nadendla-gowtham" target="_blank" rel="noopener noreferrer" className="hover:text-[#00D4FF] transition-colors" title="LinkedIn"><Linkedin size={20} /></a>
                <a href="mailto:ggowthamnadendla@gmail.com" className="hover:text-[#00D4FF] transition-colors" title="Email"><Mail size={20} /></a>
             </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-10 flex flex-col items-center gap-4 text-white/20"
      >
        <span className="text-[10px] uppercase tracking-[0.4em] font-bold origin-left -rotate-90 translate-y-8">Scroll</span>
        <div className="w-[1px] h-20 bg-gradient-to-b from-[#00D4FF] to-transparent"></div>
      </motion.div>
    </section>
  );
};

export default Hero;
