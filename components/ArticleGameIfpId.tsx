import React, { useEffect } from 'react';
import { applySEOMetadata } from '../seo';
import { AlternateRouteResolution } from '../localeEngine';
import LanguageSwitcher from './LanguageSwitcher';

interface ArticleGameIfpIdProps {
  onBack: () => void;
  navigateTo: (view: any, path: string) => void;
  onSwitchLocale?: (resolution: AlternateRouteResolution) => void;
}

const ArticleGameIfpId: React.FC<ArticleGameIfpIdProps> = ({ onBack, navigateTo, onSwitchLocale }) => {
  const origin = 'https://papaninteraktif.com';
  const idPath = '/jurnal-guru/game-ifp';
  const enPath = '/en/journal/interactive-whiteboard-games';
  const currentUrl = `${origin}${idPath}`;

  useEffect(() => {
    window.scrollTo(0, 0);

    const title = 'Game IFP & Game Edukasi Papan Interaktif untuk Guru | Jurnal Guru';
    const description =
      'Panduan lengkap guru menggunakan game edukasi IFP pada Papan Interaktif Digital (PID) dan smartboard: perbedaan perangkat, mode bermain lokal, daftar game MANDAI, serta skenario kelas PAUD hingga SMA.';
    const headline = 'Game Edukasi IFP untuk Papan Interaktif Digital: Panduan Lengkap bagi Guru';

    applySEOMetadata({
      lang: 'id',
      title,
      description,
      canonical: currentUrl,
      hreflangs: [
        { lang: 'id', href: `${origin}${idPath}` },
        { lang: 'en', href: `${origin}${enPath}` },
        { lang: 'x-default', href: `${origin}${idPath}` },
      ],
      openGraph: {
        title,
        description,
        type: 'article',
        url: currentUrl,
        locale: 'id_ID',
        siteName: 'Papan Interaktif',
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
            inLanguage: 'id',
            isPartOf: { '@id': `${origin}/#website` },
            mainEntity: { '@id': `${currentUrl}#article` },
            breadcrumb: { '@id': `${currentUrl}#breadcrumb` },
          },
          {
            '@type': 'Article',
            '@id': `${currentUrl}#article`,
            headline,
            description,
            inLanguage: 'id',
            url: currentUrl,
            datePublished: '2026-12-16',
            dateModified: '2026-12-16',
            author: { '@id': `${origin}/#founder` },
            publisher: { '@id': `${origin}/#organization` },
            mainEntityOfPage: { '@id': currentUrl },
            about: [
              'Game IFP',
              'Game Edukasi Papan Interaktif Digital',
              'Interactive Flat Panel',
              'Pembelajaran Interaktif di Kelas',
            ],
          },
          {
            '@type': 'BreadcrumbList',
            '@id': `${currentUrl}#breadcrumb`,
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Beranda', item: `${origin}/` },
              { '@type': 'ListItem', position: 2, name: 'Jurnal Guru', item: `${origin}/jurnal-guru` },
              { '@type': 'ListItem', position: 3, name: 'Game Edukasi IFP untuk Papan Interaktif Digital', item: currentUrl },
            ],
          },
          {
            '@type': 'FAQPage',
            '@id': `${currentUrl}#faq`,
            inLanguage: 'id',
            isPartOf: { '@id': `${origin}/#website` },
            mainEntity: [
              {
                '@type': 'Question',
                name: 'Apa perbedaan IFP (Interactive Flat Panel), Papan Interaktif Digital (PID), dan smartboard proyektor?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'IFP atau Papan Interaktif Digital (PID) adalah layar panel datar LED layar sentuh terpadu tanpa proyektor eksternal, sedangkan smartboard proyektor lama memakai proyektor dan papan sensor terpisah. Di sekolah Indonesia, istilah IFP, PID, smartboard, dan papan tulis interaktif sering dipakai bergantian untuk layar sentuh kelas.',
                },
              },
              {
                '@type': 'Question',
                name: 'Apakah semua game IFP di MANDAI mendukung multi-pemain simultan di satu layar?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Tidak semua game memiliki mode simultan. Sebagian game mendukung mode lokal 2 hingga 4 pemain di satu layar seperti BAWAL JUNIOR (SOLO/DUEL/TRIO/SQUAD), TARIK TAMBANG (SOLO/DUEL/SQUAD), dan GEBUK GULING MATEMATIKA (duel 2 pemain), sedangkan game lainnya dirancang untuk bermain bergiliran atau diskusi klasikal.',
                },
              },
              {
                '@type': 'Question',
                name: 'Apakah game di Papan Interaktif gratis dan memerlukan instalasi aplikasi?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Seluruh game edukasi MANDAI berjalan langsung di browser web modern tanpa instalasi aplikasi dan dapat diakses gratis tanpa login wajib, bergantung pada dukungan browser dan koneksi internet di perangkat sekolah.',
                },
              },
              {
                '@type': 'Question',
                name: 'Apakah Papan Interaktif berafiliasi dengan produsen perangkat IFP tertentu?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Tidak. Papan Interaktif (MANDAI) adalah inisiatif media pembelajaran independen karya pendidik Deni Ranoptri, S.Pd., M.Pd., dan tidak berafiliasi dengan produsen perangkat keras mana pun seperti SMART Technologies, BenQ, ViewSonic, atau Promethean.',
                },
              },
            ],
          },
        ],
      },
    });
  }, [currentUrl, enPath, idPath, origin]);

  const handleSpaLink = (e: React.MouseEvent<HTMLAnchorElement>, view: string, path: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    navigateTo(view, path);
  };

  return (
    <div className="min-h-[100dvh] bg-[#F4F8FD] text-slate-800 font-sans pb-16">
      <div className="bg-white/95 backdrop-blur-md border-b border-slate-200 sticky top-0 z-40">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 text-[#0C1A69] font-black hover:text-blue-700 bg-slate-50 hover:bg-blue-50 px-4 py-2 rounded-xl text-xs sm:text-sm border border-slate-200 transition-colors min-h-[44px]"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <line x1="19" y1="12" x2="5" y2="12"></line>
              <polyline points="12 19 5 12 12 5"></polyline>
            </svg>
            JURNAL GURU
          </button>
          <LanguageSwitcher
            currentLocale="id"
            currentPath={idPath}
            onSelectLocale={(res) => {
              if (onSwitchLocale) {
                onSwitchLocale(res);
              } else {
                navigateTo(res.view, res.path);
              }
            }}
          />
        </div>
      </div>

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pt-8 md:pt-12">
        <nav aria-label="Breadcrumb" className="mb-5">
          <ol className="flex flex-wrap items-center gap-2 text-xs sm:text-sm font-semibold text-slate-500">
            <li>
              <a href="/" onClick={(e) => handleSpaLink(e, 'home', '/')} className="hover:text-[#0C1A69] transition-colors">
                Beranda
              </a>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <a href="/jurnal-guru" onClick={(e) => handleSpaLink(e, 'blog', '/jurnal-guru')} className="hover:text-[#0C1A69] transition-colors">
                Jurnal Guru
              </a>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-[#0C1A69] font-bold">
              Game Edukasi IFP
            </li>
          </ol>
        </nav>

        <header className="bg-white rounded-3xl p-6 md:p-10 shadow-sm border border-slate-200/80 mb-8">
          <div className="flex flex-wrap items-center gap-2 mb-4">
            <span className="inline-block bg-blue-100 text-[#0C1A69] px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider">
              Panduan Utama Jurnal Guru
            </span>
            <span className="inline-block bg-emerald-50 text-emerald-800 px-3 py-1 rounded-full text-xs font-bold border border-emerald-200">
              IFP · PID · Smartboard Kelas
            </span>
          </div>

          <h1 className="text-3xl md:text-5xl font-black text-[#0C1A69] tracking-tight leading-[1.15] mb-5">
            Game Edukasi IFP untuk Papan Interaktif Digital: Panduan Lengkap bagi Guru
          </h1>

          <p className="text-base md:text-lg text-slate-700 leading-relaxed font-medium mb-6">
            Panduan praktis bagi guru PAUD, TK, SD, SMP, hingga SMA untuk memilih, mengoperasikan, dan mengintegrasikan{' '}
            <strong>game edukasi IFP</strong> pada <strong>Papan Interaktif Digital (PID)</strong>,{' '}
            <em>Interactive Flat Panel</em>, maupun <em>smartboard</em> kelas secara terstruktur—tanpa instalasi rumit dan tanpa login wajib.
          </p>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-slate-100 text-xs sm:text-sm text-slate-600">
            <div>
              <strong className="text-[#0C1A69]">Penulis:</strong> Deni Ranoptri, S.Pd., M.Pd. · Pendidik &amp; Pengembang MANDAI (Papan Interaktif)
            </div>
            <div>
              <span className="font-semibold">Semboyan:</span> <em>&ldquo;Dari Banua, Menginspirasi Dunia.&rdquo;</em>
            </div>
          </div>
        </header>

        <div className="bg-white rounded-3xl p-6 md:p-10 shadow-sm border border-slate-200/80 space-y-10 leading-relaxed text-slate-700">
          {/* RINGKASAN NAVIGASI CEPAT */}
          <nav aria-label="Daftar Isi Panduan" className="bg-blue-50/70 rounded-2xl p-5 border border-blue-100">
            <h2 className="text-base font-black text-[#0C1A69] mb-3 uppercase tracking-wide">Daftar Isi Panduan</h2>
            <ol className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm font-semibold text-blue-900 list-decimal pl-5">
              <li><a href="#istilah-perangkat" className="hover:underline">Mengenal IFP, PID, Smartboard &amp; Papan Interaktif</a></li>
              <li><a href="#kriteria-game-ifp" className="hover:underline">Ciri Game Edukasi yang Efektif di Layar Besar</a></li>
              <li><a href="#mode-bermain" className="hover:underline">Perbedaan Mode Bermain: Solo, Giliran &amp; Multi-Pemain Lokal</a></li>
              <li><a href="#peta-game-mandai" className="hover:underline">Peta Rekomendasi Game MANDAI per Jenjang &amp; Mapel</a></li>
              <li><a href="#sorotan-bawal-junior" className="hover:underline">Sorotan PAUD &amp; TK: BAWAL JUNIOR</a></li>
              <li><a href="#skenario-kelas" className="hover:underline">Skenario Praktis 5–15 Menit di Kelas</a></li>
              <li><a href="#faq-ifp" className="hover:underline">Pertanyaan yang Sering Diajukan Guru (FAQ)</a></li>
            </ol>
          </nav>

          {/* SECTION 1 */}
          <section id="istilah-perangkat" className="scroll-mt-24 space-y-4">
            <h2 className="text-2xl md:text-3xl font-black text-[#0C1A69]">
              1. Mengenal IFP, Papan Interaktif Digital (PID), Smartboard, dan Layar Sentuh Kelas
            </h2>
            <p>
              Di ruang kelas Indonesia dan sekolah internasional, istilah perangkat layar sentuh kelas cukup beragam.
              Memahami perbedaannya membantu guru memilih aktivitas dan browser yang tepat sebelum pelajaran dimulai:
            </p>
            <div className="overflow-x-auto rounded-2xl border border-slate-200">
              <table className="w-full text-left text-sm border-collapse">
                <thead className="bg-slate-100 text-[#0C1A69]">
                  <tr>
                    <th className="p-3.5 font-black border-b border-slate-200">Istilah</th>
                    <th className="p-3.5 font-black border-b border-slate-200">Penjelasan Teknis Ringkas</th>
                    <th className="p-3.5 font-black border-b border-slate-200">Implikasi bagi Guru</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  <tr>
                    <td className="p-3.5 font-bold text-[#0C1A69]">Interactive Flat Panel (IFP / IFPD)</td>
                    <td className="p-3.5">Layar panel datar LED/LCD layar sentuh berukuran besar (umumnya 65&Prime;–86&Prime;) dengan sistem operasi terintegrasi atau tersambung ke laptop/OPS.</td>
                    <td className="p-3.5">Tampilan tajam tanpa bayangan proyektor; ideal untuk klik, seret (drag), dan sentuhan langsung di depan kelas.</td>
                  </tr>
                  <tr>
                    <td className="p-3.5 font-bold text-[#0C1A69]">Papan Interaktif Digital (PID)</td>
                    <td className="p-3.5">Istilah umum berbahasa Indonesia yang merujuk pada papan tulis digital layar sentuh di ruang kelas, termasuk perangkat IFP.</td>
                    <td className="p-3.5">Sering dipakai guru saat mencari game atau media interaktif berbasis browser yang siap pakai di kelas.</td>
                  </tr>
                  <tr>
                    <td className="p-3.5 font-bold text-[#0C1A69]">Interactive Whiteboard (IWB) &amp; Smartboard</td>
                    <td className="p-3.5">Secara historis merujuk pada papan sensor yang memantulkan gambar proyektor, namun kini banyak guru juga menyebut layar sentuh panel datar sebagai &ldquo;smartboard&rdquo;.</td>
                    <td className="p-3.5">Pastikan browser terbaru terpasang dan kalibrasi sentuhan berfungsi agar tombol game mudah dijangkau siswa.</td>
                  </tr>
                  <tr>
                    <td className="p-3.5 font-bold text-[#0C1A69]">Laptop + Proyektor / Tablet</td>
                    <td className="p-3.5">Alternatif ruang kelas tanpa layar sentuh besar; guru atau perwakilan siswa mengoperasikan game lewat tetikus (mouse), papan ketik, atau layar sentuh tablet.</td>
                    <td className="p-3.5">Tetap efektif untuk kuis klasikal, permainan giliran, dan diskusi bersama satu kelas.</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="bg-amber-50/80 border border-amber-200 rounded-2xl p-4 text-sm text-amber-950">
              <strong>Catatan Transparansi &amp; Independensi:</strong> Papan Interaktif (MANDAI) adalah portal media pembelajaran independen yang dikembangkan oleh pendidik, bukan produk resmi dan <strong>tidak berafiliasi</strong> dengan produsen perangkat keras mana pun seperti SMART Technologies, BenQ, ViewSonic, maupun Promethean. Karena setiap perangkat memiliki versi browser, sistem operasi, dan sensor sentuh berbeda, dukungan tampilan serta respons <em>multi-touch</em> bergantung pada spesifikasi browser dan perangkat yang digunakan di sekolah.
            </div>
          </section>

          {/* SECTION 2 */}
          <section id="kriteria-game-ifp" className="scroll-mt-24 space-y-4">
            <h2 className="text-2xl md:text-3xl font-black text-[#0C1A69]">
              2. Ciri Game Edukasi yang Efektif di Layar Besar IFP
            </h2>
            <p>
              Tidak semua permainan web otomatis nyaman dipakai di depan 25–35 siswa. Saat memilih{' '}
              <a href="/game-edukasi-ifp" onClick={(e) => handleSpaLink(e, 'hubIfp', '/game-edukasi-ifp')} className="text-blue-700 font-bold underline hover:text-blue-900">
                koleksi game edukasi IFP
              </a>
              , perhatikan lima kriteria praktis berikut:
            </p>
            <ul className="list-disc pl-6 space-y-2.5">
              <li><strong>Target Sentuh Besar &amp; Kontras Jelas:</strong> Tombol dan angka mudah terbaca dari bangku paling belakang dan nyaman ditekan jari siswa PAUD hingga SMA.</li>
              <li><strong>Akses Cepat via Browser Tanpa Login Wajib:</strong> Guru tidak kehilangan 10 menit jam pelajaran hanya untuk membuat akun siswa atau memasang aplikasi tambahan.</li>
              <li><strong>Durasi Ronde Fleksibel (3–10 Menit):</strong> Mudah disisipkan sebagai pemanasan awal, <em>ice breaking</em> tengah pelajaran, atau evaluasi penutup.</li>
              <li><strong>Tujuan Belajar Spesifik:</strong> Setiap aktivitas terhubung langsung ke latihan numerasi, literasi, bahasa Inggris, sains, logika, atau refleksi konsep.</li>
              <li><strong>Kendali Guru yang Jelas:</strong> Guru dapat mengatur giliran, memilih jenjang atau tingkat kesulitan, serta menghentikan sesi tepat waktu.</li>
            </ul>
          </section>

          {/* SECTION 3 */}
          <section id="mode-bermain" className="scroll-mt-24 space-y-4">
            <h2 className="text-2xl md:text-3xl font-black text-[#0C1A69]">
              3. Memahami Mode Bermain: Simultan Lokal, Giliran, Tim, dan Daring
            </h2>
            <p>
              Salah satu kekeliruan yang sering terjadi adalah menganggap semua game papan interaktif otomatis mendukung sentuhan banyak tangan bersamaan. Di katalog MANDAI, setiap game memiliki karakter interaksi yang transparan:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-slate-50 rounded-2xl p-5 border border-slate-200">
                <h3 className="font-black text-[#0C1A69] text-base mb-2">1. Multi-Pemain Lokal di Satu Layar</h3>
                <p className="text-sm">
                  Siswa berdiri bersebelahan di depan IFP dalam mode terverifikasi seperti <strong>SOLO, DUEL, TRIO, atau SQUAD</strong> sesuai dukungan masing-masing game—misalnya{' '}
                  <a href="/game/bawal-junior" onClick={(e) => handleSpaLink(e, 'gameDetail', '/game/bawal-junior')} className="text-blue-700 font-bold underline">BAWAL JUNIOR</a> (SOLO/DUEL/TRIO/SQUAD),{' '}
                  <a href="/game/tarik-tambang" onClick={(e) => handleSpaLink(e, 'gameDetail', '/game/tarik-tambang')} className="text-blue-700 font-bold underline">TARIK TAMBANG</a> (SOLO/DUEL/SQUAD), atau{' '}
                  <a href="/game/gebuk-guling-matematika" onClick={(e) => handleSpaLink(e, 'gameDetail', '/game/gebuk-guling-matematika')} className="text-blue-700 font-bold underline">GEBUK GULING MATEMATIKA</a> (duel 2 pemain).
                </p>
              </div>
              <div className="bg-slate-50 rounded-2xl p-5 border border-slate-200">
                <h3 className="font-black text-[#0C1A69] text-base mb-2">2. Bermain Bergiliran (Turn-Based)</h3>
                <p className="text-sm">
                  Sangat cocok untuk puzzle logika dan analisis bersama seperti{' '}
                  <a href="/game/color-link-junior" onClick={(e) => handleSpaLink(e, 'gameDetail', '/game/color-link-junior')} className="text-blue-700 font-bold underline">Color Link Junior</a>,{' '}
                  <a href="/game/water-hero-junior" onClick={(e) => handleSpaLink(e, 'gameDetail', '/game/water-hero-junior')} className="text-blue-700 font-bold underline">WATER HERO JUNIOR</a>, dan{' '}
                  <a href="/game/sciencelink" onClick={(e) => handleSpaLink(e, 'gameDetail', '/game/sciencelink')} className="text-blue-700 font-bold underline">SCIENCELINK</a>. Satu siswa menyentuh layar sementara teman sekelas memberi alasan atau strategi.
                </p>
              </div>
              <div className="bg-slate-50 rounded-2xl p-5 border border-slate-200">
                <h3 className="font-black text-[#0C1A69] text-base mb-2">3. Kompetisi &amp; Kolaborasi Kelompok</h3>
                <p className="text-sm">
                  Kelas dibagi menjadi 2–4 kelompok. Perwakilan maju bergantian untuk menyelesaikan soal literasi di{' '}
                  <a href="/game/kata-gol" onClick={(e) => handleSpaLink(e, 'gameDetail', '/game/kata-gol')} className="text-blue-700 font-bold underline">KATA GOL!</a> atau memetakan ide pada kanvas{' '}
                  <a href="/game/nusaboard" onClick={(e) => handleSpaLink(e, 'gameDetail', '/game/nusaboard')} className="text-blue-700 font-bold underline">NusaBoard</a>.
                </p>
              </div>
              <div className="bg-slate-50 rounded-2xl p-5 border border-slate-200">
                <h3 className="font-black text-[#0C1A69] text-base mb-2">4. Catatan tentang Multiplayer Daring (Online)</h3>
                <p className="text-sm">
                  Berbeda dari platform kuis berbasis ruangan daring yang mewajibkan setiap siswa membawa gawai sendiri, MANDAI berfokus pada <strong>aktivitas lokal di satu layar kelas</strong> agar seluruh perhatian siswa terpusat di depan kelas tanpa distraksi gawai pribadi.
                </p>
              </div>
            </div>
          </section>

          {/* SECTION 4 */}
          <section id="peta-game-mandai" className="scroll-mt-24 space-y-4">
            <h2 className="text-2xl md:text-3xl font-black text-[#0C1A69]">
              4. Peta Rekomendasi Game Edukasi MANDAI Berdasarkan Jenjang &amp; Mata Pelajaran
            </h2>
            <p>
              Seluruh 50 judul di katalog MANDAI kini terdokumentasi dalam Bahasa Indonesia dan Bahasa Inggris. Berikut pemetaan cepat untuk membantu guru memilih game yang sesuai dengan rencana mengajar:
            </p>
            <div className="overflow-x-auto rounded-2xl border border-slate-200">
              <table className="w-full text-left text-sm border-collapse">
                <thead className="bg-slate-100 text-[#0C1A69]">
                  <tr>
                    <th className="p-3.5 font-black border-b border-slate-200">Klaster / Mapel</th>
                    <th className="p-3.5 font-black border-b border-slate-200">Contoh Game Terverifikasi</th>
                    <th className="p-3.5 font-black border-b border-slate-200">Jenjang &amp; Fokus Belajar</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  <tr>
                    <td className="p-3.5 font-bold text-[#0C1A69]">PAUD, TK &amp; SD Awal</td>
                    <td className="p-3.5 space-x-2">
                      <a href="/game/bawal-junior" onClick={(e) => handleSpaLink(e, 'gameDetail', '/game/bawal-junior')} className="text-blue-700 font-bold underline">BAWAL JUNIOR</a>,{' '}
                      <a href="/game/chicken-race-junior" onClick={(e) => handleSpaLink(e, 'gameDetail', '/game/chicken-race-junior')} className="text-blue-700 font-bold underline">CHICKEN RACE JUNIOR</a>,{' '}
                      <a href="/game/water-hero-junior" onClick={(e) => handleSpaLink(e, 'gameDetail', '/game/water-hero-junior')} className="text-blue-700 font-bold underline">WATER HERO JUNIOR</a>
                    </td>
                    <td className="p-3.5">Pengenalan huruf, angka, warna, bentuk, ketangkasan visual, dan logika awal. Lihat juga <a href="/game-edukasi-anak" onClick={(e) => handleSpaLink(e, 'hubKids', '/game-edukasi-anak')} className="text-blue-700 font-bold underline">20 Game Edukasi Anak</a>.</td>
                  </tr>
                  <tr>
                    <td className="p-3.5 font-bold text-[#0C1A69]">Matematika &amp; Numerasi</td>
                    <td className="p-3.5">
                      <a href="/game/gebuk-guling-matematika" onClick={(e) => handleSpaLink(e, 'gameDetail', '/game/gebuk-guling-matematika')} className="text-blue-700 font-bold underline">GEBUK GULING MATEMATIKA</a>,{' '}
                      <a href="/game/wonder-math-arena" onClick={(e) => handleSpaLink(e, 'gameDetail', '/game/wonder-math-arena')} className="text-blue-700 font-bold underline">Wonder Math Arena</a>,{' '}
                      <a href="/game/martabak-pecahan" onClick={(e) => handleSpaLink(e, 'gameDetail', '/game/martabak-pecahan')} className="text-blue-700 font-bold underline">Martabak Pecahan</a>
                    </td>
                    <td className="p-3.5">Operasi hitung dasar, pecahan visual, dan kelancaran berhitung mental untuk SD hingga SMP.</td>
                  </tr>
                  <tr>
                    <td className="p-3.5 font-bold text-[#0C1A69]">Literasi &amp; Bahasa Inggris</td>
                    <td className="p-3.5">
                      <a href="/game/kata-gol" onClick={(e) => handleSpaLink(e, 'gameDetail', '/game/kata-gol')} className="text-blue-700 font-bold underline">KATA GOL!</a>,{' '}
                      <a href="/game/bee-english-arena" onClick={(e) => handleSpaLink(e, 'gameDetail', '/game/bee-english-arena')} className="text-blue-700 font-bold underline">BEE ENGLISH ARENA</a>
                    </td>
                    <td className="p-3.5">Menyusun kalimat Bahasa Indonesia, kosakata Bahasa Inggris, dan latihan struktur bahasa secara visual.</td>
                  </tr>
                  <tr>
                    <td className="p-3.5 font-bold text-[#0C1A69]">Sains, Logika &amp; Kanvas</td>
                    <td className="p-3.5">
                      <a href="/game/sciencelink" onClick={(e) => handleSpaLink(e, 'gameDetail', '/game/sciencelink')} className="text-blue-700 font-bold underline">SCIENCELINK</a>,{' '}
                      <a href="/game/color-link-junior" onClick={(e) => handleSpaLink(e, 'gameDetail', '/game/color-link-junior')} className="text-blue-700 font-bold underline">Color Link Junior</a>,{' '}
                      <a href="/game/nusaboard" onClick={(e) => handleSpaLink(e, 'gameDetail', '/game/nusaboard')} className="text-blue-700 font-bold underline">NusaBoard</a>
                    </td>
                    <td className="p-3.5">Klasifikasi sains, pemecahan masalah spasial, dan peta pikiran kolaboratif. Lihat <a href="/game-logika" onClick={(e) => handleSpaLink(e, 'hubLogic', '/game-logika')} className="text-blue-700 font-bold underline">Koleksi Game Logika</a>.</td>
                  </tr>
                  <tr>
                    <td className="p-3.5 font-bold text-[#0C1A69]">Multimapel &amp; Ice Breaking</td>
                    <td className="p-3.5">
                      <a href="/game/tarik-tambang" onClick={(e) => handleSpaLink(e, 'gameDetail', '/game/tarik-tambang')} className="text-blue-700 font-bold underline">TARIK TAMBANG</a>,{' '}
                      <a href="/game/adu-tarik-dino" onClick={(e) => handleSpaLink(e, 'gameDetail', '/game/adu-tarik-dino')} className="text-blue-700 font-bold underline">Tarik Dino</a>,{' '}
                      <a href="/game/banua-fruit-blast" onClick={(e) => handleSpaLink(e, 'gameDetail', '/game/banua-fruit-blast')} className="text-blue-700 font-bold underline">Banua Fruit Blast</a>
                    </td>
                    <td className="p-3.5">Kuis lintas mata pelajaran SD–SMP, pemanasan 5 menit, dan aktivitas tim sportif di layar sentuh.</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* SECTION 5: BAWAL JUNIOR SPOTLIGHT */}
          <section id="sorotan-bawal-junior" className="scroll-mt-24 bg-gradient-to-br from-sky-50 to-cyan-50 rounded-3xl p-6 md:p-8 border-2 border-sky-200 space-y-4">
            <div className="inline-block bg-sky-700 text-white px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider">
              Sorotan Produk PAUD &amp; TK (Produk #50)
            </div>
            <h2 className="text-2xl md:text-3xl font-black text-[#0C1A69]">
              5. BAWAL JUNIOR: Petualangan Sungai Ajaib untuk PAUD, TK &amp; Kelas Awal
            </h2>
            <p>
              <strong>BAWAL JUNIOR</strong> dirancang khusus bagi anak usia <strong>3–7 tahun</strong> melalui <strong>3 tingkat usia</strong> dan{' '}
              <strong>8 dunia bertema sungai</strong> yang melatih pengenalan warna, bentuk, angka, huruf, serta koordinasi sentuhan. Game ini mendukung mode lokal{' '}
              <strong>SOLO, DUEL, TRIO, dan SQUAD</strong> pada satu layar besar tanpa memerlukan login.
            </p>
            <p>
              Salah satu keunggulan khas BAWAL JUNIOR adalah dukungan <strong>15 bahasa pilihan di dalam game</strong> (antarmuka &amp; suara). Perlu dibedakan secara jelas: portal Papan Interaktif sendiri dipublikasikan dalam <strong>2 bahasa antarmuka (Bahasa Indonesia dan Bahasa Inggris)</strong>, sedangkan 15 pilihan bahasa tersebut tersedia secara spesifik di dalam aplikasi game BAWAL JUNIOR.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href="/game/bawal-junior"
                onClick={(e) => handleSpaLink(e, 'gameDetail', '/game/bawal-junior')}
                className="inline-flex items-center px-5 py-2.5 rounded-xl bg-[#0C1A69] text-white font-black text-sm hover:bg-blue-800 transition-colors"
              >
                Pelajari Profil BAWAL JUNIOR &rarr;
              </a>
              <a
                href="/panduan/memilih-game-edukasi-anak"
                onClick={(e) => handleSpaLink(e, 'guideKids', '/panduan/memilih-game-edukasi-anak')}
                className="inline-flex items-center px-5 py-2.5 rounded-xl bg-white text-[#0C1A69] font-bold text-sm border border-sky-300 hover:bg-sky-50 transition-colors"
              >
                Panduan Memilih Game Anak (PAUD/TK)
              </a>
            </div>
          </section>

          {/* SECTION 6 */}
          <section id="skenario-kelas" className="scroll-mt-24 space-y-4">
            <h2 className="text-2xl md:text-3xl font-black text-[#0C1A69]">
              6. Skenario Penerapan Praktis 5–15 Menit di Ruang Kelas
            </h2>
            <div className="space-y-4">
              <div className="bg-slate-50 rounded-2xl p-5 border border-slate-200">
                <h3 className="font-black text-lg text-[#0C1A69] mb-1">A. Pemanasan 5 Menit (Opening Warm-Up)</h3>
                <p className="text-sm">
                  Buka pelajaran dengan 1 ronde singkat <strong>Banua Fruit Blast</strong> atau <strong>KATA GOL!</strong> di IFP. Dua perwakilan maju ke papan sementara teman sekelas memberi dukungan verbal sebelum guru masuk ke materi inti.
                </p>
              </div>
              <div className="bg-slate-50 rounded-2xl p-5 border border-slate-200">
                <h3 className="font-black text-lg text-[#0C1A69] mb-1">B. Asesmen Formatif Tengah Sesi</h3>
                <p className="text-sm">
                  Setelah menjelaskan konsep operasi hitung atau sains, jalankan 3–5 soal pada <strong>GEBUK GULING MATEMATIKA</strong> (dengan Bank Soal Guru Excel/CSV) atau <strong>SCIENCELINK</strong>. Amati bagian mana yang paling sering keliru, lalu bahas segera bersama kelas. Pelajari juga artikel{' '}
                  <a href="/jurnal-guru/asesmen-formatif-menggunakan-ifp-di-kelas" onClick={(e) => handleSpaLink(e, 'articleAssessmentIfp', '/jurnal-guru/asesmen-formatif-menggunakan-ifp-di-kelas')} className="text-blue-700 font-bold underline">
                    Asesmen Formatif Menggunakan IFP di Kelas
                  </a>.
                </p>
              </div>
              <div className="bg-slate-50 rounded-2xl p-5 border border-slate-200">
                <h3 className="font-black text-lg text-[#0C1A69] mb-1">C. Rotasi Kelompok PAUD &amp; SD Awal</h3>
                <p className="text-sm">
                  Untuk kelas berisi 20–30 anak, atur rotasi 4 siswa sekaligus di depan layar pada mode SQUAD <strong>BAWAL JUNIOR</strong> selama 3 menit per kelompok sambil kelompok lain beraktivitas di meja kerja. Panduan lengkap manajemen giliran dapat dibaca di{' '}
                  <a href="/jurnal-guru/blended-learning-station-rotation-menggunakan-ifp" onClick={(e) => handleSpaLink(e, 'articleStationRotationIfp', '/jurnal-guru/blended-learning-station-rotation-menggunakan-ifp')} className="text-blue-700 font-bold underline">
                    Model Station Rotation Menggunakan IFP
                  </a>.
                </p>
              </div>
            </div>
          </section>

          {/* SECTION 7: FAQ */}
          <section id="faq-ifp" className="scroll-mt-24 space-y-4">
            <h2 className="text-2xl md:text-3xl font-black text-[#0C1A69]">
              7. Pertanyaan yang Sering Diajukan Guru (FAQ)
            </h2>
            <div className="space-y-4">
              <div className="bg-slate-50 rounded-2xl p-5 border border-slate-200">
                <h3 className="font-black text-[#0C1A69] mb-1.5">Apa perbedaan IFP, Papan Interaktif Digital (PID), dan smartboard proyektor?</h3>
                <p className="text-sm">
                  IFP atau Papan Interaktif Digital (PID) adalah layar panel datar LED layar sentuh terpadu tanpa proyektor eksternal, sedangkan smartboard proyektor lama memakai proyektor dan papan sensor terpisah. Di sekolah Indonesia, istilah IFP, PID, smartboard, dan papan tulis interaktif sering dipakai bergantian untuk layar sentuh kelas.
                </p>
              </div>
              <div className="bg-slate-50 rounded-2xl p-5 border border-slate-200">
                <h3 className="font-black text-[#0C1A69] mb-1.5">Apakah semua game IFP di MANDAI mendukung multi-pemain simultan di satu layar?</h3>
                <p className="text-sm">
                  Tidak semua game memiliki mode simultan. Sebagian game mendukung mode lokal 2 hingga 4 pemain di satu layar seperti BAWAL JUNIOR (SOLO/DUEL/TRIO/SQUAD), TARIK TAMBANG (SOLO/DUEL/SQUAD), dan GEBUK GULING MATEMATIKA (duel 2 pemain), sedangkan game lainnya dirancang untuk bermain bergiliran atau diskusi klasikal.
                </p>
              </div>
              <div className="bg-slate-50 rounded-2xl p-5 border border-slate-200">
                <h3 className="font-black text-[#0C1A69] mb-1.5">Apakah game di Papan Interaktif gratis dan memerlukan instalasi aplikasi?</h3>
                <p className="text-sm">
                  Seluruh game edukasi MANDAI berjalan langsung di browser web modern tanpa instalasi aplikasi dan dapat diakses gratis tanpa login wajib, bergantung pada dukungan browser dan koneksi internet di perangkat sekolah.
                </p>
              </div>
              <div className="bg-slate-50 rounded-2xl p-5 border border-slate-200">
                <h3 className="font-black text-[#0C1A69] mb-1.5">Apakah Papan Interaktif berafiliasi dengan produsen perangkat IFP tertentu?</h3>
                <p className="text-sm">
                  Tidak. Papan Interaktif (MANDAI) adalah inisiatif media pembelajaran independen karya pendidik Deni Ranoptri, S.Pd., M.Pd., dan tidak berafiliasi dengan produsen perangkat keras mana pun seperti SMART Technologies, BenQ, ViewSonic, atau Promethean.
                </p>
              </div>
            </div>
          </section>

          {/* SECTION 9: TECHNICAL & ACCESSIBILITY CHECKLIST */}
          <section className="space-y-4">
            <h2 className="text-2xl md:text-3xl font-black text-[#0C1A69]">
              9. Checklist Persiapan Teknis, Kalibrasi Sentuhan &amp; Aksesibilitas Kelas
            </h2>
            <p>
              Sebelum memulai sesi game edukasi IFP di depan kelas, pemeriksaan singkat selama dua menit membantu mencegah hambatan teknis yang kerap memutus fokus siswa. Karena lingkungan sekolah memiliki variasi sistem operasi panel (Android bawaan, Windows OPS, atau laptop terhubung via HDMI dan USB Touch), guru sebaiknya menerapkan lima langkah pengecekan berikut sebelum bel masuk:
            </p>
            <ol className="list-decimal pl-6 space-y-2.5">
              <li>
                <strong>Gunakan browser modern berlayar penuh (F11 / Fullscreen):</strong> Jalankan halaman game melalui Chrome, Edge, atau browser modern pada panel dalam mode layar penuh agar bilah alamat tidak tersentuh secara tidak sengaja oleh siswa di baris depan.
              </li>
              <li>
                <strong>Uji respons sentuhan di sudut dan bagian bawah layar:</strong> Pada sebagian papan tulis interaktif berbasis proyektor atau layar besar 65–86 inci, posisi siswa PAUD dan SD kelas awal lebih mudah menjangkau area tengah hingga bawah. Pastikan tombol mulai serta zona jawaban berada pada jangkauan tinggi badan siswa tanpa perlu melompat atau berdiri di kursi.
              </li>
              <li>
                <strong>Verifikasi perilaku multi-touch sebelum mode DUEL/TRIO/SQUAD:</strong> Jika sekolah menggunakan panel yang hanya mendukung sentuhan bergiliran pada browser tertentu, alihkan sesi menjadi rotasi tim bergiliran agar permainan tetap adil dan lancar.
              </li>
              <li>
                <strong>Sesuaikan audio, pencahayaan, dan keterbacaan visual:</strong> Atur volume pengeras suara kelas agar narasi suara (misalnya pada BAWAL JUNIOR dan Chicken Race Junior) terdengar jelas hingga bangku belakang, dan redupkan silau jendela bila kontras layar berkurang.
              </li>
              <li>
                <strong>Siapkan rencana cadangan cepat:</strong> Bila koneksi internet ruang kelas melambat, buka tab game yang akan dipakai lebih awal sebelum pelajaran dimulai dan pastikan tidak ada akun atau login yang harus diisi di depan siswa.
              </li>
            </ol>
          </section>

          {/* RELATED LINKS */}
          <section className="pt-6 border-t border-slate-200">
            <h2 className="text-xl font-black text-[#0C1A69] mb-4">Jelajahi Koleksi &amp; Panduan Terkait</h2>
            <nav aria-label="Tautan Terkait Panduan Game IFP" className="flex flex-wrap gap-3">
              <a href="/game-edukasi-ifp" onClick={(e) => handleSpaLink(e, 'hubIfp', '/game-edukasi-ifp')} className="inline-flex items-center px-4 py-2.5 rounded-xl bg-blue-50 text-[#0C1A69] font-bold text-sm border border-blue-200 hover:bg-blue-100">
                Koleksi Game Edukasi IFP
              </a>
              <a href="/panduan/penggunaan-ifp-papan-interaktif-digital" onClick={(e) => handleSpaLink(e, 'guideIfp', '/panduan/penggunaan-ifp-papan-interaktif-digital')} className="inline-flex items-center px-4 py-2.5 rounded-xl bg-blue-50 text-[#0C1A69] font-bold text-sm border border-blue-200 hover:bg-blue-100">
                Panduan Penggunaan IFP di Kelas
              </a>
              <a href="/game-edukasi-anak" onClick={(e) => handleSpaLink(e, 'hubKids', '/game-edukasi-anak')} className="inline-flex items-center px-4 py-2.5 rounded-xl bg-blue-50 text-[#0C1A69] font-bold text-sm border border-blue-200 hover:bg-blue-100">
                Koleksi Game Edukasi Anak (PAUD/TK)
              </a>
              <a href="/game-logika" onClick={(e) => handleSpaLink(e, 'hubLogic', '/game-logika')} className="inline-flex items-center px-4 py-2.5 rounded-xl bg-blue-50 text-[#0C1A69] font-bold text-sm border border-blue-200 hover:bg-blue-100">
                Koleksi Game Logika
              </a>
              <a href="/en/journal/interactive-whiteboard-games" onClick={(e) => handleSpaLink(e, 'articleInteractiveWhiteboardGamesEn', '/en/journal/interactive-whiteboard-games')} className="inline-flex items-center px-4 py-2.5 rounded-xl bg-slate-100 text-[#0C1A69] font-bold text-sm border border-slate-300 hover:bg-slate-200">
                Read English Version: Interactive Whiteboard Games Guide
              </a>
            </nav>
          </section>
        </div>
      </article>
    </div>
  );
};

export default ArticleGameIfpId;
