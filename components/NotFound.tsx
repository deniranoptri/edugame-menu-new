import React, { useEffect } from 'react';
import { AlternateRouteResolution, SupportedLocale } from '../localeEngine';
import { getTranslations } from '../i18n';
import LanguageSwitcher from './LanguageSwitcher';

interface NotFoundProps {
  locale?: SupportedLocale;
  onBack: () => void;
  onSwitchLocale?: (resolution: AlternateRouteResolution) => void;
}

const NotFound: React.FC<NotFoundProps> = ({ locale = 'id', onBack, onSwitchLocale }) => {
  const isEn = locale === 'en';
  const tr = getTranslations(locale).notFound;

  useEffect(() => {
    document.documentElement.lang = locale;
    document.title = tr.docTitle;

    // Set meta robots to noindex, follow
    let metaRobots = document.querySelector('meta[name="robots"]');
    const originalRobots = metaRobots
      ? metaRobots.getAttribute('content')
      : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';

    if (metaRobots) {
      metaRobots.setAttribute('content', 'noindex, follow');
    } else {
      metaRobots = document.createElement('meta');
      metaRobots.setAttribute('name', 'robots');
      metaRobots.setAttribute('content', 'noindex, follow');
      document.head.appendChild(metaRobots);
    }

    // Remove canonical and hreflang links for 404
    const canonical = document.querySelector('link[rel="canonical"]');
    const originalCanonicalHref = canonical ? canonical.getAttribute('href') : null;
    if (canonical) {
      canonical.remove();
    }

    document.querySelectorAll('link[rel="alternate"][hreflang]').forEach((el) => el.remove());

    return () => {
      // Restore on unmount
      document.title = isEn
        ? 'Educational Games & Interactive Learning Media | Papan Interaktif'
        : 'Game Edukasi & Media Pembelajaran Interaktif | Papan Interaktif';

      const robots = document.querySelector('meta[name="robots"]');
      if (robots && originalRobots) {
        robots.setAttribute('content', originalRobots);
      }

      if (originalCanonicalHref) {
        let restoredCanonical = document.querySelector('link[rel="canonical"]');
        if (!restoredCanonical) {
          restoredCanonical = document.createElement('link');
          restoredCanonical.setAttribute('rel', 'canonical');
          document.head.appendChild(restoredCanonical);
        }
        restoredCanonical.setAttribute('href', originalCanonicalHref);
      }
    };
  }, [locale, isEn, tr.docTitle]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-[#F8FAFC]" data-notfound-locale={locale}>
      <div className="bg-white p-8 md:p-12 rounded-3xl shadow-xl text-center max-w-md w-full border border-gray-100">
        {onSwitchLocale && (
          <div className="flex justify-center mb-6">
            <LanguageSwitcher currentLocale={locale} onSelectLocale={onSwitchLocale} />
          </div>
        )}
        <h1 className="text-6xl md:text-8xl font-black text-[#0C1A69] mb-4">404</h1>
        <h2 className="text-xl md:text-2xl font-bold text-[#E45C63] mb-4">
          {tr.heading}
        </h2>
        <p className="text-gray-600 mb-8 font-medium">
          {tr.description}
        </p>
        <a
          href={isEn ? '/en/' : '/'}
          onClick={(e) => {
            e.preventDefault();
            onBack();
          }}
          className="inline-block px-8 py-4 bg-[#0C1A69] text-white rounded-2xl font-black uppercase tracking-widest shadow-lg hover:scale-105 transition-transform"
        >
          {tr.returnHome}
        </a>
      </div>
    </div>
  );
};

export default NotFound;

