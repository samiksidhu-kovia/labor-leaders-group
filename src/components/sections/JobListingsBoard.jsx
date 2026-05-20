import { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Clock, Plane, ArrowRight, Briefcase, RefreshCw, Globe } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { createPageUrl } from '@/utils';

const listings = [
  {
    title: 'Welders',
    location: 'Houston, TX',
    projectType: 'Industrial Project',
    start: 'ASAP',
    travel: true,
    description: 'Structural and pipe welders needed for active industrial project work. Experience with SMAW and GTAW preferred.',
    category: 'trades',
  },
  {
    title: 'Electricians',
    location: 'Columbus, OH',
    projectType: 'Commercial Build',
    start: '2 Weeks',
    travel: false,
    description: 'Commercial electricians needed for project-based electrical work. Must hold valid journeyman license.',
    category: 'trades',
  },
  {
    title: 'Pipefitters',
    location: 'Baton Rouge, LA',
    projectType: 'Shutdown Project',
    start: 'ASAP',
    travel: true,
    description: 'Experienced pipefitters needed for shutdown and plant-related work. Industrial refinery experience a plus.',
    category: 'trades',
  },
  {
    title: 'Laborers',
    location: 'Atlanta, GA',
    projectType: 'Infrastructure Project',
    start: 'Immediate',
    travel: false,
    description: 'Skilled laborers needed for site support and field operations. OSHA 10 required.',
    category: 'trades',
  },
  {
    title: 'Superintendents',
    location: 'Nationwide',
    projectType: 'Project Leadership',
    start: 'Ongoing',
    travel: true,
    description: 'Construction superintendents needed for field leadership and project coordination across multiple active sites.',
    category: 'leadership',
  },
  {
    title: 'Equipment Operators',
    location: 'Phoenix, AZ',
    projectType: 'Site Development',
    start: '1–2 Weeks',
    travel: true,
    description: 'Operators needed for construction, sitework, and heavy equipment projects. Must hold valid CDL or equipment cert.',
    category: 'trades',
  },
];

const filters = [
  { label: 'All Roles', value: 'all' },
  { label: 'Skilled Trades', value: 'trades' },
  { label: 'Leadership', value: 'leadership' },
  { label: 'Travel Available', value: 'travel' },
  { label: 'ASAP Start', value: 'asap' },
];

const projectTypeBadgeColor = {
  'Industrial Project': 'bg-orange-500/15 text-orange-400 border-orange-500/30',
  'Commercial Build': 'bg-sky-500/15 text-sky-400 border-sky-500/30',
  'Shutdown Project': 'bg-red-500/15 text-red-400 border-red-500/30',
  'Infrastructure Project': 'bg-teal-500/15 text-teal-400 border-teal-500/30',
  'Project Leadership': 'bg-purple-500/15 text-purple-400 border-purple-500/30',
  'Site Development': 'bg-amber-500/15 text-amber-400 border-amber-500/30',
};

