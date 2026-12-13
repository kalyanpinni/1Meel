import { Editorial, Photo, EnquiryButtons } from '@/components/ui/Editorial';
import { ProductIntro } from '@/components/core/ProductIntro';
import { NutritionSection } from '@/components/core/NutritionSection';
import { PreparationSection } from '@/components/core/PreparationSection';
import { FeaturedFaqs } from '@/components/core/FeaturedFaqs';
import { SEO } from '@/components/SEO';
import { SectionHeading } from '@/components/ui/Section';
import { InsideCore } from '@/components/core/InsideCore';
import { FamilyChecklist } from '@/components/core/FamilyChecklist';
import {
  CircleCheck,
  CircleX,
  HelpCircle,
  ShieldAlert,
  UtensilsCrossed,
  Stethoscope,
  Ban,
} from 'lucide-react';

const maySuit = [
  'eat and drink normally by mouth, and want a simple addition to their usual food',
  'have a smaller appetite than they used to, but are otherwise well',
  'find full meals hard to finish on some days',
];

const askFirst = [
  'follow a diet set for kidney, liver, heart or diabetes care, or have a fluid limit',
  'are having cancer treatment, or have a weakened immune system',
  'have a food allergy, or hereditary fructose intolerance',
  'are pregnant or breastfeeding',
  'take medicines that must be timed around food',
];

const notFor = [
  'children',
  'anyone fed through a tube',
  'anyone who has been told not to eat or drink',
  'anyone who cannot swallow safely, or who has been advised to take thickened drinks',
];

const situations = [
  {
    icon: UtensilsCrossed,
    title: 'Choosing extra nutrition by mouth',
    text: 'You are eating and drinking normally and want to add to your meals. This is the situation CORE is designed for.',
    tone: 'text-teal-700 bg-teal-50',
  },
  {
    icon: Stethoscope,
    title: 'Eating much less than you need',
    text: 'If someone has been eating far less than usual, or is losing weight without trying, start with a doctor or dietitian. They can look for the cause and decide what kind of nutrition support fits.',
    tone: 'text-amber-700 bg-amber-50',
  },
  {
    icon: Ban,
    title: 'Not able to eat or drink safely by mouth',
    text: 'People who cannot swallow safely, need thickened drinks, are on nil-by-mouth instructions or are fed through a tube need a plan from their care team. CORE is not designed for these situations.',
    tone: 'text-rose-700 bg-rose-50',
  },
];

const beforeUse = [
  'CORE is a food for adults. It is not a medicine and does not claim to treat, cure, mitigate or prevent any disease.',
  'It does not replace meals or a varied diet and is not intended as a sole source of nutrition.',
  'It is meant to be taken by mouth, alongside meals. It is not for use through a feeding tube, and it is not a thickened drink.',
  'Do not mix CORE with medicines. If a medicine has to be taken at a set time around food, ask your pharmacist how to fit CORE around it.',
  'If you cough, choke or feel food sticking when you swallow, see a doctor before using CORE.',
  'Keep out of reach of children. Always read and follow the warnings on the pack.',
];

