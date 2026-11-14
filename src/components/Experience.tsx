import React from 'react';
import { Briefcase, Calendar, CheckCircle2, Clock, MapPin } from 'lucide-react';
import { SectionHeader } from './SectionHeader';
import { EXPERIENCES } from '../data/portfolioData';

export const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-20 md:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <SectionHeader
          category="Experience"
          title="Internships & Practical Training"
          subtitle="Industry exposure and practical application in artificial intelligence and data science environments."
        />

        {/* Compact, Elegant Vertical Timeline */}
        <div className="max-w-3xl mx-auto relative pl-6 sm:pl-8 border-l-2 border-light-border dark:border-dark-border space-y-10 sm:space-y-12">
          {EXPERIENCES.map((exp, index) => (
            <div key={index} className="relative group">
              
              {/* Timeline Node Indicator */}
              <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-6 h-6 sm:w-7 sm:h-7 rounded-full border-2 border-accent bg-light-surface dark:bg-dark-surface flex items-center justify-center text-accent shadow-sm group-hover:scale-110 transition-transform">
                <Briefcase size={12} className="sm:size-[14px]" />
              </div>

              {/* Experience Card */}
              <div className="rounded-2xl border border-light-border dark:border-dark-border bg-light-surface dark:bg-dark-surface p-6 shadow-sm hover:border-accent/40 transition-all duration-300">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                  <div>
                    <h3 className="text-xl font-bold text-light-text dark:text-dark-text tracking-tight">
                      {exp.company}
                    </h3>
                    <p className="text-sm font-semibold text-accent font-mono mt-0.5">
                      {exp.position}
                    </p>
                  </div>
                  
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono bg-light-bg dark:bg-dark-bg border border-light-border dark:border-dark-border text-light-muted dark:text-dark-muted self-start sm:self-auto">
                    {exp.isDateVerified ? (
                      <>
                        <Calendar size={13} className="text-accent" />
                        <span>{exp.duration}</span>
                      </>
                    ) : (
                      <>
                        <Clock size={13} className="text-amber-500" />
                        <span>Dates Pending Verification</span>
                      </>
                    )}
                  </div>
                </div>

                {/* Metadata & Status */}
                <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-light-muted dark:text-dark-muted pt-2 border-t border-light-border/60 dark:border-dark-border/60">
                  <span className="flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent"></span>
                    {exp.type}
                  </span>
                  {exp.location && (
                    <span className="flex items-center gap-1">
                      <MapPin size={12} />
                      {exp.location}
                    </span>
                  )}
                  {exp.isDateVerified && (
                    <span className="flex items-center gap-1 text-emerald-600 dark:text-emerald-400 font-semibold ml-auto">
                      <CheckCircle2 size={12} />
                      Verified
                    </span>
                  )}
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