export default function JobListingsBoard() {
  const navigate = useNavigate();
  const [activeFilter, setActiveFilter] = useState('all');

  const filtered = listings.filter(job => {
    if (activeFilter === 'all') return true;
    if (activeFilter === 'trades') return job.category === 'trades';
    if (activeFilter === 'leadership') return job.category === 'leadership';
    if (activeFilter === 'travel') return job.travel === true;
    if (activeFilter === 'asap') return job.start === 'ASAP' || job.start === 'Immediate';
    return true;
  });

  return (
    <section className="py-24 px-6 bg-[#0A0F1A] relative overflow-hidden">
      <div className="absolute inset-0 opacity-[0.02] pointer-events-none"
        style={{ backgroundImage: `linear-gradient(#D4621A 1px, transparent 1px), linear-gradient(90deg, #D4621A 1px, transparent 1px)`, backgroundSize: '64px 64px' }}
      />

      <div className="max-w-7xl mx-auto relative">

        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-8">
          <span className="text-[#D4621A] text-xs font-bold mb-4 block">Open Opportunities</span>
          <h2 className="text-5xl lg:text-6xl font-black uppercase tracking-tight text-white leading-none mb-4">
            Current Construction<br />Openings
          </h2>
          <p className="text-[#94A3B8] text-base leading-relaxed max-w-xl mb-8">
            Browse active skilled trades and construction opportunities. Contact Labor Leaders Group directly to learn more about any role.
          </p>

          {/* Summary bar */}
          <div className="flex flex-wrap gap-3 mb-8">
            <div className="flex items-center gap-2 px-4 py-2 bg-[#D4621A]/10 border border-[#D4621A]/30">
              <div className="w-2 h-2 rounded-full bg-[#D4621A] animate-pulse" />
              <span className="text-[#D4621A] text-xs font-black uppercase tracking-wider">{listings.length} Active Listings</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-white/4 border border-white/10">
              <Globe size={12} className="text-[#94A3B8]" />
              <span className="text-[#94A3B8] text-xs font-bold uppercase tracking-wider">Nationwide Roles</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-white/4 border border-white/10">
              <Plane size={12} className="text-[#94A3B8]" />
              <span className="text-[#94A3B8] text-xs font-bold uppercase tracking-wider">Travel Opportunities</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-white/4 border border-white/10">
              <RefreshCw size={12} className="text-[#94A3B8]" />
              <span className="text-[#94A3B8] text-xs font-bold uppercase tracking-wider">Updated Weekly</span>
            </div>
          </div>

          {/* Filters */}
          <div className="flex flex-wrap gap-2">
            {filters.map(f => (
              <button
                key={f.value}
                onClick={() => setActiveFilter(f.value)}
                className={`px-4 py-2 text-xs font-bold border transition-all ${
                  activeFilter === f.value
                    ? 'bg-[#D4621A] border-[#D4621A] text-white'
                    : 'bg-transparent border-white/15 text-[#94A3B8] hover:border-white/35 hover:text-white'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Job Board Container */}
        <div className="bg-[#111827] border border-white/8 p-6 lg:p-8">
          <div className="space-y-4">
            {filtered.map((job, i) => (
              <motion.div
                key={job.title + job.location}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                className="group bg-white/[0.04] hover:bg-white/[0.07] border border-white/8 hover:border-[#D4621A]/40 transition-all duration-300 p-6 relative overflow-hidden"
              >
                {/* Left accent bar on hover */}
                <div className="absolute left-0 top-0 w-[3px] h-0 bg-[#D4621A] group-hover:h-full transition-all duration-400" />

                <div className="flex flex-col md:flex-row md:items-center gap-5">
                  {/* Main content */}
                  <div className="flex-1 min-w-0">
                    {/* Title row */}
                    <div className="flex flex-wrap items-center gap-3 mb-3">
                      <h3 className="text-2xl font-black text-white uppercase tracking-tight">{job.title}</h3>
                      {/* Project type badge */}
                      <span className={`px-2.5 py-1 text-[10px] font-black uppercase tracking-widest border ${projectTypeBadgeColor[job.projectType] || 'bg-white/5 text-white/50 border-white/10'}`}>
                        {job.projectType}
                      </span>
                      {/* ASAP badge */}
                      {(job.start === 'ASAP' || job.start === 'Immediate') && (
                        <span className="px-2.5 py-1 bg-red-500/15 border border-red-500/30 text-red-400 text-[10px] font-black uppercase tracking-widest">
                          ASAP Start
                        </span>
                      )}
                      {/* Travel badge */}
                      {job.travel && (
                        <span className="flex items-center gap-1 px-2.5 py-1 bg-[#D4621A]/10 border border-[#D4621A]/30 text-[#D4621A] text-[10px] font-black uppercase tracking-widest">
                          <Plane size={9} /> Travel Available
                        </span>
                      )}
                    </div>

                    {/* Meta */}
                    <div className="flex flex-wrap gap-x-5 gap-y-1.5 mb-3">
                      <div className="flex items-center gap-1.5 text-[#94A3B8] text-sm">
                        <MapPin size={13} className="text-[#D4621A]" />
                        {job.location}
                      </div>
                      <div className="flex items-center gap-1.5 text-[#94A3B8] text-sm">
                        <Clock size={13} className="text-[#D4621A]" />
                        Start: <span className="text-white font-semibold ml-1">{job.start}</span>
                      </div>
                    </div>

                    {/* Description */}
                    <p className="text-[#94A3B8] text-sm leading-relaxed">{job.description}</p>
                  </div>

                  {/* CTA */}
                  <div className="flex-shrink-0">
                    <button
                      onClick={() => navigate(createPageUrl('Contact'))}
                      className="group/btn flex items-center gap-2 px-6 py-3 bg-[#D4621A] hover:bg-[#e8722a] text-white font-black text-xs uppercase tracking-wider transition-all whitespace-nowrap"
                    >
                      Ask About This Role
                      <ArrowRight size={13} className="group-hover/btn:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-16 text-[#94A3B8]">
              <p className="text-sm">No listings match the selected filter. Try a different category.</p>
            </div>
          )}
        </div>

        {/* Demo note */}
        <motion.p
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
          className="text-center text-[#94A3B8]/30 text-[11px] mt-6 max-w-xl mx-auto leading-relaxed"
        >
          Sample listings shown. Future versions can include a simple admin console for adding, editing, and removing openings.
        </motion.p>
      </div>
    </section>
  );
}