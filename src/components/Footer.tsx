import React from 'react';
import { EmmbrPage } from './Header';
import { SparkMark } from './SparkMark';

interface FooterProps {
  onNavigatePage: (page: EmmbrPage) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigatePage }) => {
  return (
    <footer className="bg-[#121438] text-white py-12 lg:py-16">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 pb-10 border-b border-white/15">
          <div className="space-y-2 max-w-sm">
            <button
              type="button"
              onClick={() => onNavigatePage('home')}
              className="inline-flex items-center gap-2.5 font-display text-2xl font-bold tracking-tight text-white cursor-pointer"
            >
              <SparkMark className="w-6 h-6 text-[#FF6930]" />
              <span>Rowshanara</span>
            </button>
            <p className="text-sm text-white/75">
              AI Systems, Workflow Automation &amp; Full-Stack TypeScript Engineering
              — ready to help modern teams ship faster and smarter.
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-6 text-sm text-white/80"
          >
            {[
              { label: 'About', page: 'about' as EmmbrPage },
              { label: 'Services', page: 'services' as EmmbrPage },
              { label: 'Skills', page: 'skills' as EmmbrPage },
              { label: 'Projects', page: 'projects' as EmmbrPage },
              { label: 'Playbooks', page: 'playbooks' as EmmbrPage },
              { label: 'Hire Me', page: 'contact' as EmmbrPage },
            ].map((item) => (
              <button
                key={item.page}
                type="button"
                onClick={() => onNavigatePage(item.page)}
                className="hover:text-[#FF6930] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {item.label}
              </button>
            ))}
          </nav>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-white/60">
          <p>
            © {new Date().getFullYear()} Rowshanara Akhter · AI-Era Engineering &amp; Product Portfolio.
          </p>
          <p>rowshanaraakhter9@gmail.com · Open for Immediate Roles &amp; AI Consulting</p>
        </div>
      </div>
    </footer>
  );
};
