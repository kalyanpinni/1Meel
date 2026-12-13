import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BadgeCheck, Clock, Download, FileText, Loader2, Settings, ShieldCheck, TestTube } from 'lucide-react';
import { SEO } from '@/components/SEO';
import { FeatureCard, PageHero, SectionHeading, StatusBadge } from '@/components/ui/Section';
import { ingredients } from '@/data/ingredients';
import { downloadFormulationPdf } from '@/lib/pdf';
import { auditedEvidence } from '@/data/auditedEvidence';

const categories = Array.from(new Set(ingredients.map((i) => i.functionalCategory))).sort();

const hierarchy = [
  { level: 'Nutritional rationale', meaning: 'Why a component is included, from established nutrition science.' },
  { level: 'Ingredient evidence', meaning: 'Published research on the ingredient itself, not on CORE.' },
  { level: 'Finished-product analysis', meaning: 'Testing of CORE batches against the product record and label.' },
  { level: 'Product-specific clinical evidence', meaning: 'Studies of CORE in people, requiring product-specific research.' },
];

function PdfButton() {
  const [state, setState] = useState<'idle' | 'working' | 'error'>('idle');

  const handleClick = async () => {
    setState('working');
    try {
      await downloadFormulationPdf();
      setState('idle');
    } catch {
      setState('error');
    }
  };

  return (
    <div>
      <button type="button" onClick={handleClick} disabled={state === 'working'} className="btn-primary disabled:opacity-60">
        {state === 'working' ? <Loader2 className="h-4 w-4 animate-spin" /> : <Download className="h-4 w-4" />}
        Download as PDF
      </button>
      {state === 'error' && (
        <p className="mt-2 text-sm text-rose-700" role="alert">
          The PDF could not be created. Please try again.
        </p>
      )}
    </div>
  );
}

