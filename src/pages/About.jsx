import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Shield, HardHat, Zap, Users } from 'lucide-react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import { useNavigate } from 'react-router-dom';
import { createPageUrl } from '@/utils';

const philosophy = [
  { Icon: Shield, title: 'Safety Comes Before Placement', desc: 'Every worker is screened, vetted, and prepared before being sent to a project.' },
  { Icon: HardHat, title: 'Built for the Jobsite', desc: 'We speak the language of construction — skilled trades, contractors, crews, and field leadership.' },
  { Icon: Zap, title: 'Speed Without Guesswork', desc: 'Fast staffing only works when the workers are qualified for the actual project need.' },
  { Icon: Users, title: 'Opportunities for Workers', desc: 'Skilled tradespeople deserve better access to real projects and career-building opportunities.' },
];

export default function About() {
  const navigate = useNavigate();
  useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <div className="bg-[#0A0F1A] min-h-screen overflow-x-hidden">
      <Navbar />

      {/* Hero + Story */}
      <section className="pt-36 pb-24 px-6 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <img
            src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=1600&q=80&fit=crop"
            alt="Construction project management on site"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-[#0A0F1A]/90" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0A0F1A] via-[#0A0F1A]/80 to-[#0A0F1A]/60" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0A0F1A]/50 via-transparent to-[#0A0F1A]" />
        </div>

        <div className="max-w-7xl mx-auto relative grid lg:grid-cols-2 gap-16 items-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <span className="text-[#FF6B00] text-[10px] font-black uppercase tracking-[0.35em] mb-4 block">Our Story</span>
            <h1 className="text-6xl lg:text-7xl font-black uppercase tracking-tighter text-white leading-[0.88] mb-8">
              About<br /><span className="text-[#FF6B00]">Labor Leaders Group</span>
            </h1>
            <div className="space-y-4 text-[#94A3B8] text-base leading-relaxed">
              <p>Labor Leaders Group was built to solve a real problem across construction and skilled trades: companies need reliable workers fast, and skilled workers need better access to real opportunities.</p>
              <p>We connect contractors with qualified tradespeople and construction professionals nationwide — and give workers a better path to real project work.</p>
            </div>
          </motion.div>

          {/* Quote block */}
          <motion.div
            initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7, delay: 0.2 }}
            className="relative overflow-hidden border border-[#FF6B00]/15"
          >
            <div className="relative h-44">
              <img
                src="https://images.unsplash.com/photo-1565008576549-57569a49371d?w=800&q=80&fit=crop"
                alt="Workers on industrial construction site"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-[#0A0F1A]/40 to-[#161E2D]" />
              <div className="absolute inset-0 bg-gradient-to-r from-[#FF6B00]/20 to-transparent" />
            </div>
            <div className="p-10 bg-[#161E2D]">
              <p className="text-white text-lg leading-relaxed mb-6">
                "Construction hiring moves fast. The workers need to be qualified, the communication needs to be clear, and the jobsite cannot wait. Labor Leaders Group exists to make that happen."
              </p>
              <div>
                <div className="text-white font-black uppercase tracking-wider text-sm">Labor Leaders Group</div>
                <div className="text-[#FF6B00] font-mono text-xs mt-1">Building Stronger Futures</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="py-24 px-6 bg-[#161E2D]/25">
        <div className="max-w-7xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-16">
            <span className="text-[#FF6B00] text-[10px] font-black uppercase tracking-[0.35em] mb-4 block">How We Operate</span>
            <h2 className="text-5xl lg:text-6xl font-black uppercase tracking-tighter text-white leading-none">Our Philosophy</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-white/5">
            {philosophy.map(({ Icon, title, desc }, i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group p-10 bg-[#0A0F1A] hover:bg-[#161E2D] transition-all duration-500 relative overflow-hidden"
              >
                <div className="w-12 h-12 bg-[#FF6B00]/10 border border-[#FF6B00]/20 flex items-center justify-center mb-6 group-hover:bg-[#FF6B00]/20 transition-all">
                  <Icon size={19} className="text-[#FF6B00]" />
                </div>
                <h3 className="text-base font-black uppercase tracking-wider text-white mb-3">{title}</h3>
                <p className="text-[#94A3B8] text-sm leading-relaxed">{desc}</p>
                <div className="absolute bottom-0 left-0 w-0 h-[2px] bg-[#FF6B00] group-hover:w-full transition-all duration-500" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-28 px-6 relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #1A1008 0%, #2D1A08 40%, #1A0E05 100%)' }}>
        {/* Real construction photo background at low opacity */}
        <div className="absolute inset-0 pointer-events-none">
          <img
            src="https://images.unsplash.com/photo-1587293852726-70cdb56c2866?w=1600&q=60&fit=crop"
            alt=""
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#1A1008]/80 via-transparent to-[#1A1008]/80" />
        </div>
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-[#D4621A]/15 blur-[120px] pointer-events-none" />

        <div className="max-w-7xl mx-auto relative text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="text-4xl lg:text-5xl font-black uppercase tracking-tight text-white mb-6">Start Here</h2>
            <p className="text-white/70 text-lg mb-10 max-w-xl mx-auto">Whether you need workers for a project or you are looking for construction work, we can help.</p>
            <motion.button
              whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
              onClick={() => navigate(createPageUrl('Contact'))}
              className="group inline-flex items-center gap-3 px-10 py-5 bg-[#D4621A] hover:bg-[#B8541A] text-white font-bold text-sm transition-all"
            >
              Get In Touch <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </motion.button>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}