import React from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import {
  AI_ERA_SERVICES,
  CLIENT_EXPECTATIONS,
  CORE_SKILL_GROUPS,
  RECRUITER_EXPECTATIONS,
  SkillDomain,
} from '../data/consultancyData';

export type AudienceMode = 'employers' | 'clients';

interface PracticesSectionProps {
  audienceMode: AudienceMode;
  onChangeAudience: (mode: AudienceMode) => void;
  onSelectDomain: (domain: SkillDomain) => void;
  onBookConsultation: () => void;
  showFullServices?: boolean;
}

export const PracticesSection: React.FC<PracticesSectionProps> = ({
  audienceMode,
  onChangeAudience,
  onSelectDomain,
  onBookConsultation,
  showFullServices = true,
}) => {
  const expectations =
    audienceMode === 'employers' ? RECRUITER_EXPECTATIONS : CLIENT_EXPECTATIONS;

  return (
    <>
      {/* Section 1: Why Recruiters & Clients Choose Me (Midnight Blue #121438 Band) */}
      <section className="py-16 lg:py-24 bg-[#121438] text-white border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-white/15">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[#FF6930] mb-3">
                {audienceMode === 'employers'
                  ? 'For Recruiters & Engineering Managers'
                  : 'For Businesses & Startup Founders'}
              </p>
              <h2 className="font-sans text-3xl sm:text-4xl font-medium tracking-tight text-white">
                {audienceMode === 'employers'
                  ? 'What your team gets when you hire me'
                  : 'How I help clients win in the AI era'}
              </h2>
              <p className="mt-4 text-base text-white/80 leading-relaxed">
                {audienceMode === 'employers'
                  ? 'In the AI era, teams need engineers who bridge strong TypeScript/React software fundamentals with practical LLM orchestration, clean APIs, and product ownership—without months of hand-holding.'
                  : 'Companies are searching for reliable partners who can turn AI capabilities into automated workflows, private knowledge copilots, and revenue-ready web products.'}
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Switch between Recruiters and Clients"
              className="inline-flex items-center p-1 bg-white/10 border border-white/15 rounded-[40px] self-start lg:self-auto shrink-0"
            >
              <button
                type="button"
                role="tab"
                aria-selected={audienceMode === 'employers'}
                onClick={() => onChangeAudience('employers')}
                className={`px-5 py-2 text-sm font-semibold rounded-[40px] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                  audienceMode === 'employers'
                    ? 'bg-[#FF6930] text-white'
                    : 'text-white/80 hover:text-white'
                }`}
              >
                Recruiters &amp; Teams
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={audienceMode === 'clients'}
                onClick={() => onChangeAudience('clients')}
                className={`px-5 py-2 text-sm font-semibold rounded-[40px] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                  audienceMode === 'clients'
                    ? 'bg-[#D9ABFF] text-[#121438]'
                    : 'text-white/80 hover:text-white'
                }`}
              >
                Clients &amp; Founders
              </button>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {expectations.map((item) => (
              <article
                key={item.number}
                className="bg-white/5 border border-white/12 rounded-2xl p-6 flex flex-col justify-between"
              >
                <div>
                  <span
                    className={`font-mono text-xs font-medium tabular-nums ${
                      audienceMode === 'employers' ? 'text-[#FF6930]' : 'text-[#D9ABFF]'
                    }`}
                  >
                    {item.number}
                  </span>
                  <h3 className="mt-3 text-lg font-medium text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-white/75 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 2: Core Skills Matrix & In-Demand AI-Era Services */}
      <section className="py-16 lg:py-24 bg-white border-b border-[#E5E5E5]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-sm font-medium text-[#FF6930] mb-2">
              Verified Technical Capabilities
            </p>
            <h2 className="text-3xl sm:text-4xl font-medium tracking-tight text-[#121438]">
              Core Skills &amp; AI-Era Stack
            </h2>
            <p className="mt-4 text-base text-[#282828]/80">
              Hands-on proficiency across the exact technologies companies are actively
              recruiting for today.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
            {CORE_SKILL_GROUPS.map((group) => (
              <article
                key={group.number}
                className="bg-[#F5F5F5] border border-[#E5E5E5] rounded-2xl p-7 lg:p-8 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-4 text-xs">
                    <span className="font-mono font-medium text-[#FF6930] tabular-nums">
                      {group.number}
                    </span>
                    <span className="text-[#282828]/65 font-medium">
                      {group.readinessLabel}
                    </span>
                  </div>
                  <h3 className="mt-3 text-xl font-medium text-[#121438]">
                    {group.title}
                  </h3>
                  <p className="mt-3 text-sm sm:text-base text-[#282828]/80 leading-relaxed">
                    {group.summary}
                  </p>

                  {/* Clean unboxed typographic stack list (zero pills) */}
                  <p className="mt-5 pt-4 border-t border-[#E5E5E5] font-mono text-xs text-[#121438] leading-relaxed">
                    {group.technologies.join(' · ')}
                  </p>
                </div>

                <div className="mt-6 pt-5 border-t border-[#E5E5E5]">
                  <button
                    type="button"
                    onClick={() => onSelectDomain(group.domain)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#121438] hover:text-[#FF6930] transition-colors cursor-pointer"
                  >
                    <span>See {group.domain} proof</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </article>
            ))}
          </div>

          {showFullServices && (
            <div className="mt-16 pt-14 border-t border-[#E5E5E5]">
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
                <div className="max-w-2xl">
                  <p className="text-sm font-medium text-[#FF6930] mb-2">
                    In-Demand AI-Era Services
                  </p>
                  <h3 className="text-2xl sm:text-3xl font-medium text-[#121438]">
                    High-impact solutions companies &amp; clients hire for right now
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={onBookConsultation}
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold rounded-[40px] bg-[#FF6930] hover:bg-[#121438] text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Discuss Role or Project</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {AI_ERA_SERVICES.map((service) => (
                  <div
                    key={service.number}
                    className="bg-white border border-[#E5E5E5] rounded-2xl p-6 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="font-mono text-[#FF6930] tabular-nums">
                          {service.number}
                        </span>
                        <span className="text-[#282828]/60">{service.demandNote}</span>
                      </div>
                      <h4 className="mt-2.5 text-base font-semibold text-[#121438]">
                        {service.title}
                      </h4>
                      <p className="mt-2 text-xs text-[#282828]/80 leading-relaxed">
                        {service.summary}
                      </p>
                    </div>
                    <ul className="mt-4 pt-4 border-t border-[#E5E5E5] space-y-1.5 text-xs text-[#282828]/80">
                      {service.deliverables.map((d) => (
                        <li key={d}>— {d}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
};
