import { useEffect } from 'react';
import { Printer, X } from 'lucide-react';
import { EDUCATION, EXPERIENCE, PROFILE, PROJECTS, SKILL_GROUPS } from '../data/portfolioData';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm print:static print:bg-white print:p-0"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
    >
      <div
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-zinc-200 bg-white p-6 text-zinc-900 shadow-2xl sm:p-10 print:max-h-none print:border-0 print:shadow-none"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Action Bar */}
        <div className="mb-6 flex items-center justify-between border-b border-zinc-200 pb-4 print:hidden">
          <span className="font-mono text-xs font-medium text-zinc-500">RESUME PREVIEW · ATS-READY</span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-emerald-500"
            >
              <Printer className="h-3.5 w-3.5" />
              Print / Save PDF
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume preview"
              className="rounded-lg border border-zinc-200 p-1.5 text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Resume Content */}
        <div className="space-y-5 text-sm leading-relaxed text-zinc-800">
          <header className="border-b-2 border-zinc-900 pb-3 text-center">
            <h2 id="resume-modal-title" className="font-display text-2xl font-bold tracking-wide text-zinc-950">
              {PROFILE.name.toUpperCase()}
            </h2>
            <p className="mt-1 text-xs text-zinc-600">
              {PROFILE.location} | {PROFILE.phone} | {PROFILE.email}
            </p>
            <p className="mt-1 text-xs font-medium text-emerald-700">
              GitHub: github.com/{PROFILE.handle} · LinkedIn: linkedin.com/in/tushar-chauhan-54b0ab296
            </p>
          </header>

          <section>
            <h3 className="border-b border-zinc-300 pb-1 font-display text-xs font-bold uppercase tracking-wider text-zinc-900">
              Professional Summary
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-zinc-700">{PROFILE.summary}</p>
          </section>

          <section>
            <h3 className="border-b border-zinc-300 pb-1 font-display text-xs font-bold uppercase tracking-wider text-zinc-900">
              Education
            </h3>
            {EDUCATION.map((edu) => (
              <div key={edu.degree} className="mt-2 flex flex-wrap items-baseline justify-between gap-2 text-xs">
                <div>
                  <p className="font-semibold text-zinc-900">{edu.degree}</p>
                  <p className="text-zinc-600">
                    {edu.institution} | {edu.period}
                  </p>
                </div>
                <span className="font-semibold text-zinc-900">{edu.score}</span>
              </div>
            ))}
          </section>

          <section>
            <h3 className="border-b border-zinc-300 pb-1 font-display text-xs font-bold uppercase tracking-wider text-zinc-900">
              Technical Skills
            </h3>
            <div className="mt-2 space-y-1 text-xs">
              {SKILL_GROUPS.map((group) => (
                <p key={group.title}>
                  <span className="font-semibold text-zinc-900">{group.title}: </span>
                  <span className="text-zinc-700">{group.items.join(', ')}</span>
                </p>
              ))}
            </div>
          </section>

          <section>
            <h3 className="border-b border-zinc-300 pb-1 font-display text-xs font-bold uppercase tracking-wider text-zinc-900">
              Internships
            </h3>
            {EXPERIENCE.map((exp) => (
              <div key={exp.role} className="mt-2 text-xs">
                <div className="flex flex-wrap justify-between font-semibold text-zinc-900">
                  <span>
                    {exp.role} | {exp.organization}
                  </span>
                  <span>{exp.period}</span>
                </div>
                <ul className="mt-1 list-disc space-y-1 pl-5 text-zinc-700">
                  {exp.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </div>
            ))}
          </section>

          <section>
            <h3 className="border-b border-zinc-300 pb-1 font-display text-xs font-bold uppercase tracking-wider text-zinc-900">
              Key Projects
            </h3>
            <div className="mt-2 space-y-3 text-xs">
              {PROJECTS.slice(0, 3).map((proj) => (
                <div key={proj.id}>
                  <p className="font-semibold text-zinc-900">
                    {proj.title} — {proj.subtitle}{' '}
                    <span className="font-normal text-zinc-600">| {proj.stack.slice(0, 4).join(', ')}</span>
                  </p>
                  <ul className="mt-1 list-disc space-y-0.5 pl-5 text-zinc-700">
                    {proj.highlights.slice(0, 3).map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
