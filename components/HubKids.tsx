import React, { useEffect } from 'react';
import { GameConfigWithTags } from '../types';
import MenuCard from './MenuCard';
import { applySEOMetadata } from '../seo';
import { AlternateRouteResolution, getProductNavigationPath, SupportedLocale } from '../localeEngine';
import { resolveProductCardData } from '../productCardIntelligence';
import LanguageSwitcher from './LanguageSwitcher';

interface HubKidsProps {
  locale?: SupportedLocale;
  games: GameConfigWithTags[];
  onBack: () => void;
  navigateTo: (view: any, path: string) => void;
  onSwitchLocale?: (resolution: AlternateRouteResolution) => void;
}

const WATER_RESCUE_IDS = ['bawal-junior', 'water-hero-junior', 'Gass Damkar', 'Aksi Ambulans', 'color-link-junior'];
const CHICKEN_RACING_IDS = ['chicken-race-junior', 'junior-race-academy'];

export const HubKids: React.FC<HubKidsProps> = ({
  games,
  onBack,
  navigateTo,
  locale = 'id',
  onSwitchLocale,
}) => {
  const isEn = locale === 'en';
  const activeLocale: SupportedLocale = isEn ? 'en' : 'id';
  const totalCount = games.length;
  const gamesById = new Map(games.map((g) => [g.id, g]));
  const waterRescueGames = WATER_RESCUE_IDS.map((id) => gamesById.get(id)).filter((g): g is GameConfigWithTags => Boolean(g));
  const chickenRacingGames = CHICKEN_RACING_IDS.map((id) => gamesById.get(id)).filter((g): g is GameConfigWithTags => Boolean(g));
  const groupedIds = new Set([...WATER_RESCUE_IDS, ...CHICKEN_RACING_IDS]);
  const otherJuniorGames = games.filter((g) => !groupedIds.has(g.id));
  const orderedGames = [...waterRescueGames, ...chickenRacingGames, ...otherJuniorGames];

  useEffect(() => {
    const ORIGIN = 'https://papaninteraktif.com';
    const idPath = '/game-edukasi-anak';
    const enPath = '/en/educational-games-for-kids';
    const canonicalUrl = ORIGIN + (isEn ? enPath : idPath);
    const title = isEn
      ? 'Educational Games for Kids: Preschool, Kindergarten & Early Years | Papan Interaktif'
      : 'Game Edukasi Anak PAUD, TK & SD Kelas 1–3 Interaktif | Papan Interaktif';
    const description = isEn
      ? `Explore ${totalCount} free browser-based educational games for preschool, kindergarten, early years, and lower primary learners—including BAWAL JUNIOR, Water Hero Junior, and Chicken Race Junior—for interactive whiteboards, IFPs, and tablets.`
      : `Kumpulan ${totalCount} game edukasi anak PAUD, TK, dan SD kelas 1–3 termasuk BAWAL JUNIOR, Water Hero Junior, dan Chicken Race Junior. Belajar literasi, numerasi, logika, pengenalan visual, dan pemecahan masalah.`;
    const ogImage = 'https://raw.githubusercontent.com/deniranoptri/media/sibungas/Maskot%20Ikan%20Bawal%20Junior%20Ceria%20%281%29.webp';

    const gameList = orderedGames.map((g, idx) => {
      const card = resolveProductCardData(g, activeLocale);
      return {
        '@type': 'ListItem',
        position: idx + 1,
        name: card.officialName,
        url: `${ORIGIN}${getProductNavigationPath(g.id, activeLocale)}`,
      };
    });

    applySEOMetadata({
      lang: locale,
      title,
      description,
      canonical: canonicalUrl,
      hreflangs: [
        { lang: 'id', href: ORIGIN + idPath },
        { lang: 'en', href: ORIGIN + enPath },
        { lang: 'x-default', href: ORIGIN + idPath },
      ],
      openGraph: {
        title,
        description,
        type: 'website',
        url: canonicalUrl,
        image: ogImage,
        siteName: 'Papan Interaktif',
        locale: isEn ? 'en_US' : 'id_ID',
      },
      twitter: {
        card: 'summary_large_image',
        title,
        description,
        image: ogImage,
      },
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'CollectionPage',
            '@id': `${canonicalUrl}#collection`,
            name: isEn
              ? 'Educational Games for Kids (Preschool, Kindergarten & Early Primary)'
              : 'Game Edukasi Anak PAUD, TK & SD Kelas 1–3',
            description,
            url: canonicalUrl,
            inLanguage: locale,
            isPartOf: { '@id': `${ORIGIN}/#website` },
            publisher: { '@id': `${ORIGIN}/#organization` },
            breadcrumb: { '@id': `${canonicalUrl}#breadcrumb` },
            mainEntity: { '@id': `${canonicalUrl}#itemlist` },
          },
          {
            '@type': 'ItemList',
            '@id': `${canonicalUrl}#itemlist`,
            name: isEn
              ? `List of ${totalCount} Early Childhood & Kindergarten Educational Games`
              : `Daftar ${totalCount} Game Edukasi Anak (PAUD, TK & SD Kelas 1–3)`,
            numberOfItems: gameList.length,
            itemListElement: gameList,
          },
          {
            '@type': 'BreadcrumbList',
            '@id': `${canonicalUrl}#breadcrumb`,
            itemListElement: [
              {
                '@type': 'ListItem',
                position: 1,
                name: isEn ? 'Home' : 'Beranda',
                item: ORIGIN + (isEn ? '/en/' : '/'),
              },
              {
                '@type': 'ListItem',
                position: 2,
                name: isEn ? 'Educational Games for Kids' : 'Game Edukasi Anak',
                item: canonicalUrl,
              },
            ],
          },
        ],
      },
    });
  }, [games, locale, isEn, totalCount]);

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

  const thematicShelves = isEn
    ? [
        {
          id: 'water-rescue',
          badge: '💧 RIVER, WATER & RESCUE ADVENTURES',
          title: 'BAWAL JUNIOR, Water Puzzles & Rescue Logic',
          description:
            'Led by BAWAL JUNIOR (The Magical River Adventure across 8 early-learning worlds with SOLO/DUEL/TRIO/SQUAD modes and 15 in-game languages) alongside Water Hero Junior, Damkar, Ambulans, and Color Link Junior for early literacy, counting, spatial reasoning, and color logic.',
          pillars: ['Early Literacy', 'Numeracy', 'Spatial Logic', '15 In-Game Languages'],
          containerClass: 'border-sky-200 bg-sky-50/85 text-sky-950',
          pillClass: 'bg-white/90 text-sky-900 border-sky-200',
          games: waterRescueGames,
        },
        {
          id: 'chicken-racing',
          badge: '🐔 RACE & EARLY LITERACY ADVENTURES',
          title: 'Letters, Counting & Early Maths Racing Games',
          description:
            'Two distinct racing games—Chicken Race Junior (letters, numbers, and fruit vocabulary in a 180-second festival with SOLO–SQUAD modes) and Junior Race Academy (DUEL and SQUAD counting, math, and picture-word sprints)—built for preschool, kindergarten, and lower primary touchscreens.',
          pillars: ['Letters & Words', 'Early Maths', 'Vocabulary', 'Local Multiplayer'],
          containerClass: 'border-amber-200 bg-amber-50/85 text-amber-950',
          pillClass: 'bg-white/90 text-amber-900 border-amber-200',
          games: chickenRacingGames,
        },
        {
          id: 'other-junior',
          badge: '🎈 MORE EARLY YEARS EXPLORATION',
          title: 'More Preschool, Kindergarten & Early Years Games',
          description: `${otherJuniorGames.length} additional MANDAI Junior activities supporting pre-writing letter tracing, basic numbers, color mixing, shapes, visual focus, and creative play on interactive displays, tablets, and laptops.`,
          pillars: ['Pre-Writing', 'Colors & Shapes', 'Visual Focus', 'Creativity'],
          containerClass: 'border-white bg-white/80 text-[#0C1A69]',
          pillClass: 'bg-blue-50 text-[#0C1A69] border-blue-200',
          games: otherJuniorGames,
        },
      ]
    : [
        {
          id: 'water-rescue',
          badge: '💧 PETUALANGAN SUNGAI, AIR & PENYELAMATAN',
          title: 'BAWAL JUNIOR, Petualangan Air & Logika Penyelamatan',
          description:
            'Diawali oleh BAWAL JUNIOR (petualangan sungai 8 dunia belajar huruf, suku kata, angka, warna, bentuk & Bahasa Inggris dengan mode SOLO–SQUAD dan 15 bahasa aplikasi) bersama Water Hero Junior, Damkar, Ambulans, dan Color Link Junior.',
          pillars: ['Literasi Awal', 'Numerasi', 'Spasial & Logika', 'Warna & Bentuk'],
          containerClass: 'border-sky-200 bg-sky-50/85 text-sky-950',
          pillClass: 'bg-white/90 text-sky-900 border-sky-200',
          games: waterRescueGames,
        },
        {
          id: 'chicken-racing',
          badge: '🐔 CHICKEN RACING ADVENTURES',
          title: 'Petualangan Balap Huruf, Angka & Berhitung',
          description:
            'Dua aplikasi balap edukatif yang berbeda—Chicken Race Junior (huruf, angka, dan buah dalam festival 180 detik) dan Junior Race Academy (matematika, hitung gambar, dan gambar & kata)—untuk PAUD, TK, dan SD kelas rendah.',
          pillars: ['Literasi', 'Numerasi', 'Kosakata', 'Visual'],
          containerClass: 'border-amber-200 bg-amber-50/85 text-amber-950',
          pillClass: 'bg-white/90 text-amber-900 border-amber-200',
          games: chickenRacingGames,
        },
        {
          id: 'other-junior',
          badge: '🎈 EKSPLORASI JUNIOR LAINNYA',
          title: 'Koleksi Game Edukasi Anak Lainnya',
          description: `${otherJuniorGames.length} permainan edukasi Junior lainnya untuk memperkuat pra-menulis, bilangan dasar, warna, bentuk, observasi visual, dan eksperimen sederhana anak.`,
          pillars: ['Literasi Awal', 'Numerasi Awal', 'Logika', 'Kreativitas'],
          containerClass: 'border-white bg-white/80 text-[#0C1A69]',
          pillClass: 'bg-blue-50 text-[#0C1A69] border-blue-200',
          games: otherJuniorGames,
        },
      ];

  const gameHref = (id: string) => getProductNavigationPath(id, activeLocale);

  return (
    <div className="min-h-[100dvh] bg-[#DDEBF8] p-4 md:p-8 font-sans">
      <div className="max-w-7xl mx-auto flex flex-col gap-8">
        <header className="bg-white/80 backdrop-blur-md rounded-3xl p-6 md:p-10 shadow-xl border-4 border-white relative overflow-hidden flex flex-col gap-6 text-center animate-fadeIn">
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
              currentPath={isEn ? '/en/educational-games-for-kids' : '/game-edukasi-anak'}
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
            <div className="inline-block bg-[#FFEBEE] text-[#B71C1C] px-4 py-1.5 rounded-full font-black text-xs md:text-sm uppercase tracking-widest mb-4 shadow-sm">
              {isEn ? 'Preschool, Kindergarten & Early Primary (Ages 3–8)' : 'Untuk PAUD, TK & SD Kelas 1–3'}
            </div>
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-black text-[#0C1A69] tracking-tight leading-[1.1] drop-shadow-sm mb-4">
              {isEn ? 'Educational Games for Kids' : 'Game Edukasi Anak'}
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
                  {isEn ? 'Educational Games for Kids' : 'Game Edukasi Anak'}
                </li>
              </ol>
            </nav>
            <p className="text-sm md:text-lg text-gray-700 font-bold max-w-3xl mx-auto leading-relaxed">
              {isEn
                ? `A curated collection of ${totalCount} free MANDAI Junior educational games for preschool, kindergarten, early years, and lower elementary classrooms—designed for direct touch play on interactive whiteboards, Interactive Flat Panels (IFPs), tablets, and laptops without logins or app downloads.`
                : `Koleksi ${totalCount} game edukasi anak MANDAI Junior untuk PAUD, TK, dan SD kelas 1–3 yang dirancang untuk mengasah literasi awal, numerasi, berpikir logis, pengenalan visual, dan pemecahan masalah dasar dalam lingkungan bermain yang aman, ramah layar sentuh, dan interaktif.`}
            </p>
            <div className="flex flex-wrap justify-center gap-3 mt-5">
              <a
                href={isEn ? '/en/guides/choosing-educational-games-for-kids' : '/panduan/memilih-game-edukasi-anak'}
                onClick={(e) =>
                  handleSpaLink(
                    e,
                    'guideKids',
                    isEn ? '/en/guides/choosing-educational-games-for-kids' : '/panduan/memilih-game-edukasi-anak'
                  )
                }
                className="inline-flex items-center min-h-[44px] bg-white text-[#0C1A69] px-5 py-2 rounded-full font-black text-xs md:text-sm shadow-sm border-2 border-[#0C1A69]/10 hover:scale-105 transition-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0C1A69]"
              >
                {isEn
                  ? '📖 Guide: Choosing Educational Games for Kids'
                  : '📖 Baca: Panduan Memilih Game Anak PAUD/TK'}
              </a>
              <a
                href={gameHref('bawal-junior')}
                onClick={(e) => handleSpaLink(e, 'gameDetail', gameHref('bawal-junior'))}
                className="inline-flex items-center min-h-[44px] bg-[#0C1A69] text-white px-5 py-2 rounded-full font-black text-xs md:text-sm shadow-sm hover:bg-blue-900 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0C1A69]"
              >
                {isEn ? '🐟 Featured: BAWAL JUNIOR (8 Worlds · 15 Languages)' : '🐟 Unggulan: BAWAL JUNIOR (8 Dunia · 15 Bahasa)'}
              </a>
            </div>
          </div>
        </header>

        <main className="flex flex-col gap-10">
          <h2 className="sr-only">
            {isEn ? `List of ${totalCount} Educational Games for Kids by Theme` : `Daftar ${totalCount} Game Edukasi Anak Berdasarkan Tema`}
          </h2>
          {thematicShelves.map((shelf) => (
            <section key={shelf.id} aria-labelledby={`hub-shelf-${shelf.id}`} className="flex flex-col gap-5">
              <div className={`rounded-3xl border-2 p-5 md:p-6 shadow-sm ${shelf.containerClass}`}>
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
                  <div>
                    <span className="inline-block text-xs font-black uppercase tracking-widest opacity-80">
                      {shelf.badge}
                    </span>
                    <h2 id={`hub-shelf-${shelf.id}`} className="text-xl md:text-2xl font-black mt-1">
                      {shelf.title}
                    </h2>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {shelf.pillars.map((pillar) => (
                      <span
                        key={pillar}
                        className={`inline-flex items-center rounded-full border px-3 py-1 text-[11px] font-black uppercase tracking-wider ${shelf.pillClass}`}
                      >
                        {pillar}
                      </span>
                    ))}
                  </div>
                </div>
                <p className="text-sm font-semibold opacity-85 mt-2 leading-relaxed max-w-4xl">
                  {shelf.description}
                </p>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
                {shelf.games.map((game) => (
                  <article key={game.id} className="w-full aspect-[4/4.5]">
                    <MenuCard config={game} onClick={() => handleCardClick(game.id)} locale={locale} />
                  </article>
                ))}
              </div>
            </section>
          ))}
        </main>

        <section
          aria-label={isEn ? `Thematic Map of ${totalCount} Early Years Games` : `Peta Tematik ${totalCount} Game Junior PAUD, TK dan SD Awal`}
          className="bg-white/85 rounded-3xl p-6 md:p-8 text-[#0C1A69] shadow-sm border-2 border-white mt-4"
        >
          <h2 className="text-xl md:text-2xl font-black mb-2 text-center">
            {isEn
              ? `Thematic Learning Map: ${totalCount} Early Childhood & Kindergarten Games`
              : `Peta Tematik ${totalCount} Game Junior untuk PAUD, TK & SD Kelas 1–3`}
          </h2>
          <p className="text-sm text-gray-700 font-medium max-w-3xl mx-auto text-center mb-6 leading-relaxed">
            {isEn
              ? 'All MANDAI Junior games use large, child-friendly touch controls suitable for classroom interactive whiteboards, smartboards, IFPs, and tablets. Teachers and parents can match games to early learning goals:'
              : `Seluruh koleksi ${totalCount} game Junior dirancang dengan kontrol sentuh ramah anak untuk layar IFP kelas maupun tablet. Guru dan orang tua dapat memilih permainan sesuai fokus perkembangan berikut:`}
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-700">
            <div className="bg-blue-50/70 rounded-2xl p-4 border border-blue-100 space-y-2">
              <h3 className="font-black text-[#0C1A69]">
                {isEn ? '1. Early Literacy, Phonics, Vocabulary & Pre-Writing' : '1. Literasi Awal, Kosakata & Pra-Menulis'}
              </h3>
              <p className="leading-relaxed">
                {isEn ? (
                  <>
                    Build alphabet recognition, syllable blending, everyday vocabulary, and letter-tracing motor control with{' '}
                    <a href={gameHref('bawal-junior')} onClick={(e) => handleSpaLink(e, 'gameDetail', gameHref('bawal-junior'))} className="text-blue-700 font-bold hover:underline">BAWAL JUNIOR</a> (letters, syllables, early words &amp; starter English across 15 in-game languages),{' '}
                    <a href={gameHref('chicken-race-junior')} onClick={(e) => handleSpaLink(e, 'gameDetail', gameHref('chicken-race-junior'))} className="text-blue-700 font-bold hover:underline">Chicken Race Junior</a>,{' '}
                    <a href={gameHref('Jalur Huruf')} onClick={(e) => handleSpaLink(e, 'gameDetail', gameHref('Jalur Huruf'))} className="text-blue-700 font-bold hover:underline">Jalur Huruf</a>,{' '}
                    <a href={gameHref('pendekar-balon')} onClick={(e) => handleSpaLink(e, 'gameDetail', gameHref('pendekar-balon'))} className="text-blue-700 font-bold hover:underline">Pendekar Balon</a>, and{' '}
                    <a href={gameHref('detektif-cilik')} onClick={(e) => handleSpaLink(e, 'gameDetail', gameHref('detektif-cilik'))} className="text-blue-700 font-bold hover:underline">Detektif</a>.
                  </>
                ) : (
                  <>
                    Latih pengenalan huruf, suku kata, kosakata buah dan benda, serta motorik halus menulis lewat{' '}
                    <a href={gameHref('bawal-junior')} onClick={(e) => handleSpaLink(e, 'gameDetail', gameHref('bawal-junior'))} className="text-blue-700 font-bold hover:underline">BAWAL JUNIOR</a> (huruf, suku kata, kata awal &amp; Bahasa Inggris pemula),{' '}
                    <a href={gameHref('chicken-race-junior')} onClick={(e) => handleSpaLink(e, 'gameDetail', gameHref('chicken-race-junior'))} className="text-blue-700 font-bold hover:underline">Chicken Race Junior</a>,{' '}
                    <a href={gameHref('Jalur Huruf')} onClick={(e) => handleSpaLink(e, 'gameDetail', gameHref('Jalur Huruf'))} className="text-blue-700 font-bold hover:underline">Jalur Huruf</a>,{' '}
                    <a href={gameHref('pendekar-balon')} onClick={(e) => handleSpaLink(e, 'gameDetail', gameHref('pendekar-balon'))} className="text-blue-700 font-bold hover:underline">Pendekar Balon</a>, dan{' '}
                    <a href={gameHref('detektif-cilik')} onClick={(e) => handleSpaLink(e, 'gameDetail', gameHref('detektif-cilik'))} className="text-blue-700 font-bold hover:underline">Detektif</a>.
                  </>
                )}
              </p>
            </div>
            <div className="bg-amber-50/70 rounded-2xl p-4 border border-amber-100 space-y-2">
              <h3 className="font-black text-[#0C1A69]">
                {isEn ? '2. Early Numeracy, Counting & Basic Math / Maths' : '2. Numerasi Awal, Balap Berhitung & Perbandingan'}
              </h3>
              <p className="leading-relaxed">
                {isEn ? (
                  <>
                    Practice number recognition (1–20), counting, simple addition and subtraction, and size comparison via{' '}
                    <a href={gameHref('bawal-junior')} onClick={(e) => handleSpaLink(e, 'gameDetail', gameHref('bawal-junior'))} className="text-blue-700 font-bold hover:underline">BAWAL JUNIOR</a> (SOLO/DUEL/TRIO/SQUAD),{' '}
                    <a href={gameHref('chicken-race-junior')} onClick={(e) => handleSpaLink(e, 'gameDetail', gameHref('chicken-race-junior'))} className="text-blue-700 font-bold hover:underline">Chicken Race Junior</a>,{' '}
                    <a href={gameHref('junior-race-academy')} onClick={(e) => handleSpaLink(e, 'gameDetail', gameHref('junior-race-academy'))} className="text-blue-700 font-bold hover:underline">JUNIOR RACE ACADEMY</a> (DUEL/SQUAD),{' '}
                    <a href={gameHref('basket-angka-junior')} onClick={(e) => handleSpaLink(e, 'gameDetail', gameHref('basket-angka-junior'))} className="text-blue-700 font-bold hover:underline">Basket Angka Junior</a>, and{' '}
                    <a href={gameHref('adu-tarik-dino')} onClick={(e) => handleSpaLink(e, 'gameDetail', gameHref('adu-tarik-dino'))} className="text-blue-700 font-bold hover:underline">Dino Tug-of-War</a>.
                  </>
                ) : (
                  <>
                    Kenalkan urutan bilangan, penjumlahan dasar, dan perbandingan melalui{' '}
                    <a href={gameHref('bawal-junior')} onClick={(e) => handleSpaLink(e, 'gameDetail', gameHref('bawal-junior'))} className="text-blue-700 font-bold hover:underline">BAWAL JUNIOR</a> (SOLO–SQUAD),{' '}
                    <a href={gameHref('chicken-race-junior')} onClick={(e) => handleSpaLink(e, 'gameDetail', gameHref('chicken-race-junior'))} className="text-blue-700 font-bold hover:underline">Chicken Race Junior</a>,{' '}
                    <a href={gameHref('junior-race-academy')} onClick={(e) => handleSpaLink(e, 'gameDetail', gameHref('junior-race-academy'))} className="text-blue-700 font-bold hover:underline">JUNIOR RACE ACADEMY</a> (Duel/Squad),{' '}
                    <a href={gameHref('basket-angka-junior')} onClick={(e) => handleSpaLink(e, 'gameDetail', gameHref('basket-angka-junior'))} className="text-blue-700 font-bold hover:underline">Basket Angka Junior</a>, dan{' '}
                    <a href={gameHref('adu-tarik-dino')} onClick={(e) => handleSpaLink(e, 'gameDetail', gameHref('adu-tarik-dino'))} className="text-blue-700 font-bold hover:underline">Tarik Dino</a>.
                  </>
                )}
              </p>
            </div>
            <div className="bg-emerald-50/70 rounded-2xl p-4 border border-emerald-100 space-y-2">
              <h3 className="font-black text-[#0C1A69]">
                {isEn ? '3. Water Puzzles, Logic, Patterns & Spatial Thinking' : '3. Petualangan Air, Logika, Pola & Spasial'}
              </h3>
              <p className="leading-relaxed">
                {isEn ? (
                  <>
                    Develop early logical reasoning, spatial paths, water awareness, and visual attention with{' '}
                    <a href={gameHref('water-hero-junior')} onClick={(e) => handleSpaLink(e, 'gameDetail', gameHref('water-hero-junior'))} className="text-blue-700 font-bold hover:underline">Water Hero Junior</a>,{' '}
                    <a href={gameHref('color-link-junior')} onClick={(e) => handleSpaLink(e, 'gameDetail', gameHref('color-link-junior'))} className="text-blue-700 font-bold hover:underline">Color Link Junior</a>,{' '}
                    <a href={gameHref('cocok-logi')} onClick={(e) => handleSpaLink(e, 'gameDetail', gameHref('cocok-logi'))} className="text-blue-700 font-bold hover:underline">Cocok Logi</a>,{' '}
                    <a href={gameHref('Aksi Ambulans')} onClick={(e) => handleSpaLink(e, 'gameDetail', gameHref('Aksi Ambulans'))} className="text-blue-700 font-bold hover:underline">Ambulans</a>,{' '}
                    <a href={gameHref('Petualangan Satu Garis')} onClick={(e) => handleSpaLink(e, 'gameDetail', gameHref('Petualangan Satu Garis'))} className="text-blue-700 font-bold hover:underline">Satu Garis</a>,{' '}
                    <a href={gameHref('gabung-ceria')} onClick={(e) => handleSpaLink(e, 'gameDetail', gameHref('gabung-ceria'))} className="text-blue-700 font-bold hover:underline">Gabung Ceria</a>, and{' '}
                    <a href={gameHref('tatap-hap')} onClick={(e) => handleSpaLink(e, 'gameDetail', gameHref('tatap-hap'))} className="text-blue-700 font-bold hover:underline">Tatap Hap</a>.
                  </>
                ) : (
                  <>
                    Bangun dasar berpikir logis, penalaran spasial, kesadaran air, dan ketelitian visual dengan{' '}
                    <a href={gameHref('water-hero-junior')} onClick={(e) => handleSpaLink(e, 'gameDetail', gameHref('water-hero-junior'))} className="text-blue-700 font-bold hover:underline">Water Hero Junior</a>,{' '}
                    <a href={gameHref('color-link-junior')} onClick={(e) => handleSpaLink(e, 'gameDetail', gameHref('color-link-junior'))} className="text-blue-700 font-bold hover:underline">Color Link Junior</a>,{' '}
                    <a href={gameHref('cocok-logi')} onClick={(e) => handleSpaLink(e, 'gameDetail', gameHref('cocok-logi'))} className="text-blue-700 font-bold hover:underline">Cocok Logi</a>,{' '}
                    <a href={gameHref('Aksi Ambulans')} onClick={(e) => handleSpaLink(e, 'gameDetail', gameHref('Aksi Ambulans'))} className="text-blue-700 font-bold hover:underline">Ambulans</a>,{' '}
                    <a href={gameHref('Petualangan Satu Garis')} onClick={(e) => handleSpaLink(e, 'gameDetail', gameHref('Petualangan Satu Garis'))} className="text-blue-700 font-bold hover:underline">Satu Garis</a>,{' '}
                    <a href={gameHref('gabung-ceria')} onClick={(e) => handleSpaLink(e, 'gameDetail', gameHref('gabung-ceria'))} className="text-blue-700 font-bold hover:underline">Gabung Ceria</a>, dan{' '}
                    <a href={gameHref('tatap-hap')} onClick={(e) => handleSpaLink(e, 'gameDetail', gameHref('tatap-hap'))} className="text-blue-700 font-bold hover:underline">Tatap Hap</a>.
                  </>
                )}
              </p>
            </div>
            <div className="bg-rose-50/70 rounded-2xl p-4 border border-rose-100 space-y-2">
              <h3 className="font-black text-[#0C1A69]">
                {isEn ? '4. Art, Colors, Early Science & Safety Awareness' : '4. Seni, Warna, Sains Awal & Keselamatan'}
              </h3>
              <p className="leading-relaxed">
                {isEn ? (
                  <>
                    Explore colors, shapes, animals, safety awareness, and hand-eye coordination with{' '}
                    <a href={gameHref('mewarnai')} onClick={(e) => handleSpaLink(e, 'gameDetail', gameHref('mewarnai'))} className="text-blue-700 font-bold hover:underline">Sayuran</a> (digital coloring),{' '}
                    <a href={gameHref('belajar-angka')} onClick={(e) => handleSpaLink(e, 'gameDetail', gameHref('belajar-angka'))} className="text-blue-700 font-bold hover:underline">Color Lab</a> (primary color mixing),{' '}
                    <a href={gameHref('dunia-hewan')} onClick={(e) => handleSpaLink(e, 'gameDetail', gameHref('dunia-hewan'))} className="text-blue-700 font-bold hover:underline">Dunia Hewan</a> (animal habitats &amp; food),{' '}
                    <a href={gameHref('Gass Damkar')} onClick={(e) => handleSpaLink(e, 'gameDetail', gameHref('Gass Damkar'))} className="text-blue-700 font-bold hover:underline">Damkar</a>, and{' '}
                    <a href={gameHref('mesin-koleksi')} onClick={(e) => handleSpaLink(e, 'gameDetail', gameHref('mesin-koleksi'))} className="text-blue-700 font-bold hover:underline">Mesin Gacha</a>.
                  </>
                ) : (
                  <>
                    Eksplorasi warna, alam, keselamatan, dan koordinasi visual lewat{' '}
                    <a href={gameHref('mewarnai')} onClick={(e) => handleSpaLink(e, 'gameDetail', gameHref('mewarnai'))} className="text-blue-700 font-bold hover:underline">Sayuran</a> (mewarnai digital),{' '}
                    <a href={gameHref('belajar-angka')} onClick={(e) => handleSpaLink(e, 'gameDetail', gameHref('belajar-angka'))} className="text-blue-700 font-bold hover:underline">Lab Warna</a> (campur warna dasar),{' '}
                    <a href={gameHref('dunia-hewan')} onClick={(e) => handleSpaLink(e, 'gameDetail', gameHref('dunia-hewan'))} className="text-blue-700 font-bold hover:underline">Dunia Hewan</a> (makanan satwa),{' '}
                    <a href={gameHref('Gass Damkar')} onClick={(e) => handleSpaLink(e, 'gameDetail', gameHref('Gass Damkar'))} className="text-blue-700 font-bold hover:underline">Damkar</a> (koordinasi gerak), dan{' '}
                    <a href={gameHref('mesin-koleksi')} onClick={(e) => handleSpaLink(e, 'gameDetail', gameHref('mesin-koleksi'))} className="text-blue-700 font-bold hover:underline">Mesin Gacha</a> (sebab-akibat sederhana).
                  </>
                )}
              </p>
            </div>
          </div>
          <p className="text-xs md:text-sm text-gray-600 font-medium text-center mt-5">
            {isEn ? (
              <>
                For preschool, kindergarten, and early years sessions on an interactive whiteboard or IFP, keep screen rotations to 5–10 minutes and pair them with hands-on activities. Read practical tips in our{' '}
                <a
                  href="/en/guides/choosing-educational-games-for-kids"
                  onClick={(e) => handleSpaLink(e, 'guideKids', '/en/guides/choosing-educational-games-for-kids')}
                  className="text-blue-700 font-bold hover:underline"
                >
                  Guide to Choosing Educational Games for Kids
                </a>
                .
              </>
            ) : (
              <>
                Untuk kelas PAUD/TK dan SD kelas rendah di depan papan interaktif (IFP), batasi sesi layar 5–10 menit secara bergiliran dan padukan dengan aktivitas fisik atau lembar mewarnai nyata. Pelajari tips pendampingan di{' '}
                <a
                  href="/panduan/memilih-game-edukasi-anak"
                  onClick={(e) => handleSpaLink(e, 'guideKids', '/panduan/memilih-game-edukasi-anak')}
                  className="text-blue-700 font-bold hover:underline"
                >
                  Panduan Memilih Game Anak PAUD/TK
                </a>
                .
              </>
            )}
          </p>
        </section>

        <footer className="bg-white/80 rounded-3xl p-8 text-center text-[#0C1A69] shadow-sm border-2 border-white mt-8">
          <h2 className="text-xl font-black mb-4">
            {isEn ? 'Why Teachers and Parents Choose MANDAI Junior' : 'Mengapa Memilih Game Edukasi Ini?'}
          </h2>
          <p className="text-sm font-bold text-gray-600 max-w-3xl mx-auto">
            {isEn
              ? 'Every game in this collection is created by an educator for real classroom and family use—free to play directly in modern web browsers with no login walls, supporting guided solo play and local classroom rotations.'
              : 'Setiap permainan di sini telah dievaluasi untuk memastikan kesesuaian usia. Tanpa perlu login dan mudah dijalankan di browser, aplikasi ini aman digunakan sebagai media pendamping belajar di rumah maupun aktivitas kelas di sekolah.'}
          </p>
          <nav
            aria-label={isEn ? 'Explore Related Collections and Teacher Guides' : 'Eksplorasi Koleksi dan Jurnal Guru'}
            className="mt-6 pt-6 border-t border-blue-100 flex flex-wrap justify-center gap-3"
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
              className="inline-flex items-center min-h-[44px] rounded-xl bg-blue-50 px-4 py-2 text-xs md:text-sm font-bold text-[#0C1A69] border border-blue-200 hover:bg-blue-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0C1A69]"
            >
              {isEn ? 'Interactive Whiteboard & IFP Games' : 'Koleksi Game Edukasi IFP'}
            </a>
            <a
              href={isEn ? '/en/logic-educational-games' : '/game-logika'}
              onClick={(e) =>
                handleSpaLink(e, 'hubLogic', isEn ? '/en/logic-educational-games' : '/game-logika')
              }
              className="inline-flex items-center min-h-[44px] rounded-xl bg-blue-50 px-4 py-2 text-xs md:text-sm font-bold text-[#0C1A69] border border-blue-200 hover:bg-blue-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0C1A69]"
            >
              {isEn ? 'Logic & Problem-Solving Games' : 'Koleksi Game Logika & Asah Otak'}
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
              className="inline-flex items-center min-h-[44px] rounded-xl bg-blue-50 px-4 py-2 text-xs md:text-sm font-bold text-[#0C1A69] border border-blue-200 hover:bg-blue-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0C1A69]"
            >
              {isEn ? 'Teacher Guide: Interactive Whiteboard Games' : 'Panduan Lengkap Game Edukasi IFP'}
            </a>
            <a
              href={isEn ? '/en/journal' : '/jurnal-guru'}
              onClick={(e) => handleSpaLink(e, isEn ? 'blogEn' : 'blog', isEn ? '/en/journal' : '/jurnal-guru')}
              className="inline-flex items-center min-h-[44px] rounded-xl bg-blue-50 px-4 py-2 text-xs md:text-sm font-bold text-[#0C1A69] border border-blue-200 hover:bg-blue-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0C1A69]"
            >
              {isEn ? 'Teacher Journal (EN)' : 'Jurnal Guru & Strategi Pembelajaran IFP'}
            </a>
          </nav>
        </footer>
      </div>
    </div>
  );
};
