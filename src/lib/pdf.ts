import { ingredients } from '@/data/ingredients';
import { auditedEvidence, auditedReferences } from '@/data/auditedEvidence';
import { businessInformation } from '@/config/business';
export type ScientificDocument = 'overview'|'components'|'rationale'|'monographs'|'evidence'|'references';
export const documentTitles: Record<ScientificDocument,string> = {
 overview:'CORE – Scientific Product Overview', components:'CORE Components by Functional Category', rationale:'CORE Formulation Rationale', monographs:'Ingredient Monographs', evidence:'Ingredient Evidence Matrix', references:'Scientific Reference Library',
};
export const pdfFilename = (key:ScientificDocument) => `1MEEL_${key}_review.pdf`;
export async function createScientificPdf(key:ScientificDocument) {
 const { jsPDF } = await import('jspdf');
 const doc = new jsPDF({unit:'mm',format:'a4'});
 const margin=18, width=174, bottom=275; let y=20;
 const clean=(s:string)=>s.replace(/[–—]/g,'-').replace(/[‘’]/g,"'").replace(/[“”]/g,'"').replace(/…/g,'...').replace(/™/g,' (TM)');
 const header=()=>{doc.setTextColor(16,42,67);doc.setFontSize(9);doc.setFont('helvetica','bold');doc.text('1 MEEL | SCIENTIFIC INFORMATION - REVIEW COPY',margin,11);doc.setDrawColor(201,162,74);doc.line(margin,14,192,14);y=22;};
 header();
 const write=(text:string,size=10,bold=false,gap=3,link?:string)=>{doc.setFont('helvetica',bold?'bold':'normal');doc.setFontSize(size);doc.setTextColor(16,42,67);const lines=doc.splitTextToSize(clean(text),width) as string[];const lineHeight=size*.46;for(const line of lines){if(y+lineHeight>bottom){doc.addPage();header();doc.setFont('helvetica',bold?'bold':'normal');doc.setFontSize(size);}doc.text(line,margin,y);if(link)doc.link(margin,y-lineHeight,Math.min(width,doc.getTextWidth(line)),lineHeight,{url:link});y+=lineHeight;}y+=gap;};
 write(documentTitles[key],18,true,5);write('For healthcare professionals. Design and scientific review only; not approved for public release. Ingredient-level evidence does not establish clinical effectiveness of the finished formulation.',10,false,5);
 if(key==='overview'){write('A multi-component supplementary nutrition formulation incorporating complementary plant protein isolates, carbohydrate and lipid energy sources, soluble dietary fibre, L-glutamine, Bacillus coagulans SNZ 1969 and selected micronutrients in a single 40 g serving.');write('Intended use',13,true);write('For adults who can eat and drink safely by mouth, alongside their usual diet. Not a sole source of nutrition, tube feed, thickened drink, medicine or substitute for individual clinical assessment.');}
 if(key==='components'||key==='rationale'||key==='monographs'){
 for(const item of ingredients){write(item.name,13,true);write(item.functionalCategory,10,true);write(item.formulationRole);if(key==='rationale'||key==='monographs')write('Rationale: '+item.monograph.rationale);if(key==='monographs'){write('Identity: '+item.monograph.identity);write('Biochemistry: '+item.monograph.biochemistry);write('Physiology: '+item.monograph.physiology);write('Limitations: '+item.monograph.limitations);}const row=auditedEvidence.find(r=>r.name===item.name);if(row&&key!=='components'){write('Scientific summary: '+row.summary);write('Audited references: '+(row.refs.map(n=>`[${n}]`).join(' ')||'None supplied'));}}}
 if(key==='evidence'){for(const row of auditedEvidence){write(row.name,13,true);write(row.summary);write('References: '+(row.refs.map(n=>`[${n}]`).join(' ')||'None supplied'));}}
 if(['references','evidence','rationale','monographs'].includes(key)){write('Scientific references (audited Vancouver matrix)',14,true);for(const ref of auditedReferences){write(`${ref.id}. ${ref.citation}`,9);write(ref.url,8,false,3,ref.url);}}
 write(businessInformation.displayName,9);write('Generated for review; no verified revision date has been supplied.',9);
 const count=doc.getNumberOfPages();for(let i=1;i<=count;i++){doc.setPage(i);doc.setFontSize(8);doc.text(`Review copy | ${i} / ${count}`,margin,287);}
 return doc;
}
export async function downloadFormulationPdf(){const doc=await createScientificPdf('components');doc.save(pdfFilename('components'));}
