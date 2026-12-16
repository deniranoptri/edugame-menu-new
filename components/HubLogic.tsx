import React, { useEffect } from 'react';
import { GameConfigWithTags } from '../types';
import MenuCard from './MenuCard';
import { applySEOMetadata } from '../seo';
import { AlternateRouteResolution, getProductNavigationPath, SupportedLocale } from '../localeEngine';
import { resolveProductCardData } from '../productCardIntelligence';
import LanguageSwitcher from './LanguageSwitcher';

interface HubLogicProps {
  locale?: SupportedLocale;
  games: GameConfigWithTags[];
  onBack: () => void;
  navigateTo: (view: any, path: string) => void;
  onSwitchLocale?: (resolution: AlternateRouteResolution) => void;
}

export const HubLogic: React.FC<HubLogicProps> = ({
  games,
  onBack,
  navigateTo,
  locale = 'id',
  onSwitchLocale,
}) => {
  const isEn = locale === 'en';
  const activeLocale: SupportedLocale = isEn ? 'en' : 'id';

  useEffect(() => {
    const baseUrl = 'https://papaninteraktif.com';
    const idPath = '/game-logika';
    const enPath = '/en/logic-educational-games';
    const canonicalUrl = baseUrl + (isEn ? enPath : idPath);
    const title = isEn
      ? 'Logic, Problem-Solving & Computational Thinking Games | Papan Interaktif'
      : 'Game Logika & Strategi Interaktif | Papan Interaktif';
    const description = isEn
      ? 'Free browser-based logic puzzles, science reasoning, and computational thinking games for interactive whiteboards, IFPs, and classroom displays.'
      : 'Asah kemampuan berpikir kritis, pemecahan masalah, dan logika siswa dengan permainan interaktif seru.';

    const gameList = games.map((g, idx) => {
      const card = resolveProductCardData(g, activeLocale);
      return {
        '@type': 'ListItem',
        position: idx + 1,
        name: card.officialName,
        url: `${baseUrl}${getProductNavigationPath(g.id, activeLocale)}`,
      };
    });

    applySEOMetadata({
      lang: locale,
      title,
      description,
      canonical: canonicalUrl,
      hreflangs: [
        { lang: 'id', href: baseUrl + idPath },
        { lang: 'en', href: baseUrl + enPath },
        { lang: 'x-default', href: baseUrl + idPath },
      ],
      openGraph: {
        title,
        description,
        type: 'website',
        url: canonicalUrl,
        siteName: 'Papan Interaktif',
        locale: isEn ? 'en_US' : 'id_ID',
      },
      twitter: {
        card: 'summary_large_image',
        title,
        description,
      },
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'CollectionPage',
            '@id': `${canonicalUrl}#collection`,
            name: isEn ? 'Logic, Problem-Solving & Computational Thinking Games' : 'Game Logika & Pemecahan Masalah',
            description,
            url: canonicalUrl,
            inLanguage: locale,
            isPartOf: { '@id': `${baseUrl}/#website` },
            publisher: { '@id': `${baseUrl}/#organization` },
            breadcrumb: { '@id': `${canonicalUrl}#breadcrumb` },
            mainEntity: { '@id': `${canonicalUrl}#itemlist` },
          },
          {
            '@type': 'ItemList',
            '@id': `${canonicalUrl}#itemlist`,
            name: isEn ? 'Logic & Problem-Solving Educational Games List' : 'Daftar Game Logika & Pemecahan Masalah',
            numberOfItems: gameList.length,
            itemListElement: gameList,
          },
          {
            '@type': 'BreadcrumbList',
            '@id': `${canonicalUrl}#breadcrumb`,
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: isEn ? 'Home' : 'Beranda', item: baseUrl + (isEn ? '/en/' : '/') },
              { '@type': 'ListItem', position: 2, name: isEn ? 'Logic Educational Games' : 'Game Logika', item: canonicalUrl },
            ],
          },
        ],
      },
    });
  }, [games, locale, isEn]);

  const handleCardClick = (id: string) => {
    try {
      const audio = new Audio('https://actions.google.com/sounds/v1/water/water_splash.ogg');
      audio.volume = 0.5;
      audio.play().catch(() => {});
    } catch {}
    navigateTo('gameDetail', getProductNavigationPath(id, activeLocale));
  };

  const handleSpaLink = (e: React.MouseEvent<HTMLAnchorElement>, view: string, path: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    navigateTo(view, path);
  };

  const gameHref = (id: string) => getProductNavigationPath(id, activeLocale);

  return (
    <div className="min-h-[100dvh] bg-[#DDEBF8] p-4 md:p-8 font-sans">
      <div className="max-w-7xl mx-auto flex flex-col gap-8">
        <header className="bg-gradient-to-br from-indigo-50 to-blue-50 backdrop-blur-md rounded-3xl p-6 md:p-10 shadow-xl border-4 border-white relative overflow-hidden flex flex-col gap-6 text-center animate-fadeIn">
          <div className="flex items-center justify-between gap-3 w-full relative z-10">
            <button
              onClick={onBack}
              className="flex items-center gap-2 text-[#0C1A69] font-black hover:text-blue-600 transition-colors bg-white hover:bg-blue-50 px-4 py-2 rounded-xl text-sm shadow-sm border-2 border-transparent hover:border-blue-100 min-h-[44px]"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                <line x1="19" y1="12" x2="5" y2="12" />
                <polyline points="12 19 5 12 12 5" />
              </svg>
              {isEn ? 'BACK' : 'KEMBALI'}
            </button>
            <LanguageSwitcher
              currentLocale={locale}
              currentPath={isEn ? '/en/logic-educational-games' : '/game-logika'}
              onSelectLocale={(res) => {
                if (onSwitchLocale) {
                  onSwitchLocale(res);
                } else {
                  navigateTo(res.view, res.path);
                }
              }}
            />
          </div>

          <div className="mt-2 md:mt-4 relative z-10">
            <div className="inline-block bg-indigo-100 text-indigo-700 px-4 py-1.5 rounded-full font-black text-xs md:text-sm uppercase tracking-widest mb-4 shadow-sm">
              {isEn ? 'Critical Thinking & Computational Foundations' : 'Kemampuan Kognitif & Analisis'}
            </div>
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-black text-[#0C1A69] tracking-tight leading-[1.1] drop-shadow-sm mb-4">
              {isEn ? 'Logic & Problem-Solving Games' : 'Game Logika & Pemecahan Masalah'}
            </h1>
            <nav aria-label="Breadcrumb" className="mb-5 flex justify-center">
              <ol className="flex flex-wrap items-center justify-center gap-2 text-xs md:text-sm font-semibold text-gray-500">
                <li>
                  <a
                    href={isEn ? '/en/' : '/'}
                    onClick={(e) => handleSpaLink(e, 'home', isEn ? '/en/' : '/')}
                    className="hover:text-blue-600 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0C1A69] rounded"
                  >
                    {isEn ? 'Home' : 'Beranda'}
                  </a>
                </li>
                <li>
                  <span aria-hidden="true" className="opacity-50 mx-1">/</span>
                </li>
                <li aria-current="page" className="text-[#0C1A69]">
                  {isEn ? 'Logic Educational Games' : 'Game Logika'}
                </li>
              </ol>
            </nav>
            <p className="text-sm md:text-lg text-gray-700 font-bold max-w-3xl mx-auto leading-relaxed">
              {isEn
                ? 'Developing higher-order thinking skills requires structured, engaging practice. This collection of free browser-based logic, science reasoning, and strategy puzzles invites primary, elementary, and secondary students to identify patterns, plan routes, and solve spatial challenges on interactive whiteboards, IFPs, and classroom screens.'
                : 'Mengembangkan cara berpikir tingkat tinggi (Higher Order Thinking Skills) membutuhkan latihan yang konsisten. Koleksi game logika ini mengajak siswa untuk mengenali pola, memecahkan teka-teki ruang, mengatur strategi, serta memahami hubungan sebab-akibat melalui simulasi fisika yang menyenangkan.'}
            </p>
          </div>
        </header>

        <main className="flex flex-col gap-6">
          <h2 className="sr-only">{isEn ? 'Logic Games List' : 'Daftar Game'}</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {games.map((game) => (
              <article key={game.id} className="w-full aspect-[4/4.5]">
                <MenuCard config={game} onClick={() => handleCardClick(game.id)} locale={locale} />
              </article>
            ))}
          </div>
        </main>

        <section className="bg-white/85 rounded-3xl p-6 md:p-8 text-[#0C1A69] shadow-sm border-2 border-white space-y-5">
          <div className="space-y-2">
            <h2 className="text-xl md:text-2xl font-black tracking-tight">
              {isEn
                ? 'Computational Thinking, Science Logic & Classroom AI Literacy'
                : 'Berpikir Komputasional & Fondasi Koding–Kecerdasan Artifisial (KKA)'}
            </h2>
            <p className="text-sm md:text-base font-medium text-gray-700 leading-relaxed">
              {isEn ? (
                <>
                  Games in this hub help students practice <strong>logical reasoning</strong>,{' '}
                  <strong>pattern recognition</strong>, <strong>spatial problem solving</strong>,{' '}
                  <strong>computational thinking</strong>, and <strong>step-by-step sequencing</strong> across
                  interactive classroom boards and student browsers.
                </>
              ) : (
                <>
                  Permainan pada koleksi ini membantu siswa melatih <strong>penalaran logis</strong> (<em>logical reasoning</em>),{' '}
                  <strong>pengenalan pola</strong> (<em>pattern recognition</em>), <strong>pemecahan masalah</strong> (<em>problem solving</em>),{' '}
                  <strong>berpikir komputasional</strong> (<em>computational thinking</em>), serta <strong>penyusunan urutan langkah</strong> (<em>algorithmic sequencing</em>) pada game jalur dan strategi yang mendukungnya.
                </>
              )}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
            <div className="bg-indigo-50/70 rounded-2xl p-4 border border-indigo-100 space-y-1.5">
              <h3 className="font-black text-[#0C1A69]">
                {isEn ? 'Computational Thinking & Patterns' : 'Berpikir Komputasional & Pola'}
              </h3>
              <p className="text-gray-700 font-medium leading-relaxed">
                {isEn ? (
                  <>
                    Use{' '}
                    <a href={gameHref('kancil')} onClick={(e) => handleSpaLink(e, 'gameDetail', gameHref('kancil'))} className="font-bold text-indigo-800 underline hover:text-blue-600">Jalan Kancil</a>{' '}
                    (SOLO, DUEL, SQUAD) for route planning and sequencing,{' '}
                    <a href={gameHref('color-link-junior')} onClick={(e) => handleSpaLink(e, 'gameDetail', gameHref('color-link-junior'))} className="font-bold text-indigo-800 underline hover:text-blue-600">Color Link Junior</a>{' '}
                    and{' '}
                    <a href={gameHref('water-hero-junior')} onClick={(e) => handleSpaLink(e, 'gameDetail', gameHref('water-hero-junior'))} className="font-bold text-indigo-800 underline hover:text-blue-600">Water Hero Junior</a>{' '}
                    for spatial path puzzles,{' '}
                    <a href={gameHref('jejak-angka')} onClick={(e) => handleSpaLink(e, 'gameDetail', gameHref('jejak-angka'))} className="font-bold text-indigo-800 underline hover:text-blue-600">Jejak Angka</a>{' '}
                    for numerical strategy,{' '}
                    <a href={gameHref('puzzle')} onClick={(e) => handleSpaLink(e, 'gameDetail', gameHref('puzzle'))} className="font-bold text-indigo-800 underline hover:text-blue-600">Image Jigsaw Puzzle</a>{' '}
                    for visual pattern assembly, and{' '}
                    <a href={gameHref('sciencelink')} onClick={(e) => handleSpaLink(e, 'gameDetail', gameHref('sciencelink'))} className="font-bold text-indigo-800 underline hover:text-blue-600">SCIENCELINK</a>{' '}
                    for cause-and-effect science reasoning.
                  </>
                ) : (
                  <>
                    Gunakan{' '}
                    <a href={gameHref('kancil')} onClick={(e) => handleSpaLink(e, 'gameDetail', gameHref('kancil'))} className="font-bold text-indigo-800 underline hover:text-blue-600">Jalan Kancil</a>{' '}
                    (mode Solo, Duel, Squad) untuk perencanaan jalur dan urutan langkah,{' '}
                    <a href={gameHref('color-link-junior')} onClick={(e) => handleSpaLink(e, 'gameDetail', gameHref('color-link-junior'))} className="font-bold text-indigo-800 underline hover:text-blue-600">Color Link Junior</a>{' '}
                    dan{' '}
                    <a href={gameHref('water-hero-junior')} onClick={(e) => handleSpaLink(e, 'gameDetail', gameHref('water-hero-junior'))} className="font-bold text-indigo-800 underline hover:text-blue-600">WATER HERO JUNIOR</a>{' '}
                    untuk penalaran spasial serta jalur logika,{' '}
                    <a href={gameHref('jejak-angka')} onClick={(e) => handleSpaLink(e, 'gameDetail', gameHref('jejak-angka'))} className="font-bold text-indigo-800 underline hover:text-blue-600">Jejak Angka</a>{' '}
                    untuk strategi numerasi,{' '}
                    <a href={gameHref('puzzle')} onClick={(e) => handleSpaLink(e, 'gameDetail', gameHref('puzzle'))} className="font-bold text-indigo-800 underline hover:text-blue-600">Puzzle Gambar</a>{' '}
                    untuk pengenalan pola visual, dan{' '}
                    <a href={gameHref('sciencelink')} onClick={(e) => handleSpaLink(e, 'gameDetail', gameHref('sciencelink'))} className="font-bold text-indigo-800 underline hover:text-blue-600">SCIENCELINK</a>{' '}
                    untuk penalaran sebab-akibat IPA.
                  </>
                )}
              </p>
            </div>

            <div className="bg-indigo-50/70 rounded-2xl p-4 border border-indigo-100 space-y-1.5">
              <h3 className="font-black text-[#0C1A69]">
                {isEn ? 'Cross-Subject & Informatics Review' : 'Latihan Konsep KKA & Informatika'}
              </h3>
              <p className="text-gray-700 font-medium leading-relaxed">
                {isEn ? (
                  <>
                    For multi-subject quiz challenges that include Informatics and computational thinking question banks for middle and high school, explore{' '}
                    <a href={gameHref('helirescue')} onClick={(e) => handleSpaLink(e, 'gameDetail', gameHref('helirescue'))} className="font-bold text-indigo-800 underline hover:text-blue-600">HELI RESCUE</a>{' '}
                    or customize class word banks with{' '}
                    <a href={gameHref('mancing-kata')} onClick={(e) => handleSpaLink(e, 'gameDetail', gameHref('mancing-kata'))} className="font-bold text-indigo-800 underline hover:text-blue-600">Mancing Kata</a>.
                  </>
                ) : (
                  <>
                    Untuk latihan soal lintas mata pelajaran yang secara eksplisit memuat materi <strong>Koding dan Kecerdasan Artifisial (KKA)</strong> serta <strong>Informatika</strong> (misalnya berpikir komputasional dan pengolahan data tingkat SMP–SMA), guru dapat menggunakan{' '}
                    <a href={gameHref('helirescue')} onClick={(e) => handleSpaLink(e, 'gameDetail', gameHref('helirescue'))} className="font-bold text-indigo-800 underline hover:text-blue-600">HELI RESCUE</a>{' '}
                    atau eksplorasi kuis lintas mapel pada{' '}
                    <a href={gameHref('mancing-kata')} onClick={(e) => handleSpaLink(e, 'gameDetail', gameHref('mancing-kata'))} className="font-bold text-indigo-800 underline hover:text-blue-600">Mancing Kata</a>.
                  </>
                )}
              </p>
            </div>

            <div className="bg-indigo-50/70 rounded-2xl p-4 border border-indigo-100 space-y-1.5">
              <h3 className="font-black text-[#0C1A69]">
                {isEn ? 'Hands-On AI Demonstrations in Class' : 'Pengenalan Interaksi AI di Kelas'}
              </h3>
              <p className="text-gray-700 font-medium leading-relaxed">
                {isEn ? (
                  <>
                    Teachers can also spark classroom conversations about how pre-trained AI models recognize drawings and motion via{' '}
                    <a href={gameHref('doodle')} onClick={(e) => handleSpaLink(e, 'gameDetail', gameHref('doodle'))} className="font-bold text-indigo-800 underline hover:text-blue-600">Doodle AI</a>{' '}
                    and{' '}
                    <a href={gameHref('ai-basketball')} onClick={(e) => handleSpaLink(e, 'gameDetail', gameHref('ai-basketball'))} className="font-bold text-indigo-800 underline hover:text-blue-600">AI Basketball</a>,
                    paired with inquiry strategies in{' '}
                    <a href="/en/journal/problem-based-learning-using-interactive-flat-panel" onClick={(e) => handleSpaLink(e, 'articlePblIfpEn', '/en/journal/problem-based-learning-using-interactive-flat-panel')} className="font-bold text-indigo-800 underline hover:text-blue-600">Problem-Based Learning on IFPs</a>.
                  </>
                ) : (
                  <>
                    Guru juga dapat memperkenalkan contoh cara kerja sistem pengenalan gambar dan gerak secara langsung melalui{' '}
                    <a href={gameHref('doodle')} onClick={(e) => handleSpaLink(e, 'gameDetail', gameHref('doodle'))} className="font-bold text-indigo-800 underline hover:text-blue-600">Doodle AI</a>{' '}
                    (tebak gambar berbasis model AI) dan{' '}
                    <a href={gameHref('ai-basketball')} onClick={(e) => handleSpaLink(e, 'gameDetail', gameHref('ai-basketball'))} className="font-bold text-indigo-800 underline hover:text-blue-600">AI Basketball</a>{' '}
                    (deteksi gerak kamera), lalu mengaitkannya dengan{' '}
                    <a href="/jurnal-guru/literasi-digital-menggunakan-ifp-di-kelas" onClick={(e) => handleSpaLink(e, 'articleDigitalLiteracyIfp', '/jurnal-guru/literasi-digital-menggunakan-ifp-di-kelas')} className="font-bold text-indigo-800 underline hover:text-blue-600">Jurnal Literasi Digital di IFP</a>.
                  </>
                )}
              </p>
            </div>
          </div>

          <p className="text-xs md:text-sm font-semibold text-gray-600 bg-indigo-50/50 rounded-2xl px-4 py-3 border border-indigo-100 leading-relaxed">
            {isEn
              ? 'Curriculum note: Activities in this collection strengthen foundational computational thinking, logic, and problem solving. They do not directly teach programming syntax, software engineering, or machine-learning model training.'
              : 'Catatan kurikulum: Aktivitas pada halaman ini mendukung fondasi berpikir komputasional dan pemecahan masalah. Tidak semua game logika mengajarkan pemrograman (coding), sintaks bahasa pemrograman, machine learning, atau pelatihan model kecerdasan artifisial secara langsung.'}
          </p>
        </section>

        <footer className="bg-white/80 rounded-3xl p-8 text-center text-[#0C1A69] shadow-sm border-2 border-white mt-4">
          <h2 className="text-xl font-black mb-3">
            {isEn ? 'Explore Related Collections & Teacher Guides' : 'Eksplorasi Koleksi & Panduan Kelas'}
          </h2>
          <p className="text-sm font-bold text-gray-600 max-w-3xl mx-auto">
            {isEn
              ? 'Use these logic and problem-solving games for group discussion, critical thinking warm-ups, and collaborative challenges on classroom interactive displays or student devices.'
              : 'Gunakan permainan logika ini untuk latihan pemecahan masalah, diskusi kelompok, dan aktivitas berpikir kritis pada Interactive Flat Panel maupun perangkat siswa.'}
          </p>
          <nav
            aria-label={isEn ? 'Related Collections and Guides' : 'Koleksi dan Panduan Terkait'}
            className="mt-6 pt-6 border-t border-indigo-100 flex flex-wrap justify-center gap-3"
          >
            <a
              href={isEn ? '/en/educational-games-for-interactive-flat-panels' : '/game-edukasi-ifp'}
              onClick={(e) =>
                handleSpaLink(
                  e,
                  'hubIfp',
                  isEn ? '/en/educational-games-for-interactive-flat-panels' : '/game-edukasi-ifp'
                )
              }
              className="inline-flex items-center min-h-[44px] rounded-xl bg-indigo-50 px-4 py-2 text-xs md:text-sm font-bold text-[#0C1A69] border border-indigo-200 hover:bg-indigo-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0C1A69]"
            >
              {isEn ? 'Interactive Whiteboard & IFP Games' : 'Koleksi Game Edukasi IFP'}
            </a>
            <a
              href={isEn ? '/en/educational-games-for-kids' : '/game-edukasi-anak'}
              onClick={(e) =>
                handleSpaLink(e, 'hubKids', isEn ? '/en/educational-games-for-kids' : '/game-edukasi-anak')
              }
              className="inline-flex items-center min-h-[44px] rounded-xl bg-indigo-50 px-4 py-2 text-xs md:text-sm font-bold text-[#0C1A69] border border-indigo-200 hover:bg-indigo-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0C1A69]"
            >
              {isEn ? 'Educational Games for Kids (Early Years)' : 'Koleksi Game Edukasi Anak PAUD & TK'}
            </a>
            <a
              href={isEn ? '/en/journal/interactive-whiteboard-games' : '/jurnal-guru/game-ifp'}
              onClick={(e) =>
                handleSpaLink(
                  e,
                  isEn ? 'articleInteractiveWhiteboardGamesEn' : 'articleGameIfpId',
                  isEn ? '/en/journal/interactive-whiteboard-games' : '/jurnal-guru/game-ifp'
                )
              }
              className="inline-flex items-center min-h-[44px] rounded-xl bg-indigo-50 px-4 py-2 text-xs md:text-sm font-bold text-[#0C1A69] border border-indigo-200 hover:bg-indigo-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0C1A69]"
            >
              {isEn ? 'Teacher Guide: Interactive Whiteboard Games' : 'Panduan Lengkap Game Edukasi IFP'}
            </a>
            <a
              href={isEn ? '/en/journal/problem-based-learning-using-interactive-flat-panel' : '/jurnal-guru/pembelajaran-berbasis-masalah-menggunakan-ifp'}
              onClick={(e) =>
                handleSpaLink(
                  e,
                  isEn ? 'articlePblIfpEn' : 'articlePblIfp',
                  isEn ? '/en/journal/problem-based-learning-using-interactive-flat-panel' : '/jurnal-guru/pembelajaran-berbasis-masalah-menggunakan-ifp'
                )
              }
              className="inline-flex items-center min-h-[44px] rounded-xl bg-indigo-50 px-4 py-2 text-xs md:text-sm font-bold text-[#0C1A69] border border-indigo-200 hover:bg-indigo-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0C1A69]"
            >
              {isEn ? 'Problem-Based Learning on IFPs' : 'Jurnal Guru: Pembelajaran Berbasis Masalah di IFP'}
            </a>
          </nav>
        </footer>
      </div>
    </div>
  );
};
