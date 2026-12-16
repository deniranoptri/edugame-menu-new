import React, { useEffect } from 'react';
import { applySEOMetadata } from '../seo';
import { AlternateRouteResolution } from '../localeEngine';
import LanguageSwitcher from './LanguageSwitcher';

interface PrivacyPolicyProps {
  locale?: 'id' | 'en';
  onBack?: () => void;
  navigateTo?: (view: any, path: string) => void;
  onSwitchLocale?: (resolution: AlternateRouteResolution) => void;
}

const PrivacyPolicy: React.FC<PrivacyPolicyProps> = ({
  locale = 'id',
  onBack,
  navigateTo,
  onSwitchLocale,
}) => {
  const isEn = locale === 'en';

  useEffect(() => {
    const ORIGIN = 'https://papaninteraktif.com';
    const idPath = '/privacy-policy';
    const enPath = '/en/privacy-policy';
    const canonical = ORIGIN + (isEn ? enPath : idPath);
    const title = isEn
      ? 'Privacy Policy | MANDAI / Papan Interaktif'
      : 'Kebijakan Privasi | Papan Interaktif';
    const description = isEn
      ? 'Read the Papan Interaktif (MANDAI) Privacy Policy explaining log files, cookies, third-party advertising notices, and children’s online privacy protection (COPPA).'
      : 'Dokumen Kebijakan Privasi Papan Interaktif menjelaskan bagaimana kami mengumpulkan, menggunakan, dan melindungi data pengunjung situs web dan platform game edukasi anak kami.';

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
            '@type': 'WebPage',
            '@id': canonical,
            url: canonical,
            name: title,
            description,
            inLanguage: locale,
            isPartOf: { '@id': `${ORIGIN}/#website` },
            publisher: { '@id': `${ORIGIN}/#organization` },
            breadcrumb: { '@id': `${canonical}#breadcrumb` },
          },
          {
            '@type': 'BreadcrumbList',
            '@id': `${canonical}#breadcrumb`,
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: isEn ? 'Home' : 'Beranda', item: ORIGIN + (isEn ? '/en/' : '/') },
              { '@type': 'ListItem', position: 2, name: isEn ? 'Privacy Policy' : 'Kebijakan Privasi', item: canonical },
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
    <div className="min-h-screen bg-[#DDEBF8] text-[#0C1A69] py-8 md:py-12 px-4 sm:px-6 lg:px-8 font-sans">
      <main className="max-w-4xl mx-auto bg-white/90 backdrop-blur-sm p-6 md:p-12 rounded-3xl shadow-xl border border-white/50">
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
            currentPath={isEn ? '/en/privacy-policy' : '/privacy-policy'}
            onSelectLocale={(res) => {
              if (onSwitchLocale) {
                onSwitchLocale(res);
              } else if (navigateTo) {
                navigateTo(res.view, res.path);
              }
            }}
          />
        </div>

        <h1 className="text-3xl md:text-4xl font-black mb-2 text-center">
          {isEn ? 'Privacy Policy' : 'Kebijakan Privasi'}
        </h1>
        <p className="text-center text-[#0C1A69]/60 font-bold tracking-widest text-xs uppercase mb-8 pb-6 border-b-2 border-[#0C1A69]/10">
          MANDAI / Papan Interaktif
        </p>

        {isEn ? (
          <div className="space-y-6 text-sm md:text-base leading-relaxed opacity-95 text-left">
            <p>
              At Papan Interaktif (accessible from https://papaninteraktif.com), protecting visitor privacy is a core priority. This Privacy Policy document outlines the types of information recorded when you browse Papan Interaktif and how that information is used.
            </p>
            <p>
              If you have additional questions or need more details about our Privacy Policy, please reach out through our{' '}
              <a href="/en/contact" onClick={(e) => handleSpa(e, 'contact', '/en/contact')} className="text-blue-700 font-bold hover:underline">
                Contact Us
              </a>{' '}
              page.
            </p>

            <h2 className="text-xl font-bold mt-8 mb-3 text-[#E45C63]">1. Log Files</h2>
            <p>
              Papan Interaktif follows standard web hosting log file procedures. These logs record visitors when they access web pages—a routine practice across hosting services for operational analytics. Log data may include Internet Protocol (IP) addresses, browser type, Internet Service Provider (ISP), date and time stamps, referring/exit pages, and click counts. This information is not linked to personally identifiable details and is used to monitor site stability, analyze trends, and improve educational navigation.
            </p>

            <h2 className="text-xl font-bold mt-8 mb-3 text-[#E45C63]">2. Cookies and Web Beacons</h2>
            <p>
              Like standard web platforms, Papan Interaktif may use browser cookies to remember visitor preferences and pages accessed. This information helps optimize layout responsiveness and user experience across interactive displays, tablets, laptops, and mobile browsers.
            </p>

            <h2 className="text-xl font-bold mt-8 mb-3 text-[#E45C63]">3. Google DoubleClick DART Cookie</h2>
            <p>
              Google is one of the third-party vendors on our site and may use cookies, known as DART cookies, to serve ads to visitors based on their visits to this and other websites. Visitors may decline the use of DART cookies by visiting the Google ad and content network Privacy Policy at:{' '}
              <a href="https://policies.google.com/technologies/ads" className="text-blue-600 hover:underline font-bold break-all" target="_blank" rel="noreferrer">
                https://policies.google.com/technologies/ads
              </a>
            </p>

            <h2 className="text-xl font-bold mt-8 mb-3 text-[#E45C63]">4. Third-Party Advertising Partners</h2>
            <p>
              Some advertising partners on our site may use cookies and web beacons. Each advertising partner maintains its own Privacy Policy governing user data. Papan Interaktif has no access to or control over cookies set by third-party advertisers.
            </p>
            <ul className="list-disc ml-6 mt-2 space-y-1">
              <li>
                <strong>Google AdSense:</strong>{' '}
                <a href="https://policies.google.com/technologies/ads" className="text-blue-600 hover:underline break-all" target="_blank" rel="noreferrer">
                  https://policies.google.com/technologies/ads
                </a>
              </li>
            </ul>

            <h2 className="text-xl font-bold mt-8 mb-3 text-[#E45C63]">5. Children&apos;s Information (COPPA Compliance)</h2>
            <p>
              Protecting children while using the internet is central to our educational mission. We encourage parents, guardians, and classroom teachers to supervise and guide children&apos;s online learning sessions.
            </p>
            <p>
              Papan Interaktif does not require student accounts or logins and does not knowingly collect Personal Identifiable Information from children under 13 years of age. If you believe your child provided personal information through any communication channel, please contact us immediately and we will promptly remove it from our records.
            </p>

            <h2 className="text-xl font-bold mt-8 mb-3 text-[#E45C63]">6. Consent</h2>
            <p>
              By using our website, you hereby consent to our Privacy Policy and agree to its terms.
            </p>
          </div>
        ) : (
          <div className="space-y-6 text-sm md:text-base leading-relaxed opacity-95 text-left">
            <p>
              Di Papan Interaktif (dapat diakses dari https://papaninteraktif.com), salah satu prioritas utama kami adalah privasi pengunjung kami. Dokumen Kebijakan Privasi ini berisi jenis informasi yang dikumpulkan dan dicatat oleh Papan Interaktif dan bagaimana kami menggunakannya.
            </p>
            <p>
              Jika Anda memiliki pertanyaan tambahan atau memerlukan informasi lebih lanjut tentang Kebijakan Privasi kami, jangan ragu untuk menghubungi kami melalui halaman{' '}
              <a href="/contact" onClick={(e) => handleSpa(e, 'contact', '/contact')} className="text-blue-700 font-bold hover:underline">
                kontak
              </a>{' '}
              yang tersedia.
            </p>

            <h2 className="text-xl font-bold mt-8 mb-3 text-[#E45C63]">1. File Log (Log Files)</h2>
            <p>
              Papan Interaktif mengikuti prosedur standar menggunakan file log. File-file ini mencatat pengunjung ketika mereka mengunjungi situs web. Semua perusahaan hosting melakukan ini sebagai bagian dari analitik layanan hosting. Informasi yang dikumpulkan oleh file log termasuk alamat protokol internet (IP), jenis browser, Penyedia Layanan Internet (ISP), tanggal dan waktu, halaman rujukan/keluar, dan mungkin jumlah klik. Ini tidak terkait dengan informasi apa pun yang dapat diidentifikasi secara pribadi. Tujuannya adalah untuk menganalisis tren, mengelola situs, melacak pergerakan pengguna di situs web, dan mengumpulkan informasi demografis.
            </p>

            <h2 className="text-xl font-bold mt-8 mb-3 text-[#E45C63]">2. Cookies dan Web Beacons</h2>
            <p>
              Seperti situs web lainnya, Papan Interaktif menggunakan &apos;cookies&apos;. Cookie ini digunakan untuk menyimpan informasi termasuk preferensi pengunjung, dan halaman-halaman di situs web yang diakses atau dikunjungi pengunjung. Informasi tersebut digunakan untuk mengoptimalkan pengalaman pengguna dengan menyesuaikan konten halaman web kami berdasarkan jenis browser pengunjung dan/atau informasi lainnya.
            </p>

            <h2 className="text-xl font-bold mt-8 mb-3 text-[#E45C63]">3. Google DoubleClick DART Cookie</h2>
            <p>
              Google adalah salah satu vendor pihak ketiga di situs kami. Google juga menggunakan cookie, yang dikenal sebagai cookie DART, untuk menayangkan iklan kepada pengunjung situs kami berdasarkan kunjungan mereka ke situs kami dan situs lain di internet. Namun, pengunjung dapat memilih untuk menolak penggunaan cookie DART dengan mengunjungi Kebijakan Privasi jaringan iklan dan konten Google di URL berikut:{' '}
              <a href="https://policies.google.com/technologies/ads" className="text-blue-600 hover:underline font-bold break-all" target="_blank" rel="noreferrer">
                https://policies.google.com/technologies/ads
              </a>
            </p>

            <h2 className="text-xl font-bold mt-8 mb-3 text-[#E45C63]">4. Mitra Iklan Kami (Third Party Advertising)</h2>
            <p>
              Beberapa pemasang iklan di situs kami mungkin menggunakan cookie dan web beacon. Mitra periklanan kami tercantum di bawah ini. Setiap mitra periklanan kami memiliki Kebijakan Privasi mereka sendiri untuk kebijakan mereka tentang data pengguna. Kami tidak memiliki akses atau kontrol atas cookie yang digunakan oleh pengiklan pihak ketiga tersebut.
            </p>
            <ul className="list-disc ml-6 mt-2 space-y-1">
              <li>
                <strong>Google AdSense:</strong>{' '}
                <a href="https://policies.google.com/technologies/ads" className="text-blue-600 hover:underline break-all" target="_blank" rel="noreferrer">
                  https://policies.google.com/technologies/ads
                </a>
              </li>
            </ul>

            <h2 className="text-xl font-bold mt-8 mb-3 text-[#E45C63]">5. Informasi Anak (COPPA Compliance)</h2>
            <p>
              Bagian lain dari prioritas kami adalah menambahkan perlindungan untuk anak-anak saat menggunakan internet. Kami mendorong orang tua dan wali untuk mengamati, berpartisipasi, dan/atau memantau serta membimbing aktivitas online mereka.
            </p>
            <p>
              Papan Interaktif tidak secara sadar mengumpulkan Informasi Identifikasi Pribadi apa pun dari anak-anak di bawah usia 13 tahun. Jika Anda merasa bahwa anak Anda memberikan informasi semacam ini di situs web kami, kami sangat menganjurkan Anda untuk segera menghubungi kami dan kami akan melakukan upaya terbaik kami untuk segera menghapus informasi tersebut dari catatan kami.
            </p>

            <h2 className="text-xl font-bold mt-8 mb-3 text-[#E45C63]">6. Persetujuan</h2>
            <p>
              Dengan menggunakan situs web kami, Anda dengan ini menyetujui Kebijakan Privasi kami dan menyetujui Syarat dan Ketentuannya.
            </p>
          </div>
        )}

        <div className="mt-12 flex flex-col items-center border-t-2 border-[#0C1A69]/10 pt-8 gap-4">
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
            <a href={isEn ? '/en/contact' : '/contact'} onClick={(e) => handleSpa(e, 'contact', isEn ? '/en/contact' : '/contact')} className="hover:text-[#E45C63] transition-colors">
              {isEn ? 'Contact Us' : 'Hubungi Kami'}
            </a>
          </div>
        </div>
      </main>
    </div>
  );
};

export default PrivacyPolicy;