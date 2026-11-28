import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { NEWS_ARTICLES } from '@/lib/timber-data';
import { MEDIA } from '@/lib/media';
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
      name: 'Boreal Ridge Timber Export Ltd.',
    },
  };

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />

      <article>
        <header className="bg-white border-b border-[#111916]/10">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
            <Link
              href="/news"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#4a5651] hover:text-[#111916] mb-6"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>All Industry News</span>
            </Link>

            <div className="flex flex-wrap items-center gap-2 text-xs text-[#5d6b64]">
              <span className="font-medium text-[#1b4d3e]">{article.category}</span>
              <span aria-hidden="true">·</span>
              <time dateTime={article.publishedIso}>{article.publishedAt}</time>
              <span aria-hidden="true">·</span>
              <span>{article.readTime}</span>
            </div>

            <h1 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#111916] tracking-tight leading-tight text-balance">
              {article.title}
            </h1>

            <p className="mt-4 text-base sm:text-lg text-[#4a5651] leading-relaxed">
              {article.excerpt}
            </p>

            <div className="mt-6 pt-5 border-t border-[#111916]/10 text-sm text-[#5d6b64]">
              Written by <span className="font-medium text-[#111916]">{article.author}</span>
              <span aria-hidden="true"> · </span>
              <span>{article.authorRole}</span>
            </div>
          </div>
        </header>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          {article.imageKey && (
            <div className="relative h-64 sm:h-96 rounded-xl overflow-hidden border border-[#111916]/10 bg-[#eef1ef] mb-10">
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
          <div className="bg-white border border-[#111916]/10 rounded-xl p-6 sm:p-7 mb-10">
            <h2 className="text-sm font-semibold text-[#111916] mb-3">Key Export Takeaways</h2>
            <ul className="space-y-2 text-sm text-[#4a5651]">
              {article.keyTakeaways.map((point) => (
                <li key={point} className="leading-relaxed">
                  • {point}
                </li>
              ))}
            </ul>
          </div>

          {/* Editorial Body */}
          <div className="space-y-6 text-base text-[#2b3530] leading-[1.75]">
            {article.body.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          {/* Conversion Prompt */}
          <div className="mt-12 pt-8 border-t border-[#111916]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="font-display text-xl font-semibold text-[#111916]">
                Planning a shipment on these trade lanes?
              </h2>
              <p className="text-sm text-[#5d6b64] mt-1">
                Request current FOB Vancouver or CIF vessel pricing from our export desk.
              </p>
            </div>
            <Link
              href="/quote"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[#1b4d3e] rounded-md hover:bg-[#13382c] transition-colors whitespace-nowrap shrink-0"
            >
              <span>Request Quote</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </article>

      {/* Related Briefings */}
      {relatedArticles.length > 0 && (
        <section className="bg-white border-t border-[#111916]/10">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
            <h2 className="font-display text-2xl font-semibold text-[#111916] mb-6">
              More Industry Updates
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              {relatedArticles.map((item) => (
                <div key={item.slug} className="border-t border-[#111916]/10 pt-4">
                  <div className="flex items-center gap-2 text-xs text-[#5d6b64]">
                    <span className="font-medium text-[#1b4d3e]">{item.category}</span>
                    <span aria-hidden="true">·</span>
                    <time dateTime={item.publishedIso}>{item.publishedAt}</time>
                  </div>
                  <h3 className="mt-2 font-display text-lg font-semibold text-[#111916]">
                    <Link
                      href={`/news/${item.slug}`}
                      className="hover:text-[#1b4d3e] transition-colors"
                    >
                      {item.title}
                    </Link>
                  </h3>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
