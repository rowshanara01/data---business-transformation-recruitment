import React from 'react';
import { CORE_VALUES, TARGET_ROLES } from '../data/consultancyData';
import { EditorialImage } from './EditorialImage';

interface AboutValuesSectionProps {
  onContactClick: () => void;
}

export const AboutValuesSection: React.FC<AboutValuesSectionProps> = ({
  onContactClick,
}) => {
  return (
    <section id="about" className="py-16 lg:py-24 border-b border-[#E5E5E5] bg-[#F5F5F5]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <p className="text-sm font-medium text-[#FF6930] mb-3">
                Candidate Profile · Recruiter Snapshot
              </p>
              <h2 className="text-3xl sm:text-4xl font-medium tracking-tight text-[#121438]">
                Bridging solid full-stack software craft with practical AI execution.
              </h2>
              <p className="mt-5 text-base text-[#282828]/85 leading-relaxed">
                Companies today don&rsquo;t just need people who can prompt an AI chat
                window—they need engineers who can architect clean TypeScript and Python
                systems, ground AI models on real business data, and ship intuitive
                interfaces customers trust.
              </p>
              <p className="mt-4 text-sm text-[#282828]/80 leading-relaxed">
                <span className="font-semibold text-[#121438]">Target Roles:</span>{' '}
                {TARGET_ROLES.join(' · ')}
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-[#E5E5E5] flex flex-wrap items-center justify-between gap-4">
              <div className="text-xs text-[#282828]/75">
                <span className="font-semibold text-[#121438]">Open to Work</span>
                <span aria-hidden="true" className="mx-2">·</span>
                <span>Full-Time, Contract &amp; Remote / Hybrid Teams</span>
              </div>
              <button
                type="button"
                onClick={onContactClick}
                className="px-6 py-2.5 text-xs font-semibold rounded-[40px] bg-[#121438] hover:bg-[#FF6930] text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Invite Me to Interview
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="h-72 sm:h-80 lg:h-full min-h-[300px] rounded-2xl overflow-hidden border border-[#E5E5E5] bg-white">
              <EditorialImage
                src="/src/assets/images/portrait_engineer_hijab_1797401367095.jpg"
                alt="AI Systems and Full-Stack Software Engineer portrait"
                fallbackTitle="AI & Full-Stack Specialist"
                fallbackSubtitle="Available for Immediate Interviews"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Core Engineering Values */}
        <div className="mt-14 pt-12 border-t border-[#E5E5E5]">
          <h3 className="text-2xl sm:text-3xl font-medium text-[#121438] text-center mb-10">
            How I Work &amp; Engineering Values
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {CORE_VALUES.map((val) => (
              <article
                key={val.number}
                className="bg-white border border-[#E5E5E5] rounded-2xl p-6 flex flex-col justify-between"
              >
                <div>
                  <span className="font-mono text-xs font-medium text-[#FF6930] tabular-nums">
                    {val.number}
                  </span>
                  <h4 className="mt-3 text-lg font-semibold text-[#121438]">
                    {val.title}
                  </h4>
                  <p className="mt-2.5 text-sm text-[#282828]/80 leading-relaxed">
                    {val.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
