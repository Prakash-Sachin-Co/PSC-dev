'use client';

import { ArrowUpRight, Compass } from 'lucide-react';
import type { PracticeArea } from '@/lib/db/schema';
import Link from 'next/link';
import { useStaggerAnimation } from './useStaggerAnimation';

interface PracticeAreasProps {
  data?: Array<PracticeArea & { services?: Array<{ name: string }> }> | null;
}

export default function PracticeAreas({ data }: PracticeAreasProps) {
  const gridRef = useStaggerAnimation<HTMLDivElement>('article');
  if (!data || data.length === 0) {
    return null;
  }

  return (
    <section
      id="practice"
      className="flex min-h-screen flex-col justify-center bg-[#fdf9f6] px-6 py-20 lg:px-10"
    >
      <div className="mx-auto w-full max-w-7xl">
        <div className="flex justify-center">
          <span
            className="bg-[#e7f1ff] px-3 py-1.5 text-[10px] tracking-[.18em] text-slate-600 uppercase"
            style={{ fontFamily: "'Plus Jakarta Sans', Arial, sans-serif" }}
          >
            CORE COMPETENCIES
          </span>
        </div>
        <h2 className="mt-5 text-center font-serif text-5xl text-navy sm:text-6xl">
          Practice Areas
        </h2>
        <div className="mx-auto mt-5 h-0.5 w-10 bg-navy" />

        <div ref={gridRef} className="mt-12 grid gap-4 md:grid-cols-3">
          {data.slice(0, 5).map((pa, idx) => (
                <article
                  className={`relative min-h-44 border border-slate-200 p-8 transition duration-200 ease-out hover:-translate-y-0.5 hover:scale-[1.01] hover:shadow-xl ${
                    idx === 0 ? 'bg-navy text-white md:col-span-2' : idx === 1 ? 'bg-[#e7f1ff]' : ''
                  }`}
                  key={pa.id}
                >
                  <Link href={`/practice-areas/${pa.slug}`} className="block h-full">
                    <div className="flex items-start justify-between">
                      <small className="text-[10px] tracking-widest opacity-65">
                        {(pa.number || `0${idx + 1}`).replace(/\.+$/, '')}. {pa.slug?.toUpperCase()}
                      </small>
                      {idx === 0 && <Compass size={22} className="text-white/80" />}
                    </div>
                    <h3 className="mt-6 font-serif text-3xl leading-tight font-medium">{pa.name}</h3>
                    <p className="mt-4 text-sm leading-6 opacity-75">{pa.shortDescription}</p>

                    {pa.services && pa.services.length > 0 && (
                      <ul className="mt-5 space-y-2.5 text-sm">
                        {pa.services.slice(0, 4).map((s) => (
                          <li className="flex items-center gap-2.5" key={s.name}>
                            <span className="h-1.5 w-1.5 shrink-0 bg-current" />
                            {s.name}
                          </li>
                        ))}
                      </ul>
                    )}
                  </Link>
                </article>
              ))}
        </div>

        <div className="mt-10 flex justify-center">
          <Link
            className="inline-flex items-center gap-2 text-xs font-bold text-navy underline underline-offset-4"
            href="/practice-areas"
          >
            Browse All Practice Areas <ArrowUpRight size={15} />
          </Link>
        </div>
      </div>
    </section>
  );
}