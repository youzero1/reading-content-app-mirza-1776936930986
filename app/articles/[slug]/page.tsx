import { notFound } from 'next/navigation';
import Link from 'next/link';
import { articles } from '@/data/articles';
import ArticleReader from '@/components/ArticleReader';

export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

export default function ArticlePage({ params }: { params: { slug: string } }) {
  const article = articles.find((a) => a.slug === params.slug);

  if (!article) {
    notFound();
  }

  const currentIndex = articles.findIndex((a) => a.slug === params.slug);
  const prevArticle = currentIndex > 0 ? articles[currentIndex - 1] : null;
  const nextArticle = currentIndex < articles.length - 1 ? articles[currentIndex + 1] : null;

  return (
    <div className="min-h-screen bg-amber-50">
      {/* Header */}
      <header className="bg-white border-b border-amber-200 shadow-sm">
        <div className="max-w-5xl mx-auto px-4 py-4 flex items-center gap-4">
          <Link
            href="/"
            className="flex items-center gap-2 text-amber-700 hover:text-amber-900 transition-colors"
          >
            <span className="text-xl">←</span>
            <span className="font-serif font-bold text-lg">📚 ReadWise</span>
          </Link>
          <div className="flex-1" />
          <span className="text-xs bg-amber-100 text-amber-700 px-3 py-1 rounded-full font-medium">
            {article.category}
          </span>
        </div>
      </header>

      {/* Article */}
      <main className="max-w-3xl mx-auto px-4 py-10">
        <ArticleReader article={article} prevArticle={prevArticle} nextArticle={nextArticle} />
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-amber-100 py-6 mt-8">
        <div className="max-w-5xl mx-auto px-4 text-center text-sm text-gray-400">
          <p>📚 ReadWise — Educational Reading Content</p>
        </div>
      </footer>
    </div>
  );
}
