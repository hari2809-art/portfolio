import React from 'react';
import { User, MapPin, GraduationCap, Compass, Briefcase, Sparkles, ArrowRight } from 'lucide-react';
import { SectionHeader } from './SectionHeader';
import { PERSONAL_INFO } from '../data/portfolioData';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-20 md:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <SectionHeader
          category="About Me"
          title="Bridging Analytical Rigour with Practical Intelligence"
          subtitle="A disciplined approach to extracting meaning from data and engineering scalable solutions."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          
          {/* Main Professional Introduction */}
          <div className="lg:col-span-7 space-y-6 text-base sm:text-lg text-light-muted dark:text-dark-muted leading-relaxed font-normal">
            <p className="text-light-text dark:text-dark-text font-medium text-lg sm:text-xl leading-relaxed">
              {PERSONAL_INFO.about}
            </p>

            <p className="text-sm sm:text-base leading-relaxed">
              With hands-on experience spanning end-to-end sentiment classification pipelines, complex relational SQL database modeling, and interactive Power BI executive dashboards, my focus is on delivering analytical clarity that directly supports high-impact business decisions.
            </p>

            <div className="pt-2 flex flex-wrap gap-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 text-sm font-semibold text-accent hover:text-accent-hover transition-colors group"
              >
                <span>Explore my featured projects</span>
                <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
              </a>
              <span className="text-light-border dark:text-dark-border">•</span>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 text-sm font-semibold text-light-muted dark:text-dark-muted hover:text-light-text dark:hover:text-dark-text transition-colors"
              >
                <span>Get in touch</span>
              </a>
            </div>
          </div>

          {/* Structured Professional Information Card */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl border border-light-border dark:border-dark-border bg-light-surface dark:bg-dark-surface p-6 sm:p-7 shadow-sm">
              <div className="flex items-center gap-2.5 pb-4 mb-5 border-b border-light-border dark:border-dark-border">
                <Sparkles size={16} className="text-accent" />
                <h3 className="text-sm font-bold tracking-wider uppercase font-mono text-light-text dark:text-dark-text">
                  Professional Profile
                </h3>
              </div>

              <div className="space-y-4 text-sm">
                
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-light-bg dark:bg-dark-bg border border-light-border dark:border-dark-border text-accent mt-0.5">
                    <User size={15} />
                  </div>
                  <div>
                    <span className="block text-xs font-mono text-light-muted dark:text-dark-muted uppercase">
                      Name
                    </span>
                    <span className="font-semibold text-light-text dark:text-dark-text">
                      {PERSONAL_INFO.name}
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-light-bg dark:bg-dark-bg border border-light-border dark:border-dark-border text-accent mt-0.5">
                    <MapPin size={15} />
                  </div>
                  <div>
                    <span className="block text-xs font-mono text-light-muted dark:text-dark-muted uppercase">
                      Location
                    </span>
                    <span className="font-semibold text-light-text dark:text-dark-text">
                      {PERSONAL_INFO.location}
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-light-bg dark:bg-dark-bg border border-light-border dark:border-dark-border text-accent mt-0.5">
                    <GraduationCap size={15} />
                  </div>
                  <div>
                    <span className="block text-xs font-mono text-light-muted dark:text-dark-muted uppercase">
                      Education
                    </span>
                    <span className="font-semibold text-light-text dark:text-dark-text">
                      B.Tech in Artificial Intelligence & Machine Learning
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-light-bg dark:bg-dark-bg border border-light-border dark:border-dark-border text-accent mt-0.5">
                    <Compass size={15} />
                  </div>
                  <div>
                    <span className="block text-xs font-mono text-light-muted dark:text-dark-muted uppercase">
                      Career Focus
                    </span>
                    <span className="font-semibold text-light-text dark:text-dark-text">
                      Data Analytics and AI/ML
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3 pt-2 border-t border-light-border dark:border-dark-border">
                  <div className="p-2 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 mt-0.5">
                    <Briefcase size={15} />
                  </div>
                  <div>
                    <span className="block text-xs font-mono text-light-muted dark:text-dark-muted uppercase">
                      Availability
                    </span>
                    <div className="inline-flex items-center gap-1.5 mt-0.5 px-2.5 py-1 rounded-md bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-semibold text-xs border border-emerald-500/20">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                      <span>Open to entry-level opportunities</span>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
