import React, { useState } from 'react';
import { Github, ExternalLink, CheckCircle2, Clock, ZoomIn, X, BarChart3, Binary, Layers } from 'lucide-react';
import { SectionHeader } from './SectionHeader';
import { PROJECTS } from '../data/portfolioData';
import { Project } from '../types';

export const Projects: React.FC = () => {
  const [selectedImage, setSelectedImage] = useState<{ src: string; title: string } | null>(null);

  return (
    <section id="projects" className="py-20 md:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <SectionHeader
          category="Featured Work"
          title="Practical Analytics & Machine Learning Projects"
          subtitle="Real-world case studies applying statistical exploration, relational SQL modeling, supervised/unsupervised machine learning, and executive BI dashboards."
        />

        {/* Editorial Layout: Alternating Grid for Featured Projects */}
        <div className="space-y-16 lg:space-y-24">
          {PROJECTS.map((project: Project, index: number) => {
            const isEven = index % 2 === 0;

            return (
              <div
                key={project.id}
                className="rounded-3xl border border-light-border dark:border-dark-border bg-light-surface dark:bg-dark-surface p-6 sm:p-8 lg:p-10 shadow-sm hover:border-accent/30 transition-all duration-300"
              >
                <div className={`grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center`}>
                  
                  {/* Visual Preview Column */}
                  <div className={`lg:col-span-6 ${isEven ? 'lg:order-1' : 'lg:order-2'}`}>
                    <div className="relative group rounded-2xl overflow-hidden border border-light-border dark:border-dark-border bg-light-bg dark:bg-dark-bg">
                      <img
                        src={project.image}
                        alt={`${project.title} Preview`}
                        loading="lazy"
                        className="w-full h-auto max-h-[360px] object-cover object-top group-hover:scale-[1.02] transition-transform duration-500 cursor-pointer"
                        onClick={() => setSelectedImage({ src: project.image, title: project.title })}
                      />
                      
                      {/* Image Click to Expand Overlay */}
                      <button
                        onClick={() => setSelectedImage({ src: project.image, title: project.title })}
                        className="absolute inset-0 bg-dark-bg/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-2 text-white font-medium text-xs backdrop-blur-[2px] focus:outline-none"
                        aria-label={`View full preview of ${project.title}`}
                      >
                        <span className="p-2.5 rounded-full bg-dark-surface/90 border border-white/20 flex items-center gap-1.5 shadow-lg">
                          <ZoomIn size={16} />
                          <span>Expand Preview</span>
                        </span>
                      </button>

                      {/* Category Badge on Image */}
                      <div className="absolute top-3 left-3">
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-mono font-semibold bg-dark-surface/85 backdrop-blur-md text-white border border-white/10 shadow-sm">
                          {project.category === 'Machine Learning' && <Binary size={12} className="text-accent" />}
                          {project.category === 'Data Analytics' && <BarChart3 size={12} className="text-accent" />}
                          {project.category === 'Business Intelligence' && <Layers size={12} className="text-accent" />}
                          <span>{project.category}</span>
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Project Details Column */}
                  <div className={`lg:col-span-6 flex flex-col justify-between ${isEven ? 'lg:order-2' : 'lg:order-1'}`}>
                    <div>
                      {/* Project Index & Category */}
                      <div className="flex items-center gap-2 mb-2 font-mono text-xs text-accent">
                        <span>{String(index + 1).padStart(2, '0')}</span>
                        <span>/</span>
                        <span>{String(PROJECTS.length).padStart(2, '0')}</span>
                      </div>

                      {/* Title */}
                      <h3 className="text-2xl sm:text-3xl font-extrabold text-light-text dark:text-dark-text tracking-tight mb-4">
                        {project.title}
                      </h3>

                      {/* Description */}
                      <p className="text-sm sm:text-base text-light-muted dark:text-dark-muted leading-relaxed mb-5">
                        {project.shortDescription}
                      </p>

                      {/* Customer Data Analysis full points if available */}
                      {project.fullDescription && (
                        <div className="mb-5 space-y-2 text-xs sm:text-sm text-light-muted dark:text-dark-muted bg-light-bg dark:bg-dark-bg p-4 rounded-xl border border-light-border dark:border-dark-border">
                          {project.fullDescription.map((descPoint, pIdx) => (
                            <div key={pIdx} className="flex items-start gap-2">
                              <span className="text-accent font-bold mt-0.5">•</span>
                              <span className="leading-snug">{descPoint}</span>
                            </div>
                          ))}
                        </div>
                      )}

                      {/* Confirmed Project Metrics / Key Highlights */}
                      {project.confirmedDetails && project.confirmedDetails.length > 0 && (
                        <div className="mb-6 space-y-2">
                          <span className="text-[11px] font-mono uppercase tracking-wider text-light-muted dark:text-dark-muted font-semibold block">
                            Key Results & Methodology
                          </span>
                          <ul className="space-y-1.5">
                            {project.confirmedDetails.map((detail, dIdx) => (
                              <li key={dIdx} className="flex items-start gap-2 text-xs sm:text-sm text-light-text dark:text-dark-text">
                                <CheckCircle2 size={15} className="text-accent flex-shrink-0 mt-0.5" />
                                <span>{detail}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {/* Technologies Pills */}
                      <div className="mb-6">
                        <span className="text-[11px] font-mono uppercase tracking-wider text-light-muted dark:text-dark-muted font-semibold block mb-2">
                          Technologies Used
                        </span>
                        <div className="flex flex-wrap gap-2">
                          {project.technologies.map((tech) => (
                            <span
                              key={tech}
                              className="px-2.5 py-1 rounded-lg text-xs font-mono font-medium bg-light-bg dark:bg-dark-bg border border-light-border dark:border-dark-border text-light-text dark:text-dark-text"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Action Links */}
                    <div className="pt-4 border-t border-light-border dark:border-dark-border flex items-center gap-3">
                      {project.hasRepository && project.githubUrl ? (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold bg-accent text-white hover:bg-accent-hover transition-colors shadow-sm focus:outline-none group"
                        >
                          <Github size={16} />
                          <span>View on GitHub</span>
                          <ExternalLink size={14} className="opacity-70 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                        </a>
                      ) : (
                        <div className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-medium bg-light-bg dark:bg-dark-bg border border-light-border dark:border-dark-border text-light-muted dark:text-dark-muted">
                          <Clock size={15} className="text-amber-500" />
                          <span>Repository Available Soon</span>
                        </div>
                      )}

                      <button
                        onClick={() => setSelectedImage({ src: project.image, title: project.title })}
                        className="inline-flex items-center gap-1.5 px-3 py-2.5 rounded-xl text-xs sm:text-sm font-medium text-light-muted dark:text-dark-muted hover:text-light-text dark:hover:text-dark-text border border-light-border dark:border-dark-border bg-light-surface dark:bg-dark-surface hover:border-accent transition-colors focus:outline-none"
                      >
                        <ZoomIn size={14} />
                        <span>Inspect Visual</span>
                      </button>
                    </div>

                  </div>

                </div>
              </div>
            );
          })}
        </div>

      </div>

      {/* Full Image Preview Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-dark-bg/80 backdrop-blur-md animate-fadeIn"
          onClick={() => setSelectedImage(null)}
        >
          <div
            className="relative max-w-5xl w-full bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border rounded-2xl p-4 sm:p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-light-border dark:border-dark-border">
              <h4 className="font-bold text-sm sm:text-base text-light-text dark:text-dark-text">
                {selectedImage.title} — Visual Preview
              </h4>
              <button
                onClick={() => setSelectedImage(null)}
                className="p-1.5 rounded-lg border border-light-border dark:border-dark-border text-light-muted dark:text-dark-muted hover:text-light-text dark:hover:text-dark-text focus:outline-none"
                aria-label="Close image preview"
              >
                <X size={18} />
              </button>
            </div>
            <div className="max-h-[75vh] overflow-auto rounded-lg">
              <img
                src={selectedImage.src}
                alt={selectedImage.title}
                className="w-full h-auto object-contain rounded-lg"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
