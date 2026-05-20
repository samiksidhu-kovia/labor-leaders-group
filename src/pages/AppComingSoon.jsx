import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Smartphone, HardHat, Building2, Clock, Zap } from 'lucide-react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';

export default function AppComingSoon() {
  useEffect(() => { window.scrollTo(0, 0); }, []);
  return (
    <div className="bg-[#0A0F1A] min-h-screen overflow-x-hidden">
      <Navbar />

      {/* Hero */}
      <section className="pt-36 pb-24 px-6 relative overflow-hidden">
        {/* Real jobsite photo background */}
        <div className="absolute inset-0 pointer-events-none">
          <img
            src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1600&q=80&fit=crop"
            alt="Construction site"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-[#0A0F1A]/88" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0A0F1A]/60 via-transparent to-[#0A0F1A]" />
        </div>
        <div className="absolute inset-0 pointer-events-none" style={{
          backgroundImage: `linear-gradient(#FF6B00 1px, transparent 1px), linear-gradient(90deg, #FF6B00 1px, transparent 1px)`,
          backgroundSize: '64px 64px', opacity: 0.015,
        }} />

        <div className="max-w-7xl mx-auto relative text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            {/* Coming Soon badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2.5 px-4 py-2 bg-[#FF6B00]/10 border border-[#FF6B00]/30 mb-10"
            >
              <div className="w-2 h-2 rounded-full bg-[#FF6B00] animate-pulse" />
              <span className="text-[#FF6B00] text-[10px] font-black uppercase tracking-[0.4em]">Coming Soon</span>
            </motion.div>

            <h1 className="text-5xl lg:text-7xl xl:text-8xl font-black uppercase tracking-tighter text-white leading-[0.88] mb-8 max-w-5xl mx-auto">
              The On-Demand<br />Construction<br />Workforce App<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF6B00] to-[#FFB347]">Is Coming.</span>
            </h1>

            <p className="text-[#94A3B8] text-xl leading-relaxed max-w-2xl mx-auto mb-16">
              A real-time workforce platform designed to connect contractors with available skilled trade professionals faster than traditional staffing.
            </p>

            {/* Feature teaser icons */}
            <div className="flex flex-wrap items-center justify-center gap-8 mb-16">
              {[
                { Icon: Clock, label: 'Real-Time Requests' },
                { Icon: HardHat, label: 'Verified Trade Workers' },
                { Icon: Zap, label: 'Urgent Crew Response' },
                { Icon: Building2, label: 'Project-Based Matching' },
              ].map(({ Icon, label }, i) => (
                <motion.div
                  key={label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 + i * 0.1 }}
                  className="flex items-center gap-2 text-[#94A3B8]"
                >
                  <Icon size={15} className="text-[#FF6B00]" />
                  <span className="text-xs font-bold uppercase tracking-[0.2em]">{label}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* App UI Mockup */}
      <section className="py-20 px-6 bg-[#161E2D]/35">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto text-center mb-16"
          >
            <h2 className="text-4xl font-black uppercase tracking-tighter text-white mb-6">What's Being Built</h2>
            <p className="text-[#94A3B8] text-lg leading-relaxed">
              The future platform will help contractors request skilled labor in real time and help tradespeople find project opportunities faster. Built for urgent labor needs, shutdowns, outages, and nationwide construction demand.
            </p>
          </motion.div>

          {/* Dashboard Mockup */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto mb-20"
          >
            <div className="relative bg-[#0D1421] border border-[#FF6B00]/20 overflow-hidden">
              {/* Window chrome */}
              <div className="flex items-center gap-2 px-4 py-3 bg-[#161E2D] border-b border-white/5">
                <div className="w-2.5 h-2.5 rounded-full bg-[#FF6B00]/40" />
                <div className="w-2.5 h-2.5 rounded-full bg-white/20" />
                <div className="w-2.5 h-2.5 rounded-full bg-white/20" />
                <div className="flex-1 mx-4 bg-[#0A0F1A] rounded px-3 py-1 text-[10px] text-[#94A3B8]/50 font-mono">app.laborleadersgroup.com</div>
                <span className="text-[#FF6B00] text-[9px] font-black uppercase tracking-widest px-2 py-0.5 border border-[#FF6B00]/30 bg-[#FF6B00]/10">Preview</span>
              </div>

              <div className="grid grid-cols-12 min-h-[340px]">
                {/* Left sidebar */}
                <div className="col-span-3 bg-[#0A0F1A] border-r border-white/5 p-4">
                  <div className="text-[9px] font-black uppercase tracking-[0.25em] text-[#FF6B00] mb-4">Labor Leaders</div>
                  {['Dashboard', 'Request Crew', 'Worker Pool', 'Active Projects', 'Messages'].map((item, i) => (
                    <div key={item} className={`flex items-center gap-2 px-2 py-2 mb-1 text-[10px] font-bold uppercase tracking-wider transition-all ${i === 1 ? 'bg-[#FF6B00]/15 text-[#FF6B00] border-l-2 border-[#FF6B00]' : 'text-[#94A3B8]/60 hover:text-white'}`}>
                      <div className={`w-1 h-1 rounded-full ${i === 1 ? 'bg-[#FF6B00]' : 'bg-white/20'}`} />
                      {item}
                    </div>
                  ))}
                  <div className="mt-6 pt-4 border-t border-white/5">
                    <div className="text-[9px] uppercase tracking-[0.2em] text-[#94A3B8]/40 mb-3">Quick Stats</div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-[10px]"><span className="text-[#94A3B8]/60">Open Requests</span><span className="text-[#FF6B00] font-bold">3</span></div>
                      <div className="flex justify-between text-[10px]"><span className="text-[#94A3B8]/60">Workers Placed</span><span className="text-white font-bold">14</span></div>
                      <div className="flex justify-between text-[10px]"><span className="text-[#94A3B8]/60">Active Projects</span><span className="text-white font-bold">2</span></div>
                    </div>
                  </div>
                </div>

                {/* Main content */}
                <div className="col-span-9 p-6">
                  <div className="flex items-center justify-between mb-5">
                    <div>
                      <h3 className="text-sm font-black uppercase tracking-tight text-white">Request Crew</h3>
                      <p className="text-[#94A3B8]/60 text-[10px] mt-0.5">Fill in your project details to find available workers</p>
                    </div>
                    <div className="flex items-center gap-1.5 px-2.5 py-1 bg-[#FF6B00]/10 border border-[#FF6B00]/20">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#FF6B00] animate-pulse" />
                      <span className="text-[#FF6B00] text-[9px] font-black uppercase tracking-wider">Live Network</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3 mb-4">
                    <div>
                      <div className="text-[9px] font-black uppercase tracking-[0.2em] text-[#94A3B8]/50 mb-1.5">Trade Needed</div>
                      <div className="bg-[#161E2D] border border-[#FF6B00]/20 px-3 py-2 text-xs text-white flex items-center justify-between">
                        <span>Welders</span>
                        <span className="text-[#FF6B00] text-[9px]">▼</span>
                      </div>
                    </div>
                    <div>
                      <div className="text-[9px] font-black uppercase tracking-[0.2em] text-[#94A3B8]/50 mb-1.5">Workers Needed</div>
                      <div className="bg-[#161E2D] border border-white/10 px-3 py-2 text-xs text-white">4</div>
                    </div>
                    <div>
                      <div className="text-[9px] font-black uppercase tracking-[0.2em] text-[#94A3B8]/50 mb-1.5">Project Location</div>
                      <div className="bg-[#161E2D] border border-white/10 px-3 py-2 text-xs text-white flex items-center gap-1.5">
                        <span className="text-[#FF6B00]">📍</span> Houston, TX
                      </div>
                    </div>
                    <div>
                      <div className="text-[9px] font-black uppercase tracking-[0.2em] text-[#94A3B8]/50 mb-1.5">Start Date</div>
                      <div className="bg-[#161E2D] border border-white/10 px-3 py-2 text-xs text-white">ASAP</div>
                    </div>
                  </div>

                  {/* Available workers preview */}
                  <div className="border-t border-white/5 pt-4">
                    <div className="text-[9px] font-black uppercase tracking-[0.2em] text-[#94A3B8]/50 mb-3">Available Workers Nearby</div>
                    <div className="space-y-2">
                      {[
                        { name: 'J. Martinez', trade: 'Welder — Structural', cert: 'AWS CWI', dist: '12 mi', avail: 'Now' },
                        { name: 'D. Thompson', trade: 'Welder — Pipe', cert: 'OSHA 30', dist: '28 mi', avail: 'Mon' },
                        { name: 'R. Williams', trade: 'Welder — Industrial', cert: 'AWS D1.1', dist: '34 mi', avail: 'Now' },
                      ].map(w => (
                        <div key={w.name} className="flex items-center gap-3 bg-[#161E2D] px-3 py-2 border border-white/5">
                          <div className="w-6 h-6 bg-[#FF6B00]/15 border border-[#FF6B00]/25 flex items-center justify-center text-[8px] font-black text-[#FF6B00]">{w.name[0]}</div>
                          <div className="flex-1 min-w-0">
                            <div className="text-[10px] font-bold text-white">{w.name}</div>
                            <div className="text-[9px] text-[#94A3B8]/60">{w.trade} · {w.cert}</div>
                          </div>
                          <div className="text-right">
                            <div className="text-[9px] text-[#94A3B8]/60">{w.dist}</div>
                            <div className={`text-[9px] font-bold ${w.avail === 'Now' ? 'text-green-400' : 'text-[#FF6B00]'}`}>{w.avail}</div>
                          </div>
                          <div className="w-12 h-5 bg-[#FF6B00]/10 border border-[#FF6B00]/30 flex items-center justify-center text-[8px] font-black text-[#FF6B00] uppercase">Select</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Coming soon overlay */}
              <div className="absolute inset-0 bg-[#0A0F1A]/50 flex items-center justify-center pointer-events-none">
                <div className="px-6 py-3 bg-[#0A0F1A]/90 border border-[#FF6B00]/40 backdrop-blur-sm">
                  <span className="text-[#FF6B00] text-xs font-black uppercase tracking-[0.4em]">Platform Coming Soon</span>
                </div>
              </div>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-[#FF6B00]/5">
            {/* For Contractors */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="group relative overflow-hidden"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=800&q=80&fit=crop"
                  alt="Project manager on construction site"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#0A0F1A]" />
                <div className="absolute inset-0 bg-[#FF6B00]/15" />
                <div className="absolute top-4 left-4">
                  <span className="px-2.5 py-1 bg-[#FF6B00] text-white text-[9px] font-black uppercase tracking-[0.3em]">For Contractors</span>
                </div>
              </div>
              <div className="relative p-10 bg-[#0A0F1A] hover:bg-[#161E2D] transition-all duration-500">
                <div className="absolute top-0 left-0 w-[2px] h-0 group-hover:h-full bg-[#FF6B00] transition-all duration-500" />
                <h3 className="text-2xl font-black uppercase tracking-tight text-white mb-4">Request Available Workers</h3>
                <p className="text-[#94A3B8] text-base leading-relaxed mb-8">
                  Request available skilled trades professionals when projects need labor fast.
                </p>
                <button
                  className="flex items-center gap-3 px-8 py-4 bg-[#FF6B00] text-white font-black uppercase tracking-[0.2em] text-xs cursor-default opacity-80"
                  disabled
                >
                  <Clock size={13} />
                  Join Contractor Waitlist — Coming Soon
                </button>
              </div>
            </motion.div>

            {/* For Workers */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15 }}
              className="group relative overflow-hidden"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?w=800&q=80&fit=crop"
                  alt="Skilled tradesperson with hardhat on jobsite"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#0A0F1A]" />
                <div className="absolute top-4 left-4">
                  <span className="px-2.5 py-1 bg-white/15 border border-white/20 text-white text-[9px] font-black uppercase tracking-[0.3em] backdrop-blur-sm">For Workers</span>
                </div>
              </div>
              <div className="relative p-10 bg-[#0A0F1A] hover:bg-[#161E2D] transition-all duration-500">
                <div className="absolute top-0 left-0 w-[2px] h-0 group-hover:h-full bg-white/30 transition-all duration-500" />
                <h3 className="text-2xl font-black uppercase tracking-tight text-white mb-4">Build Your Worker Profile</h3>
                <p className="text-[#94A3B8] text-base leading-relaxed mb-8">
                  Create a worker profile, list your trade, certifications, availability, and travel preferences.
                </p>
                <button
                  className="flex items-center gap-3 px-8 py-4 border border-white/20 text-white font-black uppercase tracking-[0.2em] text-xs cursor-default opacity-80"
                  disabled
                >
                  <Clock size={13} />
                  Join Worker Waitlist — Coming Soon
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stay informed CTA */}
      <section className="py-24 px-6 bg-[#0A0F1A] relative overflow-hidden">
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-[#FF6B00]/6 blur-[100px] pointer-events-none" />
        <div className="max-w-7xl mx-auto relative text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <Smartphone size={36} className="text-[#FF6B00] mx-auto mb-6 opacity-60" />
            <h2 className="text-4xl lg:text-5xl font-black uppercase tracking-tighter text-white mb-6">In the Meantime</h2>
            <p className="text-[#94A3B8] text-lg mb-10 max-w-xl mx-auto">
              While the app is being built, you can still request workers or submit your profile through our direct contact process.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.a
                href="/Contact"
                whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
                className="group inline-flex items-center justify-center gap-3 px-10 py-5 bg-[#FF6B00] hover:bg-[#FF8533] text-white font-black uppercase tracking-[0.2em] text-xs transition-all"
              >
                Request Workers <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </motion.a>
              <motion.a
                href="/Contact"
                whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
                className="group inline-flex items-center justify-center gap-3 px-10 py-5 border border-white/20 hover:border-white/50 text-white font-black uppercase tracking-[0.2em] text-xs transition-all"
              >
                Find Work
              </motion.a>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}