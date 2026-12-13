import { useState } from 'react';
import { ChevronDown, Download } from 'lucide-react';
import { asset } from '@/components/ui/Editorial';

const steps = [
  ['Measure', 'Measure 120–250 mL of water. Pour it into a clean glass or shaker.'],
  ['Empty', 'Open the sachet and add all the powder to the water.'],
  ['Mix', 'Stir well with a spoon, or close the shaker and shake until evenly mixed.'],
  ['Drink', 'Drink immediately after preparation. Discard any leftover drink.'],
];
export function PreparationGuide() {
  const [open, setOpen] = useState(false);
  return <div className="mt-8 border-t border-navy-200 pt-6">
    <button type="button" className="btn-primary" aria-expanded={open} aria-controls="core-preparation-guide" onClick={() => setOpen(v => !v)}>
      {open ? 'Hide Preparation Guide' : 'View Preparation Guide'} <ChevronDown aria-hidden="true" className={`h-4 w-4 ${open ? 'rotate-180' : ''}`} />
    </button>
    <div id="core-preparation-guide" hidden={!open} className="mt-5 rounded-2xl border border-navy-100 bg-white p-5 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-4"><h3 className="font-serif text-2xl sm:text-3xl text-navy-900">How to prepare CORE</h3><a className="btn-secondary" href={`${import.meta.env.BASE_URL}documents/CORE_Preparation_Guide.pdf`} download><Download className="h-4 w-4" aria-hidden="true"/>Download PDF</a></div>
      <div className="rounded-xl bg-teal-50 p-5 mt-5"><p className="section-eyebrow">You will need</p><p className="text-2xl sm:text-3xl font-semibold text-navy-900 mt-2">1 sachet + 120–250 mL</p><p className="mt-1 text-navy-700">Room-temperature drinking water</p></div>
      <p className="mt-4 text-navy-600">More water makes a less concentrated drink. Follow any fluid or consistency instructions given by your care team.</p>
      <p className="editorial-note mt-4"><strong>Before you start:</strong> Wash your hands. Check the sachet is sealed and undamaged. Use a clean measuring jug, glass and spoon or shaker.</p>
      <ol className="mt-6 divide-y divide-navy-100">{steps.map(([title, text], i) => <li key={title} className="grid grid-cols-[90px_minmax(0,1fr)] sm:grid-cols-[150px_minmax(0,1fr)] items-center gap-4 sm:gap-6 py-4"><img className="w-full rounded-lg" src={asset(`guide-step-${i+1}`)} alt="" loading="lazy"/><div><h4 className="text-lg font-semibold text-navy-900"><span className="text-teal-700 mr-2">{i+1}.</span>{title}</h4><p className="mt-1 text-navy-700">{text}</p></div></li>)}</ol>
      <div className="rounded-xl bg-teal-50 p-5 mt-4"><h4 className="font-semibold text-lg text-navy-900">Important</h4><ul className="list-disc pl-5 mt-3 space-y-2 text-sm text-navy-700"><li>For adults. Use alongside food. Follow the pack for recommended use and storage.</li><li>If you have difficulty swallowing, restricted oral intake or a prescribed diet, ask your care team before use.</li><li>Do not add medicines unless advised by your healthcare professional. Not for tube feeding.</li></ul></div>
      <p className="text-xs text-navy-500 mt-4 text-right">CORE-PG / Rev 03</p>
    </div>
  </div>;
}
