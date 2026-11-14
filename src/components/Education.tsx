import React from 'react';
import { GraduationCap, Calendar, Award, BookOpen } from 'lucide-react';
import { SectionHeader } from './SectionHeader';
import { EDUCATION_ITEMS } from '../data/portfolioData';

export const Education: React.FC = () => {
  return (
    <section id="education" className="py-20 md:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <SectionHeader
          category="Academic Foundation"
          title="Education & Qualifications"
          subtitle="A consistent track record of academic excellence in artificial intelligence, mathematics, and science."
        />

        {/* Education Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {EDUCATION_ITEMS.map((item, index) => (
            <div
              key={index}
              className="premium-card rounded-2xl border border-light-border dark:border-dark-border bg-light-surface dark:bg-dark-surface p-6 sm:p-7 flex flex-col justify-between shadow-sm hover:border-accent/40 transition-all duration-300 relative group"
            >
              <div>
                {/* Header: Degree badge & Year */}
                <div className="flex items-center justify-between gap-2 mb-4 pb-3 border-b border-light-border dark:border-dark-border">
                  <span className="px-3 py-1 rounded-lg text-xs font-mono font-bold bg-accent/10 text-accent border border-accent/20">
                    {item.degree}
                  </span>
                  <span className="flex items-center gap-1 text-xs font-mono text-light-muted dark:text-dark-muted">
                    <Calendar size={12} />
                    {item.duration}
                  </span>
                </div>

                {/* Field & Institution */}
                <h3 className="text-lg font-bold text-light-text dark:text-dark-text tracking-tight mb-2 group-hover:text-accent transition-colors">
                  {item.field}
                </h3>
                <p className="text-xs sm:text-sm text-light-muted dark:text-dark-muted mb-4 leading-relaxed flex items-start gap-1.5">
                  <GraduationCap size={15} className="text-accent flex-shrink-0 mt-0.5" />
                  <span>{item.institution}</span>
                </p>

                {item.university && (
                  <p className="text-xs font-mono text-light-muted dark:text-dark-muted mb-4 flex items-center gap-1">
                    <BookOpen size={12} className="text-accent/70" />
                    <span>Affiliated to {item.university}</span>
                  </p>
                )}
              </div>

              {/* Score / Grade Highlight */}
              <div className="mt-4 pt-4 border-t border-light-border/60 dark:border-dark-border/60 flex items-center justify-between bg-light-bg/60 dark:bg-dark-bg/60 p-3 rounded-xl border border-light-border/40 dark:border-dark-border/40">
                <span className="text-xs font-mono text-light-muted dark:text-dark-muted flex items-center gap-1">
                  <Award size={13} className="text-accent" />
                  {item.scoreType}
                </span>
                <span className="text-sm font-extrabold font-mono text-accent">
                  {item.score}
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
