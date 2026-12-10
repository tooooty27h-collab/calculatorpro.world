import { useApp } from './AppContext';
import { FAQAccordion } from './FAQAccordion';
import { getFAQs } from '../data/faqs';
import { CALCULATORS } from '../types';
import type { CalculatorId } from '../types';
import { calculatorPath } from '../lib/router';

const RELATED: Record<CalculatorId, CalculatorId[]> = {
  age: ['bmi', 'calories', 'gpa'],
  gpa: ['age', 'calories', 'bmi'],
  bmi: ['calories', 'age', 'gpa'],
  mortgage: ['loan', 'compound', 'calories'],
  compound: ['loan', 'mortgage', 'calories'],
  loan: ['mortgage', 'compound', 'calories'],
  calories: ['bmi', 'age', 'geometry'],
  geometry: ['mortgage', 'loan', 'calories'],
};

const RELATED_HEADING: Record<string, string> = {
  ar: 'حاسبات ذات صلة',
  en: 'Related Calculators',
  es: 'Calculadoras relacionadas',
  fr: 'Calculatrices associées',
  de: 'Ähnliche Rechner',
};

interface SEOContentProps {
  calculatorId: CalculatorId;
}

export function SEOContent({ calculatorId }: SEOContentProps) {
  const { t, lang } = useApp();
  const guide = t.seoGuides[calculatorId];
  const faqs = getFAQs(lang, calculatorId);

  const renderMarkdown = (md: string) => {
    const lines = md.split('\n');
    const elements: React.ReactNode[] = [];
    let listItems: React.ReactNode[] = [];

    const flushList = () => {
      if (listItems.length > 0) {
        elements.push(
          <ul key={`ul-${elements.length}`} className="my-3 list-disc space-y-1 ps-6 text-slate-600 dark:text-slate-300">
            {listItems}
          </ul>,
        );
        listItems = [];
      }
    };

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      if (line.startsWith('## ')) {
        flushList();
        elements.push(
          <h2 key={i} className="mt-6 mb-3 text-xl font-bold text-slate-800 dark:text-white">
            {line.replace('## ', '')}
          </h2>,
        );
      } else if (line.startsWith('### ')) {
        flushList();
        elements.push(
          <h3 key={i} className="mt-5 mb-2 text-lg font-semibold text-slate-700 dark:text-slate-200">
            {line.replace('### ', '')}
          </h3>,
        );
      } else if (line.startsWith('- ')) {
        const content = renderInline(line.replace('- ', ''));
        listItems.push(<li key={i}>{content}</li>);
      } else if (line.trim() === '') {
        flushList();
      } else {
        flushList();
        elements.push(
          <p key={i} className="my-2 leading-relaxed text-slate-600 dark:text-slate-300">
            {renderInline(line)}
          </p>,
        );
      }
    }
    flushList();
    return elements;
  };

  const renderInline = (text: string): React.ReactNode => {
    const parts = text.split(/(\*\*[^*]+\*\*)/g);
    return parts.map((part, i) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return <strong key={i} className="font-semibold text-slate-700 dark:text-slate-200">{part.slice(2, -2)}</strong>;
      }
      return part;
    });
  };

  return (
    <>
      <article className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-700 dark:bg-slate-800 sm:p-8">
        {renderMarkdown(guide)}
      </article>
      <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-700 dark:bg-slate-800 sm:p-8">
        <h2 className="mb-4 text-xl font-bold text-slate-800 dark:text-white">
          {RELATED_HEADING[lang] ?? RELATED_HEADING.en}
        </h2>
        <div className="grid gap-3 sm:grid-cols-3">
          {RELATED[calculatorId].map((id) => (
            <a
              key={id}
              href={calculatorPath(id)}
              className="flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-3 text-sm font-medium text-slate-700 transition hover:border-brand-400 hover:bg-brand-50 dark:border-slate-600 dark:text-slate-200 dark:hover:border-brand-500 dark:hover:bg-brand-900/20"
            >
              <span aria-hidden="true">{CALCULATORS.find((c) => c.id === id)?.icon}</span>
              {t.calculators[id].name}
            </a>
          ))}
        </div>
      </div>
      <FAQAccordion items={faqs} title={t.pages.faqTitle} />
    </>
  );
}
