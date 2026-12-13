import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SEO } from '@/components/SEO';
import {
  Package,
  Stethoscope,
  Hospital,
  Handshake,
  ShieldAlert,
} from 'lucide-react';

const enquiryTypes = [
  { value: 'product', label: 'Product information', icon: <Package className="h-5 w-5" />, desc: 'Questions about CORE, its ingredients, or usage.' },
  { value: 'professional', label: 'Healthcare professionals', icon: <Stethoscope className="h-5 w-5" />, desc: 'Request professional information for clinical evaluation.' },
  { value: 'institutional', label: 'Hospitals and institutions', icon: <Hospital className="h-5 w-5" />, desc: 'Institutional procurement and documentation requests.' },
  { value: 'partnership', label: 'Distribution and partnerships', icon: <Handshake className="h-5 w-5" />, desc: 'Distribution, retail, or strategic partnership enquiries.' },
  { value: 'reaction', label: 'Report a reaction or product problem', icon: <ShieldAlert className="h-5 w-5" />, desc: 'Tell us about a suspected reaction or a quality concern. If someone is unwell, stop using it and contact a doctor first.' },
];

const typeLabelMap: Record<string, string> = {
  product: 'Product information',
  professional: 'Healthcare professionals',
  institutional: 'Hospitals and institutions',
  partnership: 'Distribution and partnerships',
  reaction: 'Report a reaction or product problem',
};

