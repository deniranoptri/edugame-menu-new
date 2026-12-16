import React, { useEffect } from 'react';
import { applyJsonLd } from '../seo';
import { AdSenseInArticle } from './AdSenseInArticle';

interface ArticleMatematikaIfpProps {
  onBack: () => void;
  navigateTo: (view: any, path: string) => void;
}

const ArticleMatematikaIfp: React.FC<ArticleMatematikaIfpProps> = ({ onBack, navigateTo }) => {
  useEffect(() => {
    window.scrollTo(0, 0);
    document.documentElement.lang = 'id';
    document.querySelectorAll('script[type="application/ld+json"][data-seo-engine="jsonld"], script[type="application/ld+json"][data-seo-managed="true"], script[type="application/ld+json"][data-homepage-faq]').forEach(el => el.remove());
    document.title = "Pembelajaran Matematika Interaktif Menggunakan IFP | Jurnal Guru";
    
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute(
        "content",
        "Panduan lengkap pembelajaran matematika interaktif menggunakan IFP. Temukan cara visualisasi pecahan, geometri, dan manipulasi objek untuk matematika yang bermakna."
      );
    }
    
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', 'https://papaninteraktif.com/jurnal-guru/pembelajaran-matematika-interaktif-menggunakan-ifp');

    applyJsonLd([
        {
          "@context": "https://schema.org",
          "@type": "Article",
          "headline": "Pembelajaran Matematika Interaktif Menggunakan IFP",
          "description": "Panduan lengkap pembelajaran matematika interaktif menggunakan IFP. Temukan cara visualisasi pecahan, geometri, dan manipulasi objek untuk matematika yang bermakna.",
          "author": {
            "@type": "Person",
            "@id": "https://papaninteraktif.com/#founder",
            "name": "Deni Ranoptri, M.Pd"
          },
          "publisher": {
            "@type": "Organization",
            "@id": "https://papaninteraktif.com/#organization",
            "name": "Papan Interaktif",
            "logo": {
              "@type": "ImageObject",
              "url": "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEha-AFY6CzbyV_3kY-lPLVY1gjufXp-BZFWWYxoctjjlkHvHbrbkARO5hz9dJFf9AaigBxU_dA44v6LgDANS4ThUIpI1-jVc8dRI-As9gTrKgF8Vx-VQ2zc97J0rvZZFxR6gRIlhkjDgGv4BgoRtA7Q2VxVsAK6KpKciwGThtrakO58nTxEkDEGSJ70jvI/s512/Media%20Papan%20Interaktif%20Digital%20(512%20x%20512%20px).png",
              "width": 512,
              "height": 512
            }
          },
          "mainEntityOfPage": {
            "@type": "WebPage",
            "@id": "https://papaninteraktif.com/jurnal-guru/pembelajaran-matematika-interaktif-menggunakan-ifp"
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
              "item": "https://papaninteraktif.com/"
            },
            {
              "@type": "ListItem",
              "position": 2,
              "name": "Jurnal Guru",
              "item": "https://papaninteraktif.com/jurnal-guru"
            },
            {
              "@type": "ListItem",
              "position": 3,
              "name": "Pembelajaran Matematika Interaktif Menggunakan IFP",
              "item": "https://papaninteraktif.com/jurnal-guru/pembelajaran-matematika-interaktif-menggunakan-ifp"
            }
          ]
        }
      ], {
      lang: 'id',
      title: document.title,
      canonical: 'https://papaninteraktif.com/jurnal-guru/pembelajaran-matematika-interaktif-menggunakan-ifp',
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
            <ol className="flex items-center space-x-2 text-sm text-gray-500 font-medium">
              <li>
                <a href="/" onClick={(e) => { e.preventDefault(); navigateTo('home', '/'); }} className="hover:text-blue-600 transition-colors">Beranda</a>
              </li>
              <li><span aria-hidden="true" className="opacity-50 mx-1">/</span></li>
              <li>
                <a href="/jurnal-guru" onClick={(e) => { e.preventDefault(); onBack(); }} className="hover:text-blue-600 transition-colors">Jurnal Guru</a>
              </li>
              <li><span aria-hidden="true" className="opacity-50 mx-1">/</span></li>
              <li aria-current="page" className="text-[#0C1A69]">Pembelajaran Matematika Interaktif</li>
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
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider">Matematika</span>
                <h1 className="text-3xl md:text-5xl font-black text-[#0C1A69] mt-6 mb-4 leading-tight">
                  Pembelajaran Matematika Interaktif Menggunakan IFP
                </h1>
                <p className="text-sm font-bold text-gray-500">Oleh: Deni Ranoptri, M.Pd</p>
              </header>

              <div className="animate-fadeIn space-y-6 text-justify">
                <p className="text-xl text-gray-600 font-semibold mb-8 leading-relaxed italic border-l-4 border-blue-400 pl-4">
                  "Matematika bukan sekadar menghafal rumus, melainkan kemampuan memanipulasi bentuk, mengurai pola, dan melihat logika. Interactive Flat Panel (IFP) memberikan dimensi baru di mana angka dan bangun ruang dapat disentuh, digeser, dan dibongkar pasang."
                </p>

                <p>
                  Bagaimana guru dapat membuat pelajaran matematika menjadi sesuatu yang hidup dan berwujud bagi siswa? <strong>Pembelajaran matematika interaktif menggunakan IFP</strong> adalah salah satu kunci untuk mengubah abstraksi angka menjadi pengalaman konkret. Melalui layar sentuh interaktif berukuran besar, konsep-konsep rumit tidak lagi hanya berada di atas kertas, tetapi dapat divisualisasikan, disentuh, dan dimanipulasi secara langsung oleh siswa di depan kelas.
                </p>

                <h2 className="text-2xl font-black text-[#0C1A69] pt-4">1. Apa yang Dimaksud Pembelajaran Matematika Interaktif Menggunakan IFP?</h2>
                <p>
                  Secara esensial, <em>pembelajaran matematika menggunakan IFP</em> adalah proses pembelajaran numerasi di mana siswa berinteraksi langsung dengan antarmuka digital untuk mengurai masalah matematis. Ini bukan tentang guru yang menulis rumus di papan tulis digital, melainkan tentang siswa yang maju ke depan, memutar bangun geometri virtual, menarik garis singgung lingkaran, dan memanipulasi potongan pecahan hingga membentuk satu kesatuan yang utuh.
                </p>

                <h2 className="text-2xl font-black text-[#0C1A69] pt-4">2. Mengapa Matematika Membutuhkan Visualisasi dan Manipulasi Objek?</h2>
                <p>
                  Banyak siswa mengalami kecemasan matematika (<em>math anxiety</em>) karena mereka dipaksa langsung berpikir pada tahap simbolik (angka dan huruf) tanpa melewati tahap konkret (objek fisik) dan ikonis (gambar). Otak manusia memproses konsep kuantitas jauh lebih cepat jika divisualisasikan. <strong>Visualisasi matematika dengan layar interaktif</strong> menyediakan "jembatan visual" tersebut. 
                </p>

                <AdSenseInArticle />

                <h2 className="text-2xl font-black text-[#0C1A69] pt-4">3. IFP sebagai Papan Eksplorasi Matematika</h2>
                <p>
                  IFP harus diperlakukan sebagai <em>papan eksplorasi</em>, bukan layar presentasi. Kanvas tak terbatas (<em>infinite canvas</em>) pada fitur <em>whiteboard</em> bawaan IFP memungkinkan ruang kerja yang tak pernah habis. Siswa dapat memperkecil <em>zoom</em> untuk melihat keseluruhan alur pengerjaan masalah aljabar yang panjang, atau memperbesar untuk fokus pada satu grafik fungsi yang kompleks.
                </p>

                <h2 className="text-2xl font-black text-[#0C1A69] pt-4">4. Perbedaan Menjadikan IFP Sekadar Layar dengan Menjadikannya Media Belajar</h2>
                <p>
                  Banyak guru jatuh pada perangkap menjadikan IFP hanya sebagai "proyektor mahal" yang memutar slide PowerPoint berisi kumpulan soal. <strong>Media pembelajaran matematika dengan IFP</strong> baru benar-benar berfungsi jika layar tersebut digeser (<em>swiped</em>), disentuh, dan dicorat-coret oleh siswa.
                </p>

                <h2 className="text-2xl font-black text-[#0C1A69] pt-4">5. Aktivitas Eksplorasi Bilangan</h2>
                <p>
                  Gunakan aplikasi <em>number line</em> (garis bilangan) interaktif. Minta siswa menggeser seekor "katak digital" melompat 3 langkah ke kanan dan 5 langkah ke kiri untuk menanamkan pemahaman penjumlahan bilangan bulat positif dan negatif. Operasi ini menuntut keterlibatan motorik yang akan memperkuat memori prosedural mereka.
                </p>

                <h2 className="text-2xl font-black text-[#0C1A69] pt-4">6. Aktivitas Pecahan Menggunakan Objek Visual</h2>
                <p>
                  Menjelaskan pecahan senilai (misalnya 1/2 = 2/4 = 4/8) sangat sulit jika hanya menggunakan angka. Tampilkan gambar pizza virtual di IFP. Biarkan siswa menggunakan ujung jarinya untuk "mengiris" pizza tersebut menjadi beberapa bagian yang ekuivalen. Mereka dapat menumpuk potongan 2/4 tepat di atas potongan 1/2 untuk membuktikan sendiri bahwa ukurannya sama persis.
                </p>

                <h2 className="text-2xl font-black text-[#0C1A69] pt-4">7. Aktivitas Geometri dengan Bentuk yang Dapat Dipindahkan</h2>
                <p>
                  Untuk mengajarkan jaring-jaring kubus atau limas, perangkat lunak geometri 3D di IFP sangat tak tertandingi. Siswa bisa merobohkan kubus 3D menjadi jaring-jaring 2D hanya dengan gestur "membuka" menggunakan dua jari (<em>pinch to open</em>). Mereka bisa memutar bangun tersebut 360 derajat untuk menghitung jumlah titik sudut atau rusuk yang tersembunyi di belakang pandangan.
                </p>

                <h2 className="text-2xl font-black text-[#0C1A69] pt-4">8. Aktivitas Pengukuran</h2>
                <p>
                  Buka aplikasi penggaris, busur derajat, atau jangka virtual di atas IFP. Tampilkan peta atau gambar sudut segitiga, lalu tugaskan siswa untuk meletakkan busur transparan digital tersebut secara presisi di atas titik sudut untuk melakukan pembacaan ukur, melatih keakuratan spasial.
                </p>

                <h2 className="text-2xl font-black text-[#0C1A69] pt-4">9. Aktivitas Pola dan Hubungan</h2>
                <p>
                  <strong>Aktivitas numerasi menggunakan IFP</strong> bisa diawali dengan permainan tebak pola. Guru meletakkan balok warna-warni secara sekuensial (merah, biru, merah, biru). Siswa diminta menyeret palet warna ke kanvas untuk melanjutkan deret pola tersebut, yang kemudian dapat dielevasi menjadi deret aritmatika angka.
                </p>

                <h2 className="text-2xl font-black text-[#0C1A69] pt-4">10. Aktivitas Operasi Hitung</h2>
                <p>
                  Bagi layar IFP menjadi dua hingga empat kuadran terpisah menggunakan fitur <em>split-screen</em>. Munculkan soal operasi perkalian bersusun. Panggil empat siswa untuk beradu cepat menghitung langsung di layar kuadran mereka masing-masing menggunakan <em>stylus pen</em>.
                </p>

                <h2 className="text-2xl font-black text-[#0C1A69] pt-4">11. Aktivitas Numerasi Kontekstual</h2>
                <p>
                  Proyeksikan gambar menu restoran lengkap dengan harganya. Berikan "uang virtual" kepada siswa di layar. Siswa harus melakukan simulasi transaksi pembelian makanan dan menghitung kembalian uangnya. Inilah esensi dari <strong>pembelajaran numerasi dengan Interactive Flat Panel</strong> yang kontekstual.
                </p>

                <h2 className="text-2xl font-black text-[#0C1A69] pt-4">12. Drag-and-Drop untuk Klasifikasi atau Pengelompokan</h2>
                <p>
                  Buatlah dua lingkaran diagram Venn raksasa di layar. Labeli dengan "Bilangan Prima" dan "Bilangan Genap". Berikan siswa kumpulan angka acak. Siswa harus memindahkan angka-angka tersebut ke area irisan yang tepat.
                </p>

                <h2 className="text-2xl font-black text-[#0C1A69] pt-4">13. Menulis Langkah Penyelesaian di Layar</h2>
                <p>
                  Jangan menyembunyikan proses. Mintalah siswa mengurai alur logika persamaan aljabar selangkah demi selangkah. Dengan alat rekam layar (<em>screen record</em>) internal pada IFP, seluruh guratan tulisan siswa dapat direkam dan dibagikan ke grup kelas sebagai bahan belajar ulangan.
                </p>

                <h2 className="text-2xl font-black text-[#0C1A69] pt-4">14. Membandingkan Strategi Penyelesaian Siswa</h2>
                <p>
                  Kirimkan tugas soal cerita matematika ke perangkat <em>chromebook</em> atau tablet milik siswa. Gunakan fitur <em>screencast/mirroring</em> nirkabel (seperti fitur yang dibahas pada <a href="/jurnal-guru/pembelajaran-kolaboratif-menggunakan-ifp-di-kelas" onClick={(e) => { e.preventDefault(); navigateTo('articleCollaborativeIfp', '/jurnal-guru/pembelajaran-kolaboratif-menggunakan-ifp-di-kelas'); }} className="text-blue-700 hover:underline font-bold">pembelajaran kolaboratif menggunakan IFP</a>) untuk memproyeksikan empat layar siswa secara serentak ke IFP. Ajak kelas mendiskusikan mengapa Siswa A menggunakan pembagian bersusun sementara Siswa B menggunakan metode pengurangan berulang.
                </p>

                <h2 className="text-2xl font-black text-[#0C1A69] pt-4">15. Menampilkan Kesalahan Sebagai Bahan Diskusi</h2>
                <p>
                  Ketika seorang siswa melakukan kesalahan pada <strong>soal matematika interaktif menggunakan IFP</strong>, itu adalah tambang emas pedagogis. Lingkari langkah yang keliru dengan tinta digital warna merah, lalu lemparkan pertanyaan kepada kelas: <em>"Di langkah mana teman kalian melakukan loncatan logika yang terlewat?"</em>
                </p>

                <h2 className="text-2xl font-black text-[#0C1A69] pt-4">16. Permainan Matematika Edukatif Menggunakan IFP</h2>
                <p>
                  Menyelingi proses dengan <a href="/game-edukasi-ifp" onClick={(e) => { e.preventDefault(); navigateTo('hubIfp', '/game-edukasi-ifp'); }} className="text-blue-700 hover:underline font-bold">game edukasi IFP</a> dapat mengikis ketegangan ruang kelas. Permainan mencocokkan jumlah, kuis adu cepat perkalian, atau teka-teki logika ruang (<em>spatial logic</em>) membangun kompetisi sehat yang memacu otomatisasi penghitungan dasar.
                </p>

                <div className="bg-blue-50/70 p-5 md:p-6 rounded-2xl border border-blue-100 space-y-4 text-sm md:text-base text-left my-4">
                  <h3 className="font-black text-lg text-[#0C1A69]">Pemetaan Game Matematika &amp; Numerasi Berdasarkan Topik dan Audiens Katalog</h3>
                  <div>
                    <h4 className="font-bold text-[#0C1A69] mb-1">PAUD/TK &amp; SD Kelas 1–3 (Bilangan &amp; Hitung Dasar)</h4>
                    <ul className="list-disc pl-5 space-y-1.5 text-gray-700">
                      <li>
                        <a href="/game/basket-angka-junior" onClick={(e) => handleSpaLink(e, 'gameDetail', '/game/basket-angka-junior')} className="text-blue-700 font-bold underline decoration-blue-300 underline-offset-2 hover:text-blue-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0C1A69] rounded">
                          Basket Angka Junior
                        </a>{' '}
                        — Pengenalan bilangan, urutan angka, serta penjumlahan dan pengurangan dasar.
                      </li>
                      <li>
                        <a href="/game/junior-race-academy" onClick={(e) => handleSpaLink(e, 'gameDetail', '/game/junior-race-academy')} className="text-blue-700 font-bold underline decoration-blue-300 underline-offset-2 hover:text-blue-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0C1A69] rounded">
                          JUNIOR RACE ACADEMY
                        </a>{' '}
                        — Latihan penjumlahan, pengurangan, dan aktivitas hitung gambar (lihat juga{' '}
                        <a href="/game-edukasi-anak" onClick={(e) => handleSpaLink(e, 'hubKids', '/game-edukasi-anak')} className="text-blue-700 font-bold underline decoration-blue-300 underline-offset-2 hover:text-blue-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0C1A69] rounded">
                          Koleksi Game Edukasi Anak
                        </a>
                        ).
                      </li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-bold text-[#0C1A69] mb-1">SD Kelas 1–6 (Operasi Hitung, Pecahan, Desimal &amp; Geometri Dasar)</h4>
                    <ul className="list-disc pl-5 space-y-1.5 text-gray-700">
                      <li>
                        <a href="/game/wonder-math-arena" onClick={(e) => handleSpaLink(e, 'gameDetail', '/game/wonder-math-arena')} className="text-blue-700 font-bold underline decoration-blue-300 underline-offset-2 hover:text-blue-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0C1A69] rounded">
                          Wonder Math Arena
                        </a>{' '}
                        — Tercatat memuat 17 materi numerasi SD (operasi hitung dasar, pecahan, desimal, dan geometri).
                      </li>
                      <li>
                        <a href="/game/gebuk-guling-matematika" onClick={(e) => handleSpaLink(e, 'gameDetail', '/game/gebuk-guling-matematika')} className="text-blue-700 font-bold underline decoration-blue-300 underline-offset-2 hover:text-blue-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0C1A69] rounded">
                          GEBUK GULING MATEMATIKA
                        </a>{' '}
                        — Kecepatan berhitung mental penjumlahan, pengurangan, perkalian, pembagian, dan campuran.
                      </li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-bold text-[#0C1A69] mb-1">Topik Spesifik (Audiens Katalog SD–SMP / SD–SMA)</h4>
                    <ul className="list-disc pl-5 space-y-1.5 text-gray-700">
                      <li>
                        <a href="/game/martabak-pecahan" onClick={(e) => handleSpaLink(e, 'gameDetail', '/game/martabak-pecahan')} className="text-blue-700 font-bold underline decoration-blue-300 underline-offset-2 hover:text-blue-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0C1A69] rounded">
                          Martabak Pecahan
                        </a>{' '}
                        — Pemahaman konsep dasar pecahan matematika.
                      </li>
                      <li>
                        <a href="/game/si-taktik" onClick={(e) => handleSpaLink(e, 'gameDetail', '/game/si-taktik')} className="text-blue-700 font-bold underline decoration-blue-300 underline-offset-2 hover:text-blue-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0C1A69] rounded">
                          Si Taktik
                        </a>{' '}
                        — Logika matematika, urutan nilai, dan pemahaman garis bilangan.
                      </li>
                      <li>
                        <a href="/game/geo-squad" onClick={(e) => handleSpaLink(e, 'gameDetail', '/game/geo-squad')} className="text-blue-700 font-bold underline decoration-blue-300 underline-offset-2 hover:text-blue-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0C1A69] rounded">
                          Geo Squad
                        </a>{' '}
                        &amp;{' '}
                        <a href="/game/ruang-io" onClick={(e) => handleSpaLink(e, 'gameDetail', '/game/ruang-io')} className="text-blue-700 font-bold underline decoration-blue-300 underline-offset-2 hover:text-blue-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0C1A69] rounded">
                          Ruang.io
                        </a>{' '}
                        — Pengenalan bangun datar, bangun ruang, dan pemahaman spasial 3D.
                      </li>
                      <li>
                        <a href="/game/porogapit-arena" onClick={(e) => handleSpaLink(e, 'gameDetail', '/game/porogapit-arena')} className="text-blue-700 font-bold underline decoration-blue-300 underline-offset-2 hover:text-blue-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0C1A69] rounded">
                          Porogapit Arena
                        </a>{' '}
                        — Langkah terstruktur pembagian bersusun (porogapit) dan ketelitian kalkulasi.
                      </li>
                      <li>
                        <a href="/game/numeriq-math" onClick={(e) => handleSpaLink(e, 'gameDetail', '/game/numeriq-math')} className="text-blue-700 font-bold underline decoration-blue-300 underline-offset-2 hover:text-blue-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0C1A69] rounded">
                          NUMERIQ Math
                        </a>{' '}
                        (katalog: SD, SMP),{' '}
                        <a href="/game/math-domino-arena" onClick={(e) => handleSpaLink(e, 'gameDetail', '/game/math-domino-arena')} className="text-blue-700 font-bold underline decoration-blue-300 underline-offset-2 hover:text-blue-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0C1A69] rounded">
                          Math Domino Arena
                        </a>
                        , dan{' '}
                        <a href="/game/jejak-angka" onClick={(e) => handleSpaLink(e, 'gameDetail', '/game/jejak-angka')} className="text-blue-700 font-bold underline decoration-blue-300 underline-offset-2 hover:text-blue-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0C1A69] rounded">
                          Jejak Angka
                        </a>{' '}
                        — Operasi aritmetika, logika matriks angka, strategi memilih angka, dan pemecahan masalah numerasi.
                      </li>
                    </ul>
                  </div>
                  <p className="text-xs md:text-sm text-gray-600 border-t border-blue-200 pt-3">
                    <strong>Catatan cakupan jenjang:</strong> Label audiens luas seperti <em>SD, SMP, SMA</em> pada katalog portal menunjukkan bahwa permainan dapat dimanfaatkan sebagai latihan kelancaran hitung atau pemanasan lintas jenjang, bukan bukti cakupan menyeluruh seluruh materi kurikulum setiap tingkat kelas. Guru tetap perlu meninjau kesesuaian topik dengan tujuan pembelajaran kelasnya.
                  </p>
                </div>

                <h2 className="text-2xl font-black text-[#0C1A69] pt-4">17. Aktivitas Individu vs Pasangan vs Kelompok</h2>
                <p>
                  Variasikan dinamika kelas. Kadang siswa maju sendiri (individu), namun lebih sering biarkan mereka maju berpasangan, di mana satu anak memegang <em>stylus</em> dan temannya menjadi pembisik komando. Untuk skala lebih besar, gunakan metode estafet (tiap anak kelompok maju menyelesaikan satu langkah baris persamaan, lalu memberikan pen ke temannya).
                </p>

                <h2 className="text-2xl font-black text-[#0C1A69] pt-4">18. Bagaimana Guru Menghindari Siswa Hanya Menjadi Penonton</h2>
                <p>
                  Bystander effect (efek penonton) mengintai saat IFP digunakan. Terapkan strategi <a href="/jurnal-guru/strategi-pengelolaan-kelas-menggunakan-ifp" onClick={(e) => { e.preventDefault(); navigateTo('articleClassroomManagementIfp', '/jurnal-guru/strategi-pengelolaan-kelas-menggunakan-ifp'); }} className="text-blue-700 hover:underline font-bold">pengelolaan kelas menggunakan IFP</a>. Berikan lembar kerja (LKPD) yang sama kepada audiens yang duduk. Mereka harus mengerjakan di bangku secara simultan selagi temannya mengerjakan di layar utama, lalu mengonfrontasi jawabannya.
                </p>

                <h2 className="text-2xl font-black text-[#0C1A69] pt-4">19. Strategi Rotasi Siswa ke Depan Layar</h2>
                <p>
                  Gunakan aplikasi <em>Spinner</em> (Roda Keberuntungan) acak yang ditampilkan membesar di layar untuk memanggil nama anak secara <em>random</em>. Ini menjaga seluruh kelas dalam mode awas (<em>alert</em>) karena siapa pun bisa tertunjuk ke depan kapan saja.
                </p>

                <h2 className="text-2xl font-black text-[#0C1A69] pt-4">20. Asesmen Formatif Sederhana Melalui Aktivitas Matematika</h2>
                <p>
                  IFP merupakan alat instan untuk <a href="/jurnal-guru/asesmen-formatif-menggunakan-ifp-di-kelas" onClick={(e) => { e.preventDefault(); navigateTo('articleAssessmentIfp', '/jurnal-guru/asesmen-formatif-menggunakan-ifp-di-kelas'); }} className="text-blue-700 hover:underline font-bold">asesmen formatif</a>. Munculkan grafik koordinat Kartesius kosong. Minta siswa memplot titik (3, -2). Kepresisian sentuhan mereka memberikan data valid langsung ke mata guru, seketika saat itu juga.
                </p>

                <h2 className="text-2xl font-black text-[#0C1A69] pt-4">21. Refleksi Matematika Menggunakan IFP</h2>
                <p>
                  Di menit akhir, terapkan <a href="/jurnal-guru/refleksi-pembelajaran-menggunakan-ifp-di-kelas" onClick={(e) => { e.preventDefault(); navigateTo('articleReflectionIfp', '/jurnal-guru/refleksi-pembelajaran-menggunakan-ifp-di-kelas'); }} className="text-blue-700 hover:underline font-bold">refleksi pembelajaran</a>. Minta siswa maju satu-satu untuk menempelkan "sticky notes" digital (bawaan IFP) berisi satu hal paling menantang dari materi persamaan linier hari ini di sebuah kuadran evaluasi di layar.
                </p>

                <h2 className="text-2xl font-black text-[#0C1A69] pt-4">22. Integrasi dengan Pembelajaran Mendalam Secara Wajar</h2>
                <p>
                  <a href="/jurnal-guru/pembelajaran-mendalam-menggunakan-ifp-di-kelas" onClick={(e) => { e.preventDefault(); navigateTo('articleDeepLearningIfp', '/jurnal-guru/pembelajaran-mendalam-menggunakan-ifp-di-kelas'); }} className="text-blue-700 hover:underline font-bold">Pembelajaran mendalam (Deep Learning)</a> dalam matematika tidak terjadi saat siswa hafal tabel perkalian, melainkan saat mereka mendeteksi pola perkalian tersebut, misalnya menyadari pola angka satuan pada kelipatan angka 9. 
                </p>

                <h2 className="text-2xl font-black text-[#0C1A69] pt-4">23. Contoh Penerapan pada SD</h2>
                <p>
                  Menghitung uang koin kembalian, menimbang buah secara virtual di timbangan lengan ganda, dan membandingkan volume air berwarna dalam tiga gelas ukur dengan kapasitas yang berbeda.
                </p>

                <h2 className="text-2xl font-black text-[#0C1A69] pt-4">24. Contoh Penerapan pada SMP</h2>
                <p>
                  Visualisasi Teorema Pythagoras dengan menyusun puluhan bujur sangkar kecil berukuran 1x1 satuan untuk membuktikan sisi a² + b² = c² secara fisik (<em>puzzle</em>) di atas layar.
                </p>

                <h2 className="text-2xl font-black text-[#0C1A69] pt-4">25. Contoh Skenario Pembelajaran 2 JP: Menemukan Luas dan Keliling Bangun Datar</h2>
                <div className="bg-blue-50/50 p-6 rounded-2xl border border-blue-100 text-sm md:text-base space-y-4 shadow-sm text-gray-700 my-6">
                  <h3 className="font-bold text-lg text-[#0C1A69] border-b border-blue-200 pb-2">Skenario Praktis 2 JP (70 Menit)</h3>
                  <ul className="list-disc pl-6 space-y-3">
                    <li><strong>Tujuan Pembelajaran:</strong> Siswa membedakan konsep Keliling (pagar) dan Luas (karpet) pada persegi panjang, dan mampu memformulasikan rumusnya secara mandiri.</li>
                    <li><strong>Pertanyaan Pemantik (5 Menit):</strong> Guru memunculkan denah petak sawah. <em>"Jika Pak Tani ingin memasang kawat duri, dan menanam padi, manakah yang butuh keliling dan manakah yang butuh luas?"</em></li>
                    <li><strong>Aktivitas Awal (10 Menit):</strong> Memanfaatkan aplikasi manipulasi bangun datar di IFP, guru meminta siswa mewarnai batas luar (garis tepi) dengan warna merah, dan mengisi area dalamnya dengan warna hijau pakai kaleng cat digital.</li>
                    <li><strong>Eksplorasi Menggunakan IFP (20 Menit):</strong> Guru menampilkan grid petak persegi berukuran 1x1 cm. Beberapa kelompok siswa dipanggil bergantian. Mereka harus menyusun 12 balok petak kecil ini menjadi persegi panjang yang berbeda (misal: 1x12, 2x6, 3x4). Setiap formasi difoto/ditangkap layar oleh IFP.</li>
                    <li><strong>Diskusi Strategi (15 Menit):</strong> Ke-3 gambar formasi tersebut dipajang berjajar di layar. Guru menanyakan, <em>"Semuanya memiliki luas 12 petak (karena baloknya 12). Tapi mari kita hitung sisi luarnya (kelilingnya). Mana yang kelilingnya paling panjang?"</em></li>
                    <li><strong>Latihan & Asesmen Formatif (15 Menit):</strong> Siswa kembali ke LKPD mereka untuk merancang bangun datar mereka sendiri dengan luas 24 satuan, lalu secara mandiri menentukan kelilingnya. Guru berkeliling.</li>
                    <li><strong>Refleksi & Penutup (5 Menit):</strong> Seorang anak diminta maju ke IFP, mengetikkan kesimpulan final di <em>whiteboard</em>: <em>"Bentuk yang melar memanjang butuh kawat duri lebih banyak daripada bentuk yang mendekati persegi."</em></li>
                  </ul>
                </div>

                <h2 className="text-2xl font-black text-[#0C1A69] pt-4">26. Kesalahan Umum Guru Ketika Menggunakan IFP untuk Matematika</h2>
                <ul className="list-disc pl-6 space-y-3">
                  <li><strong>Monolog Papan Tulis:</strong> Guru membelakangi siswa selama 15 menit penuh untuk menulis rumus aljabar yang panjang lebar, persis seperti zaman kapur, tanpa memanfaatkan keunggulan media interaktif sama sekali.</li>
                  <li><strong>Terlalu Sibuk dengan Software:</strong> Terlalu asyik memoles warna-warni grafik namun lupa menanyakan <em>reasoning</em> (alasan) matematika di baliknya. Estetika mengalahkan pemahaman substansi.</li>
                  <li><strong>Mengecilkan Skala Font:</strong> Meng-<em>import</em> lembar PDF buku cetak langsung ke IFP tanpa memperbesar font, sehingga siswa di barisan belakang menyipitkan mata saat mencoba membaca operasi pangkat.</li>
                </ul>

                <h2 className="text-2xl font-black text-[#0C1A69] pt-4">27. Checklist Guru Sebelum Pembelajaran</h2>
                <ul className="list-none space-y-2 font-medium text-gray-600">
                  <li><span className="text-blue-500 mr-2">✓</span> Apakah objek matematika yang ditampilkan dapat digeser, diputar, atau diperbesar oleh siswa?</li>
                  <li><span className="text-blue-500 mr-2">✓</span> Apakah saya sudah merencanakan titik jeda (<em>pause</em>) untuk memberi kesempatan audiens menebak langkah penyelesaian selanjutnya?</li>
                  <li><span className="text-blue-500 mr-2">✓</span> Apakah tinggi elemen gambar (atau soal interaktif) di IFP dapat dijangkau oleh rentangan tangan siswa SD yang terpendek di kelas saya?</li>
                </ul>

                <h2 className="text-2xl font-black text-[#0C1A69] pt-4">28. Penutup</h2>
                <p>
                  Pada akhirnya, <strong>pembelajaran matematika interaktif menggunakan IFP</strong> memberikan napas baru bagi kelas numerasi yang sebelumnya kerap terjebak pada kemonotonan metode ceramah. Keberhasilan hakiki tidak dinilai dari seberapa rumit fitur aplikasi yang mampu guru operasikan, melainkan dari seberapa riuh debat antarsiswa ketika membuktikan geometri sudut di depan layar besar tersebut. Teruslah bereksperimen, izinkan murid melakukan kesalahan di atas kanvas digital tersebut, dan jadikan IFP sebagai arena bermain angka yang menyenangkan. Mulailah eksplorasi selanjutnya di <a href="/jurnal-guru/modul-ajar-menggunakan-ifp-untuk-pembelajaran-interaktif" onClick={(e) => { e.preventDefault(); navigateTo('articleModuleIfp', '/jurnal-guru/modul-ajar-menggunakan-ifp-untuk-pembelajaran-interaktif'); }} className="text-blue-700 hover:underline font-bold">merancang modul ajar interaktif</a> Anda.
                </p>
              </div>
            </article>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ArticleMatematikaIfp;
