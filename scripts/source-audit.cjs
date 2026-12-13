const fs = require('fs');
const path = require('path');
const ts = require('typescript');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const root = path.resolve(__dirname,'..');
const source = path.join(root,'src');
function walk(dir){return fs.readdirSync(dir,{withFileTypes:true}).flatMap(d=>d.isDirectory()?walk(path.join(dir,d.name)):[path.join(dir,d.name)]);}
const files=walk(source).filter(f=>/\.tsx?$/.test(f));
let count=0;
for(const file of files){const text=fs.readFileSync(file,'utf8');const sf=ts.createSourceFile(file,text,ts.ScriptTarget.Latest,true,file.endsWith('.tsx')?ts.ScriptKind.TSX:ts.ScriptKind.TS);assert.equal(sf.parseDiagnostics.length,0,file+' parse');if(!file.endsWith('.d.ts')){const r=ts.transpileModule(text,{fileName:file,compilerOptions:{jsx:ts.JsxEmit.ReactJSX,target:ts.ScriptTarget.ES2020,module:ts.ModuleKind.ESNext},reportDiagnostics:true});assert.equal(r.diagnostics.length,0,file+' transpile');}count++;}
function data(name){const f=path.join(source,'data',name+'.ts');const js=ts.transpileModule(fs.readFileSync(f,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2020}}).outputText;const context={exports:{}};vm.runInNewContext(js,context,{filename:f});return context.exports;}
const {faqs}=data('faqs');assert.equal(faqs.length,27);assert.equal(new Set(faqs.map(f=>f.id)).size,27);for(const id of ['what-is-core','different-from-protein-powder','meal-replacement','preparation'])assert(faqs.some(f=>f.id===id));
const {ingredients,ingredientGroups}=data('ingredients');assert.equal(ingredients.length,9);assert.equal(Object.keys(ingredientGroups).length,4);
const {auditedEvidence,auditedReferences}=data('auditedEvidence');assert.equal(auditedEvidence.length,9);assert.equal(auditedReferences.length,15);assert.deepEqual(Array.from(auditedReferences.map(r=>r.id)),Array.from({length:15},(_,i)=>i+1));for(const r of auditedEvidence){assert(ingredients.some(i=>i.name===r.name),r.name);for(const id of r.refs)assert(auditedReferences.some(ref=>ref.id===id));}
const contact=fs.readFileSync(path.join(source,'pages/ContactPage.tsx'),'utf8');assert(!contact.includes('submitInquiry'));assert(contact.includes('type="submit" disabled'));assert(contact.includes('e.preventDefault()'));
const core=fs.readFileSync(path.join(source,'pages/CorePage.tsx'),'utf8');assert(core.indexOf('Discover CORE by 1 MEEL.')<core.lastIndexOf('<FeaturedFaqs'));assert(!fs.existsSync(path.join(root,'.env')));
assert.equal(data('nutrition').getApprovedNutrition(),null);
for(const asset of ['carton-original','product-intro','meal','architecture','convergence','caregiver','hcp-layers','evidence','lab','library','delivery',...Array.from({length:3},(_,i)=>`profile-${i}`),...Array.from({length:4},(_,i)=>`principle-${i}`),'story-question','story-belief','story-purpose'])assert(fs.existsSync(path.join(root,'public/images',asset+'.webp')),asset);
for(const stage of ['tear','pour','mix','sip'])for(const ext of ['.mp4','-poster.png'])assert(fs.existsSync(path.join(root,'public/videos/review',stage+ext)));
assert(fs.existsSync(path.join(root,'public/DPIIT_Startup_Recognition_Certificate.pdf')));
console.log(JSON.stringify({sourceFiles:count,syntaxAndTranspile:'PASS',faqs:faqs.length,ingredients:ingredients.length,ingredientGroups:Object.keys(ingredientGroups).length,auditedRows:auditedEvidence.length,auditedReferences:auditedReferences.length,contactDisabled:'PASS',nutritionHeld:'PASS',assetsPresent:'PASS',noEnvSecrets:'PASS'},null,2));

