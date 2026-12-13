import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, Users, Stethoscope } from 'lucide-react';
import { useAudience } from '@/context/AudienceContext';
import { audienceLabels, navigation, overviewPath, type Audience } from '@/config/navigation';
import { ProfessionalWelcome } from './ProfessionalWelcome';

const audienceIcons: Record<Audience, typeof Users> = {
  patients: Users,
  professionals: Stethoscope,
};

function AudienceBar() {
  const { audience, selectAudience } = useAudience();

  return (
    <div className="bg-navy-900 text-white">
      <div className="container-page flex min-h-11 items-center justify-start py-1">
        <div
          role="group"
          aria-label="Choose your audience"
          className="flex items-stretch gap-1"
        >
          {(Object.keys(audienceLabels) as Audience[]).map((key) => {
            const Icon = audienceIcons[key];
            const active = audience === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => selectAudience(key)}
                aria-pressed={active}
                className={`flex items-center justify-start gap-1.5 rounded-sm px-2 py-2 text-left text-[11px] font-semibold leading-tight transition-colors duration-200 sm:px-3 sm:text-xs ${
                  active
                    ? 'bg-cream-100 text-navy-900'
                    : 'text-navy-200 hover:bg-white/10 hover:text-white'
                }`}
              >
                <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>For {audienceLabels[key]}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { audience } = useAudience();
  const { pathname } = useLocation();
  const links = navigation[audience];

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname, audience]);
  useEffect(()=>{if(!mobileOpen)return;const key=(event:KeyboardEvent)=>{if(event.key==='Escape')setMobileOpen(false)};window.addEventListener('keydown',key);return()=>window.removeEventListener('keydown',key)},[mobileOpen]);

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-navy-900 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <header className="sticky top-0 z-50 shadow-[0_1px_0_0_rgba(15,23,42,0.06)]">
        <AudienceBar />
        <div className="border-b border-navy-100 bg-cream-100/95 backdrop-blur-sm">
          <div className="container-page flex h-16 items-center justify-between gap-6 lg:h-[4.5rem]">
            <Link
              to={overviewPath[audience]}
              className="flex shrink-0 items-center gap-2.5"
              aria-label="1 MEEL overview"
            >
              <img
                src="/1_Meel_logo_clean_vector.svg"
                alt=""
                className="h-10 w-10 object-contain"
                aria-hidden="true"
              />
              <div className="flex flex-col leading-none">
                <span className="text-base font-bold tracking-tight text-navy-900">
                  1 MEEL<sup className="text-[0.6em] font-medium text-navy-400">TM</sup>
                </span>
                <span className="text-[10px] font-medium uppercase tracking-[0.15em] text-navy-400">
                  {audience === 'professionals' ? 'Medical Information' : 'Nutrition Sciences'}
                </span>
              </div>
            </Link>

            <nav
              className="hidden xl:flex items-center gap-0.5"
              aria-label={`${audienceLabels[audience]} navigation`}
            >
              {links.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  end
                  className={({ isActive }) =>
                    `whitespace-nowrap rounded-md px-3 py-2 text-sm font-medium transition-colors duration-200 ${
                      isActive
                        ? 'text-teal-700 bg-teal-50'
                        : 'text-navy-600 hover:text-navy-900 hover:bg-navy-50'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
            </nav>

            <button
              className="xl:hidden flex h-10 w-10 items-center justify-center rounded-lg text-navy-700 hover:bg-navy-50"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>

          {mobileOpen && (
            <nav
              className="xl:hidden border-t border-navy-100 bg-cream-100 animate-fade-in"
              aria-label="Mobile navigation"
            >
              <div className="container-page flex max-h-[70vh] flex-col gap-0.5 overflow-y-auto py-3">
                {links.map((link) => (
                  <NavLink
                    key={link.path}
                    to={link.path}
                    end
                    className={({ isActive }) =>
                      `rounded-lg px-4 py-3 text-sm font-medium transition-colors ${
                        isActive ? 'text-teal-700 bg-teal-50' : 'text-navy-700 hover:bg-navy-50'
                      }`
                    }
                  >
                    {link.label}
                  </NavLink>
                ))}
                <Link to="/contact?type=product" onClick={()=>setMobileOpen(false)} className="btn-primary mt-3">Enquire About CORE</Link>
              </div>
            </nav>
          )}
        </div>
      </header>

      <ProfessionalWelcome />
    </>
  );
}
