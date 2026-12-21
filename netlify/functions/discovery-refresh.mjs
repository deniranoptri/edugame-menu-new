import { getStore } from '@netlify/blobs';
import { readFile } from 'node:fs/promises';

const STORE = 'mandai-discovery';
const CACHE = 'latest-valid-v1';

export const config = {
    schedule: '0 22 * * *'
};

function required(name) {
    const value = process.env[name];
    if (!value) throw new Error(`Missing environment: ${name}`);
    return value;
}

async function getToken() {
    const body = new URLSearchParams({
        client_id: required('GOOGLE_CLIENT_ID'),
        client_secret: required('GOOGLE_CLIENT_SECRET'),
        refresh_token: required('GOOGLE_REFRESH_TOKEN'),
        grant_type: 'refresh_token'
    });

    const response = await fetch(
        'https://oauth2.googleapis.com/token',
        { method: 'POST', body, signal: AbortSignal.timeout(15000) }
    );

    if (!response.ok) {
        throw new Error(`OAuth HTTP ${response.status}`);
    }

    const data = await response.json();

    if (!data.access_token) {
        throw new Error('OAuth token missing');
    }

    return data.access_token;
}


// MANDAI_R3_QUERY_PARITY_V1

const catalog = [
  {
    "id": "Aksi Ambulans",
    "routes": {
      "id": "/game/Aksi%20Ambulans",
      "en": "/en/game/Aksi%20Ambulans"
    },
    "titles": {
      "id": "Ambulans",
      "en": "Ambulans"
    },
    "paths": [
      "/en/game/Aksi Ambulans",
      "/en/game/Aksi Ambulans/",
      "/en/game/Aksi%20Ambulans",
      "/en/game/Aksi%20Ambulans/",
      "/game/Aksi Ambulans",
      "/game/Aksi Ambulans/",
      "/game/Aksi%20Ambulans",
      "/game/Aksi%20Ambulans/",
      "/game/aksi ambulans/"
    ]
  },
  {
    "id": "banua-fruit-blast",
    "routes": {
      "id": "/game/banua-fruit-blast",
      "en": "/en/game/banua-fruit-blast"
    },
    "titles": {
      "id": "Banua Fruit Blast",
      "en": "Banua Fruit Blast"
    },
    "paths": [
      "/en/game/banua-fruit-blast",
      "/en/game/banua-fruit-blast/",
      "/game/banua-fruit-blast",
      "/game/banua-fruit-blast/"
    ]
  },
  {
    "id": "basket-angka-junior",
    "routes": {
      "id": "/game/basket-angka-junior",
      "en": "/en/game/basket-angka-junior"
    },
    "titles": {
      "id": "Basket Angka Junior",
      "en": "Basket Angka Junior"
    },
    "paths": [
      "/en/game/basket-angka-junior",
      "/en/game/basket-angka-junior/",
      "/game/basket-angka-junior",
      "/game/basket-angka-junior/"
    ]
  },
  {
    "id": "bawal-junior",
    "routes": {
      "id": "/game/bawal-junior",
      "en": "/en/game/bawal-junior"
    },
    "titles": {
      "id": "BAWAL JUNIOR",
      "en": "BAWAL JUNIOR"
    },
    "paths": [
      "/en/game/bawal-junior",
      "/en/game/bawal-junior/",
      "/game/bawal-junior",
      "/game/bawal-junior/"
    ]
  },
  {
    "id": "bee-english-arena",
    "routes": {
      "id": "/game/bee-english-arena",
      "en": "/en/game/bee-english-arena"
    },
    "titles": {
      "id": "BEE ENGLISH ARENA",
      "en": "BEE ENGLISH ARENA"
    },
    "paths": [
      "/en/game/bee-english-arena",
      "/en/game/bee-english-arena/",
      "/game/bee-english-arena",
      "/game/bee-english-arena/"
    ]
  },
  {
    "id": "celestial-weaver",
    "routes": {
      "id": "/game/celestial-weaver",
      "en": "/en/game/celestial-weaver"
    },
    "titles": {
      "id": "Celestial Weaver",
      "en": "Celestial Weaver"
    },
    "paths": [
      "/en/game/celestial-weaver",
      "/en/game/celestial-weaver/",
      "/game/celestial-weaver",
      "/game/celestial-weaver/"
    ]
  },
  {
    "id": "chicken-race-junior",
    "routes": {
      "id": "/game/chicken-race-junior",
      "en": "/en/game/chicken-race-junior"
    },
    "titles": {
      "id": "CHICKEN RACE JUNIOR",
      "en": "CHICKEN RACE JUNIOR"
    },
    "paths": [
      "/en/game/chicken-race-junior",
      "/en/game/chicken-race-junior/",
      "/game/chicken-race-junior",
      "/game/chicken-race-junior/"
    ]
  },
  {
    "id": "cocok-logi",
    "routes": {
      "id": "/game/cocok-logi",
      "en": "/en/game/cocok-logi"
    },
    "titles": {
      "id": "Cocok Logi",
      "en": "Cocok Logi"
    },
    "paths": [
      "/en/game/cocok-logi",
      "/en/game/cocok-logi/",
      "/game/cocok-logi",
      "/game/cocok-logi/"
    ]
  },
  {
    "id": "color-link-junior",
    "routes": {
      "id": "/game/color-link-junior",
      "en": "/en/game/color-link-junior"
    },
    "titles": {
      "id": "Color Link Junior",
      "en": "Color Link Junior"
    },
    "paths": [
      "/en/game/color-link-junior",
      "/en/game/color-link-junior/",
      "/game/color-link-junior",
      "/game/color-link-junior/"
    ]
  },
  {
    "id": "Gass Damkar",
    "routes": {
      "id": "/game/Gass%20Damkar",
      "en": "/en/game/Gass%20Damkar"
    },
    "titles": {
      "id": "Damkar",
      "en": "Damkar"
    },
    "paths": [
      "/en/game/Gass Damkar",
      "/en/game/Gass Damkar/",
      "/en/game/Gass%20Damkar",
      "/en/game/Gass%20Damkar/",
      "/game/Gass Damkar",
      "/game/Gass Damkar/",
      "/game/Gass%20Damkar",
      "/game/Gass%20Damkar/",
      "/game/gass damkar/"
    ]
  },
  {
    "id": "detektif-cilik",
    "routes": {
      "id": "/game/detektif-cilik",
      "en": "/en/game/detektif-cilik"
    },
    "titles": {
      "id": "Detektif",
      "en": "Detektif"
    },
    "paths": [
      "/en/game/detektif-cilik",
      "/en/game/detektif-cilik/",
      "/game/detektif-cilik",
      "/game/detektif-cilik/"
    ]
  },
  {
    "id": "doodle",
    "routes": {
      "id": "/game/doodle",
      "en": "/en/game/doodle"
    },
    "titles": {
      "id": "Doodle AI",
      "en": "Doodle AI"
    },
    "paths": [
      "/en/game/doodle",
      "/en/game/doodle/",
      "/game/doodle",
      "/game/doodle/"
    ]
  },
  {
    "id": "dunia-hewan",
    "routes": {
      "id": "/game/dunia-hewan",
      "en": "/en/game/dunia-hewan"
    },
    "titles": {
      "id": "Dunia Hewan",
      "en": "Dunia Hewan"
    },
    "paths": [
      "/en/game/dunia-hewan",
      "/en/game/dunia-hewan/",
      "/game/dunia-hewan",
      "/game/dunia-hewan/"
    ]
  },
  {
    "id": "gabung-ceria",
    "routes": {
      "id": "/game/gabung-ceria",
      "en": "/en/game/gabung-ceria"
    },
    "titles": {
      "id": "Gabung Ceria",
      "en": "Gabung Ceria"
    },
    "paths": [
      "/en/game/gabung-ceria",
      "/en/game/gabung-ceria/",
      "/game/gabung-ceria",
      "/game/gabung-ceria/"
    ]
  },
  {
    "id": "gebuk-guling-matematika",
    "routes": {
      "id": "/game/gebuk-guling-matematika",
      "en": "/en/game/gebuk-guling-matematika"
    },
    "titles": {
      "id": "GEBUK GULING MATEMATIKA",
      "en": "GEBUK GULING MATEMATIKA"
    },
    "paths": [
      "/en/game/gebuk-guling-matematika",
      "/en/game/gebuk-guling-matematika/",
      "/game/gebuk-guling-matematika",
      "/game/gebuk-guling-matematika/"
    ]
  },
  {
    "id": "geo-squad",
    "routes": {
      "id": "/game/geo-squad",
      "en": "/en/game/geo-squad"
    },
    "titles": {
      "id": "Geo Squad",
      "en": "Geo Squad"
    },
    "paths": [
      "/en/game/geo-squad",
      "/en/game/geo-squad/",
      "/game/geo-squad",
      "/game/geo-squad/"
    ]
  },
  {
    "id": "helirescue",
    "routes": {
      "id": "/game/helirescue",
      "en": "/en/game/helirescue"
    },
    "titles": {
      "id": "HELI RESCUE",
      "en": "HELI RESCUE"
    },
    "paths": [
      "/en/game/helirescue",
      "/en/game/helirescue/",
      "/game/helirescue",
      "/game/helirescue/"
    ]
  },
  {
    "id": "jagoan-kata",
    "routes": {
      "id": "/game/jagoan-kata",
      "en": "/en/game/jagoan-kata"
    },
    "titles": {
      "id": "Jagoan Kata",
      "en": "Jagoan Kata"
    },
    "paths": [
      "/en/game/jagoan-kata",
      "/en/game/jagoan-kata/",
      "/game/jagoan-kata",
      "/game/jagoan-kata/"
    ]
  },
  {
    "id": "kancil",
    "routes": {
      "id": "/game/kancil",
      "en": "/en/game/kancil"
    },
    "titles": {
      "id": "Jalan Kancil",
      "en": "Jalan Kancil"
    },
    "paths": [
      "/en/game/kancil",
      "/en/game/kancil/",
      "/game/kancil",
      "/game/kancil/"
    ]
  },
  {
    "id": "Jalur Huruf",
    "routes": {
      "id": "/game/Jalur%20Huruf",
      "en": "/en/game/Jalur%20Huruf"
    },
    "titles": {
      "id": "Jalur Huruf",
      "en": "Jalur Huruf"
    },
    "paths": [
      "/en/game/Jalur Huruf",
      "/en/game/Jalur Huruf/",
      "/en/game/Jalur%20Huruf",
      "/en/game/Jalur%20Huruf/",
      "/game/Jalur Huruf",
      "/game/Jalur Huruf/",
      "/game/Jalur%20Huruf",
      "/game/Jalur%20Huruf/",
      "/game/jalur huruf/"
    ]
  },
  {
    "id": "jejak-angka",
    "routes": {
      "id": "/game/jejak-angka",
      "en": "/en/game/jejak-angka"
    },
    "titles": {
      "id": "Jejak Angka",
      "en": "Jejak Angka"
    },
    "paths": [
      "/en/game/jejak-angka",
      "/en/game/jejak-angka/",
      "/game/jejak-angka",
      "/game/jejak-angka/"
    ]
  },
  {
    "id": "junior-race-academy",
    "routes": {
      "id": "/game/junior-race-academy",
      "en": "/en/game/junior-race-academy"
    },
    "titles": {
      "id": "JUNIOR RACE ACADEMY",
      "en": "JUNIOR RACE ACADEMY"
    },
    "paths": [
      "/en/game/junior-race-academy",
      "/en/game/junior-race-academy/",
      "/game/junior-race-academy",
      "/game/junior-race-academy/"
    ]
  },
  {
    "id": "kata-gol",
    "routes": {
      "id": "/game/kata-gol",
      "en": "/en/game/kata-gol"
    },
    "titles": {
      "id": "KATA GOL!",
      "en": "KATA GOL!"
    },
    "paths": [
      "/en/game/kata-gol",
      "/en/game/kata-gol/",
      "/game/kata-gol",
      "/game/kata-gol/"
    ]
  },
  {
    "id": "ketapel-sakti",
    "routes": {
      "id": "/game/ketapel-sakti",
      "en": "/en/game/ketapel-sakti"
    },
    "titles": {
      "id": "KETAPEL SAKTI",
      "en": "KETAPEL SAKTI"
    },
    "paths": [
      "/en/game/ketapel-sakti",
      "/en/game/ketapel-sakti/",
      "/game/ketapel-sakti",
      "/game/ketapel-sakti/"
    ]
  },
  {
    "id": "belajar-angka",
    "routes": {
      "id": "/game/belajar-angka",
      "en": "/en/game/belajar-angka"
    },
    "titles": {
      "id": "Lab Warna",
      "en": "Lab Warna"
    },
    "paths": [
      "/en/game/belajar-angka",
      "/en/game/belajar-angka/",
      "/game/belajar-angka",
      "/game/belajar-angka/"
    ]
  },
  {
    "id": "traditional",
    "routes": {
      "id": "/game/traditional",
      "en": "/en/game/traditional"
    },
    "titles": {
      "id": "Lomba 17an",
      "en": "Lomba 17an (Indonesian Traditional Games)"
    },
    "paths": [
      "/en/game/traditional",
      "/en/game/traditional/",
      "/game/traditional",
      "/game/traditional/"
    ]
  },
  {
    "id": "mancing-kata",
    "routes": {
      "id": "/game/mancing-kata",
      "en": "/en/game/mancing-kata"
    },
    "titles": {
      "id": "Mancing Kata",
      "en": "Mancing Kata"
    },
    "paths": [
      "/en/game/mancing-kata",
      "/en/game/mancing-kata/",
      "/game/mancing-kata",
      "/game/mancing-kata/"
    ]
  },
  {
    "id": "martabak-pecahan",
    "routes": {
      "id": "/game/martabak-pecahan",
      "en": "/en/game/martabak-pecahan"
    },
    "titles": {
      "id": "Martabak Pecahan",
      "en": "Martabak Pecahan"
    },
    "paths": [
      "/en/game/martabak-pecahan",
      "/en/game/martabak-pecahan/",
      "/game/martabak-pecahan",
      "/game/martabak-pecahan/"
    ]
  },
  {
    "id": "math-domino-arena",
    "routes": {
      "id": "/game/math-domino-arena",
      "en": "/en/game/math-domino-arena"
    },
    "titles": {
      "id": "Math Domino Arena",
      "en": "Math Domino Arena"
    },
    "paths": [
      "/en/game/math-domino-arena",
      "/en/game/math-domino-arena/",
      "/game/math-domino-arena",
      "/game/math-domino-arena/"
    ]
  },
  {
    "id": "mesin-koleksi",
    "routes": {
      "id": "/game/mesin-koleksi",
      "en": "/en/game/mesin-koleksi"
    },
    "titles": {
      "id": "Mesin Gacha",
      "en": "Mesin Gacha"
    },
    "paths": [
      "/en/game/mesin-koleksi",
      "/en/game/mesin-koleksi/",
      "/game/mesin-koleksi",
      "/game/mesin-koleksi/"
    ]
  },
  {
    "id": "numeriq-math",
    "routes": {
      "id": "/game/numeriq-math",
      "en": "/en/game/numeriq-math"
    },
    "titles": {
      "id": "NUMERIQ Math",
      "en": "NUMERIQ Math"
    },
    "paths": [
      "/en/game/numeriq-math",
      "/en/game/numeriq-math/",
      "/game/numeriq-math",
      "/game/numeriq-math/"
    ]
  },
  {
    "id": "nusaboard",
    "routes": {
      "id": "/game/nusaboard",
      "en": "/en/game/nusaboard"
    },
    "titles": {
      "id": "NusaBoard",
      "en": "NusaBoard"
    },
    "paths": [
      "/en/game/nusaboard",
      "/en/game/nusaboard/",
      "/game/nusaboard",
      "/game/nusaboard/"
    ]
  },
  {
    "id": "pendekar-balon",
    "routes": {
      "id": "/game/pendekar-balon",
      "en": "/en/game/pendekar-balon"
    },
    "titles": {
      "id": "Pendekar Balon",
      "en": "Pendekar Balon"
    },
    "paths": [
      "/en/game/pendekar-balon",
      "/en/game/pendekar-balon/",
      "/game/pendekar-balon",
      "/game/pendekar-balon/"
    ]
  },
  {
    "id": "space-war",
    "routes": {
      "id": "/game/space-war",
      "en": "/en/game/space-war"
    },
    "titles": {
      "id": "Perang Antariksa",
      "en": "Perang Antariksa"
    },
    "paths": [
      "/en/game/space-war",
      "/en/game/space-war/",
      "/game/space-war",
      "/game/space-war/"
    ]
  },
  {
    "id": "porogapit-arena",
    "routes": {
      "id": "/game/porogapit-arena",
      "en": "/en/game/porogapit-arena"
    },
    "titles": {
      "id": "Porogapit Arena",
      "en": "Porogapit Arena"
    },
    "paths": [
      "/en/game/porogapit-arena",
      "/en/game/porogapit-arena/",
      "/game/porogapit-arena",
      "/game/porogapit-arena/"
    ]
  },
  {
    "id": "puzzle",
    "routes": {
      "id": "/game/puzzle",
      "en": "/en/game/puzzle"
    },
    "titles": {
      "id": "Puzzle Gambar",
      "en": "Photo Puzzle"
    },
    "paths": [
      "/en/game/puzzle",
      "/en/game/puzzle/",
      "/game/puzzle",
      "/game/puzzle/"
    ]
  },
  {
    "id": "rimba-pedia",
    "routes": {
      "id": "/game/rimba-pedia",
      "en": "/en/game/rimba-pedia"
    },
    "titles": {
      "id": "Rimba Pedia",
      "en": "Rimba Pedia"
    },
    "paths": [
      "/en/game/rimba-pedia",
      "/en/game/rimba-pedia/",
      "/game/rimba-pedia",
      "/game/rimba-pedia/"
    ]
  },
  {
    "id": "ruang-io",
    "routes": {
      "id": "/game/ruang-io",
      "en": "/en/game/ruang-io"
    },
    "titles": {
      "id": "Ruang.io",
      "en": "Ruang.io"
    },
    "paths": [
      "/en/game/ruang-io",
      "/en/game/ruang-io/",
      "/game/ruang-io",
      "/game/ruang-io/"
    ]
  },
  {
    "id": "Petualangan Satu Garis",
    "routes": {
      "id": "/game/Petualangan%20Satu%20Garis",
      "en": "/en/game/Petualangan%20Satu%20Garis"
    },
    "titles": {
      "id": "Satu Garis",
      "en": "Satu Garis"
    },
    "paths": [
      "/en/game/Petualangan Satu Garis",
      "/en/game/Petualangan Satu Garis/",
      "/en/game/Petualangan%20Satu%20Garis",
      "/en/game/Petualangan%20Satu%20Garis/",
      "/game/Petualangan Satu Garis",
      "/game/Petualangan Satu Garis/",
      "/game/Petualangan%20Satu%20Garis",
      "/game/Petualangan%20Satu%20Garis/",
      "/game/petualangan satu garis/"
    ]
  },
  {
    "id": "mewarnai",
    "routes": {
      "id": "/game/mewarnai",
      "en": "/en/game/mewarnai"
    },
    "titles": {
      "id": "Sayuran",
      "en": "Sayuran"
    },
    "paths": [
      "/en/game/mewarnai",
      "/en/game/mewarnai/",
      "/game/mewarnai",
      "/game/mewarnai/"
    ]
  },
  {
    "id": "sciencelink",
    "routes": {
      "id": "/game/sciencelink",
      "en": "/en/game/sciencelink"
    },
    "titles": {
      "id": "SCIENCELINK",
      "en": "SCIENCELINK"
    },
    "paths": [
      "/en/game/sciencelink",
      "/en/game/sciencelink/",
      "/game/sciencelink",
      "/game/sciencelink/"
    ]
  },
  {
    "id": "si-pemanah",
    "routes": {
      "id": "/game/si-pemanah",
      "en": "/en/game/si-pemanah"
    },
    "titles": {
      "id": "Si Pemanah",
      "en": "Si Pemanah"
    },
    "paths": [
      "/en/game/si-pemanah",
      "/en/game/si-pemanah/",
      "/game/si-pemanah",
      "/game/si-pemanah/"
    ]
  },
  {
    "id": "si-taktik",
    "routes": {
      "id": "/game/si-taktik",
      "en": "/en/game/si-taktik"
    },
    "titles": {
      "id": "Si Taktik",
      "en": "Si Taktik"
    },
    "paths": [
      "/en/game/si-taktik",
      "/en/game/si-taktik/",
      "/game/si-taktik",
      "/game/si-taktik/"
    ]
  },
  {
    "id": "tanzib",
    "routes": {
      "id": "/game/tanzib",
      "en": "/en/game/tanzib"
    },
    "titles": {
      "id": "Tanzib",
      "en": "Tanzib"
    },
    "paths": [
      "/en/game/tanzib",
      "/en/game/tanzib/",
      "/game/tanzib",
      "/game/tanzib/"
    ]
  },
  {
    "id": "adu-tarik-dino",
    "routes": {
      "id": "/game/adu-tarik-dino",
      "en": "/en/game/adu-tarik-dino"
    },
    "titles": {
      "id": "Tarik Dino",
      "en": "Dino Tug-of-War (Tarik Dino)"
    },
    "paths": [
      "/en/game/adu-tarik-dino",
      "/en/game/adu-tarik-dino/",
      "/game/adu-tarik-dino",
      "/game/adu-tarik-dino/"
    ]
  },
  {
    "id": "tarik-tambang",
    "routes": {
      "id": "/game/tarik-tambang",
      "en": "/en/game/tarik-tambang"
    },
    "titles": {
      "id": "TARIK TAMBANG",
      "en": "TARIK TAMBANG"
    },
    "paths": [
      "/en/game/tarik-tambang",
      "/en/game/tarik-tambang/",
      "/game/tarik-tambang",
      "/game/tarik-tambang/"
    ]
  },
  {
    "id": "tatap-hap",
    "routes": {
      "id": "/game/tatap-hap",
      "en": "/en/game/tatap-hap"
    },
    "titles": {
      "id": "Tatap Hap",
      "en": "Tatap Hap"
    },
    "paths": [
      "/en/game/tatap-hap",
      "/en/game/tatap-hap/",
      "/game/tatap-hap",
      "/game/tatap-hap/"
    ]
  },
  {
    "id": "water-hero-junior",
    "routes": {
      "id": "/game/water-hero-junior",
      "en": "/en/game/water-hero-junior"
    },
    "titles": {
      "id": "WATER HERO JUNIOR",
      "en": "WATER HERO JUNIOR"
    },
    "paths": [
      "/en/game/water-hero-junior",
      "/en/game/water-hero-junior/",
      "/game/water-hero-junior",
      "/game/water-hero-junior/"
    ]
  },
  {
    "id": "wonder-math-arena",
    "routes": {
      "id": "/game/wonder-math-arena",
      "en": "/en/game/wonder-math-arena"
    },
    "titles": {
      "id": "Wonder Math Arena",
      "en": "Wonder Math Arena"
    },
    "paths": [
      "/en/game/wonder-math-arena",
      "/en/game/wonder-math-arena/",
      "/game/wonder-math-arena",
      "/game/wonder-math-arena/"
    ]
  }
];

