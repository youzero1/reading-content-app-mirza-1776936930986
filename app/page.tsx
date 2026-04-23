import Link from 'next/link';
import { articles } from '@/data/articles';

export default function HomePage() {
  const categories = Array.from(new Set(articles.map((a) => a.category)));

  return (
    <div className="min-h-screen bg-amber-50">
      {/* Header */}
      <header className="bg-white border-b border-amber-200 shadow-sm">
        <div className="max-w-5xl mx-auto px-4 py-6 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-amber-800 font-serif">📚 ReadWise</h1>
            <p className="text-sm text-gray-500 mt-1">Educational Reading Content</p>
          </div>
          <nav className="hidden md:flex gap-4 text-sm text-gray-600">
            {categories.map((cat) => (
              <a
                key={cat}
                href={`#${cat.toLowerCase().replace(/\s+/g, '-')}`}
                className="hover:text-amber-700 transition-colors"
              >
                {cat}
              </a>
            ))}
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="bg-gradient-to-br from-amber-100 to-orange-50 py-16 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-amber-900 font-serif mb-4">
            Expand Your Knowledge
          </h2>
          <p className="text-lg text-amber-800 leading-relaxed">
            Explore a curated collection of educational articles across science, history, technology,
            and philosophy. Start reading and grow your understanding today.
          </p>
          <div className="mt-8 flex justify-center gap-3">
            <span className="bg-amber-200 text-amber-800 text-sm px-3 py-1 rounded-full font-medium">
              {articles.length} Articles
            </span>
            <span className="bg-orange-200 text-orange-800 text-sm px-3 py-1 rounded-full font-medium">
              {categories.length} Categories
            </span>
            <span className="bg-yellow-200 text-yellow-800 text-sm px-3 py-1 rounded-full font-medium">
              Free to Read
            </span>
          </div>
        </div>
      </section>

      {/* Articles by Category */}
      <main className="max-w-5xl mx-auto px-4 py-12">
        {categories.map((category) => (
          <section
            key={category}
            id={category.toLowerCase().replace(/\s+/g, '-')}
            className="mb-14"
          >
            <div className="flex items-center gap-3 mb-6">
              <h3 className="text-xl font-bold text-gray-800 font-serif">{category}</h3>
              <div className="flex-1 h-px bg-amber-200" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {articles
                .filter((a) => a.category === category)
                .map((article) => (
                  <Link
                    key={article.id}
                    href={`/articles/${article.slug}`}
                    className="bg-white rounded-xl shadow-sm border border-amber-100 hover:shadow-md hover:border-amber-300 transition-all group overflow-hidden"
                  >
                    <div className="bg-gradient-to-br from-amber-100 to-orange-50 h-28 flex items-center justify-center text-5xl">
                      {article.emoji}
                    </div>
                    <div className="p-5">
                      <span className="text-xs font-semibold text-amber-600 uppercase tracking-wider">
                        {article.category}
                      </span>
                      <h4 className="mt-1 text-base font-bold text-gray-800 group-hover:text-amber-700 transition-colors leading-snug">
                        {article.title}
                      </h4>
                      <p className="mt-2 text-sm text-gray-500 line-clamp-2 leading-relaxed">
                        {article.summary}
                      </p>
                      <div className="mt-4 flex items-center justify-between">
                        <span className="text-xs text-gray-400">{article.readTime} min read</span>
                        <span className="text-xs text-amber-600 font-medium group-hover:underline">
                          Read →
                        </span>
                      </div>
                    </div>
                  </Link>
                ))}
            </div>
          </section>
        ))}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-amber-100 py-8 mt-8">
        <div className="max-w-5xl mx-auto px-4 text-center text-sm text-gray-400">
          <p className="font-serif text-amber-700 font-semibold mb-1">📚 ReadWise</p>
          <p>A simple educational reading app. All content is for learning purposes.</p>
        </div>
      </footer>
    </div>
  );
}
