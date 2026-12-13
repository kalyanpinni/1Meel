import { useEffect, useState } from 'react';
import { Stethoscope, X } from 'lucide-react';
import { useAudience } from '@/context/AudienceContext';

const SEEN_KEY = '1meel_professional_welcome_seen';

function hasSeenWelcome(): boolean {
  try {
    return localStorage.getItem(SEEN_KEY) === '1';
  } catch {
    return true;
  }
}

export function ProfessionalWelcome() {
  const { audience } = useAudience();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (audience === 'professionals' && !hasSeenWelcome()) setOpen(true);
    else if (audience === 'patients') setOpen(false);
  }, [audience]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') dismiss();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  function dismiss() {
    try {
      localStorage.setItem(SEEN_KEY, '1');
    } catch {
      // Without storage the note may appear again next visit.
    }
    setOpen(false);
  }

  if (!open) return null;

  return (
    <div
      className="fixed inset-x-0 bottom-0 z-[90] p-4 sm:bottom-6 sm:left-auto sm:right-6 sm:max-w-md animate-fade-in-up"
      role="dialog"
      aria-labelledby="hcp-welcome-title"
    >
      <div className="relative rounded-2xl border border-navy-100 bg-white p-6 shadow-2xl">
        <button
          onClick={dismiss}
          className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-lg text-navy-400 hover:bg-navy-50 hover:text-navy-700"
          aria-label="Close welcome note"
        >
          <X className="h-4 w-4" />
        </button>
        <div className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-teal-50 text-teal-700">
            <Stethoscope className="h-4 w-4" />
          </span>
          <h2 id="hcp-welcome-title" className="text-base font-bold text-navy-900">
            For healthcare professionals
          </h2>
        </div>
        <p className="mt-3 text-sm leading-relaxed text-navy-600">
          This section contains scientific and technical information about 1 MEEL™ CORE for
          clinicians, dietitians and pharmacists. It is not intended as advice for individual
          patients, and the selection of any nutrition product requires individual clinical
          assessment.
        </p>
        <button onClick={dismiss} className="btn-primary mt-5 w-full sm:w-auto">
          Continue
        </button>
      </div>
    </div>
  );
}
