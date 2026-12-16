import React, { useEffect } from 'react';
import { AdSenseInArticle } from './AdSenseInArticle';
import { applySEOMetadata } from '../seo';

const OFFICIAL_LOGO_URL = 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEha-AFY6CzbyV_3kY-lPLVY1gjufXp-BZFWWYxoctjjlkHvHbrbkARO5hz9dJFf9AaigBxU_dA44v6LgDANS4ThUIpI1-jVc8dRI-As9gTrKgF8Vx-VQ2zc97J0rvZZFxR6gRIlhkjDgGv4BgoRtA7Q2VxVsAK6KpKciwGThtrakO58nTxEkDEGSJ70jvI/s512/Media%20Papan%20Interaktif%20Digital%20(512%20x%20512%20px).png';

interface ArticleAktivitasIpsIfpProps {
  onBack: () => void;
  navigateTo: (view: any, path: string) => void;
}

const ArticleAktivitasIpsIfp: React.FC<ArticleAktivitasIpsIfpProps> = ({ onBack, navigateTo }) => {
  useEffect(() => {
    window.scrollTo(0, 0);
    const ORIGIN = 'https://papaninteraktif.com';
    const canonicalUrl = `${ORIGIN}/jurnal-guru/aktivitas-ips-interaktif-menggunakan-ifp-di-kelas`;
    const title = 'Ide Aktivitas IPS Interaktif Menggunakan IFP di Kelas | Jurnal Guru';
    const description = 'Temukan berbagai ide aktivitas IPS interaktif menggunakan IFP di kelas, mulai dari peta interaktif hingga keberagaman budaya.';

    applySEOMetadata({
      lang: 'id',
      title,
      description,
      canonical: canonicalUrl,
      openGraph: {
        title,
        description,
        type: 'article',
        url: canonicalUrl,
        locale: 'id_ID',
        siteName: 'Papan Interaktif'
      },
      twitter: {
        card: 'summary_large_image',
        title,
        description
      },
      jsonLd: [
        {
          "@context": "https://schema.org",
          "@type": "Article",
          "headline": "Ide Aktivitas IPS Interaktif Menggunakan IFP di Kelas",
          "description": description,
          "inLanguage": "id",
          "author": {
            "@type": "Person",
            "@id": `${ORIGIN}/#founder`,
            "name": "Deni Ranoptri, M.Pd"
          },
          "publisher": {
            "@type": "Organization",
            "@id": `${ORIGIN}/#organization`,
            "name": "Papan Interaktif",
            "logo": {
              "@type": "ImageObject",
              "url": OFFICIAL_LOGO_URL,
              "width": 512,
              "height": 512
            }
          },
          "mainEntityOfPage": {
            "@type": "WebPage",
            "@id": canonicalUrl
          }
        },
        {
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          "itemListElement": [
            {
              "@type": "ListItem",
              "position": 1,
              "name": "Beranda",
              "item": `${ORIGIN}/`
            },
            {
              "@type": "ListItem",
              "position": 2,
              "name": "Jurnal Guru",
              "item": `${ORIGIN}/jurnal-guru`
            },
            {
              "@type": "ListItem",
              "position": 3,
              "name": "Ide Aktivitas IPS Interaktif Menggunakan IFP di Kelas",
              "item": canonicalUrl
            }
          ]
        }
      ]
    });
  }, []);

  const handleSpaLink = (e: React.MouseEvent<HTMLAnchorElement>, view: string, path: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    navigateTo(view, path);
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-24 pb-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
          <nav aria-label="Breadcrumb" className="px-8 pt-8 pb-4 border-b border-gray-100">
            <ol className="flex flex-wrap items-center space-x-2 text-sm text-gray-500 font-medium">
              <li>
                <a href="/" onClick={(e) => handleSpaLink(e, 'home', '/')} className="hover:text-blue-600 transition-colors">Beranda</a>
              </li>
              <li><span aria-hidden="true" className="opacity-50 mx-1">/</span></li>
              <li>
                <a href="/jurnal-guru" onClick={(e) => { e.preventDefault(); onBack(); }} className="hover:text-blue-600 transition-colors">Jurnal Guru</a>
              </li>
              <li><span aria-hidden="true" className="opacity-50 mx-1">/</span></li>
              <li aria-current="page" className="text-[#0C1A69]">Ide Aktivitas IPS Interaktif di Kelas</li>
            </ol>
          </nav>

          <div className="p-8 md:p-12">
            <button
              onClick={onBack}
              className="group flex items-center text-sm font-bold text-blue-600 hover:text-blue-800 transition-colors mb-8"
            >
              <svg className="w-4 h-4 mr-2 transform group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
              </svg>
              Kembali ke Jurnal
            </button>

            <article className="prose prose-lg md:prose-xl max-w-none text-gray-700">
              <header className="mb-10">
                <span className="bg-amber-100 text-amber-900 px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider">Aktivitas Kelas IPS · IFP</span>
                <h1 className="text-3xl md:text-5xl font-black text-[#0C1A69] mt-6 mb-4 leading-tight">
                  Ide Aktivitas IPS Interaktif Menggunakan IFP di Kelas
                </h1>
                <p className="text-sm font-bold text-gray-500">Oleh: Deni Ranoptri, M.Pd</p>
              </header>

              <div className="animate-fadeIn space-y-6 text-justify">
                <p className="text-xl text-gray-600 font-semibold mb-8 leading-relaxed italic border-l-4 border-amber-500 pl-4">
                  "Aktivitas IPS di depan Interactive Flat Panel (IFP) paling efektif ketika dirancang dalam blok pendek yang konkret: siswa menyentuh peta, mengelompokkan unsur budaya, menguji argumen sosial secara berkelompok, lalu menyimpulkan temuan bersama."
                </p>

                <p>
                  Saat mengajar Ilmu Pengetahuan Sosial (IPS) atau IPAS di jenjang SD dan SMP, guru sering memerlukan rancangan aktivitas singkat yang bisa langsung dijalankan dalam durasi 5 hingga 20 menit—baik sebagai pemantik awal, aktivitas inti berbasis kelompok, maupun penguatan akhir pertemuan. Artikel ini menghimpun ragam <strong>ide aktivitas IPS interaktif menggunakan IFP di kelas</strong> yang berfokus pada eksekusi teknis di layar sentuh: mulai dari eksplorasi peta dan geografi, pembelajaran sosial-budaya Nusantara, manajemen kerja kelompok, hingga cek pemahaman formatif yang praktis.
                </p>

                <p>
                  Jika Anda juga mencari kerangka konseptual yang lebih luas mengenai peran visualisasi dan skenario utuh 2 JP dalam IPS, Anda dapat membaca panduan pendamping kami di{' '}
                  <a href="/jurnal-guru/pembelajaran-ips-interaktif-menggunakan-ifp" onClick={(e) => handleSpaLink(e, 'articleIpsIfp', '/jurnal-guru/pembelajaran-ips-interaktif-menggunakan-ifp')} className="text-blue-700 hover:underline font-bold">
                    Pembelajaran IPS Interaktif Menggunakan IFP
                  </a>
                  .
                </p>

                <h2 className="text-2xl font-black text-[#0C1A69] pt-4">1. Prinsip Teknis Pelaksanaan Aktivitas IPS di Layar IFP</h2>
                <p>
                  Sebelum memulai aktivitas, pastikan interaksi layar sentuh benar-benar melibatkan seluruh kelas dan tidak berubah menjadi antrean panjang di depan papan. Empat persiapan sederhana membantu aktivitas berjalan tertib:
                </p>
                <ul className="list-disc pl-6 space-y-2.5">
                  <li><strong>Tata Ruang Bebas Hambatan:</strong> Sisakan ruang sekitar 1,5–2 meter di depan panel agar dua perwakilan kelompok dapat berdiri berdampingan tanpa menghalangi pandangan siswa di bangku belakang.</li>
                  <li><strong>Siapkan Dua Lapisan Media:</strong> Buka peta atau lembar kerja di satu tab dan papan anotasi di sisi lain (<em>split-screen</em>) sehingga guru tidak menghabiskan waktu mencari file di tengah diskusi.</li>
                  <li><strong>Aturan Sentuh Terukur:</strong> Batasi tiap giliran maju selama 45–90 detik untuk satu tugas spesifik (menandai titik, menyeret kartu, atau menulis satu argumen), lalu minta siswa membacakan alasannya ke kelas.</li>
                  <li><strong>Kontras Warna Pena:</strong> Gunakan kode warna yang disepakati kelas—misalnya biru untuk perairan/jalur laut, hijau untuk bentang alam darat, dan merah untuk pusat kegiatan ekonomi atau titik permasalahan.</li>
                </ul>

                <h2 className="text-2xl font-black text-[#0C1A69] pt-4">2. Aktivitas Eksplorasi Geografi dan Peta Interaktif</h2>
                <p>
                  Layar besar beresolusi tinggi pada IFP memudahkan siswa membaca detail simbol peta, batas administratif, dan kondisi wilayah yang sulit terlihat jelas di buku cetak berukuran kecil. Berikut empat aktivitas geografi yang dapat dijalankan secara bergiliran:
                </p>

                <div className="space-y-4">
                  <div className="bg-amber-50/60 p-5 rounded-2xl border border-amber-200/80">
                    <h3 className="text-lg font-black text-[#0C1A69] mb-2">A. Misi Simbol, Legenda, dan Arah Mata Angin (10 Menit)</h3>
                    <p className="text-sm md:text-base">
                      Tampilkan peta provinsi atau peta Indonesia tanpa keterangan teks penuh. Berikan instruksi lisan berjenjang, misalnya: <em>"Tandai batas timur pulau ini, temukan simbol pelabuhan, lalu tarik garis menuju ibu kota provinsi terdekat."</em> Satu siswa menandai di IFP sementara teman sekelompoknya memverifikasi menggunakan atlas cetak di meja.
                    </p>
                  </div>

                  <div className="bg-amber-50/60 p-5 rounded-2xl border border-amber-200/80">
                    <h3 className="text-lg font-black text-[#0C1A69] mb-2">B. Lacak Bentang Alam dan Mata Pencaharian Lokal (15 Menit)</h3>
                    <p className="text-sm md:text-base">
                      Buka citra satelit wilayah kabupaten/kota tempat sekolah berada. Minta siswa memperbesar (<em>zoom-in</em>) tiga zona berbeda: dataran tinggi/perbukitan, dataran rendah/persawahan, dan pesisir atau aliran sungai. Di sisi kanan layar, kelompok menuliskan jenis mata pencaharian, komoditas, serta tantangan geografis yang berkaitan dengan masing-masing bentang alam.
                    </p>
                  </div>

                  <div className="bg-amber-50/60 p-5 rounded-2xl border border-amber-200/80">
                    <h3 className="text-lg font-black text-[#0C1A69] mb-2">C. Bandingkan Dua Peta Tematik (<em>Split-Screen</em> 15 Menit)</h3>
                    <p className="text-sm md:text-base">
                      Bagi layar IFP menjadi dua panel: kiri menampilkan peta sebaran penduduk atau jaringan jalan, sedangkan kanan menampilkan peta curah hujan, topografi, atau persebaran sumber daya alam. Ajak siswa mencari pola keterkaitan dengan melingkari wilayah yang padat penduduk dan menjelaskan faktor geografis pendorongnya.
                    </p>
                  </div>

                  <div className="bg-amber-50/60 p-5 rounded-2xl border border-amber-200/80">
                    <h3 className="text-lg font-black text-[#0C1A69] mb-2">D. Tantangan Rute dan Jarak Skala Peta (10–15 Menit)</h3>
                    <p className="text-sm md:text-base">
                      Untuk kelas SD atas dan SMP, minta kelompok merencanakan jalur perjalanan antar-kota atau antar-pulau di peta digital menggunakan fitur penggaris/pena garis lurus. Siswa menuliskan estimasi jarak berdasarkan skala peta serta memilih moda transportasi yang paling masuk akal berdasarkan kondisi geografis jalur tersebut.
                    </p>
                  </div>
                </div>

                <AdSenseInArticle />

                <h2 className="text-2xl font-black text-[#0C1A69] pt-4">3. Aktivitas Pembelajaran Sosial dan Keberagaman Budaya</h2>
                <p>
                  IPS tidak hanya membahas ruang fisik, tetapi juga kehidupan bermasyarakat, keragaman budaya, kegiatan ekonomi, dan norma sosial. Layar sentuh IFP membantu siswa membandingkan unsur sosial-budaya secara visual dan menghargai keragaman secara kontekstual:
                </p>

                <ul className="list-disc pl-6 space-y-4">
                  <li>
                    <strong>Peta Keragaman Budaya Nusantara (Sortir Kartu Digital):</strong> Siapkan peta Indonesia di tengah layar dan kartu-kartu visual berisi gambar rumah adat, pakaian tradisional, alat musik daerah, serta kuliner khas di tepi layar. Kelompok siswa bergantian menyeret kartu ke wilayah asal yang tepat, lalu menyebutkan satu nilai kearifan lokal yang tercermin dari budaya tersebut (misalnya bentuk atap rumah adat yang menyesuaikan iklim daerah).
                  </li>
                  <li>
                    <strong>Rantai Ekonomi Sehari-hari (Produksi–Distribusi–Konsumsi):</strong> Pilih satu produk yang dekat dengan kehidupan siswa—seperti beras, ikan laut, buku tulis, atau pakaian. Buat tiga kolom besar di papan kanvas IFP. Siswa menempelkan atau menulis pelaku ekonomi, alat bantu, serta kendala yang mungkin muncul pada tiap tahapan hingga produk sampai ke konsumen.
                  </li>
                  <li>
                    <strong>Perbandingan Perubahan Sosial &amp; Lingkungan ("Dulu vs Sekarang"):</strong> Tampilkan dua foto arsip dan foto masa kini dari jenis ruang publik yang sama (pasar, alat transportasi, atau alat komunikasi). Siswa melingkari unsur yang berubah dan unsur yang tetap bertahan, kemudian mendiskusikan dampak positif maupun tantangan sosial yang menyertainya.
                  </li>
                  <li>
                    <strong>Papan Studi Kasus Norma dan Interaksi Sosial:</strong> Tampilkan skenario singkat mengenai kerja sama warga, toleransi antarumat beragama, atau musyawarah lingkungan. Kelompok menuliskan contoh sikap sesuai norma kesopanan, kesusilaan, agama, dan hukum di kolom berbeda untuk dibahas bersama. Aktivitas ini dapat diperkaya bersama materi{' '}
                    <a href="/jurnal-guru/game-pendidikan-pancasila-interaktif-menggunakan-ifp" onClick={(e) => handleSpaLink(e, 'articlePancasilaIfp', '/jurnal-guru/game-pendidikan-pancasila-interaktif-menggunakan-ifp')} className="text-blue-700 hover:underline font-bold">
                      Game Pendidikan Pancasila Interaktif di IFP
                    </a>
                    .
                  </li>
                </ul>

                <h2 className="text-2xl font-black text-[#0C1A69] pt-4">4. Alur Aktivitas Kolaboratif Siswa Menggunakan IFP</h2>
                <p>
                  Agar seluruh anggota kelompok aktif—bukan hanya satu siswa yang berdiri di depan layar—gunakan pembagian peran yang jelas dan bergilir setiap ronde. Pendekatan ini selaras dengan prinsip{' '}
                  <a href="/jurnal-guru/pembelajaran-kolaboratif-menggunakan-ifp-di-kelas" onClick={(e) => handleSpaLink(e, 'articleCollaborativeIfp', '/jurnal-guru/pembelajaran-kolaboratif-menggunakan-ifp-di-kelas')} className="text-blue-700 hover:underline font-bold">
                    pembelajaran kolaboratif menggunakan IFP
                  </a>{' '}
                  dan{' '}
                  <a href="/jurnal-guru/pembelajaran-kooperatif-menggunakan-ifp" onClick={(e) => handleSpaLink(e, 'articleCooperativeIfp', '/jurnal-guru/pembelajaran-kooperatif-menggunakan-ifp')} className="text-blue-700 hover:underline font-bold">
                    pembelajaran kooperatif
                  </a>:
                </p>

                <div className="bg-blue-50/60 p-6 rounded-2xl border border-blue-100 space-y-3 text-sm md:text-base">
                  <h3 className="font-black text-lg text-[#0C1A69]">Model 4 Peran Rotasi dalam Satu Kelompok IPS</h3>
                  <ul className="list-disc pl-6 space-y-2">
                    <li><strong>Navigator Layar:</strong> Bertugas mengoperasikan <em>zoom</em>, menggeser kartu, atau menggambar anotasi di IFP sesuai kesepakatan kelompoknya.</li>
                    <li><strong>Verifikator Sumber:</strong> Mengecek kebenaran istilah, lokasi pada atlas, atau rincian bacaan di buku siswa sebelum Navigator mengunci jawaban di layar.</li>
                    <li><strong>Juru Bicara:</strong> Menyampaikan alasan singkat kelompok secara lisan kepada kelas setiap kali satu poin ditambahkan ke papan interaktif.</li>
                    <li><strong>Pencatat Ringkasan:</strong> Mencatat temuan kelompok lain dan pertanyaan lanjutan di lembar kerja meja agar hasil diskusi tidak hilang ketika layar berganti halaman.</li>
                  </ul>
                </div>

                <p>
                  Pada panel yang mendukung <em>multi-touch</em>, guru dapat menjalankan <strong>Estafet Dua Sisi (Split-Screen)</strong>: sisi kiri diisi Kelompok A untuk memetakan faktor pendorong suatu fenomena sosial (misalnya urbanisasi), sementara sisi kanan diisi Kelompok B untuk memetakan faktor penariknya. Setelah 4 menit, kedua kelompok saling meninjau hasil sisi lawan dan memberi tanda centang atau tanda tanya sebagai bahan klarifikasi bersama.
                </p>

                <h2 className="text-2xl font-black text-[#0C1A69] pt-4">5. Asesmen Formatif Praktis pada Aktivitas IPS di IFP</h2>
                <p>
                  Asesmen formatif tidak harus menunggu akhir bab. Dalam aktivitas IPS berbasis IFP, guru dapat menyisipkan pengecekan cepat berdurasi 3–5 menit untuk melihat bagian konsep mana yang sudah dipahami siswa dan mana yang masih menimbulkan miskonsepsi. Pelajari prinsip lengkapnya pada panduan{' '}
                  <a href="/jurnal-guru/asesmen-formatif-menggunakan-ifp-di-kelas" onClick={(e) => handleSpaLink(e, 'articleAssessmentIfp', '/jurnal-guru/asesmen-formatif-menggunakan-ifp-di-kelas')} className="text-blue-700 hover:underline font-bold">
                    Asesmen Formatif Menggunakan IFP di Kelas
                  </a>
                  .
                </p>

                <ul className="list-disc pl-6 space-y-3">
                  <li><strong>Pin-the-Map Cepat:</strong> Tampilkan peta buta wilayah yang baru dipelajari. Minta 3–5 siswa secara bergantian menempelkan penanda pada lokasi yang disebutkan guru sambil menyebutkan satu ciri geografisnya.</li>
                  <li><strong>Sortir Pernyataan (Tepat / Perlu Diluruskan):</strong> Tulis 6 pernyataan singkat tentang materi IPS hari itu (misalnya perbedaan kebutuhan primer–sekunder atau ciri interaksi asosiatif–disosiatif). Siswa menyeret tiap pernyataan ke kolom yang benar dan menjelaskan perbaikan untuk pernyataan yang keliru.</li>
                  <li><strong>Exit Ticket 1 Kalimat di Papan Kanvas:</strong> Sebelum jam pelajaran berakhir, minta perwakilan tiap baris menuliskan satu hubungan sebab-akibat yang baru mereka pahami hari itu di catatan tempel digital (<em>sticky notes</em>) pada kanvas IFP.</li>
                  <li><strong>Observasi Guru sebagai Inti Penilaian:</strong> Catat ketepatan istilah IPS, keberanian berargumen dengan bukti peta/gambar, dan kerja sama antaranggota kelompok secara langsung. Tangkapan layar (<em>screenshot</em>) hasil papan dapat disimpan guru sebagai dokumentasi proses belajar kelas.</li>
                </ul>

                <section className="my-6 bg-amber-50/70 p-6 rounded-2xl border border-amber-200 space-y-4">
                  <h2 className="text-xl md:text-2xl font-black text-[#0C1A69]">
                    6. Pilihan Game Edukasi MANDAI yang Relevan untuk Aktivitas IPS
                  </h2>
                  <p>
                    Tidak semua permainan edukasi cocok dipaksakan ke pelajaran IPS. Gunakan game hanya pada segmen yang selaras dengan tujuan pertemuan—seperti kuis review konsep, pemantik diskusi budaya, atau papan kerja visual kelompok. Berikut lima aplikasi dan game terverifikasi di Papan Interaktif yang relevan untuk aktivitas IPS di kelas IFP:
                  </p>
                  <ul className="list-disc pl-6 space-y-3 text-sm md:text-base">
                    <li>
                      <a href="/game/tarik-tambang" onClick={(e) => handleSpaLink(e, 'gameDetail', '/game/tarik-tambang')} className="text-blue-700 hover:underline font-bold">TARIK TAMBANG</a> — game kuis lintas mata pelajaran untuk SD dan SMP yang mencakup mata pelajaran <strong>IPS, IPAS, dan Pendidikan Pancasila</strong>. Mode lokal SOLO, DUEL (1 lawan 1), dan SQUAD (2 lawan 2) memudahkan guru menjalankan sesi review materi antar-tim secara seru di layar IFP.
                    </li>
                    <li>
                      <a href="/game/helirescue" onClick={(e) => handleSpaLink(e, 'gameDetail', '/game/helirescue')} className="text-blue-700 hover:underline font-bold">HELI RESCUE</a> — menggabungkan misi penyelamatan dengan bank soal lintas mapel SD hingga SMA, termasuk materi <strong>IPS, IPAS, dan Pendidikan Pancasila</strong>, sehingga cocok untuk pengecekan pemahaman konsep secara bergiliran.
                    </li>
                    <li>
                      <a href="/game/mancing-kata" onClick={(e) => handleSpaLink(e, 'gameDetail', '/game/mancing-kata')} className="text-blue-700 hover:underline font-bold">Mancing Kata</a> — menyediakan kategori <strong>IPAS (Alam &amp; Sosial)</strong>, Pendidikan Pancasila, serta kategori SMP (<strong>IPS, Sejarah, Ekonomi</strong>) dalam mode Solo, Duel, dan Trio. Guru juga dapat memakai fitur input soal custom untuk memasukkan nama bentang alam, istilah ekonomi, atau tokoh sejarah daerah setempat.
                    </li>
                    <li>
                      <a href="/game/traditional" onClick={(e) => handleSpaLink(e, 'gameDetail', '/game/traditional')} className="text-blue-700 hover:underline font-bold">Lomba 17an</a> — permainan virtual bertema perayaan kemerdekaan dan budaya lokal Indonesia yang dapat dimanfaatkan sebagai pemantik diskusi kebersamaan, tradisi masyarakat, dan sportivitas (sebagai pengenalan konteks budaya di kelas, bukan pengganti permainan fisik di lapangan).
                    </li>
                    <li>
                      <a href="/game/nusaboard" onClick={(e) => handleSpaLink(e, 'gameDetail', '/game/nusaboard')} className="text-blue-700 hover:underline font-bold">NusaBoard</a> — papan tulis interaktif kolaboratif untuk menggambar bagan rantai ekonomi, peta konsep keberagaman budaya, lini masa sejarah lokal, maupun kanvas <em>exit ticket</em> bersama seluruh kelas.
                    </li>
                  </ul>
                  <p className="text-sm text-gray-600 border-t border-amber-200 pt-3">
                    <strong>Catatan implementasi guru:</strong> Ketersediaan subtopik dan tingkat kesulitan di setiap game perlu ditinjau guru terlebih dahulu agar sesuai dengan capaian pembelajaran bab yang sedang diajarkan. Gunakan game selama 10–15 menit sebagai pelengkap diskusi dan eksplorasi sumber belajar, lalu tindak lanjuti jawaban siswa melalui tanya-jawab kelas. Jelajahi seluruh pilihan aktivitas layar sentuh di{' '}
                    <a href="/game-edukasi-ifp" onClick={(e) => handleSpaLink(e, 'hubIfp', '/game-edukasi-ifp')} className="text-blue-700 hover:underline font-bold">Koleksi Game Edukasi IFP</a>.
                  </p>
                </section>

                <h2 className="text-2xl font-black text-[#0C1A69] pt-4">Penutup</h2>
                <p>
                  Kekuatan utama <strong>aktivitas IPS interaktif menggunakan IFP di kelas</strong> terletak pada kejelasan tugas siswa di depan layar: mengamati ruang geografis secara dekat, mengelompokkan keragaman sosial-budaya, berdiskusi dengan pembagian peran yang adil, serta membuktikan pemahaman secara terbuka di hadapan kelas. Dengan memilih aktivitas pendek yang terarah dan memadukannya secara selektif bersama media serta game yang relevan, guru dapat menjaga ritme kelas IPS tetap aktif, terstruktur, dan kontekstual.
                </p>
              </div>
            </article>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ArticleAktivitasIpsIfp;
