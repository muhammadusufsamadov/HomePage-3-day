'use client';

import { useTranslations, useLocale } from 'next-intl';
import { useRouter, usePathname, Link } from '@/i18n/navigation';

export default function Navbar() {
  const t = useTranslations('nav');
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  const handleLocaleChange = (newLocale: string) => {
    router.replace(pathname, { locale: newLocale });
  };

  return (
    <nav className="navbar">
      <div className="nav-links">
        <Link href="/">{t('home')}</Link>
        <Link href="/about">{t('about')}</Link>
      </div>
      <div className="lang-switcher">
        {['en', 'ru', 'tj'].map((lang) => (
          <button
            key={lang}
            onClick={() => handleLocaleChange(lang)}
            className={locale === lang ? 'active' : ''}
          >
            {lang.toUpperCase()}
          </button>
        ))}
      </div>
    </nav>
  );
}
