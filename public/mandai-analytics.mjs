const ID = 'G-HQ477L7K0H';
const KEY = 'mandai-analytics-adult-choice-v1';
const allowed = new Set(["/", "/en/", "/game/Aksi%20Ambulans", "/en/game/Aksi%20Ambulans", "/game/banua-fruit-blast", "/en/game/banua-fruit-blast", "/game/basket-angka-junior", "/en/game/basket-angka-junior", "/game/bawal-junior", "/en/game/bawal-junior", "/game/bee-english-arena", "/en/game/bee-english-arena", "/game/celestial-weaver", "/en/game/celestial-weaver", "/game/chicken-race-junior", "/en/game/chicken-race-junior", "/game/cocok-logi", "/en/game/cocok-logi", "/game/color-link-junior", "/en/game/color-link-junior", "/game/Gass%20Damkar", "/en/game/Gass%20Damkar", "/game/detektif-cilik", "/en/game/detektif-cilik", "/game/doodle", "/en/game/doodle", "/game/dunia-hewan", "/en/game/dunia-hewan", "/game/gabung-ceria", "/en/game/gabung-ceria", "/game/gebuk-guling-matematika", "/en/game/gebuk-guling-matematika", "/game/geo-squad", "/en/game/geo-squad", "/game/helirescue", "/en/game/helirescue", "/game/jagoan-kata", "/en/game/jagoan-kata", "/game/kancil", "/en/game/kancil", "/game/Jalur%20Huruf", "/en/game/Jalur%20Huruf", "/game/jejak-angka", "/en/game/jejak-angka", "/game/junior-race-academy", "/en/game/junior-race-academy", "/game/kata-gol", "/en/game/kata-gol", "/game/ketapel-sakti", "/en/game/ketapel-sakti", "/game/belajar-angka", "/en/game/belajar-angka", "/game/traditional", "/en/game/traditional", "/game/mancing-kata", "/en/game/mancing-kata", "/game/martabak-pecahan", "/en/game/martabak-pecahan", "/game/math-domino-arena", "/en/game/math-domino-arena", "/game/mesin-koleksi", "/en/game/mesin-koleksi", "/game/numeriq-math", "/en/game/numeriq-math", "/game/nusaboard", "/en/game/nusaboard", "/game/pendekar-balon", "/en/game/pendekar-balon", "/game/space-war", "/en/game/space-war", "/game/porogapit-arena", "/en/game/porogapit-arena", "/game/puzzle", "/en/game/puzzle", "/game/rimba-pedia", "/en/game/rimba-pedia", "/game/ruang-io", "/en/game/ruang-io", "/game/Petualangan%20Satu%20Garis", "/en/game/Petualangan%20Satu%20Garis", "/game/mewarnai", "/en/game/mewarnai", "/game/sciencelink", "/en/game/sciencelink", "/game/si-pemanah", "/en/game/si-pemanah", "/game/si-taktik", "/en/game/si-taktik", "/game/tanzib", "/en/game/tanzib", "/game/adu-tarik-dino", "/en/game/adu-tarik-dino", "/game/tarik-tambang", "/en/game/tarik-tambang", "/game/tatap-hap", "/en/game/tatap-hap", "/game/water-hero-junior", "/en/game/water-hero-junior", "/game/wonder-math-arena", "/en/game/wonder-math-arena", "/jurnal-guru/aktivitas-ipa-interaktif-menggunakan-ifp-di-kelas", "/jurnal-guru/asesmen-autentik-menggunakan-ifp-di-kelas", "/en/journal/authentic-assessment-using-interactive-flat-panel", "/jurnal-guru/asesmen-diagnostik-menggunakan-ifp-di-kelas", "/en/journal/diagnostic-assessment-using-interactive-flat-panel", "/jurnal-guru/blended-learning-station-rotation-menggunakan-ifp", "/en/journal/blended-learning-station-rotation-using-ifp", "/jurnal-guru/memaksimalkan-ifp-sebagai-media-pembelajaran-interaktif", "/jurnal-guru/cara-memilih-ifp-untuk-pembelajaran-di-sekolah", "/jurnal-guru/asesmen-formatif-menggunakan-ifp-di-kelas", "/en/journal/formative-assessment-using-interactive-flat-panel", "/jurnal-guru/fitur-ifp-untuk-pembelajaran-interaktif", "/jurnal-guru/game-ifp", "/en/journal/interactive-whiteboard-games", "/jurnal-guru/game-koding-kecerdasan-artifisial-ifp", "/jurnal-guru/game-pendidikan-agama-islam-interaktif-ifp", "/jurnal-guru/game-pendidikan-pancasila-interaktif-menggunakan-ifp", "/jurnal-guru/game-pjok-interaktif-menggunakan-ifp", "/jurnal-guru/game-seni-rupa-interaktif-menggunakan-ifp", "/jurnal-guru/gamifikasi-pembelajaran-menggunakan-ifp", "/en/journal/gamification-using-interactive-flat-panel", "/jurnal-guru/aktivitas-bahasa-indonesia-interaktif-menggunakan-ifp-di-kelas", "/jurnal-guru/aktivitas-ips-interaktif-menggunakan-ifp-di-kelas", "/jurnal-guru/aktivitas-matematika-interaktif-menggunakan-ifp-di-kelas", "/jurnal-guru/aktivitas-pembelajaran-interaktif-menggunakan-ifp-di-kelas", "/jurnal-guru/literasi-digital-menggunakan-ifp-di-kelas", "/jurnal-guru/flipped-classroom-menggunakan-ifp", "/en/journal/flipped-classroom-using-interactive-flat-panel", "/jurnal-guru/modul-ajar-menggunakan-ifp-untuk-pembelajaran-interaktif", "/jurnal-guru/panduan-menggunakan-ifp-untuk-pembelajaran-interaktif-di-kelas", "/jurnal-guru/pembelajaran-bahasa-indonesia-interaktif-menggunakan-ifp", "/jurnal-guru/pembelajaran-bahasa-inggris-interaktif-menggunakan-ifp", "/jurnal-guru/pembelajaran-berbasis-inkuiri-menggunakan-ifp", "/en/journal/inquiry-based-learning-using-interactive-flat-panel", "/jurnal-guru/pembelajaran-berbasis-masalah-menggunakan-ifp", "/en/journal/problem-based-learning-using-interactive-flat-panel", "/jurnal-guru/pembelajaran-berbasis-proyek-menggunakan-ifp", "/en/journal/project-based-learning-using-interactive-flat-panel", "/jurnal-guru/pembelajaran-berbasis-visual-menggunakan-ifp", "/en/journal/visual-learning-using-interactive-flat-panel", "/jurnal-guru/pembelajaran-berdiferensiasi-menggunakan-ifp-di-kelas", "/en/journal/differentiated-learning-using-interactive-flat-panel", "/jurnal-guru/pembelajaran-inklusif-menggunakan-ifp-di-kelas", "/jurnal-guru/pembelajaran-ips-interaktif-menggunakan-ifp", "/jurnal-guru/pembelajaran-kolaboratif-menggunakan-ifp-di-kelas", "/en/journal/collaborative-learning-using-interactive-flat-panel", "/jurnal-guru/pembelajaran-kooperatif-menggunakan-ifp", "/en/journal/cooperative-learning-using-interactive-flat-panel", "/jurnal-guru/pembelajaran-matematika-interaktif-menggunakan-ifp", "/jurnal-guru/pembelajaran-mendalam-menggunakan-ifp-di-kelas", "/en/journal/meaningful-learning-using-interactive-flat-panel", "/jurnal-guru/pembelajaran-sosial-emosional-menggunakan-ifp", "/en/journal/social-emotional-learning-using-interactive-flat-panel", "/jurnal-guru/pembelajaran-steam-menggunakan-ifp", "/en/journal/steam-learning-using-interactive-flat-panel", "/jurnal-guru/refleksi-pembelajaran-menggunakan-ifp-di-kelas", "/en/journal/reflective-learning-using-interactive-flat-panel", "/jurnal-guru/strategi-pengelolaan-kelas-menggunakan-ifp", "/en/journal/classroom-management-using-interactive-flat-panel", "/jurnal-guru/pengembangan-mpi-addie-mdlc", "/jurnal-guru/contoh-mpi-paud-tk", "/jurnal-guru/mpi-sekolah-dasar", "/en/journal/interactive-multimedia-development-addie-mdlc", "/en/journal/interactive-multimedia-preschool-kindergarten", "/en/journal/interactive-multimedia-primary-school", "/jurnal-guru/laboratorium-maya-simulasi-3d", "/jurnal-guru/video-pembelajaran-interaktif", "/jurnal-guru/validasi-evaluasi-mpi", "/en/journal/virtual-laboratories-3d-simulation", "/en/journal/interactive-educational-video", "/en/journal/interactive-multimedia-validation-evaluation", "/jurnal-guru/media-pembelajaran-interaktif-berbasis-video", "/en/journal/interactive-video-based-learning-media", "/jurnal-guru/video-pembelajaran-interaktif-dengan-kuis", "/en/journal/interactive-educational-videos-with-quizzes", "/jurnal-guru/video-interaktif-untuk-ifp", "/en/journal/interactive-videos-for-smartboards", "/jurnal-guru/video-pemantik-pembelajaran", "/en/journal/lesson-starter-videos", "/jurnal-guru/multimedia-pembelajaran-interaktif", "/en/journal/interactive-educational-multimedia", "/jurnal-guru/contoh-media-pembelajaran-interaktif", "/en/journal/interactive-learning-resources-for-teachers", "/jurnal-guru/media-pembelajaran-interaktif-gratis", "/en/journal/free-interactive-learning-resources", "/en/game/ai-basketball", "/en/learning/dream-job-city", "/en/learning/my-amazing-self", "/en/learning/my-happy-family", "/game/ai-basketball", "/learning/dream-job-city", "/learning/my-amazing-self", "/learning/my-happy-family"]);

