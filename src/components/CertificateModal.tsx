import React from 'react';
import { X, Award, ExternalLink } from 'lucide-react';
import { CertificationItem } from '../types';

interface CertificateModalProps {
  certificate: CertificationItem | null;
  onClose: () => void;
}

export const CertificateModal: React.FC<CertificateModalProps> = ({ certificate, onClose }) => {
  if (!certificate) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-dark-bg/85 backdrop-blur-md animate-fadeIn"
      onClick={onClose}
    >
      <div
        className="relative max-w-4xl w-full max-h-[92vh] flex flex-col bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border rounded-2xl shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-light-border dark:border-dark-border bg-light-bg/50 dark:bg-dark-bg/50">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-accent/10 text-accent">
              <Award size={18} />
            </div>
            <div>
              <h3 className="font-bold text-sm sm:text-base text-light-text dark:text-dark-text tracking-tight">
                {certificate.title}
              </h3>
              <p className="text-xs font-mono text-light-muted dark:text-dark-muted">
                Issued by {certificate.issuer} {certificate.duration && `• ${certificate.duration}`}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl border border-light-border dark:border-dark-border text-light-muted dark:text-dark-muted hover:text-light-text dark:hover:text-dark-text hover:border-accent transition-colors focus:outline-none"
            aria-label="Close certificate modal"
          >
            <X size={18} />
          </button>
        </div>

        {/* Modal Body / Image Viewer */}
        <div className="flex-1 overflow-auto p-4 sm:p-6 flex items-center justify-center bg-light-bg dark:bg-dark-bg">
          {certificate.image ? (
            <img
              src={certificate.image}
              alt={`${certificate.title} Certificate`}
              className="max-h-[70vh] w-auto max-w-full object-contain rounded-lg shadow-md border border-light-border dark:border-dark-border"
            />
          ) : (
            <div className="py-16 text-center text-light-muted dark:text-dark-muted">
              <Award size={48} className="mx-auto text-accent mb-3 opacity-60" />
              <p className="text-sm font-medium">Certificate preview will be displayed here.</p>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-3 border-t border-light-border dark:border-dark-border bg-light-bg/50 dark:bg-dark-bg/50 flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-light-muted dark:text-dark-muted">
          <span>Official Verified Credential</span>
          <div className="flex items-center gap-4">
            {certificate.credentialUrl && (
              <a
                href={certificate.credentialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400 hover:underline font-medium"
              >
                <span>Verify Portal</span>
                <ExternalLink size={12} />
              </a>
            )}
            {certificate.image && (
              <a
                href={certificate.image}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-accent hover:underline font-medium"
              >
                <span>Open Original</span>
                <ExternalLink size={12} />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
