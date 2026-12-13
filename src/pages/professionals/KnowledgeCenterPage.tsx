import { Editorial } from '@/components/ui/Editorial';
import { ResourceLibrary } from '@/components/professionals/ResourceLibrary';
import { references } from '@/data/references';
import { auditedEvidence } from '@/data/auditedEvidence';
import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown, FileText, ShieldAlert, Stethoscope } from 'lucide-react';
import { SEO } from '@/components/SEO';
import { SectionHeading, StatusBadge } from '@/components/ui/Section';
import { ingredients, type Monograph } from '@/data/ingredients';

const monographFields: [keyof Monograph, string][] = [
  ['identity', 'Identity'],
  ['biochemistry', 'Biochemistry'],
  ['physiology', 'Physiology'],
  ['rationale', 'Rationale for inclusion'],
  ['evidence', 'Evidence'],
  ['limitations', 'Limitations'],
];

const qa = [
  ['Has CORE been studied clinically?', 'Evidence cited on this site concerns individual ingredients; it should not be interpreted as evidence of the clinical effectiveness of CORE as a finished formulation.'],
  ['Can CORE be used as a sole source of nutrition?', 'No. It is supplementary and used alongside the usual diet.'],
  ['Can CORE be given via an enteral tube?', 'No. It is for oral use only.'],
  ['How is protein quality addressed?', 'Pea and rice isolates are combined for complementary amino acid profiles; DIAAS is the reference method for protein quality.'],
  ['Why isomaltulose rather than sucrose?', 'It is a fully digestible disaccharide hydrolysed more slowly than sucrose. No glycaemic claim is made.'],
  ['Why include glutamine given REDOXS?', 'REDOXS concerned high-dose intravenous plus enteral glutamine in critically ill ventilated patients. CORE is an oral food and is not for critically ill patients.'],
  ['Can CORE be taken before surgery?', 'Treat it as food, not a clear fluid, and follow the local surgical fasting protocol.'],
  ['Is CORE suitable in chronic kidney disease?', 'Protein and electrolyte needs in CKD are individual. Use only on the advice of the treating nephrology team.'],
  ['Is CORE suitable in diabetes?', 'It contains carbohydrate, including isomaltulose. Account for it in the patient’s plan; no glycaemic claim is made.'],
  ['Is CORE vegan or allergen-free?', 'No vegan claim is made. Pea and guar are legumes; refer to the allergen information on the label.'],
  ['How can I get further information?', 'See the contact page for available contact information. Online enquiry submission is currently unavailable.'],
];

