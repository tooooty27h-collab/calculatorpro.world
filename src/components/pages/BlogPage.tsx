import { useApp } from '../AppContext';
import { getArticleList } from '../../data/blogArticles';
import type { BlogArticle } from '../../data/blogArticles';

export function BlogPage() {
  const { t, lang } = useApp();
  const articles = getArticleList(lang);
  const blogPrefix = lang === 'ar' ? '/ar/blog' : '/blog';

  return (
    <div className="animate-fade-in">
      <div className="mb-8 rounded-2xl bg-gradient-to-br from-brand-600 to-brand-800 p-8 text-center text-white sm:p-12">
        <h1 className="text-3xl font-bold sm:text-4xl">{t.pages.blogTitle}</h1>
        <p className="mx-auto mt-3 max-w-2xl text-brand-50">
          {t.pages.blogSubtitle}
        </p>
      </div>
      <div className="grid gap-6 sm:grid-cols-2">
        {articles.map((article) => (
          <ArticleCard key={article.slug} article={article} readMoreLabel={t.pages.readMore} blogPrefix={blogPrefix} />
        ))}
      </div>
    </div>
  );
}

function ArticleCard({ article, readMoreLabel, blogPrefix }: { article: BlogArticle; readMoreLabel: string; blogPrefix: string }) {
  return (
    <a
      href={`${blogPrefix}/${article.slug}`}
      className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-6 text-start transition hover:border-brand-400 hover:shadow-lg dark:border-slate-700 dark:bg-slate-800 dark:hover:border-brand-500"
    >
      <div className="mb-3 flex items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
        <span className="rounded-full bg-brand-50 px-3 py-1 font-medium text-brand-600 dark:bg-brand-900/30 dark:text-brand-300">
          {article.category}
        </span>
        <span>{article.readTime}</span>
      </div>
      <h2 className="mb-2 text-lg font-bold text-slate-800 transition group-hover:text-brand-600 dark:text-white dark:group-hover:text-brand-400">
        {article.title}
      </h2>
      <p className="mb-4 flex-1 text-sm leading-relaxed text-slate-500 dark:text-slate-400">{article.excerpt}</p>
      <div className="flex items-center gap-2 text-sm font-medium text-brand-600 dark:text-brand-400">
        {readMoreLabel}
        <svg className="h-4 w-4 transition group-hover:translate-x-1 rtl:group-hover:-translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </div>
    </a>
  );
}
