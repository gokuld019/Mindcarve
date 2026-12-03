import { notFound } from "next/navigation";
import { ARTICLES } from "../articles";
import ArticleView from "./ArticleView";

export function generateStaticParams() {
  return Object.keys(ARTICLES).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const article = ARTICLES[slug];
  if (!article) return {};
  const intro = Array.isArray(article.intro) ? article.intro.join(" ") : article.intro;
  return {
    title: article.metaTitle || `${article.title} ${article.accent} | Mind Carve`,
    description: article.metaDescription || intro.slice(0, 160),
  };
}

export default async function BlogArticlePage({ params }) {
  const { slug } = await params;
  const article = ARTICLES[slug];
  if (!article) notFound();
  return <ArticleView slug={slug} article={article} />;
}