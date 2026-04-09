import { useTranslations } from 'next-intl';

export default function Footer() {
  const t = useTranslations('footer');
  return (
    <footer className="footer">
      <p>© {new Date().getFullYear()} — {t('rights')}</p>
    </footer>
  );
}
