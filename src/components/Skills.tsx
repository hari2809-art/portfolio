import React from 'react';
import { 
  Code2, 
  BarChart2, 
  PieChart, 
  Database, 
  BrainCircuit, 
  Globe, 
  Wrench,
  CheckCircle2
} from 'lucide-react';
import { SectionHeader } from './SectionHeader';
import { SKILL_CATEGORIES } from '../data/portfolioData';

// Map categories to appropriate icons
const CATEGORY_ICONS: Record<string, React.ReactNode> = {
  'Programming': <Code2 size={20} className="text-accent" />,
  'Data Analysis': <BarChart2 size={20} className="text-accent" />,
  'Data Visualization': <PieChart size={20} className="text-accent" />,
  'Databases': <Database size={20} className="text-accent" />,
  'Machine Learning': <BrainCircuit size={20} className="text-accent" />,
  'Web Technologies': <Globe size={20} className="text-accent" />,
  'Tools': <Wrench size={20} className="text-accent" />,
};

export const Skills: React.FC = () => {
  return (
    <section id="skills" className="py-20 md:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <SectionHeader
          category="Technical Toolkit"
          title="Core Capabilities & Technologies"
          subtitle="A comprehensive toolkit focused on structured data manipulation, statistical analysis, dashboard engineering, and machine learning."
        />

        {/* Categorized Skills Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {SKILL_CATEGORIES.map((cat) => (
            <div
              key={cat.category}
              className="premium-card rounded-2xl border border-light-border dark:border-dark-border bg-light-surface dark:bg-dark-surface p-6 flex flex-col justify-between shadow-sm hover:border-accent/40 hover:shadow-md transition-all duration-300 group"
            >
              <div>
                {/* Card Header with Icon & Category Title */}
                <div className="flex items-center gap-3 mb-5 pb-3 border-b border-light-border dark:border-dark-border">
                  <div className="p-2.5 rounded-xl bg-light-bg dark:bg-dark-bg border border-light-border dark:border-dark-border group-hover:border-accent/30 group-hover:bg-accent/5 transition-colors">
                    {CATEGORY_ICONS[cat.category] || <Code2 size={20} className="text-accent" />}
                  </div>
                  <div>
                    <h3 className="font-bold text-base text-light-text dark:text-dark-text tracking-tight">
                      {cat.category}
                    </h3>
                    <span className="text-[11px] font-mono text-light-muted dark:text-dark-muted">
                      {cat.skills.length} core {cat.skills.length === 1 ? 'skill' : 'skills'}
                    </span>
                  </div>
                </div>

                {/* Skill Pills */}
                <ul className="space-y-2.5">
                  {cat.skills.map((skill) => (
                    <li
                      key={skill.name}
                      className="flex items-center justify-between px-3 py-2 rounded-xl bg-light-bg/70 dark:bg-dark-bg/60 border border-light-border/60 dark:border-dark-border/60 hover:border-accent/30 hover:bg-accent/5 transition-all text-sm"
                    >
                      <span className="font-medium text-light-text dark:text-dark-text">
                        {skill.name}
                      </span>
                      <CheckCircle2 size={14} className="text-accent/70" />
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5 pt-3 border-t border-light-border/60 dark:border-dark-border/60 flex items-center justify-between text-[11px] font-mono text-light-muted dark:text-dark-muted">
                <span>Verified Application</span>
                <span className="text-accent">Active</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
