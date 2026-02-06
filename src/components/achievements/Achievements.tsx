import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Award, Trophy, Target, Star } from "lucide-react";

const Achievements = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { margin: "-50px", once: false });

  const achievements = [
    {
      icon: Trophy,
      title: "Academic Excellence",
      desc: "M.Tech in Computer Science & Engineering",
      year: "2022-2027",
      highlight: "8.25 CGPA"
    },
    {
      icon: Award,
      title: "Project Innovation",
      desc: "Built 3+ Full-Stack Applications",
      year: "2023-2024",
      highlight: "AI/ML Integration"
    },
    {
      icon: Target,
      title: "Technical Proficiency",
      desc: "Expert in MERN Stack & Cloud Technologies",
      year: "2022-Present",
      highlight: "10+ Technologies"
    },
    {
      icon: Star,
      title: "Problem Solving",
      desc: "Active Competitive Programmer",
      year: "2021-Present",
      highlight: "200+ Problems"
    }
  ];

  return (
    <section 
      id="achievements" 
      className="relative min-h-screen flex items-center justify-center px-6 py-32 bg-[#0d061a]/50"
      ref={ref}
    >
      <div className="max-w-7xl w-full">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-6xl md:text-8xl font-black uppercase italic leading-none mb-6">
            My <span className="text-[#00D4FF]">Achievements</span>
          </h2>
          <p className="text-white/40 text-sm uppercase tracking-widest">
            Milestones & Accomplishments
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {achievements.map((achievement, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="glass-card p-8 rounded-2xl hover:bg-white/5 transition-all group"
            >
              <div className="flex items-start gap-6">
                <div className="p-4 bg-[#00D4FF]/10 rounded-xl group-hover:bg-[#00D4FF]/20 transition-colors">
                  <achievement.icon className="text-[#00D4FF]" size={32} />
                </div>
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="text-2xl font-black uppercase tracking-tight">
                      {achievement.title}
                    </h3>
                    <span className="text-xs text-white/40 uppercase tracking-wider">
                      {achievement.year}
                    </span>
                  </div>
                  <p className="text-white/60 text-sm mb-3">
                    {achievement.desc}
                  </p>
                  <div className="inline-block px-4 py-1 bg-[#00D4FF]/10 rounded-full">
                    <span className="text-xs font-black text-[#00D4FF] uppercase tracking-wider">
                      {achievement.highlight}
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Achievements;
