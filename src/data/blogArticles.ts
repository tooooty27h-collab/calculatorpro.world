import { enBlogArticles } from './blogContent.en';
import { arBlogArticles } from './blogContent.ar';
import type { LanguageCode } from '../types';

export interface BlogArticle {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  readTime: string;
  category: string;
}

export type BlogArticleDict = Record<string, BlogArticle>;

export const blogArticlesByLang: Record<LanguageCode, BlogArticleDict> = {
  en: indexBySlug(enBlogArticles),
  ar: indexBySlug(arBlogArticles),
  es: indexBySlug(enBlogArticles),
  fr: indexBySlug(enBlogArticles),
  de: indexBySlug(enBlogArticles),
};

function indexBySlug(articles: BlogArticle[]): BlogArticleDict {
  const dict: BlogArticleDict = {};
  for (const a of articles) dict[a.slug] = a;
  return dict;
}

export function getArticleBySlug(slug: string, lang: LanguageCode): BlogArticle | undefined {
  return blogArticlesByLang[lang][slug];
}

export function getArticleList(lang: LanguageCode): BlogArticle[] {
  const list = blogArticlesByLang[lang];
  return Object.values(list);
}

export function getAllSlugs(): string[] {
  return Object.keys(blogArticlesByLang.en);
}
