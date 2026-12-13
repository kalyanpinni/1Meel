import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { XCircle } from 'lucide-react';
import { SEO } from '@/components/SEO';
import { PageHero, SectionHeading } from '@/components/ui/Section';
import { RefLinks } from '@/components/professionals/RefLinks';

const notIntended = [
  'A sole source of nutrition',
  'Enteral tube administration',
  'Unsafe swallowing, or patients requiring texture-modified or thickened fluids',
  'Patients who are nil by mouth',
  'Critically ill patients',
  'Children',
  'Treatment of any disease, including disease-related malnutrition, cachexia, cancer, sepsis, renal or hepatic disease',
];

const domains: { domain: string; question: string; relevance: ReactNode }[] = [
  { domain: 'Nutritional assessment', question: 'Has malnutrition risk been screened and assessed?', relevance: <>CORE does not replace assessment; use a recognised framework such as GLIM <RefLinks ids={[21, 22]} />.</> },
  { domain: 'Oral intake adequacy', question: 'Can the patient eat and drink safely by mouth?', relevance: 'Oral use only, alongside usual diet.' },
  { domain: 'Dysphagia and swallowing safety', question: 'Are modified textures or thickened fluids required?', relevance: <>Not intended for these patients <RefLinks ids={[24]} />.</> },
  { domain: 'Gastrointestinal tolerance', question: 'Any history of intolerance to fats, fibre or sugars?', relevance: 'Contains MCT, PHGG and isomaltulose; introduce with attention to tolerance.' },
  { domain: 'Food allergy and intolerance', question: 'Legume allergy, HFI or sucrase-isomaltase deficiency?', relevance: 'Pea and guar are legumes; peanut-allergic patients warrant caution. Isomaltulose is unsuitable in HFI and SI deficiency.' },
  { domain: 'Renal, hepatic and metabolic', question: 'Is protein, MCT or glutamine a concern?', relevance: 'MCT is classically avoided in ketosis, acidosis and cirrhosis; use glutamine with caution in advanced liver disease.' },
  { domain: 'Diabetes and carbohydrate', question: 'How will carbohydrate be accounted for?', relevance: 'Isomaltulose is a sugar. No glycaemic claim is made.' },
  { domain: 'Medication and food', question: 'Do any medicines require separation from food or protein?', relevance: 'Levodopa and protein; fasting-dose bisphosphonates and levothyroxine; divalent cations with tetracyclines and fluoroquinolones; vitamin K with warfarin.' },
  { domain: 'Fluid restriction', question: 'Is fluid intake limited?', relevance: 'Account for reconstitution volume per the label.' },
  { domain: 'Individual requirements', question: 'What are the patient’s protein and energy targets?', relevance: <>Targets are individual <RefLinks ids={[3]} />.</> },
  { domain: 'Live microorganisms', question: 'Severe immunosuppression, neutropenia, central venous access, prosthetic valve or endocarditis, short bowel, recent GI surgery or severe acute pancreatitis?', relevance: 'Avoid unless the treating team approves.' },
  { domain: 'Perioperative use', question: 'Is the patient fasting for surgery?', relevance: <>Treat as food, not a clear fluid; follow the surgical protocol <RefLinks ids={[23]} />.</> },
  { domain: 'Pregnancy and lactation', question: 'Is the patient pregnant or breastfeeding?', relevance: 'Not assessed.' },
];

