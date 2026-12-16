import type { BlogArticle } from '../../data/blogArticles';
import { useApp } from '../AppContext';

interface BlogArticlePageProps {
  article: BlogArticle;
  backPath: string;
}

export function BlogArticlePage({ article, backPath }: BlogArticlePageProps) {
  const { t } = useApp();
  const renderContent = (content: string) => {
    const lines = content.split('\n');
    const elements: React.ReactNode[] = [];

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      if (line.startsWith('## ')) {
        elements.push(
          <h2 key={i} className="mt-8 mb-4 text-2xl font-bold text-slate-800 dark:text-white">
            {line.replace('## ', '')}
          </h2>,
        );
      } else if (line.startsWith('### ')) {
        elements.push(
          <h3 key={i} className="mt-6 mb-3 text-xl font-semibold text-slate-700 dark:text-slate-200">
            {line.replace('### ', '')}
          </h3>,
        );
      } else if (line.trim() === '') {
        continue;
      } else {
        const parts = line.split(/(\*\*[^*]+\*\*)/g);
        const rendered = parts.map((part, j) => {
          if (part.startsWith('**') && part.endsWith('**')) {
            return <strong key={j} className="font-semibold text-slate-700 dark:text-slate-200">{part.slice(2, -2)}</strong>;
          }
          return part;
        });
        elements.push(
          <p key={i} className="mb-4 leading-relaxed text-slate-600 dark:text-slate-300">
            {rendered}
          </p>,
        );
      }
    }
    return elements;
  };

  return (
    <div className="animate-fade-in mx-auto max-w-3xl">
      <a
        href={backPath}
        className="mb-6 flex items-center gap-1.5 text-sm font-medium text-brand-600 transition hover:text-brand-700 dark:text-brand-400"
      >
        <svg className="h-4 w-4 flip-x" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
        {t.pages.backToBlog}
      </a>
      <article className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-700 dark:bg-slate-800 sm:p-10">
        <div className="mb-6 flex items-center gap-3 text-sm text-slate-500 dark:text-slate-400">
          <span className="rounded-full bg-brand-50 px-3 py-1 font-medium text-brand-600 dark:bg-brand-900/30 dark:text-brand-300">
            {article.category}
          </span>
          <span>{article.date}</span>
          <span>·</span>
          <span>{article.readTime}</span>
        </div>
        <h1 className="mb-4 text-3xl font-bold text-slate-800 dark:text-white sm:text-4xl">{article.title}</h1>
        <p className="mb-8 text-lg leading-relaxed text-slate-500 dark:text-slate-400">{article.excerpt}</p>
        <div className="border-t border-slate-200 pt-6 dark:border-slate-700">
          {renderContent(article.content)}
        </div>
      </article>
    </div>
  );
}
