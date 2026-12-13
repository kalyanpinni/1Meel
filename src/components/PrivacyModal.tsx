import { useEffect, useState } from 'react';
import { X, Cookie } from 'lucide-react';

const CONSENT_KEY = '1meel_privacy_consent';

interface PrivacyModalProps {
  open: boolean;
  onClose: () => void;
}

export function PrivacyModal({ open, onClose }: PrivacyModalProps) {
  const [analytics, setAnalytics] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem(CONSENT_KEY);
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        setAnalytics(parsed.analytics ?? false);
      } catch {
        // ignore
      }
    }
  }, [open]);

  if (!open) return null;

  const handleSave = (analyticsChoice: boolean) => {
    localStorage.setItem(
      CONSENT_KEY,
      JSON.stringify({ analytics: analyticsChoice, timestamp: new Date().toISOString() }),
    );
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="privacy-modal-title"
    >
      <div className="absolute inset-0 bg-navy-900/40 backdrop-blur-sm" onClick={onClose} />

      <div className="relative w-full max-w-lg rounded-2xl border border-navy-100 bg-white p-6 shadow-2xl sm:p-8 animate-fade-in-up">
        <button
          onClick={onClose}
          className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-lg text-navy-400 hover:bg-navy-50 hover:text-navy-700"
          aria-label="Close privacy preferences"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="flex items-center gap-2.5">
          <Cookie className="h-5 w-5 text-teal-700" />
          <h2 id="privacy-modal-title" className="text-lg font-bold text-navy-900">
            Privacy Preferences
          </h2>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-navy-600">
          We use essential cookies to keep the site working. With your permission, we may also use
          analytics cookies to understand how visitors use the website so we can improve it. You
          can change your choice at any time.
        </p>

        <div className="mt-6 rounded-xl border border-navy-100 bg-cream-100 p-4">
          <label className="flex items-start gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={analytics}
              onChange={(e) => setAnalytics(e.target.checked)}
              className="mt-0.5 h-4 w-4 rounded border-navy-300 text-teal-700 focus:ring-teal-600"
            />
            <div>
              <span className="text-sm font-semibold text-navy-900">Analytics cookies</span>
              <p className="text-xs leading-relaxed text-navy-500 mt-0.5">
                Allow anonymous usage data to be collected so we can improve the website experience.
              </p>
            </div>
          </label>
        </div>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-end">
          <button
            onClick={() => handleSave(false)}
            className="btn-secondary"
          >
            Decline analytics
          </button>
          <button onClick={() => handleSave(analytics)} className="btn-primary">
            Save preferences
          </button>
        </div>
      </div>
    </div>
  );
}