// Consolidated Round 2 source invariants (not browser interaction tests).
const read = f=>fs.readFileSync(path.join(source,f),'utf8');
assert(!read('components/Layout.tsx').includes('Private design review · Not approved for publication'));
assert(!core.includes('<AlongsideMeals')); assert(read('pages/HomePage.tsx').includes('<AlongsideMeals/>'));
assert(core.includes('not intended as a sole source of nutrition'));
assert(core.includes('grid grid-cols-2 gap-x-5 gap-y-3 mt-6 text-base'));
assert(read('pages/professionals/ClinicalConsiderationsPage.tsx').includes('Sources: <RefLinks ids={[5, 6, 7, 8]} />'));
assert(read('pages/professionals/ClinicalConsiderationsPage.tsx').includes('bg-navy-900 py-6 md:py-8'));
assert(read('pages/professionals/FormulationPage.tsx').includes('to="/professionals/evidence" className="evidence-summary-button mt-8"'));
assert(read('pages/professionals/FormulationPage.tsx').includes('ShieldCheck')); assert(read('pages/professionals/FormulationPage.tsx').includes('TestTube'));
assert(read('context/AudienceContext.tsx').includes('if (next === audience) return;')); assert(read('context/AudienceContext.tsx').includes('navigate(overviewPath[next])'));
assert(read('components/Header.tsx').includes('justify-start py-1'));
assert(read('pages/HomePage.tsx').includes('visual={<RotatingCarton />}'));
assert.equal(files.filter(f=>fs.readFileSync(f,'utf8').includes('<RotatingCarton />')).length,1);
assert(read('components/core/PreparationGuide.tsx').includes('useState(false)'));
assert(read('components/core/PreparationGuide.tsx').includes('120–250 mL'));
assert(read('components/core/PreparationSection.tsx').includes('<PreparationGuide />'));
assert(read('pages/OurStoryPage.tsx').includes('vision-team'));
assert(read('pages/ApproachPage.tsx').includes('let the evidence guide our claims.'));
assert(read('pages/professionals/RationalePage.tsx').includes('<PageHero compactBottom'));
for(const name of ['vision-team.webp','core-rotation.gif','core-rotation-still.webp',...Array.from({length:4},(_,i)=>`guide-step-${i+1}.webp`)])assert(fs.statSync(path.join(root,'public/images',name)).size>0,name);
assert(fs.statSync(path.join(root,'public/documents/CORE_Preparation_Guide.pdf')).size>0);
assert(fs.readFileSync(path.join(root,'index.html'),'utf8').includes('noindex,nofollow'));
console.log('Round 2 source invariants: PASS');

// Post-merge fixes. Structural checks, not a live browser regression.
const formulation = read('pages/professionals/FormulationPage.tsx');
const style = read('index.css');
assert.equal(new Set(ingredients.map(i=>i.functionalCategory)).size,6);
assert(formulation.includes('table-fixed'));
assert(formulation.includes('<colgroup>'));
for(const [name,width] of Object.entries({component:26,role:38,identity:18,references:18})) {
  assert(formulation.includes(`className="formulation-${name}"`));
  assert(style.includes(`.formulation-${name} { width: ${width}%; }`));
}
assert(!read('main.tsx').includes('restoreAudienceOnInitialRoot'));
assert(!read('context/AudienceContext.tsx').includes('window.history.replaceState'));
assert(read('config/navigation.ts').includes("DEFAULT_AUDIENCE: Audience = 'patients'"));
assert(read('pages/OurStoryPage.tsx').includes('className="story-page"'));
assert(style.includes('.story-page .editorial-section'));
console.log('Post-merge source checks: PASS');

// Revision 3: ingredient popup structure (not live browser interaction tests).
const inside = read('components/core/InsideCore.tsx');
assert(inside.includes('useState<string | null>(null)'));
assert(inside.includes('ingredients.filter(i => i.group === group).map'));
assert(inside.includes('aria-haspopup="dialog"'));
assert(inside.includes('el.showModal()'));
assert(inside.includes('onCancel='));
assert(inside.includes('backdropPointer.current && e.target === e.currentTarget'));
assert(inside.includes('focus({ preventScroll: true })'));
assert(!inside.includes('<article id="inside-core-detail"'));
for(const field of ['what','why','note']) {
  assert(inside.includes(`selected.patient.${field}`));
  assert(ingredients.every(i=>typeof i.patient[field]==='string' && i.patient[field].length>0));
}
assert(style.includes('.ingredient-dialog[open]'));
assert(style.includes('margin:auto 0 0'));
assert(style.includes('overflow-y:auto; overscroll-behavior:contain'));
console.log('Revision 3 ingredient modal source checks: PASS');
