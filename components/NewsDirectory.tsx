'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { NEWS_ARTICLES, type NewsArticle } from '@/lib/timber-data';
import { MEDIA } from '@/lib/media';
import SafeImage from './SafeImage';

const NEWS_CATEGORIES: ('All Updates' | NewsArticle['category'])[] = [
  'All Updates',
  'Export Logistics',
  'Sustainability',
  'Mill Operations',
  'Market Updates',
];

export default function NewsDirectory() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All Updates');

  const filteredArticles = useMemo(() => {
    if (selectedCategory === 'All Updates') return NEWS_ARTICLES;
    return NEWS_ARTICLES.filter((article) => article.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <div className="space-y-10">
      <div
        role="tablist"
        aria-label="Filter industry news by category"
        className="flex flex-wrap items-center gap-1.5 bg-mist rounded-sm w-fit"
      >
        {NEWS_CATEGORIES.map((category) => {
          const active = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelectedCategory(category)}
              className={`px-3.5 py-2.5 text-sm font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                active
                  ? 'bg-forest text-white'
                  : 'text-body hover:text-ink'
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {filteredArticles.map((article) => (
          <article
            key={article.slug}
            className="bg-white border border-ink/10 rounded-sm overflow-hidden flex flex-col justify-between transition-colors hover:border-forest/40"
          >
            <div>
              {article.imageKey && (
                <div className="relative h-56 bg-mist">
                  <SafeImage
                    src={MEDIA[article.imageKey]}
                    alt={article.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover"
                    fallbackLabel={article.title}
                  />
                </div>
              )}

              <div className="p-6 sm:p-7">
                {/* Clean unboxed metadata per Zero-Pill Discipline */}
                <div className="flex flex-wrap items-center gap-2 text-xs text-muted">
                  <span className="font-medium text-forest">{article.category}</span>
                  <span aria-hidden="true">·</span>
                  <time dateTime={article.publishedIso}>{article.publishedAt}</time>
                  <span aria-hidden="true">·</span>
                  <span>{article.readTime}</span>
                </div>

                <h2 className="mt-2.5 font-display text-2xl font-semibold text-ink leading-snug">
                  <Link
                    href={`/news/${article.slug}`}
                    className="hover:text-forest transition-colors"
                  >
                    {article.title}
                  </Link>
                </h2>

                <p className="mt-3 text-sm text-body leading-relaxed">
                  {article.excerpt}
                </p>
              </div>
            </div>

            <div className="px-6 sm:px-7 pb-6 pt-3 border-t border-ink/6 flex items-center justify-between">
              <div className="text-xs text-muted">
                <span className="font-medium text-ink">{article.author}</span>
                <span aria-hidden="true"> · </span>
                <span>{article.authorRole}</span>
              </div>
              <Link
                href={`/news/${article.slug}`}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-forest hover:text-forest-deep transition-colors whitespace-nowrap shrink-0"
              >
                <span>Read Article</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
