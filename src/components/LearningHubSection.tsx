import React, { useEffect, useState } from 'react';
import { ArrowUpRight, CheckCircle2, Pause, Play, X } from 'lucide-react';
import {
  LEARNING_ARTICLES,
  LearningArticle,
  WALKTHROUGH_SESSIONS,
} from '../data/consultancyData';
import { EditorialImage } from './EditorialImage';

function formatTime(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export const LearningHubSection: React.FC = () => {
  const [activeSessionIdx, setActiveSessionIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [elapsedSeconds, setElapsedSeconds] = useState(65);

  const [activeArticle, setActiveArticle] = useState<LearningArticle | null>(null);
  const [interviewModalOpen, setInterviewModalOpen] = useState(false);
  const [recruiterName, setRecruiterName] = useState('');
  const [recruiterEmail, setRecruiterEmail] = useState('');
  const [roleTitle, setRoleTitle] = useState('');
  const [formError, setFormError] = useState('');
  const [formConfirmed, setFormConfirmed] = useState(false);

  const activeSession = WALKTHROUGH_SESSIONS[activeSessionIdx];

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setElapsedSeconds((prev) => {
        if (prev + 1 >= activeSession.durationSeconds) {
          setIsPlaying(false);
          return 0;
        }
        return prev + 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [isPlaying, activeSession.durationSeconds]);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveArticle(null);
        setInterviewModalOpen(false);
      }
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, []);

  const handleSelectSession = (idx: number) => {
    setActiveSessionIdx(idx);
    setElapsedSeconds(0);
    setIsPlaying(true);
  };

  const handleInterviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!recruiterName.trim()) {
      setFormError('Please enter your name.');
      return;
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(recruiterEmail.trim())) {
      setFormError('Please enter a valid work email.');
      return;
    }
    setFormError('');
    setFormConfirmed(true);
  };

  return (
    <section
      id="insights"
      className="py-16 lg:py-24 bg-[#121438] text-white tracking-[0.01em]"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-white/15">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#FF6930] mb-3">
              Architecture Walkthroughs &amp; Technical Playbooks
            </p>
            <h2 className="text-3xl sm:text-4xl font-medium tracking-tight text-white">
              Technical depth recruiters &amp; engineering leads can verify fast.
            </h2>
          </div>
          <p className="text-sm text-white/75 max-w-sm">
            Audio system breakdowns, AI implementation playbooks, and a 1-click
            recruiter fast-track request.
          </p>
        </div>

        {/* Row 1: Architecture Walkthrough Player + Recruiter Fast-Track Card */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-7 bg-white/5 border border-white/15 rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
                <div className="sm:col-span-5 h-44 sm:h-40 rounded-xl overflow-hidden border border-white/10 bg-[#121438]">
                  <EditorialImage
                    src="/src/assets/images/podcast_studio_hijab_1797401366796.jpg"
                    alt="Technical architecture briefing studio"
                    fallbackTitle="Architecture Briefings"
                    fallbackSubtitle="AI & Full-Stack Walkthroughs"
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="sm:col-span-7">
                  <p className="text-xs font-medium text-[#FF6930]">
                    {activeSession.sessionNumber}
                  </p>
                  <h3 className="mt-2 text-xl sm:text-2xl font-medium text-white leading-snug">
                    {activeSession.title}
                  </h3>
                  <p className="mt-2 text-xs text-[#D9ABFF]">
                    {activeSession.topic}
                  </p>
                </div>
              </div>

              <p className="mt-5 text-sm text-white/80 leading-relaxed">
                {activeSession.summary}
              </p>

              <div className="mt-6 pt-5 border-t border-white/15">
                <div className="flex items-center gap-4">
                  <button
                    type="button"
                    onClick={() => setIsPlaying((p) => !p)}
                    aria-label={isPlaying ? 'Pause walkthrough' : 'Play walkthrough'}
                    className="w-11 h-11 rounded-full bg-[#FF6930] hover:bg-white hover:text-[#121438] text-white inline-flex items-center justify-center shrink-0 transition-colors cursor-pointer"
                  >
                    {isPlaying ? (
                      <Pause className="w-4 h-4" />
                    ) : (
                      <Play className="w-4 h-4 ml-0.5" />
                    )}
                  </button>

                  <div className="flex-1 space-y-1.5">
                    <input
                      type="range"
                      min={0}
                      max={activeSession.durationSeconds}
                      value={elapsedSeconds}
                      onChange={(e) => setElapsedSeconds(Number(e.target.value))}
                      aria-label="Walkthrough playback progress"
                      className="w-full accent-[#FF6930] cursor-pointer"
                    />
                    <div className="flex items-center justify-between font-mono text-xs text-white/70 tabular-nums">
                      <span>{formatTime(elapsedSeconds)}</span>
                      <span>{activeSession.durationLabel}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-white/15 space-y-2">
              <p className="text-xs font-medium text-white/70">Select Technical Topic</p>
              <div className="grid grid-cols-1 gap-2">
                {WALKTHROUGH_SESSIONS.map((session, idx) => {
                  const selected = idx === activeSessionIdx;
                  return (
                    <button
                      key={session.id}
                      type="button"
                      onClick={() => handleSelectSession(idx)}
                      className={`w-full text-left px-3.5 py-2.5 rounded-lg border text-xs transition-colors flex items-center justify-between gap-3 cursor-pointer ${
                        selected
                          ? 'bg-white/15 border-[#FF6930] text-white'
                          : 'bg-transparent border-white/10 text-white/75 hover:text-white hover:border-white/25'
                      }`}
                    >
                      <span className="truncate font-medium">{session.title}</span>
                      <span className="font-mono shrink-0 tabular-nums">
                        {session.durationLabel}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Recruiter Fast-Track Card */}
          <div className="lg:col-span-5 bg-white/5 border border-white/15 rounded-2xl overflow-hidden flex flex-col justify-between">
            <div className="h-56 sm:h-64 bg-[#121438]">
              <EditorialImage
                src="/src/assets/images/leadership_summit_hijab_1797401364693.jpg"
                alt="Collaborative technical leadership discussion"
                fallbackTitle="Recruiter Fast-Track"
                fallbackSubtitle="Ready for Technical & Culture Interviews"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
              <div>
                <p className="text-xs font-medium text-[#D9ABFF]">
                  Recruiter Fast-Track · Open for Immediate Interviews
                </p>
                <h3 className="mt-2 text-2xl font-medium text-white">
                  Request Resume &amp; Book 15-Min Intro Call
                </h3>
                <p className="mt-3 text-sm text-white/80 leading-relaxed">
                  Hiring for an AI Application Engineer, Full-Stack Developer, or
                  Automation Specialist? Request my latest tailored resume PDF or book
                  an interview slot in seconds.
                </p>
              </div>

              <div className="mt-6 pt-5 border-t border-white/15">
                <button
                  type="button"
                  onClick={() => {
                    setFormConfirmed(false);
                    setFormError('');
                    setInterviewModalOpen(true);
                  }}
                  className="w-full py-3 px-5 text-sm font-semibold rounded-[40px] border border-[#D9ABFF] text-[#D9ABFF] hover:bg-[#D9ABFF] hover:text-[#121438] transition-colors cursor-pointer"
                >
                  Request Resume / Fast-Track Interview
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Row 2: AI & Engineering Playbooks */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          {LEARNING_ARTICLES.map((article) => (
            <article
              key={article.id}
              onClick={() => setActiveArticle(article)}
              className="group bg-white/5 border border-white/15 hover:border-[#FF6930] rounded-2xl p-6 flex flex-col justify-between transition-colors cursor-pointer"
            >
              <div>
                <div className="flex items-center gap-2 text-xs text-white/70">
                  <span className="text-[#FF6930] font-medium">{article.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{article.readTime}</span>
                </div>

                <h3 className="mt-3 text-lg font-medium text-white group-hover:text-[#FF6930] transition-colors">
                  {article.title}
                </h3>

                <p className="mt-2.5 text-sm text-white/75 leading-relaxed">
                  {article.excerpt}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-white/15 flex items-center justify-between gap-3">
                <span className="text-xs text-white/60 truncate">
                  {article.publishedDate}
                </span>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveArticle(article);
                  }}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-white group-hover:text-[#FF6930] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Read playbook</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Article Reader Modal */}
      {activeArticle && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#121438]/75 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="article-modal-title"
          onClick={() => setActiveArticle(null)}
        >
          <div
            className="w-full max-w-2xl max-h-[88vh] overflow-y-auto bg-white text-[#282828] rounded-2xl border border-[#E5E5E5] p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 pb-5 border-b border-[#E5E5E5]">
              <div>
                <p className="text-xs font-medium text-[#FF6930]">
                  {activeArticle.category} · {activeArticle.readTime}
                </p>
                <h3
                  id="article-modal-title"
                  className="mt-2 text-2xl sm:text-3xl font-medium tracking-tight text-[#121438]"
                >
                  {activeArticle.title}
                </h3>
                <p className="mt-2 text-xs text-[#282828]/70">By {activeArticle.author}</p>
              </div>

              <button
                type="button"
                onClick={() => setActiveArticle(null)}
                aria-label="Close article"
                className="w-10 h-10 inline-flex items-center justify-center rounded-lg border border-[#E5E5E5] text-[#121438] hover:bg-[#F5F5F5] shrink-0 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="mt-6 space-y-6">
              {activeArticle.sections.map((section) => (
                <div key={section.heading}>
                  <h4 className="text-lg font-medium text-[#121438]">
                    {section.heading}
                  </h4>
                  <p className="mt-2 text-sm sm:text-base text-[#282828]/80 leading-relaxed">
                    {section.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Recruiter Fast-Track Interview Modal */}
      {interviewModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#121438]/75 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="interview-modal-title"
          onClick={() => setInterviewModalOpen(false)}
        >
          <div
            className="w-full max-w-md bg-white text-[#282828] rounded-2xl border border-[#E5E5E5] p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#E5E5E5]">
              <div>
                <p className="text-xs font-medium text-[#FF6930]">
                  Recruiter Fast-Track · Rowshanara Portfolio
                </p>
                <h3
                  id="interview-modal-title"
                  className="mt-1 text-xl font-medium text-[#121438]"
                >
                  Request Resume &amp; Interview
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setInterviewModalOpen(false)}
                aria-label="Close interview request dialog"
                className="w-9 h-9 inline-flex items-center justify-center rounded-lg border border-[#E5E5E5] text-[#121438] hover:bg-[#F5F5F5] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {formConfirmed ? (
              <div className="mt-6 space-y-3">
                <div className="inline-flex items-center gap-2 text-[#121438] font-semibold text-sm">
                  <CheckCircle2 className="w-5 h-5 text-[#FF6930]" />
                  <span>Interview &amp; resume request received</span>
                </div>
                <p className="text-sm text-[#282828]/80">
                  Thank you, {recruiterName}. I will reply directly to{' '}
                  {recruiterEmail} within a few hours with my updated resume and open
                  calendar slots.
                </p>
                <button
                  type="button"
                  onClick={() => setInterviewModalOpen(false)}
                  className="mt-2 w-full py-2.5 px-4 text-sm font-semibold text-white bg-[#121438] rounded-[40px] cursor-pointer"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleInterviewSubmit} noValidate className="mt-5 space-y-4">
                {formError && (
                  <p role="alert" className="text-xs font-medium text-[#FF6930]">
                    {formError}
                  </p>
                )}
                <div>
                  <label htmlFor="rec-name" className="block text-xs font-medium text-[#121438] mb-1.5">
                    Your name
                  </label>
                  <input
                    id="rec-name"
                    type="text"
                    value={recruiterName}
                    onChange={(e) => setRecruiterName(e.target.value)}
                    placeholder="e.g. Sarah Mitchell"
                    className="w-full h-11 px-3.5 text-sm bg-[#F5F5F5] border border-[#E5E5E5] rounded-lg text-[#282828] focus:outline-none focus:border-[#121438]"
                  />
                </div>
                <div>
                  <label htmlFor="rec-email" className="block text-xs font-medium text-[#121438] mb-1.5">
                    Work email address
                  </label>
                  <input
                    id="rec-email"
                    type="email"
                    value={recruiterEmail}
                    onChange={(e) => setRecruiterEmail(e.target.value)}
                    placeholder="sarah@company.com"
                    className="w-full h-11 px-3.5 text-sm bg-[#F5F5F5] border border-[#E5E5E5] rounded-lg text-[#282828] focus:outline-none focus:border-[#121438]"
                  />
                </div>
                <div>
                  <label htmlFor="rec-role" className="block text-xs font-medium text-[#121438] mb-1.5">
                    Role / Company (optional)
                  </label>
                  <input
                    id="rec-role"
                    type="text"
                    value={roleTitle}
                    onChange={(e) => setRoleTitle(e.target.value)}
                    placeholder="AI Engineer / Full-Stack Role"
                    className="w-full h-11 px-3.5 text-sm bg-[#F5F5F5] border border-[#E5E5E5] rounded-lg text-[#282828] focus:outline-none focus:border-[#121438]"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-3 px-4 text-sm font-semibold text-white bg-[#FF6930] hover:bg-[#121438] rounded-[40px] transition-colors cursor-pointer"
                >
                  Send Fast-Track Request
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </section>
  );
};
