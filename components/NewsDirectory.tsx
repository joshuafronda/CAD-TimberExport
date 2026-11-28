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
        className="flex flex-wrap items-center gap-1.5 p-1 bg-[#eef1ef] rounded-lg w-fit"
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
              className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                active
                  ? 'bg-white text-[#111916] shadow-sm'
                  : 'text-[#4a5651] hover:text-[#111916]'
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
            className="bg-white border border-[#111916]/10 rounded-xl overflow-hidden flex flex-col justify-between transition-colors hover:border-[#1b4d3e]/40"
          >
            <div>
              {article.imageKey && (
                <div className="relative h-56 bg-[#eef1ef]">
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
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#5d6b64]">
                  <span className="font-medium text-[#1b4d3e]">{article.category}</span>
                  <span aria-hidden="true">·</span>
                  <time dateTime={article.publishedIso}>{article.publishedAt}</time>
                  <span aria-hidden="true">·</span>
                  <span>{article.readTime}</span>
                </div>

                <h2 className="mt-2.5 font-display text-2xl font-semibold text-[#111916] leading-snug">
                  <Link
                    href={`/news/${article.slug}`}
                    className="hover:text-[#1b4d3e] transition-colors"
                  >
                    {article.title}
                  </Link>
                </h2>

                <p className="mt-3 text-sm text-[#4a5651] leading-relaxed">
                  {article.excerpt}
                </p>
              </div>
            </div>

            <div className="px-6 sm:px-7 pb-6 pt-3 border-t border-[#111916]/6 flex items-center justify-between">
              <div className="text-xs text-[#5d6b64]">
                <span className="font-medium text-[#111916]">{article.author}</span>
                <span aria-hidden="true"> · </span>
                <span>{article.authorRole}</span>
              </div>
              <Link
                href={`/news/${article.slug}`}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1b4d3e] hover:text-[#13382c] transition-colors whitespace-nowrap shrink-0"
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
