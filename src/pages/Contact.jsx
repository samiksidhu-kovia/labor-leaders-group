import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Mail, Globe, ArrowRight, CheckCircle } from 'lucide-react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';

const inputClass = "w-full bg-[#161E2D] border border-white/8 hover:border-[#FF6B00]/30 focus:border-[#FF6B00]/60 text-white placeholder-[#94A3B8]/40 px-4 py-3.5 text-sm outline-none transition-all";
const labelClass = "block text-[10px] font-black uppercase tracking-[0.25em] text-[#94A3B8] mb-2";

const Field = ({ label, id, type = 'text', placeholder, value, onChange, required }) => (
  <div>
    <label className={labelClass}>{label}</label>
    <input type={type} placeholder={placeholder} value={value} onChange={onChange} required={required}
      className={inputClass} />
  </div>
);

export default function Contact() {
  useEffect(() => { window.scrollTo(0, 0); }, []);
  const [activeTab, setActiveTab] = useState('employer');
  const [submittedEmployer, setSubmittedEmployer] = useState(false);
  const [submittedWorker, setSubmittedWorker] = useState(false);

  const [employer, setEmployer] = useState({ name: '', company: '', phone: '', email: '', location: '', industry: '', trade: '', count: '', timeline: '', message: '' });
  const [worker, setWorker] = useState({ name: '', phone: '', email: '', trade: '', experience: '', location: '', travel: '', certifications: '', availability: '', message: '' });

  return (
    <div className="bg-[#0A0F1A] min-h-screen overflow-x-hidden">
      <Navbar />

      {/* Page Hero */}
      <section className="pt-36 pb-16 px-6 relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.025] pointer-events-none"
          style={{ backgroundImage: `linear-gradient(#FF6B00 1px, transparent 1px), linear-gradient(90deg, #FF6B00 1px, transparent 1px)`, backgroundSize: '64px 64px' }}
        />
        <div className="absolute top-1/2 right-1/3 w-[600px] h-[400px] bg-[#FF6B00]/5 blur-[130px] pointer-events-none -translate-y-1/2" />

        <div className="max-w-7xl mx-auto relative">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <span className="text-[#FF6B00] text-[10px] font-black uppercase tracking-[0.35em] mb-4 block">Get Started</span>
            <h1 className="text-6xl lg:text-8xl font-black uppercase tracking-tighter text-white leading-[0.88] mb-6">Start Here</h1>
            <p className="text-[#94A3B8] text-xl leading-relaxed max-w-2xl">
              Whether you need workers for a project or you are looking for construction work, choose the right path below.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Tabs */}
      <section className="pb-24 px-6">
        <div className="max-w-7xl mx-auto">
          {/* Tab Toggle */}
          <div className="flex gap-px mb-px bg-white/5">
            <button
              onClick={() => setActiveTab('employer')}
              className={`flex-1 py-4 text-xs font-black uppercase tracking-[0.25em] transition-all ${activeTab === 'employer' ? 'bg-[#FF6B00] text-white' : 'bg-[#161E2D] text-[#94A3B8] hover:text-white'}`}
            >
              Request Workers
            </button>
            <button
              onClick={() => setActiveTab('worker')}
              className={`flex-1 py-4 text-xs font-black uppercase tracking-[0.25em] transition-all ${activeTab === 'worker' ? 'bg-[#FF6B00] text-white' : 'bg-[#161E2D] text-[#94A3B8] hover:text-white'}`}
            >
              Find Work
            </button>
          </div>

          <div className="grid lg:grid-cols-5 gap-px bg-white/5">
            {/* Form Panel */}
            <div className="lg:col-span-3 p-12 bg-[#0A0F1A]">
              {activeTab === 'employer' ? (
                <>
                  <h2 className="text-2xl font-black uppercase tracking-tight text-white mb-2">Request Workers</h2>
                  <p className="text-[#94A3B8] text-sm mb-8">Tell us your trade needs, location, and timeline.</p>

                  {submittedEmployer ? (
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                      className="flex flex-col items-center justify-center py-20 text-center"
                    >
                      <CheckCircle size={48} className="text-[#FF6B00] mb-6" />
                      <h3 className="text-2xl font-black uppercase text-white mb-3">Request Received</h3>
                      <p className="text-[#94A3B8] max-w-sm">We'll follow up on your workforce request shortly.</p>
                    </motion.div>
                  ) : (
                    <form onSubmit={e => { e.preventDefault(); setSubmittedEmployer(true); }} className="space-y-5">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        <Field label="Full Name" id="name" placeholder="John Smith" value={employer.name} onChange={e => setEmployer(f => ({ ...f, name: e.target.value }))} required />
                        <Field label="Company" id="company" placeholder="Acme Construction" value={employer.company} onChange={e => setEmployer(f => ({ ...f, company: e.target.value }))} required />
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        <Field label="Phone" id="phone" type="tel" placeholder="(555) 000-0000" value={employer.phone} onChange={e => setEmployer(f => ({ ...f, phone: e.target.value }))} />
                        <Field label="Email" id="email" type="email" placeholder="john@company.com" value={employer.email} onChange={e => setEmployer(f => ({ ...f, email: e.target.value }))} required />
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        <Field label="Project Location" id="location" placeholder="Houston, TX" value={employer.location} onChange={e => setEmployer(f => ({ ...f, location: e.target.value }))} />
                        <Field label="Industry" id="industry" placeholder="Industrial Construction" value={employer.industry} onChange={e => setEmployer(f => ({ ...f, industry: e.target.value }))} />
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        <Field label="Trade / Role Needed" id="trade" placeholder="Welders, Pipefitters..." value={employer.trade} onChange={e => setEmployer(f => ({ ...f, trade: e.target.value }))} />
                        <Field label="Number of Workers Needed" id="count" placeholder="5" value={employer.count} onChange={e => setEmployer(f => ({ ...f, count: e.target.value }))} />
                      </div>
                      <Field label="Timeline" id="timeline" placeholder="Start date or ASAP" value={employer.timeline} onChange={e => setEmployer(f => ({ ...f, timeline: e.target.value }))} />
                      <div>
                        <label className={labelClass}>Message</label>
                        <textarea rows={5} placeholder="Project details, safety requirements, certifications needed..."
                          value={employer.message} onChange={e => setEmployer(f => ({ ...f, message: e.target.value }))}
                          className={`${inputClass} resize-none`}
                        />
                      </div>
                      <motion.button type="submit" whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.98 }}
                        className="group w-full flex items-center justify-center gap-3 px-8 py-4 bg-[#FF6B00] hover:bg-[#FF8533] text-white font-black uppercase tracking-[0.2em] text-xs transition-all"
                      >
                        Submit Workforce Request
                        <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                      </motion.button>
                    </form>
                  )}
                </>
              ) : (
                <>
                  <h2 className="text-2xl font-black uppercase tracking-tight text-white mb-2">Find Work</h2>
                  <p className="text-[#94A3B8] text-sm mb-8">Submit your profile so we can match you with project opportunities.</p>

                  {submittedWorker ? (
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                      className="flex flex-col items-center justify-center py-20 text-center"
                    >
                      <CheckCircle size={48} className="text-[#FF6B00] mb-6" />
                      <h3 className="text-2xl font-black uppercase text-white mb-3">Profile Received</h3>
                      <p className="text-[#94A3B8] max-w-sm">We'll reach out when we find matching project opportunities for your trade.</p>
                    </motion.div>
                  ) : (
                    <form onSubmit={e => { e.preventDefault(); setSubmittedWorker(true); }} className="space-y-5">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        <Field label="Full Name" id="wname" placeholder="John Smith" value={worker.name} onChange={e => setWorker(f => ({ ...f, name: e.target.value }))} required />
                        <Field label="Phone" id="wphone" type="tel" placeholder="(555) 000-0000" value={worker.phone} onChange={e => setWorker(f => ({ ...f, phone: e.target.value }))} />
                      </div>
                      <Field label="Email" id="wemail" type="email" placeholder="john@email.com" value={worker.email} onChange={e => setWorker(f => ({ ...f, email: e.target.value }))} required />
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        <Field label="Trade / Role" id="wtrade" placeholder="Welder, Electrician..." value={worker.trade} onChange={e => setWorker(f => ({ ...f, trade: e.target.value }))} required />
                        <Field label="Years of Experience" id="wexp" placeholder="5 years" value={worker.experience} onChange={e => setWorker(f => ({ ...f, experience: e.target.value }))} />
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        <Field label="Current Location" id="wloc" placeholder="Houston, TX" value={worker.location} onChange={e => setWorker(f => ({ ...f, location: e.target.value }))} />
                        <Field label="Willing to Travel?" id="wtravel" placeholder="Yes / No / Regional" value={worker.travel} onChange={e => setWorker(f => ({ ...f, travel: e.target.value }))} />
                      </div>
                      <Field label="Certifications" id="wcerts" placeholder="OSHA 30, AWS CWI, etc." value={worker.certifications} onChange={e => setWorker(f => ({ ...f, certifications: e.target.value }))} />
                      <Field label="Availability" id="wavail" placeholder="Immediately / 2 weeks notice..." value={worker.availability} onChange={e => setWorker(f => ({ ...f, availability: e.target.value }))} />
                      <div>
                        <label className={labelClass}>Message</label>
                        <textarea rows={4} placeholder="Tell us about your experience, ideal projects, or anything else we should know..."
                          value={worker.message} onChange={e => setWorker(f => ({ ...f, message: e.target.value }))}
                          className={`${inputClass} resize-none`}
                        />
                      </div>
                      <motion.button type="submit" whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.98 }}
                        className="group w-full flex items-center justify-center gap-3 px-8 py-4 bg-[#FF6B00] hover:bg-[#FF8533] text-white font-black uppercase tracking-[0.2em] text-xs transition-all"
                      >
                        Submit Worker Profile
                        <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                      </motion.button>
                    </form>
                  )}
                </>
              )}
            </div>

            {/* Contact Info */}
            <div className="lg:col-span-2 bg-[#161E2D]">
              <div className="p-10 border-b border-white/5">
                <h3 className="text-sm font-black uppercase tracking-[0.2em] text-white mb-6">Direct Contact</h3>
                <div className="space-y-4">
                  <div className="flex items-center gap-3 text-[#94A3B8]">
                    <Mail size={15} className="text-[#FF6B00]" />
                    <a href="mailto:info@laborleadersgroup.com" className="text-sm hover:text-white transition-colors">info@laborleadersgroup.com</a>
                  </div>
                  <div className="flex items-center gap-3 text-[#94A3B8]">
                    <Globe size={15} className="text-[#FF6B00]" />
                    <span className="text-sm">Nationwide — United States</span>
                  </div>
                </div>
              </div>

              <div className="p-10 border-b border-white/5">
                <h3 className="text-sm font-black uppercase tracking-[0.2em] text-white mb-4">Service Area</h3>
                <p className="text-[#94A3B8] text-sm leading-relaxed">We support projects across all 50 states. There is no geographic limit on what we can staff.</p>
              </div>

              <div className="p-10">
                <h3 className="text-sm font-black uppercase tracking-[0.2em] text-white mb-4">Response Time</h3>
                <p className="text-[#94A3B8] text-sm leading-relaxed">We typically follow up within one business day. For urgent or emergency requests, include that in your message and we will prioritize accordingly.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}