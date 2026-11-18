import { useApp } from './AppContext';
import { FAQAccordion } from './FAQAccordion';
import { getFAQs } from '../data/faqs';
import type { CalculatorId } from '../types';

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
      <FAQAccordion items={faqs} title={t.pages.faqTitle} />
    </>
  );
}
