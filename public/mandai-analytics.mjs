const ID = 'G-HQ477L7K0H';
const KEY = 'mandai-analytics-adult-choice-v1';
const allowed = new Set(["/", "/en/", "/game/Aksi%20Ambulans", "/en/game/Aksi%20Ambulans", "/game/banua-fruit-blast", "/en/game/banua-fruit-blast", "/game/basket-angka-junior", "/en/game/basket-angka-junior", "/game/bawal-junior", "/en/game/bawal-junior", "/game/bee-english-arena", "/en/game/bee-english-arena", "/game/celestial-weaver", "/en/game/celestial-weaver", "/game/chicken-race-junior", "/en/game/chicken-race-junior", "/game/cocok-logi", "/en/game/cocok-logi", "/game/color-link-junior", "/en/game/color-link-junior", "/game/Gass%20Damkar", "/en/game/Gass%20Damkar", "/game/detektif-cilik", "/en/game/detektif-cilik", "/game/doodle", "/en/game/doodle", "/game/dunia-hewan", "/en/game/dunia-hewan", "/game/gabung-ceria", "/en/game/gabung-ceria", "/game/gebuk-guling-matematika", "/en/game/gebuk-guling-matematika", "/game/geo-squad", "/en/game/geo-squad", "/game/helirescue", "/en/game/helirescue", "/game/jagoan-kata", "/en/game/jagoan-kata", "/game/kancil", "/en/game/kancil", "/game/Jalur%20Huruf", "/en/game/Jalur%20Huruf", "/game/jejak-angka", "/en/game/jejak-angka", "/game/junior-race-academy", "/en/game/junior-race-academy", "/game/kata-gol", "/en/game/kata-gol", "/game/ketapel-sakti", "/en/game/ketapel-sakti", "/game/belajar-angka", "/en/game/belajar-angka", "/game/traditional", "/en/game/traditional", "/game/mancing-kata", "/en/game/mancing-kata", "/game/martabak-pecahan", "/en/game/martabak-pecahan", "/game/math-domino-arena", "/en/game/math-domino-arena", "/game/mesin-koleksi", "/en/game/mesin-koleksi", "/game/numeriq-math", "/en/game/numeriq-math", "/game/nusaboard", "/en/game/nusaboard", "/game/pendekar-balon", "/en/game/pendekar-balon", "/game/space-war", "/en/game/space-war", "/game/porogapit-arena", "/en/game/porogapit-arena", "/game/puzzle", "/en/game/puzzle", "/game/rimba-pedia", "/en/game/rimba-pedia", "/game/ruang-io", "/en/game/ruang-io", "/game/Petualangan%20Satu%20Garis", "/en/game/Petualangan%20Satu%20Garis", "/game/mewarnai", "/en/game/mewarnai", "/game/sciencelink", "/en/game/sciencelink", "/game/si-pemanah", "/en/game/si-pemanah", "/game/si-taktik", "/en/game/si-taktik", "/game/tanzib", "/en/game/tanzib", "/game/adu-tarik-dino", "/en/game/adu-tarik-dino", "/game/tarik-tambang", "/en/game/tarik-tambang", "/game/tatap-hap", "/en/game/tatap-hap", "/game/water-hero-junior", "/en/game/water-hero-junior", "/game/wonder-math-arena", "/en/game/wonder-math-arena", "/jurnal-guru/aktivitas-ipa-interaktif-menggunakan-ifp-di-kelas", "/jurnal-guru/asesmen-autentik-menggunakan-ifp-di-kelas", "/en/journal/authentic-assessment-using-interactive-flat-panel", "/jurnal-guru/asesmen-diagnostik-menggunakan-ifp-di-kelas", "/en/journal/diagnostic-assessment-using-interactive-flat-panel", "/jurnal-guru/blended-learning-station-rotation-menggunakan-ifp", "/en/journal/blended-learning-station-rotation-using-ifp", "/jurnal-guru/memaksimalkan-ifp-sebagai-media-pembelajaran-interaktif", "/jurnal-guru/cara-memilih-ifp-untuk-pembelajaran-di-sekolah", "/jurnal-guru/asesmen-formatif-menggunakan-ifp-di-kelas", "/en/journal/formative-assessment-using-interactive-flat-panel", "/jurnal-guru/fitur-ifp-untuk-pembelajaran-interaktif", "/jurnal-guru/game-ifp", "/en/journal/interactive-whiteboard-games", "/jurnal-guru/game-koding-kecerdasan-artifisial-ifp", "/jurnal-guru/game-pendidikan-agama-islam-interaktif-ifp", "/jurnal-guru/game-pendidikan-pancasila-interaktif-menggunakan-ifp", "/jurnal-guru/game-pjok-interaktif-menggunakan-ifp", "/jurnal-guru/game-seni-rupa-interaktif-menggunakan-ifp", "/jurnal-guru/gamifikasi-pembelajaran-menggunakan-ifp", "/en/journal/gamification-using-interactive-flat-panel", "/jurnal-guru/aktivitas-bahasa-indonesia-interaktif-menggunakan-ifp-di-kelas", "/jurnal-guru/aktivitas-ips-interaktif-menggunakan-ifp-di-kelas", "/jurnal-guru/aktivitas-matematika-interaktif-menggunakan-ifp-di-kelas", "/jurnal-guru/aktivitas-pembelajaran-interaktif-menggunakan-ifp-di-kelas", "/jurnal-guru/literasi-digital-menggunakan-ifp-di-kelas", "/jurnal-guru/flipped-classroom-menggunakan-ifp", "/en/journal/flipped-classroom-using-interactive-flat-panel", "/jurnal-guru/modul-ajar-menggunakan-ifp-untuk-pembelajaran-interaktif", "/jurnal-guru/panduan-menggunakan-ifp-untuk-pembelajaran-interaktif-di-kelas", "/jurnal-guru/pembelajaran-bahasa-indonesia-interaktif-menggunakan-ifp", "/jurnal-guru/pembelajaran-bahasa-inggris-interaktif-menggunakan-ifp", "/jurnal-guru/pembelajaran-berbasis-inkuiri-menggunakan-ifp", "/en/journal/inquiry-based-learning-using-interactive-flat-panel", "/jurnal-guru/pembelajaran-berbasis-masalah-menggunakan-ifp", "/en/journal/problem-based-learning-using-interactive-flat-panel", "/jurnal-guru/pembelajaran-berbasis-proyek-menggunakan-ifp", "/en/journal/project-based-learning-using-interactive-flat-panel", "/jurnal-guru/pembelajaran-berbasis-visual-menggunakan-ifp", "/en/journal/visual-learning-using-interactive-flat-panel", "/jurnal-guru/pembelajaran-berdiferensiasi-menggunakan-ifp-di-kelas", "/en/journal/differentiated-learning-using-interactive-flat-panel", "/jurnal-guru/pembelajaran-inklusif-menggunakan-ifp-di-kelas", "/jurnal-guru/pembelajaran-ips-interaktif-menggunakan-ifp", "/jurnal-guru/pembelajaran-kolaboratif-menggunakan-ifp-di-kelas", "/en/journal/collaborative-learning-using-interactive-flat-panel", "/jurnal-guru/pembelajaran-kooperatif-menggunakan-ifp", "/en/journal/cooperative-learning-using-interactive-flat-panel", "/jurnal-guru/pembelajaran-matematika-interaktif-menggunakan-ifp", "/jurnal-guru/pembelajaran-mendalam-menggunakan-ifp-di-kelas", "/en/journal/meaningful-learning-using-interactive-flat-panel", "/jurnal-guru/pembelajaran-sosial-emosional-menggunakan-ifp", "/en/journal/social-emotional-learning-using-interactive-flat-panel", "/jurnal-guru/pembelajaran-steam-menggunakan-ifp", "/en/journal/steam-learning-using-interactive-flat-panel", "/jurnal-guru/refleksi-pembelajaran-menggunakan-ifp-di-kelas", "/en/journal/reflective-learning-using-interactive-flat-panel", "/jurnal-guru/strategi-pengelolaan-kelas-menggunakan-ifp", "/en/journal/classroom-management-using-interactive-flat-panel", "/jurnal-guru/pengembangan-mpi-addie-mdlc", "/jurnal-guru/contoh-mpi-paud-tk", "/jurnal-guru/mpi-sekolah-dasar", "/en/journal/interactive-multimedia-development-addie-mdlc", "/en/journal/interactive-multimedia-preschool-kindergarten", "/en/journal/interactive-multimedia-primary-school", "/jurnal-guru/laboratorium-maya-simulasi-3d", "/jurnal-guru/video-pembelajaran-interaktif", "/jurnal-guru/validasi-evaluasi-mpi", "/en/journal/virtual-laboratories-3d-simulation", "/en/journal/interactive-educational-video", "/en/journal/interactive-multimedia-validation-evaluation", "/jurnal-guru/media-pembelajaran-interaktif-berbasis-video", "/en/journal/interactive-video-based-learning-media", "/jurnal-guru/video-pembelajaran-interaktif-dengan-kuis", "/en/journal/interactive-educational-videos-with-quizzes", "/jurnal-guru/video-interaktif-untuk-ifp", "/en/journal/interactive-videos-for-smartboards", "/jurnal-guru/video-pemantik-pembelajaran", "/en/journal/lesson-starter-videos", "/jurnal-guru/multimedia-pembelajaran-interaktif", "/en/journal/interactive-educational-multimedia", "/jurnal-guru/contoh-media-pembelajaran-interaktif", "/en/journal/interactive-learning-resources-for-teachers", "/jurnal-guru/media-pembelajaran-interaktif-gratis", "/en/journal/free-interactive-learning-resources"]);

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

