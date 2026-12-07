import { useState } from 'react';
import { Check, Copy, Lock, Terminal } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

type TabKey = 'profile' | 'security' | 'fastapi';

const TAB_CONTENT: Record<TabKey, { label: string; code: string }> = {
  profile: {
    label: 'profile.json',
    code: `{
  "developer": "${PROFILE.name}",
  "github": "${PROFILE.handle}",
  "focus": ["Python", "FastAPI", "Flask", "PostgreSQL"],
  "education": {
    "degree": "B.Tech CSE — UIT Shimla (HPU)",
    "cgpa": "8.31 / 10",
    "status": "Completed (2022–2026)"
  },
  "availability": "${PROFILE.availability}",
  "location": "${PROFILE.location}"
}`,
  },
  security: {
    label: 'security.audit',
    code: `✓ Internship: C-DAC Noida (Cyber Gyan Project)
✓ Access Control: Supabase Auth + Row Level Security (RLS)
✓ Transport & Forms: HTTPS, CSRF Protection, JWT Flows
✓ Credentials: Salted Password Hashing (Passlib / Werkzeug)
✓ Payments: PayPal Server-Side Verification (Flask + SQLite)
✓ Concurrency: Async Playback Queues & Race-Condition Fixes`,
  },
  fastapi: {
    label: 'routes.py',
    code: `@router.get("/api/v1/health", status_code=200)
async def readiness_probe(user=Depends(verify_rls_jwt)):
    return {
        "engineer": "Tushar Chauhan",
        "stack": ["FastAPI", "PostgreSQL", "React"],
        "ready_for_hire": True,
    }`,
  },
};

export function ApiHeroCard() {
  const [activeTab, setActiveTab] = useState<TabKey>('profile');
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(TAB_CONTENT[activeTab].code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard might be unavailable in restricted contexts
    }
  };

  return (
    <div className="relative w-full max-w-full rounded-2xl border border-zinc-200 bg-white/95 shadow-xl shadow-zinc-900/5 backdrop-blur dark:border-zinc-800/90 dark:bg-zinc-900/90 dark:shadow-black/50 overflow-hidden">
      {/* Top Window Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-200 bg-zinc-50/90 px-3.5 py-2.5 sm:px-4 sm:py-3 dark:border-zinc-800 dark:bg-zinc-950/70">
        <div className="flex min-w-0 items-center gap-1.5 sm:gap-2">
          <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-rose-400/90" />
          <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-amber-400/90" />
          <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-emerald-400/90" />
          <div className="ml-1 flex min-w-0 items-center gap-1.5 rounded-md border border-zinc-200 bg-white px-2 py-0.5 text-[10px] sm:ml-2 sm:px-2.5 sm:text-[11px] font-mono text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400">
            <Lock className="h-3 w-3 shrink-0 text-emerald-500" />
            <span className="truncate">GET /api/v1/developer</span>
          </div>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-[10px] sm:text-[11px] font-mono font-medium text-emerald-600 dark:text-emerald-400">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
            200 OK
          </span>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center justify-between gap-2 border-b border-zinc-200 px-2.5 pt-2 sm:px-3 dark:border-zinc-800">
        <div className="flex min-w-0 gap-1 overflow-x-auto">
          {(Object.keys(TAB_CONTENT) as TabKey[]).map((key) => {
            const isActive = activeTab === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => setActiveTab(key)}
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-t-lg px-2.5 py-2 text-[11px] sm:px-3 sm:text-xs font-mono transition-colors ${
                  isActive
                    ? 'border-b-2 border-emerald-500 bg-emerald-500/5 font-medium text-emerald-700 dark:text-emerald-300'
                    : 'text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-200'
                }`}
              >
                <Terminal className="h-3 w-3" />
                {TAB_CONTENT[key].label}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={handleCopy}
          aria-label="Copy snippet"
          className="mb-1 inline-flex shrink-0 items-center gap-1 rounded-md px-2 py-1 text-[11px] font-mono text-zinc-500 hover:bg-zinc-100 hover:text-zinc-800 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-200 transition-colors"
        >
          {copied ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Copy className="h-3.5 w-3.5" />}
          <span className="hidden xs:inline sm:inline">{copied ? 'Copied' : 'Copy'}</span>
        </button>
      </div>

      {/* Code / Payload Body */}
      <div className="max-w-full overflow-x-auto p-3.5 sm:p-5">
        <pre className="text-[11px] sm:text-[13px] leading-relaxed font-mono text-zinc-800 dark:text-zinc-200 whitespace-pre">
          <code>{TAB_CONTENT[activeTab].code}</code>
        </pre>
      </div>
    </div>
  );
}
