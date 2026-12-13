import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SEO } from '@/components/SEO';
import { PageHero, SectionHeading } from '@/components/ui/Section';
import { RefLinks } from '@/components/professionals/RefLinks';

interface Topic {
  id: string;
  title: string;
  established: ReactNode;
  rationale: ReactNode;
}

const topics: Topic[] = [
  {
    id: 'protein-energy',
    title: 'Protein and energy as a combined objective',
    established: (
      <>
        Protein requirements in older adults and in illness are often higher than population
        reference intakes, and protein is used more effectively when energy intake is adequate{' '}
        <RefLinks ids={[3, 4]} />.
      </>
    ),
    rationale: 'CORE pairs protein with carbohydrate and lipid energy in one serving rather than supplying protein alone.',
  },
  {
    id: 'pea-rice',
    title: 'Pea and rice protein complementarity',
    established: (
      <>
        Pea protein is relatively higher in lysine and lower in methionine plus cysteine; rice
        protein shows the reverse pattern. Protein quality is assessed by DIAAS{' '}
        <RefLinks ids={[1, 2]} />.
      </>
    ),
    rationale: 'Combining the two isolates broadens the indispensable amino acid profile of the plant protein base.',
  },
  {
    id: 'isomaltulose',
    title: 'Isomaltulose as the carbohydrate source',
    established: (
      <>
        Isomaltulose is glucose and fructose joined by an α1→6 linkage, compared with α1→β2 in
        sucrose. It is fully digested by sucrase-isomaltase, but more slowly <RefLinks ids={[5, 6]} />.
      </>
    ),
    rationale: 'A fully digestible disaccharide energy source. No glycaemic claim is made for CORE.',
  },
  {
    id: 'lipids',
    title: 'MCT and high-oleic sunflower oil',
    established: (
      <>
        Medium-chain fatty acids are absorbed mainly via the portal vein and enter mitochondria
        largely independently of carnitine up to C8; long-chain fats travel via lymph in
        chylomicrons <RefLinks ids={[7, 8]} />. MCT is classically avoided in ketosis, acidosis and
        cirrhosis. High-oleic sunflower oil supplies long-chain monounsaturated fat <RefLinks ids={[9]} />.
      </>
    ),
    rationale: 'Two lipid classes provide energy through different absorptive routes.',
  },
  {
    id: 'phgg',
    title: 'Partially hydrolysed guar gum',
    established: (
      <>
        PHGG is a galactomannan with a β(1→4) mannose backbone and α(1→6) galactose side chains.
        Partial hydrolysis gives low viscosity; it is fermented to short-chain fatty acids{' '}
        <RefLinks ids={[8, 10]} />.
      </>
    ),
    rationale: 'Soluble, fermentable fibre that does not thicken the drink.',
  },
  {
    id: 'glutamine',
    title: 'Free L-glutamine',
    established: (
      <>
        Glutamine is conditionally indispensable and a fuel for rapidly dividing cells. In REDOXS,
        high-dose intravenous plus enteral glutamine in ventilated patients with multi-organ failure
        was associated with harm <RefLinks ids={[11, 12]} />.
      </>
    ),
    rationale:
      'Included as a supporting constituent in an oral food for people who are not critically ill. CORE is not for critically ill patients.',
  },
  {
    id: 'live-culture',
    title: 'Bacillus coagulans SNZ 1969',
    established: (
      <>
        Probiotic effects are strain-specific <RefLinks ids={[13]} />. The species has been
        reclassified as Heyndrickxia coagulans <RefLinks ids={[20]} />. Published trials of this
        strain are small and supplier-affiliated <RefLinks ids={[16, 17, 18, 19]} />. It holds US FDA
        GRAS notice GRN 000597 <RefLinks ids={[15]} />, which is not an Indian approval.
      </>
    ),
    rationale: 'A spore-forming culture chosen for stability in a powder. No health claim is made for it in CORE.',
  },
];

export function RationalePage() {
  return (
    <>
      <SEO
        title="Rationale | 1 MEEL™ CORE"
        description="The scientific rationale for each component of 1 MEEL CORE, separating established science from reasons for inclusion."
      />

      <PageHero compactBottom eyebrow="Rationale" title="Four clear reasons for the design.">
        <p>
          For each component we separate what is established in the literature from our rationale
          for including it. The rationale is not a claim for CORE.
        </p>
      </PageHero>

      <section className="border-b border-navy-100 bg-cream-100 pt-4 md:pt-6 pb-16">
        <div className="container-page grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ['Protein first', 'Plant protein from two complementary sources.'],
            ['Energy alongside', 'Carbohydrate and two lipid classes in the same serving.'],
            ['Tolerability', 'Low-viscosity fibre; finished-product characteristics require verification.'],
            ['Restraint', 'Few supporting constituents, each named and justified.'],
          ].map(([title, text], index) => (
            <div key={title} className="card">
              <span className="text-xs font-bold text-teal-700">0{index + 1}</span>
              <h2 className="mt-2 text-base font-semibold text-navy-900">{title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-navy-500">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white py-20 lg:py-24">
        <div className="container-page">
          <SectionHeading eyebrow="Component by component" title="Established science, then rationale." />
          <div className="mt-12 space-y-6">
            {topics.map((topic) => (
              <article key={topic.id} id={topic.id} className="rounded-2xl border border-navy-100 p-6 lg:p-8">
                <h3 className="text-xl font-semibold text-navy-900">{topic.title}</h3>
                <div className="mt-5 grid gap-6 lg:grid-cols-2">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-emerald-700">Established</p>
                    <p className="mt-2 text-sm leading-relaxed text-navy-700">{topic.established}</p>
                  </div>
                  <div className="rounded-xl bg-cream-100 p-5">
                    <p className="text-xs font-semibold uppercase tracking-wider text-navy-500">
                      Rationale for inclusion (not a claim for CORE)
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-navy-700">{topic.rationale}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
          <Link to="/professionals/evidence" className="btn-primary mt-12">
            Evidence summary
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
