import React, { useEffect } from 'react';
import { applySEOMetadata } from '../seo';
import { AlternateRouteResolution, getProductNavigationPath, SupportedLocale } from '../localeEngine';
import LanguageSwitcher from './LanguageSwitcher';

interface GuideProps {
  locale?: SupportedLocale;
  onBack: () => void;
  navigateTo: (view: any, path: string) => void;
  onSwitchLocale?: (resolution: AlternateRouteResolution) => void;
}

export const GuideKids: React.FC<GuideProps> = ({
  onBack,
  navigateTo,
  locale = 'id',
  onSwitchLocale,
}) => {
  const isEn = locale === 'en';
  const activeLocale: SupportedLocale = isEn ? 'en' : 'id';

  useEffect(() => {
    const baseUrl = 'https://papaninteraktif.com';
    const idPath = '/panduan/memilih-game-edukasi-anak';
    const enPath = '/en/guides/choosing-educational-games-for-kids';
    const canonicalUrl = baseUrl + (isEn ? enPath : idPath);
    const title = isEn
      ? 'Guide to Choosing Safe Educational Games for Kids | Papan Interaktif'
      : 'Panduan Memilih Game Edukasi Anak yang Tepat | Papan Interaktif';
    const description = isEn
      ? 'Practical criteria for parents and early childhood teachers selecting age-appropriate touchscreen educational games for preschool, kindergarten, and early primary learners.'
      : 'Tips dan panduan bagi orang tua dan guru dalam memilih permainan edukatif yang aman dan bermanfaat sesuai usia anak.';
    const headline = isEn
      ? 'Guide to Choosing Educational Games for Preschool, Kindergarten & Early Primary Kids'
      : 'Panduan Memilih Game Edukasi Anak Usia Dini (PAUD & TK)';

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
        type: 'article',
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
            '@type': 'WebPage',
            '@id': canonicalUrl,
            url: canonicalUrl,
            name: title,
            description,
            inLanguage: locale,
            isPartOf: { '@id': `${baseUrl}/#website` },
            mainEntity: { '@id': `${canonicalUrl}#article` },
            breadcrumb: { '@id': `${canonicalUrl}#breadcrumb` },
          },
          {
            '@type': 'Article',
            '@id': `${canonicalUrl}#article`,
            headline,
            description,
            inLanguage: locale,
            url: canonicalUrl,
            isPartOf: { '@id': `${baseUrl}/#website` },
            author: { '@id': `${baseUrl}/#founder` },
            publisher: { '@id': `${baseUrl}/#organization` },
            mainEntityOfPage: { '@id': canonicalUrl },
          },
          {
            '@type': 'BreadcrumbList',
            '@id': `${canonicalUrl}#breadcrumb`,
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: isEn ? 'Home' : 'Beranda', item: baseUrl + (isEn ? '/en/' : '/') },
              {
                '@type': 'ListItem',
                position: 2,
                name: isEn ? 'Choosing Educational Games for Kids' : 'Panduan Memilih Game Edukasi Anak',
                item: canonicalUrl,
              },
            ],
          },
        ],
      },
    });
  }, [locale, isEn]);

  const handleSpaLink = (e: React.MouseEvent<HTMLAnchorElement>, view: string, path: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    navigateTo(view, path);
  };

  const gameHref = (id: string) => getProductNavigationPath(id, activeLocale);

  return (
    <div className="min-h-[100dvh] bg-[#DDEBF8] p-4 md:p-8 font-sans">
      <div className="max-w-4xl mx-auto flex flex-col gap-8">
        <header className="bg-white/80 backdrop-blur-md rounded-3xl p-6 md:p-10 shadow-xl border-4 border-white relative overflow-hidden flex flex-col gap-6 animate-fadeIn">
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
              currentPath={isEn ? '/en/guides/choosing-educational-games-for-kids' : '/panduan/memilih-game-edukasi-anak'}
              onSelectLocale={(res) => {
                if (onSwitchLocale) {
                  onSwitchLocale(res);
                } else {
                  navigateTo(res.view, res.path);
                }
              }}
            />
          </div>

          <div className="mt-2 relative z-10">
            <nav aria-label="Breadcrumb" className="mb-3">
              <ol className="flex flex-wrap items-center gap-2 text-xs md:text-sm font-semibold text-gray-500">
                <li>
                  <a href={isEn ? '/en/' : '/'} onClick={(e) => handleSpaLink(e, 'home', isEn ? '/en/' : '/')} className="hover:text-blue-600 transition-colors">
                    {isEn ? 'Home' : 'Beranda'}
                  </a>
                </li>
                <li><span aria-hidden="true" className="opacity-50 mx-1">/</span></li>
                <li aria-current="page" className="text-[#0C1A69]">
                  {isEn ? 'Choosing Educational Games for Kids' : 'Panduan Memilih Game Edukasi Anak'}
                </li>
              </ol>
            </nav>
            <h1 className="text-3xl md:text-5xl font-black text-[#0C1A69] tracking-tight leading-[1.2] drop-shadow-sm mb-4">
              {isEn
                ? 'Guide to Choosing Educational Games for Preschool, Kindergarten & Early Primary Kids'
                : 'Panduan Memilih Game Edukasi Anak Usia Dini (PAUD & TK)'}
            </h1>
            <p className="text-sm md:text-lg text-gray-700 font-bold leading-relaxed">
              {isEn ? (
                <>
                  Early childhood (ages 3–7) is a foundational stage for language, early numeracy, and motor coordination. Selecting thoughtful <strong>educational touchscreen games</strong> ensures screen time supports active thinking rather than passive consumption.
                </>
              ) : (
                <>
                  Masa kanak-kanak awal (0-6 tahun) adalah periode kritis perkembangan otak atau sering disebut <em>Golden Age</em>. Memilih <strong>game edukasi</strong> digital yang tepat sangat penting agar <em>screen time</em> membawa manfaat kognitif, bukan sekadar hiburan kosong.
                </>
              )}
            </p>
          </div>
        </header>

        <main className="bg-white/90 backdrop-blur-md rounded-3xl p-6 md:p-10 shadow-sm border-2 border-white flex flex-col gap-8 text-[#0C1A69]">
          {isEn ? (
            <>
              <section>
                <h2 className="text-2xl font-black mb-4">Why Quality Selection Matters for Young Learners</h2>
                <p className="text-gray-700 font-medium leading-relaxed mb-4">
                  Unlike passive video watching, well-designed <strong>interactive educational games</strong> encourage preschool, kindergarten, and early years learners to make choices, recognize patterns, practice fine motor skills, and celebrate steady progress. Adults—both teachers on classroom interactive whiteboards and parents on tablets—play an essential role in setting time limits and curating calm, purposeful play.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-black mb-4">5 Criteria for Choosing Early Childhood Educational Games</h2>
                <div className="space-y-4">
                  <div className="bg-gray-50 p-5 rounded-2xl border border-gray-100">
                    <h3 className="font-black text-lg mb-2">1. Calm, Child-Friendly Visuals (No Overstimulation)</h3>
                    <p className="text-sm text-gray-600 font-medium">Avoid rapid flashing lights or chaotic audio loops. Favor clear illustrations, balanced contrast, and gentle pacing so children have time to think before tapping.</p>
                  </div>
                  <div className="bg-gray-50 p-5 rounded-2xl border border-gray-100">
                    <h3 className="font-black text-lg mb-2">2. Simple Touch &amp; Tracing Mechanics</h3>
                    <p className="text-sm text-gray-600 font-medium">Young children are still refining hand-eye coordination. Large tap targets, simple drag-and-drop actions, and guided letter tracing work well on both tablets and classroom interactive displays.</p>
                  </div>
                  <div className="bg-gray-50 p-5 rounded-2xl border border-gray-100">
                    <h3 className="font-black text-lg mb-2">3. Foundational Learning Goals</h3>
                    <p className="text-sm text-gray-600 font-medium">Prioritize activities centered on core early years milestones: letters, syllables, counting, shapes, colors, animal recognition, and early logical reasoning.</p>
                  </div>
                  <div className="bg-gray-50 p-5 rounded-2xl border border-gray-100">
                    <h3 className="font-black text-lg mb-2">4. Safe, Login-Free Browser Access</h3>
                    <p className="text-sm text-gray-600 font-medium">Browser-based games that launch immediately without requiring child accounts, personal data, or risky pop-up downloads keep classroom and home sessions safe and predictable.</p>
                  </div>
                  <div className="bg-gray-50 p-5 rounded-2xl border border-gray-100">
                    <h3 className="font-black text-lg mb-2">5. Encouraging Feedback &amp; Age-Tiered Pacing</h3>
                    <p className="text-sm text-gray-600 font-medium">Constructive prompts, optional read-aloud narration, and adjustable age tiers (such as ages 3–4, 4–5, and 5–7) build confidence when children try again.</p>
                  </div>
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-black mb-4">Recommended MANDAI Junior Map (20 Early Years Games)</h2>
                <p className="text-gray-700 font-medium leading-relaxed mb-4">
                  Early childhood teachers and families can match games to each developmental area on an interactive whiteboard, IFP, or tablet:
                </p>
                <ul className="list-disc pl-6 space-y-2.5 text-sm md:text-base text-gray-700 font-medium">
                  <li>
                    <strong>All-in-One Early Literacy, Numeracy, Colors, Shapes &amp; English:</strong>{' '}
                    <a href={gameHref('bawal-junior')} onClick={(e) => handleSpaLink(e, 'gameDetail', gameHref('bawal-junior'))} className="text-blue-700 font-bold hover:underline">BAWAL JUNIOR</a> (8 river-adventure worlds, ages 3–7 across 3 tiers, SOLO/DUEL/TRIO/SQUAD modes, and 15 selectable in-game languages).
                  </li>
                  <li>
                    <strong>Fine Motor Skills &amp; Pre-Writing:</strong>{' '}
                    <a href={gameHref('Jalur Huruf')} onClick={(e) => handleSpaLink(e, 'gameDetail', gameHref('Jalur Huruf'))} className="text-blue-700 font-bold hover:underline">Jalur Huruf</a> (letter tracing),{' '}
                    <a href={gameHref('Petualangan Satu Garis')} onClick={(e) => handleSpaLink(e, 'gameDetail', gameHref('Petualangan Satu Garis'))} className="text-blue-700 font-bold hover:underline">Satu Garis</a> (continuous line paths), and{' '}
                    <a href={gameHref('mewarnai')} onClick={(e) => handleSpaLink(e, 'gameDetail', gameHref('mewarnai'))} className="text-blue-700 font-bold hover:underline">Sayuran</a> (digital coloring).
                  </li>
                  <li>
                    <strong>Colors, Animals &amp; Discovery Play:</strong>{' '}
                    <a href={gameHref('belajar-angka')} onClick={(e) => handleSpaLink(e, 'gameDetail', gameHref('belajar-angka'))} className="text-blue-700 font-bold hover:underline">Color Lab</a> (mixing primary colors),{' '}
                    <a href={gameHref('dunia-hewan')} onClick={(e) => handleSpaLink(e, 'gameDetail', gameHref('dunia-hewan'))} className="text-blue-700 font-bold hover:underline">Dunia Hewan</a> (animal diet matching),{' '}
                    <a href={gameHref('Gass Damkar')} onClick={(e) => handleSpaLink(e, 'gameDetail', gameHref('Gass Damkar'))} className="text-blue-700 font-bold hover:underline">Damkar</a>, and{' '}
                    <a href={gameHref('mesin-koleksi')} onClick={(e) => handleSpaLink(e, 'gameDetail', gameHref('mesin-koleksi'))} className="text-blue-700 font-bold hover:underline">Mesin Gacha</a>.
                  </li>
                  <li>
                    <strong>Kindergarten &amp; Early Primary Literacy &amp; Numeracy:</strong>{' '}
                    <a href={gameHref('chicken-race-junior')} onClick={(e) => handleSpaLink(e, 'gameDetail', gameHref('chicken-race-junior'))} className="text-blue-700 font-bold hover:underline">CHICKEN RACE JUNIOR</a>,{' '}
                    <a href={gameHref('pendekar-balon')} onClick={(e) => handleSpaLink(e, 'gameDetail', gameHref('pendekar-balon'))} className="text-blue-700 font-bold hover:underline">Pendekar Balon</a>,{' '}
                    <a href={gameHref('detektif-cilik')} onClick={(e) => handleSpaLink(e, 'gameDetail', gameHref('detektif-cilik'))} className="text-blue-700 font-bold hover:underline">Detektif</a>,{' '}
                    <a href={gameHref('junior-race-academy')} onClick={(e) => handleSpaLink(e, 'gameDetail', gameHref('junior-race-academy'))} className="text-blue-700 font-bold hover:underline">JUNIOR RACE ACADEMY</a>,{' '}
                    <a href={gameHref('basket-angka-junior')} onClick={(e) => handleSpaLink(e, 'gameDetail', gameHref('basket-angka-junior'))} className="text-blue-700 font-bold hover:underline">Basket Angka Junior</a>, and{' '}
                    <a href={gameHref('adu-tarik-dino')} onClick={(e) => handleSpaLink(e, 'gameDetail', gameHref('adu-tarik-dino'))} className="text-blue-700 font-bold hover:underline">Dino Tug-of-War</a>.
                  </li>
                  <li>
                    <strong>Early Logic, Patterns &amp; Spatial Paths:</strong>{' '}
                    <a href={gameHref('water-hero-junior')} onClick={(e) => handleSpaLink(e, 'gameDetail', gameHref('water-hero-junior'))} className="text-blue-700 font-bold hover:underline">WATER HERO JUNIOR</a>,{' '}
                    <a href={gameHref('color-link-junior')} onClick={(e) => handleSpaLink(e, 'gameDetail', gameHref('color-link-junior'))} className="text-blue-700 font-bold hover:underline">Color Link Junior</a>,{' '}
                    <a href={gameHref('cocok-logi')} onClick={(e) => handleSpaLink(e, 'gameDetail', gameHref('cocok-logi'))} className="text-blue-700 font-bold hover:underline">Cocok Logi</a>,{' '}
                    <a href={gameHref('Aksi Ambulans')} onClick={(e) => handleSpaLink(e, 'gameDetail', gameHref('Aksi Ambulans'))} className="text-blue-700 font-bold hover:underline">Ambulans</a>,{' '}
                    <a href={gameHref('tatap-hap')} onClick={(e) => handleSpaLink(e, 'gameDetail', gameHref('tatap-hap'))} className="text-blue-700 font-bold hover:underline">Tatap Hap</a>, and{' '}
                    <a href={gameHref('gabung-ceria')} onClick={(e) => handleSpaLink(e, 'gameDetail', gameHref('gabung-ceria'))} className="text-blue-700 font-bold hover:underline">Gabung Ceria</a>.
                  </li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-black mb-4">Bridging Digital Play with Hands-On Learning</h2>
                <p className="text-gray-700 font-medium leading-relaxed mb-4">
                  Always follow short digital rounds with real-world practice. After mixing primary colors in Color Lab or identifying shapes in BAWAL JUNIOR, invite children to paint with real watercolors or sort physical classroom blocks. Screen play should bridge into physical exploration, never replace it.
                </p>
                <div className="mt-6 bg-blue-50 p-4 rounded-xl border border-blue-100 flex flex-col items-start gap-3">
                  <p className="text-sm font-bold text-blue-900">Explore our curated collection of 20 free early childhood &amp; kindergarten games:</p>
                  <div className="flex flex-wrap gap-3">
                    <a
                      href="/en/educational-games-for-kids"
                      onClick={(e) => handleSpaLink(e, 'hubKids', '/en/educational-games-for-kids')}
                      className="inline-flex items-center min-h-[44px] bg-[#0C1A69] text-white px-4 py-2 rounded-lg text-sm font-black uppercase tracking-wider hover:bg-blue-800 transition-colors"
                    >
                      Browse Kids Games Collection →
                    </a>
                    <a
                      href="/en/journal/interactive-whiteboard-games"
                      onClick={(e) => handleSpaLink(e, 'articleInteractiveWhiteboardGamesEn', '/en/journal/interactive-whiteboard-games')}
                      className="inline-flex items-center min-h-[44px] bg-white text-[#0C1A69] border border-blue-200 px-4 py-2 rounded-lg text-sm font-bold hover:bg-blue-100 transition-colors"
                    >
                      Interactive Whiteboard Games Guide
                    </a>
                  </div>
                </div>
              </section>
            </>
          ) : (
            <>
              <section>
                <h2 className="text-2xl font-black mb-4">Mengapa Anak Membutuhkan Game Edukasi yang Tepat?</h2>
                <p className="text-gray-700 font-medium leading-relaxed mb-4 text-justify">
                  Interaksi anak dengan gawai (tablet/HP) merupakan realitas era digital. Daripada sekadar menonton video pasif, <strong>game edukasi interaktif</strong> mendorong anak untuk mengambil keputusan, memecahkan masalah, dan berlatih motorik halus. Pemilihan aplikasi yang salah dapat menyebabkan overstimulasi, sehingga membatasi durasi dan menyeleksi konten adalah tanggung jawab orang tua dan guru.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-black mb-4">5 Kriteria Memilih Game Edukasi Anak PAUD &amp; TK</h2>
                <div className="space-y-4">
                  <div className="bg-gray-50 p-5 rounded-2xl border border-gray-100">
                    <h3 className="font-black text-lg mb-2">1. Visual yang Ramah Anak (Bebas Overstimulasi)</h3>
                    <p className="text-sm text-gray-600 font-medium">Hindari game dengan warna neon yang berkedip cepat atau suara latar yang terlalu bising. Pilih game dengan palet warna cerah namun lembut, serta animasi yang berjalan lambat agar anak punya waktu memproses informasi.</p>
                  </div>
                  <div className="bg-gray-50 p-5 rounded-2xl border border-gray-100">
                    <h3 className="font-black text-lg mb-2">2. Mekanik Sentuhan Sederhana</h3>
                    <p className="text-sm text-gray-600 font-medium">Anak usia dini sedang melatih motorik halus. Game yang mengharuskan mereka melakukan ketukan (tap) besar, menggeser perlahan (drag), atau mengikuti pola garis besar (tracing) adalah pilihan terbaik untuk koordinasi mata dan tangan.</p>
                  </div>
                  <div className="bg-gray-50 p-5 rounded-2xl border border-gray-100">
                    <h3 className="font-black text-lg mb-2">3. Memiliki Nilai Edukasi Fundamental</h3>
                    <p className="text-sm text-gray-600 font-medium">Fokuslah pada aplikasi yang mengajarkan konsep dasar: pengenalan bentuk, warna, angka sederhana, suara hewan, atau kebiasaan baik sehari-hari.</p>
                  </div>
                  <div className="bg-gray-50 p-5 rounded-2xl border border-gray-100">
                    <h3 className="font-black text-lg mb-2">4. Akses Browser Aman Tanpa Login</h3>
                    <p className="text-sm text-gray-600 font-medium">Memilih platform edukasi web yang dapat langsung dibuka tanpa akun anak, tanpa formulir data pribadi, dan tanpa pop-up pengunduhan menjamin keamanan pengalaman anak di kelas maupun di rumah.</p>
                  </div>
                  <div className="bg-gray-50 p-5 rounded-2xl border border-gray-100">
                    <h3 className="font-black text-lg mb-2">5. Umpan Balik Positif (Positive Reinforcement)</h3>
                    <p className="text-sm text-gray-600 font-medium">Game yang baik tidak menggunakan kata &quot;Salah!&quot; atau suara menyeramkan ketika anak gagal. Mereka memberikan petunjuk tambahan atau pujian yang memotivasi agar anak terus mencoba.</p>
                  </div>
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-black mb-4">Peta Rekomendasi 20 Game Junior untuk Kelas PAUD, TK &amp; SD Kelas 1–3</h2>
                <p className="text-gray-700 font-medium leading-relaxed mb-4">
                  Guru PAUD/TK dan SD kelas awal dapat menyesuaikan pilihan permainan di papan interaktif (IFP) atau tablet dengan kebutuhan tahap perkembangan anak:
                </p>
                <ul className="list-disc pl-6 space-y-2.5 text-sm md:text-base text-gray-700 font-medium">
                  <li>
                    <strong>Petualangan Literasi, Numerasi, Warna, Bentuk &amp; Bahasa Inggris Terpadu:</strong>{' '}
                    <a href="/game/bawal-junior" onClick={(e) => handleSpaLink(e, 'gameDetail', '/game/bawal-junior')} className="text-blue-700 font-bold hover:underline">BAWAL JUNIOR</a> (8 dunia petualangan sungai usia 3–7 tahun, mode SOLO/DUEL/TRIO/SQUAD, dan 15 bahasa dalam aplikasi).
                  </li>
                  <li>
                    <strong>Motorik Halus &amp; Pra-Menulis:</strong>{' '}
                    <a href="/game/Jalur%20Huruf" onClick={(e) => handleSpaLink(e, 'gameDetail', '/game/Jalur%20Huruf')} className="text-blue-700 font-bold hover:underline">Jalur Huruf</a> (mengikuti garis huruf),{' '}
                    <a href="/game/Petualangan%20Satu%20Garis" onClick={(e) => handleSpaLink(e, 'gameDetail', '/game/Petualangan%20Satu%20Garis')} className="text-blue-700 font-bold hover:underline">Satu Garis</a> (alur tarikan garis), dan{' '}
                    <a href="/game/mewarnai" onClick={(e) => handleSpaLink(e, 'gameDetail', '/game/mewarnai')} className="text-blue-700 font-bold hover:underline">Sayuran</a> (mewarnai digital).
                  </li>
                  <li>
                    <strong>Pengenalan Warna, Satwa &amp; Eksplorasi Awal:</strong>{' '}
                    <a href="/game/belajar-angka" onClick={(e) => handleSpaLink(e, 'gameDetail', '/game/belajar-angka')} className="text-blue-700 font-bold hover:underline">Lab Warna</a> (campur warna dasar),{' '}
                    <a href="/game/dunia-hewan" onClick={(e) => handleSpaLink(e, 'gameDetail', '/game/dunia-hewan')} className="text-blue-700 font-bold hover:underline">Dunia Hewan</a> (mencocokkan makanan satwa),{' '}
                    <a href="/game/Gass%20Damkar" onClick={(e) => handleSpaLink(e, 'gameDetail', '/game/Gass%20Damkar')} className="text-blue-700 font-bold hover:underline">Damkar</a>, dan{' '}
                    <a href="/game/mesin-koleksi" onClick={(e) => handleSpaLink(e, 'gameDetail', '/game/mesin-koleksi')} className="text-blue-700 font-bold hover:underline">Mesin Gacha</a>.
                  </li>
                  <li>
                    <strong>Literasi &amp; Numerasi Awal (TK B – SD Kelas 1–3):</strong>{' '}
                    <a href="/game/chicken-race-junior" onClick={(e) => handleSpaLink(e, 'gameDetail', '/game/chicken-race-junior')} className="text-blue-700 font-bold hover:underline">CHICKEN RACE JUNIOR</a>,{' '}
                    <a href="/game/pendekar-balon" onClick={(e) => handleSpaLink(e, 'gameDetail', '/game/pendekar-balon')} className="text-blue-700 font-bold hover:underline">Pendekar Balon</a>,{' '}
                    <a href="/game/detektif-cilik" onClick={(e) => handleSpaLink(e, 'gameDetail', '/game/detektif-cilik')} className="text-blue-700 font-bold hover:underline">Detektif</a>,{' '}
                    <a href="/game/junior-race-academy" onClick={(e) => handleSpaLink(e, 'gameDetail', '/game/junior-race-academy')} className="text-blue-700 font-bold hover:underline">JUNIOR RACE ACADEMY</a>,{' '}
                    <a href="/game/basket-angka-junior" onClick={(e) => handleSpaLink(e, 'gameDetail', '/game/basket-angka-junior')} className="text-blue-700 font-bold hover:underline">Basket Angka Junior</a>, dan{' '}
                    <a href="/game/adu-tarik-dino" onClick={(e) => handleSpaLink(e, 'gameDetail', '/game/adu-tarik-dino')} className="text-blue-700 font-bold hover:underline">Tarik Dino</a>.
                  </li>
                  <li>
                    <strong>Logika Dasar, Pola &amp; Spasial:</strong>{' '}
                    <a href="/game/water-hero-junior" onClick={(e) => handleSpaLink(e, 'gameDetail', '/game/water-hero-junior')} className="text-blue-700 font-bold hover:underline">WATER HERO JUNIOR</a>,{' '}
                    <a href="/game/color-link-junior" onClick={(e) => handleSpaLink(e, 'gameDetail', '/game/color-link-junior')} className="text-blue-700 font-bold hover:underline">Color Link Junior</a>,{' '}
                    <a href="/game/cocok-logi" onClick={(e) => handleSpaLink(e, 'gameDetail', '/game/cocok-logi')} className="text-blue-700 font-bold hover:underline">Cocok Logi</a>,{' '}
                    <a href="/game/Aksi%20Ambulans" onClick={(e) => handleSpaLink(e, 'gameDetail', '/game/Aksi%20Ambulans')} className="text-blue-700 font-bold hover:underline">Ambulans</a>,{' '}
                    <a href="/game/tatap-hap" onClick={(e) => handleSpaLink(e, 'gameDetail', '/game/tatap-hap')} className="text-blue-700 font-bold hover:underline">Tatap Hap</a>, dan{' '}
                    <a href="/game/gabung-ceria" onClick={(e) => handleSpaLink(e, 'gameDetail', '/game/gabung-ceria')} className="text-blue-700 font-bold hover:underline">Gabung Ceria</a>.
                  </li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-black mb-4">Integrasi dengan Dunia Nyata</h2>
                <p className="text-gray-700 font-medium leading-relaxed mb-4">
                  Pastikan pengalaman digital diikuti dengan praktik dunia nyata. Jika anak bermain game mencampur warna (seperti Lab Warna), sediakan juga aktivitas melukis dengan cat air setelahnya. <em>Screen time</em> harus menjadi jembatan menuju aktivitas fisik, bukan penggantinya.
                </p>
                <div className="mt-6 bg-blue-50 p-4 rounded-xl border border-blue-100 flex flex-col items-start gap-3">
                  <p className="text-sm font-bold text-blue-900">Eksplorasi kumpulan 20 game edukasi yang telah dikurasi khusus untuk anak PAUD &amp; TK:</p>
                  <div className="flex flex-wrap gap-3">
                    <a
                      href="/game-edukasi-anak"
                      onClick={(e) => handleSpaLink(e, 'hubKids', '/game-edukasi-anak')}
                      className="inline-flex items-center min-h-[44px] bg-[#0C1A69] text-white px-4 py-2 rounded-lg text-sm font-black uppercase tracking-wider hover:bg-blue-800 transition-colors"
                    >
                      Lihat Koleksi Game Anak →
                    </a>
                    <a
                      href="/jurnal-guru/game-ifp"
                      onClick={(e) => handleSpaLink(e, 'articleGameIfpId', '/jurnal-guru/game-ifp')}
                      className="inline-flex items-center min-h-[44px] bg-white text-[#0C1A69] border border-blue-200 px-4 py-2 rounded-lg text-sm font-bold hover:bg-blue-100 transition-colors"
                    >
                      Panduan Lengkap Game IFP
                    </a>
                  </div>
                </div>
              </section>
            </>
          )}
        </main>
      </div>
    </div>
  );
};

export default GuideKids;
