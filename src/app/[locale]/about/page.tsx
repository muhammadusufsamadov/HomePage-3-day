import { useTranslations } from 'next-intl';

export default function AboutPage() {
  const t = useTranslations('about');

  return (
    <div className="page">
      <div className="container">
        <h1>{t('title')}</h1>
        <p className="subtitle">{t('subtitle')}</p>
        <p className="description">{t('description')}</p>

        <div className="team-section">
          <h2>{t('team')}</h2>
          <ul>
            <li>{t('member1')}</li>
            <li>{t('member2')}</li>
            <li>{t('member3')}</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
