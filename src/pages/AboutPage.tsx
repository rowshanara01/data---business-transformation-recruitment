import React from 'react';
import { ArrowRight } from 'lucide-react';
import {
  CORE_VALUES,
  RECRUITER_TESTIMONIALS,
  TARGET_ROLES,
} from '../data/consultancyData';
import { EditorialImage } from '../components/EditorialImage';
import { EmmbrPage } from '../components/Header';

interface AboutPageProps {
  onNavigatePage: (page: EmmbrPage) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigatePage }) => {
  return (
    <div>
      {/* Dedicated Page Hero */}
      <section className="bg-[#121438] text-white pt-28 pb-16 lg:pt-36 lg:pb-24 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-sm font-medium text-[#FF6930] mb-4">
              Candidate Profile · Ready to Contribute
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.08]">
              Engineering reliable AI systems and web products teams rely on.
            </h1>
            <p className="mt-6 text-lg text-white/85 leading-relaxed">
              I combine clean full-stack TypeScript &amp; React engineering with practical
              AI integration—helping forward-thinking companies automate workflows, ship
              intelligent tools, and accelerate product delivery from week one.
            </p>
          </div>
        </div>
      </section>

      {/* Personal Story & Recruiter Highlights */}
      <section className="py-16 lg:py-24 bg-white border-b border-[#E5E5E5]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
            <div>
              <p className="text-sm font-medium text-[#FF6930] mb-2">
                Why Hire Me in the AI Era
              </p>
              <h2 className="text-3xl sm:text-4xl font-medium tracking-tight text-[#121438]">
                Built for speed, clean code, and real business impact.
              </h2>
              <p className="mt-5 text-base text-[#282828]/85 leading-relaxed">
                Most companies today face two urgent challenges: modernising web
                experiences for speed and usability, and safely adopting generative AI
                without brittle prototypes or security risks. My work sits right at that
                intersection.
              </p>
              <p className="mt-4 text-base text-[#282828]/85 leading-relaxed">
                Whether joining an existing engineering squad full-time or partnering with
                a client directly, I own problems end-to-end—from clarifying requirements
                and writing strict TypeScript/Python code to automated verification and
                clean deployment.
              </p>

              <div className="mt-6 pt-5 border-t border-[#E5E5E5]">
                <p className="text-xs font-semibold text-[#121438] mb-2">
                  Target Roles I Am Ready For Today
                </p>
                <p className="font-mono text-xs text-[#282828]/80 leading-relaxed">
                  {TARGET_ROLES.join(' · ')}
                </p>
              </div>
            </div>

            <div className="pt-6 border-t border-[#E5E5E5] flex flex-wrap items-center justify-between gap-4">
              <div className="text-sm text-[#282828]/75">
                <span className="font-semibold text-[#121438]">Availability</span>
                <span aria-hidden="true" className="mx-2">·</span>
                <span>Immediate Start · Full-Time, Contract &amp; Remote Ready</span>
              </div>
              <button
                type="button"
                onClick={() => onNavigatePage('contact')}
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold rounded-[40px] bg-[#121438] hover:bg-[#FF6930] text-white transition-colors cursor-pointer"
              >
                <span>Schedule Interview</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="h-80 lg:h-full min-h-[340px] rounded-2xl overflow-hidden border border-[#E5E5E5] bg-[#F5F5F5]">
              <EditorialImage
                src="/src/assets/images/portrait_engineer_hijab_1797401367095.jpg"
                alt="AI Systems and Full-Stack Software Engineer portrait"
                fallbackTitle="Rowshanara Akhter"
                fallbackSubtitle="AI Systems · Full-Stack Engineering"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Core Engineering Values */}
      <section className="py-16 lg:py-24 bg-[#F5F5F5] border-b border-[#E5E5E5]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-sm font-medium text-[#FF6930] mb-2">Work Ethic</p>
            <h2 className="text-3xl sm:text-4xl font-medium text-[#121438]">
              Engineering principles I bring to every team
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {CORE_VALUES.map((val) => (
              <article
                key={val.number}
                className="bg-white border border-[#E5E5E5] rounded-2xl p-6 flex flex-col justify-between"
              >
                <div>
                  <span className="font-mono text-xs font-medium text-[#FF6930] tabular-nums">
                    {val.number}
                  </span>
                  <h3 className="mt-3 text-lg font-semibold text-[#121438]">
                    {val.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-[#282828]/80 leading-relaxed">
                    {val.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Endorsements */}
      <section className="py-16 lg:py-24 bg-[#121438] text-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="pb-12 border-b border-white/15 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[#D9ABFF] mb-2">
                Hiring Manager &amp; Client Proof
              </p>
              <h2 className="text-3xl sm:text-4xl font-medium text-white">
                What technical leaders and clients say about working together.
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigatePage('skills')}
              className="px-7 py-3 text-sm font-semibold rounded-[40px] border border-[#FF6930] text-[#FF6930] hover:bg-[#FF6930] hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Inspect Full Skills Matrix
            </button>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
            {RECRUITER_TESTIMONIALS.slice(0, 3).map((item) => (
              <blockquote
                key={item.id}
                className="bg-white/5 border border-white/12 rounded-2xl p-7 flex flex-col justify-between"
              >
                <p className="text-sm text-white/90 leading-relaxed">
                  &ldquo;{item.quote}&rdquo;
                </p>
                <footer className="mt-6 pt-4 border-t border-white/12">
                  <p className="text-base font-medium text-white">{item.author}</p>
                  <p className="text-xs text-[#D9ABFF] mt-0.5">
                    {item.role} · {item.organization}
                  </p>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
