import Link from 'next/link';
import { getPublicSiteSettings } from '@/lib/queries/public';
import PublicNewsletterForm from './PublicNewsletterForm';

const footerLinks = [
  {
    title: 'PRACTICE',
    items: [
      { name: 'Practice Areas', href: '/practice-areas' },
      { name: 'Industries', href: '/industries' },
      { name: 'CC Capital Advisory', href: '/gcc' },
      { name: 'Events & Seminars', href: '/events' },
    ],
  },
  {
    title: 'COMPANY',
    items: [
      { name: 'About Firm', href: '/about' },
      { name: 'Leadership Team', href: '/team' },
      { name: 'Insights & Research', href: '/insights' },
      { name: 'Contact & Offices', href: '/contact' },
    ],
  },
];

const legalLinks = [
  { name: 'Privacy Policy', href: '#' },
  { name: 'Terms of Service', href: '#' },
  { name: 'Cookie Policy', href: '#' },
];

export default async function Footer() {
  const settings = await getPublicSiteSettings();
  const siteNameParts = (settings.siteName || 'PSC Global').trim().split(/\s+/);
  const firstWord = siteNameParts[0] || 'PSC';
  const restWords = siteNameParts.slice(1).join(' ') || 'Global';

  return (
    <footer className="bg-[#07110f] px-6 py-14 text-white lg:px-10">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;1,400;1,500&display=swap');

        .psc-footer-logo {
          font-family: 'Playfair Display', Georgia, serif;
          font-size: 26px;
          line-height: 0.86;
          letter-spacing: -0.01em;
          color: #ffffff;
          text-decoration: none;
        }
        .psc-footer-logo span { display: block; }
      `}</style>

      <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-4">
        {/* Logo & Description */}
        <div>
          <Link href="/" className="psc-footer-logo">
            <span>{firstWord}</span>
            <span>{restWords}</span>
          </Link>

          <p className="mt-4 text-sm leading-6 text-slate-400">
            {settings.footerDescription ||
              'Architectural excellence in strategic advisory, cross-border compliance, tax policy, and legal governance.'}
          </p>
        </div>

        {/* Footer Links */}
        {footerLinks.map((col) => (
          <div key={col.title}>
            <b className="text-[10px] tracking-widest text-slate-300">
              {col.title}
            </b>

            {col.items.map((x) => (
              <Link
                key={x.name}
                href={x.href}
                className="mt-3 block text-sm text-slate-400 transition-colors hover:text-white"
              >
                {x.name}
              </Link>
            ))}
          </div>
        ))}

        {/* Newsletter */}
        <div>
          <b className="text-[10px] tracking-widest text-slate-300">
            GLOBAL NEWSLETTER
          </b>

          <p className="mb-4 mt-3 text-sm text-slate-400">
            Receive our quarterly global regulatory report.
          </p>

          <PublicNewsletterForm />
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="mx-auto mt-12 flex max-w-7xl flex-col gap-3 border-t border-slate-700/80 pt-5 text-[10px] text-slate-500 sm:flex-row sm:items-center sm:justify-between">
        <span>
          {settings.copyrightText ||
            `© ${new Date().getFullYear()} ${settings.siteName || 'PSC Global'}. All rights reserved.`}
        </span>

        <div className="flex gap-5">
          {legalLinks.map((x) => (
            <a
              key={x.name}
              href={x.href}
              className="transition-colors hover:text-white"
            >
              {x.name}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
