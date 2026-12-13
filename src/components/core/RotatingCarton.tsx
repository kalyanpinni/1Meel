import { useEffect, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { asset } from '@/components/ui/Editorial';
export function RotatingCarton() {
  const [motion, setMotion] = useState(false);
  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setMotion(!query.matches);
    sync(); query.addEventListener('change', sync);
    return () => query.removeEventListener('change', sync);
  }, []);
  return <figure className="rotating-carton relative">
    <img className="editorial-photo w-full" src={motion ? `${import.meta.env.BASE_URL}images/core-rotation.gif` : asset('core-rotation-still')} alt="Illustrative 1 MEEL CORE carton: 12 sachets, 40 g per serve, 480 g net weight" decoding="async" />
    <button type="button" className="rotation-control" onClick={() => setMotion(v => !v)} aria-label={motion ? 'Pause product rotation' : 'Play product rotation'}>{motion ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}{motion ? 'Pause' : 'Play'}</button>
  </figure>;
}