export function FormulationPage() {
  return (
    <>
      <SEO
        title="Formulation | 1 MEEL™ CORE"
        description="Components of 1 MEEL CORE by functional category, formulation roles and quality framework."
      />

      <PageHero
        eyebrow="Formulation"
        title="Components by functional category."
        actions={<PdfButton />}
      >
        <p>
          Every component in CORE, grouped by what it contributes and why it is there. Quantities
          are given on the approved product label and are not published here.
        </p>
      </PageHero>

      <section className="border-b border-navy-100 bg-white py-20 lg:py-24">
        <div className="container-page space-y-12">
          {categories.map((category) => (
            <div key={category}>
              <h2 id={`formulation-category-${category[0]}`} className="text-lg font-semibold text-navy-900">{category}</h2>
              <div className="mt-4 overflow-x-auto rounded-2xl border border-navy-100" role="region" aria-labelledby={`formulation-category-${category[0]}`} tabIndex={0}>
                <table aria-labelledby={`formulation-category-${category[0]}`} className="formulation-table w-full table-fixed min-w-[760px] text-left text-sm">
                  <colgroup>
                    <col className="formulation-component" />
                    <col className="formulation-role" />
                    <col className="formulation-identity" />
                    <col className="formulation-references" />
                  </colgroup>
                  <thead className="bg-cream-100 text-xs uppercase tracking-wider text-navy-500">
                    <tr>
                      <th scope="col" className="px-5 py-3 font-semibold">Component</th>
                      <th scope="col" className="px-5 py-3 font-semibold">Formulation role</th>
                      <th scope="col" className="px-5 py-3 font-semibold">Identity</th>
                      <th scope="col" className="px-5 py-3 font-semibold">References</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-navy-100">
                    {ingredients
                      .filter((i) => i.functionalCategory === category)
                      .map((item) => (
                        <tr key={item.id} className="transition-colors hover:bg-cream-50">
                          <td className="px-5 py-4 font-medium">
                            <Link
                              to={`/professionals/knowledge-center#mono-${item.id}`}
                              className="text-teal-700 underline-offset-4 hover:underline"
                            >
                              {item.name}
                            </Link>
                          </td>
                          <td className="px-5 py-4 text-navy-600">{item.formulationRole}</td>
                          <td className="px-5 py-4">
                            <StatusBadge tone="success">Documented</StatusBadge>
                          </td>
                          <td className="px-5 py-4 text-navy-600">
                            {!(auditedEvidence.find(r=>r.name===item.name)?.refs.length) ? (
                              <span className="text-navy-400">See label</span>
                            ) : (
                              <span className="flex gap-1 flex-wrap">{auditedEvidence.find(r=>r.name===item.name)?.refs.map(id=><Link className="ref-chip" key={id} to={`/professionals/evidence#ref-${id}`}>[{id}]</Link>)}</span>
                            )}
                          </td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
          <p className="rounded-xl border border-navy-100 bg-cream-100 p-5 text-sm leading-relaxed text-navy-600">
            <strong className="text-navy-900">Micronutrients.</strong> The named list of vitamins and
            minerals is printed on the product label. Individual intake from all sources should be
            considered as part of clinical assessment.
          </p>
        </div>
      </section>

      <section className="border-b border-navy-100 bg-cream-100 py-20 lg:py-24">
        <div className="container-page">
          <SectionHeading eyebrow="Evidence hierarchy" title="Four kinds of evidence, kept separate.">
            <p>
              Each table entry above links to ingredient literature. That literature supports the
              rationale for inclusion; it does not show what CORE does.
            </p>
          </SectionHeading>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {hierarchy.map((row, index) => (
              <div key={row.level} className="card">
                <span className="text-xs font-bold text-teal-700">Level {index + 1}</span>
                <h3 className="mt-2 text-base font-semibold text-navy-900">{row.level}</h3>
                <p className="mt-2 text-sm leading-relaxed text-navy-500">{row.meaning}</p>
              </div>
            ))}
          </div>
          <Link to="/professionals/evidence" className="evidence-summary-button mt-8">
            <FileText className="h-5 w-5" aria-hidden="true" />
            Full Evidence Summary
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>

      <section id="quality" className="bg-white py-20 lg:py-24">
        <div className="container-page">
          <SectionHeading eyebrow="Quality framework" title="Quality begins before the first sachet is filled." />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <FeatureCard icon={<ShieldCheck className="h-5 w-5" />} title="Know the materials">
              Raw materials are selected against defined specifications for identity, purity and
              suitability.
            </FeatureCard>
            <FeatureCard icon={<Settings className="h-5 w-5" />} title="Control the process">
              Documented procedures keep manufacturing consistent from batch to batch.
            </FeatureCard>
            <FeatureCard icon={<TestTube className="h-5 w-5" />} title="Test the finished product">
              Finished batches are analysed against the approved product record.
            </FeatureCard>
            <FeatureCard icon={<Clock className="h-5 w-5" />} title="Demonstrate shelf life">
              Stability is assessed across the intended shelf life.
            </FeatureCard>
          </div>

          <div className="mt-14 grid gap-8 rounded-2xl border border-navy-100 bg-cream-100 p-8 lg:grid-cols-2 lg:items-center">
            <div>
              <h3 className="text-2xl font-bold text-navy-900">Evidence first. Badges later.</h3>
              <p className="mt-3 text-sm leading-relaxed text-navy-600">
                We do not display certification seals, rankings or endorsements unless they are
                backed by current, verifiable documentation.
              </p>
              <Link to="/contact?type=institutional" className="btn-primary mt-6">
                Request product documentation
              </Link>
            </div>
            <ul className="space-y-3">
              {[
                'No certification badges without verifiable documentation',
                'No "clinically proven" claims without completed product-specific research',
                'No quality rankings from unverifiable sources',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-navy-700">
                  <BadgeCheck className="mt-0.5 h-4 w-4 shrink-0 text-teal-700" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
