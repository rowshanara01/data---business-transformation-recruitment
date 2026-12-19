import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Pause, Play, X } from 'lucide-react';
import {
  LEARNING_ARTICLES,
  LearningArticle,
  WALKTHROUGH_SESSIONS,
} from '../data/consultancyData';
import { EditorialImage } from '../components/EditorialImage';

function formatTime(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export const LearningPage: React.FC = () => {
  const [activeSessionIdx, setActiveSessionIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [elapsedSeconds, setElapsedSeconds] = useState(65);
  const [activeArticle, setActiveArticle] = useState<LearningArticle | null>(null);
  const [articleFilter, setArticleFilter] = useState<string>('All');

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
      if (e.key === 'Escape') setActiveArticle(null);
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, []);

  const filteredArticles =
    articleFilter === 'All'
      ? LEARNING_ARTICLES
      : LEARNING_ARTICLES.filter((a) => a.category.includes(articleFilter));

  return (
    <div>
      {/* Dedicated Learning Hero */}
      <section className="bg-[#121438] text-white pt-28 pb-16 lg:pt-36 lg:pb-24 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-sm font-medium text-[#FF6930] mb-4">
              Technical Playbooks &amp; Architecture Briefings
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.08]">
              Deep-dives on AI systems &amp; modern engineering.
            </h1>
            <p className="mt-6 text-lg text-white/85 leading-relaxed">
              Practical implementation notes, architecture walkthroughs, and engineering
              standards demonstrating how I solve hard problems in production.
            </p>
          </div>
        </div>
      </section>

      {/* Walkthrough Player Section */}
      <section className="py-16 lg:py-20 bg-[#121438] text-white border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="bg-white/5 border border-white/15 rounded-2xl p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5">
              <div className="h-64 rounded-xl overflow-hidden border border-white/10">
                <EditorialImage
                  src="/src/assets/images/podcast_studio_hijab_1797401366796.jpg"
                  alt="Technical architecture briefing studio"
                  fallbackTitle="Architecture Briefings"
                  fallbackSubtitle="AI & Full-Stack Walkthroughs"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-5">
              <p className="text-xs font-medium text-[#FF6930]">
                {activeSession.sessionNumber}
              </p>
              <h2 className="text-2xl sm:text-3xl font-medium text-white">
                {activeSession.title}
              </h2>
              <p className="text-sm text-[#D9ABFF]">{activeSession.topic}</p>
              <p className="text-sm text-white/80 leading-relaxed">
                {activeSession.summary}
              </p>

              <div className="pt-2 flex items-center gap-4">
                <button
                  type="button"
                  onClick={() => setIsPlaying((p) => !p)}
                  aria-label={isPlaying ? 'Pause walkthrough' : 'Play walkthrough'}
                  className="w-12 h-12 rounded-full bg-[#FF6930] hover:bg-white hover:text-[#121438] text-white inline-flex items-center justify-center shrink-0 transition-colors cursor-pointer"
                >
                  {isPlaying ? (
                    <Pause className="w-5 h-5" />
                  ) : (
                    <Play className="w-5 h-5 ml-0.5" />
                  )}
                </button>

                <div className="flex-1 space-y-1.5">
                  <input
                    type="range"
                    min={0}
                    max={activeSession.durationSeconds}
                    value={elapsedSeconds}
                    onChange={(e) => setElapsedSeconds(Number(e.target.value))}
                    aria-label="Playback position"
                    className="w-full accent-[#FF6930] cursor-pointer"
                  />
                  <div className="flex items-center justify-between font-mono text-xs text-white/70 tabular-nums">
                    <span>{formatTime(elapsedSeconds)}</span>
                    <span>{activeSession.durationLabel}</span>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-white/15 grid grid-cols-1 sm:grid-cols-3 gap-2">
                {WALKTHROUGH_SESSIONS.map((session, idx) => (
                  <button
                    key={session.id}
                    type="button"
                    onClick={() => {
                      setActiveSessionIdx(idx);
                      setElapsedSeconds(0);
                      setIsPlaying(true);
                    }}
                    className={`text-left px-3 py-2.5 rounded-lg border text-xs transition-colors cursor-pointer ${
                      idx === activeSessionIdx
                        ? 'bg-white/15 border-[#FF6930] text-white'
                        : 'border-white/10 text-white/75 hover:border-white/30'
                    }`}
                  >
                    <div className="font-mono text-[11px] text-[#FF6930]">
                      {session.durationLabel}
                    </div>
                    <div className="truncate font-medium mt-0.5">{session.topic}</div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Playbooks & Technical Guides */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-8 border-b border-[#E5E5E5]">
            <div>
              <h2 className="text-3xl font-medium text-[#121438]">
                AI &amp; Engineering Playbooks
              </h2>
              <p className="mt-2 text-sm text-[#282828]/75">
                Architecture notes on RAG reliability, workflow automation ROI, and
                TypeScript craftsmanship.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {['All', 'AI Engineering', 'Client Solutions', 'Full-Stack'].map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setArticleFilter(tab)}
                  className={`px-4 py-1.5 text-xs font-semibold rounded-[40px] border transition-colors cursor-pointer ${
                    articleFilter === tab
                      ? 'bg-[#121438] text-white border-[#121438]'
                      : 'bg-[#F5F5F5] text-[#282828]/80 border-[#E5E5E5] hover:border-[#121438]'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {filteredArticles.map((article) => (
              <article
                key={article.id}
                onClick={() => setActiveArticle(article)}
                className="group bg-[#F5F5F5] border border-[#E5E5E5] hover:border-[#121438] rounded-2xl p-6 flex flex-col justify-between transition-colors cursor-pointer"
              >
                <div>
                  <div className="text-xs text-[#282828]/70">
                    <span className="text-[#FF6930] font-medium">
                      {article.category}
                    </span>
                    <span aria-hidden="true" className="mx-2">·</span>
                    <span>{article.readTime}</span>
                  </div>
                  <h3 className="mt-3 text-xl font-medium text-[#121438] group-hover:text-[#FF6930] transition-colors">
                    {article.title}
                  </h3>
                  <p className="mt-3 text-sm text-[#282828]/80 leading-relaxed">
                    {article.excerpt}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#E5E5E5] flex items-center justify-between text-xs font-semibold text-[#121438]">
                  <span>{article.publishedDate}</span>
                  <span className="inline-flex items-center gap-1 group-hover:text-[#FF6930]">
                    Read playbook <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {activeArticle && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#121438]/75 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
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
                <h3 className="mt-2 text-2xl sm:text-3xl font-medium text-[#121438]">
                  {activeArticle.title}
                </h3>
                <p className="mt-2 text-xs text-[#282828]/70">
                  By {activeArticle.author}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveArticle(null)}
                aria-label="Close article"
                className="w-10 h-10 inline-flex items-center justify-center rounded-lg border border-[#E5E5E5] hover:bg-[#F5F5F5] cursor-pointer"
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
    </div>
  );
};