export function KnowledgeCenterPage() {
  const { hash } = useLocation();

  useEffect(() => {
    if (!hash.startsWith('#mono-')) return;
    const el = document.getElementById(hash.slice(1));
    if (el instanceof HTMLDetailsElement) el.open = true;
  }, [hash]);

  return (
    <>
      <SEO
        title="Knowledge Center | 1 MEEL™ CORE"
        description="Scientific resources, ingredient monographs and professional Q&A for 1 MEEL CORE."
      />

      <Editorial first eyebrow="Knowledge Center" title="Science, made accessible." image="library" alt="Illustrative open book with scientific document symbols"><p>Explore our scientific product information, formulation rationale, ingredient monographs, evidence summaries and reference library.</p></Editorial>
      <ResourceLibrary />
      <section id="monographs" className="border-b border-navy-100 bg-white py-20 lg:py-24">
        <div className="container-page">
          <SectionHeading eyebrow="Ingredient monographs" title="Nine components, documented." />
          <div className="mt-10 space-y-4">
            {ingredients.map((item) => (
              <details key={item.id} id={`mono-${item.id}`} className="group rounded-2xl border border-navy-100 open:shadow-sm">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-6">
                  <div>
                    <h3 className="text-lg font-semibold text-navy-900">{item.name}</h3>
                    <p className="mt-1 text-sm text-navy-500">{item.functionalCategory}</p>
                  </div>
                  <ChevronDown className="h-5 w-5 shrink-0 text-navy-400 transition-transform group-open:rotate-180" />
                </summary>
                <div className="grid gap-6 border-t border-navy-100 p-6 md:grid-cols-2">
                  {monographFields.map(([key, label]) => (
                    <div key={key}>
                      <p className="text-xs font-semibold uppercase tracking-wider text-teal-700">{label}</p>
                      <p className="mt-1.5 text-sm leading-relaxed text-navy-700">{key==='evidence' ? auditedEvidence.find(r=>r.name===item.name)?.summary || item.monograph[key] : item.monograph[key]}</p>
                    </div>
                  ))}
                  <div className="flex flex-wrap items-center gap-3 md:col-span-2">
                    <span className="text-sm font-medium text-navy-900">Ingredient-level evidence only.</span>
                    {auditedEvidence.find(r=>r.name===item.name)?.refs.map(id=><Link key={id} className="ref-chip" to={`/professionals/evidence#ref-${id}`}>[{id}]</Link>)}
                  </div>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section id="qa" className="border-b border-navy-100 bg-cream-100 py-20 lg:py-24">
        <div className="container-page max-w-4xl">
          <SectionHeading eyebrow="Scientific Q&A" title="Questions professionals ask." />
          <div className="mt-10 divide-y divide-navy-100 rounded-2xl border border-navy-100 bg-white">
            {qa.map(([q, a]) => (
              <details key={q} className="group p-6">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-semibold text-navy-900">
                  {q}
                  <ChevronDown className="h-5 w-5 shrink-0 text-navy-400 transition-transform group-open:rotate-180" />
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-navy-600">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section id="supporting-literature" className="editorial-section bg-white"><div className="container-page"><SectionHeading eyebrow="Additional supporting literature" title="References for existing clinical and rationale content."><p>These original references retain their own numbering, separate from the 15-reference audited Evidence library. Reconcile with medical review before publication.</p></SectionHeading><ol className="mt-8 divide-y divide-navy-100">{references.map(r=><li id={`legacy-ref-${r.id}`} key={r.id} className="py-4 text-sm"><span className="font-semibold text-teal-700">L{r.id}. </span>{r.citation}<div className="flex gap-3 mt-2">{r.links.map(l=><a key={l.url} href={l.url} target="_blank" rel="noreferrer" className="text-teal-700 underline">{l.label}</a>)}</div></li>)}</ol></div></section>
      <section className="bg-white py-20 lg:py-24">
        <div className="container-page grid gap-6 lg:grid-cols-3">
          <div className="card">
            <FileText className="h-6 w-6 text-teal-700" />
            <h3 className="mt-4 text-lg font-semibold text-navy-900">Professional Information Sheet</h3>
            <div className="mt-2"><StatusBadge tone="neutral">In company review</StatusBadge></div>
            <p className="mt-3 text-sm leading-relaxed text-navy-500">
              A printable sheet is being finalised. See contact information for further details.
            </p>
            <Link to="/contact?type=professional" className="btn-secondary mt-5">Request a copy</Link>
          </div>
          <div className="card">
            <Stethoscope className="h-6 w-6 text-teal-700" />
            <h3 className="mt-4 text-lg font-semibold text-navy-900">Medical enquiry</h3>
            <p className="mt-3 text-sm leading-relaxed text-navy-500">
              Questions about formulation, evidence or clinical use.
            </p>
            <Link to="/contact?type=professional" className="btn-primary mt-5">Contact our team</Link>
          </div>
          <div className="card border-rose-100">
            <ShieldAlert className="h-6 w-6 text-rose-600" />
            <h3 className="mt-4 text-lg font-semibold text-navy-900">Adverse events</h3>
            <p className="mt-3 text-sm leading-relaxed text-navy-500">
              Report a suspected reaction or product quality problem.
            </p>
            <Link to="/contact?type=reaction" className="btn-secondary mt-5">Report a reaction</Link>
          </div>
        </div>
      </section>
    </>
  );
}
