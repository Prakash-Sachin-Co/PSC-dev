'use client';

import type { InsightsArticle } from '@/lib/db/schema';
import Link from 'next/link';
import AnimatedSection from './AnimatedSection';
import { useStaggerAnimation } from './useStaggerAnimation';

interface InsightsProps {
  data?: InsightsArticle[] | null;
}

export default function Insights({ data }: InsightsProps) {
  const sideRef = useStaggerAnimation<HTMLDivElement>('article');
  if (!data || data.length === 0) {
    return null;
  }
  const featured = data.find((a) => a.isFeatured) || data[0];
  const list = data.filter((a) => a.id !== featured?.id).slice(0, 2);

  return (
    <AnimatedSection id="insights" className="bg-[#fdf9f6]">
      <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
        <div className="flex items-center justify-between border-b border-slate-200 pb-5">
          <h2 className="font-serif text-4xl sm:text-5xl">Featured Insights &amp; Reports</h2>
          <Link className="text-xs font-semibold underline underline-offset-4" href="/insights">
            Browse All Insights
          </Link>
        </div>
        <div className="mt-10 grid gap-10 lg:grid-cols-[2fr_1fr]">
          {featured && (
            <article className="insight-card">
              <Link href={`/insights/${featured.slug}`} className="block">
                <img
                  className="h-72 w-full object-cover sm:h-80 lg:h-[440px]"
                  src={
                    featured.imageUrl ||
                    'https://images.unsplash.com/photo-1661956600684-97d3a4320e45?auto=format&fit=crop&w=1200&q=85'
                  }
                  alt={featured.title}
                />
                <small className="mt-5 block text-[10px] tracking-widest text-slate-500 uppercase">
                  {featured.tag || featured.contentType} · {featured.readTimeMins || 5} MIN READ
                </small>
                <h3 className="mt-3 font-serif text-4xl leading-tight">{featured.title}</h3>
                <p className="mt-4 text-sm leading-6 text-slate-600">{featured.summary}</p>
              </Link>
            </article>
          )}

          <div ref={sideRef} className="space-y-8">
            {list.map((art) => (
              <article className="insight-card flex gap-4 border-b border-slate-200 pb-6" key={art.id}>
                <Link href={`/insights/${art.slug}`} className="flex w-full gap-4">
                  <img
                    className="h-16 w-16 shrink-0 object-cover"
                    src={
                      art.imageUrl ||
                      'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=200&q=70'
                    }
                    alt=""
                  />
                  <div>
                    <small className="text-[10px] font-semibold tracking-widest text-slate-700 uppercase">
                      {art.tag || art.contentType}
                    </small>
                    <h3 className="mt-2 font-serif text-xl leading-snug">{art.title}</h3>
                  </div>
                </Link>
              </article>
            ))}
            <blockquote className="border-l-4 border-navy bg-slate-100 p-6 text-sm leading-6 italic">
              &ldquo;The quality of PSC&rsquo;s insight reports has consistently provided our board with the
              clarity needed for major M&amp;A decisions.&rdquo;
              <cite className="mt-4 block text-[10px] font-semibold tracking-widest text-slate-500 not-italic">
                — CFO, GLOBAL LOGISTICS CORP
              </cite>
            </blockquote>
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}