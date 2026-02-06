import { useRef, useState, useEffect } from "react";
import { motion, useScroll, useTransform, useInView, useMotionValue } from "framer-motion";

const PortfolioItem = ({ item, index }: { item: any; index: number }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { margin: "-100px" });

  return (
    <div ref={ref} className="h-screen w-screen flex-shrink-0 flex items-center justify-center px-6">
      <div className="mx-auto max-w-7xl w-full grid md:grid-cols-2 gap-16 items-center">
        {/* Project Image/Visual */}
        <motion.div
          initial={{ x: -200, y: 200, opacity: 0 }}
          animate={isInView ? { x: 0, y: 0, opacity: 1 } : {}}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="aspect-video glass-card rounded-[2rem] overflow-hidden relative group"
        >
          <div className="absolute inset-0 bg-gradient-to-tr from-accent-pink/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center z-10">
             <div className="w-16 h-16 rounded-full bg-white text-primary flex items-center justify-center font-black uppercase text-[10px] tracking-widest scale-0 group-hover:scale-100 transition-transform duration-500">
                View
             </div>
          </div>
          <div className="w-full h-full bg-white/5 flex items-center justify-center text-9xl font-black text-white/[0.02] select-none italic">
             {index + 1}
          </div>
        </motion.div>

        {/* Project Info */}
        <motion.div
          initial={{ x: 200, opacity: 0 }}
          animate={isInView ? { x: 0, opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="space-y-8"
        >
          <div className="flex items-center gap-4">
            <span className="text-accent-pink font-mono text-xs font-black tracking-[0.5em] uppercase italic">
               {item.tech}
            </span>
            <div className="h-[1px] flex-grow bg-white/5"></div>
          </div>
          
          <h3 className="text-6xl md:text-8xl font-black uppercase tracking-tighter leading-none italic">
            {item.title}
          </h3>
          
          <p className="text-white/40 text-lg leading-relaxed max-w-lg">
            {item.desc}
          </p>

          <button className="px-12 py-5 border border-white/10 font-black uppercase tracking-widest text-[10px] rounded-full hover:bg-white/5 hover:border-accent-pink transition-all">
            See Project Details
          </button>
        </motion.div>
      </div>
    </div>
  );
};

const Portfolio = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({ 
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const [containerWidth, setContainerWidth] = useState(0);

  useEffect(() => {
    const updateWidth = () => {
      if (containerRef.current) {
        setContainerWidth(window.innerWidth);
      }
    };
    updateWidth();
    window.addEventListener('resize', updateWidth);
    return () => window.removeEventListener('resize', updateWidth);
  }, []);

  const projects = [
    { title: "Music AI", desc: "Advanced genre recommendation system built with React and Python deep learning models. Features real-time behavior analysis and personalized playlists.", tech: "REACT • PYTHON • ML" },
    { title: "CloudClip", desc: "Seamless cross-device clipboard synchronization with end-to-end encryption. Built for high-speed data transfer and maximum security.", tech: "NODE.JS • FIREBASE" },
    { title: "MedData", desc: "Data-driven analytics dashboard for large scale hospital operation optimization. Visualizing patient flows and resource allocation.", tech: "SQL • REACT • D3" },
    { title: "SocialX", desc: "Modern social media platform with real-time interactions, automated content moderation, and high-performance image processing.", tech: "NEXT.JS • REDIS" },
  ];

  // Calculate the scroll distance
  const scrollDistance = containerWidth * (projects.length - 1);
  const x = useTransform(scrollYProgress, [0.1, 0.9], [0, -scrollDistance]);

  return (
    <div id="portfolio" className="relative h-[600vh]" ref={containerRef}>
      <div className="sticky top-0 h-screen flex flex-col items-center justify-center overflow-hidden bg-[#0d061a]">
        {/* Background Title */}
        <motion.h2 
          style={{ opacity: useTransform(scrollYProgress, [0, 0.1], [1, 0]) }}
          className="absolute top-20 text-[10rem] md:text-[20rem] font-black uppercase text-white/[0.02] italic pointer-events-none select-none"
        >
          Projects
        </motion.h2>

        {/* Horizontal Scroll Container */}
        <motion.div 
          style={{ x }}
          className="flex h-full items-center"
        >
          {projects.map((p, i) => (
            <PortfolioItem key={i} item={p} index={i} />
          ))}
        </motion.div>

        {/* Progress Indicator (Circular) */}
        <div className="absolute bottom-10 right-10 flex items-center gap-6">
           <div className="relative w-20 h-20">
              <svg className="w-full h-full -rotate-90">
                 <circle cx="40" cy="40" r="36" className="fill-none stroke-white/5 stroke-2" />
                 <motion.circle 
                    cx="40" cy="40" r="36" 
                    className="fill-none stroke-accent-pink stroke-2"
                    style={{ pathLength: scrollYProgress }}
                 />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center text-[10px] font-black text-accent-pink font-mono">
                 {Math.round(scrollYProgress.get() * 100)}%
              </div>
           </div>
           <div className="flex flex-col text-right">
              <span className="text-[10px] font-black uppercase tracking-widest text-white/20">Progress</span>
              <span className="text-xs font-bold uppercase italic tracking-tighter">Scrolling Through Projects</span>
           </div>
        </div>
      </div>
    </div>
  );
};

export default Portfolio;
