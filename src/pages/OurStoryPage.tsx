import { Editorial, Photo } from '@/components/ui/Editorial';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Building2, CalendarDays, FileText, MapPin } from 'lucide-react';
import { SEO } from '@/components/SEO';
import { CertificateModal } from '@/components/CertificateModal';
import { SectionHeading } from '@/components/ui/Section';
import { businessInformation } from '@/config/business';
import { useAudience } from '@/context/AudienceContext';

export function OurStoryPage() {
  const [certificateOpen, setCertificateOpen] = useState(false);
  const { audience } = useAudience();
  const productLink = audience === 'professionals' ? '/professionals/formulation' : '/core';

  return (
    <div className="story-page">
      <SEO
        title="Our Story | 1 MEEL™"
        description="Why 1 MEEL exists, how CORE is built, and the company behind it: Praharvi MeelIntel Private Limited, Tirupati."
      />

      <section className="editorial-section story-intro"><div className="container-page text-center"><p className="section-eyebrow">Our story</p><h1 className="editorial-title max-w-3xl mx-auto">It began with a simple question about nutrition.</h1></div></section>
      <Editorial eyebrow="The question" title="" image="story-question" alt="Notebook, pen and nutrition ingredients" reverse><p className="font-serif text-2xl">What happens when the nutrition an individual needs and the food they manage to consume do not always align?</p></Editorial>
      <Editorial eyebrow="The belief" title="Thoughtful formulation. Scientific responsibility." image="story-belief" alt="Ingredient still life and laboratory glassware"><p>1 MEEL was created around the belief that supplementary nutrition deserves thoughtful formulation, scientific responsibility and transparent communication.</p></Editorial>
      <Editorial eyebrow="The purpose" title="Turning philosophy into practice." image="story-purpose" alt="Illustrative meal and product presentation" reverse><p>Through CORE, we are bringing this philosophy into a practical nutritional format designed to complement everyday meals.</p></Editorial>
      <section className="vision-section editorial-dark"><div className="container-page vision-layout"><div><p className="section-eyebrow">Our vision</p><h2 className="vision-copy">Our vision is to build a <em>nutrition sciences company</em> where every <em>formulation has a purpose</em>, every <em>component has a reason</em> and every <em>claim has a foundation.</em></h2></div><Photo name="vision-team" alt="Conceptual illustration of three Indian colleagues imagining a shared vision, with golden scientific symbols" className="vision-photo" /></div></section>
      <section className="bg-white py-10 lg:py-14">
        <div className="container-page grid gap-8 lg:grid-cols-2 lg:items-start lg:gap-12">
          <div>
            <SectionHeading eyebrow="Company information" title="Built on responsibility.">
              <p>
                1 MEEL™ CORE is made by {businessInformation.displayName}, incorporated on{' '}
                {businessInformation.incorporated} as a private limited company.
              </p>
            </SectionHeading>
            <ul className="mt-8 space-y-4 text-sm text-navy-700">
              <li className="flex items-center gap-3"><MapPin className="h-4 w-4 text-teal-700" />{businessInformation.location}</li>
              <li className="flex items-center gap-3"><CalendarDays className="h-4 w-4 text-teal-700" />Incorporated {businessInformation.incorporated}</li>
              <li className="flex items-start gap-3">
                <Building2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-700" />
                Recognised by DPIIT as a startup in the food processing sector. This recognition is
                about the company, not the product.
              </li>
            </ul>
            <Link to={productLink} className="btn-primary mt-10">
              Explore CORE
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="rounded-2xl border border-navy-100 bg-cream-100 p-6 sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.15em] text-teal-700">Registration details</p>
            <div className="mt-6 divide-y divide-navy-100">
              <div className="flex items-center justify-between gap-4 pb-5">
                <div>
                  <p className="text-sm font-semibold text-navy-900">FSSAI {businessInformation.fssai.type}</p>
                  <p className="mt-0.5 font-mono text-xs text-navy-500">{businessInformation.fssai.number}</p>
                </div>
                <img src="/fssai-logo.svg" alt="FSSAI" className="h-11 w-14 object-contain" />
              </div>
              <div className="flex items-center justify-between gap-4 py-5">
                <div>
                  <p className="text-sm font-semibold text-navy-900">DPIIT Startup Recognition</p>
                  <p className="mt-0.5 font-mono text-xs text-navy-500">{businessInformation.dpiit.recognitionNumber}</p>
                  <button
                    type="button"
                    onClick={() => setCertificateOpen(true)}
                    className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-teal-700 hover:underline"
                  >
                    <FileText className="h-3.5 w-3.5" />
                    View certificate
                  </button>
                </div>
                <img src="/startup-india-logo.png" alt="Startup India" className="h-8 w-28 object-contain" />
              </div>
              <div className="pt-5">
                <p className="text-sm font-semibold text-navy-900">GST registration</p><p className="text-xs text-navy-500 mt-1">Registration documentation pending verification.</p><p className="mt-4 text-sm font-semibold text-navy-900">Legal name</p>
                <p className="mt-0.5 text-xs text-navy-500">{businessInformation.legalName}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CertificateModal
        open={certificateOpen}
        onClose={() => setCertificateOpen(false)}
        title="DPIIT Startup Recognition Certificate"
        src={`${import.meta.env.BASE_URL}${businessInformation.dpiit.certificate.replace(/^\//, '')}`}
      />
    </div>
  );
}