if (official && allowed.has(route) && script) {
    const en = document.documentElement.lang
        .toLowerCase().startsWith('en');

    let started = false;

    function readChoice() {
        try {
            return localStorage.getItem(KEY);
        } catch {
            return null;
        }
    }

    function saveChoice(value) {
        try {
            localStorage.setItem(KEY, value);
        } catch {}
    }

    function startAnalytics() {
        if (started || readChoice() === 'denied') return;
        if (typeof window.gtag === 'function') return;
        if (document.querySelector(
            'script[src*="googletagmanager.com/gtag/js"]'
        )) return;

        started = true;

        window['ga-disable-' + ID] = false;
        window.dataLayer = window.dataLayer || [];

        window.gtag = function () {
            window.dataLayer.push(arguments);
        };

        window.gtag('consent', 'default', {
            analytics_storage: 'denied',
            ad_storage: 'denied',
            ad_user_data: 'denied',
            ad_personalization: 'denied'
        });

        window.gtag('consent', 'update', {
            analytics_storage: readChoice() === 'adult-granted' ? 'granted' : 'denied'
        });

        window.gtag('js', new Date());

        window.gtag('config', ID, {
            send_page_view: false,
            allow_google_signals: false,
            allow_ad_personalization_signals: false,
            page_location: location.origin + route,
            page_referrer: '',
            page_title: document.title
        });

        window.gtag('event', 'page_view', {
            page_location: location.origin + route,
            page_referrer: '',
            page_title: document.title
        });

        const loader = document.createElement('script');

        loader.async = true;

        if (script.nonce) {
            loader.nonce = script.nonce;
        }

        loader.src =
            'https://www.googletagmanager.com/gtag/js?id=' + ID;

        document.head.appendChild(loader);
    }

    function denyAnalytics() {
        saveChoice('denied');
        window['ga-disable-' + ID] = true;

        if (started && typeof window.gtag === 'function') {
            window.gtag('consent', 'update', {
                analytics_storage: 'denied'
            });
        }

        location.reload();
    }

    function installControl() {
        if (document.getElementById('mandaiPrivacyControl')) return;

        const host = document.createElement('div');

        host.id = 'mandaiPrivacyControl';
        host.setAttribute('role', 'region');
        host.setAttribute(
            'aria-label',
            en ? 'Analytics privacy' : 'Privasi analytics'
        );

        const button = document.createElement('button');
        button.type = 'button'; button.style.cssText = 'background:transparent;border:0;color:inherit;font:inherit;cursor:pointer;text-decoration:underline;padding:0';
        button.textContent = en
            ? 'Privacy Settings'
            : 'Pengaturan Privasi';

        const panel = document.createElement('div');
        panel.hidden = true;

        const message = document.createElement('p');

        message.textContent = en
            ? 'Optional analytics helps improve MANDAI. Learning remains available without analytics. Only adults may enable it. On shared classroom devices, keep analytics disabled.'
            : 'Analytics opsional membantu pengembangan MANDAI. Pembelajaran tetap tersedia tanpa analytics. Hanya orang dewasa yang boleh mengaktifkannya. Pada perangkat kelas bersama, biarkan analytics nonaktif.';

        const adult = document.createElement('input');
        adult.type = 'checkbox';

        const label = document.createElement('label');

        label.append(
            adult,
            document.createTextNode(
                en
                    ? ' I am an adult and this is my personal device.'
                    : ' Saya orang dewasa dan ini perangkat pribadi saya.'
            )
        );

        const accept = document.createElement('button');
        accept.type = 'button';
        accept.disabled = true;
        accept.textContent = en
            ? 'Allow analytics'
            : 'Izinkan analytics';

        const reject = document.createElement('button');
        reject.type = 'button';
        reject.textContent = en
            ? 'Decline / Withdraw'
            : 'Tolak / Cabut persetujuan';

        const status = document.createElement('p');

        status.textContent = readChoice() === 'adult-granted'
            ? (en ? 'Analytics allowed' : 'Analytics diizinkan')
            : (en ? 'Analytics storage disabled' : 'Penyimpanan analytics nonaktif');

        const policy = document.createElement('a');

        policy.href = en
            ? '/en/privacy-policy'
            : '/privacy-policy';

        policy.textContent = en
            ? 'Privacy Policy'
            : 'Kebijakan Privasi';

        adult.addEventListener('change', () => {
            accept.disabled = !adult.checked;
        });

        button.addEventListener('click', () => {
            panel.hidden = !panel.hidden; panel.style.display = panel.hidden ? 'none' : 'block';

            button.setAttribute(
                'aria-expanded',
                String(!panel.hidden)
            );
        });

        accept.addEventListener('click', () => {
            if (!adult.checked) return;

            saveChoice('adult-granted');

            if (readChoice() !== 'adult-granted') {
                status.textContent = en
                    ? 'Preference could not be saved.'
                    : 'Preferensi tidak dapat disimpan.';
                return;
            }

            location.reload();
        });

        reject.addEventListener('click', denyAnalytics);

        button.setAttribute('aria-expanded', 'false');

        panel.append(
            message, status, label,
            document.createElement('br'),
            accept,
            document.createTextNode(' '),
            reject,
            document.createElement('br'),
            policy
        );

        host.append(button, panel);

{
    const privacyFooterRoot =
        document.querySelector('footer');

    if (privacyFooterRoot) {
        const privacyFooterLinks = Array.from(
            privacyFooterRoot.querySelectorAll('a[href]')
        ).filter(a => !host.contains(a));

        const privacyFooterAnchor =
            privacyFooterLinks.find(a =>
                /privacy|privasi/i.test(
                    a.getAttribute('href') || ''
                ) ||
                /privacy policy|kebijakan privasi/i.test(
                    a.textContent || ''
                )
            ) ||
            privacyFooterLinks[privacyFooterLinks.length - 1];

        if (privacyFooterAnchor) {
            privacyFooterAnchor.insertAdjacentElement(
                'afterend', button
            );

            button.style.marginInlineStart = '0.75em';
            host.style.display = 'contents';
        }
    }
} panel.style.display = 'none';

        const footer = document.querySelector('footer');

        (footer || document.body).appendChild(host);
    }

    installControl();

    if (readChoice() !== 'denied') {
        startAnalytics();
    }

    window.addEventListener('storage', event => {
        if (event.key === KEY &&
            event.newValue !== 'adult-granted') {
            window['ga-disable-' + ID] = true;
            location.reload();
        }
    });
}
