import React, { useEffect, useState } from 'react';
import { EditorialImage } from './EditorialImage';

interface HeroSectionProps {
  onHireMe: () => void;
  onExploreSkills: () => void;
}

const TYPED_PHRASES = [
  'AI Systems Engineer',
  'Full-Stack Developer',
  'Workflow Automator',
];

export const HeroSection: React.FC<HeroSectionProps> = ({
  onHireMe,
  onExploreSkills,
}) => {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState('AI Systems Engineer');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentPhrase = TYPED_PHRASES[phraseIndex];

    const timeout = window.setTimeout(
      () => {
        if (!isDeleting) {
          if (displayedText.length < currentPhrase.length) {
            setDisplayedText(currentPhrase.slice(0, displayedText.length + 1));
          } else {
            setTimeout(() => setIsDeleting(true), 1600);
          }
        } else {
          if (displayedText.length > 0) {
            setDisplayedText(currentPhrase.slice(0, displayedText.length - 1));
          } else {
            setIsDeleting(false);
            setPhraseIndex((prev) => (prev + 1) % TYPED_PHRASES.length);
          }
        }
      },
      isDeleting ? 45 : 85
    );

    return () => window.clearTimeout(timeout);
  }, [displayedText, isDeleting, phraseIndex]);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#121438]">
      {/* Full-Bleed Studio Background Image */}
      <EditorialImage
        src="/src/assets/images/hero_tech_studio_hijab_1797401364347.jpg"
        alt="Modern software engineering and AI workspace"
        fallbackTitle="Rowshanara"
        fallbackSubtitle="AI Systems & Full-Stack Engineering"
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Signature Midnight Blue Overlay (lighter at top so clear glass header refracts studio details) */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(180deg,rgba(18,20,56,0.38)_0%,rgba(18,20,56,0.72)_36%,rgba(18,20,56,0.82)_100%)]"
      />

      {/* Centered Recruiter-Focused Hero Copy & Dual Pill-Outlined CTAs */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 lg:px-8 pt-28 pb-16 text-center flex flex-col items-center">
        <p className="text-xs sm:text-sm font-medium text-[#D9ABFF] tracking-wide mb-4">
          Available Immediately · Full-Time, Contract &amp; AI Product Consulting
        </p>

        <h1 className="font-display text-white text-[clamp(2.35rem,5.2vw,4.15rem)] leading-[1.08] tracking-tight text-balance">
          <span className="block font-normal">Hire a Production-Ready</span>
          <span className="block font-bold text-[#FF6930] min-h-[1.15em]">
            {displayedText}
            <span
              aria-hidden="true"
              className="inline-block w-[3px] h-[0.85em] ml-1 align-middle bg-[#FF6930] opacity-80"
            />
          </span>
        </h1>

        <p className="mt-6 text-base sm:text-xl font-light text-white/90 leading-relaxed max-w-2xl">
          I build what modern companies and clients need most in the AI era:
          citation-verified RAG copilots, autonomous workflow agents, and fast
          React &amp; TypeScript web platforms—ready to deliver impact from day one.
        </p>

        {/* Signature Coral & Plum Pill-Outlined CTAs */}
        <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">
          <button
            type="button"
            onClick={onHireMe}
            className="w-full sm:w-auto px-8 py-3.5 text-sm font-semibold rounded-[40px] border border-[#FF6930] bg-[#FF6930]/15 text-white hover:bg-[#FF6930] transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer"
          >
            Hire Me / Schedule Interview
          </button>

          <button
            type="button"
            onClick={onExploreSkills}
            className="w-full sm:w-auto px-8 py-3.5 text-sm font-semibold rounded-[40px] border border-[#D9ABFF] text-[#D9ABFF] hover:bg-[#D9ABFF] hover:text-[#121438] transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer"
          >
            Explore AI Skills &amp; Services
          </button>
        </div>

        {/* Clean Unboxed Recruiter Quick-Scan Proof Strip */}
        <div className="mt-14 pt-8 border-t border-white/15 w-full grid grid-cols-2 lg:grid-cols-4 gap-6 text-left">
          <div>
            <p className="font-mono text-xs text-[#FF6930] tabular-nums">Target Roles</p>
            <p className="mt-1 text-sm font-medium text-white">
              AI Engineer · Full-Stack Dev
            </p>
          </div>
          <div>
            <p className="font-mono text-xs text-[#FF6930] tabular-nums">AI Era Stack</p>
            <p className="mt-1 text-sm font-medium text-white">
              RAG · AI Agents · Gemini / LLMs
            </p>
          </div>
          <div>
            <p className="font-mono text-xs text-[#FF6930] tabular-nums">Web &amp; Backend</p>
            <p className="mt-1 text-sm font-medium text-white">
              React · TypeScript · Node · Python
            </p>
          </div>
          <div>
            <p className="font-mono text-xs text-[#FF6930] tabular-nums">Availability</p>
            <p className="mt-1 text-sm font-medium text-white">
              Immediate · Remote / Hybrid
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
