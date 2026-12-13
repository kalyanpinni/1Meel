import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Shield } from 'lucide-react';
import { PrivacyModal } from './PrivacyModal';
import { useAudience } from '@/context/AudienceContext';
import { audienceLabels, navigation } from '@/config/navigation';

export function Footer() {
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const { audience } = useAudience();

  return (
    <>
      <footer className="site-footer border-t border-navy-100 bg-cream-100">
        <div className="container-page py-12 lg:py-16">
          <div className="grid gap-10 lg:grid-cols-3">
            <div>
              <div className="flex items-center gap-2.5">
                <img
                  src="/1_Meel_logo_clean_vector.svg"
                  alt=""
                  className="h-11 w-11 object-contain"
                  aria-hidden="true"
                />
                <div className="flex flex-col leading-none">
                  <span className="text-base font-bold tracking-tight text-navy-900">
                    1 MEEL<sup className="text-[0.6em] font-medium text-navy-400">TM</sup>
                  </span>
                  <span className="text-[10px] font-medium uppercase tracking-[0.15em] text-navy-400">
                    Nutrition Sciences
                  </span>
                </div>
              </div>
              <p className="mt-4 max-w-xs text-sm leading-relaxed text-navy-500">
                Beside the plate, not instead of it. Meals stay the foundation.
              </p><Link to="/contact?type=product" className="btn-primary mt-5">Enquire About CORE</Link>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.15em] text-navy-400">
                {audienceLabels[audience]}
              </h3>
              <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2">
                {navigation[audience].map((link) => (
                  <li key={link.path}>
                    <Link
                      to={link.path}
                      className="text-sm text-navy-600 transition-colors hover:text-teal-700"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.15em] text-navy-400">
                Medical and product notice
              </h3>
              <div className="mt-4 flex items-start gap-2.5 rounded-lg border border-navy-100 bg-cream-100 p-4">
                <Shield className="mt-0.5 h-4 w-4 shrink-0 text-teal-700" />
                <p className="text-xs leading-relaxed text-navy-500">
                  1 MEEL™ CORE is a food product. It is not a medicine and does not claim to treat,
                  cure, mitigate or prevent any disease. It does not replace a varied diet or
                  medical care. Information on this website is general and is not personal medical
                  advice.
                </p>
              </div>
              <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
                <button
                  onClick={() => setPrivacyOpen(true)}
                  className="text-sm font-medium text-navy-600 underline decoration-navy-200 underline-offset-4 transition-colors hover:text-teal-700 hover:decoration-teal-400"
                >
                  Manage privacy preferences
                </button>
                <Link
                  to="/contact?type=reaction"
                  className="text-sm font-medium text-navy-600 underline decoration-navy-200 underline-offset-4 transition-colors hover:text-teal-700 hover:decoration-teal-400"
                >
                  Report a reaction or product problem
                </Link>
              </div>
            </div>
          </div>

          <div className="mt-12 flex flex-col gap-3 border-t border-navy-100 pt-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs text-navy-400">
              &copy; {new Date().getFullYear()} 1 MEEL<sup>TM</sup> / Praharvi MeelIntel Private
              Limited, Tirupati, India. All rights reserved.
            </p>
            <p className="text-xs text-navy-400">
              We aim to meet WCAG 2.2 AA. If something is hard to use,{' '}
              <Link to="/contact" className="underline underline-offset-2 hover:text-teal-700">
                tell us
              </Link>
              .
            </p>
          </div>
        </div>
      </footer>

      <PrivacyModal open={privacyOpen} onClose={() => setPrivacyOpen(false)} />
    </>
  );
}