async function ga4Api(property, token, method, body) {
    const response = await fetch(
        'https://analyticsdata.googleapis.com/v1beta/properties/' +
        property + ':' + method,
        {
            method: 'POST',
            headers: {
                Authorization: 'Bearer ' + token,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(body),
            signal: AbortSignal.timeout(15000)
        }
    );

    if (!response.ok) {
        throw new Error('GA4 HTTP ' + response.status);
    }

    return response.json();
}

async function dateRange(property, token) {
    const probe = await ga4Api(
        property, token, 'runReport',
        {
            dateRanges: [{
                startDate: 'yesterday',
                endDate: 'yesterday'
            }],
            metrics: [{ name: 'activeUsers' }]
        }
    );

    const timezone = probe.metadata?.timeZone;

    if (!timezone) {
        throw new Error('Property timezone unavailable');
    }

    const parts = new Intl.DateTimeFormat('en-CA', {
        timeZone: timezone,
        year: 'numeric',
        month: '2-digit',
        day: '2-digit'
    }).formatToParts(new Date());

    const val = k => parts.find(x => x.type === k).value;

    const today = val('year') + '-' +
                  val('month') + '-' + val('day');

    const startDate = today.slice(0, 7) + '-01';

    const endDate = new Date(
        Date.parse(today + 'T00:00:00Z') - 86400000
    ).toISOString().slice(0, 10);

    if (endDate < startDate) {
        throw new Error('No complete day this month');
    }

    return { timezone, startDate, endDate };
}

async function reportBatch(batch, token, property, range) {
    const requests = batch.map(e => ({
        dateRanges: [{
            startDate: range.startDate,
            endDate: range.endDate
        }],
        metrics: [
            { name: 'activeUsers' },
            { name: 'screenPageViews' }
        ],
        dimensionFilter: {
            andGroup: {
                expressions: [
                    {
                        filter: {
                            fieldName: 'hostName',
                            stringFilter: {
                                matchType: 'EXACT',
                                value: 'papaninteraktif.com',
                                caseSensitive: false
                            }
                        }
                    },
                    {
                        filter: {
                            fieldName: 'pagePath',
                            inListFilter: {
                                values: e.paths,
                                caseSensitive: false
                            }
                        }
                    }
                ]
            }
        }
    }));

    const result = await ga4Api(
        property, token, 'batchRunReports', { requests }
    );

    if (result.reports?.length !== batch.length) {
        throw new Error('Incomplete GA4 batch');
    }

    return result.reports.map((r, i) => {
        if (
            r.metadata?.subjectToThresholding ||
            r.metadata?.dataLossFromOtherRow ||
            r.metadata?.samplingMetadatas?.length
        ) {
            throw new Error('Report quality limitation');
        }

        if ((r.rows || []).length > 1) {
            throw new Error('Unexpected report rows');
        }

        const v = r.rows?.[0]?.metricValues;

        const activeUsers = Number(v?.[0]?.value ?? 0);
        const views = Number(v?.[1]?.value ?? 0);

        if (
            !Number.isSafeInteger(activeUsers) ||
            !Number.isSafeInteger(views) ||
            activeUsers < 0 || views < 0
        ) {
            throw new Error('Invalid GA4 metrics');
        }

        const { paths, ...entry } = batch[i];

        return { ...entry, activeUsers, views };
    });
}

export default async function () {
    try {
        const seed = JSON.parse(await readFile(
            new URL('../../public/data/discovery-seed.json', import.meta.url),
            'utf8'
        ));

        if (
            seed.popular.length !== 49 ||
            new Set(seed.popular.map(p => p.id)).size !== 49
        ) {
            throw new Error('Invalid product catalog');
        }

        const property = required('GA4_PROPERTY_ID');

        if (!/^\d+$/.test(property)) {
            throw new Error('Invalid GA4 property');
        }

        const token = await getToken();

const range = await dateRange(property, token);
        const popular = [];

        for (let i = 0; i < catalog.length; i += 5) {
            const batch = catalog.slice(i, i + 5);

            popular.push(...await reportBatch(
                batch, token, property, range
            ));
        }

        if (popular.length !== 49) {
            throw new Error('Incomplete catalog report');
        }

        popular.sort((a, b) =>
            b.activeUsers - a.activeUsers ||
            b.views - a.views ||
            a.id.localeCompare(b.id)
        );

        const payload = {
            schema: 1,
            source: 'GA4 Data API',
            timezone: range.timezone,
            ...range,
            generatedAt: new Date().toISOString(),
            popular
        };

        await getStore(STORE).setJSON(CACHE, payload);

        console.log('MANDAI DAILY UPDATE PASS: 49/49');

        return new Response('OK');
    } catch (error) {
        console.error('MANDAI UPDATE FAILED:', error.message);

        return new Response('Update failed; previous cache retained', {
            status: 500
        });
    }
}