const path = location.pathname === '/en'
    ? '/en/'
    : location.pathname;

const route = allowed.has(path)
    ? path
    : path.replace(/\/$/, '');

const official =
    location.origin === 'https://papaninteraktif.com';

const script = [...document.scripts].find(
    s => s.src === new URL(
        '/mandai-analytics.mjs', location.origin
    ).href
);

// Google Consent Mode: the site's CMP must supply consent defaults and updates.
// Preserve previously recorded explicit opt-outs during migration.
if (official && allowed.has(route) && script) {
    let previousChoice = null;
    try { previousChoice = localStorage.getItem(KEY); } catch {}

    if (previousChoice === 'denied') {
        window['ga-disable-' + ID] = true;
    } else if (!window.__mandaiGA4Configured) {
        window.__mandaiGA4Configured = true;
        window.dataLayer = window.dataLayer || [];
        window.gtag = window.gtag || function () {
            window.dataLayer.push(arguments);
        };
        window.gtag('js', new Date());
        window.gtag('config', ID, {
            send_page_view: true,
            allow_google_signals: false,
            allow_ad_personalization_signals: false
        });
        if (!document.querySelector('script[src*="googletagmanager.com/gtag/js"]')) {
            const loader = document.createElement('script');
            loader.async = true;
            if (script.nonce) loader.nonce = script.nonce;
            loader.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID;
            document.head.appendChild(loader);
        }
    }
}
