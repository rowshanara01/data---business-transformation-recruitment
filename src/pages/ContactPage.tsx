import React from 'react';
import { ConsultationSection } from '../components/ConsultationSection';
import { AudienceMode } from '../components/PracticesSection';

interface ContactPageProps {
  inquiryMode: AudienceMode;
  onChangeInquiryMode: (mode: AudienceMode) => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({
  inquiryMode,
  onChangeInquiryMode,
}) => {
  return (
    <div>
      <section className="bg-[#121438] text-white pt-28 pb-16 lg:pt-32 lg:pb-20 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-sm font-medium text-[#FF6930] mb-4">
              Direct Interview &amp; Project Inquiry
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight leading-[1.08]">
              Let&rsquo;s schedule an interview or build your next AI product.
            </h1>
            <p className="mt-5 text-lg text-white/85 leading-relaxed">
              Open to Full-Time Roles, Contract Sprints &amp; Remote / Hybrid Teams ·
              rowshanaraakhter9@gmail.com
            </p>
          </div>
        </div>
      </section>

      <ConsultationSection
        inquiryMode={inquiryMode}
        onChangeInquiryMode={onChangeInquiryMode}
      />
    </div>
  );
};
