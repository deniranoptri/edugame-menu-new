import React, { useEffect } from 'react';
import { applySEOMetadata } from '../seo';
import { AlternateRouteResolution } from '../localeEngine';
import LanguageSwitcher from './LanguageSwitcher';

interface AboutUsProps {
  locale?: 'id' | 'en';
  onBack?: () => void;
  navigateTo?: (view: any, path: string) => void;
  onSwitchLocale?: (resolution: AlternateRouteResolution) => void;
}

const AboutUs: React.FC<AboutUsProps> = ({
  locale = 'id',
  onBack,
  navigateTo,
  onSwitchLocale,
}) => {
  const isEn = locale === 'en';

  useEffect(() => {
    const ORIGIN = 'https://papaninteraktif.com';
    const idPath = '/about';
    const enPath = '/en/about';
    const canonical = ORIGIN + (isEn ? enPath : idPath);
    const title = isEn
      ? 'About MANDAI / Papan Interaktif — Educator-Built Classroom Games'
      : 'Tentang Kami - Profil Pengembang | Papan Interaktif';
    const description = isEn
      ? 'Learn about MANDAI (Papan Interaktif), an educator-created platform of 50 free browser-based educational games for interactive whiteboards, IFPs, and classroom displays by Deni Ranoptri, S.Pd., M.Pd.'
      : 'Papan Interaktif (MANDAI) adalah platform game edukasi interaktif untuk IFP, papan interaktif, dan PAUD–SMA yang dikembangkan oleh pendidik Deni Ranoptri, S.Pd., M.Pd.';

    applySEOMetadata({
      lang: locale,
      title,
      description,
      canonical,
      hreflangs: [
        { lang: 'id', href: ORIGIN + idPath },
        { lang: 'en', href: ORIGIN + enPath },
        { lang: 'x-default', href: ORIGIN + idPath },
      ],
      openGraph: {
        title,
        description,
        type: 'website',
        url: canonical,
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
            '@type': 'AboutPage',
            '@id': canonical,
            url: canonical,
            name: title,
            description,
            inLanguage: locale,
            isPartOf: { '@id': `${ORIGIN}/#website` },
            mainEntity: { '@id': `${ORIGIN}/#organization` },
            about: [
              { '@id': `${ORIGIN}/#organization` },
              { '@id': `${ORIGIN}/#founder` },
              { '@id': `${ORIGIN}/#brand-mandai` },
            ],
            breadcrumb: { '@id': `${canonical}#breadcrumb` },
          },
          {
            '@type': 'BreadcrumbList',
            '@id': `${canonical}#breadcrumb`,
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: isEn ? 'Home' : 'Beranda', item: ORIGIN + (isEn ? '/en/' : '/') },
              { '@type': 'ListItem', position: 2, name: isEn ? 'About Us' : 'Tentang Kami', item: canonical },
            ],
          },
        ],
      },
    });
  }, [locale, isEn]);

  const handleSpa = (e: React.MouseEvent<HTMLAnchorElement>, view: string, path: string) => {
    if (!navigateTo || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    navigateTo(view, path);
  };

  return (
    <div className="min-h-screen bg-[#DDEBF8] text-[#0C1A69] font-sans flex items-center justify-center p-4">
      <main className="max-w-4xl w-full bg-white/90 backdrop-blur-sm p-6 md:p-12 rounded-3xl shadow-xl border border-white/50 text-center my-8">
        <div className="flex items-center justify-between gap-3 mb-6">
          <a
            href={isEn ? '/en/' : '/'}
            onClick={(e) => {
              if (onBack) {
                e.preventDefault();
                onBack();
              } else {
                handleSpa(e, 'home', isEn ? '/en/' : '/');
              }
            }}
            className="inline-flex items-center gap-2 text-[#0C1A69] font-black hover:text-blue-600 transition-colors bg-blue-50 hover:bg-blue-100 px-4 py-2 rounded-xl text-sm min-h-[44px]"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
              <line x1="19" y1="12" x2="5" y2="12" />
              <polyline points="12 19 5 12 12 5" />
            </svg>
            {isEn ? 'Back' : 'Kembali'}
          </a>
          <LanguageSwitcher
            currentLocale={locale}
            currentPath={isEn ? '/en/about' : '/about'}
            onSelectLocale={(res) => {
              if (onSwitchLocale) {
                onSwitchLocale(res);
              } else if (navigateTo) {
                navigateTo(res.view, res.path);
              }
            }}
          />
        </div>

        <h1 className="text-3xl md:text-4xl font-black mb-2">
          {isEn ? 'About MANDAI / Papan Interaktif' : 'Tentang MANDAI / Papan Interaktif'}
        </h1>
        <p className="text-[#0C1A69]/70 font-bold tracking-widest text-xs uppercase mb-8 pb-6 border-b-2 border-[#0C1A69]/10">
          {isEn ? 'From Borneo, Inspiring the World.' : 'Dari Banua, Menginspirasi Dunia.'}
        </p>

        <div className="space-y-8 text-sm md:text-base leading-relaxed opacity-95 text-left">
          {isEn ? (
            <>
              <article className="bg-[#E3F2FD]/50 p-6 rounded-2xl border border-[#0C1A69]/5 space-y-3">
                <h2 className="font-black text-xl text-[#0C1A69]">Educator-Built Classroom Games for Interactive Displays</h2>
                <p>
                  Welcome to <strong>MANDAI / Papan Interaktif</strong>—an independent, teacher-created digital learning platform offering 50 free browser-based educational games and interactive classroom tools for early childhood, elementary/primary, middle, and high school learners.
                </p>
                <p>
                  Built directly from classroom practice in South Kalimantan, Indonesia, MANDAI combines mathematics, literacy, science, logic, cultural learning, and early years play into lightweight HTML5 web applications. Teachers can launch activities directly in modern browsers on interactive whiteboards (IWB), Interactive Flat Panels (IFP/IFPD), smartboards, laptops, Chromebooks, tablets, and phones—with no app downloads or student logins required.
                </p>
                <p className="font-bold text-[#2563EB]">
                  &ldquo;From Borneo, Inspiring the World.&rdquo;
                </p>
              </article>

              <div className="p-6 bg-gradient-to-br from-white to-[#E3F2FD]/30 border-l-4 border-[#E45C63] rounded-r-2xl shadow-sm space-y-3">
                <h2 className="font-black text-lg text-[#0C1A69]">Creator Profile &amp; Educational Mission</h2>
                <p className="text-sm text-[#0C1A69]/85">
                  MANDAI / Papan Interaktif is independently created and maintained by Indonesian educator{' '}
                  <strong>Deni Ranoptri, S.Pd., M.Pd.</strong>, focusing on practical classroom pedagogy and accessible interactive media:
                </p>
                <ul className="list-none space-y-2 text-sm text-[#0C1A69]/90 font-medium">
                  <li className="flex items-start gap-2">
                    <span className="text-[#E45C63]">✔</span> Classroom educator and HTML5 interactive learning media developer based in Tabalong, South Kalimantan, Indonesia
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#E45C63]">✔</span> Creator of 50 browser-based classroom games covering early years (MANDAI Junior), numeracy, literacy, science, logic, and collaborative touchscreen play
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#E45C63]">✔</span> Author of the bilingual Teacher Journal documenting classroom-tested strategies for interactive flat panels and interactive whiteboards
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#E45C63]">✔</span> Independent educational initiative—not affiliated with or endorsed by hardware manufacturers or government agencies
                  </li>
                </ul>
              </div>
            </>
          ) : (
            <>
              <article className="bg-[#E3F2FD]/50 p-6 rounded-2xl border border-[#0C1A69]/5 space-y-3">
                <h2 className="font-black text-xl text-[#0C1A69]">Platform Game Edukasi Interaktif Karya Pendidik</h2>
                <p>
                  Selamat datang di <strong>MANDAI / Papan Interaktif</strong>! Kami adalah platform media pembelajaran digital independen yang menyediakan 50 game edukasi berbasis browser dan alat bantu kelas yang gratis, aman, dan ramah layar sentuh untuk jenjang PAUD/TK, SD, SMP, hingga SMA.
                </p>
                <p>
                  Dikembangkan langsung dari pengalaman nyata di ruang kelas, MANDAI memadukan latihan matematika, literasi, sains, logika, budaya Nusantara, dan permainan usia dini agar mudah dijalankan di browser modern pada Interactive Flat Panel (IFP), papan interaktif digital (PID), smartboard, Chromebook, laptop, tablet, maupun ponsel—tanpa instalasi aplikasi dan tanpa login siswa.
                </p>
                <p className="font-bold text-[#E45C63]">
                  &ldquo;Dari Banua, Menginspirasi Dunia.&rdquo;
                </p>
              </article>

              <div className="p-6 bg-gradient-to-br from-white to-[#E3F2FD]/30 border-l-4 border-[#E45C63] rounded-r-2xl shadow-sm space-y-3">
                <h2 className="font-black text-lg text-[#0C1A69]">Profil Pengembang &amp; Inovasi Pendidikan</h2>
                <p className="text-sm text-[#0C1A69]/85">
                  Papan Interaktif dikembangkan secara independen oleh praktisi pendidikan{' '}
                  <strong>Deni Ranoptri, S.Pd., M.Pd.</strong> yang aktif mendorong pemanfaatan media pembelajaran digital interaktif di kelas:
                </p>
                <ul className="list-none space-y-2 text-sm text-[#0C1A69]/90 font-medium">
                  <li className="flex items-start gap-2">
                    <span className="text-[#E45C63]">✔</span> Praktisi pendidikan &amp; pengembang media interaktif berbasis HTML5 asal Kabupaten Tabalong, Kalimantan Selatan
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#E45C63]">✔</span> Pengembang 50 game edukasi dan aplikasi papan interaktif untuk PAUD, SD, SMP, dan SMA
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#E45C63]">✔</span> Penulis Jurnal Guru tentang strategi pedagogis pemanfaatan Interactive Flat Panel (IFP) di ruang kelas
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#E45C63]">✔</span> Inisiatif pendidikan independen untuk mendukung <em>game-based learning</em> yang ramah guru dan siswa
                  </li>
                </ul>
              </div>
            </>
          )}
        </div>

        <div className="mt-10 flex flex-col md:flex-row justify-center items-center gap-4 border-t-2 border-[#0C1A69]/10 pt-8">
          <a
            href={isEn ? '/en/' : '/'}
            onClick={(e) => {
              if (onBack) {
                e.preventDefault();
                onBack();
              } else {
                handleSpa(e, 'home', isEn ? '/en/' : '/');
              }
            }}
            className="inline-flex items-center justify-center gap-2 min-h-[48px] px-8 py-3.5 bg-[#0C1A69] text-white font-black uppercase tracking-wider rounded-xl shadow-[0_10px_20px_-10px_rgba(12,26,105,0.5)] hover:scale-105 active:scale-95 transition-all no-underline"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clipRule="evenodd" />
            </svg>
            {isEn ? 'Back to Portal' : 'Kembali ke Beranda'}
          </a>

          <div className="flex flex-wrap justify-center gap-4 text-xs font-bold text-[#0C1A69]/70 uppercase tracking-wide mt-2 md:mt-0">
            <a href={isEn ? '/en/privacy-policy' : '/privacy-policy'} onClick={(e) => handleSpa(e, 'privacy', isEn ? '/en/privacy-policy' : '/privacy-policy')} className="hover:text-[#E45C63] transition-colors">
              {isEn ? 'Privacy Policy' : 'Kebijakan Privasi'}
            </a>
            <span>|</span>
            <a href={isEn ? '/en/contact' : '/contact'} onClick={(e) => handleSpa(e, 'contact', isEn ? '/en/contact' : '/contact')} className="hover:text-[#E45C63] transition-colors">
              {isEn ? 'Contact Us' : 'Hubungi Kami'}
            </a>
            <span>|</span>
            <a href={isEn ? '/en/journal/interactive-whiteboard-games' : '/jurnal-guru/game-ifp'} onClick={(e) => handleSpa(e, isEn ? 'articleInteractiveWhiteboardGamesEn' : 'articleGameIfpId', isEn ? '/en/journal/interactive-whiteboard-games' : '/jurnal-guru/game-ifp')} className="hover:text-[#E45C63] transition-colors">
              {isEn ? 'Interactive Whiteboard Guide' : 'Panduan Game IFP'}
            </a>
          </div>
        </div>
      </main>
    </div>
  );
};

export default AboutUs;