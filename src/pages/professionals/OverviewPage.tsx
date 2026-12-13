import { Editorial } from '@/components/ui/Editorial';
import { Link } from 'react-router-dom';
import { Info, Layers, Scale, XCircle } from 'lucide-react';
import { SEO } from '@/components/SEO';
import { SectionHeading } from '@/components/ui/Section';

const architecture = [
  {
    title: 'Macronutrient core',
    items: ['Protein: pea and rice protein isolates', 'Carbohydrate: isomaltulose', 'Lipid: MCT and high-oleic sunflower oil'],
  },
  {
    title: 'Supporting constituents',
    items: ['Partially hydrolysed guar gum (PHGG)', 'Free L-glutamine', 'Bacillus coagulans SNZ 1969'],
  },
  { title: 'Micronutrient premix', items: ['Selected vitamins and minerals; named list on the product label'] },
  { title: 'Total dietary intake', items: ['Considered alongside usual diet and individually assessed'] },
];


const wholeServing = [
  'What the full serving contributes, not one headline ingredient',
  'Why each component is present, stated in writing',
  'How components behave together once reconstituted',
  'What is demonstrated for the finished product, kept apart from ingredient literature',
];

const notFor = [
  'A sole source of nutrition',
  'Enteral tube administration',
  'Patients requiring texture-modified or thickened fluids',
  'A substitute for nutritional screening or assessment',
];

export function ProfessionalsOverviewPage() {
  return (
    <>
      <SEO
        title="For Healthcare Professionals | 1 MEEL™ CORE"
        description="Formulation architecture, intended use and evidence status of 1 MEEL CORE for healthcare professionals."
      />

      <Editorial first dark eyebrow="Formulation · Rationale · Evidence" title="CORE — Formulation, rationale and scientific evidence." image="hcp-layers" alt="Illustrative formulation layers, not representative of ingredient proportions"><p>A multi-component supplementary nutrition formulation incorporating complementary plant protein isolates, carbohydrate and lipid energy sources, soluble dietary fibre, L-glutamine, Bacillus coagulans SNZ 1969 and selected micronutrients in a single 40 g serving.</p><p>Explore the formulation architecture, ingredient-level evidence and clinical considerations.</p><div className="flex flex-wrap gap-3 mt-7"><a href="#scientific-summary" className="btn-primary">Scientific Product Overview</a><Link to="/professionals/formulation" className="btn-secondary">Explore Formulation</Link></div><p className="review-caption">Illustrative formulation architecture — not intended to represent ingredient proportions or analytical composition.</p></Editorial>
      <section id="scientific-summary" className="editorial-section bg-white"><div className="container-page"><SectionHeading eyebrow="Scientific product overview" title="CORE at a glance."/><div className="grid gap-6 grid-cols-2 md:grid-cols-5 mt-8">{['Multi-component formulation','Plant protein led','Single 40 g serving','Supplementary nutrition','Ingredient-level evidence'].map((item,i)=><div key={item} className="border-t-2 border-amber-400 pt-4"><span className="text-teal-700 text-xs">0{i+1}</span><h3 className="mt-2 text-base font-semibold">{item}</h3></div>)}</div><p className="editorial-note mt-7">Ingredient-level evidence should not be interpreted as evidence of the clinical effectiveness of CORE as a finished formulation.</p></div></section>
      <section className="border-b border-navy-100 bg-white py-20 lg:py-24">
        <div className="container-page grid gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Intended use" title="Oral, supplementary, individually assessed.">
              <p>
                For adults who can eat and drink safely by mouth, used alongside their usual diet.
                Selection requires individual clinical assessment.
              </p>
            </SectionHeading>
            <ul className="mt-8 space-y-3">
              {notFor.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-navy-700">
                  <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
                  Not {item.charAt(0).toLowerCase() + item.slice(1)}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-amber-200 bg-amber-50 p-8">
            <div className="flex items-center gap-3">
              <Info className="h-5 w-5 text-amber-700" />
              <h3 className="text-lg font-semibold text-navy-900">Important limitations</h3>
            </div>
            <ul className="mt-5 space-y-3 text-sm leading-relaxed text-navy-700">
              <li>Evidence cited on this site concerns individual ingredients unless stated otherwise.</li>
              <li>Ingredient evidence does not demonstrate the effect of the finished product.</li>
              <li>
                CORE is a food product. It is not a medicine and does not treat, cure, mitigate or
                prevent any disease.
              </li>
              <li>Composition and directions are as printed on the approved product label.</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="border-b border-navy-100 bg-cream-100 py-20 lg:py-24">
        <div className="container-page">
          <SectionHeading eyebrow="Formulation architecture" title="Four layers, each with a stated role." />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {architecture.map((layer, index) => (
              <div key={layer.title} className="card card-hover">
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-teal-50 text-sm font-bold text-teal-700">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <Layers className="h-4 w-4 text-navy-300" />
                </div>
                <h3 className="mt-4 text-base font-semibold text-navy-900">{layer.title}</h3>
                <ul className="mt-3 space-y-2">
                  {layer.items.map((item) => (
                    <li key={item} className="text-sm leading-relaxed text-navy-500">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-navy-100 bg-white py-20 lg:py-24">
        <div className="container-page grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-start">
          <SectionHeading eyebrow="Clinical discipline" title="A nutrition formula should explain itself.">
            <p>
              We evaluate CORE as a whole serving. Each decision is documented so a clinician can
              see what is present, why, and what has and has not been shown.
            </p>
          </SectionHeading>
          <ul className="space-y-4">
            {wholeServing.map((item) => (
              <li key={item} className="flex items-start gap-3 rounded-xl border border-navy-100 bg-cream-50 p-4 text-sm text-navy-700">
                <Scale className="mt-0.5 h-4 w-4 shrink-0 text-teal-700" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="editorial-section"><div className="container-page flex flex-wrap gap-3"><Link to="/professionals/clinical-considerations" className="btn-primary">Clinical considerations</Link><Link to="/professionals/knowledge-center" className="btn-secondary">Knowledge Center</Link></div></section>
    </>
  );
}
