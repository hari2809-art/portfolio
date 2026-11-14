import React from 'react';

interface SectionHeaderProps {
  category: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  category,
  title,
  subtitle,
  align = 'left',
}) => {
  return (
    <div className={`mb-12 md:mb-16 ${align === 'center' ? 'text-center max-w-2xl mx-auto' : 'max-w-3xl'}`}>
      <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono uppercase tracking-wider mb-3 bg-accent/10 text-accent dark:bg-accent/15 dark:text-accent-light border border-accent/20`}>
        <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse"></span>
        <span>{category}</span>
      </div>
      <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-light-text dark:text-dark-text leading-tight">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-base sm:text-lg text-light-muted dark:text-dark-muted font-normal leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
};
