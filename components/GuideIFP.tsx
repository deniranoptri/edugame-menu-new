import React, { useEffect } from 'react';
import { applySEOMetadata } from '../seo';
import { AlternateRouteResolution } from '../localeEngine';
import { getTranslations } from '../i18n';
import LanguageSwitcher from './LanguageSwitcher';

interface GuideProps {
  locale?: "id" | "en";
  onBack: () => void;
  navigateTo: (view: any, path: string) => void;
  onSwitchLocale?: (resolution: AlternateRouteResolution) => void;
}

export const GuideIFP: React.FC<GuideProps> = ({ onBack, navigateTo, locale = "id", onSwitchLocale }) => {
  const isEn = locale === 'en';
  const tr = getTranslations(locale).guideIfp;

  useEffect(() => {
    const baseUrl = 'https://papaninteraktif.com';
    const idPath = '/panduan/penggunaan-ifp-papan-interaktif-digital';
    const enPath = '/en/guides/using-educational-games-on-interactive-flat-panels';
    const currentUrl = baseUrl + (isEn ? enPath : idPath);

    const title = isEn
      ? 'Guide to Using Educational Games on Interactive Flat Panels | Papan Interaktif'
      : 'Panduan Penggunaan IFP Papan Interaktif Digital | Papan Interaktif';
    const description = isEn
      ? 'A practical guide for teachers on leveraging IFP screens and smartboards for collaborative classroom activities.'
      : 'Panduan praktis mengoperasikan Interactive Flat Panel (IFP) untuk menciptakan suasana belajar interaktif di sekolah.';
    const headline = isEn
      ? 'Guide to Using Educational Games on Interactive Flat Panels (IFP) in the Classroom'
      : 'Panduan Menggunakan Game Edukasi pada Papan Interaktif (IFP) di Kelas';

    applySEOMetadata({
      lang: locale,
      title,
      description,
      canonical: currentUrl,
      hreflangs: [
        { lang: 'id', href: baseUrl + idPath },
        { lang: 'en', href: baseUrl + enPath },
        { lang: 'x-default', href: baseUrl + idPath },
      ],
      openGraph: {
        title,
        description,
        type: 'article',
        url: currentUrl,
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
            '@id': currentUrl,
            url: currentUrl,
            name: title,
            description,
            inLanguage: isEn ? 'en' : 'id',
            isPartOf: { '@id': 'https://papaninteraktif.com/#website' },
            mainEntity: { '@id': `${currentUrl}#article` },
            breadcrumb: { '@id': `${currentUrl}#breadcrumb` },
          },
          {
            '@type': 'Article',
            '@id': `${currentUrl}#article`,
            headline,
            description,
            inLanguage: isEn ? 'en' : 'id',
            url: currentUrl,
            isPartOf: { '@id': 'https://papaninteraktif.com/#website' },
            author: { '@id': 'https://papaninteraktif.com/#founder' },
            publisher: { '@id': 'https://papaninteraktif.com/#organization' },
            mainEntityOfPage: { '@id': currentUrl },
          },
          {
            '@type': 'BreadcrumbList',
            '@id': `${currentUrl}#breadcrumb`,
            itemListElement: isEn
              ? [
                  { '@type': 'ListItem', position: 1, name: 'Home', item: `${baseUrl}/en/` },
                  { '@type': 'ListItem', position: 2, name: 'IFP Classroom Guide', item: currentUrl },
                ]
              : [
                  { '@type': 'ListItem', position: 1, name: 'Beranda', item: `${baseUrl}/` },
                  { '@type': 'ListItem', position: 2, name: 'Panduan Penggunaan IFP', item: currentUrl },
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

  return (
    <div className="min-h-[100dvh] bg-[#DDEBF8] p-4 md:p-8 font-sans">
      <div className="max-w-4xl mx-auto flex flex-col gap-8">
        
        <header className="bg-white/80 backdrop-blur-md rounded-3xl p-6 md:p-10 shadow-xl border-4 border-white relative overflow-hidden flex flex-col gap-6 animate-fadeIn">
          <div className="flex items-center justify-between gap-3 w-full relative z-10">
            <button onClick={onBack} className="flex items-center gap-2 text-[#0C1A69] font-black hover:text-blue-600 transition-colors bg-white hover:bg-blue-50 px-4 py-2 rounded-xl text-sm shadow-sm border-2 border-transparent hover:border-blue-100">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>
              {tr.back}
            </button>
            <LanguageSwitcher
              currentLocale={locale}
              currentPath={isEn ? '/en/guides/using-educational-games-on-interactive-flat-panels' : '/panduan/penggunaan-ifp-papan-interaktif-digital'}
              onSelectLocale={(res) => {
                if (onSwitchLocale) {
                  onSwitchLocale(res);
                } else {
                  navigateTo(res.view, res.path);
                }
              }}
            />
          </div>
          
          <div className="mt-4 relative z-10">
            <h1 className="text-3xl md:text-5xl font-black text-[#0C1A69] tracking-tight leading-[1.2] drop-shadow-sm mb-4">
              {isEn
                ? 'Guide to Using Educational Games on Interactive Flat Panels (IFP) in the Classroom'
                : 'Panduan Menggunakan Game Edukasi pada Papan Interaktif (IFP) di Kelas'}
            </h1>
            <nav aria-label={tr.breadcrumbAriaLabel} className="mb-4">
              <ol className="flex flex-wrap items-center gap-2 text-xs md:text-sm font-semibold text-gray-500">
                <li>
                  <a href={isEn ? "/en/" : "/"} onClick={(e) => handleSpaLink(e, 'home', isEn ? '/en/' : '/')} className="hover:text-blue-600 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0C1A69] rounded">
                    {tr.home}
                  </a>
                </li>
                <li><span aria-hidden="true" className="opacity-50 mx-1">/</span></li>
                <li aria-current="page" className="text-[#0C1A69]">
                  {tr.currentPage}
                </li>
              </ol>
            </nav>
            <p className="text-sm md:text-lg text-gray-700 font-bold leading-relaxed">
              {isEn ? (
                <>
                  Modern classroom transformation relies on the effective use of an <strong>Interactive Flat Panel (IFP)</strong> or digital smartboard. This practical guide helps teachers leverage large touchscreens as collaborative learning media through interactive educational games.
                </>
              ) : (
                <>
                  Transformasi ruang kelas modern tidak lepas dari kehadiran <strong>Interactive Flat Panel (IFP)</strong> atau Papan Interaktif Digital. Panduan ini dirancang untuk membantu guru memaksimalkan potensi layar sentuh besar sebagai media pembelajaran kolaboratif.
                </>
              )}
            </p>
          </div>
        </header>

        <main className="bg-white/90 backdrop-blur-md rounded-3xl p-6 md:p-10 shadow-sm border-2 border-white flex flex-col gap-8 text-[#0C1A69]">
          {isEn ? (
            <>
              <section>
                <h2 className="text-2xl font-black mb-4">What Is an Interactive Flat Panel (IFP)?</h2>
                <p className="text-gray-700 font-medium leading-relaxed mb-4 text-justify">
                  An <strong>Interactive Flat Panel (IFP)</strong> is a large-format touchscreen display (commonly 65 to 86 inches) that replaces traditional whiteboards and projectors. With multi-touch responsiveness, an IFP enables multiple students to tap, drag, draw, and interact with learning activities together right at the front of the classroom.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-black mb-4">Benefits of Educational Games on an IFP</h2>
                <ul className="list-disc pl-5 text-gray-700 font-medium space-y-3">
                  <li><strong>Hands-On Multi-Touch Collaboration:</strong> Students can solve puzzles, brainstorm on a shared canvas, or compete in teams directly on one screen without sharing a single mouse.</li>
                  <li><strong>Higher Classwide Focus:</strong> High-resolution large displays ensure every student—even from the back row—can follow prompts and cheer on classmates actively.</li>
                  <li><strong>Structured Classroom Ice Breakers:</strong> Short 5-minute interactive brain breaks led by the teacher help refresh attention before transitioning to new lesson topics.</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-black mb-4">Characteristics of IFP-Ready Educational Games</h2>
                <p className="text-gray-700 font-medium leading-relaxed mb-4">
                  Not every browser game translates smoothly to a classroom smartboard. Effective IFP learning apps typically share three qualities:
                </p>
                <ul className="list-disc pl-5 text-gray-700 font-medium space-y-3">
                  <li><strong>Large Touch Targets:</strong> Clear, high-contrast buttons that make tapping accurate for students of all ages.</li>
                  <li>
                    <strong>Drag-and-Drop or Direct Drawing Mechanics:</strong> Activities that take advantage of the spacious touchscreen, such as collaborative mind mapping on{' '}
                    <a
                      href="/en/game/nusaboard"
                      onClick={(e) => handleSpaLink(e, 'gameDetail', '/en/game/nusaboard')}
                      className="text-blue-700 font-bold underline decoration-blue-300 underline-offset-2 hover:text-blue-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0C1A69] rounded"
                    >
                      NusaBoard
                    </a>{' '}
                    or quick sketching in{' '}
                    <a
                      href="/en/game/doodle"
                      onClick={(e) => handleSpaLink(e, 'gameDetail', '/en/game/doodle')}
                      className="text-blue-700 font-bold underline decoration-blue-300 underline-offset-2 hover:text-blue-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0C1A69] rounded"
                    >
                      Doodle AI
                    </a>
                    .
                  </li>
                  <li>
                    <strong>Turn-Taking or Local Multi-Player Participation:</strong> Formats that invite pairs or small teams to participate side by side, such as{' '}
                    <a
                      href="/en/game/adu-tarik-dino"
                      onClick={(e) => handleSpaLink(e, 'gameDetail', '/en/game/adu-tarik-dino')}
                      className="text-blue-700 font-bold underline decoration-blue-300 underline-offset-2 hover:text-blue-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0C1A69] rounded"
                    >
                      Dino Tug-of-War
                    </a>{' '}
                    or classroom reflex challenges in{' '}
                    <a
                      href="/en/game/banua-fruit-blast"
                      onClick={(e) => handleSpaLink(e, 'gameDetail', '/en/game/banua-fruit-blast')}
                      className="text-blue-700 font-bold underline decoration-blue-300 underline-offset-2 hover:text-blue-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0C1A69] rounded"
                    >
                      Fruit Blast
                    </a>
                    .
                  </li>
                </ul>
                <div className="mt-6 bg-blue-50 p-4 rounded-xl border border-blue-100">
                  <p className="text-sm font-bold text-blue-900 mb-2">Explore the Dedicated IFP Game Collection:</p>
                  <a 
                    href="/en/educational-games-for-interactive-flat-panels" 
                    onClick={(e) => handleSpaLink(e, 'hubIfp', '/en/educational-games-for-interactive-flat-panels')}
                    className="inline-block bg-[#0C1A69] text-white px-4 py-2 rounded-lg text-sm font-black uppercase tracking-wider hover:bg-blue-800 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0C1A69] focus-visible:ring-offset-2"
                  >
                    IFP Games Collection →
                  </a>
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-black mb-4">Practical Classroom Tips for Teachers</h2>
                <div className="space-y-4">
                  <div className="bg-gray-50 p-5 rounded-2xl border border-gray-100">
                    <h3 className="font-black text-lg mb-2">1. Rotate Student Participation</h3>
                    <p className="text-sm text-gray-600 font-medium">
                      Divide the class into small teams and invite representatives to rotate to the board to solve challenges in{' '}
                      <a
                        href="/en/game/sciencelink"
                        onClick={(e) => handleSpaLink(e, 'gameDetail', '/en/game/sciencelink')}
                        className="text-blue-700 font-bold underline decoration-blue-300 underline-offset-2 hover:text-blue-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0C1A69] rounded"
                      >
                        SCIENCELINK
                      </a>{' '}
                      or visual problem-solving with{' '}
                      <a
                        href="/en/game/puzzle"
                        onClick={(e) => handleSpaLink(e, 'gameDetail', '/en/game/puzzle')}
                        className="text-blue-700 font-bold underline decoration-blue-300 underline-offset-2 hover:text-blue-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0C1A69] rounded"
                      >
                        Image Jigsaw Puzzle
                      </a>
                      .
                    </p>
                  </div>
                  <div className="bg-gray-50 p-5 rounded-2xl border border-gray-100">
                    <h3 className="font-black text-lg mb-2">2. Run a 5-Minute Warm-Up (Ice Breaker)</h3>
                    <p className="text-sm text-gray-600 font-medium">
                      Launch a fast-interaction activity such as sketching in Doodle AI or virtual cultural mini-games in{' '}
                      <a
                        href="/en/game/traditional"
                        onClick={(e) => handleSpaLink(e, 'gameDetail', '/en/game/traditional')}
                        className="text-blue-700 font-bold underline decoration-blue-300 underline-offset-2 hover:text-blue-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0C1A69] rounded"
                      >
                        Lomba 17an
                      </a>{' '}
                      during the first five minutes of class to focus student attention.
                    </p>
                  </div>
                  <div className="bg-gray-50 p-5 rounded-2xl border border-gray-100">
                    <h3 className="font-black text-lg mb-2">3. Embed Games Inside Core Concept Exploration</h3>
                    <p className="text-sm text-gray-600 font-medium">
                      Use touchscreen interaction not merely as a post-assignment reward, but as an active demonstration and formative check during guided instruction—combining visual concept maps on NusaBoard with quick review rounds.
                    </p>
                  </div>
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-black mb-4">Conclusion</h2>
                <p className="text-gray-700 font-medium leading-relaxed">
                  Pairing an <strong>Interactive Flat Panel</strong> with purpose-built free educational games transforms passive observation into active participation. Through direct touch interaction and clear visual feedback, students engage directly with core concepts together in the classroom.
                </p>
              </section>
            </>
          ) : (
            <>
              <section>
                <h2 className="text-2xl font-black mb-4">Apa Itu Interactive Flat Panel (IFP)?</h2>
                <p className="text-gray-700 font-medium leading-relaxed mb-4 text-justify">
                  <strong>Interactive Flat Panel (IFP)</strong> adalah layar sentuh berukuran besar (umumnya 65 hingga 86 inci) yang menggantikan fungsi proyektor dan papan tulis konvensional. Dengan teknologi <em>multi-touch</em>, IFP memungkinkan beberapa siswa menyentuh, menggambar, dan berinteraksi dengan materi pelajaran secara bersamaan langsung di layar depan kelas.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-black mb-4">Keunggulan Menggunakan IFP untuk Game Edukasi</h2>
                <ul className="list-disc pl-5 text-gray-700 font-medium space-y-3">
                  <li><strong>Kolaborasi Fisik (Multi-Touch):</strong> Memungkinkan siswa bermain dalam tim, memecahkan <em>puzzle</em>, atau menggambar bersama dalam satu kanvas tanpa berebut <em>mouse</em>.</li>
                  <li><strong>Fokus Kelas Meningkat:</strong> Layar besar dengan resolusi tinggi (4K) memastikan setiap siswa dari bangku paling belakang dapat melihat aktivitas dengan jelas, menjaga atensi mereka.</li>
                  <li><strong>Ice Breaking Terpusat:</strong> Aktivitas jeda (brain breaks) dapat dipandu langsung oleh guru di depan kelas, menurunkan tingkat stres siswa (kortisol) sebelum berpindah ke materi berat.</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-black mb-4">Karakteristik Game yang Cocok untuk IFP</h2>
                <p className="text-gray-700 font-medium leading-relaxed mb-4">
                  Tidak semua <em>browser game</em> cocok dimainkan di layar sentuh besar. Game yang ideal untuk IFP harus memiliki ciri-ciri berikut:
                </p>
                <ul className="list-disc pl-5 text-gray-700 font-medium space-y-3">
                  <li><strong>UI/Tombol Besar:</strong> Memudahkan siswa menyentuh target tanpa kesalahan.</li>
                  <li>
                    <strong>Mekanik Drag &amp; Drop atau Drawing:</strong> Memanfaatkan luasnya layar fisik untuk menggeser objek pelajaran atau menulis langsung dengan jari/stylus seperti pada papan peta pikiran{' '}
                    <a
                      href="/game/nusaboard"
                      onClick={(e) => handleSpaLink(e, 'gameDetail', '/game/nusaboard')}
                      className="text-blue-700 font-bold underline decoration-blue-300 underline-offset-2 hover:text-blue-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0C1A69] rounded"
                    >
                      NusaBoard
                    </a>
                    .
                  </li>
                  <li>
                    <strong>Dukungan Multi-Pemain Lokal:</strong> Layar dapat dibagi (split-screen) agar dua atau lebih siswa dapat berkompetisi (contoh: tarik tambang digital{' '}
                    <a
                      href="/game/adu-tarik-dino"
                      onClick={(e) => handleSpaLink(e, 'gameDetail', '/game/adu-tarik-dino')}
                      className="text-blue-700 font-bold underline decoration-blue-300 underline-offset-2 hover:text-blue-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0C1A69] rounded"
                    >
                      Tarik Dino
                    </a>
                    ).
                  </li>
                </ul>
                <div className="mt-6 bg-blue-50 p-4 rounded-xl border border-blue-100">
                  <p className="text-sm font-bold text-blue-900 mb-2">Lihat Koleksi Game Khusus IFP:</p>
                  <a 
                    href="/game-edukasi-ifp" 
                    onClick={(e) => handleSpaLink(e, 'hubIfp', '/game-edukasi-ifp')}
                    className="inline-block bg-[#0C1A69] text-white px-4 py-2 rounded-lg text-sm font-black uppercase tracking-wider hover:bg-blue-800 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0C1A69] focus-visible:ring-offset-2"
                  >
                    Koleksi Game IFP & Papan Interaktif →
                  </a>
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-black mb-4">Tips Praktis untuk Guru di Kelas</h2>
                <div className="space-y-4">
                  <div className="bg-gray-50 p-5 rounded-2xl border border-gray-100">
                    <h3 className="font-black text-lg mb-2">1. Rotasi Partisipasi</h3>
                    <p className="text-sm text-gray-600 font-medium">
                      Bagi siswa ke dalam kelompok kecil. Minta perwakilan kelompok bergantian maju ke depan IFP untuk menyelesaikan level tertentu pada{' '}
                      <a
                        href="/game-logika"
                        onClick={(e) => handleSpaLink(e, 'hubLogic', '/game-logika')}
                        className="text-blue-700 font-bold underline decoration-blue-300 underline-offset-2 hover:text-blue-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0C1A69] rounded"
                      >
                        koleksi game logika
                      </a>{' '}
                      atau tantangan numerasi seperti{' '}
                      <a
                        href="/game/gebuk-guling-matematika"
                        onClick={(e) => handleSpaLink(e, 'gameDetail', '/game/gebuk-guling-matematika')}
                        className="text-blue-700 font-bold underline decoration-blue-300 underline-offset-2 hover:text-blue-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0C1A69] rounded"
                      >
                        Gebuk Guling Matematika
                      </a>{' '}
                      dan{' '}
                      <a
                        href="/game/wonder-math-arena"
                        onClick={(e) => handleSpaLink(e, 'gameDetail', '/game/wonder-math-arena')}
                        className="text-blue-700 font-bold underline decoration-blue-300 underline-offset-2 hover:text-blue-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0C1A69] rounded"
                      >
                        Wonder Math Arena
                      </a>
                      .
                    </p>
                  </div>
                  <div className="bg-gray-50 p-5 rounded-2xl border border-gray-100">
                    <h3 className="font-black text-lg mb-2">2. Pemanasan (Ice Breaking) 5 Menit</h3>
                    <p className="text-sm text-gray-600 font-medium">
                      Gunakan game berbasis interaksi cepat (seperti menyortir objek, menebak gambar, atau menyusun kalimat di{' '}
                      <a
                        href="/game/kata-gol"
                        onClick={(e) => handleSpaLink(e, 'gameDetail', '/game/kata-gol')}
                        className="text-blue-700 font-bold underline decoration-blue-300 underline-offset-2 hover:text-blue-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0C1A69] rounded"
                      >
                        KATA GOL!
                      </a>
                      ) di 5 menit pertama jam pelajaran untuk mengumpulkan fokus siswa yang baru masuk kelas.
                    </p>
                  </div>
                  <div className="bg-gray-50 p-5 rounded-2xl border border-gray-100">
                    <h3 className="font-black text-lg mb-2">3. Eksplorasi Konsep (Bukan Sekadar Hadiah)</h3>
                    <p className="text-sm text-gray-600 font-medium">
                      Jangan jadikan bermain di IFP semata-mata sebagai &quot;hadiah jika sudah selesai tugas&quot;. Jadikan aktivitas menyentuh dan menggeser layar sebagai proses belajar utama untuk memahami konsep abstrak (misal: menyusun pecahan matematika secara visual lewat{' '}
                      <a
                        href="/game/martabak-pecahan"
                        onClick={(e) => handleSpaLink(e, 'gameDetail', '/game/martabak-pecahan')}
                        className="text-blue-700 font-bold underline decoration-blue-300 underline-offset-2 hover:text-blue-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0C1A69] rounded"
                      >
                        Martabak Pecahan
                      </a>
                      ).
                    </p>
                  </div>
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-black mb-4">Kesimpulan</h2>
                <p className="text-gray-700 font-medium leading-relaxed">
                  Integrasi <strong>Interactive Flat Panel</strong> dengan game edukasi yang dirancang khusus mengubah kelas dari pembelajaran pasif menjadi aktif. Dengan sentuhan fisik dan elemen visual yang kuat, siswa tidak hanya mengamati, tetapi mengalami langsung konsep yang diajarkan.
                </p>
              </section>
            </>
          )}

          {!isEn ? (
            <section aria-labelledby="guide-ifp-related-id" className="bg-blue-50/70 rounded-2xl p-6 border border-blue-100">
              <h2 id="guide-ifp-related-id" className="text-xl font-black mb-3">Bacaan &amp; Koleksi Terkait untuk Guru</h2>
              <nav aria-label="Referensi Guru Terkait" className="flex flex-wrap gap-3">
                <a
                  href="/jurnal-guru/game-ifp"
                  onClick={(e) => handleSpaLink(e, 'articleGameIfpId', '/jurnal-guru/game-ifp')}
                  className="inline-flex items-center rounded-xl bg-[#0C1A69] px-4 py-2 text-xs md:text-sm font-bold text-white hover:bg-blue-800 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0C1A69]"
                >
                  Panduan Lengkap: Game IFP untuk Papan Interaktif Digital
                </a>
                <a
                  href="/jurnal-guru/asesmen-formatif-menggunakan-ifp-di-kelas"
                  onClick={(e) => handleSpaLink(e, 'articleAssessmentIfp', '/jurnal-guru/asesmen-formatif-menggunakan-ifp-di-kelas')}
                  className="inline-flex items-center rounded-xl bg-white px-4 py-2 text-xs md:text-sm font-bold text-[#0C1A69] border border-blue-200 hover:bg-blue-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0C1A69]"
                >
                  Asesmen Formatif Menggunakan IFP di Kelas
                </a>
                <a
                  href="/jurnal-guru/pembelajaran-matematika-interaktif-menggunakan-ifp"
                  onClick={(e) => handleSpaLink(e, 'articleMatematikaIfp', '/jurnal-guru/pembelajaran-matematika-interaktif-menggunakan-ifp')}
                  className="inline-flex items-center rounded-xl bg-white px-4 py-2 text-xs md:text-sm font-bold text-[#0C1A69] border border-blue-200 hover:bg-blue-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0C1A69]"
                >
                  Pembelajaran Matematika Interaktif Menggunakan IFP
                </a>
                <a
                  href="/game/bawal-junior"
                  onClick={(e) => handleSpaLink(e, 'gameDetail', '/game/bawal-junior')}
                  className="inline-flex items-center rounded-xl bg-white px-4 py-2 text-xs md:text-sm font-bold text-[#0C1A69] border border-blue-200 hover:bg-blue-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0C1A69]"
                >
                  BAWAL JUNIOR (PAUD &amp; TK · 8 Dunia)
                </a>
                <a
                  href="/game-edukasi-anak"
                  onClick={(e) => handleSpaLink(e, 'hubKids', '/game-edukasi-anak')}
                  className="inline-flex items-center rounded-xl bg-white px-4 py-2 text-xs md:text-sm font-bold text-[#0C1A69] border border-blue-200 hover:bg-blue-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0C1A69]"
                >
                  Koleksi Game Edukasi Anak PAUD &amp; TK
                </a>
              </nav>
            </section>
          ) : (
            <section aria-labelledby="guide-ifp-related-en" className="bg-blue-50/70 rounded-2xl p-6 border border-blue-100">
              <h2 id="guide-ifp-related-en" className="text-xl font-black mb-3">Recommended English Interactive Whiteboard Games &amp; Guides</h2>
              <nav aria-label="Related English IFP Games and Guides" className="flex flex-wrap gap-3">
                <a
                  href="/en/journal/interactive-whiteboard-games"
                  onClick={(e) => handleSpaLink(e, 'articleInteractiveWhiteboardGamesEn', '/en/journal/interactive-whiteboard-games')}
                  className="inline-flex items-center rounded-xl bg-[#0C1A69] px-4 py-2 text-xs md:text-sm font-bold text-white hover:bg-blue-800 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0C1A69]"
                >
                  Flagship Guide: Educational Interactive Whiteboard Games
                </a>
                <a
                  href="/en/game/bawal-junior"
                  onClick={(e) => handleSpaLink(e, 'gameDetail', '/en/game/bawal-junior')}
                  className="inline-flex items-center rounded-xl bg-white px-4 py-2 text-xs md:text-sm font-bold text-[#0C1A69] border border-blue-200 hover:bg-blue-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0C1A69]"
                >
                  BAWAL JUNIOR (Early Years · 15 In-Game Languages)
                </a>
                <a
                  href="/en/game/adu-tarik-dino"
                  onClick={(e) => handleSpaLink(e, 'gameDetail', '/en/game/adu-tarik-dino')}
                  className="inline-flex items-center rounded-xl bg-white px-4 py-2 text-xs md:text-sm font-bold text-[#0C1A69] border border-blue-200 hover:bg-blue-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0C1A69]"
                >
                  Tarik Dino (Classroom Tug-of-War)
                </a>
                <a
                  href="/en/game/nusaboard"
                  onClick={(e) => handleSpaLink(e, 'gameDetail', '/en/game/nusaboard')}
                  className="inline-flex items-center rounded-xl bg-white px-4 py-2 text-xs md:text-sm font-bold text-[#0C1A69] border border-blue-200 hover:bg-blue-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0C1A69]"
                >
                  NusaBoard (Interactive Mind Mapping)
                </a>
                <a
                  href="/en/educational-games-for-kids"
                  onClick={(e) => handleSpaLink(e, 'hubKids', '/en/educational-games-for-kids')}
                  className="inline-flex items-center rounded-xl bg-white px-4 py-2 text-xs md:text-sm font-bold text-[#0C1A69] border border-blue-200 hover:bg-blue-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0C1A69]"
                >
                  Educational Games for Kids Hub
                </a>
                <a
                  href="/en/logic-educational-games"
                  onClick={(e) => handleSpaLink(e, 'hubLogic', '/en/logic-educational-games')}
                  className="inline-flex items-center rounded-xl bg-white px-4 py-2 text-xs md:text-sm font-bold text-[#0C1A69] border border-blue-200 hover:bg-blue-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0C1A69]"
                >
                  Logic Educational Games Hub
                </a>
                <a
                  href="/en/guides/choosing-educational-games-for-kids"
                  onClick={(e) => handleSpaLink(e, 'guideKids', '/en/guides/choosing-educational-games-for-kids')}
                  className="inline-flex items-center rounded-xl bg-white px-4 py-2 text-xs md:text-sm font-bold text-[#0C1A69] border border-blue-200 hover:bg-blue-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0C1A69]"
                >
                  Choosing Educational Games for Kids Guide
                </a>
                <a
                  href="/en/journal"
                  onClick={(e) => handleSpaLink(e, 'blogEn', '/en/journal')}
                  className="inline-flex items-center rounded-xl bg-white px-4 py-2 text-xs md:text-sm font-bold text-[#0C1A69] border border-blue-200 hover:bg-blue-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0C1A69]"
                >
                  English Teacher Journal
                </a>
              </nav>
            </section>
          )}
          
        </main>
      </div>
    </div>
  );
};

export default GuideIFP;
