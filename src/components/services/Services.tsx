import { useState, useRef, Suspense } from "react";
import { motion, useInView } from "framer-motion";
import { Code, Smartphone, Database } from "lucide-react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Stage, MeshDistortMaterial, Sphere, Box, Torus } from "@react-three/drei";
import Laptop from "../canvas/Laptop";

const ModelContainer = ({ type }: { type: string }) => {
  return (
    <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
      <Suspense fallback={null}>
        <Stage environment="city" intensity={0.6}>
          {type === "music" && (
            <Sphere args={[1, 64, 64]} scale={1.5}>
              <MeshDistortMaterial color="#00D4FF" distort={0.5} speed={3} />
            </Sphere>
          )}
          {type === "cloud" && (
            <Torus args={[1, 0.4, 16, 100]} scale={1.2}>
              <MeshDistortMaterial color="#00D4FF" distort={0.3} speed={2} />
            </Torus>
          )}
          {type === "hospital" && (
            <Box args={[1, 1, 1]} scale={1.5}>
              <MeshDistortMaterial color="#00D4FF" distort={0.4} speed={2} />
            </Box>
          )}
        </Stage>
        <OrbitControls enableZoom={false} autoRotate />
      </Suspense>
    </Canvas>
  );
};

const Services = () => {
  const [activeService, setActiveService] = useState("music");
  const ref = useRef(null);
  const isInView = useInView(ref, { margin: "-100px" });

  const services = [
    { id: "music", title: "Music Genre Recommendation", count: 1, icon: Code, desc: "AI-powered genre recommendation system", emoji: "🎵" },
    { id: "cloud", title: "Cloud Clipboard", count: 1, icon: Smartphone, desc: "Secure cloud sharing application", emoji: "☁️" },
    { id: "hospital", title: "Hospital Data Analysis", count: 1, icon: Database, desc: "SQL-based hospital analytics", emoji: "🏥" },
  ];

  return (
    <section id="services" ref={ref} className="flex items-center justify-center px-6 bg-[#0b0415]">
      <div className="mx-auto max-w-7xl w-full">
        <div className="grid md:grid-cols-2 gap-24 items-center">
          {/* Left Side: Service List */}
          <motion.div
            initial={{ x: -100, opacity: 0 }}
            animate={isInView ? { x: 0, opacity: 1 } : {}}
            transition={{ duration: 1 }}
            className="space-y-12"
          >
            <h2 className="text-6xl md:text-8xl font-black uppercase italic leading-none">
              My <br /> <span className="text-accent-pink">Projects</span>
            </h2>
            
            <div className="space-y-4">
              {services.map((service) => (
                <div
                  key={service.id}
                  onClick={() => setActiveService(service.id)}
                  className={`group relative p-8 rounded-3xl cursor-pointer transition-all border ${
                    activeService === service.id 
                      ? "bg-white/5 border-accent-pink/30 shadow-2xl shadow-accent-pink/10" 
                      : "bg-transparent border-white/5 hover:border-white/10"
                  }`}
                >
                  <div className="flex items-center justify-between relative z-10">
                    <div className="flex items-center gap-6">
                       <div className="text-4xl">{service.emoji}</div>
                       <div>
                          <h3 className="text-2xl font-black uppercase tracking-tight">{service.title}</h3>
                          <p className="text-xs text-white/40 mt-1">{service.desc}</p>
                       </div>
                    </div>
                    <div className="text-right">
                       <span className="text-xl font-black text-accent-pink opacity-40">
                          #{service.count}
                       </span>
                    </div>
                  </div>
                  {activeService === service.id && (
                    <motion.div 
                      layoutId="active-bg"
                      className="absolute inset-0 bg-accent-pink/5 rounded-3xl z-0"
                    />
                  )}
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Side: 3D Laptop */}
          <div className="hidden md:block h-[500px] w-full relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 1 }}
              className="h-full w-full"
            >
              <Laptop />
            </motion.div>
            <div className="absolute inset-0 pointer-events-none border-[1px] border-white/5 rounded-[4rem]"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