function ComparisonTable({ caption, headers, rows }: { caption: string; headers: string[]; rows: string[][] }) {
  return (
    <div className="overflow-x-auto rounded-2xl border border-navy-100 bg-white">
      <table className="w-full min-w-[480px] text-left text-sm">
        <caption className="px-5 pt-5 text-left text-base font-semibold text-navy-900">{caption}</caption>
        <thead className="text-xs uppercase tracking-wider text-navy-500">
          <tr>
            {headers.map((h) => (
              <th key={h} scope="col" className="px-5 py-3 font-semibold">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-navy-100">
          {rows.map((row) => (
            <tr key={row[0]}>
              {row.map((cell, i) => (
                <td key={i} className={`px-5 py-3 ${i === 0 ? 'font-medium text-navy-900' : 'text-navy-600'}`}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function ClinicalConsiderationsPage() {
  return (
    <>
      <SEO
        title="Clinical Considerations | 1 MEEL™ CORE"
        description="Exclusions, clinical domains and comparisons to consider before recommending 1 MEEL CORE."
      />

      <PageHero eyebrow="Clinical considerations" title="Questions to answer before recommending CORE.">
        <p>
          Selection of CORE requires individual clinical assessment. The domains below set out what
          to check; they are not a substitute for clinical judgement.
        </p>
      </PageHero>

      <section className="border-b border-navy-100 bg-white py-20 lg:py-24">
        <div className="container-page grid gap-10 lg:grid-cols-[1fr_1.3fr]">
          <SectionHeading eyebrow="Exclusions" title="CORE is not intended for" />
          <ul className="grid gap-3 sm:grid-cols-2">
            {notIntended.map((item) => (
              <li key={item} className="flex items-start gap-3 rounded-xl border border-rose-100 bg-rose-50 p-4 text-sm text-navy-800">
                <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-b border-navy-100 bg-cream-100 py-20 lg:py-24">
        <div className="container-page">
          <SectionHeading eyebrow="Clinical domains" title="What to consider, domain by domain." />
          <div className="mt-10 overflow-x-auto rounded-2xl border border-navy-100 bg-white">
            <table className="w-full min-w-[760px] text-left text-sm">
              <thead className="bg-cream-200 text-xs uppercase tracking-wider text-navy-500">
                <tr>
                  <th scope="col" className="px-5 py-3 font-semibold">Domain</th>
                  <th scope="col" className="px-5 py-3 font-semibold">Clinical question</th>
                  <th scope="col" className="px-5 py-3 font-semibold">Relevance to CORE</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-navy-100">
                {domains.map((d) => (
                  <tr key={d.domain} className="align-top">
                    <td className="px-5 py-4 font-medium text-navy-900">{d.domain}</td>
                    <td className="px-5 py-4 text-navy-600">{d.question}</td>
                    <td className="px-5 py-4 leading-relaxed text-navy-600">{d.relevance}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="border-b border-navy-100 bg-white py-20 lg:py-24">
        <div className="container-page">
          <SectionHeading eyebrow="Comparisons" title="How the energy sources differ." />
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <ComparisonTable
              caption="Lipid classes"
              headers={['Property', 'MCT', 'LCT']}
              rows={[
                ['Chain length', '6–12 carbons', '14+ carbons (oleic 18)'],
                ['Re-esterification', 'Largely absent', 'Yes, into chylomicrons'],
                ['Absorption route', 'Portal', 'Lymphatic'],
                ['Mitochondrial entry', 'Largely carnitine-independent (up to C8)', 'CPT1 shuttle'],
              ]}
            />
            <ComparisonTable
              caption="Carbohydrate"
              headers={['Property', 'Isomaltulose', 'Sucrose']}
              rows={[
                ['Units', 'Glucose + fructose', 'Glucose + fructose'],
                ['Linkage', 'α1→6', 'α1→β2'],
                ['Hydrolysis', 'Complete, slower', 'Complete, rapid'],
                ['Hereditary fructose intolerance', 'Unsuitable', 'Unsuitable'],
                ['SI deficiency', 'Unsuitable', 'Unsuitable'],
              ]}
            />
          </div>
          <p className="mt-4 text-xs text-navy-500">
            Sources: <RefLinks ids={[5, 6, 7, 8]} />
          </p>
        </div>
      </section>

      <section className="bg-navy-900 py-6 md:py-8">
        <div className="container-page flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <p className="max-w-2xl text-lg leading-relaxed text-navy-100">
            Every recommendation should follow individual assessment of the patient’s needs,
            diagnosis, medicines and total dietary intake.
          </p>
          <Link to="/contact?type=professional" className="btn-primary shrink-0">
            Medical enquiry
          </Link>
        </div>
      </section>
    </>
  );
}
