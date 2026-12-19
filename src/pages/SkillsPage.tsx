import React, { useState } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import {
  CORE_SKILL_GROUPS,
  RECRUITER_EXPECTATIONS,
  SkillDomain,
  TARGET_ROLES,
} from '../data/consultancyData';
import { EmmbrPage } from '../components/Header';

interface SkillsPageProps {
  onNavigatePage: (page: EmmbrPage) => void;
}

const DOMAIN_FILTERS: ('All' | SkillDomain)[] = [
  'All',
  'AI & LLM Systems',
  'Full-Stack Engineering',
  'Workflow Automation',
  'Cloud & Data Platforms',
];

export const SkillsPage: React.FC<SkillsPageProps> = ({ onNavigatePage }) => {
  const [selectedDomain, setSelectedDomain] = useState<'All' | SkillDomain>('All');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [roleType, setRoleType] = useState('AI / LLM Application Engineer');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const visibleSkillGroups =
    selectedDomain === 'All'
      ? CORE_SKILL_GROUPS
      : CORE_SKILL_GROUPS.filter((g) => g.domain === selectedDomain);

  const handleRecruiterRequest = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Please enter your name.');
      return;
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.trim())) {
      setError('Please enter a valid work email address.');
      return;
    }
    if (!notes.trim()) {
      setError('Please share a quick note on the role or interview timeline.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <div>
      {/* Dedicated Skills Hero */}
      <section className="bg-[#121438] text-white pt-28 pb-16 lg:pt-36 lg:pb-24 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-sm font-medium text-[#D9ABFF] mb-4">
              Technical Skills Matrix · Ready for Immediate Deployment
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.08]">
              Full-stack craft built for the AI era.
            </h1>
            <p className="mt-6 text-lg text-white/85 leading-relaxed">
              Every skill here is backed by shipped applications—combining modern
              React, TypeScript, Node.js, and Python with production RAG pipelines,
              structured AI agents, and cloud automation.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigatePage('projects')}
                className="inline-flex items-center gap-2 px-7 py-3.5 text-sm font-semibold rounded-[40px] border border-[#FF6930] bg-[#FF6930] text-white hover:bg-white hover:text-[#121438] hover:border-white transition-colors cursor-pointer"
              >
                <span>See Projects Using These Skills</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigatePage('contact')}
                className="px-7 py-3.5 text-sm font-semibold rounded-[40px] border border-[#D9ABFF] text-[#D9ABFF] hover:bg-[#D9ABFF] hover:text-[#121438] transition-colors cursor-pointer"
              >
                Schedule Technical Interview
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Filterable Skill Pillars */}
      <section className="py-16 lg:py-24 bg-white border-b border-[#E5E5E5]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#E5E5E5]">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[#FF6930] mb-2">
                Verified Tech Stack
              </p>
              <h2 className="text-3xl sm:text-4xl font-medium text-[#121438]">
                Skills &amp; Production Capabilities
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {DOMAIN_FILTERS.map((domain) => (
                <button
                  key={domain}
                  type="button"
                  onClick={() => setSelectedDomain(domain)}
                  className={`px-4 py-1.5 text-xs font-semibold rounded-[40px] border transition-colors cursor-pointer ${
                    selectedDomain === domain
                      ? 'bg-[#121438] text-white border-[#121438]'
                      : 'bg-[#F5F5F5] text-[#282828]/80 border-[#E5E5E5] hover:border-[#121438]'
                  }`}
                >
                  {domain}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
            {visibleSkillGroups.map((group) => (
              <article
                key={group.number}
                className="bg-[#F5F5F5] border border-[#E5E5E5] rounded-2xl p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 text-xs">
                    <span className="font-mono font-medium text-[#FF6930] tabular-nums">
                      {group.number} · {group.domain}
                    </span>
                    <span className="text-[#282828]/65">{group.readinessLabel}</span>
                  </div>
                  <h3 className="mt-3 text-2xl font-medium text-[#121438]">
                    {group.title}
                  </h3>
                  <p className="mt-3 text-sm text-[#282828]/85 leading-relaxed">
                    {group.summary}
                  </p>

                  <div className="mt-5 pt-4 border-t border-[#E5E5E5]">
                    <p className="text-xs font-semibold text-[#121438] mb-2">
                      Core Tools &amp; Frameworks
                    </p>
                    <p className="font-mono text-xs text-[#121438] leading-relaxed">
                      {group.technologies.join(' · ')}
                    </p>
                  </div>

                  <ul className="mt-5 pt-4 border-t border-[#E5E5E5] space-y-2 text-xs text-[#282828]/80">
                    {group.outcomes.map((outcome) => (
                      <li key={outcome}>— {outcome}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Why Teams Hire Me + Quick Recruiter Interview Form */}
      <section className="py-16 lg:py-24 bg-[#F5F5F5]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-sm font-medium text-[#FF6930] mb-2">
                Recruiter Fast-Track
              </p>
              <h2 className="text-3xl font-medium text-[#121438]">
                Built to pass technical screens and accelerate your roadmap.
              </h2>
            </div>

            <div className="space-y-4">
              {RECRUITER_EXPECTATIONS.map((item) => (
                <div
                  key={item.number}
                  className="bg-white border border-[#E5E5E5] rounded-2xl p-5"
                >
                  <span className="font-mono text-xs text-[#FF6930] tabular-nums">
                    {item.number}
                  </span>
                  <h3 className="mt-1.5 text-base font-semibold text-[#121438]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs text-[#282828]/80 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7 bg-white border border-[#E5E5E5] rounded-2xl p-7 lg:p-10">
            <h3 className="text-2xl font-medium text-[#121438]">
              Fast-Track Interview &amp; Resume Request
            </h3>
            <p className="mt-2 text-sm text-[#282828]/75">
              Hiring for one of these roles? Send your job spec or preferred time and
              I will reply with my tailored resume and immediate availability.
            </p>

            {submitted ? (
              <div className="mt-8 p-6 bg-[#F5F5F5] border border-[#E5E5E5] rounded-xl space-y-3">
                <div className="inline-flex items-center gap-2 text-[#121438] font-semibold">
                  <CheckCircle2 className="w-5 h-5 text-[#FF6930]" />
                  <span>Interview request received</span>
                </div>
                <p className="text-sm text-[#282828]/80">
                  Thank you, {name}. I will email my resume for the {roleType} role to{' '}
                  {email} today.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setNotes('');
                  }}
                  className="px-5 py-2 text-xs font-semibold rounded-[40px] border border-[#121438] text-[#121438] cursor-pointer"
                >
                  Submit another role
                </button>
              </div>
            ) : (
              <form onSubmit={handleRecruiterRequest} noValidate className="mt-6 space-y-4">
                {error && (
                  <p role="alert" className="text-xs font-medium text-[#FF6930]">
                    {error}
                  </p>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="sk-name" className="block text-xs font-medium text-[#121438] mb-1.5">
                      Recruiter / Manager Name
                    </label>
                    <input
                      id="sk-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Jordan Patel"
                      className="w-full h-11 px-3.5 text-sm bg-[#F5F5F5] border border-[#E5E5E5] rounded-lg focus:outline-none focus:border-[#121438]"
                    />
                  </div>
                  <div>
                    <label htmlFor="sk-email" className="block text-xs font-medium text-[#121438] mb-1.5">
                      Work Email
                    </label>
                    <input
                      id="sk-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="jordan@company.com"
                      className="w-full h-11 px-3.5 text-sm bg-[#F5F5F5] border border-[#E5E5E5] rounded-lg focus:outline-none focus:border-[#121438]"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="sk-role" className="block text-xs font-medium text-[#121438] mb-1.5">
                    Target Role
                  </label>
                  <select
                    id="sk-role"
                    value={roleType}
                    onChange={(e) => setRoleType(e.target.value)}
                    className="w-full h-11 px-3.5 text-sm bg-[#F5F5F5] border border-[#E5E5E5] rounded-lg focus:outline-none focus:border-[#121438] cursor-pointer"
                  >
                    {TARGET_ROLES.map((role) => (
                      <option key={role} value={role}>
                        {role}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="sk-notes" className="block text-xs font-medium text-[#121438] mb-1.5">
                    Role Details or Preferred Interview Window
                  </label>
                  <textarea
                    id="sk-notes"
                    rows={4}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Share key stack requirements, remote/hybrid setup, or interview link..."
                    className="w-full p-3.5 text-sm bg-[#F5F5F5] border border-[#E5E5E5] rounded-lg focus:outline-none focus:border-[#121438]"
                  />
                </div>

                <button
                  type="submit"
                  className="px-8 py-3.5 text-sm font-semibold rounded-[40px] bg-[#121438] hover:bg-[#FF6930] text-white transition-colors cursor-pointer"
                >
                  Request Resume &amp; Schedule Call
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};
