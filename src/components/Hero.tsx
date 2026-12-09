import React from 'react';
import { ArrowDown, Download, Github, Linkedin, Database, BarChart3, Binary, Sparkles, Terminal } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export const Hero: React.FC = () => {
  return (
    <section
      id="home"
      className="relative min-h-[92vh] flex items-center justify-center pt-24 pb-16 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Editorial Headline & Identity */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            
            {/* Status Badge */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-light-border dark:border-dark-border bg-light-surface/80 dark:bg-dark-surface/80 backdrop-blur-sm text-xs font-mono text-light-muted dark:text-dark-muted shadow-sm mb-6">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span>Available for entry-level roles & full-time opportunities</span>
            </div>

            {/* Name & Designation Label */}
            <div className="mb-3">
              <span className="text-sm font-semibold tracking-wide uppercase text-accent font-mono">
                {PERSONAL_INFO.name}
              </span>
              <p className="text-xs sm:text-sm text-light-muted dark:text-dark-muted mt-0.5 font-medium">
                {PERSONAL_INFO.designation}
              </p>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-light-text dark:text-dark-text leading-[1.08] mb-6">
              Beyond Data. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent via-indigo-500 to-purple-600 dark:from-indigo-400 dark:via-indigo-300 dark:to-purple-400">
                Into Intelligence.
              </span>
            </h1>

            {/* Supporting Tagline */}
            <p className="text-base sm:text-lg lg:text-xl text-light-muted dark:text-dark-muted max-w-2xl leading-relaxed mb-8">
              {PERSONAL_INFO.tagline}
            </p>

            {/* CTA Buttons & Social Links */}
            <div className="flex flex-wrap items-center gap-3.5 mb-10 w-full sm:w-auto">
              {/* Primary: View My Projects */}
              <a
                href="#projects"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-medium text-sm text-white bg-accent hover:bg-accent-hover transition-all duration-200 shadow-md shadow-accent/20 hover:shadow-lg hover:shadow-accent/30 hover:-translate-y-0.5 focus:outline-none"
              >
                <span>View My Projects</span>
                <ArrowDown size={16} />
              </a>

              {/* Secondary: Download Resume */}
              <a
                href={PERSONAL_INFO.resumePath}
                download="Harinath_Gurram_Resume.pdf"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-medium text-sm text-light-text dark:text-dark-text bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border hover:border-accent hover:text-accent transition-all duration-200 shadow-sm hover:-translate-y-0.5 focus:outline-none"
              >
                <Download size={16} className="text-accent" />
                <span>Download Resume</span>
              </a>

              {/* Social Links */}
              <div className="flex items-center gap-2 sm:ml-2">
                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-xl border border-light-border dark:border-dark-border bg-light-surface dark:bg-dark-surface text-light-muted dark:text-dark-muted hover:text-accent hover:border-accent transition-all shadow-sm focus:outline-none"
                  aria-label="Harinath Gurram LinkedIn Profile"
                  title="LinkedIn"
                >
                  <Linkedin size={18} />
                </a>
                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-xl border border-light-border dark:border-dark-border bg-light-surface dark:bg-dark-surface text-light-muted dark:text-dark-muted hover:text-accent hover:border-accent transition-all shadow-sm focus:outline-none"
                  aria-label="Harinath Gurram GitHub Profile"
                  title="GitHub"
                >
                  <Github size={18} />
                </a>
              </div>
            </div>

            {/* Quick Metrics Bar */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-light-border dark:border-dark-border w-full max-w-lg">
              <div>
                <span className="block text-2xl font-extrabold text-light-text dark:text-dark-text tracking-tight">
                  8.65
                </span>
                <span className="text-xs text-light-muted dark:text-dark-muted font-mono">
                  B.Tech CGPA (AIML)
                </span>
              </div>
              <div>
                <span className="block text-2xl font-extrabold text-light-text dark:text-dark-text tracking-tight">
                  99K+
                </span>
                <span className="text-xs text-light-muted dark:text-dark-muted font-mono">
                  Transactions Analyzed
                </span>
              </div>
              <div>
                <span className="block text-2xl font-extrabold text-light-text dark:text-dark-text tracking-tight">
                  87.7%
                </span>
                <span className="text-xs text-light-muted dark:text-dark-muted font-mono">
                  ML Accuracy
                </span>
              </div>
            </div>

          </div>

          {/* Right Column: Abstract Technology & Data Aesthetics (Future-Ready for Profile Photo) */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-md">
              
              {/* Subtle ambient backglow */}
              <div className="absolute -inset-2 bg-gradient-to-r from-accent/20 to-purple-500/20 rounded-3xl blur-2xl opacity-50 dark:opacity-40"></div>

              {/* Main Interactive Technology Card / Future Photo Container */}
              <div className="relative rounded-3xl border border-light-border dark:border-dark-border bg-light-surface/90 dark:bg-dark-surface/90 backdrop-blur-xl p-6 sm:p-7 shadow-xl overflow-hidden">
                
                {/* Header bar */}
                <div className="flex items-center justify-between pb-4 mb-4 border-b border-light-border dark:border-dark-border">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-rose-500/80"></span>
                    <span className="w-3 h-3 rounded-full bg-amber-500/80"></span>
                    <span className="w-3 h-3 rounded-full bg-emerald-500/80"></span>
                    <span className="ml-2 text-xs font-mono text-light-muted dark:text-dark-muted flex items-center gap-1">
                      <Terminal size={12} className="text-accent" />
                      analytics.core.py
                    </span>
                  </div>
                  <span className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded bg-accent/10 text-accent font-semibold">
                    Live Status
                  </span>
                </div>

                {/* Abstract Data Representation & Interactive Code Snippet */}
                <div className="space-y-4 font-mono text-xs">
                  <div className="p-3.5 rounded-xl bg-light-bg/70 dark:bg-dark-bg/70 border border-light-border/60 dark:border-dark-border/60">
                    <div className="flex items-center justify-between text-light-muted dark:text-dark-muted mb-2">
                      <span className="flex items-center gap-1.5">
                        <Database size={13} className="text-accent" />
                        SQL Engine
                      </span>
                      <span className="text-emerald-500 font-semibold text-[11px]">Connected</span>
                    </div>
                    <code className="text-light-text dark:text-dark-text text-[11px] block leading-relaxed overflow-x-auto">
                      <span className="text-purple-500 dark:text-purple-400">SELECT</span> cohort, <span className="text-indigo-500 dark:text-indigo-400">SUM</span>(revenue) <br />
                      <span className="text-purple-500 dark:text-purple-400">FROM</span> customer_transactions <br />
                      <span className="text-purple-500 dark:text-purple-400">GROUP BY</span> cohort;
                    </code>
                  </div>

                  <div className="p-3.5 rounded-xl bg-light-bg/70 dark:bg-dark-bg/70 border border-light-border/60 dark:border-dark-border/60">
                    <div className="flex items-center justify-between text-light-muted dark:text-dark-muted mb-2">
                      <span className="flex items-center gap-1.5">
                        <Binary size={13} className="text-accent" />
                        NLP & Classification
                      </span>
                      <span className="text-accent font-semibold text-[11px]">87.7% Score</span>
                    </div>
                    <div className="space-y-1.5 text-[11px]">
                      <div className="flex justify-between text-light-muted dark:text-dark-muted">
                        <span>Sentiment Polarity</span>
                        <span className="text-light-text dark:text-dark-text">TF-IDF + LogReg</span>
                      </div>
                      <div className="w-full bg-light-border dark:bg-dark-border rounded-full h-1.5 overflow-hidden">
                        <div className="bg-accent h-1.5 rounded-full w-[87.7%]"></div>
                      </div>
                    </div>
                  </div>

                  <div className="p-3.5 rounded-xl bg-light-bg/70 dark:bg-dark-bg/70 border border-light-border/60 dark:border-dark-border/60">
                    <div className="flex items-center justify-between text-light-muted dark:text-dark-muted mb-2">
                      <span className="flex items-center gap-1.5">
                        <BarChart3 size={13} className="text-accent" />
                        Power BI Dashboard
                      </span>
                      <span className="text-indigo-500 dark:text-indigo-400 text-[11px]">Interactive</span>
                    </div>
                    <div className="flex items-end gap-1.5 h-10 pt-1">
                      <div className="flex-1 bg-accent/30 rounded-t h-[40%] hover:bg-accent transition-colors"></div>
                      <div className="flex-1 bg-accent/40 rounded-t h-[65%] hover:bg-accent transition-colors"></div>
                      <div className="flex-1 bg-accent/60 rounded-t h-[50%] hover:bg-accent transition-colors"></div>
                      <div className="flex-1 bg-accent/80 rounded-t h-[85%] hover:bg-accent transition-colors"></div>
                      <div className="flex-1 bg-accent rounded-t h-[100%]"></div>
                    </div>
                  </div>
                </div>

                {/* Future Photo Placeholder Notice / Clean Badge */}
                <div className="mt-4 pt-3 border-t border-light-border dark:border-dark-border flex items-center justify-between text-[11px] text-light-muted dark:text-dark-muted font-sans">
                  <span className="flex items-center gap-1.5">
                    <Sparkles size={12} className="text-accent" />
                    Data & AI Specialist
                  </span>
                  <span className="font-mono text-[10px]">Hyderabad, IN</span>
                </div>

              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
