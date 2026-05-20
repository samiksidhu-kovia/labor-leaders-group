import { Linkedin, Twitter } from 'lucide-react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';

const columns = [
  {
    title: 'Company',
    links: [
      { label: 'About', page: 'About' },
      { label: 'Services', page: 'Services' },
      { label: 'Industries', page: 'Home' },
      { label: 'Workers', page: 'Workers' },
      { label: 'Contact', page: 'Contact' },
    ],
  },
  {
    title: 'Employers',
    links: [
      { label: 'Request Workers', page: 'Contact' },
      { label: 'Hire Crews', page: 'Contact' },
      { label: 'Shutdown Staffing', page: 'Services' },
      { label: 'Urgent Response', page: 'Contact' },
    ],
  },
  {
    title: 'Workers',
    links: [
      { label: 'Find Work', page: 'Contact' },
      { label: 'Submit Your Profile', page: 'Contact' },
      { label: 'Skilled Trades', page: 'Workers' },
      { label: 'Travel Work', page: 'Workers' },
    ],
  },
  {
    title: 'Services',
    links: [
      { label: 'Skilled Trades Placement', page: 'Services' },
      { label: 'Executive Recruiting', page: 'Services' },
      { label: 'Shutdown & Outage Staffing', page: 'Services' },
      { label: 'Storm Response', page: 'Services' },
    ],
  },
  {
    title: 'Contact',
    links: [
      { label: 'Nationwide Service', page: null },
      { label: 'Get In Touch', page: 'Contact' },
    ],
  },
];

const ticker = [
  'Texas · Welders Needed · Industrial Project',
  'Florida · Storm Response Crews · Active Demand',
  'Ohio · Electricians · Commercial Build',
  'Pennsylvania · Pipefitters · Plant Work',
  'Arizona · Operators · Site Development',
  'Georgia · Laborers · Infrastructure Project',
  'Nationwide · Superintendents · Project Leadership',
  'Louisiana · Shutdown Crew · Urgent Staffing',
];

export default function Footer({ showTicker = false }) {
  return (
    <footer className="bg-[#0A0F1A] border-t border-white/5">
      {showTicker && (
        <div className="border-b border-white/5 py-3 overflow-hidden">
          <div className="flex gap-16 whitespace-nowrap" style={{ animation: 'marquee 35s linear infinite' }}>
            {[...ticker, ...ticker, ...ticker].map((item, i) => (
              <span key={i} className="text-[#D4621A]/30 text-[10px] font-mono uppercase tracking-[0.12em] flex-shrink-0">
                {item}
              </span>
            ))}
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-6 py-16">
        <Link to={createPageUrl('Home')} className="mb-16 w-fit">
          <img src="https://media.base44.com/images/public/6a08004d735e63057b386473/bb64b31eb_LaborLeadersGroupLogo.png" alt="Labor Leaders Group" className="h-14 w-auto" />
        </Link>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 mb-16">
          {columns.map(col => (
            <div key={col.title}>
              <h5 className="text-white font-bold text-xs mb-6">{col.title}</h5>
              <ul className="space-y-3">
                {col.links.map(link => (
                  <li key={link.label}>
                    {link.page ? (
                      <Link to={createPageUrl(link.page)} className="text-[#94A3B8] hover:text-white text-sm transition-colors leading-relaxed">
                        {link.label}
                      </Link>
                    ) : (
                      <span className="text-[#94A3B8] text-sm leading-relaxed cursor-default">{link.label}</span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-8 border-t border-white/5">
          <p className="text-[#94A3B8]/60 text-xs tracking-wide">© 2026 Labor Leaders Group. All rights reserved.</p>
          <div className="flex items-center gap-3">
            {[
              { Icon: Linkedin, href: 'https://linkedin.com' },
              { Icon: Twitter, href: 'https://x.com' },
            ].map(({ Icon, href }, i) => (
              <a key={i} href={href} target="_blank" rel="noopener noreferrer" className="w-8 h-8 border border-white/8 hover:border-[#FF6B00]/50 flex items-center justify-center text-[#94A3B8]/60 hover:text-[#FF6B00] transition-all">
                <Icon size={13} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}