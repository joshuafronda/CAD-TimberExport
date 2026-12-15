import React from 'react';
import Link from 'next/link';
import type { NewsArticle } from '@/lib/timber-data';
import { MEDIA } from '@/lib/media';
import SafeImage from './SafeImage';

interface NewsCardProps {
  article: NewsArticle;
  headingLevel: 'h2' | 'h3';
}

export default function NewsCard({ article, headingLevel: Heading }: NewsCardProps) {
  return (
    <article className="card relative h-full p-2">
      {article.imageKey && (
        <div className="relative aspect-square overflow-hidden rounded-pills bg-canvas-mist">
          <SafeImage
            src={MEDIA[article.imageKey]}
            alt=""
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 290px"
            className="object-cover"
            fallbackLabel={article.category}
          />
        </div>
      )}
      <div className="px-2 pt-3 pb-3">
        <p className="text-xs text-muted-gray">
          {article.category}, <time dateTime={article.publishedIso}>{article.publishedAt}</time>
        </p>
        <Heading className="mt-1 text-base font-semibold">
          <Link
            href={`/news/${article.slug}`}
            className="after:absolute after:inset-0 after:rounded-cards hover:underline underline-offset-4"
          >
            {article.title}
          </Link>
        </Heading>
        <p className="mt-1.5 text-sm text-slate-ink">{article.excerpt}</p>
        <p className="mt-3 text-xs text-muted-gray">
          {article.author}, {article.authorRole}. {article.readTime}.
        </p>
      </div>
    </article>
  );
}
