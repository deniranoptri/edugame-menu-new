import React from 'react';

export interface ArticleGameRecommendationItem {
  href: string;
  title: string;
  description: string;
}

interface ArticleGameRecommendationsProps {
  locale?: 'id' | 'en';
  heading?: string;
  items: ArticleGameRecommendationItem[];
  navigateTo: (view: any, path: string) => void;
}

const ArticleGameRecommendations: React.FC<ArticleGameRecommendationsProps> = ({
  locale = 'id',
  heading,
  items,
  navigateTo,
}) => {
  if (!items.length) return null;

  const isEn = locale === 'en';
  const defaultHeading = isEn
    ? 'Recommended Interactive Classroom Games'
    : 'Rekomendasi Game Edukasi Interaktif Terkait';
  const hubHref = isEn
    ? '/en/educational-games-for-interactive-flat-panels'
    : '/game-edukasi-ifp';
  const hubLabel = isEn
    ? 'Explore IFP Educational Games Collection →'
    : 'Jelajahi Koleksi Game Edukasi IFP →';

  const handleSpaNav = (e: React.MouseEvent<HTMLAnchorElement>, view: string, href: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    navigateTo(view, href);
  };

  return (
    <section
      aria-label={heading || defaultHeading}
      className="mt-8 bg-blue-50/70 p-6 rounded-2xl border border-blue-100 shadow-sm space-y-4"
    >
      <h2 className="text-xl md:text-2xl font-black text-[#0C1A69]">
        {heading || defaultHeading}
      </h2>
      <nav aria-label={isEn ? 'Related Educational Games' : 'Daftar Game Edukasi Terkait'}>
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 list-none p-0 m-0">
          {items.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                onClick={(e) => handleSpaNav(e, 'gameDetail', item.href)}
                className="block h-full bg-white hover:bg-blue-50/80 p-4 rounded-xl border border-blue-200/80 hover:border-blue-400 transition-colors shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0C1A69]"
              >
                <span className="block font-black text-[#0C1A69] text-sm md:text-base mb-1">
                  {item.title}
                </span>
                <span className="block text-xs md:text-sm text-gray-600 font-medium leading-relaxed">
                  {item.description}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <div className="pt-2 border-t border-blue-100">
        <a
          href={hubHref}
          onClick={(e) => handleSpaNav(e, 'hubIfp', hubHref)}
          className="inline-flex items-center text-sm font-bold text-blue-700 hover:text-[#0C1A69] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0C1A69] rounded"
        >
          {hubLabel}
        </a>
      </div>
    </section>
  );
};

export default ArticleGameRecommendations;
