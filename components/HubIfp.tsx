import React, { useEffect } from 'react';
import { GameConfigWithTags } from '../types';
import MenuCard from './MenuCard';
import { applySEOMetadata } from '../seo';
import { AlternateRouteResolution, getProductNavigationPath } from '../localeEngine';
import { getTranslations } from '../i18n';
import LanguageSwitcher from './LanguageSwitcher';

interface HubIfpProps {
  locale?: "id" | "en";
  games: GameConfigWithTags[];
  onBack: () => void;
  navigateTo: (view: any, path: string) => void;
  onSwitchLocale?: (resolution: AlternateRouteResolution) => void;
}

export const HubIfp: React.FC<HubIfpProps> = ({ games, onBack, navigateTo, locale = "id", onSwitchLocale }) => {
  const tr = getTranslations(locale).hubIfp;
  useEffect(() => {
    const isEn = locale === 'en';
    const ORIGIN = 'https://papaninteraktif.com';
    const idPath = '/game-edukasi-ifp';
    const enPath = '/en/educational-games-for-interactive-flat-panels';
    const currentUrl = ORIGIN + (isEn ? enPath : idPath);

    const title = isEn
      ? 'Interactive Whiteboard, Smartboard & IFP Educational Games | Papan Interaktif'
      : 'Game Edukasi IFP & Smartboard Kelas | Papan Interaktif';
    const desc = isEn
      ? 'Free browser-based educational games designed for classroom Interactive Flat Panels (IFP), interactive whiteboards (IWB), smartboards, and large touchscreens.'
      : 'Koleksi game edukasi interaktif berbasis browser untuk layar sentuh Interactive Flat Panel (IFP), papan tulis interaktif, dan smartboard di kelas.';

    const visibleItems: Array<{ id: string; name: string }> = (() => {
      const seen = new Set<string>();
      const combined: Array<{ id: string; name: string }> = [];
      for (const g of games) {
        if (!seen.has(g.id)) {
          seen.add(g.id);
          combined.push({ id: g.id, name: isEn ? (g.en?.title || g.title) : g.title });
        }
      }
      for (const extra of [
        { id: 'bawal-junior', idTitle: 'BAWAL JUNIOR', enTitle: 'BAWAL JUNIOR' },
        { id: 'tarik-tambang', idTitle: 'TARIK TAMBANG', enTitle: 'TARIK TAMBANG' },
        { id: 'gebuk-guling-matematika', idTitle: 'GEBUK GULING MATEMATIKA', enTitle: 'GEBUK GULING MATEMATIKA' },
        { id: 'kata-gol', idTitle: 'KATA GOL!', enTitle: 'KATA GOL!' },
        { id: 'wonder-math-arena', idTitle: 'Wonder Math Arena', enTitle: 'Wonder Math Arena' },
        { id: 'numeriq-math', idTitle: 'NUMERIQ Math', enTitle: 'NUMERIQ Math' },
        { id: 'junior-race-academy', idTitle: 'JUNIOR RACE ACADEMY', enTitle: 'JUNIOR RACE ACADEMY' },
        { id: 'color-link-junior', idTitle: 'Color Link Junior', enTitle: 'Color Link Junior' },
        { id: 'basket-angka-junior', idTitle: 'Basket Angka Junior', enTitle: 'Basket Angka Junior' },
        { id: 'banua-fruit-blast', idTitle: 'Banua Fruit Blast', enTitle: 'Banua Fruit Blast' },
        { id: 'si-pemanah', idTitle: 'Si Pemanah', enTitle: 'Si Pemanah' },
        { id: 'space-war', idTitle: 'Perang Antariksa', enTitle: 'Perang Antariksa' },
        { id: 'water-hero-junior', idTitle: 'WATER HERO JUNIOR', enTitle: 'WATER HERO JUNIOR' },
        { id: 'chicken-race-junior', idTitle: 'CHICKEN RACE JUNIOR', enTitle: 'CHICKEN RACE JUNIOR' },
      ]) {
        if (!seen.has(extra.id)) {
          seen.add(extra.id);
          combined.push({ id: extra.id, name: isEn ? extra.enTitle : extra.idTitle });
        }
      }
      return combined;
    })();

    const gameList = visibleItems.map((item, idx) => ({
      "@type": "ListItem",
      "position": idx + 1,
      "name": item.name,
      "url": `${ORIGIN}${isEn ? '/en/game/' : '/game/'}${encodeURIComponent(item.id)}`
    }));

    const collectionId = `${currentUrl}#collection`;
    const itemListId = `${currentUrl}#itemlist`;
    const breadcrumbId = `${currentUrl}#breadcrumb`;
    const faqId = `${currentUrl}#faq`;

    applySEOMetadata({
      lang: locale,
      title,
      description: desc,
      canonical: currentUrl,
      hreflangs: [
        { lang: 'id', href: ORIGIN + idPath },
        { lang: 'en', href: ORIGIN + enPath },
        { lang: 'x-default', href: ORIGIN + idPath }
      ],
      openGraph: {
        title,
        description: desc,
        type: 'website',
        url: currentUrl,
        locale: isEn ? 'en_US' : 'id_ID',
        siteName: 'Papan Interaktif'
      },
      twitter: {
        card: 'summary_large_image',
        title,
        description: desc
      },
      jsonLd: {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "CollectionPage",
            "@id": collectionId,
            "name": isEn ? "Interactive Flat Panel (IFP) & Interactive Whiteboard Educational Games" : "Kumpulan Game Edukasi IFP (Interactive Flat Panel)",
            "description": desc,
            "url": currentUrl,
            "inLanguage": isEn ? "en" : "id",
            "isPartOf": { "@id": `${ORIGIN}/#website` },
            "publisher": { "@id": `${ORIGIN}/#organization` },
            "breadcrumb": { "@id": breadcrumbId },
            "mainEntity": { "@id": itemListId }
          },
          {
            "@type": "ItemList",
            "@id": itemListId,
            "name": isEn ? "IFP & Interactive Whiteboard Educational Games List" : "Daftar Game Edukasi IFP",
            "numberOfItems": gameList.length,
            "itemListElement": gameList
          },
          {
            "@type": "BreadcrumbList",
            "@id": breadcrumbId,
            "itemListElement": [
              {
                "@type": "ListItem",
                "position": 1,
                "name": isEn ? "Home" : "Beranda",
                "item": ORIGIN + (isEn ? '/en/' : '/')
              },
              {
                "@type": "ListItem",
                "position": 2,
                "name": isEn ? "IFP Educational Games" : "Game Edukasi IFP",
                "item": currentUrl
              }
            ]
          },
          {
            "@type": "FAQPage",
            "@id": faqId,
            "inLanguage": isEn ? "en" : "id",
            "isPartOf": { "@id": `${ORIGIN}/#website` },
            "mainEntity": [
              {
                "@type": "Question",
                "name": isEn ? "What is an IFP or interactive whiteboard educational game?" : "Apa itu game edukasi IFP?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": isEn
                    ? "An IFP or interactive whiteboard (IWB) educational game is a classroom learning activity built for large touch displays, interactive flat panels, and smartboards. Depending on each title's verified modes, students can play in turns, teams, or simultaneous local same-screen sessions."
                    : "Game edukasi IFP adalah aktivitas pembelajaran yang dirancang untuk dimainkan pada Interactive Flat Panel, papan tulis interaktif, atau smartboard di kelas. Bergantung pada mode masing-masing game, siswa dapat bermain bergiliran, berkelompok, atau multi-pemain lokal di satu layar."
                }
              },
              {
                "@type": "Question",
                "name": isEn ? "Can these games run on different classroom smartboards and displays?" : "Apakah game ini bisa dimainkan di berbagai smartboard dan layar kelas?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": isEn
                    ? "These web-based games are designed for modern web browsers on Interactive Flat Panels (IFP/IFPD), interactive whiteboards, smartboards, laptops, and tablets. Actual display layout and multi-touch responsiveness depend on each device's browser engine and hardware touch support."
                    : "Game berbasis web ini dirancang untuk browser web modern pada Interactive Flat Panel (IFP), papan tulis interaktif, smartboard, laptop, maupun tablet. Tampilan dan dukungan multi-sentuh tetap bergantung pada spesifikasi browser dan perangkat masing-masing sekolah."
                }
              },
              {
                "@type": "Question",
                "name": isEn ? "Are these educational games free for teachers?" : "Apakah game IFP ini gratis untuk guru?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": isEn
                    ? "Yes. All classroom touchscreen games on Papan Interaktif can be accessed free in the browser without requiring paid subscriptions or mandatory logins."
                    : "Ya. Seluruh game edukasi layar sentuh di Papan Interaktif dapat diakses gratis melalui browser tanpa biaya langganan maupun login wajib."
                }
              }
            ]
          }
        ]
      }
    });
  }, [games, locale]);

  const handleCardClick = (id: string) => {
    try {
      const audio = new Audio('https://actions.google.com/sounds/v1/water/water_splash.ogg');
      audio.volume = 0.5;
      audio.play().catch(() => {});
    } catch(e) {}
    navigateTo('gameDetail', getProductNavigationPath(id, locale === 'en' ? 'en' : 'id'));
  };

  const handleSpaLink = (e: React.MouseEvent<HTMLAnchorElement>, view: string, path: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    navigateTo(view, path);
  };

  const verifiedAdditionalIfpGames = [
    {
      id: 'bawal-junior',
      titleId: 'BAWAL JUNIOR',
      titleEn: 'BAWAL JUNIOR',
      metaId: 'PAUD & TK (Usia 3–7) · 8 Dunia, 15 Bahasa Dalam Game, SOLO/DUEL/TRIO/SQUAD',
      metaEn: 'Early Years & Kindergarten (Ages 3–7) · 8 Worlds, 15 In-Game Languages, SOLO/DUEL/TRIO/SQUAD',
    },
    {
      id: 'tarik-tambang',
      titleId: 'TARIK TAMBANG',
      titleEn: 'TARIK TAMBANG',
      metaId: 'Multimapel SD–SMP · Adu Kekuatan. Adu Kecerdasan.',
      metaEn: 'Multi-Subject Elementary & Middle · Tug-of-War Quiz (SOLO/DUEL/SQUAD)',
    },
    {
      id: 'gebuk-guling-matematika',
      titleId: 'GEBUK GULING MATEMATIKA',
      titleEn: 'GEBUK GULING MATEMATIKA',
      metaId: 'Matematika · Adu Cepat Berhitung di Atas Bambu',
      metaEn: 'Elementary Math · 2-Player Local Arithmetic Duel',
    },
    {
      id: 'kata-gol',
      titleId: 'KATA GOL!',
      titleEn: 'KATA GOL!',
      metaId: 'Bahasa Indonesia · Susun Kalimat, Cetak Gol',
      metaEn: 'Indonesian Literacy · Sentence-Building Soccer Challenge',
    },
    {
      id: 'wonder-math-arena',
      titleId: 'Wonder Math Arena',
      titleEn: 'Wonder Math Arena',
      metaId: 'Matematika · Petualangan Numerasi & Wisata Nusantara',
      metaEn: 'Elementary Maths · Numeracy Adventure & Archipelago Theme',
    },
    {
      id: 'numeriq-math',
      titleId: 'NUMERIQ Math',
      titleEn: 'NUMERIQ Math',
      metaId: 'Matematika · Matriks & Tantangan Numerasi',
      metaEn: 'Math & Logic · Number Matrix & Numeracy Challenge',
    },
    {
      id: 'junior-race-academy',
      titleId: 'JUNIOR RACE ACADEMY',
      titleEn: 'JUNIOR RACE ACADEMY',
      metaId: 'PAUD, TK & SD · Balap Matematika, Hitung & Kata',
      metaEn: 'Early Years & Primary · Math, Counting & Word Racing',
    },
    {
      id: 'color-link-junior',
      titleId: 'Color Link Junior',
      titleEn: 'Color Link Junior',
      metaId: 'PAUD & SD · Puzzle Logika Warna',
      metaEn: 'Early Years & Primary · Color-Path Logic Puzzle',
    },
    {
      id: 'basket-angka-junior',
      titleId: 'Basket Angka Junior',
      titleEn: 'Basket Angka Junior',
      metaId: 'PAUD & TK · Belajar Bilangan Sambil Bermain Basket',
      metaEn: 'Preschool & Kindergarten · Number Recognition Basketball',
    },
    {
      id: 'banua-fruit-blast',
      titleId: 'Banua Fruit Blast',
      titleEn: 'Banua Fruit Blast',
      metaId: 'Matematika · Tangkas Berhitung Sambil Memotong Buah',
      metaEn: 'Math & Reflex · Arithmetic Slicing Game',
    },
    {
      id: 'si-pemanah',
      titleId: 'Si Pemanah',
      titleEn: 'Si Pemanah',
      metaId: 'Matematika · Hitung Cepat & Akurasi Sasaran',
      metaEn: 'Mental Math · Rapid Arithmetic Archery',
    },
    {
      id: 'space-war',
      titleId: 'Perang Antariksa',
      titleEn: 'Perang Antariksa',
      metaId: 'Matematika · Duel Aritmatika Cepat di Luar Angkasa',
      metaEn: 'Math Duel · Fast Space Arithmetic Competition',
    },
    {
      id: 'water-hero-junior',
      titleId: 'WATER HERO JUNIOR',
      titleEn: 'WATER HERO JUNIOR',
      metaId: 'PAUD & SD Awal · Puzzle Logika Jalur Air & Lingkungan',
      metaEn: 'Early Years & Primary · Water-Path Spatial Logic Puzzle',
    },
    {
      id: 'chicken-race-junior',
      titleId: 'CHICKEN RACE JUNIOR',
      titleEn: 'CHICKEN RACE JUNIOR',
      metaId: 'PAUD & SD Awal · Balap Ayam Literasi, Numerasi & Buah',
      metaEn: 'Early Years & Primary · Letter, Number & Fruit Racing',
    },
  ];

  return (
    <div className="min-h-[100dvh] bg-[#DDEBF8] p-4 md:p-8 font-sans">
      <div className="max-w-7xl mx-auto flex flex-col gap-8">
        
        <header className="bg-gradient-to-br from-emerald-50 to-teal-50 backdrop-blur-md rounded-3xl p-6 md:p-10 shadow-xl border-4 border-white relative overflow-hidden flex flex-col gap-6 text-center animate-fadeIn">
          <div className="flex items-center justify-between gap-3 w-full relative z-10">
            <button onClick={onBack} className="flex items-center gap-2 text-[#0C1A69] font-black hover:text-blue-600 transition-colors bg-white hover:bg-blue-50 px-4 py-2 rounded-xl text-sm shadow-sm border-2 border-transparent hover:border-blue-100">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>
              {tr.back}
            </button>
            <LanguageSwitcher
              currentLocale={locale}
              currentPath={locale === 'en' ? '/en/educational-games-for-interactive-flat-panels' : '/game-edukasi-ifp'}
              onSelectLocale={(res) => {
                if (onSwitchLocale) {
                  onSwitchLocale(res);
                } else {
                  navigateTo(res.view, res.path);
                }
              }}
            />
          </div>
          
          <div className="mt-0 md:mt-8 relative z-10">
            <div className="inline-block bg-teal-100 text-teal-800 px-4 py-1.5 rounded-full font-black text-xs md:text-sm uppercase tracking-widest mb-4 shadow-sm">
              {tr.badge}
            </div>
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-black text-[#0C1A69] tracking-tight leading-[1.1] drop-shadow-sm mb-6">
              {locale === "en" ? "Interactive Flat Panel (IFP) & Interactive Whiteboard Educational Games" : "Kumpulan Game Edukasi IFP (Interactive Flat Panel)"}
            </h1>
            
            <nav aria-label={tr.breadcrumbAriaLabel} className="mb-6 flex justify-center">
              <ol className="flex flex-wrap items-center justify-center gap-2 text-xs md:text-sm font-semibold text-gray-500">
                <li>
                  <a href={locale === 'en' ? "/en/" : "/"} onClick={(e) => handleSpaLink(e, 'home', locale === 'en' ? '/en/' : '/')} className="hover:text-blue-600 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0C1A69] rounded">
                    {tr.home}
                  </a>
                </li>
                <li><span aria-hidden="true" className="opacity-50 mx-1">/</span></li>
                <li aria-current="page" className="text-[#0C1A69]">
                  {tr.currentPage}
                </li>
              </ol>
            </nav>

            <div className="text-sm md:text-base text-gray-700 font-bold max-w-3xl mx-auto leading-relaxed space-y-4">
              <p>
                {locale === "en" 
                  ? "Welcome to our teacher-created collection of free browser-based educational games built for Interactive Flat Panels (IFP/IFPD), interactive whiteboards (IWB), smartboards, and classroom interactive touchscreens. Use them for elementary, primary, early years, math/maths, literacy, science, and brain-break activities with no login required."
                  : "Selamat datang di koleksi game edukasi IFP gratis karya pendidik yang dirancang untuk ruang kelas modern. Kumpulan game IFP dan game layar sentuh ini dapat dimainkan melalui browser pada Interactive Flat Panel (IFP), papan interaktif digital, smartboard, dan layar sentuh besar untuk membantu guru menghadirkan pembelajaran aktif."}
              </p>
              <p>
                {locale === "en"
                  ? "Depending on each title's verified modes and your display's hardware touch support, students can take turns at the front of the room, collaborate in teams, or join local same-screen SOLO, DUEL, TRIO, and SQUAD challenges."
                  : "Bergantung pada mode terverifikasi di masing-masing game dan dukungan sentuhan perangkat kelas, siswa dapat bermain bergiliran, berkolaborasi dalam kelompok, maupun mengikuti tantangan multi-pemain lokal di satu layar."}
              </p>
            </div>
            <div className="flex flex-wrap justify-center gap-3 mt-4">
              <a
                href={locale === "en" ? "/en/journal/interactive-whiteboard-games" : "/jurnal-guru/game-ifp"}
                onClick={(e) => handleSpaLink(e, locale === "en" ? 'articleInteractiveWhiteboardGamesEn' : 'articleGameIfpId', locale === "en" ? "/en/journal/interactive-whiteboard-games" : "/jurnal-guru/game-ifp")}
                className="inline-block bg-[#0C1A69] text-white px-5 py-2.5 rounded-full font-black text-xs md:text-sm shadow-sm hover:bg-blue-800 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0C1A69]"
              >
                {locale === "en" ? "📘 Read: Complete Interactive Whiteboard Games Guide" : "📘 Baca: Panduan Lengkap Game IFP untuk Guru"}
              </a>
              <a
                href={locale === "en" ? "/en/guides/using-educational-games-on-interactive-flat-panels" : "/panduan/penggunaan-ifp-papan-interaktif-digital"}
                onClick={(e) => handleSpaLink(e, 'guideIfp', locale === "en" ? "/en/guides/using-educational-games-on-interactive-flat-panels" : "/panduan/penggunaan-ifp-papan-interaktif-digital")}
                className="inline-block bg-white text-[#0C1A69] px-5 py-2.5 rounded-full font-black text-xs md:text-sm shadow-sm border-2 border-[#0C1A69]/10 hover:bg-blue-50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0C1A69]"
              >
                {locale === "en" ? "📖 Classroom Setup Guide for IFPs" : "📖 Panduan Praktis Penggunaan IFP"}
              </a>
            </div>

          </div>
        </header>

        <main className="flex flex-col gap-6">
          <h2 className="text-xl md:text-2xl font-black text-[#0C1A69] mb-2 px-2 border-l-4 border-teal-400 pl-4">
            {locale === "en" ? "Featured Interactive Display & IFP Games" : "Game IFP yang Dapat Dimainkan"}
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {games.map((game) => (
              <article key={game.id} className="w-full aspect-[4/4.5]">
                <MenuCard config={game} onClick={() => handleCardClick(game.id)} locale={locale} />
              </article>
            ))}
          </div>

          <section aria-labelledby="verified-ifp-more-heading" className="mt-4 bg-white/80 backdrop-blur-sm rounded-3xl p-6 md:p-8 shadow-md border-2 border-white flex flex-col gap-5">
            <div>
              <h2 id="verified-ifp-more-heading" className="text-xl md:text-2xl font-black text-[#0C1A69] border-l-4 border-emerald-500 pl-4">
                {locale === 'en' ? 'More Verified Classroom Touchscreen & Smartboard Games' : 'Game Layar Sentuh IFP Lainnya yang Terverifikasi'}
              </h2>
              <p className="text-sm text-gray-700 font-medium mt-2 pl-4">
                {locale === 'en'
                  ? 'Additional verified early years, numeracy, literacy, and logic titles from our 50-game catalog—including BAWAL JUNIOR—built for responsive classroom displays.'
                  : 'Pilihan game PAUD, numerasi, literasi, dan logika tambahan yang dirancang responsif untuk papan interaktif digital dan layar sentuh di kelas—termasuk BAWAL JUNIOR.'}
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {verifiedAdditionalIfpGames.map((item) => {
                const href = `${locale === 'en' ? '/en/game/' : '/game/'}${encodeURIComponent(item.id)}`;
                return (
                  <a
                    key={item.id}
                    href={href}
                    onClick={(e) => handleSpaLink(e, 'gameDetail', href)}
                    className="group flex flex-col justify-between gap-1 rounded-2xl bg-white p-4 border-2 border-teal-100 hover:border-teal-400 hover:bg-teal-50/50 transition-all shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0C1A69] focus-visible:ring-offset-2"
                  >
                    <span className="font-black text-[#0C1A69] group-hover:text-teal-800 text-sm md:text-base">
                      {locale === 'en' ? item.titleEn : item.titleId}
                    </span>
                    <span className="text-xs text-gray-600 font-semibold leading-snug">
                      {locale === 'en' ? item.metaEn : item.metaId}
                    </span>
                  </a>
                );
              })}
            </div>
            {locale === 'id' ? (
              <nav aria-label="Koleksi dan Referensi Guru Terkait" className="pt-3 border-t border-teal-100 flex flex-wrap gap-3">
                <a
                  href="/jurnal-guru/game-ifp"
                  onClick={(e) => handleSpaLink(e, 'articleGameIfpId', '/jurnal-guru/game-ifp')}
                  className="inline-flex items-center rounded-xl bg-[#0C1A69] px-4 py-2 text-xs md:text-sm font-bold text-white hover:bg-blue-800 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0C1A69]"
                >
                  Panduan Utama: Game IFP untuk Papan Interaktif Digital
                </a>
                <a
                  href="/game-edukasi-anak"
                  onClick={(e) => handleSpaLink(e, 'hubKids', '/game-edukasi-anak')}
                  className="inline-flex items-center rounded-xl bg-teal-50 px-4 py-2 text-xs md:text-sm font-bold text-[#0C1A69] border border-teal-200 hover:bg-teal-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0C1A69]"
                >
                  Koleksi Game Edukasi Anak PAUD &amp; TK
                </a>
                <a
                  href="/game-logika"
                  onClick={(e) => handleSpaLink(e, 'hubLogic', '/game-logika')}
                  className="inline-flex items-center rounded-xl bg-teal-50 px-4 py-2 text-xs md:text-sm font-bold text-[#0C1A69] border border-teal-200 hover:bg-teal-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0C1A69]"
                >
                  Koleksi Game Logika &amp; Pemecahan Masalah
                </a>
                <a
                  href="/jurnal-guru/asesmen-formatif-menggunakan-ifp-di-kelas"
                  onClick={(e) => handleSpaLink(e, 'articleAssessmentIfp', '/jurnal-guru/asesmen-formatif-menggunakan-ifp-di-kelas')}
                  className="inline-flex items-center rounded-xl bg-teal-50 px-4 py-2 text-xs md:text-sm font-bold text-[#0C1A69] border border-teal-200 hover:bg-teal-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0C1A69]"
                >
                  Jurnal Guru: Asesmen Formatif Menggunakan IFP
                </a>
              </nav>
            ) : (
              <nav aria-label="Related English Teacher Resources" className="pt-3 border-t border-teal-100 flex flex-wrap gap-3">
                <a
                  href="/en/journal/interactive-whiteboard-games"
                  onClick={(e) => handleSpaLink(e, 'articleInteractiveWhiteboardGamesEn', '/en/journal/interactive-whiteboard-games')}
                  className="inline-flex items-center rounded-xl bg-[#0C1A69] px-4 py-2 text-xs md:text-sm font-bold text-white hover:bg-blue-800 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0C1A69]"
                >
                  Flagship Guide: Interactive Whiteboard Games for Teachers
                </a>
                <a
                  href="/en/educational-games-for-kids"
                  onClick={(e) => handleSpaLink(e, 'hubKids', '/en/educational-games-for-kids')}
                  className="inline-flex items-center rounded-xl bg-teal-50 px-4 py-2 text-xs md:text-sm font-bold text-[#0C1A69] border border-teal-200 hover:bg-teal-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0C1A69]"
                >
                  Educational Games for Kids (Early Years &amp; Kindergarten)
                </a>
                <a
                  href="/en/logic-educational-games"
                  onClick={(e) => handleSpaLink(e, 'hubLogic', '/en/logic-educational-games')}
                  className="inline-flex items-center rounded-xl bg-teal-50 px-4 py-2 text-xs md:text-sm font-bold text-[#0C1A69] border border-teal-200 hover:bg-teal-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0C1A69]"
                >
                  Logic Educational Games Hub
                </a>
                <a
                  href="/en/journal"
                  onClick={(e) => handleSpaLink(e, 'blogEn', '/en/journal')}
                  className="inline-flex items-center rounded-xl bg-teal-50 px-4 py-2 text-xs md:text-sm font-bold text-[#0C1A69] border border-teal-200 hover:bg-teal-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0C1A69]"
                >
                  English Teacher Journal
                </a>
              </nav>
            )}
          </section>

          {/* IFP HUB SUPPORTING CONTENT */}
          <section className="mt-12 bg-white/60 backdrop-blur-sm rounded-3xl p-6 md:p-10 shadow-lg border-2 border-white">
            {locale === "id" && (
              <div className="mb-10 bg-white/90 rounded-2xl p-5 md:p-7 border border-teal-100 shadow-sm">
                <h2 className="text-xl md:text-2xl font-black text-[#0C1A69] mb-3 border-l-4 border-teal-500 pl-4">
                  Pemanfaatan Game Edukasi di Papan Tulis Interaktif &amp; Smartboard Kelas
                </h2>
                <p className="text-gray-700 font-medium leading-relaxed text-sm md:text-base mb-4">
                  Di ruang kelas, game edukasi pada <strong>papan tulis interaktif</strong>, <strong>smartboard</strong>, maupun <strong>Interactive Flat Panel (IFP)</strong> membantu guru mengubah latihan materi menjadi aktivitas visual yang dapat diamati seluruh kelas. Perlu dicatat bahwa dukungan sentuhan dan mode bermain berbeda-beda pada setiap game—tidak semua game dirancang untuk sentuhan simultan bersamaan. Sebagian game ideal dimainkan secara bergiliran di layar besar, sementara beberapa game tertentu memiliki mode kompetitif multi-pemain lokal sesuai informasi di katalognya.
                </p>
                <ul className="list-disc pl-5 text-gray-700 font-medium text-sm md:text-base space-y-2 mb-4">
                  <li>
                    <strong>Pemanasan Literasi, Numerasi &amp; Latihan Akademik:</strong> Guru dapat memandu diskusi kelas pada{' '}
                    <a
                      href="/game/ketapel-sakti"
                      onClick={(e) => handleSpaLink(e, 'gameDetail', '/game/ketapel-sakti')}
                      className="text-blue-700 font-bold underline decoration-blue-300 underline-offset-2 hover:text-blue-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0C1A69] rounded"
                    >
                      KETAPEL SAKTI
                    </a>{' '}
                    atau latihan kosakata bahasa Inggris lewat{' '}
                    <a
                      href="/game/bee-english-arena"
                      onClick={(e) => handleSpaLink(e, 'gameDetail', '/game/bee-english-arena')}
                      className="text-blue-700 font-bold underline decoration-blue-300 underline-offset-2 hover:text-blue-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0C1A69] rounded"
                    >
                      BEE ENGLISH ARENA
                    </a>
                    .
                  </li>
                  <li>
                    <strong>Aktivitas Kelompok &amp; Mode Multi-Pemain Lokal:</strong> Untuk mengatur giliran siswa, etika layar sentuh, serta daftar game dengan mode Duel, Trio, dan Squad, pelajari panduan{' '}
                    <a
                      href="/jurnal-guru/pembelajaran-kolaboratif-menggunakan-ifp-di-kelas"
                      onClick={(e) => handleSpaLink(e, 'articleCollaborativeIfp', '/jurnal-guru/pembelajaran-kolaboratif-menggunakan-ifp-di-kelas')}
                      className="text-blue-700 font-bold underline decoration-blue-300 underline-offset-2 hover:text-blue-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0C1A69] rounded"
                    >
                      Pembelajaran Kolaboratif Menggunakan IFP di Kelas
                    </a>
                    .
                  </li>
                </ul>
              </div>
            )}

            <h2 className="text-2xl md:text-3xl font-black text-[#0C1A69] mb-4">
              {locale === "en" ? "Why Use Educational Games on Interactive Flat Panels & Interactive Whiteboards?" : "Mengapa Menggunakan Game IFP di Kelas?"}
            </h2>
            <div className="text-gray-700 font-medium leading-relaxed space-y-4 text-sm md:text-base mb-10">
              <p>
                {locale === "en"
                  ? "Integrating educational games on an Interactive Flat Panel (IFP), interactive whiteboard (IWB), or smartboard transforms whole-class instruction into an active, visual experience. A large classroom display lets every learner follow prompts, discuss strategies, and participate clearly from their seat."
                  : "Mengintegrasikan media pembelajaran untuk IFP mengubah lingkungan belajar tradisional menjadi ruang yang dinamis dan menarik. Layar sentuh besar memungkinkan visibilitas seluruh kelas, memastikan setiap siswa dapat berpartisipasi dan mengikuti pelajaran dengan jelas dari tempat duduk mereka."}
              </p>
              <p>
                {locale === "en"
                  ? "Touch-friendly layouts make classroom practice intuitive for early years, elementary, and primary school students. Depending on each title's verified modes and your display's multi-touch support, students can rotate in turns, collaborate as teams, or compete locally on one screen."
                  : "IFP memungkinkan interaksi sentuhan langsung, menjadikan pembelajaran lebih taktil dan intuitif. Bergantung pada mode permainan masing-masing judul dan dukungan multi-sentuh perangkat, siswa dapat maju bergiliran maupun bermain kolaboratif di satu layar."}
              </p>
              <p>
                {locale === "en"
                  ? "Papan Interaktif is an independent teacher-created platform and is not affiliated with SMART Technologies, BenQ, ViewSonic, Promethean, or any hardware manufacturer. Teachers use these browser-based activities for quick warm-ups, brain breaks, concept reinforcement, and informal formative checks."
                  : "Papan Interaktif adalah inisiatif independen yang dibangun oleh pendidik dan tidak berafiliasi dengan produsen perangkat keras tertentu seperti SMART Technologies, BenQ, ViewSonic, maupun Promethean. Guru memanfaatkannya untuk pemanasan singkat, ice breaking, penguatan materi, dan asesmen formatif ringan."}
              </p>
            </div>

            <h2 className="text-2xl md:text-3xl font-black text-[#0C1A69] mb-4 mt-8">
              {locale === "en" ? "Frequently Asked Questions (FAQ)" : "Pertanyaan Seputar Game IFP (FAQ)"}
            </h2>
            <div className="space-y-6">
              <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100">
                <h3 className="font-bold text-[#0C1A69] text-lg mb-2">
                  {locale === "en" ? "What is an IFP or interactive whiteboard educational game?" : "Apa itu game edukasi IFP?"}
                </h3>
                <p className="text-gray-700 text-sm md:text-base">
                  {locale === "en" ? "An IFP or interactive whiteboard (IWB) educational game is a classroom learning activity built for large touch displays, interactive flat panels, and smartboards. Depending on each title's verified modes, students can play in turns, teams, or simultaneous local same-screen sessions." : "Game edukasi IFP adalah aktivitas pembelajaran yang dirancang untuk dimainkan pada Interactive Flat Panel, papan tulis interaktif, atau smartboard di kelas. Bergantung pada mode masing-masing game, siswa dapat bermain bergiliran, berkelompok, atau multi-pemain lokal di satu layar."}
                </p>
              </div>
              <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100">
                <h3 className="font-bold text-[#0C1A69] text-lg mb-2">
                  {locale === "en" ? "Can these games run on different classroom smartboards and displays?" : "Apakah game ini bisa dimainkan di berbagai smartboard dan layar kelas?"}
                </h3>
                <p className="text-gray-700 text-sm md:text-base">
                  {locale === "en" ? "These web-based games are designed for modern web browsers on Interactive Flat Panels (IFP/IFPD), interactive whiteboards, smartboards, laptops, and tablets. Actual display layout and multi-touch responsiveness depend on each device's browser engine and hardware touch support." : "Game berbasis web ini dirancang untuk browser web modern pada Interactive Flat Panel (IFP), papan tulis interaktif, smartboard, laptop, maupun tablet. Tampilan dan dukungan multi-sentuh tetap bergantung pada spesifikasi browser dan perangkat masing-masing sekolah."}
                </p>
              </div>
              <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100">
                <h3 className="font-bold text-[#0C1A69] text-lg mb-2">
                  {locale === "en" ? "Are these educational games free for teachers?" : "Apakah game IFP ini gratis untuk guru?"}
                </h3>
                <p className="text-gray-700 text-sm md:text-base">
                  {locale === "en" ? "Yes. All classroom touchscreen games on Papan Interaktif can be accessed free in the browser without requiring paid subscriptions or mandatory logins." : "Ya. Seluruh game edukasi layar sentuh di Papan Interaktif dapat diakses gratis melalui browser tanpa biaya langganan maupun login wajib."}
                </p>
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
};
