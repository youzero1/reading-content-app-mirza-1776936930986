'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Article } from '@/types';

function ArticleBody({ html }: { html: string }) {
  return (
    <div
      className="article-body font-serif text-gray-800 leading-relaxed"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

export default function ArticleReader({
  article,
  prevArticle,
  nextArticle,
}: {
  article: Article;
  prevArticle: Article | null;
  nextArticle: Article | null;
}) {
  const [fontSize, setFontSize] = useState<'sm' | 'md' | 'lg'>('md');

  const fontSizeClass = {
    sm: 'text-sm',
    md: 'text-base',
    lg: 'text-lg',
  }[fontSize];

  const pages = article.pages;
  const [currentPage, setCurrentPage] = useState(0);
  const totalPages = pages.length;

  const progressPercent = totalPages > 1 ? Math.round(((currentPage + 1) / totalPages) * 100) : 100;

  return (
    <div>
      {/* Article Header */}
      <div className="mb-8">
        <div className="text-5xl mb-4 text-center">{article.emoji}</div>
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 font-serif leading-tight mb-3">
          {article.title}
        </h1>
        <p className="text-gray-500 text-sm mb-4">
          {article.category} · {article.readTime} min read · {totalPages}{' '}
          {totalPages === 1 ? 'page' : 'pages'}
        </p>
        <p className="text-gray-600 text-base leading-relaxed border-l-4 border-amber-400 pl-4 italic">
          {article.summary}
        </p>
      </div>

      {/* Reading Toolbar */}
      <div className="flex items-center justify-between bg-white border border-amber-100 rounded-xl px-4 py-3 mb-6 shadow-sm">
        <div className="flex items-center gap-2">
          <span className="text-xs text-gray-500 mr-1">Font:</span>
          {(['sm', 'md', 'lg'] as const).map((size) => (
            <button
              key={size}
              onClick={() => setFontSize(size)}
              className={`w-7 h-7 rounded-full text-xs font-semibold transition-colors ${
                fontSize === size
                  ? 'bg-amber-500 text-white'
                  : 'bg-amber-100 text-amber-700 hover:bg-amber-200'
              }`}
            >
              {size === 'sm' ? 'S' : size === 'md' ? 'M' : 'L'}
            </button>
          ))}
        </div>
        <div className="text-xs text-gray-400">
          Page {currentPage + 1} of {totalPages}
        </div>
        <div className="text-xs text-amber-600 font-semibold">{progressPercent}% done</div>
      </div>

      {/* Progress Bar */}
      {totalPages > 1 && (
        <div className="w-full bg-amber-100 rounded-full h-1.5 mb-6">
          <div
            className="bg-amber-500 h-1.5 rounded-full transition-all duration-500"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      )}

      {/* Content */}
      <div className={`bg-white rounded-2xl shadow-sm border border-amber-100 p-8 mb-6 ${fontSizeClass}`}>
        <ArticleBody html={pages[currentPage]} />
      </div>

      {/* Page Navigation */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between mb-8">
          <button
            onClick={() => setCurrentPage((p) => Math.max(0, p - 1))}
            disabled={currentPage === 0}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-medium text-sm transition-all disabled:opacity-30 disabled:cursor-not-allowed bg-white border border-amber-200 text-amber-700 hover:bg-amber-50"
          >
            ← Previous
          </button>

          <div className="flex gap-1.5">
            {pages.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentPage(i)}
                className={`w-2.5 h-2.5 rounded-full transition-all ${
                  i === currentPage ? 'bg-amber-500 scale-125' : 'bg-amber-200 hover:bg-amber-300'
                }`}
              />
            ))}
          </div>

          <button
            onClick={() => setCurrentPage((p) => Math.min(totalPages - 1, p + 1))}
            disabled={currentPage === totalPages - 1}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-medium text-sm transition-all disabled:opacity-30 disabled:cursor-not-allowed bg-amber-500 text-white hover:bg-amber-600"
          >
            Next →
          </button>
        </div>
      )}

      {/* Article Navigation */}
      <div className="border-t border-amber-100 pt-8 grid grid-cols-2 gap-4">
        {prevArticle ? (
          <Link
            href={`/articles/${prevArticle.slug}`}
            className="group bg-white rounded-xl border border-amber-100 p-4 hover:border-amber-300 hover:shadow-sm transition-all"
          >
            <div className="text-xs text-gray-400 mb-1">← Previous Article</div>
            <div className="font-semibold text-gray-700 group-hover:text-amber-700 text-sm leading-snug">
              {prevArticle.emoji} {prevArticle.title}
            </div>
          </Link>
        ) : (
          <div />
        )}

        {nextArticle ? (
          <Link
            href={`/articles/${nextArticle.slug}`}
            className="group bg-white rounded-xl border border-amber-100 p-4 hover:border-amber-300 hover:shadow-sm transition-all text-right"
          >
            <div className="text-xs text-gray-400 mb-1">Next Article →</div>
            <div className="font-semibold text-gray-700 group-hover:text-amber-700 text-sm leading-snug">
              {nextArticle.emoji} {nextArticle.title}
            </div>
          </Link>
        ) : (
          <div />
        )}
      </div>

      {/* Back to Home */}
      <div className="text-center mt-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-amber-600 hover:text-amber-800 text-sm font-medium transition-colors"
        >
          ← Back to all articles
        </Link>
      </div>
    </div>
  );
}
