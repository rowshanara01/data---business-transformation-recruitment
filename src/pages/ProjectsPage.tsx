import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { PORTFOLIO_CASE_STUDIES } from '../data/consultancyData';
import { EditorialImage } from '../components/EditorialImage';
import { EmmbrPage } from '../components/Header';

interface ProjectsPageProps {
  onNavigatePage: (page: EmmbrPage) => void;
}

export const ProjectsPage: React.FC<ProjectsPageProps> = ({ onNavigatePage }) => {
  const [filter, setFilter] = useState<'all' | 'ai' | 'fullstack'>('all');

  const visibleProjects = PORTFOLIO_CASE_STUDIES.filter((p) =>
    filter === 'all' ? true : p.category === filter
  );

  return (
    <div>
      {/* Projects Hero */}
      <section className="bg-[#121438] text-white pt-28 pb-16 lg:pt-36 lg:pb-24 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6">
            <p className="text-sm font-medium text-[#D9ABFF] mb-4">
              Delivered Case Studies &amp; Production Proof
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.08]">
              Real AI &amp; full-stack builds with measurable results.
            </h1>
            <p className="mt-6 text-lg text-white/85 leading-relaxed">
              Explore production systems I engineered across RAG knowledge copilots,
              workflow automation agents, and high-speed React &amp; TypeScript
              platforms.
            </p>
          </div>

          <div className="lg:col-span-6">
            <div className="h-80 sm:h-96 rounded-2xl overflow-hidden border border-white/15 bg-white/5">
              <EditorialImage
                src="/src/assets/images/leadership_summit_hijab_1797401364693.jpg"
                alt="AI product architecture and delivery showcase"
                fallbackTitle="AI & Engineering Portfolio"
                fallbackSubtitle="Production Systems · Real Outcomes"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Filterable Case Studies Grid */}
      <section className="py-16 lg:py-24 bg-white border-b border-[#E5E5E5]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-8 border-b border-[#E5E5E5]">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[#FF6930] mb-2">
                Problem · Architecture · Impact
              </p>
              <h2 className="text-3xl sm:text-4xl font-medium text-[#121438]">
                Selected Case Studies
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {[
                { id: 'all' as const, label: 'All Projects' },
                { id: 'ai' as const, label: 'AI & Agents' },
                { id: 'fullstack' as const, label: 'Full-Stack Apps' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  className={`px-4 py-1.5 text-xs font-semibold rounded-[40px] border transition-colors cursor-pointer ${
                    filter === tab.id
                      ? 'bg-[#121438] text-white border-[#121438]'
                      : 'bg-[#F5F5F5] text-[#282828]/80 border-[#E5E5E5] hover:border-[#121438]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {visibleProjects.map((project) => (
              <article
                key={project.id}
                className="bg-[#F5F5F5] border border-[#E5E5E5] rounded-2xl p-7 flex flex-col justify-between"
              >
                <div>
                  <p className="text-xs font-medium text-[#FF6930]">
                    {project.domainLabel}
                  </p>
                  <h3 className="mt-2.5 text-xl font-medium text-[#121438]">
                    {project.title}
                  </h3>
                  <p className="mt-2 font-mono text-xs font-semibold text-[#121438] tabular-nums">
                    Impact: {project.impactMetric}
                  </p>
                  <p className="mt-4 text-sm text-[#282828]/80 leading-relaxed">
                    <span className="font-semibold text-[#121438]">Problem:</span>{' '}
                    {project.problem}
                  </p>
                  <p className="mt-2.5 text-sm text-[#282828]/85 leading-relaxed">
                    <span className="font-semibold text-[#121438]">Solution:</span>{' '}
                    {project.solution}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#E5E5E5]">
                  <p className="font-mono text-xs text-[#282828]/75">
                    {project.stack.join(' · ')}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA for Recruiters & Clients */}
      <section className="py-16 lg:py-20 bg-[#F5F5F5]">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl font-medium text-[#121438]">
            Want a live architecture walkthrough of any project?
          </h2>
          <p className="mt-3 text-base text-[#282828]/75">
            I am happy to walk your hiring panel or product team through code structure,
            AI evaluation metrics, and live demos during an intro call.
          </p>
          <div className="mt-8 flex justify-center">
            <button
              type="button"
              onClick={() => onNavigatePage('contact')}
              className="inline-flex items-center gap-2 px-8 py-3.5 text-sm font-semibold rounded-[40px] bg-[#FF6930] hover:bg-[#121438] text-white transition-colors cursor-pointer"
            >
              <span>Schedule Walkthrough Call</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
