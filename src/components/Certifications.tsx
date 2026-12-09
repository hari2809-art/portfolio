import React, { useState } from 'react';
import { Award, CheckCircle2, Clock, Eye, ExternalLink } from 'lucide-react';
import { SectionHeader } from './SectionHeader';
import { CertificateModal } from './CertificateModal';
import { CERTIFICATIONS } from '../data/portfolioData';
import { CertificationItem } from '../types';

export const Certifications: React.FC = () => {
  const [activeCert, setActiveCert] = useState<CertificationItem | null>(null);

  return (
    <section id="certifications" className="py-20 md:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <SectionHeader
          category="Credentials"
          title="Professional Certifications"
          subtitle="Accredited training programs and simulations validating data analysis capabilities and software engineering fundamentals."
        />

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {CERTIFICATIONS.map((cert) => (
            <div
              key={cert.id}
              className="premium-card rounded-2xl border border-light-border dark:border-dark-border bg-light-surface dark:bg-dark-surface p-6 sm:p-7 flex flex-col justify-between shadow-sm hover:border-accent/40 transition-all duration-300 group"
            >
              <div>
                {/* Header Icon & Issuer */}
                <div className="flex items-center justify-between gap-2 mb-4 pb-3 border-b border-light-border dark:border-dark-border">
                  <div className="p-2.5 rounded-xl bg-accent/10 border border-accent/20 text-accent group-hover:scale-110 transition-transform">
                    <Award size={22} />
                  </div>
                  <span className="px-2.5 py-1 rounded-md text-[11px] font-mono font-semibold bg-light-bg dark:bg-dark-bg border border-light-border dark:border-dark-border text-light-muted dark:text-dark-muted">
                    {cert.issuer}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-lg font-bold text-light-text dark:text-dark-text tracking-tight mb-2 group-hover:text-accent transition-colors">
                  {cert.title}
                </h3>

                {/* Training Duration & Period Details */}
                <div className="space-y-1.5 text-xs text-light-muted dark:text-dark-muted mb-6">
                  {cert.duration && (
                    <p className="flex items-center gap-1.5 font-medium">
                      <Clock size={13} className="text-accent" />
                      <span>{cert.duration}</span>
                    </p>
                  )}
                  {cert.period && (
                    <p className="font-mono text-[11px]">
                      Period: <span className="text-light-text dark:text-dark-text font-medium">{cert.period}</span>
                    </p>
                  )}
                </div>

                {/* Verified Credential Tag */}
                <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-600 dark:text-emerald-400 mb-6">
                  <CheckCircle2 size={14} />
                  <span>Verified Credential</span>
                </div>
              </div>

              {/* Action Button: View Certificate */}
              <div className="pt-4 border-t border-light-border dark:border-dark-border flex items-center gap-2.5">
                {cert.hasViewer && cert.image ? (
                  <button
                    onClick={() => setActiveCert(cert)}
                    className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold bg-accent/10 hover:bg-accent text-accent hover:text-white border border-accent/30 hover:border-accent transition-all duration-200 shadow-sm focus:outline-none group/btn"
                  >
                    <Eye size={15} />
                    <span>View Certificate</span>
                  </button>
                ) : (
                  <div className="flex-1 text-center py-2 text-xs font-mono text-light-muted dark:text-dark-muted">
                    Verification link ready
                  </div>
                )}
                {cert.credentialUrl && (
                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-medium border border-light-border dark:border-dark-border bg-light-bg dark:bg-dark-bg text-light-muted dark:text-dark-muted hover:text-accent hover:border-accent transition-colors"
                    title="Verify credential"
                  >
                    <span>Verify</span>
                    <ExternalLink size={13} />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Certificate Viewer Modal */}
      <CertificateModal
        certificate={activeCert}
        onClose={() => setActiveCert(null)}
      />
    </section>
  );
};
