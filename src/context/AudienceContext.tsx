import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  DEFAULT_AUDIENCE,
  audienceForPath,
  overviewPath,
  type Audience,
} from '@/config/navigation';

const STORAGE_KEY = '1meel_audience';

function readStoredAudience(): Audience {
  try {
    const value = localStorage.getItem(STORAGE_KEY);
    return value === 'professionals' || value === 'patients' ? value : DEFAULT_AUDIENCE;
  } catch {
    return DEFAULT_AUDIENCE;
  }
}

interface AudienceContextValue {
  audience: Audience;
  selectAudience: (next: Audience) => void;
}

const AudienceContext = createContext<AudienceContextValue | null>(null);

export function AudienceProvider({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const [stored, setStored] = useState<Audience>(readStoredAudience);

  const routeAudience = audienceForPath(pathname);
  const audience = routeAudience ?? stored;

  useEffect(() => {
    if (routeAudience && routeAudience !== stored) setStored(routeAudience);
  }, [routeAudience, stored]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, stored);
    } catch {
      // Storage can be unavailable in private browsing; the choice then lasts for the session only.
    }
  }, [stored]);

  const selectAudience = useCallback(
    (next: Audience) => {
      if (next === audience) return;
      setStored(next);
      navigate(overviewPath[next]);
    },
    [navigate, audience],
  );

  const value = useMemo(() => ({ audience, selectAudience }), [audience, selectAudience]);

  return <AudienceContext.Provider value={value}>{children}</AudienceContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAudience(): AudienceContextValue {
  const context = useContext(AudienceContext);
  if (!context) throw new Error('useAudience must be used inside AudienceProvider');
  return context;
}
