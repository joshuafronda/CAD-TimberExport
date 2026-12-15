'use client';

import React, { useState, useMemo } from 'react';
import { NEWS_ARTICLES, type NewsArticle } from '@/lib/timber-data';
import FilterPills from './FilterPills';
import NewsCard from './NewsCard';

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
    <div className="space-y-6">
      <FilterPills
        label="Filter industry news by category"
        options={NEWS_CATEGORIES}
        selected={selectedCategory}
        onSelect={setSelectedCategory}
      />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {filteredArticles.map((article) => (
          <NewsCard key={article.slug} article={article} headingLevel="h2" />
        ))}
      </div>
    </div>
  );
}
