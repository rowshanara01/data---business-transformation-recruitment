import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  PORTFOLIO_CASE_STUDIES,
  RECRUITER_TESTIMONIALS,
} from '../data/consultancyData';

interface CaseStudiesSectionProps {
  onScheduleInterview?: () => void;
}

export const CaseStudiesSection: React.FC<CaseStudiesSectionProps> = ({
  onScheduleInterview,
}) => {
  const [filter, setFilter] = useState<'all' | 'ai' | 'fullstack'>('all');

  const visibleProjects = PORTFOLIO_CASE_STUDIES.filter((p) =>
    filter === 'all' ? true : p.category === filter
  );

  return (
    <section className="py-16 lg:py-24 bg-[#121438] text-white border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-white/15">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#FF6930] mb-3">
              Production Proof &amp; Measurable Outcomes
            </p>
            <h2 className="text-3xl sm:text-4xl font-medium tracking-tight text-white">
              Delivered AI &amp; Full-Stack Case Studies
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter delivered projects"
            className="inline-flex items-center p-1 bg-white/10 border border-white/15 rounded-[40px] self-start md:self-auto"
          >
            {[
              { id: 'all' as const, label: 'All Work' },
              { id: 'ai' as const, label: 'AI & Automation' },
              { id: 'fullstack' as const, label: 'Full-Stack Apps' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={filter === tab.id}
                onClick={() => setFilter(tab.id)}
                className={`px-4 py-1.5 text-xs font-semibold rounded-[40px] transition-colors cursor-pointer ${
                  filter === tab.id
                    ? 'bg-[#FF6930] text-white'
                    : 'text-white/75 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Case Studies Grid */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleProjects.map((project) => (
            <article
              key={project.id}
              className="bg-white/5 border border-white/12 rounded-2xl p-7 flex flex-col justify-between"
            >
              <div>
                <p className="text-xs font-medium text-[#D9ABFF]">
                  {project.domainLabel}
                </p>
                <h3 className="mt-2.5 text-xl font-medium text-white leading-snug">
                  {project.title}
                </h3>
                <p className="mt-2 font-mono text-xs font-semibold text-[#FF6930] tabular-nums">
                  Outcome: {project.impactMetric}
                </p>
                <p className="mt-4 text-sm text-white/75 leading-relaxed">
                  <span className="text-white font-medium">Challenge:</span>{' '}
                  {project.problem}
                </p>
                <p className="mt-2.5 text-sm text-white/85 leading-relaxed">
                  <span className="text-white font-medium">Built:</span>{' '}
                  {project.solution}
                </p>
              </div>

              <footer className="mt-6 pt-4 border-t border-white/12">
                <p className="font-mono text-xs text-white/70">
                  {project.stack.join(' · ')}
                </p>
              </footer>
            </article>
          ))}
        </div>

        {/* Endorsements Strip */}
        <div className="mt-14 pt-12 border-t border-white/15">
          <p className="text-sm font-medium text-[#D9ABFF] mb-6">
            Engineering Leader &amp; Client Endorsements
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {RECRUITER_TESTIMONIALS.slice(0, 3).map((item) => (
              <blockquote
                key={item.id}
                className="bg-white/5 border border-white/12 rounded-2xl p-6 flex flex-col justify-between"
              >
                <p className="text-sm text-white/90 leading-relaxed">
                  &ldquo;{item.quote}&rdquo;
                </p>
                <footer className="mt-5 pt-4 border-t border-white/12">
                  <p className="text-base font-medium text-white">{item.author}</p>
                  <p className="text-xs text-[#D9ABFF] mt-0.5">
                    {item.role} · {item.organization}
                  </p>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>

        {/* Fast-Track Recruiter Guarantee Banner */}
        <div className="mt-12 rounded-2xl bg-[#FF6930] text-white p-8 lg:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <h3 className="text-2xl sm:text-3xl font-medium text-white">
              Hiring for AI Engineering or Full-Stack roles?
            </h3>
            <p className="mt-2 text-sm sm:text-base text-white/95 leading-relaxed">
              Available immediately for technical screens, live coding walkthroughs, or
              product-focused contract sprints. Let&rsquo;s connect for a 15-minute intro call.
            </p>
          </div>
          {onScheduleInterview && (
            <button
              type="button"
              onClick={onScheduleInterview}
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-semibold rounded-[40px] bg-[#121438] hover:bg-white hover:text-[#121438] text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Schedule an Interview</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </section>
  );
};
