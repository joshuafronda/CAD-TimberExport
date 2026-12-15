import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { NEWS_ARTICLES } from '@/lib/timber-data';
import { MEDIA } from '@/lib/media';
import NewsCard from '@/components/NewsCard';
import SafeImage from '@/components/SafeImage';

export async function generateStaticParams() {
  return NEWS_ARTICLES.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = NEWS_ARTICLES.find((item) => item.slug === slug);
  if (!article) {
    return { title: 'Article Not Found' };
  }
  return {
    title: article.title,
    description: article.excerpt,
  };
}

export default async function NewsArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = NEWS_ARTICLES.find((item) => item.slug === slug);

  if (!article) {
    notFound();
  }

  const relatedArticles = NEWS_ARTICLES.filter((item) => item.slug !== article.slug).slice(
    0,
    2
  );

  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.excerpt,
    datePublished: article.publishedIso,
    author: {
      '@type': 'Person',
      name: article.author,
    },
    publisher: {
      '@type': 'Organization',
      name: 'Tidemark Timber Export Ltd.',
    },
  };

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />

      <article>
        <header>
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 lg:pt-10 pb-8">
            <Link
              href="/news"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-ink hover:underline mb-6"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>All Industry News</span>
            </Link>

            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-ink">
              <span className="font-medium text-ink-black">{article.category}</span>
              <span aria-hidden="true">·</span>
              <time dateTime={article.publishedIso}>{article.publishedAt}</time>
              <span aria-hidden="true">·</span>
              <span>{article.readTime}</span>
            </div>

            <h1 className="mt-3 text-heading font-semibold text-ink-black text-balance">
              {article.title}
            </h1>

            <p className="mt-4 text-base text-slate-ink">
              {article.excerpt}
            </p>

            <div className="mt-6 pt-5 border-t border-cool-stone text-sm text-slate-ink">
              Written by <span className="font-medium text-ink-black">{article.author}</span>
              <span aria-hidden="true"> · </span>
              <span>{article.authorRole}</span>
            </div>
          </div>
        </header>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 lg:pb-16">
          {article.imageKey && (
            <div className="relative h-64 sm:h-96 rounded-cards overflow-hidden bg-canvas-mist mb-10">
              <SafeImage
                src={MEDIA[article.imageKey]}
                alt={article.title}
                fill
                priority
                sizes="(max-width: 896px) 100vw, 896px"
                className="object-cover"
                fallbackLabel={article.title}
              />
            </div>
          )}

          {/* Key Takeaways */}
          <div className="card p-6 sm:p-8 mb-10">
            <h2 className="text-sm font-semibold text-ink-black mb-3">Key Export Takeaways</h2>
            <ul className="list-disc pl-5 space-y-2 text-base text-slate-ink">
              {article.keyTakeaways.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </div>

          {/* Editorial Body */}
          <div className="space-y-6 text-base text-slate-ink">
            {article.body.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          {/* Conversion Prompt */}
          <div className="mt-12 pt-8 border-t border-cool-stone flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-heading font-semibold text-ink-black">
                Planning a shipment on these trade lanes?
              </h2>
              <p className="text-sm text-slate-ink mt-1">
                Request current FOB Vancouver or CIF vessel pricing from our export desk.
              </p>
            </div>
            <Link
              href="/quote"
              className="pill"
            >
              <span>Request Quote</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </article>

      {/* Related Briefings */}
      {relatedArticles.length > 0 && (
        <section>
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
            <h2 className="text-heading font-semibold text-ink-black mb-6">
              More Industry Updates
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {relatedArticles.map((item) => (
                <NewsCard key={item.slug} article={item} headingLevel="h3" />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
