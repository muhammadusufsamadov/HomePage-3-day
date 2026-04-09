import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';

export default function HomePage() {
  const t = useTranslations('home');

  return (
    <div className="page">
      <div className="hero">
        <h1>{t('title')}</h1>
        <p className="subtitle">{t('subtitle')}</p>
        <p className="description">{t('description')}</p>
        <Link href="/about" className="btn">
          {t('cta')}
        </Link>
      </div>
    </div>
  );
}
