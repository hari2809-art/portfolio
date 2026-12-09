import React from 'react';
import { Download, ExternalLink, FileText, CheckCircle2, Award, Briefcase, GraduationCap } from 'lucide-react';
import { SectionHeader } from './SectionHeader';
import { PERSONAL_INFO } from '../data/portfolioData';

export const ResumeSection: React.FC = () => {
  return (
    <section id="resume" className="py-20 md:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <SectionHeader
          category="Curriculum Vitae"
          title="Resume & Qualifications"
          subtitle="Direct access to verified credentials, educational records, technical skills, and practical project deliverables."
        />

        <div className="max-w-4xl mx-auto">
          {/* Resume Container Card */}
          <div className="rounded-3xl border border-light-border dark:border-dark-border bg-light-surface dark:bg-dark-surface p-6 sm:p-10 shadow-lg relative overflow-hidden">
            
            {/* Top Bar with Icon and Document Info */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 mb-8 border-b border-light-border dark:border-dark-border">
              <div className="flex items-center gap-3.5">
                <div className="p-3 rounded-2xl bg-accent text-white shadow-md shadow-accent/20">
                  <FileText size={24} />
                </div>
                <div>
                  <h3 className="text-xl sm:text-2xl font-extrabold text-light-text dark:text-dark-text tracking-tight">
                    {PERSONAL_INFO.name} — Resume
                  </h3>
                  <p className="text-xs sm:text-sm text-light-muted dark:text-dark-muted font-mono mt-0.5">
                    Data Analyst • Python, SQL & Power BI • Format: Verified PDF
                  </p>
                </div>
              </div>

              {/* Action Buttons: Download + View */}
              <div className="flex flex-wrap items-center gap-3">
                {/* View Resume in new tab */}
                <a
                  href={PERSONAL_INFO.resumePath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold border border-light-border dark:border-dark-border bg-light-bg dark:bg-dark-bg text-light-text dark:text-dark-text hover:border-accent hover:text-accent transition-colors shadow-sm focus:outline-none"
                >
                  <ExternalLink size={15} />
                  <span>View Resume</span>
                </a>

                {/* Download Resume */}
                <a
                  href={PERSONAL_INFO.resumePath}
                  download="Harinath_Gurram_Resume.pdf"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold bg-accent text-white hover:bg-accent-hover transition-colors shadow-md shadow-accent/20 focus:outline-none"
                >
                  <Download size={15} />
                  <span>Download Resume</span>
                </a>
              </div>
            </div>

            {/* Quick Executive Overview for Recruiters */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="p-4 rounded-2xl bg-light-bg/70 dark:bg-dark-bg/60 border border-light-border/60 dark:border-dark-border/60">
                <div className="flex items-center gap-2 text-accent font-semibold text-xs font-mono uppercase mb-2">
                  <GraduationCap size={15} />
                  <span>Academics</span>
                </div>
                <p className="text-sm font-bold text-light-text dark:text-dark-text">
                  B.Tech AIML (8.65 CGPA)
                </p>
                <p className="text-xs text-light-muted dark:text-dark-muted mt-1">
                  AITS Rajampet (2022–2026)
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-light-bg/70 dark:bg-dark-bg/60 border border-light-border/60 dark:border-dark-border/60">
                <div className="flex items-center gap-2 text-accent font-semibold text-xs font-mono uppercase mb-2">
                  <Award size={15} />
                  <span>Specialization</span>
                </div>
                <p className="text-sm font-bold text-light-text dark:text-dark-text">
                  Certified Data Analyst (IABAC)
                </p>
                <p className="text-xs text-light-muted dark:text-dark-muted mt-1">
                  IABAC Certified • DataMites 112-Hr CDA
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-light-bg/70 dark:bg-dark-bg/60 border border-light-border/60 dark:border-dark-border/60">
                <div className="flex items-center gap-2 text-accent font-semibold text-xs font-mono uppercase mb-2">
                  <Briefcase size={15} />
                  <span>Target Roles</span>
                </div>
                <p className="text-sm font-bold text-light-text dark:text-dark-text">
                  Data Analyst / BI Specialist
                </p>
                <p className="text-xs text-light-muted dark:text-dark-muted mt-1">
                  Available for immediate entry-level hire
                </p>
              </div>
            </div>

            {/* Recruiter Guarantee Points */}
            <div className="space-y-2 text-xs text-light-muted dark:text-dark-muted pt-4 border-t border-light-border dark:border-dark-border">
              <div className="flex items-center gap-2">
                <CheckCircle2 size={13} className="text-emerald-500" />
                <span>ATS-friendly single-source curriculum vitae with verified educational and contact details.</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 size={13} className="text-emerald-500" />
                <span>Configurable document path easily updated with new milestones.</span>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
