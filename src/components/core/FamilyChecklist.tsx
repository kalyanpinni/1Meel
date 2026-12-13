import { useState } from 'react';
import { Check, Copy, Printer, AlertCircle, Info } from 'lucide-react';

const questions = [
  'Have they been given instructions about eating or drinking, such as nil by mouth, thickened drinks or a special diet?',
  'Do they have any food allergies or intolerances?',
  'Do they have kidney, liver or heart conditions, diabetes, or a weakened immune system?',
  'Are they taking medicines that need to be timed around food?',
  'Do they ever cough or choke when swallowing drinks?',
  'Have they lost weight without trying, or been eating much less than usual for more than a week or two?',
];

type Answer = 'yes' | 'no' | 'unsure';

const answerLabels: Record<Answer, string> = { yes: 'Yes', no: 'No', unsure: 'Not sure' };

const summaryLines = [
  ['What it is', 'A nutrition powder for adults, built around protein and energy sources with a few supporting ingredients.'],
  ['How it is meant to be used', 'Alongside meals, not instead of them. Follow the directions on the pack.'],
  ['Who it is for', 'Adults who eat and drink normally by mouth and want extra nutrition alongside meals.'],
  ['Not for', 'Children; anyone fed through a tube or told not to eat or drink; anyone who cannot swallow safely or needs thickened drinks.'],
  ['Ask a doctor or dietitian first if the person', 'follows a diet for kidney, liver, heart or diabetes care or has a fluid limit; is having cancer treatment or has a weakened immune system; has a food allergy or hereditary fructose intolerance; is pregnant or breastfeeding; or takes medicines timed around food.'],
  ['See a doctor first if', 'eating less has gone on for weeks, or weight is dropping without trying.'],
  ['What it is not', 'A medicine, a meal replacement or a treatment for any illness.'],
  ['Company', 'Praharvi MeelIntel Private Limited, Tirupati, Andhra Pradesh.'],
] as const;

const summaryText = [
  '1 MEEL™ CORE: a short summary',
  '',
  ...summaryLines.map(([label, text]) => `${label}: ${text}`),
  '',
  'This summary is general information, not medical advice.',
].join('\n');

export function FamilyChecklist() {
  const [answers, setAnswers] = useState<Record<number, Answer>>({});
  const [copied, setCopied] = useState(false);

  const answeredCount = Object.keys(answers).length;
  const needsAdvice = Object.values(answers).some((value) => value !== 'no');
  const allAnswered = answeredCount === questions.length;

  async function copySummary() {
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  }

  function printSummary() {
    document.body.classList.add('printing-summary');
    const cleanup = () => {
      document.body.classList.remove('printing-summary');
      window.removeEventListener('afterprint', cleanup);
    };
    window.addEventListener('afterprint', cleanup);
    window.print();
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
      <div className="rounded-2xl border border-navy-100 bg-white p-6 sm:p-8">
        <h3 className="text-lg font-semibold text-navy-900">Things to consider before choosing supplementary nutrition.</h3>
        <p className="mt-1 text-sm text-navy-500">
          Answer together with them. Nothing you select here is saved or sent.
        </p>
        <ol className="mt-6 space-y-5">
          {questions.map((question, index) => (
            <li key={question} className="border-b border-navy-100 pb-5 last:border-0 last:pb-0">
              <p className="flex gap-3 text-sm leading-relaxed text-navy-800">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-teal-50 text-xs font-bold text-teal-700">
                  {index + 1}
                </span>
                {question}
              </p>
              <div className="mt-3 flex flex-wrap gap-2 pl-9" role="group" aria-label={`Answer to question ${index + 1}`}>
                {(Object.keys(answerLabels) as Answer[]).map((value) => {
                  const active = answers[index] === value;
                  return (
                    <button
                      key={value}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setAnswers((prev) => ({ ...prev, [index]: value }))}
                      className={`rounded-full border px-4 py-1.5 text-xs font-semibold transition-all duration-150 ${
                        active
                          ? value === 'no'
                            ? 'border-teal-700 bg-teal-700 text-white'
                            : 'border-amber-600 bg-amber-600 text-white'
                          : 'border-navy-200 bg-white text-navy-600 hover:border-navy-300 hover:bg-navy-50'
                      }`}
                    >
                      {answerLabels[value]}
                    </button>
                  );
                })}
              </div>
            </li>
          ))}
        </ol>
      </div>

      <div className="space-y-4 lg:sticky lg:top-36 lg:self-start">
        <div
          aria-live="polite"
          className={`rounded-2xl border p-6 transition-colors duration-300 ${
            needsAdvice
              ? 'border-amber-200 bg-amber-50'
              : allAnswered
                ? 'border-navy-100 bg-cream-100'
                : 'border-navy-100 bg-cream-100'
          }`}
        >
          {needsAdvice ? (
            <div className="flex gap-3">
              <AlertCircle className="h-5 w-5 shrink-0 text-amber-700" />
              <p className="text-sm leading-relaxed text-amber-900">
                You answered “Yes” or “Not sure” to at least one question. Talk to their doctor or
                dietitian before trying CORE.
              </p>
            </div>
          ) : allAnswered ? (
            <div className="flex gap-3">
              <Info className="h-5 w-5 shrink-0 text-navy-500" />
              <p className="text-sm leading-relaxed text-navy-700">
                Your responses have not identified any of the specific concerns covered by this checklist. This does not confirm individual suitability or replace professional nutritional assessment.
              </p>
            </div>
          ) : (
            <p className="text-sm leading-relaxed text-navy-600">
              {answeredCount} of {questions.length} answered. If the answer to any question is yes,
              or you are not sure, talk to their doctor or dietitian first.
            </p>
          )}
        </div>

        <div className="rounded-2xl border border-navy-100 bg-white p-6">
          <h3 className="text-base font-semibold text-navy-900">Share it with them, or with their doctor</h3>
          <p className="mt-1.5 text-sm leading-relaxed text-navy-500">
            Copy a short summary into a message, or print one page to take to an appointment.
          </p>
          <div className="mt-5 flex flex-col gap-2.5 sm:flex-row lg:flex-col xl:flex-row">
            <button type="button" onClick={copySummary} className="btn-secondary">
              {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
              {copied ? 'Copied' : 'Copy summary'}
            </button>
            <button type="button" onClick={printSummary} className="btn-secondary">
              <Printer className="h-4 w-4" />
              Print summary
            </button>
          </div>
        </div>
      </div>

      <section className="print-summary hidden" aria-hidden="true">
        <h1 style={{ fontSize: '20px', fontWeight: 700, marginBottom: '16px' }}>
          1 MEEL™ CORE: a short summary
        </h1>
        {summaryLines.map(([label, text]) => (
          <p key={label} style={{ marginBottom: '10px', fontSize: '13px', lineHeight: 1.5 }}>
            <strong>{label}:</strong> {text}
          </p>
        ))}
        <p style={{ marginTop: '16px', fontSize: '11px' }}>
          This summary is general information, not medical advice.
        </p>
      </section>
    </div>
  );
}