function ListCard({
  title,
  items,
  icon: Icon,
  iconClass,
  intro,
}: {
  title: string;
  items: string[];
  icon: typeof CircleCheck;
  iconClass: string;
  intro?: string;
}) {
  return (
    <div className="card h-full">
      <h3 className="text-lg font-semibold text-navy-900">{title}</h3>
      {intro && <p className="mt-1 text-sm text-navy-500">{intro}</p>}
      <ul className="mt-5 space-y-3">
        {items.map((item) => (
          <li key={item} className="flex gap-3 text-sm leading-relaxed text-navy-700">
            <Icon className={`mt-0.5 h-4 w-4 shrink-0 ${iconClass}`} />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function CorePage() {
  return (
    <>
      <SEO
        title="CORE | 1 MEEL™"
        description="What 1 MEEL CORE is, what is inside it, who it is for, and what to check before using it."
      />

      <ProductIntro first />

      <section id="inside" className="border-b border-navy-100 bg-cream-100 py-20 lg:py-28">
        <div className="container-page">
          <SectionHeading eyebrow="The formulation architecture" title="Every component has a purpose.">
            <p>
              CORE is formulated around the contribution of the entire serving. Each component has been selected for its specific nutritional role within the formulation.
            </p>
          </SectionHeading>
          <div className="mt-12">
            <InsideCore />
          </div>
          <p className="mt-10 max-w-3xl text-sm leading-relaxed text-navy-500">
            Whether CORE is right for someone depends on everything else they eat and drink in a day,
            their health, and their care team’s advice.
          </p>
        </div>
      </section>

      <NutritionSection />
      <Editorial eyebrow="Why CORE?" title="More than a protein-focused formulation." image="convergence" alt="Four flowing ribbons converging, illustrating the whole-serving formulation" dark><p>Nutrition is not defined by a single nutrient. CORE brings together complementary protein sources, carbohydrate and lipid energy sources, dietary fibre and selected supporting nutrients in one thoughtfully structured formulation.</p><p>Our approach considers the nutritional contribution of the whole serving, rather than focusing on one ingredient in isolation.</p><div className="grid grid-cols-2 gap-x-5 gap-y-3 mt-6 text-base">{['Protein','Energy','Fibre','Supporting nutrients'].map(label=><span key={label} className="border-t border-[#C9A24A]/70 pt-2.5">{label}</span>)}</div></Editorial>
      <section id="who-its-for" className="border-b border-navy-100 bg-white py-20 lg:py-28">
        <div className="container-page">
          <SectionHeading eyebrow="Designed for everyday life" title="Extra nutrition, alongside everyday life.">
            <p>
              Nutritional needs and eating habits can vary from person to person. CORE is designed for adults who can eat and drink normally and are looking to supplement their usual dietary intake.
            </p>
          </SectionHeading>
          <div className="mt-10 grid gap-8 sm:grid-cols-3">{[['Complement your diet.','Adults looking to complement their everyday diet.'],['Smaller portions.','Adults who prefer smaller portions but are otherwise well.'],['Fits your routine.','Adults seeking a convenient supplementary nutrition option.']].map(([title,desc],i)=><figure key={title}><Photo name={`profile-${i}`} alt={desc} className="profile-image"/><figcaption><h3 className="font-serif text-2xl mt-4">{title}</h3><p className="mt-2 text-navy-600">{desc}</p></figcaption></figure>)}</div><div className="mt-12 grid gap-6 lg:grid-cols-3">
            <ListCard
              title="It may suit adults who"
              items={maySuit}
              icon={CircleCheck}
              iconClass="text-teal-700"
            />
            <ListCard
              title="Ask a doctor or dietitian first if you"
              items={askFirst}
              icon={HelpCircle}
              iconClass="text-amber-600"
            />
            <ListCard
              title="CORE is not for"
              items={notFor}
              icon={CircleX}
              iconClass="text-rose-600"
            />
          </div>

          <h3 className="mt-20 text-2xl font-bold text-navy-900">Three situations that are not the same</h3>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {situations.map(({ icon: Icon, title, text, tone }) => (
              <div key={title} className="card card-hover">
                <span className={`flex h-11 w-11 items-center justify-center rounded-xl ${tone}`}>
                  <Icon className="h-5 w-5" />
                </span>
                <h4 className="mt-4 text-base font-semibold text-navy-900">{title}</h4>
                <p className="mt-2 text-sm leading-relaxed text-navy-500">{text}</p>
              </div>
            ))}
          </div>
          <p className="mt-8 max-w-3xl text-sm leading-relaxed text-navy-500">
            These are situations, not diagnoses. CORE does not treat the reason someone is eating
            less. If eating less has lasted more than a week or two, or weight is dropping without
            trying, see a doctor first.
          </p>
        </div>
      </section>

      <section id="before-you-use" className="border-b border-navy-100 bg-navy-900 py-20 lg:py-24">
        <div className="container-page grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-500/15 text-amber-300">
              <ShieldAlert className="h-6 w-6" />
            </span>
            <h2 className="mt-5 text-3xl font-bold text-white sm:text-4xl">Before you use CORE</h2>
            <p className="mt-4 text-base leading-relaxed text-navy-200">
              Read these points, and the warnings on the pack, before anyone starts using CORE.
            </p>
          </div>
          <ul className="grid gap-3">
            {beforeUse.map((item) => (
              <li
                key={item}
                className="flex gap-3 rounded-xl border border-navy-700 bg-navy-800/50 p-4 text-sm leading-relaxed text-navy-100"
              >
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-300" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <PreparationSection />

      <section id="for-families" className="border-b border-navy-100 bg-cream-100 py-20 lg:py-28">
        <div className="container-page">
          <SectionHeading eyebrow="For those who care" title="Caring begins with understanding.">
            <p>
              Choosing nutrition for someone you care about begins with understanding their needs, preferences and circumstances. Involve them in the decision and seek professional guidance whenever necessary.
            </p>
          </SectionHeading>
          <div className="mt-12">
            <Photo name="caregiver" alt="Illustrative family discussing meals together" className="w-full mb-8"/><h3 className="text-2xl font-serif mb-5">Decide with them, not for them.</h3><FamilyChecklist />
          </div>
        </div>
      </section>

      <Editorial eyebrow="Discover CORE" title="Discover CORE by 1 MEEL." image="delivery" alt="Illustrative package handover at a home" dark><p>Find out more about CORE, its availability and how to obtain it.</p><EnquiryButtons/><div className="pack-details"><span><strong>480 g</strong>Net weight</span><span><strong>12</strong>Sachets</span><span><strong>40 g</strong>Per serving</span></div><p className="review-caption">Illustrative scene. Distribution and delivery arrangements are not yet confirmed.</p></Editorial>
      <FeaturedFaqs />
    </>
  );
}