export function ContactPage() {
  const [searchParams] = useSearchParams();
  const [selectedType, setSelectedType] = useState('');
  const [skuContext, setSkuContext] = useState('');
  const [form, setForm] = useState({
    name: '',
    email: '',
    mobile: '',
    organisation: '',
    message: '',
    consent: false,
  });

  useEffect(() => {
    const type = searchParams.get('type');
    const sku = searchParams.get('sku');
    if (type && typeLabelMap[type]) {
      setSelectedType(type);
    }
    if (sku) {
      setSkuContext(sku);
      setForm((prev) => ({
        ...prev,
        message: `I would like to know more about product SKU: ${sku}.`,
      }));
    }
  }, [searchParams]);

  const handleFieldChange = (field: keyof typeof form, value: string | boolean) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => { e.preventDefault(); };

  return (
    <>
      <SEO title="Contact | 1 MEEL™" description="Contact 1 MEEL with product, professional, institutional, or partnership enquiries." />

      <section className="editorial-section"><div className="container-page"><p className="section-eyebrow">Contact 1 MEEL</p><h1 className="editorial-title">Let's connect.</h1><span className="gold-rule"/><p className="mt-5 max-w-3xl text-navy-600">Whether you are exploring CORE for yourself, supporting someone you care about, evaluating our formulation as a healthcare professional or interested in partnering with us, we welcome your enquiries.</p></div></section>
      <section className="bg-white border-y border-navy-100 py-12"><div className="container-page contact-layout"><aside><h2 className="text-2xl font-serif">How can we help?</h2><p className="mt-2 mb-5 text-sm text-navy-600">Choose the enquiry category that best suits your needs.</p><div className="contact-categories">{enquiryTypes.map(type=><button type="button" key={type.value} aria-pressed={selectedType===type.value} onClick={()=>setSelectedType(type.value)}><span className="text-teal-700 shrink-0">{type.icon}</span><span><strong>{type.label}</strong><small>{type.desc}</small></span></button>)}</div><div className="mt-7 pt-5 border-t border-navy-100"><p className="text-sm font-semibold">Email our team</p><a className="text-teal-700 underline break-all" href="mailto:support@retailindia.online">support@retailindia.online</a></div></aside><div id="enquiry-form" className="border border-navy-100 rounded-xl p-5 sm:p-8 bg-white"><form onSubmit={handleSubmit} className="space-y-5"><h2 className="text-2xl font-serif">Send your enquiry</h2><p className="text-sm text-navy-600">Fields marked * are required.</p>
                {/* Name */}
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold text-navy-700">
                    Your name <span className="text-teal-700">*</span>
                  </label>
                  <input
                    id="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => handleFieldChange('name', e.target.value)}
                    className="input-field mt-2"
                    placeholder="Your full name"
                  />
                </div>

                {/* Email */}
                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-navy-700">
                    Work or personal email <span className="text-teal-700">*</span>
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => handleFieldChange('email', e.target.value)}
                    className="input-field mt-2"
                    placeholder="you@example.com"
                  />
                </div>

                {/* Mobile */}
                <div>
                  <label htmlFor="mobile" className="block text-sm font-semibold text-navy-700">
                    Mobile number <span className="text-teal-700">*</span>
                  </label>
                  <input
                    id="mobile"
                    type="tel"
                    required
                    value={form.mobile}
                    onChange={(e) => handleFieldChange('mobile', e.target.value)}
                    className="input-field mt-2"
                    placeholder="+91 XXXXX XXXXX"
                  />
                </div>

                {/* Organisation */}
                <div>
                  <label htmlFor="organisation" className="block text-sm font-semibold text-navy-700">
                    Organisation <span className="text-navy-400 text-xs font-normal">(optional)</span>
                  </label>
                  <input
                    id="organisation"
                    type="text"
                    value={form.organisation}
                    onChange={(e) => handleFieldChange('organisation', e.target.value)}
                    className="input-field mt-2"
                    placeholder="Hospital, clinic, company, or self"
                  />
                </div>

                {/* Enquiry Type */}
                <div>
                  <label htmlFor="enquiry-type" className="block text-sm font-semibold text-navy-700">
                    What is your enquiry about? <span className="text-teal-700">*</span>
                  </label>
                  <select
                    id="enquiry-type"
                    required
                    value={selectedType}
                    onChange={(e) => setSelectedType(e.target.value)}
                    className="input-field mt-2"
                  >
                    <option value="" disabled>
                      Select an enquiry type
                    </option>
                    {enquiryTypes.map((type) => (
                      <option key={type.value} value={type.value}>
                        {type.label}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Message */}
                <div>
                  <label htmlFor="message" className="block text-sm font-semibold text-navy-700">
                    How can we help? <span className="text-teal-700">*</span>
                  </label>
                  <textarea
                    id="message"
                    required
                    rows={5}
                    value={form.message}
                    onChange={(e) => handleFieldChange('message', e.target.value)}
                    className="input-field mt-2 resize-y"
                    placeholder="Tell us about your enquiry..."
                  />
                  {skuContext && (
                    <p className="mt-2 text-xs text-teal-700">
                      Product context: SKU {skuContext} included in your message.
                    </p>
                  )}
                </div>

                {/* Consent */}
                <div className="rounded-lg border border-navy-100 bg-cream-100 p-4">
                  <label className="flex items-start gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      required
                      checked={form.consent}
                      onChange={(e) => handleFieldChange('consent', e.target.checked)}
                      className="mt-0.5 h-4 w-4 rounded border-navy-300 text-teal-700 focus:ring-teal-600"
                    />
                    <span className="text-sm leading-relaxed text-navy-600">
                      I have read the Privacy Notice and agree to the processing of my enquiry for
                      the purpose described.
                    </span>
                  </label>
                </div>

                <button type="submit" disabled className="btn-primary w-full">Submit enquiry</button><p className="text-sm text-navy-500 text-center" role="status">Online enquiry submission is not available at the moment.</p></form></div></div></section><section className="editorial-section"><div className="container-page"><div className="editorial-note"><h2 className="font-semibold">Your privacy matters.</h2><p>Please do not include patient names, test reports, prescriptions, medical photographs or other sensitive health information. Product enquiries do not constitute personal medical advice.</p><p className="mt-2">This form is not an emergency medical support channel. If someone is unwell, stop using the product and contact a doctor first.</p></div></div></section>
    </>
  );
}
