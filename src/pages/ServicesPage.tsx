import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  AI_ERA_SERVICES,
  CLIENT_EXPECTATIONS,
  CORE_SKILL_GROUPS,
} from '../data/consultancyData';
import { EditorialImage } from '../components/EditorialImage';
import { EmmbrPage } from '../components/Header';

interface ServicesPageProps {
  onNavigatePage: (page: EmmbrPage) => void;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({ onNavigatePage }) => {
  const [selectedServiceIdx, setSelectedServiceIdx] = useState(0);
  const activeService = AI_ERA_SERVICES[selectedServiceIdx];

  return (
    <div>
      {/* Dedicated Services Hero */}
      <section className="bg-[#121438] text-white pt-28 pb-16 lg:pt-36 lg:pb-24 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <p className="text-sm font-medium text-[#FF6930] mb-4">
              High-Demand AI-Era Services
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.08]">
              The exact AI &amp; web services companies are hiring for right now.
            </h1>
            <p className="mt-6 text-lg text-white/85 leading-relaxed max-w-2xl">
              From private RAG knowledge copilots and automated workflow agents to
              production React &amp; TypeScript applications, I help teams turn AI hype
              into measurable time savings and reliable products.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigatePage('contact')}
                className="px-7 py-3.5 text-sm font-semibold rounded-[40px] bg-[#FF6930] hover:bg-white hover:text-[#121438] text-white transition-colors cursor-pointer"
              >
                Hire Me / Book Discovery Call
              </button>
              <button
                type="button"
                onClick={() => onNavigatePage('projects')}
                className="px-7 py-3.5 text-sm font-semibold rounded-[40px] border border-[#D9ABFF] text-[#D9ABFF] hover:bg-[#D9ABFF] hover:text-[#121438] transition-colors cursor-pointer"
              >
                View Delivered Projects
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="h-72 sm:h-80 rounded-2xl overflow-hidden border border-white/15 bg-white/5">
              <EditorialImage
                src="/src/assets/images/practice_collab_hijab_1797401366521.jpg"
                alt="AI and full-stack software engineering architecture collaboration"
                fallbackTitle="AI-Era Services"
                fallbackSubtitle="RAG · Agents · Full-Stack · Cloud"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Interactive AI Service Explorer */}
      <section className="py-16 lg:py-24 bg-white border-b border-[#E5E5E5]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-sm font-medium text-[#FF6930] mb-2">
              Service Blueprints
            </p>
            <h2 className="text-3xl sm:text-4xl font-medium text-[#121438]">
              Explore how each AI-era service delivers ROI
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 space-y-3">
              {AI_ERA_SERVICES.map((service, idx) => {
                const active = idx === selectedServiceIdx;
                return (
                  <button
                    key={service.number}
                    type="button"
                    onClick={() => setSelectedServiceIdx(idx)}
                    className={`w-full text-left p-5 rounded-xl border transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#121438] text-white border-[#121438]'
                        : 'bg-[#F5F5F5] text-[#121438] border-[#E5E5E5] hover:border-[#121438]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-mono text-[#FF6930] tabular-nums">
                        {service.number}
                      </span>
                      <span className={active ? 'text-[#D9ABFF]' : 'text-[#282828]/60'}>
                        {service.demandNote}
                      </span>
                    </div>
                    <h3 className="mt-1.5 text-lg font-medium">{service.title}</h3>
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-7 bg-[#F5F5F5] border border-[#E5E5E5] rounded-2xl p-8 lg:p-10">
              <span className="font-mono text-xs font-medium text-[#FF6930] tabular-nums">
                Service {activeService.number} · {activeService.demandNote}
              </span>
              <h3 className="mt-3 text-2xl sm:text-3xl font-medium text-[#121438]">
                {activeService.title}
              </h3>
              <p className="mt-4 text-base text-[#282828]/85 leading-relaxed">
                {activeService.summary}
              </p>

              <div className="mt-7 pt-6 border-t border-[#E5E5E5]">
                <h4 className="text-sm font-semibold text-[#121438] mb-3">
                  What Is Included &amp; Delivered
                </h4>
                <ul className="space-y-3 text-sm text-[#282828]/85">
                  {activeService.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span aria-hidden="true" className="text-[#FF6930] font-bold">
                        —
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8">
                <button
                  type="button"
                  onClick={() => onNavigatePage('contact')}
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold rounded-[40px] bg-[#FF6930] hover:bg-[#121438] text-white transition-colors cursor-pointer"
                >
                  <span>Discuss {activeService.title}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Client Delivery Guarantees + Core Technical Pillars */}
      <section className="py-16 lg:py-24 bg-[#F5F5F5] border-b border-[#E5E5E5]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 space-y-16">
          <div>
            <h2 className="text-3xl font-medium text-[#121438] mb-8">
              How I Deliver for Companies &amp; Clients
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {CLIENT_EXPECTATIONS.map((item) => (
                <article
                  key={item.number}
                  className="bg-white border border-[#E5E5E5] rounded-2xl p-6"
                >
                  <span className="font-mono text-xs text-[#FF6930] tabular-nums">
                    {item.number}
                  </span>
                  <h3 className="mt-3 text-lg font-medium text-[#121438]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-[#282828]/80 leading-relaxed">
                    {item.description}
                  </p>
                </article>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-3xl font-medium text-[#121438] mb-8">
              Underlying Engineering Capabilities
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {CORE_SKILL_GROUPS.map((group) => (
                <div
                  key={group.number}
                  className="bg-white border border-[#E5E5E5] rounded-2xl p-7"
                >
                  <span className="font-mono text-xs text-[#FF6930] tabular-nums">
                    {group.number}
                  </span>
                  <h3 className="mt-2 text-xl font-medium text-[#121438]">
                    {group.title}
                  </h3>
                  <p className="mt-3 text-sm text-[#282828]/80 leading-relaxed">
                    {group.summary}
                  </p>
                  <p className="mt-4 pt-3 border-t border-[#E5E5E5] font-mono text-xs text-[#121438]">
                    {group.technologies.join(' · ')}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
