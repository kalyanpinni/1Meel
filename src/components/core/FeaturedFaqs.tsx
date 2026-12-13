import { Link } from 'react-router-dom';
import { faqs } from '@/data/faqs';
import { Plus } from 'lucide-react';
export const featuredIds=['what-is-core','different-from-protein-powder','meal-replacement','preparation'];
export const faqDescription='Everything you need to know about CORE, its composition, intended use, preparation and availability.';
export function FeaturedFaqs(){return <section className="editorial-section" id="featured-faqs"><div className="container-page max-w-4xl"><div className="text-center"><p className="section-eyebrow">Frequently asked questions</p><h2 className="editorial-title">Your questions. Clear answers.</h2><p className="mt-4 text-navy-600">{faqDescription}</p></div><div className="mt-9">{featuredIds.map(id=>{const f=faqs.find(q=>q.id===id);return f&&<details key={id} className="faq-row group"><summary>{f.question}<Plus className="h-5 w-5 shrink-0 text-teal-700 group-open:rotate-45"/></summary><p>{f.answer}</p></details>})}</div><div className="text-center mt-8"><Link className="btn-primary" to="/faqs">Explore All FAQs</Link></div></div></section>}
