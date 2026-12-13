import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Sprout, Flame, Sparkles, Info, X, type LucideIcon } from 'lucide-react';
import { ingredientGroups, ingredients, type IngredientGroup } from '@/data/ingredients';
import { Photo } from '@/components/ui/Editorial';

const icons: Record<IngredientGroup, LucideIcon> = {
  protein: Sprout, energy: Flame, support: Sparkles, micro: Info,
};
const groups: IngredientGroup[] = ['protein', 'energy', 'support', 'micro'];

export function InsideCore() {
  const { hash } = useLocation();
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement | null>(null);
  const backdropPointer = useRef(false);
  const selected = ingredients.find(i => i.id === selectedId);
  const isOpen = Boolean(selected);
  const Icon = selected ? icons[selected.group] : null;

  // Preserve existing ingredient deep links; normal visits have no open modal.
  useEffect(() => {
    const match = hash.match(/^#inside-(.+)$/);
    if (match && ingredients.some(i => i.id === match[1])) {
      trigger.current = document.getElementById(`inside-${match[1]}`) as HTMLButtonElement | null;
      setSelectedId(match[1]);
    }
  }, [hash]);

  // Native dialog provides a modal top layer, background inertness and focus containment.
  useEffect(() => {
    const el = dialog.current;
    if (!el) return;
    if (isOpen && !el.open) el.showModal();
    if (!isOpen && el.open) el.close();
    if (!isOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = previousOverflow; };
  }, [isOpen]);

  function closeDetails() {
    setSelectedId(null);
  }

  function handleClosed() {
    setSelectedId(null);
    backdropPointer.current = false;
    trigger.current?.focus({ preventScroll: true });
  }

  function groupBlock(group: IngredientGroup) {
    const GroupIcon = icons[group];
    return (
      <section className={`orbit-group ${selected?.group === group ? 'orbit-active' : ''}`} key={group}>
        <div className="flex gap-2 items-center">
          <GroupIcon className="w-5 h-5 text-teal-700 shrink-0" aria-hidden="true" />
          <h3 className="text-lg font-semibold">{ingredientGroups[group].label}</h3>
        </div>
        <p className="text-sm text-navy-600 leading-relaxed mt-2">{ingredientGroups[group].summary}</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {ingredients.filter(i => i.group === group).map(i => (
            <button
              id={`inside-${i.id}`}
              key={i.id}
              type="button"
              aria-haspopup="dialog"
              aria-controls="inside-core-detail"
              data-active={selectedId === i.id}
              className="ingredient-choice"
              onClick={e => {
                trigger.current = e.currentTarget;
                setSelectedId(i.id);
              }}
            >{i.name}</button>
          ))}
        </div>
      </section>
    );
  }

  return (
    <>
      <p className="mb-4 text-sm text-navy-600">Select an ingredient to explore its role in CORE.</p>
      <div className="orbit-layout">
        <div className="orbit-side">{groups.slice(0, 2).map(groupBlock)}</div>
        <div className="orbit-visual">
          <Photo name="architecture" alt="Illustrative CORE nucleus surrounded by four ingredient clusters; not ingredient proportions" />
          <p className="text-xs text-navy-600 text-center mt-3">Illustrative formulation architecture — roles, not amounts.</p>
        </div>
        <div className="orbit-side">{groups.slice(2).map(groupBlock)}</div>
      </div>
      <dialog
        ref={dialog}
        id="inside-core-detail"
        className="ingredient-dialog"
        aria-labelledby="ingredient-dialog-title"
        onCancel={e => { e.preventDefault(); closeDetails(); }}
        onClose={handleClosed}
        onPointerDown={e => { backdropPointer.current = e.target === e.currentTarget; }}
        onPointerCancel={() => { backdropPointer.current = false; }}
        onClick={e => {
          if (backdropPointer.current && e.target === e.currentTarget) closeDetails();
          backdropPointer.current = false;
        }}
      >
        {selected && Icon && (
          <div className="ingredient-dialog-panel">
            <div className="ingredient-dialog-header">
              <div className="flex items-start gap-3 min-w-0">
                <span className="ingredient-dialog-icon"><Icon className="w-6 h-6" aria-hidden="true" /></span>
                <div className="min-w-0">
                  <p className="section-eyebrow">{ingredientGroups[selected.group].label}</p>
                  <h2 id="ingredient-dialog-title" className="font-serif text-2xl sm:text-3xl mt-1 break-words">{selected.name}</h2>
                </div>
              </div>
              <button type="button" className="ingredient-dialog-close" onClick={closeDetails} aria-label="Close ingredient details">
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
            <div className="ingredient-dialog-content">
              <dl className="space-y-5">
                <div><dt className="font-semibold">What it is</dt><dd className="mt-2 text-navy-600 leading-relaxed">{selected.patient.what}</dd></div>
                <div><dt className="font-semibold">Why it is included</dt><dd className="mt-2 text-navy-600 leading-relaxed">{selected.patient.why}</dd></div>
              </dl>
              <p className="editorial-note mt-5">{selected.patient.note}</p>
            </div>
            <div className="ingredient-dialog-footer">
              <button type="button" className="btn-primary" onClick={closeDetails}>Close</button>
            </div>
          </div>
        )}
      </dialog>
      <p className="text-xs text-navy-600 mt-4">The final ingredient list, in the order and form the law requires, is printed on the product label. Amounts are not shown on this website.</p>
    </>
  );
}
