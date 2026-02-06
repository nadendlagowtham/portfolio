import { useRef, useState, FormEvent } from "react";
import { motion, useInView } from "framer-motion";
import { Mail, Github, Linkedin, Send, CheckCircle, AlertCircle } from "lucide-react";

const ContactSvg = () => {
  return (
    <div className="w-full h-full flex items-center justify-center relative">
       {/* Stylish SVG Illustration */}
       <motion.svg 
         viewBox="0 0 200 200" 
         className="w-full h-full text-[#00D4FF]/10"
         animate={{ rotate: [0, 5, 0, -5, 0] }}
         transition={{ duration: 10, repeat: Infinity }}
       >
          <circle cx="100" cy="100" r="80" stroke="currentColor" strokeWidth="0.5" fill="none" />
          <path d="M 40,100 Q 100,20 160,100" stroke="currentColor" strokeWidth="0.5" fill="none" />
          <path d="M 40,100 Q 100,180 160,100" stroke="currentColor" strokeWidth="0.5" fill="none" />
          <circle cx="100" cy="100" r="40" stroke="currentColor" strokeWidth="1" fill="none" strokeDasharray="5 5" />
       </motion.svg>
       
       <div className="absolute inset-0 flex items-center justify-center">
          <motion.div 
            animate={{ y: [0, -20, 0], scale: [1, 1.05, 1] }}
            transition={{ duration: 6, repeat: Infinity }}
            className="w-48 h-64 bg-[#00D4FF]/5 border border-[#00D4FF]/20 rounded-[3rem] backdrop-blur-xl flex flex-col items-center justify-center gap-6"
          >
             <div className="w-16 h-16 rounded-2xl bg-[#00D4FF]/10 flex items-center justify-center text-[#00D4FF]">
                <Mail size={32} />
             </div>
             <div className="text-center space-y-1">
                <p className="text-[10px] font-black uppercase tracking-widest text-white/30">Connect</p>
                <p className="text-sm font-bold italic tracking-tighter">Ready to Start?</p>
             </div>
          </motion.div>
       </div>
    </div>
  );
};

const Contact = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { margin: "-100px" });
  
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  // Google Apps Script Web App URL for form submissions
  const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbwnJ28xpFqNRRu0cm99mdasulnzn4r8NzDykoHGptF6mMRkP5F0DqSDvQ0pZwBUMPDY_A/exec';

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    setErrorMessage('');

    try {
      const response = await fetch(GOOGLE_SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      setStatus('success');
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setStatus('idle'), 5000);
    } catch (error) {
      setStatus('error');
      setErrorMessage('Failed to send message. Please try again.');
      setTimeout(() => setStatus('idle'), 5000);
    }
  };

  return (
    <section id="contact" ref={ref} className="flex items-center justify-center px-6 bg-[#12071f]">
      <div className="mx-auto max-w-7xl w-full">
        <div className="grid md:grid-cols-2 gap-24 items-center">
          {/* Left Side: Form */}
          <motion.div
            initial={{ x: -100, opacity: 0 }}
            animate={isInView ? { x: 0, opacity: 1 } : {}}
            transition={{ duration: 1 }}
            className="space-y-12"
          >
            <h2 className="text-6xl md:text-8xl font-black uppercase italic leading-none text-white">
               Let's <br /> <span className="text-[#00D4FF]">Connect</span>
            </h2>
            
            <form onSubmit={handleSubmit} className="space-y-8">
               <div className="space-y-1 group">
                  <label className="text-[10px] font-black uppercase tracking-[0.4em] text-white/20 group-focus-within:text-[#00D4FF] transition-colors">Full Name</label>
                  <input 
                    type="text" 
                    placeholder="John Doe"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    required
                    className="w-full bg-transparent border-b border-white/10 py-4 outline-none focus:border-[#00D4FF] transition-all font-bold tracking-tight text-lg"
                  />
               </div>
               <div className="space-y-1 group">
                  <label className="text-[10px] font-black uppercase tracking-[0.4em] text-white/20 group-focus-within:text-[#00D4FF] transition-colors">Email Address</label>
                  <input 
                    type="email" 
                    placeholder="john@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    required
                    className="w-full bg-transparent border-b border-white/10 py-4 outline-none focus:border-[#00D4FF] transition-all font-bold tracking-tight text-lg"
                  />
               </div>
               <div className="space-y-1 group">
                  <label className="text-[10px] font-black uppercase tracking-[0.4em] text-white/20 group-focus-within:text-[#00D4FF] transition-colors">Message</label>
                  <textarea 
                    rows={2}
                    placeholder="Tell me about your project..."
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    required
                    className="w-full bg-transparent border-b border-white/10 py-4 outline-none focus:border-[#00D4FF] transition-all font-bold tracking-tight text-lg resize-none"
                  />
               </div>
               
               <button type="submit" disabled={status === 'loading'} className="flex items-center justify-between w-full p-2 group disabled:opacity-50">
                  <span className="text-xs font-black uppercase tracking-widest text-white group-hover:text-[#00D4FF] transition-colors">
                    {status === 'loading' ? 'Sending...' : status === 'success' ? 'Sent!' : 'Send Message'}
                  </span>
                  <div className="w-14 h-14 rounded-full bg-[#00D4FF] flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                     {status === 'success' ? <CheckCircle size={20} /> : status === 'error' ? <AlertCircle size={20} /> : <Send size={20} />}
                  </div>
               </button>
               
               {status === 'success' && (
                 <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center gap-2 text-[#00D4FF] text-sm">
                   <CheckCircle size={16} /> Message sent successfully!
                 </motion.div>
               )}
               {status === 'error' && (
                 <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center gap-2 text-red-400 text-sm">
                   <AlertCircle size={16} /> {errorMessage}
                 </motion.div>
               )}
            </form>

            <div className="flex gap-8 items-center pt-8 border-t border-white/5">
               <a href="https://github.com/nadendlagowtham" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-[10px] font-black uppercase tracking-widest text-white/40 hover:text-[#00D4FF] transition-colors">
                  <Github size={16} /> GitHub
               </a>
               <a href="https://www.linkedin.com/in/nadendla-gowtham" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-[10px] font-black uppercase tracking-widest text-white/40 hover:text-[#00D4FF] transition-colors">
                  <Linkedin size={16} /> LinkedIn
               </a>
            </div>
          </motion.div>

          {/* Right Side: Illustration */}
          <div className="hidden md:block h-[600px] w-full">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 1 }}
              className="h-full w-full"
            >
              <ContactSvg />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
