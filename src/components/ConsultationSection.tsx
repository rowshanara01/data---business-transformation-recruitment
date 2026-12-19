import React, { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { AudienceMode } from './PracticesSection';

interface ConsultationSectionProps {
  inquiryMode: AudienceMode;
  onChangeInquiryMode: (mode: AudienceMode) => void;
}

export const ConsultationSection: React.FC<ConsultationSectionProps> = ({
  inquiryMode,
  onChangeInquiryMode,
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [organization, setOrganization] = useState('');
  const [focusArea, setFocusArea] = useState('AI / LLM Systems Engineering');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Please enter your name.');
      return;
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!message.trim()) {
      setError('Please share details about the role or AI project.');
      return;
    }

    setError('');
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-16 lg:py-24 bg-[#F5F5F5] border-b border-[#E5E5E5]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-8">
            <div>
              <p className="text-sm font-medium text-[#FF6930] mb-3">
                Fast-Track Hiring &amp; Client Inquiries
              </p>
              <h2 className="text-3xl sm:text-4xl font-medium tracking-tight text-[#121438]">
                Ready to interview or build together.
              </h2>
              <p className="mt-4 text-base text-[#282828]/80 leading-relaxed">
                Recruiters and engineering managers can schedule an immediate intro
                call or technical interview. Founders and clients can request a tailored
                AI workflow or full-stack delivery proposal.
              </p>
            </div>

            <div className="pt-6 border-t border-[#E5E5E5] space-y-4 text-sm">
              <div>
                <h3 className="font-semibold text-[#121438]">Direct Availability</h3>
                <p className="mt-1 text-[#282828]/80 leading-relaxed">
                  Full-Time Roles · Contract Sprints · Remote Worldwide &amp; Hybrid
                </p>
              </div>

              <div className="flex flex-col gap-1 font-mono text-xs text-[#121438] tabular-nums">
                <span>Response Time: Same business day</span>
                <span>Email: rowshanaraakhter9@gmail.com</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 bg-white border border-[#E5E5E5] rounded-2xl p-6 sm:p-8 lg:p-10">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#E5E5E5]">
              <div
                role="tablist"
                aria-label="Contact pathway"
                className="inline-flex items-center p-1 bg-[#F5F5F5] border border-[#E5E5E5] rounded-[40px]"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={inquiryMode === 'employers'}
                  onClick={() => {
                    onChangeInquiryMode('employers');
                    setSubmitted(false);
                  }}
                  className={`px-5 py-2 text-xs sm:text-sm font-semibold rounded-[40px] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    inquiryMode === 'employers'
                      ? 'bg-[#FF6930] text-white'
                      : 'text-[#282828]/75 hover:text-[#121438]'
                  }`}
                >
                  Recruiter / Hiring Role
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={inquiryMode === 'clients'}
                  onClick={() => {
                    onChangeInquiryMode('clients');
                    setSubmitted(false);
                  }}
                  className={`px-5 py-2 text-xs sm:text-sm font-semibold rounded-[40px] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    inquiryMode === 'clients'
                      ? 'bg-[#121438] text-white'
                      : 'text-[#282828]/75 hover:text-[#121438]'
                  }`}
                >
                  Client AI Project
                </button>
              </div>
            </div>

            {submitted ? (
              <div className="py-10 space-y-4">
                <div className="inline-flex items-center gap-2.5 text-[#121438] font-semibold text-base">
                  <CheckCircle2 className="w-5 h-5 text-[#FF6930]" />
                  <span>
                    {inquiryMode === 'employers'
                      ? 'Interview / role inquiry received'
                      : 'AI project inquiry received'}
                  </span>
                </div>
                <p className="text-sm text-[#282828]/80 leading-relaxed max-w-lg">
                  Thank you, {name}. I will follow up at{' '}
                  <span className="text-[#121438]">{email}</span> today regarding{' '}
                  {focusArea}.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setMessage('');
                  }}
                  className="inline-flex items-center justify-center px-5 py-2.5 text-xs font-semibold text-[#121438] border border-[#E5E5E5] hover:border-[#121438] rounded-[40px] transition-colors cursor-pointer"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                {error && (
                  <p role="alert" className="text-xs font-medium text-[#FF6930]">
                    {error}
                  </p>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="consult-name" className="block text-xs font-medium text-[#121438] mb-1.5">
                      Your name
                    </label>
                    <input
                      id="consult-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Alex Mercer"
                      className="w-full h-11 px-3.5 text-sm bg-[#F5F5F5] border border-[#E5E5E5] rounded-lg text-[#282828] focus:outline-none focus:border-[#121438]"
                    />
                  </div>
                  <div>
                    <label htmlFor="consult-email" className="block text-xs font-medium text-[#121438] mb-1.5">
                      Work email
                    </label>
                    <input
                      id="consult-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="alex@company.com"
                      className="w-full h-11 px-3.5 text-sm bg-[#F5F5F5] border border-[#E5E5E5] rounded-lg text-[#282828] focus:outline-none focus:border-[#121438]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="consult-org" className="block text-xs font-medium text-[#121438] mb-1.5">
                      {inquiryMode === 'employers'
                        ? 'Company & Role Title'
                        : 'Company / Venture Name'}
                    </label>
                    <input
                      id="consult-org"
                      type="text"
                      value={organization}
                      onChange={(e) => setOrganization(e.target.value)}
                      placeholder={
                        inquiryMode === 'employers'
                          ? 'e.g. Acme AI · Senior Full-Stack'
                          : 'Your company name'
                      }
                      className="w-full h-11 px-3.5 text-sm bg-[#F5F5F5] border border-[#E5E5E5] rounded-lg text-[#282828] focus:outline-none focus:border-[#121438]"
                    />
                  </div>
                  <div>
                    <label htmlFor="consult-focus" className="block text-xs font-medium text-[#121438] mb-1.5">
                      Primary Focus
                    </label>
                    <select
                      id="consult-focus"
                      value={focusArea}
                      onChange={(e) => setFocusArea(e.target.value)}
                      className="w-full h-11 px-3.5 text-sm bg-[#F5F5F5] border border-[#E5E5E5] rounded-lg text-[#282828] focus:outline-none focus:border-[#121438] cursor-pointer"
                    >
                      <option value="AI / LLM Systems Engineering">
                        AI / LLM Systems Engineering
                      </option>
                      <option value="Full-Stack React & TypeScript">
                        Full-Stack React &amp; TypeScript
                      </option>
                      <option value="AI Workflow & Agent Automation">
                        AI Workflow &amp; Agent Automation
                      </option>
                      <option value="Enterprise RAG & Knowledge Copilot">
                        Enterprise RAG &amp; Knowledge Copilot
                      </option>
                      <option value="Cloud, APIs & Data Engineering">
                        Cloud, APIs &amp; Data Engineering
                      </option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="consult-message" className="block text-xs font-medium text-[#121438] mb-1.5">
                    {inquiryMode === 'employers'
                      ? 'Interview timing, role details, or tech stack'
                      : 'Tell me about the AI workflow or product you want to build'}
                  </label>
                  <textarea
                    id="consult-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={
                      inquiryMode === 'employers'
                        ? 'Share job link, interview availability, or team priorities...'
                        : 'Describe your manual bottleneck, target users, or timeline...'
                    }
                    className="w-full p-3.5 text-sm bg-[#F5F5F5] border border-[#E5E5E5] rounded-lg text-[#282828] focus:outline-none focus:border-[#121438]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full sm:w-auto px-8 py-3.5 text-sm font-semibold text-white bg-[#FF6930] hover:bg-[#121438] rounded-[40px] transition-colors cursor-pointer"
                >
                  {inquiryMode === 'employers'
                    ? 'Send Interview Invitation'
                    : 'Request AI Project Proposal'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
