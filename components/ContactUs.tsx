import React, { useEffect } from 'react';
import { applySEOMetadata } from '../seo';
import { AlternateRouteResolution } from '../localeEngine';
import LanguageSwitcher from './LanguageSwitcher';

interface ContactUsProps {
  locale?: 'id' | 'en';
  onBack?: () => void;
  navigateTo?: (view: any, path: string) => void;
  onSwitchLocale?: (resolution: AlternateRouteResolution) => void;
}

const ContactUs: React.FC<ContactUsProps> = ({
  locale = 'id',
  onBack,
  navigateTo,
  onSwitchLocale,
}) => {
  const isEn = locale === 'en';

  useEffect(() => {
    const ORIGIN = 'https://papaninteraktif.com';
    const idPath = '/contact';
    const enPath = '/en/contact';
    const canonical = ORIGIN + (isEn ? enPath : idPath);
    const title = isEn
      ? 'Contact Us | MANDAI / Papan Interaktif'
      : 'Hubungi Kami | Papan Interaktif';
    const description = isEn
      ? 'Contact the MANDAI / Papan Interaktif creator for teacher feedback, school collaboration, bug reports, or questions about our free interactive classroom games.'
      : 'Hubungi pengembang Papan Interaktif (MANDAI) untuk pertanyaan, masukan guru, kolaborasi sekolah, atau melaporkan kendala teknis pada game edukasi kami.';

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
            '@type': 'ContactPage',
            '@id': canonical,
            url: canonical,
            name: title,
            description,
            inLanguage: locale,
            isPartOf: { '@id': `${ORIGIN}/#website` },
            mainEntity: { '@id': `${ORIGIN}/#organization` },
            breadcrumb: { '@id': `${canonical}#breadcrumb` },
          },
          {
            '@type': 'BreadcrumbList',
            '@id': `${canonical}#breadcrumb`,
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: isEn ? 'Home' : 'Beranda', item: ORIGIN + (isEn ? '/en/' : '/') },
              { '@type': 'ListItem', position: 2, name: isEn ? 'Contact Us' : 'Hubungi Kami', item: canonical },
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
    <div className="min-h-screen bg-[#DDEBF8] text-[#0C1A69] py-8 md:py-12 px-4 sm:px-6 lg:px-8 font-sans flex items-center justify-center">
      <main className="max-w-2xl w-full bg-white/90 backdrop-blur-sm p-6 md:p-12 rounded-3xl shadow-xl border border-white/50 text-center">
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
            currentPath={isEn ? '/en/contact' : '/contact'}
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
          {isEn ? 'Contact Us' : 'Hubungi Kami'}
        </h1>
        <p className="text-[#0C1A69]/60 font-bold tracking-widest text-xs uppercase mb-8 pb-6 border-b-2 border-[#0C1A69]/10">
          {isEn ? 'MANDAI / Papan Interaktif Support' : 'Kontak MANDAI / Papan Interaktif'}
        </p>

        <section className="space-y-6 text-base md:text-lg leading-relaxed opacity-95 mb-10">
          <div className="bg-[#E3F2FD]/50 p-6 rounded-2xl border border-[#0C1A69]/5 text-left">
            <p className="font-medium text-[#0C1A69]">
              {isEn
                ? 'Have questions, classroom feedback, school workshop collaboration ideas, or a technical issue to report on any of our educational games? Reach out directly by email.'
                : 'Ada pertanyaan, masukan guru, rencana kolaborasi pelatihan sekolah, atau ingin melaporkan kendala teknis pada game edukasi kami? Kami senang mendengar dari Anda.'}
            </p>
          </div>

          <address className="bg-white p-6 md:p-8 rounded-2xl border border-[#0C1A69]/10 shadow-sm inline-block w-full not-italic">
            <p className="font-bold text-xl mb-1 text-[#E45C63]">
              {isEn ? 'Direct Email' : 'Email Resmi'}
            </p>
            <p className="text-sm text-[#0C1A69]/60 mb-4">
              {isEn ? 'Creator & Educational Media Inquiries' : 'Pengembang & Dukungan Pengguna'}
            </p>
            <a
              href="mailto:denidemian83@gmail.com"
              className="text-[#0C1A69] font-black text-xl md:text-2xl hover:underline drop-shadow-sm transition-all hover:text-[#2563EB] break-all"
              aria-label={isEn ? 'Send email to Papan Interaktif' : 'Kirim email ke Papan Interaktif'}
            >
              denidemian83@gmail.com
            </a>

            <div className="mt-6 pt-4 border-t border-[#0C1A69]/10 text-sm text-[#0C1A69]/80 flex flex-col items-center gap-1">
              <span className="font-bold uppercase tracking-wider text-xs text-[#0C1A69]/50">
                {isEn ? 'Operational Base' : 'Basis Operasional'}
              </span>
              <span>{isEn ? 'Tabalong Regency, South Kalimantan' : 'Kabupaten Tabalong, Kalimantan Selatan'}</span>
              <span>Indonesia</span>
            </div>
          </address>

          <p className="text-sm px-2 text-left text-[#0C1A69]/80">
            {isEn
              ? 'You can also follow updates via the official community channels linked on the portal homepage. Messages are reviewed and answered as promptly as possible.'
              : 'Anda juga dapat mengikuti pembaruan melalui tautan komunitas resmi di halaman utama portal. Pesan yang masuk akan kami balas secepat mungkin.'}
          </p>
        </section>

        <div className="mt-8 flex flex-col items-center border-t-2 border-[#0C1A69]/10 pt-8 gap-4">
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
            {isEn ? 'Back to Games' : 'Kembali ke Permainan'}
          </a>

          <div className="flex gap-4 text-xs font-bold text-[#0C1A69]/70 uppercase tracking-wide mt-2">
            <a href={isEn ? '/en/about' : '/about'} onClick={(e) => handleSpa(e, 'about', isEn ? '/en/about' : '/about')} className="hover:text-[#E45C63] transition-colors">
              {isEn ? 'About Us' : 'Tentang Kami'}
            </a>
            <span>|</span>
            <a href={isEn ? '/en/privacy-policy' : '/privacy-policy'} onClick={(e) => handleSpa(e, 'privacy', isEn ? '/en/privacy-policy' : '/privacy-policy')} className="hover:text-[#E45C63] transition-colors">
              {isEn ? 'Privacy Policy' : 'Kebijakan Privasi'}
            </a>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ContactUs;