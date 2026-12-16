/**
 * MANDAI / Papan Interaktif — Canonical Product Intelligence (50 Products)
 * Phase: J05A-PR03E Phase 1
 *
 * Single authoritative source for product identities, verified educational metadata,
 * confirmed gameplay modes, honest language & device disclosures, structured data fields,
 * and explicit verification/unresolved tracking across all 49 products.
 *
 * PRESERVATION LOCK:
 * - Preserves all 49 existing product IDs, canonical URLs, and legacy slugs (including %20 slugs).
 * - Never fabricates unverified features, modes, ratings, prices, or bilingual UI claims.
 */

export type ProductVerificationStatus =
  | 'VERIFIED'
  | 'PARTIALLY_VERIFIED'
  | 'PENDING_OWNER_CONFIRMATION';

export interface ProductLanguageAvailability {
  portalLanguages: ('id' | 'en')[];
  appInterfaceLanguages: string[];
  schemaInLanguage: string | string[];
  verifiedInterfaceNoteId: string;
  verifiedInterfaceNoteEn?: string;
}

export interface ProductDeviceCompatibility {
  verifiedDevices: string[];
  inputMethods: string[];
  ifpNoteId: string;
  ifpNoteEn?: string;
}

export interface ProductAccessibility {
  isFree: true;
  requiresLogin: boolean | 'UNVERIFIED';
  accessNoteId: string;
  accessNoteEn?: string;
  limitationsId: string[];
  limitationsEn?: string[];
}

export interface ProductRelatedLink {
  id?: string;
  href: string;
  label: string;
}

export interface ProductLocalizedEnProfile {
  officialName: string;
  subtitle?: string;
  shortDescription: string;
  fullDescription: string;
  subject: string;
  gradeRange: string;
  mechanics: string;
  howToPlay?: string[];
  learningBenefits?: string[];
  learningObjectives?: string[];
  seoTitle: string;
  metaDescription: string;
}

export interface CanonicalProductProfile {
  id: string;
  slug: string;
  canonicalUrl: string;
  enCanonicalUrl?: string;
  officialName: string;
  subtitle?: string;
  alternateNames: string[];
  productKind: 'VideoGame' | 'LearningResource';
  learningResourceType?: { id: string; en: string };
  shortDescription: string;
  fullDescription: string;
  subject: string;
  educationalLevel: string;
  gradeRange: string;
  learningObjectives: string[];
  mechanics: string;
  howToPlay: string[];
  learningBenefits: string[];
  gameModes: string[];
  languageAvailability: ProductLanguageAvailability;
  deviceCompatibility: ProductDeviceCompatibility;
  accessibility: ProductAccessibility;
  seoTitle: string;
  metaDescription: string;
  keywords: string[];
  relatedProducts: ProductRelatedLink[];
  relatedArticles: ProductRelatedLink[];
  classroomApplication?: { id: string; en?: string };
  en?: ProductLocalizedEnProfile;
  verificationStatus: ProductVerificationStatus;
  evidenceReferences: string[];
  unresolvedQuestions: string[];
}

export const PRODUCT_PROFILES_LIST: CanonicalProductProfile[] = [
  {
    "id": "numeriq-math",
    "slug": "/game/numeriq-math",
    "canonicalUrl": "https://papaninteraktif.com/game/numeriq-math",
    "officialName": "NUMERIQ Math",
    "alternateNames": [
      "NUMERIQ Place Value Arena",
      "Arena Nilai Tempat"
    ],
    "productKind": "VideoGame",
    "shortDescription": "Asah ketangkasan numerasi, logika operasi hitung, dan penalaran matematika interaktif bersama Robot Numeriq. Cocok untuk tantangan berhitung siswa SD dan SMP.",
    "fullDescription": "NUMERIQ Math (dikenal pada aplikasi live sebagai NUMERIQ Place Value Arena) adalah permainan edukasi matematika interaktif untuk siswa SD kelas 2–5 yang melatih pengenalan, penggabungan, dan penentuan nilai tempat bilangan mulai dari Satuan, Puluhan, Ratusan, Ribuan, Puluh Ribuan, Ratus Ribuan, Jutaan, hingga Desimal dalam mode SOLO, DUEL, dan SQUAD.",
    "subject": "Matematika / Numerasi",
    "educationalLevel": "general",
    "gradeRange": "SD Kelas 2–5 (nilai tempat Satuan hingga Jutaan & Desimal)",
    "learningObjectives": [
      "Memperkuat penguasaan konsep aritmetika dan operasi hitung matematika.",
      "Melatih kecepatan berhitung mental dan ketangkasan penalaran numerasi.",
      "Meningkatkan konsentrasi, ketelitian, dan pemecahan masalah terstruktur.",
      "Membangun rasa percaya diri siswa SD & SMP dalam menyelesaikan soal matematika."
    ],
    "mechanics": "Siswa mengenali, menggabungkan, dan menentukan nilai tempat bilangan (Satuan hingga Jutaan serta Desimal) pada arena interaktif bersama Robot Numeriq dalam mode SOLO, DUEL, dan SQUAD.",
    "howToPlay": [
      "Pilih tingkat kesulitan tantangan numerasi yang diinginkan.",
      "Amati matriks angka dan soal operasi hitung pada papan interaktif.",
      "Hitung dengan teliti dan pilih solusi angka yang paling tepat.",
      "Selesaikan setiap ronde untuk mengumpulkan skor dan naik level."
    ],
    "learningBenefits": [
      "Memperkuat penguasaan konsep aritmetika dan operasi hitung matematika.",
      "Melatih kecepatan berhitung mental dan ketangkasan penalaran numerasi.",
      "Meningkatkan konsentrasi, ketelitian, dan pemecahan masalah terstruktur.",
      "Membangun rasa percaya diri siswa SD & SMP dalam menyelesaikan soal matematika."
    ],
    "gameModes": [
      "SOLO",
      "DUEL",
      "SQUAD"
    ],
    "languageAvailability": {
      "portalLanguages": [
        "id",
        "en"
      ],
      "appInterfaceLanguages": [
        "Bahasa Indonesia",
        "English"
      ],
      "schemaInLanguage": [
        "id",
        "en"
      ],
      "verifiedInterfaceNoteId": "Antarmuka aplikasi live mendukung Bahasa Indonesia dan English (nilai tempat bilingual), diakses gratis tanpa login melalui browser web.",
      "verifiedInterfaceNoteEn": "The live web app supports both Indonesian and English place-value interfaces and runs free in modern web browsers without login."
    },
    "deviceCompatibility": {
      "verifiedDevices": [
        "Interactive Flat Panel (IFP) / Smartboard",
        "Laptop & Desktop",
        "Tablet",
        "HP (Browser Web Modern)"
      ],
      "inputMethods": [
        "Layar sentuh (Touch)",
        "Mouse / Pointer",
        "Keyboard"
      ],
      "ifpNoteId": "Dapat dijalankan melalui browser web modern di Interactive Flat Panel (IFP) dan smartboard untuk aktivitas kelas bergiliran maupun mode lokal (SOLO, DUEL, SQUAD).",
      "ifpNoteEn": "Runs in modern web browsers on Interactive Flat Panels (IFP), interactive whiteboards, and smartboards for turn-based classroom play and local modes (SOLO, DUEL, SQUAD)."
    },
    "accessibility": {
      "isFree": true,
      "requiresLogin": false,
      "accessNoteId": "Gratis diakses langsung melalui browser web tanpa instalasi aplikasi.",
      "limitationsId": [
        "Memerlukan koneksi internet dan browser web modern untuk memuat aplikasi permainan.",
        "Tidak menyediakan sistem rapor otomatis atau ekspor nilai langsung ke LMS."
      ],
      "accessNoteEn": "Free to access directly in a modern web browser with no app installation required.",
      "limitationsEn": [
        "Requires an internet connection and a modern web browser to load the web app.",
        "Does not include automated report cards or direct score export to an LMS."
      ]
    },
    "seoTitle": "NUMERIQ Math | Game Edukasi Interaktif | Papan Interaktif",
    "metaDescription": "Asah ketangkasan numerasi, logika operasi hitung, dan penalaran matematika interaktif bersama Robot Numeriq. Cocok untuk tantangan berhitung siswa SD dan SMP.",
    "keywords": [
      "game matematika nilai tempat",
      "numerasi SD",
      "place value arena",
      "game edukasi matematika interaktif"
    ],
    "relatedProducts": [
      {
        "id": "wonder-math-arena",
        "href": "/game/wonder-math-arena",
        "label": "Wonder Math Arena — Petualangan Numerasi SD"
      },
      {
        "id": "porogapit-arena",
        "href": "/game/porogapit-arena",
        "label": "Porogapit Arena — Aritmetika Bersusun SD"
      },
      {
        "id": "math-domino-arena",
        "href": "/game/math-domino-arena",
        "label": "Math Domino Arena — Domino Matematika"
      }
    ],
    "relatedArticles": [
      {
        "href": "/jurnal-guru/pembelajaran-matematika-interaktif-menggunakan-ifp",
        "label": "Pembelajaran Matematika Interaktif Menggunakan IFP"
      }
    ],
    "en": {
      "officialName": "NUMERIQ Math",
      "shortDescription": "Build numeracy fluency, arithmetic logic, and mathematical reasoning with Robot Numeriq. Designed for interactive place-value and calculation challenges for elementary and middle school students.",
      "fullDescription": "NUMERIQ Math (titled NUMERIQ Place Value Arena in the live web app) is an interactive elementary mathematics game for Grades 2–5 where students recognize, combine, and identify number place values from Ones through Millions and Decimals across SOLO, DUEL, and SQUAD modes.",
      "subject": "Mathematics / Numeracy",
      "gradeRange": "Elementary Grades 2–5 (place values from Ones to Millions & Decimals)",
      "mechanics": "Students identify, combine, and solve place-value challenges (Ones through Millions and Decimals) alongside Robot Numeriq in SOLO, DUEL, and SQUAD modes.",
      "howToPlay": [
        "Select your preferred difficulty tier and numeracy challenge.",
        "Observe the number matrix and place-value or arithmetic prompt on the interactive board.",
        "Calculate carefully and select the correct numeric solution.",
        "Complete each round to collect points and advance to higher levels."
      ],
      "learningBenefits": [
        "Strengthens understanding of arithmetic concepts, place values, and number operations.",
        "Builds mental calculation speed and structured numeracy reasoning.",
        "Improves focus, accuracy, and methodical problem solving.",
        "Boosts student confidence when solving mathematics challenges."
      ],
      "learningObjectives": [
        "Strengthen mastery of arithmetic concepts and mathematical number operations.",
        "Develop mental math fluency and place-value numeracy reasoning.",
        "Improve concentration, precision, and structured problem solving.",
        "Build elementary and middle school students’ confidence in solving math problems."
      ],
      "seoTitle": "NUMERIQ Math – Interactive Place Value & Numeracy Game | Papan Interaktif",
      "metaDescription": "Build numeracy fluency and place-value mastery (Ones to Millions & Decimals) with Robot Numeriq in SOLO, DUEL, and SQUAD modes on Papan Interaktif."
    },
    "verificationStatus": "VERIFIED",
    "evidenceReferences": [
      "App.tsx & all_games.json (catalog metadata, howToPlay, educationalBenefits)",
      "Live HTTP 200 probe (https://numeriqmath.papaninteraktif.com/; html lang=\"id\")",
      "PR03E Phase 1B live JS bundle audit (numeriq.papaninteraktif.com: Kelas 2–5 Satuan–Jutaan & Desimal, SOLO/DUEL/SQUAD, ID/EN terms, keydown handler, no auth)"
    ],
    "unresolvedQuestions": [],
    "enCanonicalUrl": "https://papaninteraktif.com/en/game/numeriq-math"
  },
  {
    "id": "kata-gol",
    "slug": "/game/kata-gol",
    "canonicalUrl": "https://papaninteraktif.com/game/kata-gol",
    "officialName": "KATA GOL!",
    "alternateNames": [],
    "productKind": "VideoGame",
    "shortDescription": "Susun kalimat, cetak gol! Game edukasi Bahasa Indonesia interaktif bertema sepak bola untuk SD, SMP, dan SMA. Kuasai struktur kalimat SPOK dan cetak skor bersama tim dalam mode Solo, Duel, Trio, dan Squad.",
    "fullDescription": "KATA GOL! adalah game edukasi Bahasa Indonesia bertema sepak bola yang melatih siswa menyusun kata menjadi kalimat efektif berstruktur SPOK, memperkaya kosakata, dan mencetak gol melalui ketepatan berbahasa di layar kelas maupun perangkat pribadi.",
    "subject": "Bahasa Indonesia & Literasi",
    "educationalLevel": "general",
    "gradeRange": "SD 1–6, SMP 7–9, SMA 10–12",
    "learningObjectives": [
      "Meningkatkan pemahaman tata bahasa dan struktur kalimat bahasa Indonesia baku (Subjek-Predikat-Objek-Keterangan).",
      "Memperkaya perbendaharaan kosakata dan pemahaman sintaksis secara kontekstual.",
      "Melatih kecepatan berpikir, ketelitian verbal, dan keterampilan pemecahan masalah berbasis bahasa.",
      "Membangun sportivitas, kolaborasi kelompok, dan keterlibatan aktif dalam pembelajaran di layar sentuh interaktif (IFP).",
      "Menjadikan pelajaran literasi dan bahasa Indonesia lebih dinamis, seru, dan menyenangkan melalui gamifikasi olahraga."
    ],
    "mechanics": "Pemain membaca kata-kata acak lalu menyusunnya menjadi kalimat Bahasa Indonesia yang benar sesuai struktur SPOK untuk mencetak gol dalam mode SOLO, DUEL, TRIO, dan SQUAD.",
    "howToPlay": [
      "Pilih mode permainan: Solo, Duel, Trio, atau Squad sesuai jumlah pemain di kelas.",
      "Amati kartu kata acak yang muncul di layar lapangan sepak bola.",
      "Susun kata-kata acak menjadi struktur kalimat Bahasa Indonesia yang gramatikal dan padu (SPOK).",
      "Setiap susunan kalimat yang benar akan menghasilkan tendangan ke gawang dan mencetak gol!",
      "Kumpulkan skor tertinggi dan raih trofi juara sepak bola literasi kelas."
    ],
    "learningBenefits": [
      "Meningkatkan pemahaman tata bahasa dan struktur kalimat bahasa Indonesia baku (Subjek-Predikat-Objek-Keterangan).",
      "Memperkaya perbendaharaan kosakata dan pemahaman sintaksis secara kontekstual.",
      "Melatih kecepatan berpikir, ketelitian verbal, dan keterampilan pemecahan masalah berbasis bahasa.",
      "Membangun sportivitas, kolaborasi kelompok, dan keterlibatan aktif dalam pembelajaran di layar sentuh interaktif (IFP).",
      "Menjadikan pelajaran literasi dan bahasa Indonesia lebih dinamis, seru, dan menyenangkan melalui gamifikasi olahraga."
    ],
    "gameModes": [
      "SOLO",
      "DUEL",
      "TRIO",
      "SQUAD"
    ],
    "languageAvailability": {
      "portalLanguages": [
        "id",
        "en"
      ],
      "appInterfaceLanguages": [
        "Bahasa Indonesia"
      ],
      "schemaInLanguage": "id",
      "verifiedInterfaceNoteId": "Halaman portal dan antarmuka aplikasi live tersedia dalam Bahasa Indonesia.",
      "verifiedInterfaceNoteEn": "This portal product overview is available in English and Indonesian; the live in-game interface currently runs in Indonesian."
    },
    "deviceCompatibility": {
      "verifiedDevices": [
        "Interactive Flat Panel (IFP) / Smartboard",
        "Laptop & Desktop",
        "Tablet",
        "HP (Browser Web Modern)"
      ],
      "inputMethods": [
        "Layar sentuh (Touch)",
        "Mouse / Pointer"
      ],
      "ifpNoteId": "Dapat dijalankan melalui browser web modern di Interactive Flat Panel (IFP) dan smartboard untuk aktivitas kelas bergiliran maupun mode lokal (SOLO, DUEL, TRIO, SQUAD).",
      "ifpNoteEn": "Runs in modern web browsers on Interactive Flat Panels (IFP), interactive whiteboards, and smartboards for turn-based classroom play and local modes (SOLO, DUEL, TRIO, SQUAD)."
    },
    "accessibility": {
      "isFree": true,
      "requiresLogin": false,
      "accessNoteId": "Gratis diakses langsung melalui browser web tanpa instalasi aplikasi.",
      "limitationsId": [
        "Memerlukan koneksi internet dan browser web modern untuk memuat aplikasi permainan.",
        "Tidak menyediakan sistem rapor otomatis atau ekspor nilai langsung ke LMS."
      ],
      "accessNoteEn": "Free to access directly in a modern web browser with no app installation required.",
      "limitationsEn": [
        "Requires an internet connection and a modern web browser to load the web app.",
        "Does not include automated report cards or direct score export to an LMS."
      ]
    },
    "seoTitle": "KATA GOL! — Game Menyusun Kalimat Bahasa Indonesia",
    "metaDescription": "Main KATA GOL!, game Bahasa Indonesia interaktif untuk SD, SMP, dan SMA. Susun kalimat, cetak gol, dan bermain bersama hingga 4 pemain.",
    "keywords": [
      "game menyusun kalimat",
      "game bahasa indonesia SPOK",
      "literasi SD SMP SMA",
      "game edukasi bahasa indonesia IFP"
    ],
    "relatedProducts": [
      {
        "id": "mancing-kata",
        "href": "/game/mancing-kata",
        "label": "Mancing Kata — Game Lintas Mata Pelajaran"
      },
      {
        "id": "jagoan-kata",
        "href": "/game/jagoan-kata",
        "label": "Jagoan Kata — Membaca & Menyusun Kata"
      },
      {
        "id": "ketapel-sakti",
        "href": "/game/ketapel-sakti",
        "label": "KETAPEL SAKTI — Literasi, Numerasi & TKA"
      }
    ],
    "relatedArticles": [
      {
        "href": "/jurnal-guru/pembelajaran-bahasa-indonesia-interaktif-menggunakan-ifp",
        "label": "Pembelajaran Bahasa Indonesia Interaktif Menggunakan IFP"
      },
      {
        "href": "/jurnal-guru/pembelajaran-kolaboratif-menggunakan-ifp-di-kelas",
        "label": "Pembelajaran Kolaboratif Menggunakan IFP di Kelas"
      }
    ],
    "en": {
      "officialName": "KATA GOL!",
      "shortDescription": "Arrange words, score goals! An interactive Indonesian language educational game with a soccer theme for elementary, middle, and high school students. Master SPOK sentence structure in Solo, Duel, Trio, and Squad modes.",
      "fullDescription": "KATA GOL! is an interactive Indonesian language learning game set on a virtual soccer pitch that challenges students to arrange scrambled words into grammatically sound sentences (Subject–Predicate–Object–Complement / SPOK), expand vocabulary, and score goals on classroom displays or personal devices.",
      "subject": "Indonesian Language & Literacy",
      "gradeRange": "Elementary (Grades 1–6), Middle School (Grades 7–9), High School (Grades 10–12)",
      "mechanics": "Players read scrambled word cards and arrange them into grammatical Indonesian sentences (SPOK structure) to kick and score goals across SOLO, DUEL, TRIO, and SQUAD modes.",
      "howToPlay": [
        "Choose your game mode: Solo, Duel, Trio, or Squad based on the number of players in class.",
        "Observe the scrambled word cards appearing on the soccer field screen.",
        "Arrange the words into a grammatically correct Indonesian sentence following SPOK structure.",
        "Every correctly structured sentence triggers a shot on goal to score points.",
        "Collect the highest score to win the classroom literacy soccer trophy."
      ],
      "learningBenefits": [
        "Strengthens understanding of standard Indonesian grammar and sentence structure (SPOK).",
        "Expands vocabulary and contextual syntax awareness.",
        "Develops quick verbal processing and language-based problem solving.",
        "Promotes teamwork, sportsmanship, and active engagement on Interactive Flat Panels (IFP).",
        "Makes literacy and grammar practice dynamic through sports gamification."
      ],
      "learningObjectives": [
        "Improve mastery of standard Indonesian sentence structure (Subject–Predicate–Object–Complement).",
        "Enrich student vocabulary and contextual syntax comprehension.",
        "Build rapid thinking speed, verbal accuracy, and language problem solving.",
        "Foster sportsmanship, group collaboration, and active IFP touchscreen participation."
      ],
      "seoTitle": "KATA GOL! – Interactive Indonesian Sentence Structure Game | Papan Interaktif",
      "metaDescription": "Play KATA GOL!, an interactive soccer-themed Indonesian sentence-building game for Elementary, Middle, and High School in Solo, Duel, Trio, and Squad modes."
    },
    "verificationStatus": "VERIFIED",
    "evidenceReferences": [
      "App.tsx & all_games.json (catalog metadata, howToPlay, educationalBenefits)",
      "Live HTTP 200 probe (https://game-bahasa-indonesia.papaninteraktif.com/; html lang=\"id\")",
      "PR03E Phase 1C live JS bundle audit (katagol.papaninteraktif.com: SOLO/DUEL/TRIO/SQUAD, SD/SMP/SMA Grade 10 Ejaan & Tanda Baca pools, touch/pointer multitouch, Indonesian UI)"
    ],
    "unresolvedQuestions": [],
    "enCanonicalUrl": "https://papaninteraktif.com/en/game/kata-gol"
  },
  {
    "id": "ketapel-sakti",
    "slug": "/game/ketapel-sakti",
    "canonicalUrl": "https://papaninteraktif.com/game/ketapel-sakti",
    "officialName": "KETAPEL SAKTI",
    "alternateNames": [],
    "productKind": "VideoGame",
    "shortDescription": "KETAPEL SAKTI adalah game edukasi interaktif yang memadukan tantangan membidik sasaran dengan latihan soal akademik. Siswa membaca pertanyaan, menentukan jawaban, lalu membidik keranjang jawaban yang tepat melalui mekanik ketapel virtual.",
    "fullDescription": "KETAPEL SAKTI memadukan mekanik membidik sasaran menggunakan ketapel virtual dengan latihan soal akademik literasi, numerasi, logika penalaran, serta penguatan latihan Tes Kemampuan Akademik (TKA) untuk siswa SD, SMP, dan SMA.",
    "subject": "Literasi, Numerasi, Logika",
    "educationalLevel": "general",
    "gradeRange": "SD, SMP, SMA",
    "learningObjectives": [
      "Literasi: melatih pemahaman bacaan, pemahaman informasi, dan ketelitian dalam menentukan jawaban.",
      "Numerasi: mendukung latihan memahami angka, perhitungan, dan penalaran matematis sesuai materi yang tersedia.",
      "Logika: melatih pemikiran runtut, analisis pilihan jawaban, dan pengambilan keputusan.",
      "Latihan akademik: menyediakan pengalaman latihan yang interaktif bagi siswa SD, SMP, dan SMA.",
      "Persiapan Tes Kemampuan Akademik (TKA): mendukung latihan dan pembiasaan menghadapi soal akademik yang relevan, sesuai konten yang tersedia dalam game.",
      "Pembelajaran kolaboratif: mode Solo, Duel, dan Trio dapat dimanfaatkan untuk aktivitas mandiri maupun kelompok."
    ],
    "mechanics": "Siswa membaca soal akademik, menentukan jawaban yang benar, lalu menarik dan mengarahkan ketapel virtual untuk membidik keranjang jawaban yang tepat.",
    "howToPlay": [
      "Pilih jenjang, mata pelajaran, dan mode permainan yang tersedia.",
      "Baca dan pahami pertanyaan dengan cermat.",
      "Tentukan keranjang jawaban yang benar.",
      "Tarik dan arahkan ketapel virtual ke sasaran.",
      "Lepaskan tembakan dan kumpulkan skor tertinggi!"
    ],
    "learningBenefits": [
      "Literasi: melatih pemahaman bacaan, pemahaman informasi, dan ketelitian dalam menentukan jawaban.",
      "Numerasi: mendukung latihan memahami angka, perhitungan, dan penalaran matematis sesuai materi yang tersedia.",
      "Logika: melatih pemikiran runtut, analisis pilihan jawaban, dan pengambilan keputusan.",
      "Latihan akademik: menyediakan pengalaman latihan yang interaktif bagi siswa SD, SMP, dan SMA.",
      "Persiapan Tes Kemampuan Akademik (TKA): mendukung latihan dan pembiasaan menghadapi soal akademik yang relevan, sesuai konten yang tersedia dalam game.",
      "Pembelajaran kolaboratif: mode Solo, Duel, dan Trio dapat dimanfaatkan untuk aktivitas mandiri maupun kelompok."
    ],
    "gameModes": [
      "SOLO",
      "DUEL",
      "TRIO",
      "SQUAD"
    ],
    "languageAvailability": {
      "portalLanguages": [
        "id",
        "en"
      ],
      "appInterfaceLanguages": [
        "Bahasa Indonesia"
      ],
      "schemaInLanguage": "id",
      "verifiedInterfaceNoteId": "Halaman portal dan antarmuka aplikasi live tersedia dalam Bahasa Indonesia.",
      "verifiedInterfaceNoteEn": "This portal product overview is available in English and Indonesian; the live in-game interface currently runs in Indonesian."
    },
    "deviceCompatibility": {
      "verifiedDevices": [
        "Interactive Flat Panel (IFP) / Smartboard",
        "Laptop & Desktop",
        "Tablet",
        "HP (Browser Web Modern)"
      ],
      "inputMethods": [
        "Layar sentuh (Touch)",
        "Mouse / Pointer"
      ],
      "ifpNoteId": "Dapat dijalankan melalui browser web modern di Interactive Flat Panel (IFP) dan smartboard untuk aktivitas kelas bergiliran maupun mode lokal (SOLO, DUEL, TRIO, SQUAD).",
      "ifpNoteEn": "Runs in modern web browsers on Interactive Flat Panels (IFP), interactive whiteboards, and smartboards for turn-based classroom play and local modes (SOLO, DUEL, TRIO, SQUAD)."
    },
    "accessibility": {
      "isFree": true,
      "requiresLogin": false,
      "accessNoteId": "Gratis diakses langsung melalui browser web tanpa instalasi aplikasi.",
      "limitationsId": [
        "Memerlukan koneksi internet dan browser web modern untuk memuat aplikasi permainan.",
        "Tidak menyediakan sistem rapor otomatis atau ekspor nilai langsung ke LMS."
      ],
      "accessNoteEn": "Free to access directly in a modern web browser with no app installation required.",
      "limitationsEn": [
        "Requires an internet connection and a modern web browser to load the web app.",
        "Does not include automated report cards or direct score export to an LMS."
      ]
    },
    "seoTitle": "KETAPEL SAKTI | Game Edukasi Interaktif | Papan Interaktif",
    "metaDescription": "KETAPEL SAKTI adalah game edukasi interaktif yang memadukan tantangan membidik sasaran dengan latihan soal akademik. Siswa membaca pertanyaan, menentukan jawaban, lalu membidik keranjang jawaban yang tepat melalui mekanik ketapel virtual.",
    "keywords": [
      "game edukasi literasi numerasi",
      "latihan soal TKA interaktif",
      "game ketapel edukasi",
      "media asesmen kelas IFP"
    ],
    "relatedProducts": [
      {
        "id": "tarik-tambang",
        "href": "/game/tarik-tambang",
        "label": "TARIK TAMBANG — Kuis Multimapel SD–SMP"
      },
      {
        "id": "helirescue",
        "href": "/game/helirescue",
        "label": "HELI RESCUE — Kuis 13 Mata Pelajaran & KKA"
      },
      {
        "id": "kata-gol",
        "href": "/game/kata-gol",
        "label": "KATA GOL! — Susun Kalimat Bahasa Indonesia"
      }
    ],
    "relatedArticles": [
      {
        "href": "/jurnal-guru/asesmen-formatif-menggunakan-ifp-di-kelas",
        "label": "Asesmen Formatif Menggunakan IFP di Kelas"
      }
    ],
    "en": {
      "officialName": "KETAPEL SAKTI",
      "shortDescription": "Aim your answer and conquer the challenge! An interactive educational slingshot game combining target-aiming mechanics with academic practice across literacy, numeracy, and logic.",
      "fullDescription": "KETAPEL SAKTI is an interactive learning game for Elementary, Middle, and High School students featuring built-in academic question banks and custom question support across SOLO, DUEL, TRIO, and SQUAD modes.",
      "subject": "Literacy, Numeracy & Logic",
      "gradeRange": "Elementary (SD), Middle School (SMP), High School (SMA), plus Custom Questions",
      "mechanics": "Students read academic prompts, determine the correct answer, and pull and aim the virtual slingshot toward the matching answer basket.",
      "howToPlay": [
        "Select your grade level, subject area, and game mode (SOLO, DUEL, TRIO, or SQUAD).",
        "Read and analyze each academic question carefully.",
        "Identify the correct answer basket on the screen.",
        "Pull and aim the virtual slingshot toward the chosen target.",
        "Release your shot accurately to score points and build your high score."
      ],
      "learningBenefits": [
        "Builds reading comprehension, careful information analysis, and answer accuracy.",
        "Supports numerical reasoning and math calculation aligned with available question sets.",
        "Develops sequential logical thinking and confident decision-making.",
        "Provides interactive academic practice and TKA test familiarity across built-in topics.",
        "Enables independent practice or collaborative team play across Solo, Duel, Trio, and Squad modes."
      ],
      "learningObjectives": [
        "Literacy: strengthen reading comprehension and precision in selecting answers.",
        "Numeracy: support calculation practice and mathematical reasoning based on available topics.",
        "Logic: develop sequential analysis and sound answer evaluation.",
        "Academic readiness: offer structured, engaging practice for Elementary, Middle, and High School students."
      ],
      "seoTitle": "KETAPEL SAKTI – Interactive Educational Slingshot Game | Papan Interaktif",
      "metaDescription": "Play KETAPEL SAKTI, an educational slingshot game combining virtual aiming mechanics with literacy, numeracy, and logic practice in SOLO, DUEL, TRIO, and SQUAD modes."
    },
    "verificationStatus": "VERIFIED",
    "evidenceReferences": [
      "App.tsx & all_games.json (catalog metadata, howToPlay, educationalBenefits)",
      "Live HTTP 200 probe (https://slingshot.papaninteraktif.com/; html lang=\"id\")",
      "PR03E Phase 1C live JS bundle audit (katapel.papaninteraktif.com: SOLO/DUEL/TRIO/SQUAD modes, SD/SMP/SMA pools, custom question option, touch/pointer input)"
    ],
    "unresolvedQuestions": [],
    "enCanonicalUrl": "https://papaninteraktif.com/en/game/ketapel-sakti"
  },
  {
    "id": "wonder-math-arena",
    "slug": "/game/wonder-math-arena",
    "canonicalUrl": "https://papaninteraktif.com/game/wonder-math-arena",
    "officialName": "Wonder Math Arena",
    "alternateNames": [],
    "productKind": "VideoGame",
    "shortDescription": "Petualangan matematika interaktif menjelajahi destinasi wisata nusantara sambil berkompetisi menjawab soal berhitung. Dilengkapi 17 materi matematika SD kelas 1–6, 3 tingkat kesulitan (Mudah, Sedang, Sulit), serta mode bermain Solo, Duel split-screen, Trio, dan Squad hingga 4 pemain di layar sentuh IFP.",
    "fullDescription": "Wonder Math Arena adalah game petualangan matematika interaktif untuk siswa SD kelas 1–6 yang memadukan 17 materi numerasi Kurikulum Merdeka dengan tema destinasi wisata nusantara, dirancang optimal untuk Chromebook dan papan interaktif IFP.",
    "subject": "Matematika & Numerasi",
    "educationalLevel": "general",
    "gradeRange": "SD Kelas 1–6",
    "learningObjectives": [
      "Meningkatkan otomatisasi dan kelancaran berhitung cepat (mental math) pada materi penjumlahan, pengurangan, perkalian, pembagian, pecahan, desimal, dan geometri.",
      "Mendukung pembelajaran berdiferensiasi melalui 3 tingkat kesulitan (Mudah, Sedang, Sulit) sesuai kesiapan belajar siswa.",
      "Menumbuhkan sportivitas, daya juang kognitif, dan motivasi belajar melalui mekanisme gamifikasi pertandingan yang seru.",
      "Mengenalkan kekayaan geografi dan budaya nusantara melalui penyingkapan petunjuk destinasi wisata Indonesia di setiap babak.",
      "Panduan Guru IFP: Manfaatkan mode DUEL atau SQUAD pada layar sentuh interaktif (IFP) sebagai ice breaking dan asesmen formatif interaktif tanpa hambatan multi-touch."
    ],
    "mechanics": "Siswa memilih jenjang kelas dan topik dari 17 materi numerasi SD, lalu berkompetisi menjawab soal mental math secara cepat dan akurat dalam mode SOLO, DUEL (split-screen), TRIO, atau SQUAD.",
    "howToPlay": [
      "Buka Wonder Math Arena di peramban tanpa perlu instalasi aplikasi atau registrasi.",
      "Pilih mode permainan: SOLO, DUEL (split-screen), TRIO, atau SQUAD (hingga 4 pemain).",
      "Tentukan durasi pertandingan arena: 180 detik (3 menit) atau 300 detik (5 menit), atau mode latihan bebas.",
      "Pilih tingkatan kelas (SD Kelas 1 sampai 6), tentukan materi matematika dari 17 pilihan topik, dan atur tingkat kesulitan (Mudah, Sedang, atau Sulit).",
      "Bersiaplah bersama teman di depan layar saat hitung mundur 3-2-1-GO dimulai.",
      "Jawab soal matematika secepat dan setepat mungkin sesuai panel kontrol pemain masing-masing.",
      "Kumpulkan skor tertinggi dan buka potongan gambar serta petunjuk destinasi wisata nusantara bersama Maskot RAKA.",
      "Lihat pengumuman pemenang di akhir babak dan pilih bermain kembali untuk mencoba tantangan baru."
    ],
    "learningBenefits": [
      "Meningkatkan otomatisasi dan kelancaran berhitung cepat (mental math) pada materi penjumlahan, pengurangan, perkalian, pembagian, pecahan, desimal, dan geometri.",
      "Mendukung pembelajaran berdiferensiasi melalui 3 tingkat kesulitan (Mudah, Sedang, Sulit) sesuai kesiapan belajar siswa.",
      "Menumbuhkan sportivitas, daya juang kognitif, dan motivasi belajar melalui mekanisme gamifikasi pertandingan yang seru.",
      "Mengenalkan kekayaan geografi dan budaya nusantara melalui penyingkapan petunjuk destinasi wisata Indonesia di setiap babak.",
      "Panduan Guru IFP: Manfaatkan mode DUEL atau SQUAD pada layar sentuh interaktif (IFP) sebagai ice breaking dan asesmen formatif interaktif tanpa hambatan multi-touch."
    ],
    "gameModes": [
      "SOLO",
      "DUEL (Split-Screen)",
      "TRIO",
      "SQUAD"
    ],
    "languageAvailability": {
      "portalLanguages": [
        "id",
        "en"
      ],
      "appInterfaceLanguages": [
        "Bahasa Indonesia"
      ],
      "schemaInLanguage": "id",
      "verifiedInterfaceNoteId": "Halaman portal dan antarmuka aplikasi live tersedia dalam Bahasa Indonesia.",
      "verifiedInterfaceNoteEn": "This portal product overview is available in English and Indonesian; the live in-game interface currently runs in Indonesian."
    },
    "deviceCompatibility": {
      "verifiedDevices": [
        "Interactive Flat Panel (IFP) / Smartboard",
        "Chromebook",
        "Laptop & Desktop",
        "Tablet",
        "HP (Browser Web)"
      ],
      "inputMethods": [
        "Layar sentuh (Touch)",
        "Mouse / Pointer"
      ],
      "ifpNoteId": "Dapat dijalankan melalui browser web modern di Interactive Flat Panel (IFP) dan smartboard untuk aktivitas kelas bergiliran maupun mode lokal (SOLO, DUEL (Split-Screen), TRIO, SQUAD).",
      "ifpNoteEn": "Runs in modern web browsers on Interactive Flat Panels (IFP), interactive whiteboards, and smartboards for turn-based classroom play and local modes (SOLO, DUEL Split-Screen, TRIO, SQUAD)."
    },
    "accessibility": {
      "isFree": true,
      "requiresLogin": false,
      "accessNoteId": "Gratis diakses langsung melalui browser web tanpa instalasi aplikasi.",
      "limitationsId": [
        "Memerlukan koneksi internet dan browser web modern untuk memuat aplikasi permainan.",
        "Tidak menyediakan sistem rapor otomatis atau ekspor nilai langsung ke LMS."
      ],
      "accessNoteEn": "Free to access directly in a modern web browser with no app installation required.",
      "limitationsEn": [
        "Requires an internet connection and a modern web browser to load the web app.",
        "Does not include automated report cards or direct score export to an LMS."
      ]
    },
    "seoTitle": "Wonder Math Arena – Game Matematika SD Interaktif Gratis",
    "metaDescription": "Mainkan Wonder Math Arena, game matematika interaktif SD kelas 1–6 dengan 17 materi, 3 tingkat kesulitan, dan mode hingga 4 pemain.",
    "keywords": [
      "game matematika SD kelas 1-6",
      "numerasi kurikulum merdeka",
      "game matematika IFP",
      "wonder math arena"
    ],
    "relatedProducts": [
      {
        "id": "gebuk-guling-matematika",
        "href": "/game/gebuk-guling-matematika",
        "label": "GEBUK GULING MATEMATIKA — Duel Berhitung SD"
      },
      {
        "id": "martabak-pecahan",
        "href": "/game/martabak-pecahan",
        "label": "Martabak Pecahan — Belajar Pecahan SD"
      },
      {
        "id": "porogapit-arena",
        "href": "/game/porogapit-arena",
        "label": "Porogapit Arena — Aritmetika Bersusun SD"
      }
    ],
    "relatedArticles": [
      {
        "href": "/jurnal-guru/pembelajaran-matematika-interaktif-menggunakan-ifp",
        "label": "Pembelajaran Matematika Interaktif Menggunakan IFP"
      },
      {
        "href": "/jurnal-guru/pembelajaran-kolaboratif-menggunakan-ifp-di-kelas",
        "label": "Pembelajaran Kolaboratif Menggunakan IFP di Kelas"
      }
    ],
    "en": {
      "officialName": "Wonder Math Arena",
      "shortDescription": "An interactive elementary math adventure exploring Indonesian travel destinations while competing in mental arithmetic. Includes 17 math topics for Grades 1–6, 3 difficulty levels (Easy, Medium, Hard), and Solo, Split-Screen Duel, Trio, and Squad modes.",
      "fullDescription": "Wonder Math Arena is an interactive elementary mathematics game for Grades 1–6 combining 17 curriculum-aligned numeracy topics with Indonesian cultural destination clues, optimized for Chromebooks and classroom Interactive Flat Panels (IFP).",
      "subject": "Mathematics & Numeracy",
      "gradeRange": "Elementary School (Grades 1–6)",
      "mechanics": "Students select a grade level and topic from 17 elementary numeracy modules and compete to answer mental math prompts quickly and accurately in SOLO, DUEL (split-screen), TRIO, or SQUAD modes.",
      "howToPlay": [
        "Open Wonder Math Arena directly in your web browser without installation or registration.",
        "Choose your game mode: SOLO, DUEL (split-screen), TRIO, or SQUAD (up to 4 players).",
        "Set the match duration (180 seconds, 300 seconds, or free practice).",
        "Pick your elementary grade (Grades 1–6), one of 17 math topics, and difficulty tier (Easy, Medium, or Hard).",
        "Get ready when the 3-2-1-GO countdown begins.",
        "Answer math prompts as quickly and accurately as possible using each player’s control panel.",
        "Earn points to reveal Indonesian destination picture clues alongside mascot RAKA and review final rankings."
      ],
      "learningBenefits": [
        "Strengthens mental math fluency across addition, subtraction, multiplication, division, fractions, decimals, and geometry.",
        "Supports differentiated instruction through three difficulty tiers (Easy, Medium, Hard).",
        "Builds healthy sportsmanship, focus, and intrinsic motivation through arena-style challenges.",
        "Introduces Indonesian geography and cultural landmarks through progressive visual clues.",
        "Classroom IFP tip: ideal for collaborative DUEL and SQUAD warm-ups and teacher-led formative checks."
      ],
      "learningObjectives": [
        "Improve mental arithmetic speed across core elementary operations, fractions, decimals, and geometry.",
        "Support differentiated classroom learning via Easy, Medium, and Hard tiers.",
        "Encourage active peer participation and positive competition on classroom touch displays.",
        "Connect numeracy fluency with Indonesian cultural and geographic discovery."
      ],
      "seoTitle": "Wonder Math Arena – Free Interactive Elementary Math Game | Papan Interaktif",
      "metaDescription": "Play Wonder Math Arena for Grades 1–6 with 17 math topics, 3 difficulty levels, and SOLO, DUEL, TRIO, and SQUAD modes for classrooms and IFP."
    },
    "verificationStatus": "VERIFIED",
    "evidenceReferences": [
      "App.tsx & all_games.json (catalog metadata, howToPlay, educationalBenefits)",
      "Live HTTP 200 probe (https://wondermath.papaninteraktif.com/; html lang=\"id\")"
    ],
    "unresolvedQuestions": [
      "Konfirmasi apakah seluruh kontrol mendukung navigasi keyboard penuh selain sentuh dan mouse."
    ],
    "enCanonicalUrl": "https://papaninteraktif.com/en/game/wonder-math-arena"
  },
  {
    "id": "bee-english-arena",
    "slug": "/game/bee-english-arena",
    "canonicalUrl": "https://papaninteraktif.com/game/bee-english-arena",
    "officialName": "BEE ENGLISH ARENA",
    "alternateNames": [],
    "productKind": "VideoGame",
    "shortDescription": "Jelajahi kerajaan madu bersama BEELO! Susun huruf, temukan kosakata Bahasa Inggris, jawab tantangan, dan bermain dalam mode Solo, Duel, Trio, atau Squad.",
    "fullDescription": "BEE ENGLISH ARENA adalah permainan edukasi Bahasa Inggris bertema sarang madu bersama karakter BEELO yang melatih penguasaan kosakata, kemampuan mengeja (spelling bee), dan pemahaman makna kata untuk kelas SD, SMP, hingga SMA.",
    "subject": "Bahasa Inggris",
    "educationalLevel": "general",
    "gradeRange": "SD, SMP, SMA",
    "learningObjectives": [
      "Meningkatkan keterlibatan belajar, ketelitian, dan kerja sama siswa.",
      "Memperkaya kosakata Bahasa Inggris, melatih kemampuan mengeja, dan memahami makna kata.",
      "Mendukung pembelajaran interaktif mandiri dan kelompok melalui mode Solo, Duel, Trio, dan Squad."
    ],
    "mechanics": "Siswa menyusun huruf pada petak sarang madu (honeycomb) untuk membentuk kosakata Bahasa Inggris yang tepat dan menyelesaikan tantangan mengeja dalam mode SOLO, DUEL, TRIO, dan SQUAD.",
    "howToPlay": [
      "Pilih jenjang SD, SMP, atau SMA.",
      "Pilih mode Solo, Duel, Trio, atau Squad.",
      "Pilih durasi permainan.",
      "Susun huruf menjadi kata Bahasa Inggris.",
      "Jawab tantangan dan kumpulkan poin."
    ],
    "learningBenefits": [
      "Meningkatkan keterlibatan belajar, ketelitian, dan kerja sama siswa.",
      "Memperkaya kosakata Bahasa Inggris, melatih kemampuan mengeja, dan memahami makna kata.",
      "Mendukung pembelajaran interaktif mandiri dan kelompok melalui mode Solo, Duel, Trio, dan Squad."
    ],
    "gameModes": [
      "SOLO",
      "DUEL",
      "TRIO",
      "SQUAD",
      "Mode Guru"
    ],
    "languageAvailability": {
      "portalLanguages": [
        "id",
        "en"
      ],
      "appInterfaceLanguages": [
        "English (materi kosakata)",
        "Bahasa Indonesia (antarmuka & Mode Guru)"
      ],
      "schemaInLanguage": [
        "id",
        "en"
      ],
      "verifiedInterfaceNoteId": "Aplikasi live memadukan antarmuka Bahasa Indonesia (termasuk Mode Guru & Diagnostik Pembelajaran) dengan tantangan kosakata Bahasa Inggris (tanpa tombol alih bahasa UI terpisah).",
      "verifiedInterfaceNoteEn": "The live web app combines an Indonesian menu and teacher interface (including Teacher Mode and Learning Diagnostics) with English vocabulary challenges (no separate UI language toggle)."
    },
    "deviceCompatibility": {
      "verifiedDevices": [
        "Interactive Flat Panel (IFP) / Smartboard",
        "Laptop & Desktop",
        "Tablet",
        "HP (Browser Web Modern)"
      ],
      "inputMethods": [
        "Layar sentuh (Touch)",
        "Mouse / Pointer",
        "Keyboard"
      ],
      "ifpNoteId": "Dapat dijalankan melalui browser web modern di Interactive Flat Panel (IFP) dan smartboard untuk aktivitas kelas bergiliran maupun mode lokal (SOLO, DUEL, TRIO, SQUAD, Mode Guru).",
      "ifpNoteEn": "Runs in modern web browsers on Interactive Flat Panels (IFP), interactive whiteboards, and smartboards for turn-based classroom play and local modes (SOLO, DUEL, TRIO, SQUAD, Teacher Mode)."
    },
    "accessibility": {
      "isFree": true,
      "requiresLogin": false,
      "accessNoteId": "Gratis diakses langsung melalui browser web tanpa instalasi aplikasi.",
      "limitationsId": [
        "Memerlukan koneksi internet dan browser web modern untuk memuat aplikasi permainan.",
        "Tidak menyediakan sistem rapor otomatis atau ekspor nilai langsung ke LMS."
      ],
      "accessNoteEn": "Free to access directly in a modern web browser with no app installation required.",
      "limitationsEn": [
        "Requires an internet connection and a modern web browser to load the web app.",
        "Does not include automated report cards or direct score export to an LMS."
      ]
    },
    "seoTitle": "BEE ENGLISH ARENA | Game Edukasi Interaktif | Papan Interaktif",
    "metaDescription": "Jelajahi kerajaan madu bersama BEELO! Susun huruf, temukan kosakata Bahasa Inggris, jawab tantangan, dan bermain dalam mode Solo, Duel, Trio, atau Squad.",
    "keywords": [
      "game bahasa inggris interaktif",
      "spelling bee edukasi",
      "kosakata bahasa inggris sekolah",
      "game edukasi bahasa inggris IFP"
    ],
    "relatedProducts": [
      {
        "id": "kata-gol",
        "href": "/game/kata-gol",
        "label": "KATA GOL! — Susun Kalimat Bahasa Indonesia"
      },
      {
        "id": "mancing-kata",
        "href": "/game/mancing-kata",
        "label": "Mancing Kata — Lintas Mapel termasuk Bahasa Inggris"
      },
      {
        "id": "tarik-tambang",
        "href": "/game/tarik-tambang",
        "label": "TARIK TAMBANG — Kuis 9 Mapel SD–SMP"
      }
    ],
    "relatedArticles": [
      {
        "href": "/jurnal-guru/pembelajaran-bahasa-inggris-interaktif-menggunakan-ifp",
        "label": "Pembelajaran Bahasa Inggris Interaktif Menggunakan IFP"
      }
    ],
    "en": {
      "officialName": "BEE ENGLISH ARENA",
      "shortDescription": "Explore the honey kingdom with BEELO! Form words, discover English vocabulary, conquer spelling challenges, and play in Solo, Duel, Trio, Squad, or Teacher Mode.",
      "fullDescription": "BEE ENGLISH ARENA is an interactive English vocabulary and spelling game for Elementary, Middle, and High School classrooms where students connect honeycomb tiles to form English words across SOLO, DUEL, TRIO, SQUAD, and Teacher/Diagnostic Mode.",
      "subject": "English Language",
      "gradeRange": "Elementary (SD), Middle School (SMP), High School (SMA), plus Teacher & Diagnostic Mode",
      "mechanics": "Students connect honeycomb grid tiles to form accurate English vocabulary words and complete spelling challenges in SOLO, DUEL, TRIO, SQUAD, and Teacher Mode.",
      "howToPlay": [
        "Select your grade tier (Elementary/SD, Middle/SMP, or High School/SMA).",
        "Choose SOLO, DUEL, TRIO, SQUAD, or Teacher Mode.",
        "Set your preferred match duration.",
        "Connect letter tiles to spell English vocabulary words.",
        "Complete word challenges accurately to score points."
      ],
      "learningBenefits": [
        "Increases classroom engagement, attention to spelling detail, and teamwork.",
        "Expands English vocabulary, spelling accuracy, and word-meaning comprehension.",
        "Supports solo study, collaborative group competition, and Teacher diagnostic sessions."
      ],
      "learningObjectives": [
        "Enrich English vocabulary, spelling precision, and word comprehension across SD, SMP, and SMA levels.",
        "Strengthen student collaboration, visual scanning, and language fluency.",
        "Support flexible individual, small-group, and teacher-guided classroom instruction."
      ],
      "seoTitle": "BEE ENGLISH ARENA – Interactive English Word & Spelling Game | Papan Interaktif",
      "metaDescription": "Build English vocabulary and spelling skills with BEELO in BEE ENGLISH ARENA across SOLO, DUEL, TRIO, SQUAD, and Teacher Mode on Papan Interaktif."
    },
    "verificationStatus": "VERIFIED",
    "evidenceReferences": [
      "App.tsx & all_games.json (catalog metadata, howToPlay, educationalBenefits)",
      "Live HTTP 200 probe (https://bee-english.papaninteraktif.com/; html lang=\"id\")",
      "PR03E Phase 1C live JS bundle audit (english.papaninteraktif.com: SOLO/DUEL/TRIO/SQUAD + Mode Guru & Diagnostik, SD/SMP/SMA English word pools, keyboard/touch/mouse)"
    ],
    "unresolvedQuestions": [],
    "enCanonicalUrl": "https://papaninteraktif.com/en/game/bee-english-arena"
  },
  {
    "id": "sciencelink",
    "slug": "/game/sciencelink",
    "canonicalUrl": "https://papaninteraktif.com/game/sciencelink",
    "enCanonicalUrl": "https://papaninteraktif.com/en/game/sciencelink",
    "officialName": "SCIENCELINK",
    "alternateNames": [],
    "productKind": "VideoGame",
    "shortDescription": "Game edukasi IPA interaktif berbasis puzzle yang melatih pemahaman konsep sains dan logika penalaran.",
    "fullDescription": "SCIENCELINK adalah game puzzle penalaran sains (IPA) interaktif untuk siswa SD dan SMP yang mengajak pemain menghubungkan konsep ilmiah terkait dalam mode SOLO, DUEL, dan SQUAD dengan pilihan bahasa Indonesia dan Inggris langsung di dalam aplikasi.",
    "subject": "IPA",
    "educationalLevel": "sd",
    "gradeRange": "SD, SMP",
    "learningObjectives": [
      "Meningkatkan daya nalar logika analitis.",
      "Memperkuat pemahaman konsep dasar sains.",
      "Melatih kemampuan literasi dan memecahkan masalah."
    ],
    "mechanics": "Siswa mengamati kepingan konsep sains pada jenjang SD atau SMP lalu menghubungkan konsep yang saling terkait untuk memecahkan teka-teki logika IPA dalam mode SOLO, DUEL, dan SQUAD.",
    "howToPlay": [
      "Amati kepingan puzzle sains yang tersedia.",
      "Hubungkan konsep yang memiliki keterkaitan.",
      "Pecahkan teka-teki logika untuk menyelesaikan level."
    ],
    "learningBenefits": [
      "Meningkatkan daya nalar logika analitis.",
      "Memperkuat pemahaman konsep dasar sains.",
      "Melatih kemampuan literasi dan memecahkan masalah."
    ],
    "gameModes": [
      "SOLO",
      "DUEL",
      "SQUAD"
    ],
    "languageAvailability": {
      "portalLanguages": [
        "id",
        "en"
      ],
      "appInterfaceLanguages": [
        "Bahasa Indonesia",
        "English"
      ],
      "schemaInLanguage": [
        "id",
        "en"
      ],
      "verifiedInterfaceNoteId": "Aplikasi live menyediakan pemilih bahasa langsung (Bahasa Indonesia dan English) beserta bank soal sains dwibahasa.",
      "verifiedInterfaceNoteEn": "The live SCIENCELINK web app includes an in-app language selector supporting both Indonesian (id) and English (en) interfaces and science questions."
    },
    "deviceCompatibility": {
      "verifiedDevices": [
        "Interactive Flat Panel (IFP) / Smartboard",
        "Laptop & Desktop",
        "Tablet",
        "HP (Browser Web Modern)"
      ],
      "inputMethods": [
        "Layar sentuh (Touch)",
        "Mouse / Pointer"
      ],
      "ifpNoteId": "Dapat dijalankan melalui browser web modern di Interactive Flat Panel (IFP) dan smartboard untuk aktivitas kelas bergiliran maupun mode lokal (SOLO, DUEL, SQUAD).",
      "ifpNoteEn": "Runs in modern web browsers on Interactive Flat Panels (IFP) and smartboards for turn-based classroom play and local modes (SOLO, DUEL, SQUAD)."
    },
    "accessibility": {
      "isFree": true,
      "requiresLogin": false,
      "accessNoteId": "Gratis diakses langsung melalui browser web tanpa instalasi aplikasi.",
      "accessNoteEn": "Free to access directly in a modern web browser with no installation required.",
      "limitationsId": [
        "Memerlukan koneksi internet dan browser web modern untuk memuat aplikasi permainan.",
        "Tidak menyediakan sistem rapor otomatis atau ekspor nilai langsung ke LMS."
      ],
      "limitationsEn": [
        "Requires an active internet connection and a modern web browser.",
        "Does not include automated gradebook exports or LMS score syncing.",
        "The live game interface is primarily in Indonesian; brief teacher facilitation is recommended for non-Indonesian classrooms."
      ]
    },
    "seoTitle": "SCIENCELINK | Game Edukasi Interaktif | Papan Interaktif",
    "metaDescription": "Game edukasi IPA interaktif berbasis puzzle yang melatih pemahaman konsep sains dan logika penalaran.",
    "keywords": [
      "game edukasi IPA",
      "puzzle sains interaktif",
      "media pembelajaran IPA SMP",
      "game IPA IFP"
    ],
    "relatedProducts": [
      {
        "id": "rimba-pedia",
        "href": "/game/rimba-pedia",
        "label": "Rimba Pedia — Eksplorasi Zoologi & IPA"
      },
      {
        "id": "helirescue",
        "href": "/game/helirescue",
        "label": "HELI RESCUE — Kuis IPA, Biologi & Fisika"
      },
      {
        "id": "tarik-tambang",
        "href": "/game/tarik-tambang",
        "label": "TARIK TAMBANG — Kuis IPA & IPAS SD–SMP"
      }
    ],
    "relatedArticles": [
      {
        "href": "/jurnal-guru/aktivitas-ipa-interaktif-menggunakan-ifp-di-kelas",
        "label": "Aktivitas IPA Interaktif Menggunakan IFP di Kelas"
      }
    ],
    "en": {
      "officialName": "SCIENCELINK",
      "shortDescription": "Interactive science reasoning puzzle game designed to strengthen conceptual understanding and logical connections in natural science.",
      "fullDescription": "SCIENCELINK is an interactive science puzzle game where students analyze scientific clues and connect related science concepts. Originally built for Indonesian SMP / Phase D science classrooms, it works cleanly on classroom Interactive Flat Panels (IFP) and standard web browsers.",
      "subject": "Natural Science (IPA)",
      "gradeRange": "Elementary (SD) & Middle School (SMP)",
      "mechanics": "Students select Elementary (SD) or Middle School (SMP) science pools and connect related scientific concepts to solve reasoning puzzles in SOLO, DUEL, and SQUAD modes.",
      "seoTitle": "SCIENCELINK | Interactive Educational Games | Papan Interaktif",
      "metaDescription": "Play SCIENCELINK, an interactive science reasoning puzzle game for classroom Interactive Flat Panels and web browsers on Papan Interaktif.",
      "howToPlay": [
        "Select Indonesian or English in the in-app language switcher and choose your mode (SOLO, DUEL, or SQUAD).",
        "Observe the science concept tiles and clues displayed on the board.",
        "Connect related science concepts logically to solve each level.",
        "Review completed links with the class to reinforce analytical science reasoning."
      ],
      "learningObjectives": [
        "Strengthen analytical logic and cause-and-effect reasoning in science.",
        "Reinforce understanding of foundational science concepts across bilingual Indonesian and English prompts.",
        "Encourage collaborative problem solving in SOLO, DUEL, and SQUAD classroom modes."
      ],
      "learningBenefits": [
        "Strengthen analytical logic and cause-and-effect reasoning in science.",
        "Reinforce understanding of foundational science concepts across bilingual Indonesian and English prompts.",
        "Encourage collaborative problem solving in SOLO, DUEL, and SQUAD classroom modes."
      ]
    },
    "verificationStatus": "VERIFIED",
    "evidenceReferences": [
      "App.tsx & all_games.json (catalog metadata, howToPlay, educationalBenefits)",
      "Live HTTP 200 probe (https://sciencelink-game.papaninteraktif.com/; html lang=\"id\")",
      "PR03E Phase 1B live JS bundle audit (sciencelink-game.papaninteraktif.com: educationLevel SD & SMP, SOLO/DUEL/SQUAD modes, <select> id/en language switcher + bilingual question bank)"
    ],
    "unresolvedQuestions": []
  },
  {
    "id": "banua-fruit-blast",
    "slug": "/game/banua-fruit-blast",
    "canonicalUrl": "https://papaninteraktif.com/game/banua-fruit-blast",
    "enCanonicalUrl": "https://papaninteraktif.com/en/game/banua-fruit-blast",
    "officialName": "Banua Fruit Blast",
    "alternateNames": [
      "Borneo Fruit Math",
      "Panen Buah Banua"
    ],
    "productKind": "VideoGame",
    "shortDescription": "Game edukasi interaktif untuk melatih ketangkasan berhitung dengan tema memotong buah. Cocok digunakan sebagai ice breaking seru dalam pembelajaran matematika.",
    "fullDescription": "Banua Fruit Blast (juga berjudul Borneo Fruit Math: Panen Buah Banua pada aplikasi live) adalah game edukasi matematika yang memadukan latihan berhitung cepat dengan pengenalan buah khas Kalimantan seperti Pampakin, Kasturi, dan Manggis.",
    "subject": "Matematika",
    "educationalLevel": "sd",
    "gradeRange": "SD, SMP, SMA",
    "learningObjectives": [
      "Melatih kemampuan berhitung cepat (aritmatika dasar).",
      "Meningkatkan koordinasi mata dan motorik tangan.",
      "Melatih fokus dan konsentrasi di bawah tekanan waktu."
    ],
    "mechanics": "Siswa memecahkan soal berhitung cepat dengan memilih atau memotong buah yang membawa jawaban tepat secara tangkas sebelum waktu habis.",
    "howToPlay": [
      "Perhatikan soal matematika yang muncul di layar utama.",
      "Tunggu buah-buahan melayang yang membawa berbagai pilihan angka.",
      "Ayunkan tangan untuk mengiris buah yang membawa jawaban yang benar.",
      "Hindari mengiris bom atau buah dengan jawaban yang salah.",
      "Kumpulkan skor tertinggi sebelum batas waktu berakhir."
    ],
    "learningBenefits": [
      "Melatih kemampuan berhitung cepat (aritmatika dasar).",
      "Meningkatkan koordinasi mata dan motorik tangan.",
      "Melatih fokus dan konsentrasi di bawah tekanan waktu."
    ],
    "gameModes": [
      "SOLO",
      "DUEL",
      "SQUAD"
    ],
    "languageAvailability": {
      "portalLanguages": [
        "id",
        "en"
      ],
      "appInterfaceLanguages": [
        "Bahasa Indonesia"
      ],
      "schemaInLanguage": "id",
      "verifiedInterfaceNoteId": "Halaman portal dan antarmuka aplikasi live tersedia dalam Bahasa Indonesia.",
      "verifiedInterfaceNoteEn": "This overview page is in English; the live Banua Fruit Blast web app interface is verified Indonesian-only (no in-app English language toggle)."
    },
    "deviceCompatibility": {
      "verifiedDevices": [
        "Interactive Flat Panel (IFP) / Smartboard",
        "Laptop & Desktop",
        "Tablet",
        "HP (Browser Web Modern)"
      ],
      "inputMethods": [
        "Layar sentuh (Touch)",
        "Mouse / Pointer",
        "Keyboard"
      ],
      "ifpNoteId": "Dapat dijalankan melalui browser web modern di Interactive Flat Panel (IFP) dan smartboard untuk aktivitas kelas bergiliran maupun mode lokal (SOLO, DUEL, SQUAD).",
      "ifpNoteEn": "Runs in modern web browsers on Interactive Flat Panels (IFP) and smartboards for turn-based classroom play and local modes (SOLO, DUEL, SQUAD)."
    },
    "accessibility": {
      "isFree": true,
      "requiresLogin": false,
      "accessNoteId": "Gratis diakses langsung melalui browser web tanpa instalasi aplikasi.",
      "accessNoteEn": "Free to access directly in a modern web browser with no installation required.",
      "limitationsId": [
        "Memerlukan koneksi internet dan browser web modern untuk memuat aplikasi permainan.",
        "Tidak menyediakan sistem rapor otomatis atau ekspor nilai langsung ke LMS."
      ],
      "limitationsEn": [
        "Requires an active internet connection and a modern web browser.",
        "Does not include automated gradebook exports or LMS score syncing.",
        "The live game interface is primarily in Indonesian; brief teacher facilitation is recommended for non-Indonesian classrooms."
      ]
    },
    "seoTitle": "Banua Fruit Blast | Game Edukasi Interaktif | Papan Interaktif",
    "metaDescription": "Game edukasi interaktif untuk melatih ketangkasan berhitung dengan tema memotong buah. Cocok digunakan sebagai ice breaking seru dalam pembelajaran matematika.",
    "keywords": [
      "game berhitung cepat",
      "borneo fruit math",
      "game matematika buah banua",
      "mental math sekolah"
    ],
    "relatedProducts": [
      {
        "id": "si-pemanah",
        "href": "/game/si-pemanah",
        "label": "Si Pemanah — Hitung Cepat Matematika"
      },
      {
        "id": "wonder-math-arena",
        "href": "/game/wonder-math-arena",
        "label": "Wonder Math Arena — Numerasi SD"
      },
      {
        "id": "gebuk-guling-matematika",
        "href": "/game/gebuk-guling-matematika",
        "label": "GEBUK GULING MATEMATIKA — Duel Berhitung SD"
      }
    ],
    "relatedArticles": [
      {
        "href": "/jurnal-guru/pembelajaran-matematika-interaktif-menggunakan-ifp",
        "label": "Pembelajaran Matematika Interaktif Menggunakan IFP"
      }
    ],
    "en": {
      "officialName": "Banua Fruit Blast",
      "shortDescription": "Fast-paced mental math game themed around harvesting traditional Kalimantan fruits (Borneo Fruit Math).",
      "fullDescription": "Banua Fruit Blast (titled Borneo Fruit Math: Panen Buah Banua in the live web app) builds mental arithmetic fluency through quick fruit-slicing numeracy challenges featuring local Kalimantan fruits such as Pampakin, Kasturi, and Mangosteen.",
      "subject": "Mathematics",
      "gradeRange": "Elementary, Middle, High School (catalog listing)",
      "mechanics": "Students solve rapid arithmetic prompts by selecting or slicing the matching fruit answer on touchscreens or mouse-enabled browsers.",
      "seoTitle": "Fruit Blast | Interactive Educational Games | Papan Interaktif",
      "metaDescription": "Train fast mental math with Banua Fruit Blast (Borneo Fruit Math), a free browser-based numeracy game for classroom Interactive Flat Panels.",
      "howToPlay": [
        "Select SOLO, DUEL, or SQUAD mode and observe the addition or subtraction math prompt on screen.",
        "Watch the flying fruits carrying candidate numbers across the display.",
        "Swipe or click to slice the fruit carrying the correct answer while avoiding wrong answers and bombs.",
        "Build accuracy and speed before the round timer ends."
      ],
      "learningObjectives": [
        "Build fast mental arithmetic fluency for basic addition and subtraction.",
        "Improve hand-eye coordination and quick visual decision-making on touchscreens or mouse.",
        "Practice focus and accuracy under time pressure in SOLO, DUEL, or SQUAD sessions."
      ],
      "learningBenefits": [
        "Build fast mental arithmetic fluency for basic addition and subtraction.",
        "Improve hand-eye coordination and quick visual decision-making on touchscreens or mouse.",
        "Practice focus and accuracy under time pressure in SOLO, DUEL, or SQUAD sessions."
      ]
    },
    "verificationStatus": "VERIFIED",
    "evidenceReferences": [
      "App.tsx & all_games.json (catalog metadata, howToPlay, educationalBenefits)",
      "Live HTTP 200 probe (https://borneo-fruit-math.papaninteraktif.com/; html lang=\"id\")",
      "PR03E Phase 1C live JS bundle audit (borneo-fruit-math.papaninteraktif.com: SOLO/DUEL/SQUAD modes, basic addition/subtraction fruit slicing, Indonesian-only UI, keyboard/touch/mouse)"
    ],
    "unresolvedQuestions": []
  },
  {
    "id": "si-pemanah",
    "slug": "/game/si-pemanah",
    "canonicalUrl": "https://papaninteraktif.com/game/si-pemanah",
    "officialName": "Si Pemanah",
    "alternateNames": [
      "Si Pemanah Angka",
      "Math Archer"
    ],
    "productKind": "VideoGame",
    "shortDescription": "Latih ketepatan dan kecepatan berhitungmu bersama Si Pemanah. Jawab soal matematika dengan benar untuk mengumpulkan skor tertinggi!",
    "fullDescription": "Si Pemanah (Si Pemanah Angka / Math Archer) adalah game matematika memanah interaktif untuk jenjang PAUD/SD Kelas 1–2 (Mudah), SD Kelas 3–4 (Sedang), SD Kelas 5–6/SMP (Sulit), serta mode Kustom buat soal sendiri, tersedia dalam mode SOLO, DUEL, TRIO, dan SQUAD dengan tombol bahasa Indonesia/Inggris.",
    "subject": "Matematika",
    "educationalLevel": "sd",
    "gradeRange": "PAUD, SD Kelas 1–6, SMP (serta mode Kustom)",
    "learningObjectives": [
      "Meningkatkan kecepatan dan ketepatan menghitung.",
      "Melatih fokus visual dan akurasi.",
      "Membangun pemahaman konsep angka secara interaktif."
    ],
    "mechanics": "Siswa memilih tingkat kesulitan (Mudah PAUD/SD 1–2, Sedang SD 3–4, Sulit SD 5–6/SMP, atau Kustom) dan mode SOLO, DUEL, TRIO, atau SQUAD, lalu membidik jawaban matematika yang tepat pada target panahan.",
    "howToPlay": [
      "Lihat target angka atau soal matematika yang diberikan.",
      "Arahkan busur panah ke jawaban yang paling tepat.",
      "Tarik dan lepaskan anak panah untuk menembak target.",
      "Lanjutkan ke level berikutnya dengan tingkat kesulitan yang meningkat."
    ],
    "learningBenefits": [
      "Meningkatkan kecepatan dan ketepatan menghitung.",
      "Melatih fokus visual dan akurasi.",
      "Membangun pemahaman konsep angka secara interaktif."
    ],
    "gameModes": [
      "SOLO",
      "DUEL",
      "TRIO",
      "SQUAD"
    ],
    "languageAvailability": {
      "portalLanguages": [
        "id",
        "en"
      ],
      "appInterfaceLanguages": [
        "Bahasa Indonesia",
        "English"
      ],
      "schemaInLanguage": [
        "id",
        "en"
      ],
      "verifiedInterfaceNoteId": "Aplikasi live mendukung tombol alih bahasa Indonesia (ID) dan English (EN) langsung di layar utama.",
      "verifiedInterfaceNoteEn": "The live web app includes a direct Indonesian (ID) and English (EN) language toggle on the main screen."
    },
    "deviceCompatibility": {
      "verifiedDevices": [
        "Interactive Flat Panel (IFP) / Smartboard",
        "Laptop & Desktop",
        "Tablet",
        "HP (Browser Web Modern)"
      ],
      "inputMethods": [
        "Layar sentuh (Touch)",
        "Mouse / Pointer",
        "Keyboard"
      ],
      "ifpNoteId": "Dapat dijalankan melalui browser web modern di Interactive Flat Panel (IFP) dan smartboard untuk aktivitas kelas bergiliran maupun mode lokal (SOLO, DUEL, TRIO, SQUAD).",
      "ifpNoteEn": "Runs in modern web browsers on Interactive Flat Panels (IFP), interactive whiteboards, and smartboards for turn-based classroom play and local modes (SOLO, DUEL, TRIO, SQUAD)."
    },
    "accessibility": {
      "isFree": true,
      "requiresLogin": false,
      "accessNoteId": "Gratis diakses langsung melalui browser web tanpa instalasi aplikasi.",
      "limitationsId": [
        "Memerlukan koneksi internet dan browser web modern untuk memuat aplikasi permainan.",
        "Tidak menyediakan sistem rapor otomatis atau ekspor nilai langsung ke LMS."
      ],
      "accessNoteEn": "Free to access directly in a modern web browser with no app installation required.",
      "limitationsEn": [
        "Requires an internet connection and a modern web browser to load the web app.",
        "Does not include automated report cards or direct score export to an LMS."
      ]
    },
    "seoTitle": "Si Pemanah | Game Edukasi Interaktif | Papan Interaktif",
    "metaDescription": "Latih ketepatan dan kecepatan berhitungmu bersama Si Pemanah. Jawab soal matematika dengan benar untuk mengumpulkan skor tertinggi!",
    "keywords": [
      "game hitung cepat matematika",
      "si pemanah angka",
      "math archer edukasi",
      "game matematika smartboard"
    ],
    "relatedProducts": [
      {
        "id": "banua-fruit-blast",
        "href": "/game/banua-fruit-blast",
        "label": "Banua Fruit Blast — Tangkas Berhitung"
      },
      {
        "id": "space-war",
        "href": "/game/space-war",
        "label": "Perang Antariksa — Duel Matematika Cepat"
      },
      {
        "id": "wonder-math-arena",
        "href": "/game/wonder-math-arena",
        "label": "Wonder Math Arena — Numerasi SD"
      }
    ],
    "relatedArticles": [
      {
        "href": "/jurnal-guru/aktivitas-matematika-interaktif-menggunakan-ifp-di-kelas",
        "label": "Aktivitas Matematika Interaktif Menggunakan IFP di Kelas"
      }
    ],
    "en": {
      "officialName": "Si Pemanah",
      "shortDescription": "Sharpen your calculation accuracy and speed with Si Pemanah! Solve arithmetic prompts accurately to hit targets and collect the highest score.",
      "fullDescription": "Si Pemanah (also known as Si Pemanah Angka or Math Archer) is an interactive archery math game spanning Easy (Pre-K/Elementary Grades 1–2), Medium (Grades 3–4), Hard (Grades 5–6/Middle School), and Custom question modes across SOLO, DUEL, TRIO, and SQUAD, featuring an in-app Indonesian/English language toggle.",
      "subject": "Mathematics",
      "gradeRange": "Pre-K (PAUD), Elementary Grades 1–6, Middle School (SMP), plus Custom Mode",
      "mechanics": "Students select a difficulty tier (Easy Pre-K/Grades 1–2, Medium Grades 3–4, Hard Grades 5–6/SMP, or Custom) and mode (SOLO, DUEL, TRIO, or SQUAD), then aim and shoot arrows at the matching math answer target.",
      "howToPlay": [
        "Read the target number or math question displayed on screen.",
        "Aim the bow toward the target carrying the correct answer.",
        "Pull back and release the arrow to hit your chosen target.",
        "Advance through progressive rounds with increasing calculation challenge."
      ],
      "learningBenefits": [
        "Improves arithmetic calculation speed and accuracy.",
        "Builds visual focus, aim precision, and quick numerical judgment.",
        "Encourages active, engaging number-concept practice across solo and group modes."
      ],
      "learningObjectives": [
        "Increase mental math speed and calculation accuracy from early numeracy to middle school levels.",
        "Strengthen visual concentration and response precision.",
        "Develop confident number sense through interactive target-archery gameplay."
      ],
      "seoTitle": "Si Pemanah (Math Archer) – Interactive Archery Math Game | Papan Interaktif",
      "metaDescription": "Play Si Pemanah (Math Archer), an interactive archery arithmetic game with Easy, Medium, Hard, and Custom tiers in SOLO, DUEL, TRIO, and SQUAD modes."
    },
    "verificationStatus": "VERIFIED",
    "evidenceReferences": [
      "App.tsx & all_games.json (catalog metadata, howToPlay, educationalBenefits)",
      "Live HTTP 200 probe (https://matharcher.papaninteraktif.com/; html lang=\"id\")",
      "PR03E Phase 1B live JS bundle audit (matharcher.papaninteraktif.com: SOLO/DUEL/TRIO/SQUAD, Mudah PAUD/SD 1-2 / Sedang SD 3-4 / Sulit SD 5-6 & SMP / Kustom, ID/EN Toggle Language, keydown listener)"
    ],
    "unresolvedQuestions": [],
    "enCanonicalUrl": "https://papaninteraktif.com/en/game/si-pemanah"
  },
  {
    "id": "rimba-pedia",
    "slug": "/game/rimba-pedia",
    "canonicalUrl": "https://papaninteraktif.com/game/rimba-pedia",
    "officialName": "Rimba Pedia",
    "alternateNames": [
      "Rimba Pedia Zoologi Interaktif"
    ],
    "productKind": "LearningResource",
    "learningResourceType": {
      "id": "Ensiklopedia satwa dan eksplorasi literasi interaktif",
      "en": "Interactive wildlife encyclopedia and exploration resource"
    },
    "shortDescription": "Jelajahi dunia satwa melalui permainan logika dan literasi. Temukan fakta menarik tentang hewan di setiap tantangannya.",
    "fullDescription": "Rimba Pedia adalah sumber belajar digital (Learning Resource) bertema zoologi interaktif yang membantu siswa mengenal penggolongan hewan, habitat, serta keanekaragaman satwa melalui eksplorasi fakta dan literasi IPA.",
    "subject": "Ilmu Pengetahuan Alam (IPA)",
    "educationalLevel": "sd",
    "gradeRange": "SD, SMP, SMA",
    "learningObjectives": [
      "Meningkatkan literasi membaca melalui informasi ensiklopedia.",
      "Menambah wawasan tentang keanekaragaman hayati Indonesia.",
      "Melatih ketelitian visual dalam mencari objek."
    ],
    "mechanics": "Siswa menjelajahi ensiklopedia satwa interaktif (habitat dan makanan hewan) serta menjawab kuis pengenalan satwa dalam mode SOLO, DUEL, dan SQUAD.",
    "howToPlay": [
      "Jelajahi peta virtual hutan Nusantara.",
      "Cari dan temukan berbagai hewan langka yang bersembunyi.",
      "Pilih hewan yang ditemukan untuk membaca ensiklopedia informasinya.",
      "Jawab pertanyaan singkat terkait hewan tersebut untuk mendapatkan poin."
    ],
    "learningBenefits": [
      "Meningkatkan literasi membaca melalui informasi ensiklopedia.",
      "Menambah wawasan tentang keanekaragaman hayati Indonesia.",
      "Melatih ketelitian visual dalam mencari objek."
    ],
    "gameModes": [
      "SOLO",
      "DUEL",
      "SQUAD"
    ],
    "languageAvailability": {
      "portalLanguages": [
        "id",
        "en"
      ],
      "appInterfaceLanguages": [
        "Bahasa Indonesia"
      ],
      "schemaInLanguage": "id",
      "verifiedInterfaceNoteId": "Halaman portal dan antarmuka aplikasi live tersedia dalam Bahasa Indonesia.",
      "verifiedInterfaceNoteEn": "This portal product overview is available in English and Indonesian; the live in-game interface currently runs in Indonesian."
    },
    "deviceCompatibility": {
      "verifiedDevices": [
        "Interactive Flat Panel (IFP) / Smartboard",
        "Laptop & Desktop",
        "Tablet",
        "HP (Browser Web Modern)"
      ],
      "inputMethods": [
        "Layar sentuh (Touch)",
        "Mouse / Pointer",
        "Keyboard"
      ],
      "ifpNoteId": "Dapat dijalankan melalui browser web modern di Interactive Flat Panel (IFP) dan smartboard untuk aktivitas kelas bergiliran maupun mode lokal (SOLO, DUEL, SQUAD).",
      "ifpNoteEn": "Runs in modern web browsers on Interactive Flat Panels (IFP), interactive whiteboards, and smartboards for turn-based classroom play and local modes (SOLO, DUEL, SQUAD)."
    },
    "accessibility": {
      "isFree": true,
      "requiresLogin": false,
      "accessNoteId": "Gratis diakses langsung melalui browser web tanpa instalasi aplikasi.",
      "limitationsId": [
        "Memerlukan koneksi internet dan browser web modern untuk memuat aplikasi permainan.",
        "Tidak menyediakan sistem rapor otomatis atau ekspor nilai langsung ke LMS."
      ],
      "accessNoteEn": "Free to access directly in a modern web browser with no app installation required.",
      "limitationsEn": [
        "Requires an internet connection and a modern web browser to load the web app.",
        "Does not include automated report cards or direct score export to an LMS."
      ]
    },
    "seoTitle": "Rimba Pedia | Game Edukasi Interaktif | Papan Interaktif",
    "metaDescription": "Jelajahi dunia satwa melalui permainan logika dan literasi. Temukan fakta menarik tentang hewan di setiap tantangannya.",
    "keywords": [
      "ensiklopedia satwa interaktif",
      "game edukasi zoologi IPA",
      "rimba pedia",
      "media belajar hewan sekolah"
    ],
    "relatedProducts": [
      {
        "id": "dunia-hewan",
        "href": "/game/dunia-hewan",
        "label": "Dunia Hewan — Mengenal Makanan Satwa (PAUD/SD)"
      },
      {
        "id": "sciencelink",
        "href": "/game/sciencelink",
        "label": "SCIENCELINK — Puzzle Penalaran IPA"
      },
      {
        "id": "helirescue",
        "href": "/game/helirescue",
        "label": "HELI RESCUE — Kuis IPA & Biologi"
      }
    ],
    "relatedArticles": [
      {
        "href": "/jurnal-guru/aktivitas-ipa-interaktif-menggunakan-ifp-di-kelas",
        "label": "Aktivitas IPA Interaktif Menggunakan IFP di Kelas"
      }
    ],
    "en": {
      "officialName": "Rimba Pedia",
      "shortDescription": "Explore the animal kingdom through interactive encyclopedia discovery and logic quizzes. Learn fascinating animal habitat and diet facts in every challenge.",
      "fullDescription": "Rimba Pedia is an interactive digital zoology learning resource (LearningResource) helping students explore animal classifications, habitats, diets, and biodiversity facts alongside quizzes in SOLO, DUEL, and SQUAD modes.",
      "subject": "Natural Science (IPA)",
      "gradeRange": "Elementary (SD), Middle School (SMP), High School (SMA)",
      "mechanics": "Students explore an interactive wildlife encyclopedia covering animal habitats and diets and answer animal-recognition quizzes in SOLO, DUEL, and SQUAD modes.",
      "howToPlay": [
        "Explore the virtual Indonesian forest habitat map.",
        "Spot and select various wildlife species across the scene.",
        "Open each animal’s encyclopedia profile to read verified habitat and diet facts.",
        "Answer short comprehension questions about each animal to earn points."
      ],
      "learningBenefits": [
        "Strengthens reading comprehension through encyclopedia exploration.",
        "Expands knowledge of wildlife biodiversity, habitats, and animal diets.",
        "Develops visual observation and attentive reading skills."
      ],
      "learningObjectives": [
        "Build informational reading literacy using structured wildlife encyclopedia profiles.",
        "Deepen awareness of biodiversity, habitats, and animal characteristics.",
        "Improve visual scanning and science concept recall through interactive quizzes."
      ],
      "seoTitle": "Rimba Pedia – Interactive Wildlife Encyclopedia & Science Resource | Papan Interaktif",
      "metaDescription": "Explore animal habitats, diets, and biodiversity with Rimba Pedia, an interactive wildlife encyclopedia and quiz resource in SOLO, DUEL, and SQUAD modes."
    },
    "verificationStatus": "VERIFIED",
    "evidenceReferences": [
      "App.tsx & all_games.json (catalog metadata, howToPlay, educationalBenefits)",
      "Live HTTP 200 probe (https://zoology-game.papaninteraktif.com/; html lang=\"id\")",
      "PR03E Phase 1C live JS bundle audit (zoology-game.papaninteraktif.com: SOLO/DUEL/SQUAD modes, interactive habitat/food wildlife entries & quiz, keyboard/touch/mouse)"
    ],
    "unresolvedQuestions": [],
    "enCanonicalUrl": "https://papaninteraktif.com/en/game/rimba-pedia"
  },
  {
    "id": "celestial-weaver",
    "slug": "/game/celestial-weaver",
    "canonicalUrl": "https://papaninteraktif.com/game/celestial-weaver",
    "officialName": "Celestial Weaver",
    "alternateNames": [
      "Celestial Weaver Juz 30"
    ],
    "productKind": "VideoGame",
    "shortDescription": "Bermain sambil mengingat ayat suci Al-Qur'an. Game edukasi Islami ini mengajak pemain menyusun dan merangkai ayat dengan interaktif.",
    "fullDescription": "Celestial Weaver adalah permainan edukasi Pendidikan Agama Islam interaktif yang mengajak siswa menyusun dan merangkai potongan ayat dari 11 surah pendek Juz 30 (seperti An-Nas, Al-Falaq, Al-Ikhlas, Al-Lahab, An-Nasr, dan lainnya) dalam mode SOLO, DUEL, dan SQUAD, lengkap dengan terjemahan Bahasa Indonesia/Inggris serta pemutar audio.",
    "subject": "Pendidikan Agama Islam",
    "educationalLevel": "sd",
    "gradeRange": "SD, SMP, SMA",
    "learningObjectives": [
      "Memperkuat hafalan dan urutan ayat dari 11 surah pendek Juz 30 secara interaktif.",
      "Membantu siswa memahami makna ayat melalui dukungan terjemahan Bahasa Indonesia dan Bahasa Inggris.",
      "Melatih ketelitian membaca huruf Arab serta kerja sama atau kompetisi sehat dalam mode SOLO, DUEL, dan SQUAD."
    ],
    "mechanics": "Siswa menyusun potongan ayat dari 11 surah pendek Juz 30 ke urutan yang tepat pada mode SOLO, DUEL, atau SQUAD dengan dukungan terjemahan ID/EN dan pemutar audio.",
    "howToPlay": [
      "Pilih surah pendek Juz 30 dari 11 surah yang tersedia serta mode bermain (SOLO, DUEL, atau SQUAD).",
      "Amati potongan ayat Al-Qur'an beserta dukungan terjemahan Bahasa Indonesia/Inggris dan audio.",
      "Susun potongan ayat ke dalam urutan yang benar pada area permainan interaktif.",
      "Periksa ketepatan susunan ayat dan ulangi latihan untuk memperkuat hafalan surah pendek."
    ],
    "learningBenefits": [
      "Memperkuat hafalan dan urutan ayat dari 11 surah pendek Juz 30 secara interaktif.",
      "Membantu siswa memahami makna ayat melalui dukungan terjemahan Bahasa Indonesia dan Bahasa Inggris.",
      "Melatih ketelitian membaca huruf Arab serta kerja sama atau kompetisi sehat dalam mode SOLO, DUEL, dan SQUAD."
    ],
    "gameModes": [
      "SOLO",
      "DUEL",
      "SQUAD"
    ],
    "languageAvailability": {
      "portalLanguages": [
        "id",
        "en"
      ],
      "appInterfaceLanguages": [
        "Bahasa Indonesia",
        "English (terjemahan)",
        "Bahasa Arab (teks ayat)"
      ],
      "schemaInLanguage": [
        "id",
        "en",
        "ar"
      ],
      "verifiedInterfaceNoteId": "Aplikasi live menampilkan teks ayat Bahasa Arab dengan dukungan terjemahan Bahasa Indonesia (ID) dan English (EN) serta audio pemutar ayat.",
      "verifiedInterfaceNoteEn": "The live web app displays Arabic Qur’anic verse text with Indonesian (ID) and English (EN) translation support and verse audio playback."
    },
    "deviceCompatibility": {
      "verifiedDevices": [
        "Interactive Flat Panel (IFP) / Smartboard",
        "Laptop & Desktop",
        "Tablet",
        "HP (Browser Web Modern)"
      ],
      "inputMethods": [
        "Layar sentuh (Touch)",
        "Mouse / Pointer",
        "Keyboard"
      ],
      "ifpNoteId": "Dapat dijalankan melalui browser web modern di Interactive Flat Panel (IFP) dan smartboard untuk aktivitas kelas bergiliran maupun mode lokal (SOLO, DUEL, SQUAD).",
      "ifpNoteEn": "Runs in modern web browsers on Interactive Flat Panels (IFP), interactive whiteboards, and smartboards for turn-based classroom play and local modes (SOLO, DUEL, SQUAD)."
    },
    "accessibility": {
      "isFree": true,
      "requiresLogin": false,
      "accessNoteId": "Gratis diakses langsung melalui browser web tanpa instalasi aplikasi.",
      "limitationsId": [
        "Memerlukan koneksi internet dan browser web modern untuk memuat aplikasi permainan.",
        "Tidak menyediakan sistem rapor otomatis atau ekspor nilai langsung ke LMS.",
        "Berfungsi sebagai media pendamping latihan urutan ayat—bukan pengganti bimbingan talaqqi, tajwid, atau evaluasi hafalan langsung oleh guru PAI."
      ],
      "accessNoteEn": "Free to access directly in a modern web browser with no app installation required.",
      "limitationsEn": [
        "Requires an internet connection and a modern web browser to load the web app.",
        "Does not include automated report cards or direct score export to an LMS.",
        "Serves as a supplementary verse-ordering practice tool—not a replacement for direct talaqqi, tajwid guidance, or memorization assessment by an Islamic Studies teacher."
      ]
    },
    "seoTitle": "Celestial Weaver | Game Edukasi Interaktif | Papan Interaktif",
    "metaDescription": "Bermain sambil mengingat ayat suci Al-Qur'an. Game edukasi Islami ini mengajak pemain menyusun dan merangkai ayat dengan interaktif.",
    "keywords": [
      "game susun ayat al-quran",
      "game edukasi PAI",
      "murojaah juz 30 interaktif",
      "celestial weaver"
    ],
    "relatedProducts": [
      {
        "id": "tanzib",
        "href": "/game/tanzib",
        "label": "Tanzib — Timbangan Ajaib PAI"
      },
      {
        "id": "mancing-kata",
        "href": "/game/mancing-kata",
        "label": "Mancing Kata — Lintas Mapel termasuk PAI"
      },
      {
        "id": "tarik-tambang",
        "href": "/game/tarik-tambang",
        "label": "TARIK TAMBANG — Kuis Multimapel termasuk PAI"
      }
    ],
    "relatedArticles": [
      {
        "href": "/jurnal-guru/game-pendidikan-agama-islam-interaktif-ifp",
        "label": "Game Pendidikan Agama Islam Interaktif di IFP"
      }
    ],
    "classroomApplication": {
      "id": "Cocok dipakai pada sesi murojaah bersama di papan interaktif (IFP): perwakilan siswa maju merangkai potongan ayat, sementara kelas membacakan bersama dan guru membimbing pelafalan serta makhraj secara langsung.",
      "en": "Well suited for collaborative review sessions on an interactive whiteboard or IFP: student representatives step up to arrange verse segments while the class reads together under direct teacher pronunciation guidance."
    },
    "en": {
      "officialName": "Celestial Weaver",
      "shortDescription": "Practice Quranic verse memorization interactively! Arrange verses from short Juz 30 surahs in SOLO, DUEL, and SQUAD modes with audio and translations.",
      "fullDescription": "Celestial Weaver is an Islamic Education (PAI) interactive learning game inviting students to arrange verses from 11 short Juz 30 surahs (including An-Nas, Al-Falaq, Al-Ikhlas, Al-Lahab, An-Nasr, and more) in SOLO, DUEL, and SQUAD modes with Indonesian/English translations and audio playback.",
      "subject": "Islamic Religious Education",
      "gradeRange": "Elementary (SD), Middle School (SMP), High School (SMA)",
      "mechanics": "Students arrange verse segments from 11 short Juz 30 surahs into the correct order across SOLO, DUEL, and SQUAD modes with Indonesian/English translations and audio support.",
      "howToPlay": [
        "Select one of the 11 available short Juz 30 surahs and choose SOLO, DUEL, or SQUAD mode.",
        "Inspect the Arabic verse tiles along with Indonesian/English translations and audio playback.",
        "Arrange the verse segments in the correct sequential order on the board.",
        "Check your sequence accuracy and replay rounds to reinforce surah memorization."
      ],
      "learningBenefits": [
        "Reinforces memorization and verse ordering for 11 short Juz 30 surahs.",
        "Helps students understand verse meanings with Indonesian and English translations.",
        "Builds attention to Arabic script and cooperative or friendly competition in SOLO, DUEL, and SQUAD modes."
      ],
      "learningObjectives": [
        "Strengthen memorization and sequential recall across 11 short Juz 30 surahs.",
        "Support comprehension of verse meanings through Indonesian and English translations and audio.",
        "Develop precision in reading Arabic text and active classroom participation."
      ],
      "seoTitle": "Celestial Weaver – Interactive Juz 30 Quran Verse Game | Papan Interaktif",
      "metaDescription": "Practice ordering verses from 11 short Juz 30 surahs in Celestial Weaver with audio playback, ID/EN translations, and SOLO, DUEL, and SQUAD modes."
    },
    "verificationStatus": "VERIFIED",
    "evidenceReferences": [
      "App.tsx & all_games.json (catalog metadata, howToPlay, educationalBenefits)",
      "Live HTTP 200 probe (https://susunayat.papaninteraktif.com/; html lang=\"id\")",
      "components/GameDetail.tsx (BATCH1_EDUCATIONAL_PROFILES verified notes)",
      "PR03E Phase 1C live JS bundle audit (susunayat.papaninteraktif.com: SOLO/PRO_DUEL/PRO_SQUAD modes, 11 short Juz 30 surahs, ID/EN translations, Howler audio playback, keyboard/touch/mouse)"
    ],
    "unresolvedQuestions": [],
    "enCanonicalUrl": "https://papaninteraktif.com/en/game/celestial-weaver"
  },
  {
    "id": "tanzib",
    "slug": "/game/tanzib",
    "canonicalUrl": "https://papaninteraktif.com/game/tanzib",
    "officialName": "Tanzib",
    "alternateNames": [
      "Timbangan Ajaib Tanzib",
      "Magic Arabic Scale"
    ],
    "productKind": "VideoGame",
    "shortDescription": "Gunakan logika dan pengetahuan agamamu pada Timbangan Ajaib Tanzib. Media pembelajaran Islami yang menyenangkan untuk anak.",
    "fullDescription": "Tanzib (Timbangan Arab Ajaib / Magic Arabic Scale) adalah media pembelajaran interaktif untuk anak PAUD dan SD yang melatih pengenalan bahasa Arab, angka, dan kosakata melalui mekanik timbangan digital dalam mode SOLO, DUEL 1v1, dan SQUAD 4 pemain dengan pilihan antarmuka Bahasa Indonesia dan Inggris.",
    "subject": "Pendidikan Agama Islam",
    "educationalLevel": "paud",
    "gradeRange": "PAUD, SD",
    "learningObjectives": [
      "Mengenalkan angka dan kosakata dasar bahasa Arab secara visual melalui mekanik timbangan interaktif.",
      "Melatih ketelitian mencocokkan makna kata dan gambar dengan umpan balik audio langsung.",
      "Mendorong partisipasi aktif siswa pada pembelajaran Pendidikan Agama Islam & Bahasa Arab dalam mode SOLO, DUEL, dan SQUAD."
    ],
    "mechanics": "Siswa mencocokkan soal bahasa Arab (angka atau kosakata gambar) menggunakan mekanik timbangan digital pada mode SOLO, DUEL 1v1, atau SQUAD 4 pemain dengan dukungan audio umpan balik.",
    "howToPlay": [
      "Pilih topik latihan bahasa Arab (angka atau kosakata gambar) dan mode permainan (SOLO, DUEL 1v1, atau SQUAD 4 Pemain).",
      "Perhatikan soal atau gambar yang ditampilkan pada mekanik timbangan digital Tanzib.",
      "Pilih jawaban bahasa Arab yang tepat agar timbangan seimbang dan perhatikan umpan balik audio.",
      "Selesaikan rangkaian tantangan untuk memperkuat pemahaman angka dan kosakata dasar bahasa Arab."
    ],
    "learningBenefits": [
      "Mengenalkan angka dan kosakata dasar bahasa Arab secara visual melalui mekanik timbangan interaktif.",
      "Melatih ketelitian mencocokkan makna kata dan gambar dengan umpan balik audio langsung.",
      "Mendorong partisipasi aktif siswa pada pembelajaran Pendidikan Agama Islam & Bahasa Arab dalam mode SOLO, DUEL, dan SQUAD."
    ],
    "gameModes": [
      "SOLO",
      "DUEL (1v1)",
      "SQUAD (4 Pemain)"
    ],
    "languageAvailability": {
      "portalLanguages": [
        "id",
        "en"
      ],
      "appInterfaceLanguages": [
        "Bahasa Indonesia",
        "English",
        "Bahasa Arab (materi belajar)"
      ],
      "schemaInLanguage": [
        "id",
        "en",
        "ar"
      ],
      "verifiedInterfaceNoteId": "Antarmuka aplikasi live mendukung tombol Bahasa Indonesia (ID) dan English (EN) dengan materi pembelajaran Bahasa Arab (angka dan kosakata).",
      "verifiedInterfaceNoteEn": "The live web app interface supports Indonesian (ID) and English (EN) toggles alongside Arabic vocabulary and number learning content."
    },
    "deviceCompatibility": {
      "verifiedDevices": [
        "Interactive Flat Panel (IFP) / Smartboard",
        "Laptop & Desktop",
        "Tablet",
        "HP (Browser Web Modern)"
      ],
      "inputMethods": [
        "Layar sentuh (Touch)",
        "Mouse / Pointer"
      ],
      "ifpNoteId": "Dapat dijalankan melalui browser web modern di Interactive Flat Panel (IFP) dan smartboard untuk aktivitas kelas bergiliran maupun mode lokal (SOLO, DUEL 1v1, SQUAD 4 Pemain).",
      "ifpNoteEn": "Runs in modern web browsers on Interactive Flat Panels (IFP), interactive whiteboards, and smartboards for turn-based classroom play and local modes (SOLO, DUEL 1v1, SQUAD 4 Players)."
    },
    "accessibility": {
      "isFree": true,
      "requiresLogin": false,
      "accessNoteId": "Gratis diakses langsung melalui browser web tanpa instalasi aplikasi.",
      "limitationsId": [
        "Memerlukan koneksi internet dan browser web modern untuk memuat aplikasi permainan.",
        "Tidak menyediakan sistem rapor otomatis atau ekspor nilai langsung ke LMS.",
        "Guru perlu meninjau kecocokan daftar soal/topik di dalam aplikasi dengan capaian pembelajaran pertemuan sebelum digunakan di kelas."
      ],
      "accessNoteEn": "Free to access directly in a modern web browser with no app installation required.",
      "limitationsEn": [
        "Requires an internet connection and a modern web browser to load the web app.",
        "Does not include automated report cards or direct score export to an LMS.",
        "Teachers should review the in-app question set and topics against lesson objectives before classroom use."
      ]
    },
    "seoTitle": "Tanzib | Game Edukasi Interaktif | Papan Interaktif",
    "metaDescription": "Gunakan logika dan pengetahuan agamamu pada Timbangan Ajaib Tanzib. Media pembelajaran Islami yang menyenangkan untuk anak.",
    "keywords": [
      "game edukasi PAI",
      "timbangan arab ajaib",
      "tanzib papan interaktif",
      "media belajar bahasa arab anak"
    ],
    "relatedProducts": [
      {
        "id": "celestial-weaver",
        "href": "/game/celestial-weaver",
        "label": "Celestial Weaver — Susun Ayat Al-Qur’an Juz 30"
      },
      {
        "id": "mancing-kata",
        "href": "/game/mancing-kata",
        "label": "Mancing Kata — Lintas Mapel termasuk PAI"
      }
    ],
    "relatedArticles": [
      {
        "href": "/jurnal-guru/game-pendidikan-agama-islam-interaktif-ifp",
        "label": "Game Pendidikan Agama Islam Interaktif di IFP"
      }
    ],
    "classroomApplication": {
      "id": "Dapat digunakan guru PAI sebagai aktivitas pemanasan 5–10 menit, review materi secara bergiliran di papan interaktif, atau pemantik diskusi kelompok di mana siswa menjelaskan alasan pilihan jawabannya.",
      "en": "Useful for Islamic Studies teachers as a 5–10 minute warm-up, turn-based concept review on an interactive display, or small-group discussion starter where students explain their answers."
    },
    "en": {
      "officialName": "Tanzib",
      "shortDescription": "Apply logic and Arabic language knowledge on the Tanzib Magic Arabic Scale—an interactive Islamic education and beginner Arabic learning game.",
      "fullDescription": "Tanzib (Magic Arabic Scale / Timbangan Arab Ajaib) is an interactive early-childhood and elementary learning game helping students recognize Arabic numbers and picture vocabulary using a digital balance scale in SOLO, DUEL (1v1), and SQUAD (4 Players) modes with Indonesian and English UI options.",
      "subject": "Islamic Religious Education",
      "gradeRange": "Early Childhood (PAUD), Elementary (SD)",
      "mechanics": "Students match Arabic prompts (numbers or picture vocabulary) on a digital balance scale across SOLO, DUEL (1v1), and SQUAD (4 Players) modes with audio feedback.",
      "howToPlay": [
        "Choose an Arabic practice topic (numbers or picture vocabulary) and play mode (SOLO, DUEL 1v1, or SQUAD 4 Players).",
        "Observe the Arabic prompt or illustration shown on the Tanzib balance scale.",
        "Select the matching Arabic answer to balance the scale and listen to the audio feedback.",
        "Complete consecutive rounds to reinforce Arabic number and vocabulary recognition."
      ],
      "learningBenefits": [
        "Introduces foundational Arabic numbers and everyday vocabulary visually via balance-scale play.",
        "Strengthens word-to-image matching accuracy with immediate audio feedback.",
        "Encourages active classroom engagement across SOLO, DUEL, and SQUAD modes."
      ],
      "learningObjectives": [
        "Introduce foundational Arabic numerals and picture vocabulary interactively.",
        "Improve precision in matching Arabic terms and visual cues with audio reinforcement.",
        "Foster active student participation in Islamic Education and beginner Arabic lessons."
      ],
      "seoTitle": "Tanzib – Magic Arabic Scale Interactive Learning Game | Papan Interaktif",
      "metaDescription": "Learn Arabic numbers and picture vocabulary with Tanzib’s digital balance scale in SOLO, DUEL (1v1), and SQUAD (4 Players) modes on Papan Interaktif."
    },
    "verificationStatus": "VERIFIED",
    "evidenceReferences": [
      "App.tsx & all_games.json (catalog metadata, howToPlay, educationalBenefits)",
      "Live HTTP 200 probe (https://tanzib.papaninteraktif.com/; html lang=\"id\")",
      "components/GameDetail.tsx (BATCH1_EDUCATIONAL_PROFILES verified notes)",
      "PR03E Phase 1B live JS bundle audit (tanzib.papaninteraktif.com: PAUD & SD target, MAIN SOLO / DUEL 1v1 / SQUAD 4P, ID/EN UI toggle, Arabic numbers & vocabulary + audio feedback)"
    ],
    "unresolvedQuestions": [],
    "enCanonicalUrl": "https://papaninteraktif.com/en/game/tanzib"
  },
  {
    "id": "puzzle",
    "slug": "/game/puzzle",
    "canonicalUrl": "https://papaninteraktif.com/game/puzzle",
    "enCanonicalUrl": "https://papaninteraktif.com/en/game/puzzle",
    "officialName": "Puzzle Gambar",
    "alternateNames": [
      "Baurak Gambar",
      "Smart Puzzle"
    ],
    "productKind": "VideoGame",
    "shortDescription": "Susun kepingan puzzle menjadi gambar yang utuh. Kamu juga bisa mengunggah foto sendiri atau materi pelajaran untuk dijadikan puzzle interaktif!",
    "fullDescription": "Puzzle Gambar (berjudul Baurak Gambar / Smart Puzzle pada aplikasi live) adalah game jigsaw puzzle edukasi interaktif yang melatih pengenalan pola, ketelitian, dan pemecahan masalah—dilengkapi kemampuan mengunggah gambar atau materi pelajaran sendiri oleh guru.",
    "subject": "Umum",
    "educationalLevel": "general",
    "gradeRange": "SD, SMP, SMA",
    "learningObjectives": [
      "Melatih kemampuan logika spasial dan visual.",
      "Meningkatkan memori jangka pendek anak.",
      "Mengenalkan keragaman budaya Nusantara secara visual."
    ],
    "mechanics": "Siswa menyeret dan menyusun potongan-potongan gambar acak hingga membentuk gambar utuh, baik dari gambar bawaan maupun foto/materi ajar yang diunggah sendiri.",
    "howToPlay": [
      "Perhatikan gambar utuh sebelum diacak.",
      "Pilih kepingan puzzle yang berserakan.",
      "Tarik dan letakkan kepingan ke tempat yang tepat di kanvas.",
      "Susun hingga gambar Nusantara kembali utuh."
    ],
    "learningBenefits": [
      "Melatih kemampuan logika spasial dan visual.",
      "Meningkatkan memori jangka pendek anak.",
      "Mengenalkan keragaman budaya Nusantara secara visual."
    ],
    "gameModes": [
      "SOLO",
      "DUEL (1v1)",
      "SQUAD (4 Pemain)"
    ],
    "languageAvailability": {
      "portalLanguages": [
        "id",
        "en"
      ],
      "appInterfaceLanguages": [
        "Bahasa Indonesia",
        "English"
      ],
      "schemaInLanguage": [
        "id",
        "en"
      ],
      "verifiedInterfaceNoteId": "Aplikasi live mendukung antarmuka Bahasa Indonesia dan English, serta pemrosesan foto unggahan secara 100% lokal di browser (FileReader tanpa unggah ke server).",
      "verifiedInterfaceNoteEn": "The live Image Jigsaw Puzzle app supports Indonesian and English UI copy, multi-touch gameplay, and 100% browser-local photo uploads via FileReader (no server upload)."
    },
    "deviceCompatibility": {
      "verifiedDevices": [
        "Interactive Flat Panel (IFP) / Smartboard",
        "Laptop & Desktop",
        "Tablet",
        "HP (Browser Web Modern)"
      ],
      "inputMethods": [
        "Layar sentuh (Touch)",
        "Mouse / Pointer",
        "Keyboard"
      ],
      "ifpNoteId": "Mendukung interaksi sentuh dan multi-touch pada Interactive Flat Panel (IFP) dan smartboard untuk mode lokal SOLO, DUEL (1v1), dan SQUAD (4 pemain).",
      "ifpNoteEn": "Supports direct touch and multi-touch interactions on Interactive Flat Panels (IFP) and smartboards for SOLO, DUEL (1v1), and SQUAD (4-player) modes."
    },
    "accessibility": {
      "isFree": true,
      "requiresLogin": false,
      "accessNoteId": "Gratis diakses langsung melalui browser web tanpa instalasi aplikasi.",
      "accessNoteEn": "Free to access directly in a modern web browser with no installation required.",
      "limitationsId": [
        "Memerlukan koneksi internet dan browser web modern untuk memuat aplikasi permainan.",
        "Tidak menyediakan sistem rapor otomatis atau ekspor nilai langsung ke LMS."
      ],
      "limitationsEn": [
        "Requires an active internet connection and a modern web browser.",
        "Does not include automated gradebook exports or LMS score syncing.",
        "The live game interface is primarily in Indonesian; brief teacher facilitation is recommended for non-Indonesian classrooms."
      ]
    },
    "seoTitle": "Puzzle Gambar | Game Edukasi Interaktif | Papan Interaktif",
    "metaDescription": "Susun kepingan puzzle menjadi gambar yang utuh. Kamu juga bisa mengunggah foto sendiri atau materi pelajaran untuk dijadikan puzzle interaktif!",
    "keywords": [
      "game jigsaw puzzle edukasi",
      "baurak gambar",
      "puzzle upload foto sendiri",
      "game logika visual IFP"
    ],
    "relatedProducts": [
      {
        "id": "cocok-logi",
        "href": "/game/cocok-logi",
        "label": "Cocok Logi — Puzzle Bentuk & Pola Anak"
      },
      {
        "id": "color-link-junior",
        "href": "/game/color-link-junior",
        "label": "Color Link Junior — Puzzle Jalur Warna"
      },
      {
        "id": "nusaboard",
        "href": "/game/nusaboard",
        "label": "NusaBoard — Papan Tulis & Peta Konsep"
      }
    ],
    "relatedArticles": [
      {
        "href": "/jurnal-guru/pembelajaran-berbasis-visual-menggunakan-ifp",
        "label": "Pembelajaran Berbasis Visual Menggunakan IFP"
      }
    ],
    "en": {
      "officialName": "Photo Puzzle",
      "shortDescription": "Interactive educational jigsaw puzzle (Baurak Gambar / Smart Puzzle) where teachers can also upload custom classroom images.",
      "fullDescription": "Photo Puzzle (titled Baurak Gambar: Smart Puzzle in the live web app) is an interactive jigsaw puzzle designed to train pattern recognition, visual attention, and collaborative problem-solving. Teachers can upload custom lesson diagrams or photos directly for classroom activities.",
      "subject": "General / Visual Logic",
      "gradeRange": "Elementary, Middle, High School",
      "mechanics": "Students drag and snap jigsaw pieces into place on touchscreens or desktop browsers using built-in images or teacher-uploaded visuals.",
      "seoTitle": "Photo Puzzle | Interactive Educational Games | Papan Interaktif",
      "metaDescription": "Play Photo Puzzle (Baurak Gambar), a free interactive educational jigsaw puzzle supporting custom image uploads for classroom smartboards.",
      "howToPlay": [
        "Choose a built-in picture or upload your own photo locally in the browser (processed 100% locally via FileReader with no server upload).",
        "Select a game mode (SOLO, DUEL 1v1, or SQUAD 4 Players) and preview the full target image.",
        "Drag and drop scattered jigsaw pieces into their matching positions using touch, multi-touch, or mouse.",
        "Complete the full picture together to build visual-spatial reasoning."
      ],
      "learningObjectives": [
        "Develop spatial logic, pattern matching, and visual-part-to-whole reasoning.",
        "Strengthen short-term visual memory and collaborative turn-taking on large touch displays.",
        "Enable teachers to turn custom local classroom images into interactive puzzles without uploading files to external servers."
      ],
      "learningBenefits": [
        "Develop spatial logic, pattern matching, and visual-part-to-whole reasoning.",
        "Strengthen short-term visual memory and collaborative turn-taking on large touch displays.",
        "Enable teachers to turn custom local classroom images into interactive puzzles without uploading files to external servers."
      ]
    },
    "verificationStatus": "VERIFIED",
    "evidenceReferences": [
      "App.tsx & all_games.json (catalog metadata, howToPlay, educationalBenefits)",
      "Live HTTP 200 probe (https://gamepuzzle.papaninteraktif.com/; html lang=\"id\")",
      "PR03E Phase 1C live JS bundle audit (gamepuzzle.papaninteraktif.com: SOLO/DUEL/SQUAD modes, multi-touch confirmed, FileReader local-only photo upload, ID/EN UI copy, keyboard/touch/mouse)"
    ],
    "unresolvedQuestions": []
  },
  {
    "id": "martabak-pecahan",
    "slug": "/game/martabak-pecahan",
    "canonicalUrl": "https://papaninteraktif.com/game/martabak-pecahan",
    "officialName": "Martabak Pecahan",
    "alternateNames": [
      "Juragan Martabak"
    ],
    "productKind": "VideoGame",
    "shortDescription": "Belajar konsep pecahan matematika jadi lebih mudah dan lezat menggunakan analogi potongan martabak.",
    "fullDescription": "Martabak Pecahan (Juragan Martabak) adalah game matematika pecahan interaktif yang dirancang untuk siswa SD kelas 3–6, melatih konsep dasar pecahan, ekuivalensi (kesenilaian) pecahan, dan penjumlahan pecahan berpenyebut berbeda secara visual dalam mode SOLO, DUEL, SQUAD, dan Mode Guru dengan dukungan multitouch IFP.",
    "subject": "Matematika",
    "educationalLevel": "sd",
    "gradeRange": "SD Kelas 3–6",
    "learningObjectives": [
      "Mengenalkan konsep pecahan matematika secara visual dan konkret.",
      "Melatih kemampuan pemecahan masalah sederhana.",
      "Mengaitkan matematika dengan kehidupan sehari-hari."
    ],
    "mechanics": "Siswa memotong dan menyusun pesanan martabak sesuai nilai pecahan—termasuk pecahan senilai dan penjumlahan pecahan berpenyebut berbeda—dalam mode SOLO, DUEL, SQUAD, atau Mode Guru (dengan dukungan level kustom).",
    "howToPlay": [
      "Terima pesanan pelanggan yang meminta porsi martabak tertentu.",
      "Pilih alat pemotong untuk membagi martabak sesuai nilai pecahan.",
      "Seret potongan martabak yang bernilai benar ke dalam kotak pesanan.",
      "Selesaikan pesanan sebelum pelanggan pergi."
    ],
    "learningBenefits": [
      "Mengenalkan konsep pecahan matematika secara visual dan konkret.",
      "Melatih kemampuan pemecahan masalah sederhana.",
      "Mengaitkan matematika dengan kehidupan sehari-hari."
    ],
    "gameModes": [
      "SOLO",
      "DUEL",
      "SQUAD",
      "Mode Guru"
    ],
    "languageAvailability": {
      "portalLanguages": [
        "id",
        "en"
      ],
      "appInterfaceLanguages": [
        "Bahasa Indonesia"
      ],
      "schemaInLanguage": "id",
      "verifiedInterfaceNoteId": "Halaman portal dan antarmuka aplikasi live tersedia dalam Bahasa Indonesia.",
      "verifiedInterfaceNoteEn": "This portal product overview is available in English and Indonesian; the live in-game interface currently runs in Indonesian."
    },
    "deviceCompatibility": {
      "verifiedDevices": [
        "Interactive Flat Panel (IFP) / Smartboard",
        "Laptop & Desktop",
        "Tablet",
        "HP (Browser Web Modern)"
      ],
      "inputMethods": [
        "Layar sentuh (Touch)",
        "Mouse / Pointer"
      ],
      "ifpNoteId": "Mendukung interaksi layar sentuh dan multitouch pada Interactive Flat Panel (IFP) dan smartboard untuk mode lokal SOLO, DUEL, SQUAD, serta Mode Guru.",
      "ifpNoteEn": "Supports touchscreen and multi-touch interaction on Interactive Flat Panels (IFP), interactive whiteboards, and smartboards across local SOLO, DUEL, SQUAD, and Teacher Mode."
    },
    "accessibility": {
      "isFree": true,
      "requiresLogin": false,
      "accessNoteId": "Gratis diakses langsung melalui browser web tanpa instalasi aplikasi.",
      "limitationsId": [
        "Memerlukan koneksi internet dan browser web modern untuk memuat aplikasi permainan.",
        "Tidak menyediakan sistem rapor otomatis atau ekspor nilai langsung ke LMS."
      ],
      "accessNoteEn": "Free to access directly in a modern web browser with no app installation required.",
      "limitationsEn": [
        "Requires an internet connection and a modern web browser to load the web app.",
        "Does not include automated report cards or direct score export to an LMS."
      ]
    },
    "seoTitle": "Martabak Pecahan | Game Edukasi Interaktif | Papan Interaktif",
    "metaDescription": "Belajar konsep pecahan matematika jadi lebih mudah dan lezat menggunakan analogi potongan martabak.",
    "keywords": [
      "game pecahan matematika SD",
      "martabak pecahan",
      "juragan martabak",
      "media belajar pecahan interaktif"
    ],
    "relatedProducts": [
      {
        "id": "wonder-math-arena",
        "href": "/game/wonder-math-arena",
        "label": "Wonder Math Arena — 17 Materi Numerasi SD"
      },
      {
        "id": "porogapit-arena",
        "href": "/game/porogapit-arena",
        "label": "Porogapit Arena — Aritmetika Bersusun SD"
      },
      {
        "id": "math-domino-arena",
        "href": "/game/math-domino-arena",
        "label": "Math Domino Arena — Domino Pecahan & Numerasi"
      }
    ],
    "relatedArticles": [
      {
        "href": "/jurnal-guru/pembelajaran-matematika-interaktif-menggunakan-ifp",
        "label": "Pembelajaran Matematika Interaktif Menggunakan IFP"
      }
    ],
    "en": {
      "officialName": "Martabak Pecahan",
      "shortDescription": "Make fractions visual and appetizing! Slice and serve Indonesian martabak orders to master fraction values, equivalents, and addition.",
      "fullDescription": "Martabak Pecahan (also titled Juragan Martabak) is an interactive elementary fractions game for Grades 3–6 teaching core fraction concepts, equivalent fractions, and unlike-denominator fraction addition in SOLO, DUEL, SQUAD, and Teacher Mode with multi-touch IFP support.",
      "subject": "Mathematics",
      "gradeRange": "Elementary Grades 3–6",
      "mechanics": "Students slice and assemble martabak orders matching target fractions—including equivalent fractions and adding fractions with different denominators—in SOLO, DUEL, SQUAD, or custom Teacher Mode.",
      "howToPlay": [
        "Read the customer order requesting a specific fractional portion of martabak.",
        "Select the cutting tool to slice the martabak according to the target denominator.",
        "Drag the accurate fraction slices into the serving box.",
        "Complete each order accurately before the customer leaves."
      ],
      "learningBenefits": [
        "Makes fraction concepts, equivalence, and addition concrete and visual.",
        "Strengthens practical problem solving and fractional part–whole reasoning.",
        "Connects elementary mathematics to everyday real-world contexts."
      ],
      "learningObjectives": [
        "Introduce core fraction concepts, equivalent fractions, and fraction addition visually.",
        "Build practical problem-solving accuracy using visual part–whole models.",
        "Relate classroom fraction lessons to familiar real-world scenarios."
      ],
      "seoTitle": "Martabak Pecahan – Visual Fractions & Equivalent Math Game | Papan Interaktif",
      "metaDescription": "Teach fractions, equivalent fractions, and fraction addition visually for Grades 3–6 with Martabak Pecahan in SOLO, DUEL, SQUAD, and Teacher Mode."
    },
    "verificationStatus": "VERIFIED",
    "evidenceReferences": [
      "App.tsx & all_games.json (catalog metadata, howToPlay, educationalBenefits)",
      "Live HTTP 200 probe (https://fraction.papaninteraktif.com/; html lang=\"id\")",
      "PR03E Phase 1B live JS bundle audit (fraction.papaninteraktif.com: SD kelas 3–6 target, SOLO/DUEL/SQUAD/Mode Guru, custom levels, multitouch, equivalent fractions & unlike-denominator addition)"
    ],
    "unresolvedQuestions": [],
    "enCanonicalUrl": "https://papaninteraktif.com/en/game/martabak-pecahan"
  },
  {
    "id": "doodle",
    "slug": "/game/doodle",
    "canonicalUrl": "https://papaninteraktif.com/game/doodle",
    "enCanonicalUrl": "https://papaninteraktif.com/en/game/doodle",
    "officialName": "Doodle AI",
    "alternateNames": [
      "DOODLE AI — Gambar & Tebak!"
    ],
    "productKind": "VideoGame",
    "shortDescription": "Uji kreativitasmu dalam menggambar! Kecerdasan buatan (AI) akan menebak setiap gambar yang kamu buat dalam waktu singkat.",
    "fullDescription": "Doodle AI adalah game edukasi menggambar dan menebak berbasis kecerdasan buatan yang melatih kreativitas visual, ekspresi seni, motorik halus, sekaligus memperkenalkan cara kerja pengenalan pola AI secara menyenangkan di kelas.",
    "subject": "Seni Budaya",
    "educationalLevel": "general",
    "gradeRange": "SD, SMP, SMA",
    "learningObjectives": [
      "Merangsang kreativitas visual dan kemampuan merepresentasikan konsep objek melalui sketsa cepat.",
      "Mengenalkan interaksi dasar kecerdasan artifisial (AI) dalam mengenali gambar secara langsung di kelas.",
      "Melatih koordinasi tangan-mata, kosakata dwibahasa (ID/EN), serta partisipasi aktif dalam mode LEARN, ZEN, dan DUEL."
    ],
    "mechanics": "Siswa menggambar objek sesuai kata petunjuk di kanvas layar sentuh atau mouse dalam batas waktu tertentu, sementara sistem AI mencoba menebak gambar yang dibuat.",
    "howToPlay": [
      "Pilih bahasa (Bahasa Indonesia atau English) dan mode bermain yang tersedia (LEARN MODE, ZEN, atau DUEL).",
      "Baca kata petunjuk objek yang muncul di layar sebelum mulai menggambar.",
      "Buat sketsa objek pada kanvas layar sentuh atau mouse agar sistem pengenalan gambar AI dapat menebaknya.",
      "Amati tebakan sistem secara langsung, perbaiki goresan bila perlu, lalu lanjutkan ke tantangan berikutnya."
    ],
    "learningBenefits": [
      "Merangsang kreativitas visual dan kemampuan merepresentasikan konsep objek melalui sketsa cepat.",
      "Mengenalkan interaksi dasar kecerdasan artifisial (AI) dalam mengenali gambar secara langsung di kelas.",
      "Melatih koordinasi tangan-mata, kosakata dwibahasa (ID/EN), serta partisipasi aktif dalam mode LEARN, ZEN, dan DUEL."
    ],
    "gameModes": [
      "LEARN MODE",
      "ZEN",
      "DUEL"
    ],
    "languageAvailability": {
      "portalLanguages": [
        "id",
        "en"
      ],
      "appInterfaceLanguages": [
        "Bahasa Indonesia",
        "English"
      ],
      "schemaInLanguage": [
        "id",
        "en"
      ],
      "verifiedInterfaceNoteId": "Aplikasi live mendukung Bahasa Indonesia dan English (prompt & tantangan gambar dwibahasa) dengan kombinasi pengenalan gambar sisi klien (MobileNet) dan AI API.",
      "verifiedInterfaceNoteEn": "The live Doodle AI app supports both Indonesian and English drawing prompts, combining client-side sketch matching (MobileNet aliases) and AI recognition."
    },
    "deviceCompatibility": {
      "verifiedDevices": [
        "Interactive Flat Panel (IFP) / Smartboard",
        "Laptop & Desktop",
        "Tablet",
        "HP (Browser Web Modern)"
      ],
      "inputMethods": [
        "Layar sentuh (Touch)",
        "Mouse / Pointer",
        "Keyboard"
      ],
      "ifpNoteId": "Dapat dijalankan melalui browser web modern di Interactive Flat Panel (IFP) dan smartboard untuk aktivitas kelas bergiliran maupun mode lokal (LEARN MODE, ZEN, DUEL).",
      "ifpNoteEn": "Runs in modern web browsers on Interactive Flat Panels (IFP) and smartboards for drawing challenges in Learn, Zen, and Duel modes."
    },
    "accessibility": {
      "isFree": true,
      "requiresLogin": false,
      "accessNoteId": "Gratis diakses langsung melalui browser web tanpa instalasi aplikasi.",
      "accessNoteEn": "Free to access directly in a modern web browser with no installation required.",
      "limitationsId": [
        "Memerlukan koneksi internet dan browser web modern untuk memuat aplikasi permainan.",
        "Tidak menyediakan sistem rapor otomatis atau ekspor nilai langsung ke LMS."
      ],
      "limitationsEn": [
        "Requires an active internet connection and a modern web browser.",
        "Does not include automated gradebook exports or LMS score syncing.",
        "The live game interface is primarily in Indonesian; brief teacher facilitation is recommended for non-Indonesian classrooms."
      ]
    },
    "seoTitle": "Doodle AI | Game Edukasi Interaktif | Papan Interaktif",
    "metaDescription": "Uji kreativitasmu dalam menggambar! Kecerdasan buatan (AI) akan menebak setiap gambar yang kamu buat dalam waktu singkat.",
    "keywords": [
      "game menggambar AI",
      "doodle AI edukasi",
      "game seni budaya interaktif",
      "pengenalan kecerdasan artifisial kelas"
    ],
    "relatedProducts": [
      {
        "id": "ai-basketball",
        "href": "/game/ai-basketball",
        "label": "AI Basketball — Interaksi Sensor Kamera AI"
      },
      {
        "id": "nusaboard",
        "href": "/game/nusaboard",
        "label": "NusaBoard — Kanvas Peta Pikiran"
      },
      {
        "id": "helirescue",
        "href": "/game/helirescue",
        "label": "HELI RESCUE — Kuis Koding & Kecerdasan Artifisial"
      }
    ],
    "relatedArticles": [
      {
        "href": "/jurnal-guru/game-seni-rupa-interaktif-menggunakan-ifp",
        "label": "Game Seni Rupa Interaktif Menggunakan IFP"
      },
      {
        "href": "/jurnal-guru/game-koding-kecerdasan-artifisial-ifp",
        "label": "Game Koding & Kecerdasan Artifisial di IFP"
      }
    ],
    "en": {
      "officialName": "Doodle AI",
      "shortDescription": "Draw-and-guess educational game where AI recognizes student sketches to support visual creativity and introductory AI literacy.",
      "fullDescription": "Doodle AI invites students to sketch prompted objects on a classroom Interactive Flat Panel, tablet, or desktop browser while artificial intelligence attempts to guess each drawing within a time limit.",
      "subject": "Arts, Creativity & Introductory AI Interaction",
      "gradeRange": "Elementary, Middle, High School",
      "mechanics": "Students draw prompted objects using touch, stylus, or mouse before the timer ends while AI evaluates the sketch.",
      "seoTitle": "Doodle AI | Interactive Educational Games | Papan Interaktif",
      "metaDescription": "Spark creativity with Doodle AI, a free browser-based draw-and-guess educational game for classroom Interactive Flat Panels and students.",
      "howToPlay": [
        "Choose your preferred prompt language (Indonesian or English) and game mode (LEARN MODE, ZEN, or DUEL).",
        "Read the target object prompt shown on screen before sketching.",
        "Draw the object on the canvas using touch or mouse so the AI image recognition engine can guess your sketch.",
        "Watch real-time recognition guesses, refine your strokes if needed, and move on to the next prompt."
      ],
      "learningObjectives": [
        "Stimulate visual creativity and quick representational sketching on Interactive Flat Panels and web browsers.",
        "Introduce students to hands-on AI sketch recognition using client-side and AI-assisted guessing.",
        "Reinforce bilingual vocabulary (Indonesian/English), fine-motor coordination, and active participation across LEARN, ZEN, and DUEL modes."
      ],
      "learningBenefits": [
        "Stimulate visual creativity and quick representational sketching on Interactive Flat Panels and web browsers.",
        "Introduce students to hands-on AI sketch recognition using client-side and AI-assisted guessing.",
        "Reinforce bilingual vocabulary (Indonesian/English), fine-motor coordination, and active participation across LEARN, ZEN, and DUEL modes."
      ]
    },
    "verificationStatus": "VERIFIED",
    "evidenceReferences": [
      "App.tsx & all_games.json (catalog metadata, howToPlay, educationalBenefits)",
      "Live HTTP 200 probe (https://doodleai.papaninteraktif.com/; html lang=\"id\")",
      "PR03E Phase 1C live JS bundle audit (doodleai.papaninteraktif.com: LEARN_MODE/ZEN/DUEL modes, bilingual ID/EN prompts, MobileNet aliases + Gemini API integration, keyboard/touch/mouse)"
    ],
    "unresolvedQuestions": []
  },
  {
    "id": "si-taktik",
    "slug": "/game/si-taktik",
    "canonicalUrl": "https://papaninteraktif.com/game/si-taktik",
    "officialName": "Si Taktik",
    "alternateNames": [
      "Si Katak Bungas"
    ],
    "productKind": "VideoGame",
    "shortDescription": "Pahami konsep urutan dan nilai angka melalui permainan garis bilangan interaktif bersama Si Taktik.",
    "fullDescription": "Si Taktik (berjudul Si Katak Bungas pada aplikasi live) adalah permainan edukasi matematika berbasis garis bilangan yang membantu siswa memahami urutan angka, nilai bilangan, dan langkah lompatan logika secara visual.",
    "subject": "Matematika",
    "educationalLevel": "sd",
    "gradeRange": "SD, SMP, SMA",
    "learningObjectives": [
      "Memahami konsep urutan, nilai, dan operasi pada garis bilangan bulat negatif hingga positif (-10 sampai 10).",
      "Melatih penalaran spasial numerik dan perencanaan langkah matematika secara strategis.",
      "Meningkatkan ketelitian berhitung serta kolaborasi kelas dalam mode SOLO, DUEL, dan SQUAD."
    ],
    "mechanics": "Siswa memecahkan soal matematika pada garis bilangan (mencakup bilangan bulat negatif hingga positif dari -10 sampai 10) untuk melompat dan memenangkan tantangan dalam mode SOLO, DUEL, dan SQUAD (4 pemain).",
    "howToPlay": [
      "Pilih mode permainan (SOLO, DUEL, atau SQUAD 4 Pemain) pada arena garis bilangan Si Taktik.",
      "Perhatikan posisi awal serta soal matematika pada rentang garis bilangan bulat (-10 sampai 10).",
      "Tentukan arah dan besar langkah bilangan negatif maupun positif yang sesuai untuk mencapai target.",
      "Gunakan strategi langkah yang tepat agar mencapai posisi tujuan lebih cepat dan akurat."
    ],
    "learningBenefits": [
      "Memahami konsep urutan, nilai, dan operasi pada garis bilangan bulat negatif hingga positif (-10 sampai 10).",
      "Melatih penalaran spasial numerik dan perencanaan langkah matematika secara strategis.",
      "Meningkatkan ketelitian berhitung serta kolaborasi kelas dalam mode SOLO, DUEL, dan SQUAD."
    ],
    "gameModes": [
      "SOLO",
      "DUEL",
      "SQUAD (4 Pemain)"
    ],
    "languageAvailability": {
      "portalLanguages": [
        "id",
        "en"
      ],
      "appInterfaceLanguages": [
        "Bahasa Indonesia"
      ],
      "schemaInLanguage": "id",
      "verifiedInterfaceNoteId": "Halaman portal dan antarmuka aplikasi live tersedia dalam Bahasa Indonesia.",
      "verifiedInterfaceNoteEn": "This portal product overview is available in English and Indonesian; the live in-game interface currently runs in Indonesian."
    },
    "deviceCompatibility": {
      "verifiedDevices": [
        "Interactive Flat Panel (IFP) / Smartboard",
        "Laptop & Desktop",
        "Tablet",
        "HP (Browser Web Modern)"
      ],
      "inputMethods": [
        "Layar sentuh (Touch)",
        "Mouse / Pointer",
        "Keyboard"
      ],
      "ifpNoteId": "Dapat dijalankan melalui browser web modern di Interactive Flat Panel (IFP) dan smartboard untuk aktivitas kelas bergiliran maupun mode lokal (SOLO, DUEL, SQUAD (4 Pemain)).",
      "ifpNoteEn": "Runs in modern web browsers on Interactive Flat Panels (IFP), interactive whiteboards, and smartboards for turn-based classroom play and local modes (SOLO, DUEL, SQUAD 4 Players)."
    },
    "accessibility": {
      "isFree": true,
      "requiresLogin": false,
      "accessNoteId": "Gratis diakses langsung melalui browser web tanpa instalasi aplikasi.",
      "limitationsId": [
        "Memerlukan koneksi internet dan browser web modern untuk memuat aplikasi permainan.",
        "Tidak menyediakan sistem rapor otomatis atau ekspor nilai langsung ke LMS."
      ],
      "accessNoteEn": "Free to access directly in a modern web browser with no app installation required.",
      "limitationsEn": [
        "Requires an internet connection and a modern web browser to load the web app.",
        "Does not include automated report cards or direct score export to an LMS."
      ]
    },
    "seoTitle": "Si Taktik | Game Edukasi Interaktif | Papan Interaktif",
    "metaDescription": "Pahami konsep urutan dan nilai angka melalui permainan garis bilangan interaktif bersama Si Taktik.",
    "keywords": [
      "game garis bilangan matematika",
      "si taktik",
      "si katak bungas",
      "logika bilangan SD"
    ],
    "relatedProducts": [
      {
        "id": "numeriq-math",
        "href": "/game/numeriq-math",
        "label": "NUMERIQ Math — Arena Nilai Tempat"
      },
      {
        "id": "jejak-angka",
        "href": "/game/jejak-angka",
        "label": "Jejak Angka — Strategi Penjumlahan"
      },
      {
        "id": "wonder-math-arena",
        "href": "/game/wonder-math-arena",
        "label": "Wonder Math Arena — Numerasi SD"
      }
    ],
    "relatedArticles": [
      {
        "href": "/jurnal-guru/pembelajaran-matematika-interaktif-menggunakan-ifp",
        "label": "Pembelajaran Matematika Interaktif Menggunakan IFP"
      }
    ],
    "en": {
      "officialName": "Si Taktik",
      "shortDescription": "Master number ordering and integer operations on an interactive number line (-10 to 10) with Si Taktik.",
      "fullDescription": "Si Taktik (titled Si Katak Bungas in the live web app) is a visual number-line mathematics game helping students understand integer ordering, negative and positive number values, and strategic step planning.",
      "subject": "Mathematics",
      "gradeRange": "Elementary (SD), Middle School (SMP), High School (SMA)",
      "mechanics": "Students solve mathematics challenges along an integer number line spanning negative to positive values (-10 to 10) to jump strategically toward targets in SOLO, DUEL, and SQUAD (4 Players) modes.",
      "howToPlay": [
        "Select your mode (SOLO, DUEL, or SQUAD 4 Players) in the Si Taktik number-line arena.",
        "Observe the starting position and arithmetic prompt on the -10 to 10 integer number line.",
        "Calculate the direction and step count across negative or positive values to reach the target.",
        "Plan accurate moves to reach your goal faster and outscore opponents."
      ],
      "learningBenefits": [
        "Builds clear understanding of integer order, value, and operations from -10 to 10.",
        "Develops numerical spatial reasoning and strategic step calculation.",
        "Supports arithmetic accuracy and classroom collaboration in SOLO, DUEL, and SQUAD modes."
      ],
      "learningObjectives": [
        "Understand ordering, magnitude, and operations on negative and positive integer number lines (-10 to 10).",
        "Strengthen numerical spatial reasoning and strategic move planning.",
        "Enhance calculation accuracy and peer collaboration across SOLO, DUEL, and SQUAD modes."
      ],
      "seoTitle": "Si Taktik – Interactive Integer Number Line Math Game | Papan Interaktif",
      "metaDescription": "Practice integer ordering and positive/negative operations from -10 to 10 in Si Taktik across SOLO, DUEL, and SQUAD (4 Players) modes."
    },
    "verificationStatus": "VERIFIED",
    "evidenceReferences": [
      "App.tsx & all_games.json (catalog metadata, howToPlay, educationalBenefits)",
      "Live HTTP 200 probe (https://line.papaninteraktif.com/; html lang=\"id\")",
      "PR03E Phase 1C live JS bundle audit (line.papaninteraktif.com: SOLO/DUEL/SQUAD 4-player modes, number line MIN_VAL:-10 to MAX_VAL:10 including negative integers, keyboard/touch/mouse)"
    ],
    "unresolvedQuestions": [],
    "enCanonicalUrl": "https://papaninteraktif.com/en/game/si-taktik"
  },
  {
    "id": "traditional",
    "slug": "/game/traditional",
    "canonicalUrl": "https://papaninteraktif.com/game/traditional",
    "enCanonicalUrl": "https://papaninteraktif.com/en/game/traditional",
    "officialName": "Lomba 17an",
    "alternateNames": [
      "Lomba 17an Virtual"
    ],
    "productKind": "VideoGame",
    "shortDescription": "Rasakan keseruan berbagai perlombaan khas 17 Agustus secara virtual. Sangat cocok digunakan untuk ice breaking memeriahkan kelas.",
    "fullDescription": "Lomba 17an menghadirkan nuansa perayaan kemerdekaan dan budaya lokal Indonesia dalam format aplikasi web interaktif untuk menghidupkan kebersamaan, sportivitas, dan aktivitas ice breaking kelas di layar IFP.",
    "subject": "Umum",
    "educationalLevel": "general",
    "gradeRange": "SD, SMP, SMA",
    "learningObjectives": [
      "Mengenalkan semangat perayaan tradisional 17 Agustus dan nilai kebersamaan Indonesia melalui aktivitas kelas interaktif.",
      "Membangun sportivitas, kerja sama kelompok, dan partisipasi aktif siswa saat ice breaking di layar IFP.",
      "Mendukung koordinasi respons visual dan giliran bermain dalam suasana belajar yang menyenangkan."
    ],
    "mechanics": "Siswa mengikuti rangkaian permainan interaktif bertema perayaan tradisional 17 Agustus secara bergiliran maupun berkelompok melalui aplikasi web tersemat.",
    "howToPlay": [
      "Buka aplikasi web Lomba 17an melalui browser pada layar Interactive Flat Panel (IFP), laptop, tablet, atau ponsel.",
      "Ikuti petunjuk aktivitas bertema perayaan tradisional 17 Agustus yang tampil di dalam layar aplikasi.",
      "Ajak siswa bermain bergiliran atau berkelompok sesuai arahan guru untuk sesi ice breaking kelas.",
      "Gunakan sentuhan layar atau mouse untuk berinteraksi dan menyelesaikan setiap tantangan permainan."
    ],
    "learningBenefits": [
      "Mengenalkan semangat perayaan tradisional 17 Agustus dan nilai kebersamaan Indonesia melalui aktivitas kelas interaktif.",
      "Membangun sportivitas, kerja sama kelompok, dan partisipasi aktif siswa saat ice breaking di layar IFP.",
      "Mendukung koordinasi respons visual dan giliran bermain dalam suasana belajar yang menyenangkan."
    ],
    "gameModes": [],
    "languageAvailability": {
      "portalLanguages": [
        "id",
        "en"
      ],
      "appInterfaceLanguages": [
        "Bahasa Indonesia (aplikasi web tersemat Google Apps Script)"
      ],
      "schemaInLanguage": "id",
      "verifiedInterfaceNoteId": "Halaman portal dan antarmuka aplikasi live tersedia dalam Bahasa Indonesia.",
      "verifiedInterfaceNoteEn": "Portal guide page is provided in English; the launched live web application interface is primarily in Indonesian (suitable for teacher-facilitated or visual classroom use)."
    },
    "deviceCompatibility": {
      "verifiedDevices": [
        "Interactive Flat Panel (IFP) / Smartboard",
        "Laptop & Desktop",
        "Tablet",
        "HP (Browser Web Modern)"
      ],
      "inputMethods": [
        "Layar sentuh (Touch)",
        "Mouse / Pointer"
      ],
      "ifpNoteId": "Dapat dijalankan melalui browser web modern di Interactive Flat Panel (IFP) dan smartboard untuk demonstrasi guru maupun aktivitas bergiliran siswa di depan kelas.",
      "ifpNoteEn": "Runs in modern web browsers on Interactive Flat Panels (IFP) and smartboards for teacher-led demonstrations and turn-taking classroom activities."
    },
    "accessibility": {
      "isFree": true,
      "requiresLogin": false,
      "accessNoteId": "Gratis diakses melalui browser web via tautan Google Apps Script publik (terverifikasi HTTP 200 tanpa redirect login akun Google/belajar.id).",
      "accessNoteEn": "Free to access in a web browser via a public Google Apps Script link (verified HTTP 200 with no Google/belajar.id sign-in redirect).",
      "limitationsId": [
        "Memerlukan koneksi internet dan browser web modern untuk memuat aplikasi permainan.",
        "Tidak menyediakan sistem rapor otomatis atau ekspor nilai langsung ke LMS.",
        "Disajikan melalui aplikasi eksternal Google Apps Script tersemat; fungsi utamanya adalah pengenalan budaya dan aktivitas layar interaktif, bukan pengganti lomba atau olahraga fisik di lapangan."
      ],
      "limitationsEn": [
        "Requires an active internet connection and a modern web browser.",
        "Does not include automated gradebook exports or LMS score syncing.",
        "The live game interface is primarily in Indonesian; brief teacher facilitation is recommended for non-Indonesian classrooms.",
        "Hosted via an embedded Google Apps Script web app; intended as a virtual cultural classroom activity rather than a substitute for physical outdoor games."
      ]
    },
    "seoTitle": "Lomba 17an | Game Edukasi Interaktif | Papan Interaktif",
    "metaDescription": "Rasakan keseruan berbagai perlombaan khas 17 Agustus secara virtual. Sangat cocok digunakan untuk ice breaking memeriahkan kelas.",
    "keywords": [
      "game lomba 17 agustus virtual",
      "permainan tradisional edukasi",
      "ice breaking kelas 17an",
      "lomba 17an IFP"
    ],
    "relatedProducts": [
      {
        "id": "gebuk-guling-matematika",
        "href": "/game/gebuk-guling-matematika",
        "label": "GEBUK GULING MATEMATIKA — Duel Tema 17 Agustus"
      },
      {
        "id": "tarik-tambang",
        "href": "/game/tarik-tambang",
        "label": "TARIK TAMBANG — Kuis Tema 17 Agustus"
      },
      {
        "id": "ai-basketball",
        "href": "/game/ai-basketball",
        "label": "AI Basketball — Aktivitas Gerak PJOK"
      }
    ],
    "relatedArticles": [
      {
        "href": "/jurnal-guru/pembelajaran-kolaboratif-menggunakan-ifp-di-kelas",
        "label": "Pembelajaran Kolaboratif Menggunakan IFP di Kelas"
      },
      {
        "href": "/jurnal-guru/pembelajaran-sosial-emosional-menggunakan-ifp",
        "label": "Pembelajaran Sosial Emosional Menggunakan IFP"
      }
    ],
    "classroomApplication": {
      "id": "Cocok untuk kegiatan tematik bulan Agustus, jeda penyegaran (ice breaking) di kelas, diskusi nilai sportivitas, serta aktivitas kebersamaan di layar IFP.",
      "en": "Well suited for cultural celebrations, classroom brain breaks, and teamwork discussions on an Interactive Flat Panel."
    },
    "en": {
      "officialName": "Lomba 17an (Indonesian Traditional Games)",
      "shortDescription": "Virtual Indonesian Independence Day celebration activities designed for cultural awareness and interactive classroom brain breaks.",
      "fullDescription": "Lomba 17an brings the spirit of Indonesian August 17th traditional games into an interactive browser experience for classroom ice breakers, cultural appreciation, and group teamwork.",
      "subject": "Cultural Heritage & Classroom Ice Breaking",
      "gradeRange": "Elementary, Middle, High School",
      "mechanics": "Students participate in virtual Independence Day themed interactive challenges hosted via an embedded web application.",
      "seoTitle": "Traditional Games (Lomba 17an) | Interactive Educational Games | Papan Interaktif",
      "metaDescription": "Explore Lomba 17an, virtual Indonesian Independence Day traditional classroom games for cultural ice breakers on Interactive Flat Panels.",
      "howToPlay": [
        "Launch the Lomba 17an web application directly in a modern browser on an Interactive Flat Panel (IFP), laptop, tablet, or smartphone.",
        "Follow the on-screen prompts for virtual Indonesian Independence Day (August 17) themed classroom activities.",
        "Facilitate turn-taking or group participation led by the teacher during classroom warm-ups or ice-breaking sessions.",
        "Interact using touch or mouse controls directly on the shared screen."
      ],
      "learningObjectives": [
        "Introduce Indonesian Independence Day (August 17) cultural traditions through virtual classroom activities.",
        "Encourage sportsmanship, teamwork, and active student participation during IFP ice-breaking sessions.",
        "Support teacher-facilitated turn-taking and visual engagement in a collaborative classroom setting."
      ],
      "learningBenefits": [
        "Introduce Indonesian Independence Day (August 17) cultural traditions through virtual classroom activities.",
        "Encourage sportsmanship, teamwork, and active student participation during IFP ice-breaking sessions.",
        "Support teacher-facilitated turn-taking and visual engagement in a collaborative classroom setting."
      ]
    },
    "verificationStatus": "PENDING_OWNER_CONFIRMATION",
    "evidenceReferences": [
      "App.tsx & all_games.json (catalog metadata, howToPlay, educationalBenefits)",
      "Live HTTP 200 probe (https://script.google.com/a/macros/guru.sd.belajar.id/s/AKfycbx7noID9ShAAhj5-Us7pS2SZSGQthsb88u74G78i0o9pTGJxg2RUIeXznQi8EsnYvGYFg/exec; html lang=\"none\")",
      "components/GameDetail.tsx (BATCH1_EDUCATIONAL_PROFILES verified notes)",
      "PR03E Phase 1B live HTTP probe (Google Apps Script /exec returned HTTP 200 without login redirect; internal mini-games execute inside sandboxed GAS iframe and remain uninspectable statically)",
      "PR03E Phase 1C runtime & route audit (verified /en/game/traditional portal route & HTTP 200 public GAS /exec without login redirect; internal mini-games inside GAS sandboxed iframe remain technically uninspectable)"
    ],
    "unresolvedQuestions": [
      "Konfirmasi daftar mini-game spesifik di dalam embed Google Apps Script (berjalan di dalam iframe sandbox sehingga kode internal tidak dapat dibaca secara statis).",
      "Konfirmasi apakah terdapat opsi antarmuka bahasa Inggris di dalam aplikasi untuk halaman /en/game/traditional."
    ]
  },
  {
    "id": "space-war",
    "slug": "/game/space-war",
    "canonicalUrl": "https://papaninteraktif.com/game/space-war",
    "officialName": "Perang Antariksa",
    "alternateNames": [
      "Antariksa Edukasi",
      "Space Math War"
    ],
    "productKind": "VideoGame",
    "shortDescription": "Berpetualang di luar angkasa sambil berduel matematika! Jawab soal perhitungan secepat mungkin untuk mengalahkan musuh.",
    "fullDescription": "Perang Antariksa (Antariksa Edukasi: Space Math War) adalah game duel matematika luar angkasa dengan 4 tingkat kesulitan (Mudah, Sedang, Sulit, Extreme) yang mencakup operasi penjumlahan, pengurangan, perkalian, pembagian, campuran dasar, pangkat 2, pangkat 3, akar pangkat 2, akar pangkat 3, hingga campuran lanjutan dalam mode SOLO, DUEL, dan SQUAD (4 pemain).",
    "subject": "Matematika",
    "educationalLevel": "sd",
    "gradeRange": "PAUD, SD, SMP (tingkat Mudah hingga Extreme: aritmetika dasar sampai pangkat & akar)",
    "learningObjectives": [
      "Melatih kemampuan aritmatika mental di bawah tekanan.",
      "Meningkatkan fokus dan refleks cepat.",
      "Membangun kepercayaan diri dalam menyelesaikan soal matematika."
    ],
    "mechanics": "Siswa mengendalikan pesawat luar angkasa dengan menjawab soal operasi hitung cepat (aritmetika dasar hingga pangkat dan akar pangkat 2/3) pada tingkat Mudah–Extreme dalam mode SOLO, DUEL, atau SQUAD (QUAD 4 pemain).",
    "howToPlay": [
      "Kendalikan pesawat luar angkasa dengan memecahkan soal matematika.",
      "Tembak musuh yang datang dengan mengetik atau memilih jawaban benar.",
      "Jawab secepat mungkin sebelum musuh mendekat.",
      "Kalahkan bos musuh di akhir setiap level."
    ],
    "learningBenefits": [
      "Melatih kemampuan aritmatika mental di bawah tekanan.",
      "Meningkatkan fokus dan refleks cepat.",
      "Membangun kepercayaan diri dalam menyelesaikan soal matematika."
    ],
    "gameModes": [
      "SOLO",
      "DUEL",
      "SQUAD (4 Pemain / QUAD)"
    ],
    "languageAvailability": {
      "portalLanguages": [
        "id",
        "en"
      ],
      "appInterfaceLanguages": [
        "Bahasa Indonesia"
      ],
      "schemaInLanguage": "id",
      "verifiedInterfaceNoteId": "Halaman portal dan antarmuka aplikasi live tersedia dalam Bahasa Indonesia.",
      "verifiedInterfaceNoteEn": "This portal product overview is available in English and Indonesian; the live in-game interface currently runs in Indonesian."
    },
    "deviceCompatibility": {
      "verifiedDevices": [
        "Interactive Flat Panel (IFP) / Smartboard",
        "Laptop & Desktop",
        "Tablet",
        "HP (Browser Web Modern)"
      ],
      "inputMethods": [
        "Layar sentuh (Touch)",
        "Mouse / Pointer",
        "Keyboard"
      ],
      "ifpNoteId": "Dapat dijalankan melalui browser web modern di Interactive Flat Panel (IFP) dan smartboard untuk aktivitas kelas bergiliran maupun mode lokal (SOLO, DUEL, SQUAD 4 Pemain).",
      "ifpNoteEn": "Runs in modern web browsers on Interactive Flat Panels (IFP), interactive whiteboards, and smartboards for turn-based classroom play and local modes (SOLO, DUEL, SQUAD 4 Players)."
    },
    "accessibility": {
      "isFree": true,
      "requiresLogin": false,
      "accessNoteId": "Gratis diakses langsung melalui browser web tanpa instalasi aplikasi.",
      "limitationsId": [
        "Memerlukan koneksi internet dan browser web modern untuk memuat aplikasi permainan.",
        "Tidak menyediakan sistem rapor otomatis atau ekspor nilai langsung ke LMS."
      ],
      "accessNoteEn": "Free to access directly in a modern web browser with no app installation required.",
      "limitationsEn": [
        "Requires an internet connection and a modern web browser to load the web app.",
        "Does not include automated report cards or direct score export to an LMS."
      ]
    },
    "seoTitle": "Perang Antariksa | Game Edukasi Interaktif | Papan Interaktif",
    "metaDescription": "Berpetualang di luar angkasa sambil berduel matematika! Jawab soal perhitungan secepat mungkin untuk mengalahkan musuh.",
    "keywords": [
      "game duel matematika luar angkasa",
      "perang antariksa edukasi",
      "space math war",
      "hitung cepat anak"
    ],
    "relatedProducts": [
      {
        "id": "si-pemanah",
        "href": "/game/si-pemanah",
        "label": "Si Pemanah — Hitung Cepat Matematika"
      },
      {
        "id": "banua-fruit-blast",
        "href": "/game/banua-fruit-blast",
        "label": "Banua Fruit Blast — Tangkas Berhitung"
      },
      {
        "id": "gebuk-guling-matematika",
        "href": "/game/gebuk-guling-matematika",
        "label": "GEBUK GULING MATEMATIKA — Duel Berhitung SD"
      }
    ],
    "relatedArticles": [
      {
        "href": "/jurnal-guru/aktivitas-matematika-interaktif-menggunakan-ifp-di-kelas",
        "label": "Aktivitas Matematika Interaktif Menggunakan IFP di Kelas"
      }
    ],
    "en": {
      "officialName": "Perang Antariksa",
      "shortDescription": "Venture into outer space with fast mental-math duels! Solve arithmetic challenges quickly to defeat incoming waves.",
      "fullDescription": "Perang Antariksa (titled Antariksa Edukasi: Space Math War in the live app) is a space-themed math duel game featuring four difficulty tiers (Easy, Medium, Hard, Extreme) covering addition, subtraction, multiplication, division, mixed arithmetic, squares, cubes, square roots, cube roots, and advanced mixed problems in SOLO, DUEL, and SQUAD (4 Players) modes.",
      "subject": "Mathematics",
      "gradeRange": "Early Childhood (PAUD), Elementary (SD), Middle School (SMP) — Easy to Extreme tiers (basic arithmetic to powers & roots)",
      "mechanics": "Students pilot a spacecraft by solving rapid calculation prompts (from basic four operations up to powers and roots of 2 and 3) across Easy–Extreme tiers in SOLO, DUEL, or SQUAD (QUAD 4 Players) modes.",
      "howToPlay": [
        "Pilot your spacecraft by solving the arithmetic prompts appearing on screen.",
        "Blast incoming enemies by typing or selecting the correct answer.",
        "Respond rapidly before enemy ships close in.",
        "Defeat stage bosses to clear each mission wave."
      ],
      "learningBenefits": [
        "Builds mental arithmetic speed and accuracy under time pressure.",
        "Sharpens visual focus and quick numerical reflexes.",
        "Strengthens confidence across operations from basic facts to powers and roots."
      ],
      "learningObjectives": [
        "Develop rapid mental calculation fluency under engaging gameplay pacing.",
        "Improve visual concentration and fast response accuracy.",
        "Build confidence solving progressive arithmetic, exponent, and root challenges."
      ],
      "seoTitle": "Perang Antariksa (Space Math War) – Mental Math Space Game | Papan Interaktif",
      "metaDescription": "Play Perang Antariksa (Space Math War), a space math duel spanning Easy to Extreme operations, powers, and roots in SOLO, DUEL, and SQUAD modes."
    },
    "verificationStatus": "VERIFIED",
    "evidenceReferences": [
      "App.tsx & all_games.json (catalog metadata, howToPlay, educationalBenefits)",
      "Live HTTP 200 probe (https://spacewar.papaninteraktif.com/; html lang=\"id\")",
      "PR03E Phase 1B live JS bundle audit (spacewar.papaninteraktif.com: SINGLE/DUEL/QUAD modes, MUDAH/SEDANG/SULIT/EXTREME tiers, 10+ operations from Penjumlahan to Pangkat 2/3 & Akar Pangkat 2/3, onKeyDown support)"
    ],
    "unresolvedQuestions": [],
    "enCanonicalUrl": "https://papaninteraktif.com/en/game/space-war"
  },
  {
    "id": "ai-basketball",
    "slug": "/game/ai-basketball",
    "canonicalUrl": "https://papaninteraktif.com/game/ai-basketball",
    "officialName": "AI Basketball",
    "alternateNames": [
      "Basket Motion Arena"
    ],
    "productKind": "VideoGame",
    "shortDescription": "Ayo aktif bergerak! Gunakan kamera perangkatmu untuk mendeteksi gerakan tubuh dan masukkan bola basket ke dalam ring secara virtual.",
    "fullDescription": "AI Basketball (berjudul Basket Motion Arena pada aplikasi live) adalah game edukasi PJOK yang memadukan deteksi gerak tangan dan tubuh berbasis kamera komputer (MediaPipe) serta kontrol sentuh alternatif untuk aktivitas gerak aktif di ruang kelas.",
    "subject": "Pendidikan Jasmani Olahraga dan Kesehatan (PJOK)",
    "educationalLevel": "sd",
    "gradeRange": "SD, SMP, SMA",
    "learningObjectives": [
      "Meningkatkan aktivitas fisik dan kesehatan tubuh.",
      "Melatih koordinasi motorik kasar dan ketepatan gerak.",
      "Memberikan pengalaman olahraga secara imersif dan interaktif."
    ],
    "mechanics": "Siswa menggerakkan tangan atau tubuh di depan kamera perangkat untuk mengarahkan dan melempar bola basket virtual ke ring, atau memakai kontrol sentuh alternatif, dalam mode Latihan, Challenge, dan VS.",
    "howToPlay": [
      "Berdiri di depan kamera panel interaktif.",
      "Ikuti instruksi gerakan (seperti melompat atau melempar) untuk memasukkan bola.",
      "Sinkronkan gerakan fisikmu dengan timing di layar.",
      "Kumpulkan poin terbanyak dari setiap tembakan sukses."
    ],
    "learningBenefits": [
      "Meningkatkan aktivitas fisik dan kesehatan tubuh.",
      "Melatih koordinasi motorik kasar dan ketepatan gerak.",
      "Memberikan pengalaman olahraga secara imersif dan interaktif."
    ],
    "gameModes": [
      "Latihan",
      "Challenge",
      "VS"
    ],
    "languageAvailability": {
      "portalLanguages": [
        "id",
        "en"
      ],
      "appInterfaceLanguages": [
        "Bahasa Indonesia"
      ],
      "schemaInLanguage": "id",
      "verifiedInterfaceNoteId": "Halaman portal dan antarmuka aplikasi live tersedia dalam Bahasa Indonesia.",
      "verifiedInterfaceNoteEn": "This portal product overview is available in English and Indonesian; the live in-game interface currently runs in Indonesian."
    },
    "deviceCompatibility": {
      "verifiedDevices": [
        "Interactive Flat Panel (IFP) / Smartboard",
        "Laptop & Desktop",
        "Tablet",
        "HP (Browser Web Modern)"
      ],
      "inputMethods": [
        "Sensor gerak kamera (MediaPipe / getUserMedia)",
        "Layar sentuh (alternatif)",
        "Mouse / Pointer"
      ],
      "ifpNoteId": "Dapat dijalankan melalui browser web modern di Interactive Flat Panel (IFP) dan smartboard untuk aktivitas kelas bergiliran maupun mode lokal (Latihan, Challenge, VS).",
      "ifpNoteEn": "Runs in modern web browsers on Interactive Flat Panels (IFP), interactive whiteboards, and smartboards for turn-based classroom play and local modes (Practice, Challenge, VS)."
    },
    "accessibility": {
      "isFree": true,
      "requiresLogin": false,
      "accessNoteId": "Gratis diakses langsung melalui browser web tanpa instalasi aplikasi.",
      "limitationsId": [
        "Memerlukan koneksi internet dan browser web modern untuk memuat aplikasi permainan.",
        "Tidak menyediakan sistem rapor otomatis atau ekspor nilai langsung ke LMS.",
        "Memerlukan kamera perangkat (getUserMedia) untuk mode sensor gerak; akurasi deteksi dipengaruhi pencahayaan serta posisi tubuh (tersedia kontrol sentuh alternatif). Bukan alat asesmen kebugaran fisik formal."
      ],
      "accessNoteEn": "Free to access directly in a modern web browser with no app installation required.",
      "limitationsEn": [
        "Requires an internet connection and a modern web browser to load the web app.",
        "Does not include automated report cards or direct score export to an LMS.",
        "Requires a device camera (getUserMedia) for motion-tracking mode; detection accuracy depends on lighting and body positioning (alternative touch controls are available). Not a formal physical fitness assessment tool."
      ]
    },
    "seoTitle": "AI Basketball | Game Edukasi Interaktif | Papan Interaktif",
    "metaDescription": "Ayo aktif bergerak! Gunakan kamera perangkatmu untuk mendeteksi gerakan tubuh dan masukkan bola basket ke dalam ring secara virtual.",
    "keywords": [
      "game PJOK sensor kamera",
      "AI basketball edukasi",
      "basket motion arena",
      "game gerak aktif kelas IFP"
    ],
    "relatedProducts": [
      {
        "id": "doodle",
        "href": "/game/doodle",
        "label": "Doodle AI — Pengenalan Interaksi AI Gambar"
      },
      {
        "id": "traditional",
        "href": "/game/traditional",
        "label": "Lomba 17an — Aktivitas Budaya Kelas"
      },
      {
        "id": "helirescue",
        "href": "/game/helirescue",
        "label": "HELI RESCUE — Kuis PJOK & KKA"
      }
    ],
    "relatedArticles": [
      {
        "href": "/jurnal-guru/game-pjok-interaktif-menggunakan-ifp",
        "label": "Game PJOK Interaktif Menggunakan IFP"
      },
      {
        "href": "/jurnal-guru/aktivitas-pembelajaran-interaktif-menggunakan-ifp-di-kelas",
        "label": "Aktivitas Pembelajaran Interaktif di IFP"
      }
    ],
    "classroomApplication": {
      "id": "Cocok untuk pemanasan aktif PJOK di dalam ruangan, active brain break di depan IFP berkamera, dan diskusi singkat tentang cara kamera AI mengenali gerak tangan.",
      "en": "Ideal for indoor PE active warm-ups, structured classroom brain breaks in front of a camera-equipped interactive display, and brief class discussions about how camera-based AI detects hand movement."
    },
    "en": {
      "officialName": "AI Basketball",
      "shortDescription": "Get moving in class! Use your device camera for hand/body motion tracking or use touch controls to shoot virtual basketballs.",
      "fullDescription": "AI Basketball (titled Basket Motion Arena in the live web app) is a Physical Education (PJOK) educational game combining camera-based computer-vision motion tracking (MediaPipe) with alternative touch controls for active classroom movement breaks.",
      "subject": "Physical Education, Sports & Health (PJOK)",
      "gradeRange": "Elementary (SD), Middle School (SMP), High School (SMA)",
      "mechanics": "Students move their hands or bodies in front of the device camera to aim and shoot virtual basketballs—or switch to touch controls—across Practice, Challenge, and VS modes.",
      "howToPlay": [
        "Stand within view of the interactive display or device camera (or use touch controls).",
        "Follow the movement cues to aim and shoot the virtual basketball toward the hoop.",
        "Time your shooting motion with the on-screen arc target.",
        "Score as many successful shots as possible across Practice, Challenge, or VS rounds."
      ],
      "learningBenefits": [
        "Encourages active physical movement and classroom energizer breaks.",
        "Develops gross-motor coordination and movement timing.",
        "Offers an engaging camera-assisted sports experience with touch fallback."
      ],
      "learningObjectives": [
        "Promote active physical movement and classroom wellness breaks.",
        "Strengthen gross-motor coordination and movement timing accuracy.",
        "Deliver an interactive, accessible sports activity combining motion tracking and touch input."
      ],
      "seoTitle": "AI Basketball – Motion-Tracking & Touch PE Classroom Game | Papan Interaktif",
      "metaDescription": "Play AI Basketball (Basket Motion Arena) with camera motion detection and touch controls in Practice, Challenge, and VS modes on Papan Interaktif."
    },
    "verificationStatus": "VERIFIED",
    "evidenceReferences": [
      "App.tsx & all_games.json (catalog metadata, howToPlay, educationalBenefits)",
      "Live HTTP 200 probe (https://gamebasket.papaninteraktif.com/; html lang=\"id\")",
      "components/GameDetail.tsx (BATCH1_EDUCATIONAL_PROFILES verified notes)"
    ],
    "unresolvedQuestions": [
      "Konfirmasi bahwa pemrosesan kamera berjalan 100% lokal di browser tanpa perekaman video ke server."
    ],
    "enCanonicalUrl": "https://papaninteraktif.com/en/game/ai-basketball"
  },
  {
    "id": "mancing-kata",
    "slug": "/game/mancing-kata",
    "canonicalUrl": "https://papaninteraktif.com/game/mancing-kata",
    "officialName": "Mancing Kata",
    "alternateNames": [],
    "productKind": "VideoGame",
    "shortDescription": "Uji ketangkasanmu memancing huruf dan kata yang tersembunyi di dalam air.",
    "fullDescription": "Mancing Kata adalah permainan edukasi lintas mata pelajaran yang mengajak siswa memancing huruf, kata, atau jawaban yang tepat di air. Tidak terbatas pada Bahasa Indonesia, aplikasi live mencakup bank soal dari PAUD/TK, SD Fase A–C, hingga kategori SMP serta fitur input soal custom oleh guru.",
    "subject": "Multimapel PAUD–SMP (Bahasa Indonesia, Pendidikan Pancasila, Matematika Dasar, IPAS, PJOK, Seni Budaya, PAI, Bahasa Inggris)",
    "educationalLevel": "sd",
    "gradeRange": "SD, SMP, SMA",
    "learningObjectives": [
      "Meningkatkan penguasaan kosa kata dan ejaan.",
      "Melatih ketelitian visual dan fokus.",
      "Mengenalkan struktur bahasa secara interaktif."
    ],
    "mechanics": "Siswa membaca petunjuk atau soal di layar lalu mengarahkan kail pancing virtual untuk menangkap huruf atau jawaban yang tepat dalam mode SOLO, DUEL (2 pemain), dan TRIO, dilengkapi dukungan soal custom guru.",
    "howToPlay": [
      "Perhatikan kata target yang diminta di layar.",
      "Arahkan kail pancing virtual ke ikan yang membawa huruf yang tepat.",
      "Tangkap huruf secara berurutan agar membentuk kata.",
      "Hindari menangkap rintangan atau huruf yang salah."
    ],
    "learningBenefits": [
      "Meningkatkan penguasaan kosa kata dan ejaan.",
      "Melatih ketelitian visual dan fokus.",
      "Mengenalkan struktur bahasa secara interaktif."
    ],
    "gameModes": [
      "SOLO",
      "DUEL (2 Pemain)",
      "TRIO"
    ],
    "languageAvailability": {
      "portalLanguages": [
        "id",
        "en"
      ],
      "appInterfaceLanguages": [
        "Bahasa Indonesia"
      ],
      "schemaInLanguage": "id",
      "verifiedInterfaceNoteId": "Halaman portal dan antarmuka aplikasi live tersedia dalam Bahasa Indonesia.",
      "verifiedInterfaceNoteEn": "This portal product overview is available in English and Indonesian; the live in-game interface currently runs in Indonesian."
    },
    "deviceCompatibility": {
      "verifiedDevices": [
        "Interactive Flat Panel (IFP) / Smartboard",
        "Laptop & Desktop",
        "Tablet",
        "HP (Browser Web Modern)"
      ],
      "inputMethods": [
        "Layar sentuh (Touch)",
        "Mouse / Pointer"
      ],
      "ifpNoteId": "Dapat dijalankan melalui browser web modern di Interactive Flat Panel (IFP) dan smartboard untuk aktivitas kelas bergiliran maupun mode lokal (SOLO, DUEL (2 Pemain), TRIO).",
      "ifpNoteEn": "Runs in modern web browsers on Interactive Flat Panels (IFP), interactive whiteboards, and smartboards for turn-based classroom play and local modes (SOLO, DUEL 2 Players, TRIO)."
    },
    "accessibility": {
      "isFree": true,
      "requiresLogin": false,
      "accessNoteId": "Gratis diakses langsung melalui browser web tanpa instalasi aplikasi.",
      "limitationsId": [
        "Memerlukan koneksi internet dan browser web modern untuk memuat aplikasi permainan.",
        "Tidak menyediakan sistem rapor otomatis atau ekspor nilai langsung ke LMS."
      ],
      "accessNoteEn": "Free to access directly in a modern web browser with no app installation required.",
      "limitationsEn": [
        "Requires an internet connection and a modern web browser to load the web app.",
        "Does not include automated report cards or direct score export to an LMS."
      ]
    },
    "seoTitle": "Mancing Kata | Game Edukasi Interaktif | Papan Interaktif",
    "metaDescription": "Uji ketangkasanmu memancing huruf dan kata yang tersembunyi di dalam air.",
    "keywords": [
      "game mancing kata",
      "game edukasi lintas mapel",
      "game soal custom guru",
      "game literasi IFP"
    ],
    "relatedProducts": [
      {
        "id": "tarik-tambang",
        "href": "/game/tarik-tambang",
        "label": "TARIK TAMBANG — Kuis 9 Mapel SD–SMP"
      },
      {
        "id": "helirescue",
        "href": "/game/helirescue",
        "label": "HELI RESCUE — Kuis 13 Mapel SD–SMA"
      },
      {
        "id": "kata-gol",
        "href": "/game/kata-gol",
        "label": "KATA GOL! — Susun Kalimat Bahasa Indonesia"
      }
    ],
    "relatedArticles": [
      {
        "href": "/jurnal-guru/pembelajaran-bahasa-indonesia-interaktif-menggunakan-ifp",
        "label": "Pembelajaran Bahasa Indonesia Interaktif Menggunakan IFP"
      },
      {
        "href": "/jurnal-guru/pembelajaran-kolaboratif-menggunakan-ifp-di-kelas",
        "label": "Pembelajaran Kolaboratif Menggunakan IFP di Kelas"
      }
    ],
    "classroomApplication": {
      "id": "Cocok untuk kuis cepat lintas mapel, latihan kosakata bilingual, kompetisi tim 2–3 pemain di layar IFP, dan penyesuaian bank kata tematik sesuai materi harian guru.",
      "en": "Great for cross-curricular quick quizzes, bilingual vocabulary practice, 2–3 player classroom team competitions on an interactive board, and custom teacher-entered word banks aligned to daily lessons."
    },
    "en": {
      "officialName": "Mancing Kata",
      "shortDescription": "Test your reflexes by fishing letters, words, and cross-subject answers hidden underwater.",
      "fullDescription": "Mancing Kata is a cross-curricular educational fishing game challenging students to catch the right letters, words, or quiz answers underwater. Covering Pre-K/Kindergarten, Elementary (Phases A–C), and Middle School question banks plus custom teacher input, it supports SOLO, DUEL (2 Players), and TRIO modes.",
      "subject": "Cross-Curricular Pre-K–SMP (Indonesian, Civics, Basic Math, IPAS, PE, Arts, Islamic Education, English)",
      "gradeRange": "Elementary (SD), Middle School (SMP), High School (SMA)",
      "mechanics": "Students read prompts or questions on screen and steer the virtual fishing hook to catch matching letters or answers across SOLO, DUEL (2 Players), and TRIO modes, including custom teacher question support.",
      "howToPlay": [
        "Read the target word or subject prompt displayed on screen.",
        "Steer the virtual fishing hook toward fish carrying the right letters or answers.",
        "Catch target letters or answers in the correct sequence.",
        "Avoid obstacles and incorrect letters to build your score."
      ],
      "learningBenefits": [
        "Strengthens vocabulary, spelling, and cross-subject recall.",
        "Improves visual scanning, timing, and concentration.",
        "Supports custom teacher prompts alongside SOLO, DUEL, and TRIO classroom play."
      ],
      "learningObjectives": [
        "Expand vocabulary mastery, spelling accuracy, and multi-subject concept recall.",
        "Develop visual attention and hand-eye control.",
        "Reinforce language structure and academic comprehension interactively."
      ],
      "seoTitle": "Mancing Kata – Cross-Curricular Educational Word Fishing Game | Papan Interaktif",
      "metaDescription": "Play Mancing Kata, an interactive cross-subject word and quiz fishing game for Pre-K to Middle School with teacher custom prompts in SOLO, DUEL, and TRIO modes."
    },
    "verificationStatus": "VERIFIED",
    "evidenceReferences": [
      "App.tsx & all_games.json (catalog metadata, howToPlay, educationalBenefits)",
      "Live HTTP 200 probe (https://fishing.papaninteraktif.com/; html lang=\"id\")",
      "components/GameDetail.tsx (BATCH1_EDUCATIONAL_PROFILES verified notes)"
    ],
    "unresolvedQuestions": [
      "Konfirmasi rincian subtopik untuk kategori SMP (IPA, IPS, Informatika, Sejarah, Ekonomi) pada menu aplikasi live."
    ],
    "enCanonicalUrl": "https://papaninteraktif.com/en/game/mancing-kata"
  },
  {
    "id": "kancil",
    "slug": "/game/kancil",
    "canonicalUrl": "https://papaninteraktif.com/game/kancil",
    "officialName": "Jalan Kancil",
    "alternateNames": [
      "Jalan Pintar Kancil"
    ],
    "productKind": "VideoGame",
    "shortDescription": "Bantu Kancil mencari jalan keluar! Permainan teka-teki logika yang melatih otak untuk berpikir kritis dan menyusun strategi.",
    "fullDescription": "Jalan Kancil (berjudul Jalan Pintar Kancil pada aplikasi live) adalah permainan puzzle logika jalur yang melatih kemampuan berpikir komputasional, perencanaan urutan langkah, dan pemecahan masalah tanpa menuntut penulisan sintaks pemrograman.",
    "subject": "Umum",
    "educationalLevel": "sd",
    "gradeRange": "SD, SMP, SMA",
    "learningObjectives": [
      "Mengenalkan dasar-dasar pemikiran komputasional (coding).",
      "Melatih pemecahan masalah (problem solving) secara logis.",
      "Membangun kemampuan perencanaan dan prediksi."
    ],
    "mechanics": "Siswa mengamati peta rintangan lalu menyusun urutan langkah atau jalur yang tepat agar Kancil dapat mencapai tujuan dengan aman.",
    "howToPlay": [
      "Perhatikan peta labirin atau rintangan di layar.",
      "Rancang jalur pergerakan menggunakan blok-blok perintah arah.",
      "Susun algoritma (maju, belok kiri, belok kanan) agar Kancil mencapai tujuan.",
      "Jalankan program dan perbaiki jika Kancil menabrak rintangan."
    ],
    "learningBenefits": [
      "Mengenalkan dasar-dasar pemikiran komputasional (coding).",
      "Melatih pemecahan masalah (problem solving) secara logis.",
      "Membangun kemampuan perencanaan dan prediksi."
    ],
    "gameModes": [
      "SOLO",
      "DUEL",
      "SQUAD"
    ],
    "languageAvailability": {
      "portalLanguages": [
        "id",
        "en"
      ],
      "appInterfaceLanguages": [
        "Bahasa Indonesia"
      ],
      "schemaInLanguage": "id",
      "verifiedInterfaceNoteId": "Halaman portal dan antarmuka aplikasi live tersedia dalam Bahasa Indonesia.",
      "verifiedInterfaceNoteEn": "This portal product overview is available in English and Indonesian; the live in-game interface currently runs in Indonesian."
    },
    "deviceCompatibility": {
      "verifiedDevices": [
        "Interactive Flat Panel (IFP) / Smartboard",
        "Laptop & Desktop",
        "Tablet",
        "HP (Browser Web Modern)"
      ],
      "inputMethods": [
        "Layar sentuh (Touch)",
        "Mouse / Pointer",
        "Keyboard"
      ],
      "ifpNoteId": "Dapat dijalankan melalui browser web modern di Interactive Flat Panel (IFP) dan smartboard untuk aktivitas kelas bergiliran maupun mode lokal (SOLO, DUEL, SQUAD).",
      "ifpNoteEn": "Runs in modern web browsers on Interactive Flat Panels (IFP), interactive whiteboards, and smartboards for turn-based classroom play and local modes (SOLO, DUEL, SQUAD)."
    },
    "accessibility": {
      "isFree": true,
      "requiresLogin": false,
      "accessNoteId": "Gratis diakses langsung melalui browser web tanpa instalasi aplikasi.",
      "limitationsId": [
        "Memerlukan koneksi internet dan browser web modern untuk memuat aplikasi permainan.",
        "Tidak menyediakan sistem rapor otomatis atau ekspor nilai langsung ke LMS."
      ],
      "accessNoteEn": "Free to access directly in a modern web browser with no app installation required.",
      "limitationsEn": [
        "Requires an internet connection and a modern web browser to load the web app.",
        "Does not include automated report cards or direct score export to an LMS."
      ]
    },
    "seoTitle": "Jalan Kancil | Game Edukasi Interaktif | Papan Interaktif",
    "metaDescription": "Bantu Kancil mencari jalan keluar! Permainan teka-teki logika yang melatih otak untuk berpikir kritis dan menyusun strategi.",
    "keywords": [
      "game berpikir komputasional",
      "jalan pintar kancil",
      "puzzle logika jalur",
      "game logika anak sekolah"
    ],
    "relatedProducts": [
      {
        "id": "water-hero-junior",
        "href": "/game/water-hero-junior",
        "label": "WATER HERO JUNIOR — Puzzle Logika Alur Air"
      },
      {
        "id": "Petualangan Satu Garis",
        "href": "/game/Petualangan%20Satu%20Garis",
        "label": "Satu Garis — Puzzle Alur Garis"
      },
      {
        "id": "helirescue",
        "href": "/game/helirescue",
        "label": "HELI RESCUE — Kuis Informatika & KKA"
      }
    ],
    "relatedArticles": [
      {
        "href": "/jurnal-guru/game-koding-kecerdasan-artifisial-ifp",
        "label": "Game Koding & Kecerdasan Artifisial di IFP"
      }
    ],
    "en": {
      "officialName": "Jalan Kancil",
      "shortDescription": "Help Kancil find the way out! A visual path-logic puzzle game developing critical thinking and step-by-step planning.",
      "fullDescription": "Jalan Kancil (titled Jalan Pintar Kancil in the live app) is a visual path-planning logic puzzle that builds computational thinking, step sequencing, and problem-solving skills without requiring syntax coding.",
      "subject": "General / Computational Thinking",
      "gradeRange": "Elementary (SD), Middle School (SMP), High School (SMA)",
      "mechanics": "Students inspect obstacle mazes and arrange the exact sequence of directional steps to guide Kancil safely to the goal.",
      "howToPlay": [
        "Inspect the maze layout and obstacles shown on the board.",
        "Plan Kancil’s path using directional command blocks.",
        "Arrange the step sequence (forward, turn left, turn right) to reach the destination.",
        "Run your sequence and debug steps whenever Kancil hits an obstacle."
      ],
      "learningBenefits": [
        "Introduces foundational computational thinking and step sequencing.",
        "Strengthens logical problem solving and error-debugging habits.",
        "Develops spatial foresight and algorithmic prediction skills."
      ],
      "learningObjectives": [
        "Introduce foundational computational thinking concepts through directional sequencing.",
        "Build logical problem-solving and debugging abilities.",
        "Develop forward planning and spatial prediction skills."
      ],
      "seoTitle": "Jalan Kancil – Computational Thinking & Path Logic Puzzle | Papan Interaktif",
      "metaDescription": "Guide Kancil safely through logic mazes in Jalan Kancil! Build step-by-step computational thinking in SOLO, DUEL, and SQUAD modes on Papan Interaktif."
    },
    "verificationStatus": "VERIFIED",
    "evidenceReferences": [
      "App.tsx & all_games.json (catalog metadata, howToPlay, educationalBenefits)",
      "Live HTTP 200 probe (https://kancil-logic-puzzle-game.papaninteraktif.com/; html lang=\"id\")",
      "PR03E Phase 1C live inline HTML audit (kancil-logic-puzzle-game.papaninteraktif.com: SOLO/DUEL/SQUAD multiplayer modes, ID/EN prompts, keydown + touch/mouse)"
    ],
    "unresolvedQuestions": [],
    "enCanonicalUrl": "https://papaninteraktif.com/en/game/kancil"
  },
  {
    "id": "nusaboard",
    "slug": "/game/nusaboard",
    "canonicalUrl": "https://papaninteraktif.com/game/nusaboard",
    "enCanonicalUrl": "https://papaninteraktif.com/en/game/nusaboard",
    "officialName": "NusaBoard",
    "alternateNames": [
      "Merah Putih Board"
    ],
    "productKind": "LearningResource",
    "learningResourceType": {
      "id": "Papan tulis interaktif dan pemetaan pikiran",
      "en": "Interactive whiteboard and mind mapping tool"
    },
    "shortDescription": "Kanvas interaktif untuk menyusun ide, mind mapping, dan kolaborasi pemikiran secara visual.",
    "fullDescription": "NusaBoard (berjudul Merah Putih Board pada tab aplikasi live) adalah kanvas papan tulis interaktif dan mind mapping berbasis web gratis untuk siswa dan guru yang mendukung Mode Solo dan Mode Duel, catatan tempel, bentuk, koneksi node, penyimpanan lokal browser, serta ekspor ke PDF, PNG, dan file JSON.",
    "subject": "Umum",
    "educationalLevel": "general",
    "gradeRange": "SD, SMP, SMA",
    "learningObjectives": [
      "Meningkatkan kemampuan pengorganisasian ide dan informasi.",
      "Melatih kreativitas presentasi visual.",
      "Mendukung kerja sama tim dan kolaborasi ide secara real-time."
    ],
    "mechanics": "Guru dan siswa menyusun peta pikiran, catatan, bentuk, dan diskusi visual pada kanvas interaktif dengan Mode Solo atau Mode Duel, fitur pengelompokan/kunci objek, zoom/pan sentuh, serta ekspor dokumen ke PDF, PNG, dan JSON.",
    "howToPlay": [
      "Buka kanvas kosong interaktif NusaBoard.",
      "Tambahkan teks, bentuk, atau gambar untuk memulai diskusi.",
      "Tarik garis penghubung antar elemen untuk membuat peta pikiran (mind map).",
      "Gunakan bersama teman dalam sesi kolaborasi kelas."
    ],
    "learningBenefits": [
      "Meningkatkan kemampuan pengorganisasian ide dan informasi.",
      "Melatih kreativitas presentasi visual.",
      "Mendukung kerja sama tim dan kolaborasi ide secara real-time."
    ],
    "gameModes": [
      "Mode Solo",
      "Mode Duel"
    ],
    "languageAvailability": {
      "portalLanguages": [
        "id",
        "en"
      ],
      "appInterfaceLanguages": [
        "Bahasa Indonesia"
      ],
      "schemaInLanguage": "id",
      "verifiedInterfaceNoteId": "Antarmuka aplikasi live terverifikasi menggunakan Bahasa Indonesia (tidak terdapat tombol pengalih bahasa Inggris di dalam aplikasi).",
      "verifiedInterfaceNoteEn": "This overview page is in English; the live NusaBoard web canvas interface is verified Indonesian-only (no in-app English language toggle)."
    },
    "deviceCompatibility": {
      "verifiedDevices": [
        "Interactive Flat Panel (IFP) / Smartboard",
        "Laptop & Desktop",
        "Tablet",
        "HP (Browser Web Modern)"
      ],
      "inputMethods": [
        "Layar sentuh (Touch / Pinch-Zoom)",
        "Mouse / Pointer",
        "Keyboard"
      ],
      "ifpNoteId": "Dapat dijalankan melalui browser web modern di Interactive Flat Panel (IFP) dan smartboard dengan dukungan gestur sentuh/pinch-zoom, pintasan keyboard, Mode Solo, Mode Duel, serta ekspor PDF/PNG/JSON.",
      "ifpNoteEn": "Runs in modern web browsers on Interactive Flat Panels (IFP) and smartboards with touch/pinch-zoom gestures, keyboard shortcuts, Solo/Duel modes, and PDF/PNG/JSON export."
    },
    "accessibility": {
      "isFree": true,
      "requiresLogin": false,
      "accessNoteId": "Gratis diakses langsung melalui browser web tanpa instalasi aplikasi.",
      "accessNoteEn": "Free to access directly in a modern web browser with no installation required.",
      "limitationsId": [
        "Memerlukan koneksi internet dan browser web modern untuk memuat aplikasi permainan.",
        "Tidak menyediakan sistem rapor otomatis atau ekspor nilai langsung ke LMS."
      ],
      "limitationsEn": [
        "Requires an active internet connection and a modern web browser.",
        "Does not include automated gradebook exports or LMS score syncing.",
        "The live game interface is primarily in Indonesian; brief teacher facilitation is recommended for non-Indonesian classrooms."
      ]
    },
    "seoTitle": "NusaBoard | Game Edukasi Interaktif | Papan Interaktif",
    "metaDescription": "Kanvas interaktif untuk menyusun ide, mind mapping, dan kolaborasi pemikiran secara visual.",
    "keywords": [
      "papan tulis digital gratis",
      "mind mapping sekolah IFP",
      "nusaboard",
      "merah putih board"
    ],
    "relatedProducts": [
      {
        "id": "doodle",
        "href": "/game/doodle",
        "label": "Doodle AI — Menggambar & Tebak Interaktif"
      },
      {
        "id": "puzzle",
        "href": "/game/puzzle",
        "label": "Puzzle Gambar — Upload Materi Visual"
      }
    ],
    "relatedArticles": [
      {
        "href": "/jurnal-guru/pembelajaran-berbasis-visual-menggunakan-ifp",
        "label": "Pembelajaran Berbasis Visual Menggunakan IFP"
      },
      {
        "href": "/jurnal-guru/asesmen-formatif-menggunakan-ifp-di-kelas",
        "label": "Asesmen Formatif Menggunakan IFP di Kelas"
      }
    ],
    "en": {
      "officialName": "NusaBoard",
      "shortDescription": "Free browser-based interactive digital whiteboard and mind mapping tool (launched as Merah Putih Board) for classroom concept mapping.",
      "fullDescription": "NusaBoard (titled Merah Putih Board in the live application) is a free web-based digital whiteboard and mind mapping workspace designed to help teachers and students organize ideas, visualize lesson concepts, and build exit tickets on Interactive Flat Panels (IFP).",
      "subject": "General / Visual Thinking & Concept Mapping",
      "gradeRange": "Elementary, Middle, High School & Teachers",
      "mechanics": "Users create concept nodes, draw connections, and organize collaborative mind maps directly on a browser canvas.",
      "seoTitle": "NusaBoard | Interactive Educational Games | Papan Interaktif",
      "metaDescription": "Use NusaBoard (Merah Putih Board), a free browser-based digital whiteboard and mind mapping learning resource for Interactive Flat Panels.",
      "howToPlay": [
        "Open the interactive NusaBoard canvas in a modern browser and choose Solo Mode or Duel Mode.",
        "Add notes, text, shapes, or visual cards onto the shared board to start a classroom discussion.",
        "Connect related items with lines to organize brainstorming sessions and mind maps.",
        "Pan, zoom, and rearrange concepts using touch, pinch-zoom, mouse, or keyboard controls."
      ],
      "learningObjectives": [
        "Organize ideas, concepts, and classroom brainstorming visually through mind mapping.",
        "Support clear visual presentations and structured group discussions on Interactive Flat Panels.",
        "Encourage collaborative visual thinking in Solo Mode and Duel Mode."
      ],
      "learningBenefits": [
        "Organize ideas, concepts, and classroom brainstorming visually through mind mapping.",
        "Support clear visual presentations and structured group discussions on Interactive Flat Panels.",
        "Encourage collaborative visual thinking in Solo Mode and Duel Mode."
      ]
    },
    "verificationStatus": "PENDING_OWNER_CONFIRMATION",
    "evidenceReferences": [
      "App.tsx & all_games.json (catalog metadata, howToPlay, educationalBenefits)",
      "Live HTTP 200 probe (https://nusa.papaninteraktif.com/; html lang=\"id\")",
      "PR03E Phase 1B live JS bundle audit (nusa.papaninteraktif.com: Mode Solo & Mode Duel, PDF via jsPDF, PNG via html2canvas, JSON save/export, touch/pinch + keyboard shortcuts, Indonesian-only UI, localStorage nusaBoardFlow vs title Merah Putih Board)",
      "PR03E Phase 1C naming & pointer audit (portal & localStorage nusaBoardFlow use NusaBoard while live <title> uses Merah Putih Board; standard touch/pinch/mouse events verified without physical IFP multi-pen hardware evidence)"
    ],
    "unresolvedQuestions": [
      "Keputusan penamaan merek pemilik: penyelarasan nama resmi antara portal/storage (NusaBoard) dan judul tab aplikasi live (Merah Putih Board).",
      "Verifikasi perangkat keras multi-pen simultan pada panel IFP fisik (tidak diklaim tanpa uji perangkat)."
    ]
  },
  {
    "id": "jagoan-kata",
    "slug": "/game/jagoan-kata",
    "canonicalUrl": "https://papaninteraktif.com/game/jagoan-kata",
    "officialName": "Jagoan Kata",
    "alternateNames": [],
    "productKind": "VideoGame",
    "shortDescription": "Perkaya kosa kata dan kemampuan bahasamu! Rangkai huruf menjadi kata bermakna dalam tantangan literasi yang seru.",
    "fullDescription": "Jagoan Kata adalah game edukasi membaca, suku kata, dan penyusunan kosakata Bahasa Indonesia yang mencakup bank materi berjenjang untuk TK, SD (Fase A Kelas 1–2, Fase B Kelas 3–4, Fase C Kelas 5–6), hingga SMP (Fase D Kelas 7–9) dalam mode SOLO, DUEL 2 pemain, dan SQUAD 4 pemain dengan fitur suara ejaan otomatis (TTS).",
    "subject": "Bahasa Indonesia",
    "educationalLevel": "sd",
    "gradeRange": "TK, SD (Fase A–C / Kelas 1–6), SMP (Fase D / Kelas 7–9)",
    "learningObjectives": [
      "Memperkaya perbendaharaan kosa kata Bahasa Indonesia.",
      "Melatih kemampuan anagram dan pemrosesan bahasa.",
      "Meningkatkan kemampuan mengeja kata dengan benar."
    ],
    "mechanics": "Siswa memilih jenjang (TK, SD Fase A–C, atau SMP Fase D) dan mode SOLO, DUEL, atau SQUAD, lalu merangkai huruf dan suku kata menjadi kata baku dengan bantuan audio pelafalan dan ejaan (Web Speech API id-ID).",
    "howToPlay": [
      "Lihat serangkaian huruf acak yang diberikan.",
      "Geser dan rangkai huruf-huruf tersebut menjadi sebuah kata baku.",
      "Temukan sebanyak mungkin kombinasi kata tersembunyi.",
      "Selesaikan teka-teki sebelum waktu habis."
    ],
    "learningBenefits": [
      "Memperkaya perbendaharaan kosa kata Bahasa Indonesia.",
      "Melatih kemampuan anagram dan pemrosesan bahasa.",
      "Meningkatkan kemampuan mengeja kata dengan benar."
    ],
    "gameModes": [
      "SOLO",
      "DUEL (2 Pemain)",
      "SQUAD (4 Pemain)"
    ],
    "languageAvailability": {
      "portalLanguages": [
        "id",
        "en"
      ],
      "appInterfaceLanguages": [
        "Bahasa Indonesia"
      ],
      "schemaInLanguage": "id",
      "verifiedInterfaceNoteId": "Halaman portal dan antarmuka aplikasi live tersedia dalam Bahasa Indonesia.",
      "verifiedInterfaceNoteEn": "This portal product overview is available in English and Indonesian; the live in-game interface currently runs in Indonesian."
    },
    "deviceCompatibility": {
      "verifiedDevices": [
        "Interactive Flat Panel (IFP) / Smartboard",
        "Laptop & Desktop",
        "Tablet",
        "HP (Browser Web Modern)"
      ],
      "inputMethods": [
        "Layar sentuh (Touch)",
        "Mouse / Pointer",
        "Keyboard"
      ],
      "ifpNoteId": "Dapat dijalankan melalui browser web modern di Interactive Flat Panel (IFP) dan smartboard untuk aktivitas kelas bergiliran maupun mode lokal (SOLO, DUEL 2 Pemain, SQUAD 4 Pemain).",
      "ifpNoteEn": "Runs in modern web browsers on Interactive Flat Panels (IFP), interactive whiteboards, and smartboards for turn-based classroom play and local modes (SOLO, DUEL 2 Players, SQUAD 4 Players)."
    },
    "accessibility": {
      "isFree": true,
      "requiresLogin": false,
      "accessNoteId": "Gratis diakses langsung melalui browser web tanpa instalasi aplikasi.",
      "limitationsId": [
        "Memerlukan koneksi internet dan browser web modern untuk memuat aplikasi permainan.",
        "Tidak menyediakan sistem rapor otomatis atau ekspor nilai langsung ke LMS."
      ],
      "accessNoteEn": "Free to access directly in a modern web browser with no app installation required.",
      "limitationsEn": [
        "Requires an internet connection and a modern web browser to load the web app.",
        "Does not include automated report cards or direct score export to an LMS."
      ]
    },
    "seoTitle": "Jagoan Kata | Game Edukasi Interaktif | Papan Interaktif",
    "metaDescription": "Perkaya kosa kata dan kemampuan bahasamu! Rangkai huruf menjadi kata bermakna dalam tantangan literasi yang seru.",
    "keywords": [
      "game belajar membaca",
      "game suku kata bahasa indonesia",
      "jagoan kata",
      "literasi dasar sekolah"
    ],
    "relatedProducts": [
      {
        "id": "kata-gol",
        "href": "/game/kata-gol",
        "label": "KATA GOL! — Susun Kalimat Bahasa Indonesia"
      },
      {
        "id": "mancing-kata",
        "href": "/game/mancing-kata",
        "label": "Mancing Kata — Literasi & Lintas Mapel"
      },
      {
        "id": "Jalur Huruf",
        "href": "/game/Jalur%20Huruf",
        "label": "Jalur Huruf — Latihan Tracing Alfabet"
      }
    ],
    "relatedArticles": [
      {
        "href": "/jurnal-guru/aktivitas-bahasa-indonesia-interaktif-menggunakan-ifp-di-kelas",
        "label": "Aktivitas Bahasa Indonesia Interaktif di IFP"
      }
    ],
    "en": {
      "officialName": "Jagoan Kata",
      "shortDescription": "Expand your Indonesian vocabulary and spelling! Arrange letter tiles into standard words in an interactive literacy arena.",
      "fullDescription": "Jagoan Kata is a tiered Indonesian reading, syllable, and word-building game covering Kindergarten (TK), Elementary (Phase A Grades 1–2, Phase B Grades 3–4, Phase C Grades 5–6), and Middle School (Phase D Grades 7–9) across SOLO, DUEL (2 Players), and SQUAD (4 Players) modes with built-in pronunciation and spelling audio (TTS).",
      "subject": "Indonesian Language",
      "gradeRange": "Kindergarten (TK), Elementary (Phases A–C / Grades 1–6), Middle School (Phase D / Grades 7–9)",
      "mechanics": "Students pick a tier (TK, SD Phases A–C, or SMP Phase D) and mode (SOLO, DUEL, or SQUAD), then arrange scrambled letters and syllables into standard Indonesian words supported by Indonesian Web Speech pronunciation.",
      "howToPlay": [
        "Examine the scrambled letter or syllable tiles displayed on screen.",
        "Drag and arrange the tiles to form a valid standard Indonesian word.",
        "Discover as many valid target words as possible.",
        "Complete word puzzles accurately before the timer runs out."
      ],
      "learningBenefits": [
        "Enriches Indonesian vocabulary across tiered TK through SMP Phase D banks.",
        "Builds syllable awareness, anagram reasoning, and language fluency.",
        "Improves accurate Indonesian spelling supported by spoken audio feedback."
      ],
      "learningObjectives": [
        "Expand Indonesian vocabulary across Kindergarten, Elementary, and Middle School tiers.",
        "Strengthen anagram solving, syllable assembly, and linguistic processing.",
        "Improve correct word spelling with automated Indonesian TTS reinforcement."
      ],
      "seoTitle": "Jagoan Kata – Tiered Indonesian Word-Building Game | Papan Interaktif",
      "metaDescription": "Play Jagoan Kata, a tiered Indonesian syllable and word-building game (TK to Grade 9) with audio spelling and SOLO, DUEL, and SQUAD modes."
    },
    "verificationStatus": "VERIFIED",
    "evidenceReferences": [
      "App.tsx & all_games.json (catalog metadata, howToPlay, educationalBenefits)",
      "Live HTTP 200 probe (https://literasi.papaninteraktif.com/; html lang=\"id\")",
      "PR03E Phase 1B live JS bundle audit (literasi.papaninteraktif.com: SOLO/DUEL/SQUAD modes, TK + SD Fase A-C + SMP Fase D pools, window.speechSynthesis id-ID letter-by-letter spelling & word TTS, keydown support)"
    ],
    "unresolvedQuestions": [],
    "enCanonicalUrl": "https://papaninteraktif.com/en/game/jagoan-kata"
  },
  {
    "id": "geo-squad",
    "slug": "/game/geo-squad",
    "canonicalUrl": "https://papaninteraktif.com/game/geo-squad",
    "officialName": "Geo Squad",
    "alternateNames": [],
    "productKind": "VideoGame",
    "shortDescription": "Mari mengenal berbagai macam bentuk geometri dan bangun datar bersama pasukan Geo Squad.",
    "fullDescription": "Geo Squad adalah game edukasi geometri dan puzzle bangun datar untuk anak PAUD/TK dan siswa SD yang menghadirkan 12 tantangan membentuk bangun berdasarkan target Luas (Area) dan Keliling (Perimeter) dalam mode SOLO, DUEL, dan SQUAD 4 pemain.",
    "subject": "Matematika",
    "educationalLevel": "sd",
    "gradeRange": "PAUD/TK, SD",
    "learningObjectives": [
      "Mengenalkan konsep geometri dasar secara visual.",
      "Melatih kemampuan klasifikasi dan pencocokan bentuk.",
      "Meningkatkan pemahaman tentang sifat-sifat bangun datar."
    ],
    "mechanics": "Siswa menyusun kotak-kotak bangun datar pada grid hingga nilai Luas (Area) dan Keliling (Perimeter) cocok dengan target pada 12 level tantangan dalam mode SOLO, DUEL, dan SQUAD (4 pemain).",
    "howToPlay": [
      "Perhatikan properti bangun datar atau ruang yang diminta (contoh: cari yang memiliki 4 sisi).",
      "Pilih karakter Geo Squad yang merepresentasikan bentuk yang tepat.",
      "Pasangkan bentuk dengan bayangan atau slot yang sesuai.",
      "Selesaikan level untuk mempelajari karakteristik bangun geometri baru."
    ],
    "learningBenefits": [
      "Mengenalkan konsep geometri dasar secara visual.",
      "Melatih kemampuan klasifikasi dan pencocokan bentuk.",
      "Meningkatkan pemahaman tentang sifat-sifat bangun datar."
    ],
    "gameModes": [
      "SOLO",
      "DUEL",
      "SQUAD (4 Pemain)"
    ],
    "languageAvailability": {
      "portalLanguages": [
        "id",
        "en"
      ],
      "appInterfaceLanguages": [
        "Bahasa Indonesia"
      ],
      "schemaInLanguage": "id",
      "verifiedInterfaceNoteId": "Halaman portal dan antarmuka aplikasi live tersedia dalam Bahasa Indonesia.",
      "verifiedInterfaceNoteEn": "This portal product overview is available in English and Indonesian; the live in-game interface currently runs in Indonesian."
    },
    "deviceCompatibility": {
      "verifiedDevices": [
        "Interactive Flat Panel (IFP) / Smartboard",
        "Laptop & Desktop",
        "Tablet",
        "HP (Browser Web Modern)"
      ],
      "inputMethods": [
        "Layar sentuh (Touch)",
        "Mouse / Pointer",
        "Keyboard"
      ],
      "ifpNoteId": "Dapat dijalankan melalui browser web modern di Interactive Flat Panel (IFP) dan smartboard untuk aktivitas kelas bergiliran maupun mode lokal (SOLO, DUEL, SQUAD 4 Pemain).",
      "ifpNoteEn": "Runs in modern web browsers on Interactive Flat Panels (IFP), interactive whiteboards, and smartboards for turn-based classroom play and local modes (SOLO, DUEL, SQUAD 4 Players)."
    },
    "accessibility": {
      "isFree": true,
      "requiresLogin": false,
      "accessNoteId": "Gratis diakses langsung melalui browser web tanpa instalasi aplikasi.",
      "limitationsId": [
        "Memerlukan koneksi internet dan browser web modern untuk memuat aplikasi permainan.",
        "Tidak menyediakan sistem rapor otomatis atau ekspor nilai langsung ke LMS."
      ],
      "accessNoteEn": "Free to access directly in a modern web browser with no app installation required.",
      "limitationsEn": [
        "Requires an internet connection and a modern web browser to load the web app.",
        "Does not include automated report cards or direct score export to an LMS."
      ]
    },
    "seoTitle": "Geo Squad | Game Edukasi Interaktif | Papan Interaktif",
    "metaDescription": "Mari mengenal berbagai macam bentuk geometri dan bangun datar bersama pasukan Geo Squad.",
    "keywords": [
      "game geometri bangun datar",
      "geo squad matematika",
      "belajar bangun datar interaktif",
      "puzzle bentuk geometri"
    ],
    "relatedProducts": [
      {
        "id": "ruang-io",
        "href": "/game/ruang-io",
        "label": "Ruang.io — Eksplorasi Bangun Ruang 3D"
      },
      {
        "id": "wonder-math-arena",
        "href": "/game/wonder-math-arena",
        "label": "Wonder Math Arena — Numerasi & Geometri SD"
      },
      {
        "id": "cocok-logi",
        "href": "/game/cocok-logi",
        "label": "Cocok Logi — Puzzle Bentuk & Pola Anak"
      }
    ],
    "relatedArticles": [
      {
        "href": "/jurnal-guru/pembelajaran-matematika-interaktif-menggunakan-ifp",
        "label": "Pembelajaran Matematika Interaktif Menggunakan IFP"
      }
    ],
    "en": {
      "officialName": "Geo Squad",
      "shortDescription": "Explore 2D geometric shapes and properties with Geo Squad through interactive identification, comparison, and matching challenges.",
      "fullDescription": "Geo Squad (titled Geo Squad – Petualangan Bangun Datar in the live app) is an interactive geometry adventure helping Pre-K, Kindergarten, and Elementary students learn polygons and 2D properties—covering triangles, squares, rectangles, circles, trapezoids, parallelograms, rhombuses, kites, pentagons, and hexagons—across SOLO, DUEL, and SQUAD (4 Players) modes.",
      "subject": "Mathematics",
      "gradeRange": "Early Childhood (Pre-K/TK), Elementary (SD)",
      "mechanics": "Students select play mode (SOLO, DUEL, or SQUAD 4 Players), observe geometric shape attributes (sides, corners, or properties), and match or select the right 2D shape.",
      "howToPlay": [
        "Read the prompt asking for a specific 2D shape or property (such as a 4-sided shape).",
        "Identify the Geo Squad character or card representing that geometry figure.",
        "Match the shape to the requested shadow, slot, or target.",
        "Clear levels progressively to explore new polygon properties."
      ],
      "learningBenefits": [
        "Introduces core 2D geometric shapes and properties visually.",
        "Develops shape classification, visual discrimination, and attribute matching.",
        "Strengthens early geometry vocabulary in solo or group play."
      ],
      "learningObjectives": [
        "Introduce foundational 2D geometry concepts visually.",
        "Build shape classification and property-matching skills.",
        "Deepen understanding of sides, vertices, and polygon characteristics."
      ],
      "seoTitle": "Geo Squad – Interactive 2D Geometry Learning Game | Papan Interaktif",
      "metaDescription": "Learn 2D geometric shapes and polygon properties with Geo Squad in SOLO, DUEL, and SQUAD (4 Players) modes on Papan Interaktif."
    },
    "verificationStatus": "VERIFIED",
    "evidenceReferences": [
      "App.tsx & all_games.json (catalog metadata, howToPlay, educationalBenefits)",
      "Live HTTP 200 probe (https://geo.papaninteraktif.com/; html lang=\"id\")",
      "PR03E Phase 1B live JS bundle audit (geo.papaninteraktif.com: SOLO/DUEL/SQUAD enum, 12 targetArea & targetPerimeter levels, PAUD/TK & SD target copy, keydown/touch handlers)"
    ],
    "unresolvedQuestions": [],
    "enCanonicalUrl": "https://papaninteraktif.com/en/game/geo-squad"
  },
  {
    "id": "ruang-io",
    "slug": "/game/ruang-io",
    "canonicalUrl": "https://papaninteraktif.com/game/ruang-io",
    "officialName": "Ruang.io",
    "alternateNames": [
      "Ruang IO"
    ],
    "productKind": "VideoGame",
    "shortDescription": "Eksplorasi konsep bangun ruang tiga dimensi secara interaktif. Putar dan lihat objek dari berbagai sudut pandang.",
    "fullDescription": "Ruang.io adalah media eksplorasi bangun ruang 3D interaktif berbasis WebGL/Three.js untuk siswa SD, SMP, dan SMA yang mencakup 7 bangun ruang (Kubus, Balok, Tabung, Kerucut, Bola, Prisma, dan Limas) beserta mode pembelajaran, simulasi, puzzle, duel, lembar kerja, cerita, dan Mode Guru.",
    "subject": "Matematika",
    "educationalLevel": "sd",
    "gradeRange": "SD, SMP, SMA",
    "learningObjectives": [
      "Meningkatkan kemampuan spasial dan visualisasi 3D.",
      "Membantu pemahaman konsep jaring-jaring bangun ruang.",
      "Mempermudah abstraksi materi matematika geometri."
    ],
    "mechanics": "Siswa memutar dan membuka jaring-jaring 7 bangun ruang 3D (Kubus, Balok, Tabung, Kerucut, Bola, Prisma, Limas) serta menyelesaikan aktivitas interaktif pada mode Lesson, Simulation, Action, Puzzle, Duel, Worksheet, Story, dan Mode Guru.",
    "howToPlay": [
      "Pilih objek bangun ruang 3D yang ingin dieksplorasi.",
      "Gunakan jari untuk memutar objek ke segala arah (360 derajat).",
      "Perhatikan jumlah sisi, rusuk, dan titik sudut dari objek tersebut.",
      "Buka jaring-jaring bangun ruang untuk melihat struktur datarnya."
    ],
    "learningBenefits": [
      "Meningkatkan kemampuan spasial dan visualisasi 3D.",
      "Membantu pemahaman konsep jaring-jaring bangun ruang.",
      "Mempermudah abstraksi materi matematika geometri."
    ],
    "gameModes": [
      "LESSON",
      "SIMULATION",
      "GAME ACTION",
      "GAME PUZZLE",
      "GAME DUEL",
      "WORKSHEET",
      "STORY",
      "Mode Guru"
    ],
    "languageAvailability": {
      "portalLanguages": [
        "id",
        "en"
      ],
      "appInterfaceLanguages": [
        "Bahasa Indonesia"
      ],
      "schemaInLanguage": "id",
      "verifiedInterfaceNoteId": "Halaman portal dan antarmuka aplikasi live tersedia dalam Bahasa Indonesia.",
      "verifiedInterfaceNoteEn": "This portal product overview is available in English and Indonesian; the live in-game interface currently runs in Indonesian."
    },
    "deviceCompatibility": {
      "verifiedDevices": [
        "Interactive Flat Panel (IFP) / Smartboard",
        "Laptop & Desktop",
        "Tablet",
        "HP (Browser Web Modern)"
      ],
      "inputMethods": [
        "Layar sentuh (Touch)",
        "Mouse / Pointer",
        "Keyboard"
      ],
      "ifpNoteId": "Dapat dijalankan melalui browser web modern berdukungan WebGL di Interactive Flat Panel (IFP) dan smartboard untuk eksplorasi 3D, Mode Guru, serta mode duel/aktivitas kelas.",
      "ifpNoteEn": "Runs in WebGL-capable modern web browsers on Interactive Flat Panels (IFP), interactive whiteboards, and smartboards for 3D exploration, Teacher Mode, and classroom duel activities."
    },
    "accessibility": {
      "isFree": true,
      "requiresLogin": false,
      "accessNoteId": "Gratis diakses langsung melalui browser web tanpa instalasi aplikasi.",
      "limitationsId": [
        "Memerlukan koneksi internet dan browser web modern untuk memuat aplikasi permainan.",
        "Tidak menyediakan sistem rapor otomatis atau ekspor nilai langsung ke LMS.",
        "Memerlukan dukungan WebGL pada browser perangkat/IFP untuk merender objek bangun ruang 3D."
      ],
      "accessNoteEn": "Free to access directly in a modern web browser with no app installation required.",
      "limitationsEn": [
        "Requires an internet connection and a modern web browser to load the web app.",
        "Does not include automated report cards or direct score export to an LMS.",
        "Requires WebGL support in the device or interactive display browser to render 3D geometric solids."
      ]
    },
    "seoTitle": "Ruang.io | Game Edukasi Interaktif | Papan Interaktif",
    "metaDescription": "Eksplorasi konsep bangun ruang tiga dimensi secara interaktif. Putar dan lihat objek dari berbagai sudut pandang.",
    "keywords": [
      "game bangun ruang 3D",
      "ruang io matematika",
      "jaring-jaring bangun ruang interaktif",
      "geometri spasial IFP"
    ],
    "relatedProducts": [
      {
        "id": "geo-squad",
        "href": "/game/geo-squad",
        "label": "Geo Squad — Puzzle Bangun Datar"
      },
      {
        "id": "math-domino-arena",
        "href": "/game/math-domino-arena",
        "label": "Math Domino Arena — Domino Geometri & Numerasi"
      },
      {
        "id": "wonder-math-arena",
        "href": "/game/wonder-math-arena",
        "label": "Wonder Math Arena — Numerasi SD"
      }
    ],
    "relatedArticles": [
      {
        "href": "/jurnal-guru/pembelajaran-matematika-interaktif-menggunakan-ifp",
        "label": "Pembelajaran Matematika Interaktif Menggunakan IFP"
      }
    ],
    "en": {
      "officialName": "Ruang.io",
      "shortDescription": "Explore 3D geometric solids interactively! Rotate objects 360 degrees, inspect faces/edges/vertices, and unfold 3D nets.",
      "fullDescription": "Ruang.io is an interactive WebGL/Three.js 3D geometry exploration app for Elementary, Middle, and High School students covering 7 core 3D solids (Cube, Rectangular Prism, Cylinder, Cone, Sphere, Prism, and Pyramid) across Lesson, Simulation, Game Action, Game Puzzle, Game Duel, Worksheet, Story, and Teacher Mode.",
      "subject": "Mathematics",
      "gradeRange": "Elementary (SD), Middle School (SMP), High School (SMA)",
      "mechanics": "Students rotate and unfold nets of 7 3D solids (Cube, Rectangular Prism, Cylinder, Cone, Sphere, Prism, Pyramid) and complete interactive tasks across Lesson, Simulation, Action, Puzzle, Duel, Worksheet, Story, and Teacher Mode.",
      "howToPlay": [
        "Choose one of the 7 3D solid shapes to inspect.",
        "Use touch or mouse drag to rotate the 3D solid 360 degrees.",
        "Count and observe its faces, edges, and vertices.",
        "Open the 3D net view to see how flat 2D faces fold into the 3D solid."
      ],
      "learningBenefits": [
        "Strengthens 3D spatial visualization and mental rotation skills.",
        "Clarifies how 2D nets fold into 3D geometric solids.",
        "Makes abstract geometry concepts concrete across guided and game modes."
      ],
      "learningObjectives": [
        "Improve spatial reasoning and 3D geometric visualization.",
        "Support understanding of 3D solid nets and structural components.",
        "Bridge abstract solid geometry concepts through hands-on interactive exploration."
      ],
      "seoTitle": "Ruang.io – Interactive 3D Geometry & Nets Explorer | Papan Interaktif",
      "metaDescription": "Explore 7 3D geometric solids, rotate models 360°, and unfold 3D nets in Ruang.io across Lesson, Simulation, Puzzle, Duel, Worksheet, and Teacher modes."
    },
    "verificationStatus": "VERIFIED",
    "evidenceReferences": [
      "App.tsx & all_games.json (catalog metadata, howToPlay, educationalBenefits)",
      "Live HTTP 200 probe (https://gabung.papaninteraktif.com/; html lang=\"id\")",
      "PR03E Phase 1C live JS bundle audit (gabung.papaninteraktif.com: Three.js/WebGL 3D engine, all 7 solids Kubus/Balok/Tabung/Kerucut/Bola/Prisma/Limas, LESSON/SIMULATION/GAME_ACTION/GAME_PUZZLE/GAME_DUEL/WORKSHEET/STORY/Mode Guru, TTS, keyboard)"
    ],
    "unresolvedQuestions": [],
    "enCanonicalUrl": "https://papaninteraktif.com/en/game/ruang-io"
  },
  {
    "id": "adu-tarik-dino",
    "slug": "/game/adu-tarik-dino",
    "canonicalUrl": "https://papaninteraktif.com/game/adu-tarik-dino",
    "enCanonicalUrl": "https://papaninteraktif.com/en/game/adu-tarik-dino",
    "officialName": "Tarik Dino",
    "alternateNames": [
      "Adu Tarik Dino"
    ],
    "productKind": "VideoGame",
    "shortDescription": "Permainan tarik tambang seru bertema Dinosaurus untuk mengenalkan konsep perbandingan ukuran dan kekuatan dasar.",
    "fullDescription": "Tarik Dino (berjudul Adu Tarik Dino pada aplikasi live) adalah permainan edukasi interaktif untuk anak PAUD dan SD yang mengenalkan perbandingan ukuran, kekuatan dasar, dan kerja sama sportif melalui duel layar terbagi (split-screen).",
    "subject": "Motorik, Perbandingan & Kolaborasi Kelas",
    "educationalLevel": "paud",
    "gradeRange": "PAUD, SD",
    "learningObjectives": [
      "Melatih kecepatan pemrosesan informasi matematika.",
      "Membangun sportivitas melalui kompetisi yang sehat.",
      "Meningkatkan pemahaman konsep lebih besar dan lebih kecil."
    ],
    "mechanics": "Dua pemain bermain berdampingan dalam mode layar terbagi (DUEL split-screen), merespons tantangan perbandingan atau hitungan ringan untuk menarik dinosaurus ke sisi timnya.",
    "howToPlay": [
      "Bermain berdua dalam mode layar terbagi (split-screen).",
      "Perhatikan soal perbandingan atau perhitungan matematika yang muncul.",
      "Pilih jawaban benar lebih cepat dari lawanmu.",
      "Tarik tali ke arah dinosaurusmu untuk setiap jawaban yang benar."
    ],
    "learningBenefits": [
      "Melatih kecepatan pemrosesan informasi matematika.",
      "Membangun sportivitas melalui kompetisi yang sehat.",
      "Meningkatkan pemahaman konsep lebih besar dan lebih kecil."
    ],
    "gameModes": [
      "DUEL",
      "SQUAD"
    ],
    "languageAvailability": {
      "portalLanguages": [
        "id",
        "en"
      ],
      "appInterfaceLanguages": [
        "Bahasa Indonesia"
      ],
      "schemaInLanguage": "id",
      "verifiedInterfaceNoteId": "Halaman portal dan antarmuka aplikasi live tersedia dalam Bahasa Indonesia.",
      "verifiedInterfaceNoteEn": "This overview page is in English; the live Dino Tug-of-War web app interface is verified Indonesian-only (no in-app English language toggle)."
    },
    "deviceCompatibility": {
      "verifiedDevices": [
        "Interactive Flat Panel (IFP) / Smartboard",
        "Laptop & Desktop",
        "Tablet",
        "HP (Browser Web Modern)"
      ],
      "inputMethods": [
        "Layar sentuh (Touch)",
        "Mouse / Pointer",
        "Keyboard"
      ],
      "ifpNoteId": "Mendukung interaksi multi-pointer layar sentuh pada Interactive Flat Panel (IFP) dan smartboard untuk mode lokal DUEL dan SQUAD.",
      "ifpNoteEn": "Supports multi-pointer touchscreen interaction on Interactive Flat Panels (IFP) and smartboards for local DUEL and SQUAD modes."
    },
    "accessibility": {
      "isFree": true,
      "requiresLogin": false,
      "accessNoteId": "Gratis diakses langsung melalui browser web tanpa instalasi aplikasi.",
      "accessNoteEn": "Free to access directly in a modern web browser with no installation required.",
      "limitationsId": [
        "Memerlukan koneksi internet dan browser web modern untuk memuat aplikasi permainan.",
        "Tidak menyediakan sistem rapor otomatis atau ekspor nilai langsung ke LMS."
      ],
      "limitationsEn": [
        "Requires an active internet connection and a modern web browser.",
        "Does not include automated gradebook exports or LMS score syncing.",
        "The live game interface is primarily in Indonesian; brief teacher facilitation is recommended for non-Indonesian classrooms."
      ]
    },
    "seoTitle": "Tarik Dino | Game Edukasi Interaktif | Papan Interaktif",
    "metaDescription": "Permainan tarik tambang seru bertema Dinosaurus untuk mengenalkan konsep perbandingan ukuran dan kekuatan dasar.",
    "keywords": [
      "game adu tarik dino",
      "game PAUD split screen",
      "game edukasi anak IFP",
      "tarik dino papan interaktif"
    ],
    "relatedProducts": [
      {
        "id": "tarik-tambang",
        "href": "/game/tarik-tambang",
        "label": "TARIK TAMBANG — Kuis Multimapel SD–SMP"
      },
      {
        "id": "chicken-race-junior",
        "href": "/game/chicken-race-junior",
        "label": "CHICKEN RACE JUNIOR — Balap Edukasi Anak"
      },
      {
        "id": "junior-race-academy",
        "href": "/game/junior-race-academy",
        "label": "JUNIOR RACE ACADEMY — Balap Matematika & Kata"
      }
    ],
    "relatedArticles": [
      {
        "href": "/jurnal-guru/pembelajaran-kolaboratif-menggunakan-ifp-di-kelas",
        "label": "Pembelajaran Kolaboratif Menggunakan IFP di Kelas"
      }
    ],
    "en": {
      "officialName": "Dino Tug-of-War (Tarik Dino)",
      "shortDescription": "Early-childhood split-screen classroom tug-of-war game introducing comparison concepts and friendly teamwork.",
      "fullDescription": "Dino Tug-of-War (Adu Tarik Dino) is an early-elementary and preschool interactive game using a local split-screen tug-of-war format to practice quick visual comparison, basic numeracy, and cooperative turn-taking on classroom touchscreens.",
      "subject": "Early Comparison, Motor Coordination & Classroom Teamwork",
      "gradeRange": "Early Childhood (PAUD/TK) & Elementary (SD)",
      "mechanics": "Two players compete side by side on a split screen, tapping answers to pull the rope toward their dino side.",
      "seoTitle": "Dino Tug-of-War | Interactive Educational Games | Papan Interaktif",
      "metaDescription": "Play Dino Tug-of-War (Adu Tarik Dino), a free split-screen early-childhood classroom game for Interactive Flat Panels on Papan Interaktif.",
      "howToPlay": [
        "Launch the game in DUEL or SQUAD split-screen mode on an Interactive Flat Panel, laptop, or tablet.",
        "Read the basic math or comparison prompt displayed for each team side.",
        "Tap or press the correct answer faster than the opposing side to pull the rope toward your dinosaur.",
        "Continue answering accurately until one side wins the classroom tug-of-war round."
      ],
      "learningObjectives": [
        "Practice rapid mental math and basic numeric comparison in a playful visual format.",
        "Foster healthy classroom competition, turn-taking, and teamwork in DUEL and SQUAD modes.",
        "Support responsive split-screen touch interaction on Interactive Flat Panels."
      ],
      "learningBenefits": [
        "Practice rapid mental math and basic numeric comparison in a playful visual format.",
        "Foster healthy classroom competition, turn-taking, and teamwork in DUEL and SQUAD modes.",
        "Support responsive split-screen touch interaction on Interactive Flat Panels."
      ]
    },
    "verificationStatus": "VERIFIED",
    "evidenceReferences": [
      "App.tsx & all_games.json (catalog metadata, howToPlay, educationalBenefits)",
      "Live HTTP 200 probe (https://dino-tug-of-war.papaninteraktif.com/; html lang=\"id\")",
      "PR03E Phase 1C live JS bundle audit (dino-tug-of-war.papaninteraktif.com: DUEL & SQUAD modes, pointerId/onPointerDown multi-pointer support, Indonesian-only UI, keyboard/touch)"
    ],
    "unresolvedQuestions": []
  },
  {
    "id": "tatap-hap",
    "slug": "/game/tatap-hap",
    "canonicalUrl": "https://papaninteraktif.com/game/tatap-hap",
    "officialName": "Tatap Hap",
    "alternateNames": [
      "Mata Jeli, Cepat Cari!"
    ],
    "productKind": "VideoGame",
    "shortDescription": "Latih fokus dan kejelian mata anak dalam mencari objek tersembunyi dengan cepat dan tepat.",
    "fullDescription": "Tatap Hap (berjudul Mata Jeli, Cepat Cari! pada aplikasi live) adalah permainan edukasi PAUD dan SD yang melatih ketelitian mata, konsentrasi visual, daya ingat pola, dan koordinasi motorik halus anak.",
    "subject": "Fokus Visual & Observasi",
    "educationalLevel": "paud",
    "gradeRange": "PAUD, SD",
    "learningObjectives": [
      "Melatih memori jangka pendek dan daya ingat visual.",
      "Meningkatkan rentang konsentrasi (attention span).",
      "Membangun fokus dan kecepatan respons."
    ],
    "mechanics": "Anak mengamati pola atau objek target di layar dengan cermat, lalu mengetuk jawaban secara cepat dan tepat untuk melatih fokus serta ketelitian visual.",
    "howToPlay": [
      "Perhatikan urutan pola atau warna yang menyala di layar.",
      "Ingat baik-baik urutan tersebut.",
      "Ketuk layar untuk mengulangi pola dengan urutan yang sama persis.",
      "Tantangan akan semakin panjang dan cepat setiap ronde."
    ],
    "learningBenefits": [
      "Melatih memori jangka pendek dan daya ingat visual.",
      "Meningkatkan rentang konsentrasi (attention span).",
      "Membangun fokus dan kecepatan respons."
    ],
    "gameModes": [
      "SOLO",
      "DUEL",
      "SQUAD"
    ],
    "languageAvailability": {
      "portalLanguages": [
        "id",
        "en"
      ],
      "appInterfaceLanguages": [
        "Bahasa Indonesia"
      ],
      "schemaInLanguage": "id",
      "verifiedInterfaceNoteId": "Halaman portal dan antarmuka aplikasi live tersedia dalam Bahasa Indonesia.",
      "verifiedInterfaceNoteEn": "This portal product overview is available in English and Indonesian; the live in-game interface currently runs in Indonesian."
    },
    "deviceCompatibility": {
      "verifiedDevices": [
        "Interactive Flat Panel (IFP) / Smartboard",
        "Laptop & Desktop",
        "Tablet",
        "HP (Browser Web Modern)"
      ],
      "inputMethods": [
        "Layar sentuh (Touch)",
        "Mouse / Pointer",
        "Keyboard"
      ],
      "ifpNoteId": "Dapat dijalankan melalui browser web modern di Interactive Flat Panel (IFP) dan smartboard untuk aktivitas kelas bergiliran maupun mode lokal (SOLO, DUEL, SQUAD).",
      "ifpNoteEn": "Runs in modern web browsers on Interactive Flat Panels (IFP), interactive whiteboards, and smartboards for turn-based classroom play and local modes (SOLO, DUEL, SQUAD)."
    },
    "accessibility": {
      "isFree": true,
      "requiresLogin": false,
      "accessNoteId": "Gratis diakses langsung melalui browser web tanpa instalasi aplikasi.",
      "limitationsId": [
        "Memerlukan koneksi internet dan browser web modern untuk memuat aplikasi permainan.",
        "Tidak menyediakan sistem rapor otomatis atau ekspor nilai langsung ke LMS."
      ],
      "accessNoteEn": "Free to access directly in a modern web browser with no app installation required.",
      "limitationsEn": [
        "Requires an internet connection and a modern web browser to load the web app.",
        "Does not include automated report cards or direct score export to an LMS."
      ]
    },
    "seoTitle": "Tatap Hap | Game Edukasi Interaktif | Papan Interaktif",
    "metaDescription": "Latih fokus dan kejelian mata anak dalam mencari objek tersembunyi dengan cepat dan tepat.",
    "keywords": [
      "game fokus visual anak",
      "mata jeli cepat cari",
      "tatap hap PAUD",
      "game ketelitian anak TK SD"
    ],
    "relatedProducts": [
      {
        "id": "detektif-cilik",
        "href": "/game/detektif-cilik",
        "label": "Detektif — Cari Benda Tersembunyi"
      },
      {
        "id": "cocok-logi",
        "href": "/game/cocok-logi",
        "label": "Cocok Logi — Puzzle Bentuk & Pola"
      },
      {
        "id": "color-link-junior",
        "href": "/game/color-link-junior",
        "label": "Color Link Junior — Puzzle Logika Warna"
      }
    ],
    "relatedArticles": [
      {
        "href": "/panduan/memilih-game-edukasi-anak",
        "label": "Panduan Memilih Game Edukasi Anak PAUD & TK"
      }
    ],
    "en": {
      "officialName": "Tatap Hap",
      "shortDescription": "Train visual focus and keen observation skills as young learners spot and tap targets quickly and accurately.",
      "fullDescription": "Tatap Hap (titled Mata Jeli, Cepat Cari! in the live app) is an interactive early-childhood and elementary educational game building visual scanning, concentration, short-term pattern memory, and fine-motor responsiveness.",
      "subject": "Visual Focus & Observation",
      "gradeRange": "Early Childhood (PAUD), Elementary (SD)",
      "mechanics": "Children carefully observe visual patterns or target objects on screen and tap responses rapidly and accurately to build focus and visual precision.",
      "howToPlay": [
        "Watch the sequence of patterns or colors highlighted on the screen.",
        "Remember the exact sequence carefully.",
        "Tap the screen to repeat the pattern in the exact same order.",
        "Advance through rounds as sequences grow longer and faster."
      ],
      "learningBenefits": [
        "Strengthens short-term visual memory and pattern recall.",
        "Improves attention span and sustained concentration.",
        "Builds visual focus and response speed."
      ],
      "learningObjectives": [
        "Train visual short-term memory and sequential pattern recall.",
        "Increase attention span during focused visual tasks.",
        "Build observation accuracy and responsive fine-motor control."
      ],
      "seoTitle": "Tatap Hap – Visual Focus & Memory Game for Kids | Papan Interaktif",
      "metaDescription": "Train young learners’ visual attention, pattern memory, and quick observation skills with Tatap Hap in SOLO, DUEL, and SQUAD modes."
    },
    "verificationStatus": "VERIFIED",
    "evidenceReferences": [
      "App.tsx & all_games.json (catalog metadata, howToPlay, educationalBenefits)",
      "Live HTTP 200 probe (https://paudgame.papaninteraktif.com/; html lang=\"id\")",
      "PR03E Phase 1C live JS bundle audit (paudgame.papaninteraktif.com: SOLO/DUEL/SQUAD modes, Indonesian speechSynthesis prompts, keyboard/touch/mouse)"
    ],
    "unresolvedQuestions": [],
    "enCanonicalUrl": "https://papaninteraktif.com/en/game/tatap-hap"
  },
  {
    "id": "cocok-logi",
    "slug": "/game/cocok-logi",
    "canonicalUrl": "https://papaninteraktif.com/game/cocok-logi",
    "officialName": "Cocok Logi",
    "alternateNames": [],
    "productKind": "VideoGame",
    "shortDescription": "Permainan puzzle sederhana yang dirancang khusus untuk anak. Pasangkan bentuk dengan tempat yang sesuai.",
    "fullDescription": "Cocok Logi adalah permainan puzzle logika sederhana untuk anak PAUD dan SD yang melatih pengenalan bentuk, warna, pencocokan pola, serta koordinasi motorik halus secara interaktif.",
    "subject": "Logika & Pengenalan Pola",
    "educationalLevel": "paud",
    "gradeRange": "PAUD, SD",
    "learningObjectives": [
      "Mengenalkan logika relasi dan pengelompokan objek.",
      "Melatih motorik halus saat menyentuh dan menarik objek.",
      "Meningkatkan kemampuan identifikasi visual anak PAUD."
    ],
    "mechanics": "Anak mengamati bentuk, warna, atau pola utama di layar lalu memasangkan atau menyeret objek ke pasangan yang sesuai.",
    "howToPlay": [
      "Perhatikan bentuk atau objek utama yang ditampilkan.",
      "Cari bentuk pasangannya dari beberapa pilihan yang ada.",
      "Tarik garis atau seret objek ke tempat yang memiliki siluet atau fungsi serupa.",
      "Selesaikan semua pasangan untuk melanjutkan."
    ],
    "learningBenefits": [
      "Mengenalkan logika relasi dan pengelompokan objek.",
      "Melatih motorik halus saat menyentuh dan menarik objek.",
      "Meningkatkan kemampuan identifikasi visual anak PAUD."
    ],
    "gameModes": [
      "SOLO",
      "DUEL",
      "SQUAD"
    ],
    "languageAvailability": {
      "portalLanguages": [
        "id",
        "en"
      ],
      "appInterfaceLanguages": [
        "Bahasa Indonesia"
      ],
      "schemaInLanguage": "id",
      "verifiedInterfaceNoteId": "Halaman portal dan antarmuka aplikasi live tersedia dalam Bahasa Indonesia.",
      "verifiedInterfaceNoteEn": "This portal product overview is available in English and Indonesian; the live in-game interface currently runs in Indonesian."
    },
    "deviceCompatibility": {
      "verifiedDevices": [
        "Interactive Flat Panel (IFP) / Smartboard",
        "Laptop & Desktop",
        "Tablet",
        "HP (Browser Web Modern)"
      ],
      "inputMethods": [
        "Layar sentuh (Touch)",
        "Mouse / Pointer"
      ],
      "ifpNoteId": "Dapat dijalankan melalui browser web modern di Interactive Flat Panel (IFP) dan smartboard untuk aktivitas kelas bergiliran maupun mode lokal (SOLO, DUEL, SQUAD).",
      "ifpNoteEn": "Runs in modern web browsers on Interactive Flat Panels (IFP), interactive whiteboards, and smartboards for turn-based classroom play and local modes (SOLO, DUEL, SQUAD)."
    },
    "accessibility": {
      "isFree": true,
      "requiresLogin": false,
      "accessNoteId": "Gratis diakses langsung melalui browser web tanpa instalasi aplikasi.",
      "limitationsId": [
        "Memerlukan koneksi internet dan browser web modern untuk memuat aplikasi permainan.",
        "Tidak menyediakan sistem rapor otomatis atau ekspor nilai langsung ke LMS."
      ],
      "accessNoteEn": "Free to access directly in a modern web browser with no app installation required.",
      "limitationsEn": [
        "Requires an internet connection and a modern web browser to load the web app.",
        "Does not include automated report cards or direct score export to an LMS."
      ]
    },
    "seoTitle": "Cocok Logi | Game Edukasi Interaktif | Papan Interaktif",
    "metaDescription": "Permainan puzzle sederhana yang dirancang khusus untuk anak. Pasangkan bentuk dengan tempat yang sesuai.",
    "keywords": [
      "game puzzle bentuk anak",
      "cocok logi PAUD",
      "pengenalan pola TK SD",
      "game logika anak usia dini"
    ],
    "relatedProducts": [
      {
        "id": "color-link-junior",
        "href": "/game/color-link-junior",
        "label": "Color Link Junior — Puzzle Jalur Warna"
      },
      {
        "id": "water-hero-junior",
        "href": "/game/water-hero-junior",
        "label": "WATER HERO JUNIOR — Puzzle Logika Air Anak"
      },
      {
        "id": "Petualangan Satu Garis",
        "href": "/game/Petualangan%20Satu%20Garis",
        "label": "Satu Garis — Puzzle Alur Garis"
      }
    ],
    "relatedArticles": [
      {
        "href": "/panduan/memilih-game-edukasi-anak",
        "label": "Panduan Memilih Game Edukasi Anak PAUD & TK"
      }
    ],
    "en": {
      "officialName": "Cocok Logi",
      "shortDescription": "A friendly logic-matching puzzle designed for young learners! Match shapes, colors, and patterns to their right places.",
      "fullDescription": "Cocok Logi is an interactive logic-matching puzzle for Pre-K and Elementary students that develops shape recognition, color matching, pattern association, and fine-motor coordination.",
      "subject": "Logic & Pattern Recognition",
      "gradeRange": "Early Childhood (PAUD), Elementary (SD)",
      "mechanics": "Children examine a target shape, color, or pattern and match or drag objects to their corresponding silhouettes or pairs.",
      "howToPlay": [
        "Observe the main shape or target object displayed on screen.",
        "Find its matching pair among the available choices.",
        "Drag the object or trace a match to the corresponding silhouette or category.",
        "Complete every match on the board to advance."
      ],
      "learningBenefits": [
        "Introduces relational logic and object categorization.",
        "Develops fine-motor skills through touch and drag interactions.",
        "Strengthens visual identification for early-childhood learners."
      ],
      "learningObjectives": [
        "Introduce relational logic and visual object grouping.",
        "Build fine-motor precision through touch-and-drag gameplay.",
        "Enhance early visual discrimination and shape recognition."
      ],
      "seoTitle": "Cocok Logi – Kids Logic & Shape Matching Puzzle | Papan Interaktif",
      "metaDescription": "Help early learners match shapes, colors, and patterns with Cocok Logi in SOLO, DUEL, and SQUAD modes on Papan Interaktif."
    },
    "verificationStatus": "VERIFIED",
    "evidenceReferences": [
      "App.tsx & all_games.json (catalog metadata, howToPlay, educationalBenefits)",
      "Live HTTP 200 probe (https://logic.papaninteraktif.com/; html lang=\"id\")",
      "PR03E Phase 1C live JS bundle audit (logic.papaninteraktif.com: SOLO/DUEL/SQUAD enum, Indonesian speechSynthesis prompts, touch/pointer/mouse)"
    ],
    "unresolvedQuestions": [],
    "enCanonicalUrl": "https://papaninteraktif.com/en/game/cocok-logi"
  },
  {
    "id": "mesin-koleksi",
    "slug": "/game/mesin-koleksi",
    "canonicalUrl": "https://papaninteraktif.com/game/mesin-koleksi",
    "officialName": "Mesin Gacha",
    "alternateNames": [
      "Gacha Pintar"
    ],
    "productKind": "VideoGame",
    "shortDescription": "Tarik tuas mesin Gacha virtual dan dapatkan berbagai kejutan menarik di dalamnya!",
    "fullDescription": "Mesin Gacha (berjudul Gacha Pintar pada aplikasi live) adalah media ajar interaktif bergaya mesin capit dan kapsul kejutan untuk anak PAUD dan SD yang melatih konsep sebab-akibat sekaligus memicu antusiasme kuis kelas.",
    "subject": "Kuis Interaktif & Media Ajar Kelas",
    "educationalLevel": "paud",
    "gradeRange": "PAUD, SD",
    "learningObjectives": [
      "Mengenalkan konsep sebab dan akibat secara sederhana.",
      "Memberikan stimulus hadiah (reward) untuk eksplorasi.",
      "Melatih motorik tangan dan kesabaran."
    ],
    "mechanics": "Guru dan siswa memasukkan koin virtual, memutar mesin Gacha Pintar (mendukung entri/daftar kustom guru), serta membuka kapsul kejutan secara interaktif di layar kelas.",
    "howToPlay": [
      "Sentuh layar untuk memasukkan koin virtual.",
      "Tarik tuas atau putar tombol pada mesin Gacha.",
      "Buka kapsul yang keluar untuk melihat hadiah hewan atau bentuk.",
      "Kumpulkan semua kejutan di rak koleksi."
    ],
    "learningBenefits": [
      "Mengenalkan konsep sebab dan akibat secara sederhana.",
      "Memberikan stimulus hadiah (reward) untuk eksplorasi.",
      "Melatih motorik tangan dan kesabaran."
    ],
    "gameModes": [],
    "languageAvailability": {
      "portalLanguages": [
        "id",
        "en"
      ],
      "appInterfaceLanguages": [
        "Bahasa Indonesia"
      ],
      "schemaInLanguage": "id",
      "verifiedInterfaceNoteId": "Halaman portal dan antarmuka aplikasi live tersedia dalam Bahasa Indonesia.",
      "verifiedInterfaceNoteEn": "This portal product overview is available in English and Indonesian; the live in-game interface currently runs in Indonesian."
    },
    "deviceCompatibility": {
      "verifiedDevices": [
        "Interactive Flat Panel (IFP) / Smartboard",
        "Laptop & Desktop",
        "Tablet",
        "HP (Browser Web Modern)"
      ],
      "inputMethods": [
        "Layar sentuh (Touch)",
        "Mouse / Pointer",
        "Keyboard"
      ],
      "ifpNoteId": "Dapat dijalankan melalui browser web modern di Interactive Flat Panel (IFP) dan smartboard untuk demonstrasi guru maupun aktivitas bergiliran siswa di depan kelas.",
      "ifpNoteEn": "Runs in modern web browsers on Interactive Flat Panels (IFP), interactive whiteboards, and smartboards for teacher demonstrations and turn-based student activities at the board."
    },
    "accessibility": {
      "isFree": true,
      "requiresLogin": false,
      "accessNoteId": "Gratis diakses langsung melalui browser web tanpa instalasi aplikasi.",
      "limitationsId": [
        "Memerlukan koneksi internet dan browser web modern untuk memuat aplikasi permainan.",
        "Tidak menyediakan sistem rapor otomatis atau ekspor nilai langsung ke LMS."
      ],
      "accessNoteEn": "Free to access directly in a modern web browser with no app installation required.",
      "limitationsEn": [
        "Requires an internet connection and a modern web browser to load the web app.",
        "Does not include automated report cards or direct score export to an LMS."
      ]
    },
    "seoTitle": "Mesin Gacha | Game Edukasi Interaktif | Papan Interaktif",
    "metaDescription": "Tarik tuas mesin Gacha virtual dan dapatkan berbagai kejutan menarik di dalamnya!",
    "keywords": [
      "gacha pintar edukasi",
      "mesin gacha kelas",
      "media ajar interaktif PAUD SD",
      "kuis mesin capit anak"
    ],
    "relatedProducts": [
      {
        "id": "pendekar-balon",
        "href": "/game/pendekar-balon",
        "label": "Pendekar Balon — Kuis Letus Balon Huruf & Angka"
      },
      {
        "id": "dunia-hewan",
        "href": "/game/dunia-hewan",
        "label": "Dunia Hewan — Mengenal Satwa Anak"
      }
    ],
    "relatedArticles": [
      {
        "href": "/panduan/memilih-game-edukasi-anak",
        "label": "Panduan Memilih Game Edukasi Anak PAUD & TK"
      }
    ],
    "en": {
      "officialName": "Mesin Gacha",
      "shortDescription": "Turn the virtual Gacha handle and unlock educational classroom surprises and custom teacher prompts!",
      "fullDescription": "Mesin Gacha (titled Gacha Pintar in the live app) is an interactive claw/capsule-machine classroom teaching tool for Pre-K and Elementary students that introduces simple cause-and-effect while energizing class quizzes with teacher-editable prompt entries.",
      "subject": "Interactive Quiz & Classroom Teaching Tool",
      "gradeRange": "Early Childhood (PAUD), Elementary (SD)",
      "mechanics": "Teachers and students insert virtual coins, spin the Gacha Pintar machine (supporting custom teacher lists/entries), and open surprise capsules interactively on the classroom display.",
      "howToPlay": [
        "Tap the screen to insert a virtual coin (with optional custom teacher prompt lists).",
        "Pull the lever or press the spin button on the virtual Gacha machine.",
        "Open the capsule that drops out to reveal the animal, shape, or classroom prompt.",
        "Collect surprises on the display shelf or use each reveal for class discussion."
      ],
      "learningBenefits": [
        "Introduces simple cause-and-effect relationships interactively.",
        "Provides playful reward motivation for classroom participation.",
        "Encourages turn-taking, patience, and fine-motor screen interaction."
      ],
      "learningObjectives": [
        "Introduce simple cause-and-effect understanding through interactive turns.",
        "Provide motivating visual rewards during teacher-led classroom quizzes.",
        "Support fine-motor control, turn-taking, and student engagement."
      ],
      "seoTitle": "Mesin Gacha (Gacha Pintar) – Interactive Classroom Reward Tool | Papan Interaktif",
      "metaDescription": "Engage Pre-K and Elementary classrooms with Mesin Gacha (Gacha Pintar), featuring custom teacher prompts and virtual capsule surprises."
    },
    "verificationStatus": "VERIFIED",
    "evidenceReferences": [
      "App.tsx & all_games.json (catalog metadata, howToPlay, educationalBenefits)",
      "Live HTTP 200 probe (https://lucky.papaninteraktif.com/; html lang=\"id\")",
      "PR03E Phase 1C live JS bundle audit (lucky.papaninteraktif.com: Gacha Pintar custom input support, Indonesian speechSynthesis, keyboard/touch/mouse; no multiplayer modes fabricated)"
    ],
    "unresolvedQuestions": [],
    "enCanonicalUrl": "https://papaninteraktif.com/en/game/mesin-koleksi"
  },
  {
    "id": "pendekar-balon",
    "slug": "/game/pendekar-balon",
    "canonicalUrl": "https://papaninteraktif.com/game/pendekar-balon",
    "officialName": "Pendekar Balon",
    "alternateNames": [
      "Pendekar Balon Kuis"
    ],
    "productKind": "VideoGame",
    "shortDescription": "Bantu Pendekar Balon menjaga angka dan huruf yang berterbangan. Cara interaktif mengenalkan simbol dasar pada anak.",
    "fullDescription": "Pendekar Balon adalah media ajar interaktif kuis letus balon untuk anak PAUD dan SD yang mengenalkan huruf alfabet serta angka secara visual dan responsif di layar sentuh.",
    "subject": "Literasi & Numerasi Awal",
    "educationalLevel": "paud",
    "gradeRange": "PAUD, SD",
    "learningObjectives": [
      "Melatih pengenalan dini pada huruf alfabet dan angka.",
      "Meningkatkan koordinasi mata-tangan dan respons motorik.",
      "Melatih pendengaran dan instruksi selektif."
    ],
    "mechanics": "Siswa mengetuk balon huruf dan angka sesuai instruksi suara pada kategori Literasi (Mudah/Sedang), Numerasi (Mudah/Sedang), atau bank soal Kustom guru dalam mode SOLO, DUEL, SQUAD, dan Mode Guru.",
    "howToPlay": [
      "Dengarkan instruksi angka atau huruf yang harus dicari.",
      "Perhatikan balon-balon terbang yang membawa angka atau huruf.",
      "Ketuk (pop) balon yang membawa target yang tepat.",
      "Jangan ketuk balon yang membawa jawaban salah."
    ],
    "learningBenefits": [
      "Melatih pengenalan dini pada huruf alfabet dan angka.",
      "Meningkatkan koordinasi mata-tangan dan respons motorik.",
      "Melatih pendengaran dan instruksi selektif."
    ],
    "gameModes": [
      "SOLO",
      "DUEL",
      "SQUAD",
      "Mode Guru"
    ],
    "languageAvailability": {
      "portalLanguages": [
        "id",
        "en"
      ],
      "appInterfaceLanguages": [
        "Bahasa Indonesia"
      ],
      "schemaInLanguage": "id",
      "verifiedInterfaceNoteId": "Halaman portal dan antarmuka aplikasi live tersedia dalam Bahasa Indonesia.",
      "verifiedInterfaceNoteEn": "This portal product overview is available in English and Indonesian; the live in-game interface currently runs in Indonesian."
    },
    "deviceCompatibility": {
      "verifiedDevices": [
        "Interactive Flat Panel (IFP) / Smartboard",
        "Laptop & Desktop",
        "Tablet",
        "HP (Browser Web Modern)"
      ],
      "inputMethods": [
        "Layar sentuh (Touch)",
        "Mouse / Pointer",
        "Keyboard"
      ],
      "ifpNoteId": "Dapat dijalankan melalui browser web modern di Interactive Flat Panel (IFP) dan smartboard untuk aktivitas kelas bergiliran maupun mode lokal (SOLO, DUEL, SQUAD, Mode Guru).",
      "ifpNoteEn": "Runs in modern web browsers on Interactive Flat Panels (IFP), interactive whiteboards, and smartboards for turn-based classroom play and local modes (SOLO, DUEL, SQUAD, Teacher Mode)."
    },
    "accessibility": {
      "isFree": true,
      "requiresLogin": false,
      "accessNoteId": "Gratis diakses langsung melalui browser web tanpa instalasi aplikasi.",
      "limitationsId": [
        "Memerlukan koneksi internet dan browser web modern untuk memuat aplikasi permainan.",
        "Tidak menyediakan sistem rapor otomatis atau ekspor nilai langsung ke LMS."
      ],
      "accessNoteEn": "Free to access directly in a modern web browser with no app installation required.",
      "limitationsEn": [
        "Requires an internet connection and a modern web browser to load the web app.",
        "Does not include automated report cards or direct score export to an LMS."
      ]
    },
    "seoTitle": "Pendekar Balon | Game Edukasi Interaktif | Papan Interaktif",
    "metaDescription": "Bantu Pendekar Balon menjaga angka dan huruf yang berterbangan. Cara interaktif mengenalkan simbol dasar pada anak.",
    "keywords": [
      "game huruf dan angka PAUD",
      "pendekar balon edukasi",
      "kuis letus balon anak",
      "literasi numerasi awal TK"
    ],
    "relatedProducts": [
      {
        "id": "chicken-race-junior",
        "href": "/game/chicken-race-junior",
        "label": "CHICKEN RACE JUNIOR — Balap Huruf, Angka & Buah"
      },
      {
        "id": "Jalur Huruf",
        "href": "/game/Jalur%20Huruf",
        "label": "Jalur Huruf — Latihan Tracing Alfabet"
      },
      {
        "id": "basket-angka-junior",
        "href": "/game/basket-angka-junior",
        "label": "Basket Angka Junior — Bilangan & Berhitung Dasar"
      }
    ],
    "relatedArticles": [
      {
        "href": "/panduan/memilih-game-edukasi-anak",
        "label": "Panduan Memilih Game Edukasi Anak PAUD & TK"
      }
    ],
    "en": {
      "officialName": "Pendekar Balon",
      "shortDescription": "Pop floating alphabet and number balloons with Pendekar Balon! A playful touchscreen quiz for early symbol recognition.",
      "fullDescription": "Pendekar Balon is an interactive balloon-popping quiz tool for Early Childhood and Elementary learners that builds letter and number recognition alongside custom teacher question banks in SOLO, DUEL, SQUAD, and Teacher Mode.",
      "subject": "Early Literacy & Numeracy",
      "gradeRange": "Early Childhood (PAUD), Elementary (SD)",
      "mechanics": "Students tap floating letter and number balloons matching audio instructions across Literacy (Easy/Medium), Numeracy (Easy/Medium), or Teacher Custom banks in SOLO, DUEL, SQUAD, and Teacher Mode.",
      "howToPlay": [
        "Listen carefully to the letter, number, or prompt instruction announced by the app.",
        "Watch the floating balloons carrying numbers, letters, or answers.",
        "Tap to pop only the balloon carrying the correct target.",
        "Avoid popping incorrect balloons to keep your streak going."
      ],
      "learningBenefits": [
        "Strengthens early recognition of alphabet letters and numerals.",
        "Develops hand-eye coordination and quick motor responsiveness.",
        "Trains attentive listening and selective visual matching."
      ],
      "learningObjectives": [
        "Build early familiarity with alphabet letters and numbers.",
        "Improve hand-eye coordination and accurate touchscreen tapping.",
        "Develop active listening and selective target identification."
      ],
      "seoTitle": "Pendekar Balon – Early Literacy & Numeracy Balloon Quiz | Papan Interaktif",
      "metaDescription": "Pop matching letter and number balloons in Pendekar Balon across Literacy, Numeracy, and Custom Teacher banks in SOLO, DUEL, SQUAD, and Teacher Mode."
    },
    "verificationStatus": "VERIFIED",
    "evidenceReferences": [
      "App.tsx & all_games.json (catalog metadata, howToPlay, educationalBenefits)",
      "Live HTTP 200 probe (https://pop.papaninteraktif.com/; html lang=\"id\")",
      "PR03E Phase 1C live JS bundle audit (pop.papaninteraktif.com: SOLO/DUEL/SQUAD + Mode Guru, LITERACY/NUMERACY/CUSTOM bank soal kustom, Indonesian speechSynthesis, keyboard/touch)"
    ],
    "unresolvedQuestions": [],
    "enCanonicalUrl": "https://papaninteraktif.com/en/game/pendekar-balon"
  },
  {
    "id": "detektif-cilik",
    "slug": "/game/detektif-cilik",
    "canonicalUrl": "https://papaninteraktif.com/game/detektif-cilik",
    "officialName": "Detektif",
    "alternateNames": [
      "Detektif Cilik"
    ],
    "productKind": "VideoGame",
    "shortDescription": "Jadilah detektif cilik yang hebat! Cari dan temukan berbagai benda tersembunyi di sekitar kita.",
    "fullDescription": "Detektif (berjudul Detektif Cilik pada aplikasi live) adalah permainan mencari benda tersembunyi (hidden object) untuk anak PAUD dan SD yang melatih konsentrasi, ketelitian pengamatan, dan pengenalan kosakata benda sehari-hari.",
    "subject": "Observasi & Kosakata Benda",
    "educationalLevel": "paud",
    "gradeRange": "PAUD, SD",
    "learningObjectives": [
      "Meningkatkan fokus dan ketelitian visual (visual scanning).",
      "Menambah perbendaharaan kosakata benda sehari-hari.",
      "Melatih kesabaran dalam observasi."
    ],
    "mechanics": "Anak mencari benda tersembunyi berdasarkan daftar target dan panduan suara (Web Speech API id-ID) pada berbagai tingkat kesulitan PAUD/TK/SD dalam mode SOLO, DUEL, dan SQUAD.",
    "howToPlay": [
      "Lihat daftar benda yang harus ditemukan di panel bawah.",
      "Telusuri gambar pemandangan yang penuh dengan berbagai objek.",
      "Ketuk benda yang tersembunyi jika kamu menemukannya.",
      "Gunakan kaca pembesar jika kesulitan mencari benda yang kecil."
    ],
    "learningBenefits": [
      "Meningkatkan fokus dan ketelitian visual (visual scanning).",
      "Menambah perbendaharaan kosakata benda sehari-hari.",
      "Melatih kesabaran dalam observasi."
    ],
    "gameModes": [
      "SOLO",
      "DUEL",
      "SQUAD"
    ],
    "languageAvailability": {
      "portalLanguages": [
        "id",
        "en"
      ],
      "appInterfaceLanguages": [
        "Bahasa Indonesia"
      ],
      "schemaInLanguage": "id",
      "verifiedInterfaceNoteId": "Halaman portal dan antarmuka aplikasi live tersedia dalam Bahasa Indonesia.",
      "verifiedInterfaceNoteEn": "This portal product overview is available in English and Indonesian; the live in-game interface currently runs in Indonesian."
    },
    "deviceCompatibility": {
      "verifiedDevices": [
        "Interactive Flat Panel (IFP) / Smartboard",
        "Laptop & Desktop",
        "Tablet",
        "HP (Browser Web Modern)"
      ],
      "inputMethods": [
        "Layar sentuh (Touch)",
        "Mouse / Pointer",
        "Keyboard"
      ],
      "ifpNoteId": "Dapat dijalankan melalui browser web modern di Interactive Flat Panel (IFP) dan smartboard untuk aktivitas kelas bergiliran maupun mode lokal (SOLO, DUEL, SQUAD).",
      "ifpNoteEn": "Runs in modern web browsers on Interactive Flat Panels (IFP), interactive whiteboards, and smartboards for turn-based classroom play and local modes (SOLO, DUEL, SQUAD)."
    },
    "accessibility": {
      "isFree": true,
      "requiresLogin": false,
      "accessNoteId": "Gratis diakses langsung melalui browser web tanpa instalasi aplikasi.",
      "limitationsId": [
        "Memerlukan koneksi internet dan browser web modern untuk memuat aplikasi permainan.",
        "Tidak menyediakan sistem rapor otomatis atau ekspor nilai langsung ke LMS."
      ],
      "accessNoteEn": "Free to access directly in a modern web browser with no app installation required.",
      "limitationsEn": [
        "Requires an internet connection and a modern web browser to load the web app.",
        "Does not include automated report cards or direct score export to an LMS."
      ]
    },
    "seoTitle": "Detektif | Game Edukasi Interaktif | Papan Interaktif",
    "metaDescription": "Jadilah detektif cilik yang hebat! Cari dan temukan berbagai benda tersembunyi di sekitar kita.",
    "keywords": [
      "game cari benda tersembunyi anak",
      "detektif cilik PAUD",
      "kosakata benda TK SD",
      "observasi visual anak"
    ],
    "relatedProducts": [
      {
        "id": "tatap-hap",
        "href": "/game/tatap-hap",
        "label": "Tatap Hap — Fokus Visual & Ketelitian"
      },
      {
        "id": "dunia-hewan",
        "href": "/game/dunia-hewan",
        "label": "Dunia Hewan — Mengenal Satwa & Makanannya"
      }
    ],
    "relatedArticles": [
      {
        "href": "/panduan/memilih-game-edukasi-anak",
        "label": "Panduan Memilih Game Edukasi Anak PAUD & TK"
      }
    ],
    "en": {
      "officialName": "Detektif",
      "shortDescription": "Become a keen little detective! Search busy illustrated scenes to spot hidden everyday objects.",
      "fullDescription": "Detektif (titled Detektif Cilik in the live app) is an interactive hidden-object observation game for Pre-K and Elementary students that develops concentration, careful visual scanning, and everyday object vocabulary.",
      "subject": "Observation & Everyday Vocabulary",
      "gradeRange": "Early Childhood (PAUD), Elementary (SD)",
      "mechanics": "Children locate hidden objects matching the target checklist and Indonesian voice prompts across tiered Pre-K/TK/SD difficulty levels in SOLO, DUEL, and SQUAD modes.",
      "howToPlay": [
        "Check the list of target items shown along the bottom panel.",
        "Scan the detailed scene filled with everyday illustrations.",
        "Tap each hidden object as soon as you spot it.",
        "Use the magnifying helper if an item is tricky to locate."
      ],
      "learningBenefits": [
        "Improves visual scanning precision and sustained focus.",
        "Expands recognition and vocabulary of everyday objects.",
        "Cultivates patience and systematic observation habits."
      ],
      "learningObjectives": [
        "Strengthen focus and systematic visual scanning skills.",
        "Build everyday object vocabulary for young learners.",
        "Encourage patient, attentive observation during interactive tasks."
      ],
      "seoTitle": "Detektif (Detektif Cilik) – Hidden Object Observation Game | Papan Interaktif",
      "metaDescription": "Sharpen visual scanning and everyday vocabulary in Detektif (Detektif Cilik), a hidden-object kids game in SOLO, DUEL, and SQUAD modes."
    },
    "verificationStatus": "VERIFIED",
    "evidenceReferences": [
      "App.tsx & all_games.json (catalog metadata, howToPlay, educationalBenefits)",
      "Live HTTP 200 probe (https://gamedetektif.papaninteraktif.com/; html lang=\"id\")",
      "PR03E Phase 1C live JS bundle audit (gamedetektif.papaninteraktif.com: SOLO/DUEL/SQUAD modes, PAUD/TK/SD levels, Indonesian speechSynthesis voice prompts, keyboard/touch)"
    ],
    "unresolvedQuestions": [],
    "enCanonicalUrl": "https://papaninteraktif.com/en/game/detektif-cilik"
  },
  {
    "id": "mewarnai",
    "slug": "/game/mewarnai",
    "canonicalUrl": "https://papaninteraktif.com/game/mewarnai",
    "officialName": "Sayuran",
    "alternateNames": [
      "Mengenal Sayuran"
    ],
    "productKind": "LearningResource",
    "learningResourceType": {
      "id": "Aktivitas mewarnai digital edukatif",
      "en": "Interactive digital coloring learning activity"
    },
    "shortDescription": "Aktivitas mewarnai digital bertema sayuran. Mengenalkan jenis-jenis sayur bergizi sambil menyalurkan kreativitas.",
    "fullDescription": "Sayuran (berjudul Mengenal Sayuran pada aplikasi live) adalah sumber belajar digital (Learning Resource) mewarnai interaktif untuk anak PAUD, TK, dan SD yang memadukan kreativitas seni warna dengan pengenalan jenis sayuran bergizi.",
    "subject": "Seni Rupa Awal & Pengenalan Sayuran",
    "educationalLevel": "paud",
    "gradeRange": "PAUD, SD",
    "learningObjectives": [
      "Mengembangkan kreativitas dan ekspresi seni anak.",
      "Mengenalkan berbagai jenis sayuran sehat secara visual.",
      "Meningkatkan pengenalan warna dasar dan kombinasi."
    ],
    "mechanics": "Anak memilih sketsa sayuran (seperti tomat, wortel, terong, brokoli, jagung, labu, kentang, cabai), mengisi warna dari palet, dan dapat mengunduh hasil mewarnai dalam mode SOLO, DUEL, atau SQUAD.",
    "howToPlay": [
      "Pilih sketsa gambar sayuran yang ingin diwarnai.",
      "Pilih warna dari palet di sebelah layar.",
      "Ketuk area kosong pada gambar untuk mengisi warna (fill).",
      "Campurkan berbagai warna untuk membuat karyamu lebih hidup."
    ],
    "learningBenefits": [
      "Mengembangkan kreativitas dan ekspresi seni anak.",
      "Mengenalkan berbagai jenis sayuran sehat secara visual.",
      "Meningkatkan pengenalan warna dasar dan kombinasi."
    ],
    "gameModes": [
      "SOLO",
      "DUEL",
      "SQUAD"
    ],
    "languageAvailability": {
      "portalLanguages": [
        "id",
        "en"
      ],
      "appInterfaceLanguages": [
        "Bahasa Indonesia"
      ],
      "schemaInLanguage": "id",
      "verifiedInterfaceNoteId": "Halaman portal dan antarmuka aplikasi live tersedia dalam Bahasa Indonesia.",
      "verifiedInterfaceNoteEn": "This portal product overview is available in English and Indonesian; the live in-game interface currently runs in Indonesian."
    },
    "deviceCompatibility": {
      "verifiedDevices": [
        "Interactive Flat Panel (IFP) / Smartboard",
        "Laptop & Desktop",
        "Tablet",
        "HP (Browser Web Modern)"
      ],
      "inputMethods": [
        "Layar sentuh (Touch)",
        "Mouse / Pointer"
      ],
      "ifpNoteId": "Dapat dijalankan melalui browser web modern di Interactive Flat Panel (IFP) dan smartboard untuk aktivitas kelas bergiliran maupun mode lokal (SOLO, DUEL, SQUAD).",
      "ifpNoteEn": "Runs in modern web browsers on Interactive Flat Panels (IFP), interactive whiteboards, and smartboards for turn-based classroom play and local modes (SOLO, DUEL, SQUAD)."
    },
    "accessibility": {
      "isFree": true,
      "requiresLogin": false,
      "accessNoteId": "Gratis diakses langsung melalui browser web tanpa instalasi aplikasi.",
      "limitationsId": [
        "Memerlukan koneksi internet dan browser web modern untuk memuat aplikasi permainan.",
        "Tidak menyediakan sistem rapor otomatis atau ekspor nilai langsung ke LMS."
      ],
      "accessNoteEn": "Free to access directly in a modern web browser with no app installation required.",
      "limitationsEn": [
        "Requires an internet connection and a modern web browser to load the web app.",
        "Does not include automated report cards or direct score export to an LMS."
      ]
    },
    "seoTitle": "Sayuran | Game Edukasi Interaktif | Papan Interaktif",
    "metaDescription": "Aktivitas mewarnai digital bertema sayuran. Mengenalkan jenis-jenis sayur bergizi sambil menyalurkan kreativitas.",
    "keywords": [
      "mewarnai digital anak PAUD",
      "mengenal sayuran TK SD",
      "seni rupa anak usia dini",
      "learning resource mewarnai"
    ],
    "relatedProducts": [
      {
        "id": "belajar-angka",
        "href": "/game/belajar-angka",
        "label": "Lab Warna — Eksperimen Campur Warna Dasar"
      },
      {
        "id": "dunia-hewan",
        "href": "/game/dunia-hewan",
        "label": "Dunia Hewan — Mengenal Satwa & Makanannya"
      }
    ],
    "relatedArticles": [
      {
        "href": "/panduan/memilih-game-edukasi-anak",
        "label": "Panduan Memilih Game Edukasi Anak PAUD & TK"
      }
    ],
    "en": {
      "officialName": "Sayuran",
      "shortDescription": "A digital vegetable coloring learning resource introducing nutritious vegetables alongside creative color exploration.",
      "fullDescription": "Sayuran (titled Mengenal Sayuran in the live app) is an interactive digital coloring Learning Resource for Pre-K, Kindergarten, and Elementary children combining creative coloring with healthy vegetable recognition in SOLO, DUEL, and SQUAD modes.",
      "subject": "Early Art & Vegetable Recognition",
      "gradeRange": "Early Childhood (PAUD), Elementary (SD)",
      "mechanics": "Children select vegetable illustrations (such as tomato, carrot, eggplant, broccoli, corn, pumpkin, potato, and chili), fill areas from a color palette, and download their finished artwork in SOLO, DUEL, or SQUAD modes.",
      "howToPlay": [
        "Choose a vegetable sketch illustration you would like to color.",
        "Select a color from the palette beside the canvas.",
        "Tap an open region in the sketch to fill it with color.",
        "Combine bright colors freely and download your completed picture."
      ],
      "learningBenefits": [
        "Nurtures early artistic creativity and visual expression.",
        "Introduces familiar, nutritious vegetables visually.",
        "Strengthens color recognition and simple color combinations."
      ],
      "learningObjectives": [
        "Encourage creativity and early artistic self-expression.",
        "Help young children visually recognize healthy everyday vegetables.",
        "Develop primary and secondary color recognition."
      ],
      "seoTitle": "Sayuran – Digital Vegetable Coloring Learning Resource | Papan Interaktif",
      "metaDescription": "Explore colors and healthy vegetables with Sayuran (Mengenal Sayuran), an interactive digital coloring resource with artwork download on Papan Interaktif."
    },
    "verificationStatus": "VERIFIED",
    "evidenceReferences": [
      "App.tsx & all_games.json (catalog metadata, howToPlay, educationalBenefits)",
      "Live HTTP 200 probe (https://veggie.papaninteraktif.com//; html lang=\"id\")",
      "PR03E Phase 1C live inline JS audit (veggie.papaninteraktif.com: SOLO/DUEL/SQUAD modes, vegetable sketches, image download confirmed, speechSynthesis, touch/pointer)"
    ],
    "unresolvedQuestions": [],
    "enCanonicalUrl": "https://papaninteraktif.com/en/game/mewarnai"
  },
  {
    "id": "belajar-angka",
    "slug": "/game/belajar-angka",
    "canonicalUrl": "https://papaninteraktif.com/game/belajar-angka",
    "officialName": "Lab Warna",
    "alternateNames": [],
    "productKind": "LearningResource",
    "learningResourceType": {
      "id": "Eksperimen pencampuran warna interaktif",
      "en": "Interactive color mixing science experiment"
    },
    "shortDescription": "Bermain di laboratorium ajaib untuk bereksperimen mencampur berbagai warna dasar menjadi warna baru.",
    "fullDescription": "Lab Warna (diakses melalui URL legacy /game/belajar-angka yang tetap dipertahankan) adalah sumber belajar sains interaktif (Learning Resource) bagi anak PAUD dan SD untuk bereksperimen mencampur warna dasar menjadi warna baru.",
    "subject": "Sains Awal & Teori Warna",
    "educationalLevel": "paud",
    "gradeRange": "PAUD, SD",
    "learningObjectives": [
      "Mengenalkan teori warna dasar dan pencampuran warna.",
      "Memberikan pengalaman observasi eksperimen sains sederhana.",
      "Merangsang rasa ingin tahu logis."
    ],
    "mechanics": "Anak mencampurkan warna dasar pada 11 tantangan eksperimen warna interaktif dengan panduan suara dalam mode SOLO, DUEL, dan SQUAD.",
    "howToPlay": [
      "Pilih dua tabung reaksi yang berisi warna dasar (merah, kuning, biru).",
      "Tuangkan isi kedua tabung ke dalam gelas ukur.",
      "Aduk perlahan dan perhatikan perubahan warna yang terjadi.",
      "Coba temukan semua kombinasi warna sekunder yang mungkin."
    ],
    "learningBenefits": [
      "Mengenalkan teori warna dasar dan pencampuran warna.",
      "Memberikan pengalaman observasi eksperimen sains sederhana.",
      "Merangsang rasa ingin tahu logis."
    ],
    "gameModes": [
      "SOLO",
      "DUEL",
      "SQUAD"
    ],
    "languageAvailability": {
      "portalLanguages": [
        "id",
        "en"
      ],
      "appInterfaceLanguages": [
        "Bahasa Indonesia"
      ],
      "schemaInLanguage": "id",
      "verifiedInterfaceNoteId": "Halaman portal dan antarmuka aplikasi live tersedia dalam Bahasa Indonesia.",
      "verifiedInterfaceNoteEn": "This portal product overview is available in English and Indonesian; the live in-game interface currently runs in Indonesian."
    },
    "deviceCompatibility": {
      "verifiedDevices": [
        "Interactive Flat Panel (IFP) / Smartboard",
        "Laptop & Desktop",
        "Tablet",
        "HP (Browser Web Modern)"
      ],
      "inputMethods": [
        "Layar sentuh (Touch)",
        "Mouse / Pointer",
        "Keyboard"
      ],
      "ifpNoteId": "Dapat dijalankan melalui browser web modern di Interactive Flat Panel (IFP) dan smartboard untuk aktivitas kelas bergiliran maupun mode lokal (SOLO, DUEL, SQUAD).",
      "ifpNoteEn": "Runs in modern web browsers on Interactive Flat Panels (IFP), interactive whiteboards, and smartboards for turn-based classroom play and local modes (SOLO, DUEL, SQUAD)."
    },
    "accessibility": {
      "isFree": true,
      "requiresLogin": false,
      "accessNoteId": "Gratis diakses langsung melalui browser web tanpa instalasi aplikasi.",
      "limitationsId": [
        "Memerlukan koneksi internet dan browser web modern untuk memuat aplikasi permainan.",
        "Tidak menyediakan sistem rapor otomatis atau ekspor nilai langsung ke LMS.",
        "Alamat URL lama (/game/belajar-angka) dipertahankan untuk kontinuitas tautan; konten aktual aplikasi adalah Lab Warna (eksperimen pencampuran warna), bukan latihan angka."
      ],
      "accessNoteEn": "Free to access directly in a modern web browser with no app installation required.",
      "limitationsEn": [
        "Requires an internet connection and a modern web browser to load the web app.",
        "Does not include automated report cards or direct score export to an LMS.",
        "The legacy URL path (/game/belajar-angka) is preserved for link continuity; the actual live app is Color Lab (color-mixing exploration), not a number drill."
      ]
    },
    "seoTitle": "Lab Warna | Game Edukasi Interaktif | Papan Interaktif",
    "metaDescription": "Bermain di laboratorium ajaib untuk bereksperimen mencampur berbagai warna dasar menjadi warna baru.",
    "keywords": [
      "lab warna anak",
      "eksperimen campur warna PAUD",
      "teori warna dasar TK SD",
      "sains anak usia dini"
    ],
    "relatedProducts": [
      {
        "id": "mewarnai",
        "href": "/game/mewarnai",
        "label": "Sayuran — Mewarnai Digital & Pengenalan Sayur"
      },
      {
        "id": "color-link-junior",
        "href": "/game/color-link-junior",
        "label": "Color Link Junior — Puzzle Logika Warna"
      }
    ],
    "relatedArticles": [
      {
        "href": "/panduan/memilih-game-edukasi-anak",
        "label": "Panduan Memilih Game Edukasi Anak PAUD & TK"
      }
    ],
    "en": {
      "officialName": "Lab Warna",
      "shortDescription": "Experiment in a virtual color laboratory by mixing primary colors to discover new secondary and target shades!",
      "fullDescription": "Lab Warna (accessible via its preserved route /game/belajar-angka) is an interactive early-science Learning Resource helping Pre-K and Elementary students experiment with mixing primary colors across 11 interactive color challenges.",
      "subject": "Early Science & Color Theory",
      "gradeRange": "Early Childhood (PAUD), Elementary (SD)",
      "mechanics": "Children mix primary colors across 11 interactive color-experiment challenges with voice guidance in SOLO, DUEL, and SQUAD modes.",
      "howToPlay": [
        "Select two test tubes containing primary colors (red, yellow, or blue).",
        "Pour both colors into the mixing beaker.",
        "Stir gently and watch the resulting color transformation.",
        "Experiment to discover all 11 target color combinations."
      ],
      "learningBenefits": [
        "Introduces primary colors and hands-on color mixing theory.",
        "Provides simple cause-and-effect science observation experience.",
        "Sparks curiosity and logical experimentation."
      ],
      "learningObjectives": [
        "Teach foundational color theory and primary-to-secondary color mixing.",
        "Support guided observation through safe virtual science experiments.",
        "Stimulate logical curiosity in Pre-K and Elementary learners."
      ],
      "seoTitle": "Lab Warna – Interactive Color Mixing Science Lab for Kids | Papan Interaktif",
      "metaDescription": "Experiment with mixing primary colors across 11 interactive challenges in Lab Warna, an early-science learning resource on Papan Interaktif."
    },
    "verificationStatus": "VERIFIED",
    "evidenceReferences": [
      "App.tsx & all_games.json (catalog metadata, howToPlay, educationalBenefits)",
      "Live HTTP 200 probe (https://color.papaninteraktif.com/; html lang=\"id\")",
      "PR03E Phase 1C live JS bundle audit (color.papaninteraktif.com: SOLO/DUEL/SQUAD modes, 11 color-mixing challenge targets, PAUD/TK/SD, Indonesian speechSynthesis, keyboard/touch)"
    ],
    "unresolvedQuestions": [],
    "enCanonicalUrl": "https://papaninteraktif.com/en/game/belajar-angka"
  },
  {
    "id": "Aksi Ambulans",
    "slug": "/game/Aksi%20Ambulans",
    "canonicalUrl": "https://papaninteraktif.com/game/Aksi%20Ambulans",
    "officialName": "Ambulans",
    "alternateNames": [
      "Pahlawan Ambulans"
    ],
    "productKind": "VideoGame",
    "shortDescription": "Buka jalan dan bantu mobil Ambulans melewati kemacetan agar cepat sampai ke rumah sakit.",
    "fullDescription": "Ambulans (berjudul Pahlawan Ambulans pada aplikasi live) adalah permainan puzzle logika spasial untuk anak PAUD, TK, dan SD yang melatih pemecahan masalah melalui tantangan membuka dan menyambung jalan bagi mobil ambulans.",
    "subject": "Logika Spasial & Pemecahan Masalah",
    "educationalLevel": "paud",
    "gradeRange": "PAUD, SD",
    "learningObjectives": [
      "Melatih pemikiran logis dan perencanaan spasial.",
      "Meningkatkan kemampuan pemecahan masalah (problem solving).",
      "Mengenalkan konsep simpati untuk memberikan jalan pada Ambulans."
    ],
    "mechanics": "Anak mengamati hambatan lalu lintas lalu menggeser atau menyusun jalur agar mobil ambulans dapat melaju lancar menuju rumah sakit.",
    "howToPlay": [
      "Perhatikan mobil Ambulans dan kendaraan lain yang menghalangi jalan.",
      "Geser kendaraan lain maju atau mundur untuk membuat jalan keluar.",
      "Arahkan Ambulans keluar dari area parkir menuju rumah sakit.",
      "Selesaikan teka-teki dengan jumlah geseran sesedikit mungkin."
    ],
    "learningBenefits": [
      "Melatih pemikiran logis dan perencanaan spasial.",
      "Meningkatkan kemampuan pemecahan masalah (problem solving).",
      "Mengenalkan konsep simpati untuk memberikan jalan pada Ambulans."
    ],
    "gameModes": [
      "SOLO",
      "DUEL",
      "SQUAD"
    ],
    "languageAvailability": {
      "portalLanguages": [
        "id",
        "en"
      ],
      "appInterfaceLanguages": [
        "Bahasa Indonesia"
      ],
      "schemaInLanguage": "id",
      "verifiedInterfaceNoteId": "Halaman portal dan antarmuka aplikasi live tersedia dalam Bahasa Indonesia.",
      "verifiedInterfaceNoteEn": "This portal product overview is available in English and Indonesian; the live in-game interface currently runs in Indonesian."
    },
    "deviceCompatibility": {
      "verifiedDevices": [
        "Interactive Flat Panel (IFP) / Smartboard",
        "Laptop & Desktop",
        "Tablet",
        "HP (Browser Web Modern)"
      ],
      "inputMethods": [
        "Layar sentuh (Touch)",
        "Mouse / Pointer",
        "Keyboard"
      ],
      "ifpNoteId": "Dapat dijalankan melalui browser web modern di Interactive Flat Panel (IFP) dan smartboard untuk aktivitas kelas bergiliran maupun mode lokal (SOLO, DUEL, SQUAD).",
      "ifpNoteEn": "Runs in modern web browsers on Interactive Flat Panels (IFP), interactive whiteboards, and smartboards for turn-based classroom play and local modes (SOLO, DUEL, SQUAD)."
    },
    "accessibility": {
      "isFree": true,
      "requiresLogin": false,
      "accessNoteId": "Gratis diakses langsung melalui browser web tanpa instalasi aplikasi.",
      "limitationsId": [
        "Memerlukan koneksi internet dan browser web modern untuk memuat aplikasi permainan.",
        "Tidak menyediakan sistem rapor otomatis atau ekspor nilai langsung ke LMS."
      ],
      "accessNoteEn": "Free to access directly in a modern web browser with no app installation required.",
      "limitationsEn": [
        "Requires an internet connection and a modern web browser to load the web app.",
        "Does not include automated report cards or direct score export to an LMS."
      ]
    },
    "seoTitle": "Ambulans | Game Edukasi Interaktif | Papan Interaktif",
    "metaDescription": "Buka jalan dan bantu mobil Ambulans melewati kemacetan agar cepat sampai ke rumah sakit.",
    "keywords": [
      "game puzzle ambulans anak",
      "pahlawan ambulans PAUD",
      "logika spasial TK SD",
      "game penyelamatan anak"
    ],
    "relatedProducts": [
      {
        "id": "water-hero-junior",
        "href": "/game/water-hero-junior",
        "label": "WATER HERO JUNIOR — Puzzle Logika Alur Air"
      },
      {
        "id": "Gass Damkar",
        "href": "/game/Gass%20Damkar",
        "label": "Damkar — Koordinasi Gerak & Keselamatan"
      },
      {
        "id": "color-link-junior",
        "href": "/game/color-link-junior",
        "label": "Color Link Junior — Puzzle Jalur Warna"
      }
    ],
    "relatedArticles": [
      {
        "href": "/panduan/memilih-game-edukasi-anak",
        "label": "Panduan Memilih Game Edukasi Anak PAUD & TK"
      }
    ],
    "en": {
      "officialName": "Ambulans",
      "shortDescription": "Clear the traffic jam and guide the Ambulance smoothly to the hospital in this spatial logic puzzle!",
      "fullDescription": "Ambulans (titled Pahlawan Ambulans in the live app) is a spatial sliding-block logic puzzle for Pre-K, Kindergarten, and Elementary children that builds problem-solving skills by clearing a path for the emergency ambulance.",
      "subject": "Spatial Logic & Problem Solving",
      "gradeRange": "Early Childhood (PAUD), Elementary (SD)",
      "mechanics": "Children examine blocked traffic lanes and slide surrounding vehicles forward or backward to clear a route so the ambulance reaches the hospital exit.",
      "howToPlay": [
        "Observe where the Ambulance and blocking vehicles are positioned on the grid.",
        "Slide other vehicles forward or backward along their lanes to clear space.",
        "Guide the Ambulance safely out of the traffic grid toward the hospital.",
        "Aim to solve each puzzle in as few moves as possible."
      ],
      "learningBenefits": [
        "Develops sequential logical thinking and spatial planning.",
        "Strengthens structured problem solving through trial and refinement.",
        "Fosters civic awareness about yielding the road to emergency ambulances."
      ],
      "learningObjectives": [
        "Train logical reasoning and multi-step spatial planning.",
        "Improve problem-solving persistence in young learners.",
        "Introduce civic empathy for emergency vehicles in daily traffic."
      ],
      "seoTitle": "Ambulans (Pahlawan Ambulans) – Spatial Traffic Logic Puzzle | Papan Interaktif",
      "metaDescription": "Clear traffic lanes and guide the ambulance to safety in Ambulans, a kid-friendly spatial logic puzzle in SOLO, DUEL, and SQUAD modes."
    },
    "verificationStatus": "VERIFIED",
    "evidenceReferences": [
      "App.tsx & all_games.json (catalog metadata, howToPlay, educationalBenefits)",
      "Live HTTP 200 probe (https://gamelogika.papaninteraktif.com//; html lang=\"id\")",
      "PR03E Phase 1C live inline JS audit (gamelogika.papaninteraktif.com: SOLO/DUEL/SQUAD modes, sliding traffic logic puzzle, keyboard/touch/mouse)"
    ],
    "unresolvedQuestions": [],
    "enCanonicalUrl": "https://papaninteraktif.com/en/game/Aksi%20Ambulans"
  },
  {
    "id": "Gass Damkar",
    "slug": "/game/Gass%20Damkar",
    "canonicalUrl": "https://papaninteraktif.com/game/Gass%20Damkar",
    "officialName": "Damkar",
    "alternateNames": [
      "GASS DAMKAR",
      "Firefighter Simulator Kids"
    ],
    "productKind": "VideoGame",
    "shortDescription": "Bantu petugas pemadam kebakaran (Damkar) mengarahkan selang air untuk memadamkan api dengan tepat.",
    "fullDescription": "Damkar (berjudul GASS DAMKAR pada aplikasi live) adalah permainan simulasi pemadam kebakaran edukatif untuk anak PAUD dan SD yang melatih koordinasi visual-motorik, ketepatan arah, dan pengenalan peran keselamatan pemadam kebakaran.",
    "subject": "Koordinasi Visual-Motorik & Keselamatan",
    "educationalLevel": "paud",
    "gradeRange": "PAUD, SD",
    "learningObjectives": [
      "Melatih koordinasi visual dan perhitungan sudut sederhana.",
      "Meningkatkan motorik halus dalam mengendalikan objek di layar.",
      "Mengenalkan profesi petugas pemadam kebakaran dan keselamatan dasar."
    ],
    "mechanics": "Anak mengamati titik api yang menyala lalu mengatur sudut dan arah semprotan selang air secara tepat untuk memadamkan api.",
    "howToPlay": [
      "Perhatikan titik sumber api yang menyala di gedung.",
      "Arahkan selang air dengan memutar sudut pancuran.",
      "Hitung kekuatan semprotan agar air tepat mengenai api.",
      "Padamkan seluruh titik api sebelum waktu habis."
    ],
    "learningBenefits": [
      "Melatih koordinasi visual dan perhitungan sudut sederhana.",
      "Meningkatkan motorik halus dalam mengendalikan objek di layar.",
      "Mengenalkan profesi petugas pemadam kebakaran dan keselamatan dasar."
    ],
    "gameModes": [
      "SOLO",
      "DUEL",
      "SQUAD"
    ],
    "languageAvailability": {
      "portalLanguages": [
        "id",
        "en"
      ],
      "appInterfaceLanguages": [
        "Bahasa Indonesia"
      ],
      "schemaInLanguage": "id",
      "verifiedInterfaceNoteId": "Halaman portal dan antarmuka aplikasi live tersedia dalam Bahasa Indonesia.",
      "verifiedInterfaceNoteEn": "This portal product overview is available in English and Indonesian; the live in-game interface currently runs in Indonesian."
    },
    "deviceCompatibility": {
      "verifiedDevices": [
        "Interactive Flat Panel (IFP) / Smartboard",
        "Laptop & Desktop",
        "Tablet",
        "HP (Browser Web Modern)"
      ],
      "inputMethods": [
        "Layar sentuh (Touch)",
        "Mouse / Pointer",
        "Keyboard"
      ],
      "ifpNoteId": "Dapat dijalankan melalui browser web modern di Interactive Flat Panel (IFP) dan smartboard untuk aktivitas kelas bergiliran maupun mode lokal (SOLO, DUEL, SQUAD).",
      "ifpNoteEn": "Runs in modern web browsers on Interactive Flat Panels (IFP), interactive whiteboards, and smartboards for turn-based classroom play and local modes (SOLO, DUEL, SQUAD)."
    },
    "accessibility": {
      "isFree": true,
      "requiresLogin": false,
      "accessNoteId": "Gratis diakses langsung melalui browser web tanpa instalasi aplikasi.",
      "limitationsId": [
        "Memerlukan koneksi internet dan browser web modern untuk memuat aplikasi permainan.",
        "Tidak menyediakan sistem rapor otomatis atau ekspor nilai langsung ke LMS."
      ],
      "accessNoteEn": "Free to access directly in a modern web browser with no app installation required.",
      "limitationsEn": [
        "Requires an internet connection and a modern web browser to load the web app.",
        "Does not include automated report cards or direct score export to an LMS."
      ]
    },
    "seoTitle": "Damkar | Game Edukasi Interaktif | Papan Interaktif",
    "metaDescription": "Bantu petugas pemadam kebakaran (Damkar) mengarahkan selang air untuk memadamkan api dengan tepat.",
    "keywords": [
      "game pemadam kebakaran anak",
      "gass damkar PAUD",
      "koordinasi visual motorik TK SD",
      "simulasi damkar edukasi"
    ],
    "relatedProducts": [
      {
        "id": "water-hero-junior",
        "href": "/game/water-hero-junior",
        "label": "WATER HERO JUNIOR — Puzzle Logika Air Anak"
      },
      {
        "id": "Aksi Ambulans",
        "href": "/game/Aksi%20Ambulans",
        "label": "Ambulans — Puzzle Logika Lalu Lintas"
      }
    ],
    "relatedArticles": [
      {
        "href": "/panduan/memilih-game-edukasi-anak",
        "label": "Panduan Memilih Game Edukasi Anak PAUD & TK"
      }
    ],
    "en": {
      "officialName": "Damkar",
      "shortDescription": "Help firefighters aim the water hose accurately to extinguish fires in a playful coordination challenge!",
      "fullDescription": "Damkar (titled GASS DAMKAR in the live app) is an interactive firefighter coordination game for Pre-K and Elementary students that develops visual-motor control, directional aiming, and basic fire-safety awareness.",
      "subject": "Visual-Motor Coordination & Safety",
      "gradeRange": "Early Childhood (PAUD), Elementary (SD)",
      "mechanics": "Children locate active fire spots and adjust water-stream angle and aim accurately using touch, mouse, or keyboard controls to put out fires.",
      "howToPlay": [
        "Spot where fire flames appear on the building.",
        "Adjust the nozzle angle to aim the water stream carefully.",
        "Estimate distance and angle so the water spray hits each target.",
        "Extinguish all fire spots before the round timer runs out."
      ],
      "learningBenefits": [
        "Builds visual-motor coordination and simple angle estimation.",
        "Improves fine-motor accuracy using touch, mouse, or keyboard controls.",
        "Introduces firefighter community roles and basic safety awareness."
      ],
      "learningObjectives": [
        "Strengthen hand-eye coordination and simple trajectory estimation.",
        "Develop fine control over on-screen objects via touch, mouse, or keyboard.",
        "Build awareness of firefighter roles and basic safety concepts."
      ],
      "seoTitle": "Damkar (GASS DAMKAR) – Kids Firefighter Aim & Coordination Game | Papan Interaktif",
      "metaDescription": "Aim the water hose and put out fires in Damkar (GASS DAMKAR), a coordination and safety game in SOLO, DUEL, and SQUAD modes on Papan Interaktif."
    },
    "verificationStatus": "VERIFIED",
    "evidenceReferences": [
      "App.tsx & all_games.json (catalog metadata, howToPlay, educationalBenefits)",
      "Live HTTP 200 probe (https://braingame.papaninteraktif.com//; html lang=\"id\")",
      "PR03E Phase 1C live inline JS audit (braingame.papaninteraktif.com: SOLO/DUEL/SQUAD modes, keydown keyboard support + touch/mouse)"
    ],
    "unresolvedQuestions": [],
    "enCanonicalUrl": "https://papaninteraktif.com/en/game/Gass%20Damkar"
  },
  {
    "id": "Jalur Huruf",
    "slug": "/game/Jalur%20Huruf",
    "canonicalUrl": "https://papaninteraktif.com/game/Jalur%20Huruf",
    "officialName": "Jalur Huruf",
    "alternateNames": [
      "Jalur Huruf Letter Tracing"
    ],
    "productKind": "VideoGame",
    "shortDescription": "Media interaktif untuk membimbing anak belajar menulis huruf dengan mengikuti pola garis (tracing).",
    "fullDescription": "Jalur Huruf adalah media permainan pra-menulis (letter tracing) interaktif untuk anak PAUD, TK, dan SD kelas rendah yang membimbing anak menelusuri bentuk huruf alfabet mengikuti pola garis panduan dengan jari maupun stylus IFP.",
    "subject": "Literasi Awal & Pra-Menulis",
    "educationalLevel": "paud",
    "gradeRange": "PAUD, SD",
    "learningObjectives": [
      "Melatih memori otot dan persiapan menulis secara fisik.",
      "Mengenalkan bentuk baku huruf alfabet.",
      "Meningkatkan koordinasi mata dan tangan secara presisi."
    ],
    "mechanics": "Anak menelusuri garis panduan (tracing) untuk belajar menulis huruf alfabet kapital dan huruf kecil (A–Z dan a–z) dengan panduan suara dalam mode SOLO, DUEL, dan SQUAD.",
    "howToPlay": [
      "Pilih huruf alfabet yang ingin dipelajari.",
      "Perhatikan titik awal dan tanda panah panduan.",
      "Gunakan jari untuk menelusuri garis (tracing) mengikuti arah panah.",
      "Selesaikan tarikan garis tanpa terputus hingga huruf terbentuk."
    ],
    "learningBenefits": [
      "Melatih memori otot dan persiapan menulis secara fisik.",
      "Mengenalkan bentuk baku huruf alfabet.",
      "Meningkatkan koordinasi mata dan tangan secara presisi."
    ],
    "gameModes": [
      "SOLO",
      "DUEL",
      "SQUAD"
    ],
    "languageAvailability": {
      "portalLanguages": [
        "id",
        "en"
      ],
      "appInterfaceLanguages": [
        "Bahasa Indonesia"
      ],
      "schemaInLanguage": "id",
      "verifiedInterfaceNoteId": "Halaman portal dan antarmuka aplikasi live tersedia dalam Bahasa Indonesia.",
      "verifiedInterfaceNoteEn": "This portal product overview is available in English and Indonesian; the live in-game interface currently runs in Indonesian."
    },
    "deviceCompatibility": {
      "verifiedDevices": [
        "Interactive Flat Panel (IFP) / Smartboard",
        "Laptop & Desktop",
        "Tablet",
        "HP (Browser Web Modern)"
      ],
      "inputMethods": [
        "Layar sentuh (Touch)",
        "Mouse / Pointer",
        "Keyboard"
      ],
      "ifpNoteId": "Dapat dijalankan melalui browser web modern di Interactive Flat Panel (IFP) dan smartboard untuk aktivitas kelas bergiliran maupun mode lokal (SOLO, DUEL, SQUAD).",
      "ifpNoteEn": "Runs in modern web browsers on Interactive Flat Panels (IFP), interactive whiteboards, and smartboards for turn-based classroom play and local modes (SOLO, DUEL, SQUAD)."
    },
    "accessibility": {
      "isFree": true,
      "requiresLogin": false,
      "accessNoteId": "Gratis diakses langsung melalui browser web tanpa instalasi aplikasi.",
      "limitationsId": [
        "Memerlukan koneksi internet dan browser web modern untuk memuat aplikasi permainan.",
        "Tidak menyediakan sistem rapor otomatis atau ekspor nilai langsung ke LMS."
      ],
      "accessNoteEn": "Free to access directly in a modern web browser with no app installation required.",
      "limitationsEn": [
        "Requires an internet connection and a modern web browser to load the web app.",
        "Does not include automated report cards or direct score export to an LMS."
      ]
    },
    "seoTitle": "Jalur Huruf | Game Edukasi Interaktif | Papan Interaktif",
    "metaDescription": "Media interaktif untuk membimbing anak belajar menulis huruf dengan mengikuti pola garis (tracing).",
    "keywords": [
      "game tracing huruf anak",
      "belajar menulis alfabet PAUD TK",
      "jalur huruf interaktif",
      "pra-menulis layar sentuh IFP"
    ],
    "relatedProducts": [
      {
        "id": "chicken-race-junior",
        "href": "/game/chicken-race-junior",
        "label": "CHICKEN RACE JUNIOR — Kampung Huruf & Angka"
      },
      {
        "id": "pendekar-balon",
        "href": "/game/pendekar-balon",
        "label": "Pendekar Balon — Pengenalan Huruf & Angka"
      },
      {
        "id": "jagoan-kata",
        "href": "/game/jagoan-kata",
        "label": "Jagoan Kata — Membaca & Suku Kata"
      }
    ],
    "relatedArticles": [
      {
        "href": "/panduan/memilih-game-edukasi-anak",
        "label": "Panduan Memilih Game Edukasi Anak PAUD & TK"
      }
    ],
    "en": {
      "officialName": "Jalur Huruf",
      "shortDescription": "An interactive letter-tracing game guiding young children to write uppercase and lowercase letters step by step.",
      "fullDescription": "Jalur Huruf is an interactive pre-writing letter-tracing game for Pre-K, Kindergarten, and early Elementary students guiding children along uppercase and lowercase alphabet stroke paths using finger touch, stylus, or mouse.",
      "subject": "Early Literacy & Pre-Writing",
      "gradeRange": "Early Childhood (PAUD), Elementary (SD)",
      "mechanics": "Children trace guided stroke paths to practice writing both uppercase and lowercase letters (A–Z and a–z) with voice guidance across SOLO, DUEL, and SQUAD modes.",
      "howToPlay": [
        "Choose an uppercase or lowercase alphabet letter to practice.",
        "Locate the starting dot and directional guide arrows.",
        "Trace smoothly along the stroke path with a finger, stylus, or pointer.",
        "Complete the continuous trace accurately to form the letter."
      ],
      "learningBenefits": [
        "Builds muscle memory and pre-writing hand readiness.",
        "Reinforces recognition of standard uppercase and lowercase letter forms.",
        "Improves fine-motor precision and hand-eye coordination."
      ],
      "learningObjectives": [
        "Develop directional stroke habits and muscle memory for early handwriting.",
        "Teach standard shapes of uppercase (A–Z) and lowercase (a–z) letters.",
        "Improve precise hand-eye coordination on touchscreens and IFP boards."
      ],
      "seoTitle": "Jalur Huruf – Interactive Alphabet Letter Tracing Game | Papan Interaktif",
      "metaDescription": "Practice uppercase and lowercase A–Z letter tracing with guided arrows and voice support in Jalur Huruf across SOLO, DUEL, and SQUAD modes."
    },
    "verificationStatus": "VERIFIED",
    "evidenceReferences": [
      "App.tsx & all_games.json (catalog metadata, howToPlay, educationalBenefits)",
      "Live HTTP 200 probe (https://gamehuruf.papaninteraktif.com//; html lang=\"id\")",
      "PR03E Phase 1C live JS bundle audit (gamehuruf.papaninteraktif.com: SOLO/DUEL/SQUAD modes, uppercase + lowercase alphabet A/a–Z/z array, PAUD/TK, speechSynthesis, keyboard/touch)"
    ],
    "unresolvedQuestions": [],
    "enCanonicalUrl": "https://papaninteraktif.com/en/game/Jalur%20Huruf"
  },
  {
    "id": "Petualangan Satu Garis",
    "slug": "/game/Petualangan%20Satu%20Garis",
    "canonicalUrl": "https://papaninteraktif.com/game/Petualangan%20Satu%20Garis",
    "officialName": "Satu Garis",
    "alternateNames": [
      "One Line Logic Puzzle"
    ],
    "productKind": "VideoGame",
    "shortDescription": "Hubungkan titik-titik dengan satu tarikan garis tanpa terputus untuk membentuk sebuah pola.",
    "fullDescription": "Satu Garis (URL legacy /game/Petualangan%20Satu%20Garis) adalah permainan puzzle logika satu tarikan garis (one-line puzzle) untuk anak PAUD dan SD yang melatih perencanaan gerak, fokus, dan penalaran pola tanpa mengangkat jari.",
    "subject": "Logika Alur & Perencanaan Gerak",
    "educationalLevel": "paud",
    "gradeRange": "PAUD, SD",
    "learningObjectives": [
      "Melatih logika alur dan pemikiran topologi dasar.",
      "Meningkatkan konsentrasi dan perencanaan langkah.",
      "Melatih kesabaran anak dalam mencoba berbagai alternatif solusi."
    ],
    "mechanics": "Anak menarik satu garis bersambung tanpa terputus melewati seluruh titik pada 20 pola teka-teki garis dalam mode SOLO, DUEL, dan SQUAD.",
    "howToPlay": [
      "Perhatikan sekumpulan titik yang membentuk suatu pola atau bentuk.",
      "Mulai dari satu titik awal.",
      "Tarik garis menghubungkan seluruh titik tanpa mengangkat jari.",
      "Selesaikan teka-teki tanpa melewati garis yang sama dua kali."
    ],
    "learningBenefits": [
      "Melatih logika alur dan pemikiran topologi dasar.",
      "Meningkatkan konsentrasi dan perencanaan langkah.",
      "Melatih kesabaran anak dalam mencoba berbagai alternatif solusi."
    ],
    "gameModes": [
      "SOLO",
      "DUEL",
      "SQUAD"
    ],
    "languageAvailability": {
      "portalLanguages": [
        "id",
        "en"
      ],
      "appInterfaceLanguages": [
        "Bahasa Indonesia"
      ],
      "schemaInLanguage": "id",
      "verifiedInterfaceNoteId": "Halaman portal dan antarmuka aplikasi live tersedia dalam Bahasa Indonesia.",
      "verifiedInterfaceNoteEn": "This portal product overview is available in English and Indonesian; the live in-game interface currently runs in Indonesian."
    },
    "deviceCompatibility": {
      "verifiedDevices": [
        "Interactive Flat Panel (IFP) / Smartboard",
        "Laptop & Desktop",
        "Tablet",
        "HP (Browser Web Modern)"
      ],
      "inputMethods": [
        "Layar sentuh (Touch)",
        "Mouse / Pointer",
        "Keyboard"
      ],
      "ifpNoteId": "Dapat dijalankan melalui browser web modern di Interactive Flat Panel (IFP) dan smartboard untuk aktivitas kelas bergiliran maupun mode lokal (SOLO, DUEL, SQUAD).",
      "ifpNoteEn": "Runs in modern web browsers on Interactive Flat Panels (IFP), interactive whiteboards, and smartboards for turn-based classroom play and local modes (SOLO, DUEL, SQUAD)."
    },
    "accessibility": {
      "isFree": true,
      "requiresLogin": false,
      "accessNoteId": "Gratis diakses langsung melalui browser web tanpa instalasi aplikasi.",
      "limitationsId": [
        "Memerlukan koneksi internet dan browser web modern untuk memuat aplikasi permainan.",
        "Tidak menyediakan sistem rapor otomatis atau ekspor nilai langsung ke LMS."
      ],
      "accessNoteEn": "Free to access directly in a modern web browser with no app installation required.",
      "limitationsEn": [
        "Requires an internet connection and a modern web browser to load the web app.",
        "Does not include automated report cards or direct score export to an LMS."
      ]
    },
    "seoTitle": "Satu Garis | Game Edukasi Interaktif | Papan Interaktif",
    "metaDescription": "Hubungkan titik-titik dengan satu tarikan garis tanpa terputus untuk membentuk sebuah pola.",
    "keywords": [
      "game puzzle satu garis",
      "one line logic puzzle anak",
      "logika alur PAUD SD",
      "game asah otak anak"
    ],
    "relatedProducts": [
      {
        "id": "color-link-junior",
        "href": "/game/color-link-junior",
        "label": "Color Link Junior — Puzzle Jalur Warna"
      },
      {
        "id": "cocok-logi",
        "href": "/game/cocok-logi",
        "label": "Cocok Logi — Puzzle Bentuk & Pola"
      },
      {
        "id": "kancil",
        "href": "/game/kancil",
        "label": "Jalan Kancil — Logika Jalur"
      }
    ],
    "relatedArticles": [
      {
        "href": "/panduan/memilih-game-edukasi-anak",
        "label": "Panduan Memilih Game Edukasi Anak PAUD & TK"
      }
    ],
    "en": {
      "officialName": "Satu Garis",
      "shortDescription": "Connect all dots in one continuous stroke without lifting your finger or retracing any line across 20 puzzles!",
      "fullDescription": "Satu Garis (accessible via preserved URL /game/Petualangan%20Satu%20Garis) is an interactive one-line path logic puzzle for Pre-K and Elementary children building move planning, focus, and pattern reasoning across 20 graph levels.",
      "subject": "Path Logic & Move Planning",
      "gradeRange": "Early Childhood (PAUD), Elementary (SD)",
      "mechanics": "Children draw one continuous line passing through every point across 20 path-puzzle patterns without repeating edges in SOLO, DUEL, and SQUAD modes.",
      "howToPlay": [
        "Inspect the arrangement of connected dots forming each geometric pattern.",
        "Pick a strategic starting node.",
        "Drag one continuous line through all paths without lifting your finger or pointer.",
        "Complete the figure without crossing over any existing edge twice."
      ],
      "learningBenefits": [
        "Develops sequential path logic and intuitive graph thinking.",
        "Strengthens concentration and forward step planning.",
        "Encourages patient trial-and-error problem solving across 20 puzzle levels."
      ],
      "learningObjectives": [
        "Introduce path-traversal logic and basic topological reasoning.",
        "Build sustained focus and multi-step path planning.",
        "Encourage resilience when testing alternative route solutions."
      ],
      "seoTitle": "Satu Garis – 20-Level One-Line Logic Puzzle for Kids | Papan Interaktif",
      "metaDescription": "Solve 20 single-stroke path puzzles without lifting your finger in Satu Garis! Supports SOLO, DUEL, and SQUAD modes on Papan Interaktif."
    },
    "verificationStatus": "VERIFIED",
    "evidenceReferences": [
      "App.tsx & all_games.json (catalog metadata, howToPlay, educationalBenefits)",
      "Live HTTP 200 probe (https://gamegaris.papaninteraktif.com/; html lang=\"id\")",
      "PR03E Phase 1C live JS bundle audit (gamegaris.papaninteraktif.com: SOLO/DUEL/SQUAD modes, 20 edge-graph path puzzles, Indonesian speechSynthesis, keyboard/touch)"
    ],
    "unresolvedQuestions": [],
    "enCanonicalUrl": "https://papaninteraktif.com/en/game/Petualangan%20Satu%20Garis"
  },
  {
    "id": "gabung-ceria",
    "slug": "/game/gabung-ceria",
    "canonicalUrl": "https://papaninteraktif.com/game/gabung-ceria",
    "officialName": "Gabung Ceria",
    "alternateNames": [
      "Happy Merge"
    ],
    "productKind": "VideoGame",
    "shortDescription": "Permainan menjatuhkan dan menggabungkan objek serupa agar menjadi lebih besar (gaya permainan Suika).",
    "fullDescription": "Gabung Ceria adalah game puzzle edukasi bergaya Suika untuk anak PAUD dan SD yang mengajak siswa menjatuhkan dan menggabungkan objek buah, bentuk, maupun hewan serupa agar berkembang menjadi lebih besar dalam mode SOLO, DUEL, dan SQUAD.",
    "subject": "Logika Ruang & Fisika Sederhana",
    "educationalLevel": "general",
    "gradeRange": "PAUD, SD",
    "learningObjectives": [
      "Mengenalkan konsep ukuran dan hukum fisika sentuhan ringan.",
      "Melatih perencanaan spasial agar tumpukan tidak melewati batas.",
      "Meningkatkan strategi visual secara menyenangkan."
    ],
    "mechanics": "Anak menggeser posisi objek buah, bentuk, atau hewan di bagian atas layar lalu menjatuhkannya agar dua objek identik bergabung menjadi lebih besar tanpa memenuhi batas wadah, tersedia dalam mode SOLO, DUEL, dan SQUAD.",
    "howToPlay": [
      "Perhatikan objek (buah atau bentuk) yang muncul di atas layar.",
      "Geser objek ke kiri atau kanan untuk menentukan posisi jatuh.",
      "Jatuhkan objek agar menyentuh objek lain yang identik.",
      "Dua objek identik akan bergabung menjadi satu objek yang lebih besar."
    ],
    "learningBenefits": [
      "Mengenalkan konsep ukuran dan hukum fisika sentuhan ringan.",
      "Melatih perencanaan spasial agar tumpukan tidak melewati batas.",
      "Meningkatkan strategi visual secara menyenangkan."
    ],
    "gameModes": [
      "SOLO",
      "DUEL",
      "SQUAD"
    ],
    "languageAvailability": {
      "portalLanguages": [
        "id",
        "en"
      ],
      "appInterfaceLanguages": [
        "Bahasa Indonesia"
      ],
      "schemaInLanguage": "id",
      "verifiedInterfaceNoteId": "Halaman portal dan antarmuka aplikasi live tersedia dalam Bahasa Indonesia.",
      "verifiedInterfaceNoteEn": "This portal product overview is available in English and Indonesian; the live in-game interface currently runs in Indonesian."
    },
    "deviceCompatibility": {
      "verifiedDevices": [
        "Interactive Flat Panel (IFP) / Smartboard",
        "Laptop & Desktop",
        "Tablet",
        "HP (Browser Web Modern)"
      ],
      "inputMethods": [
        "Layar sentuh (Touch)",
        "Mouse / Pointer"
      ],
      "ifpNoteId": "Dapat dijalankan melalui browser web modern di Interactive Flat Panel (IFP) dan smartboard untuk aktivitas kelas bergiliran maupun mode lokal (SOLO, DUEL, SQUAD).",
      "ifpNoteEn": "Runs in modern web browsers on Interactive Flat Panels (IFP), interactive whiteboards, and smartboards for turn-based classroom play and local modes (SOLO, DUEL, SQUAD)."
    },
    "accessibility": {
      "isFree": true,
      "requiresLogin": false,
      "accessNoteId": "Gratis diakses langsung melalui browser web tanpa instalasi aplikasi.",
      "limitationsId": [
        "Memerlukan koneksi internet dan browser web modern untuk memuat aplikasi permainan.",
        "Tidak menyediakan sistem rapor otomatis atau ekspor nilai langsung ke LMS."
      ],
      "accessNoteEn": "Free to access directly in a modern web browser with no app installation required.",
      "limitationsEn": [
        "Requires an internet connection and a modern web browser to load the web app.",
        "Does not include automated report cards or direct score export to an LMS."
      ]
    },
    "seoTitle": "Gabung Ceria | Game Edukasi Interaktif | Papan Interaktif",
    "metaDescription": "Permainan menjatuhkan dan menggabungkan objek serupa agar menjadi lebih besar (gaya permainan Suika).",
    "keywords": [
      "game gabung buah edukasi",
      "gabung ceria PAUD SD",
      "logika ruang anak",
      "puzzle fisika sederhana"
    ],
    "relatedProducts": [
      {
        "id": "cocok-logi",
        "href": "/game/cocok-logi",
        "label": "Cocok Logi — Puzzle Bentuk & Pola"
      },
      {
        "id": "water-hero-junior",
        "href": "/game/water-hero-junior",
        "label": "WATER HERO JUNIOR — Puzzle Logika Air"
      }
    ],
    "relatedArticles": [
      {
        "href": "/panduan/memilih-game-edukasi-anak",
        "label": "Panduan Memilih Game Edukasi Anak PAUD & TK"
      }
    ],
    "en": {
      "officialName": "Gabung Ceria",
      "shortDescription": "Drop and merge matching fruits, shapes, and animals into bigger items in a Suika-style spatial physics puzzle!",
      "fullDescription": "Gabung Ceria is an interactive Suika-style merge puzzle for Pre-K and Elementary students where children drop and combine matching fruits, shapes, or animals to grow larger ones across SOLO, DUEL, and SQUAD modes.",
      "subject": "Spatial Logic & Simple Physics",
      "gradeRange": "Early Childhood (PAUD), Elementary (SD)",
      "mechanics": "Children position fruits, shapes, or animals across the top of the container and drop them so matching pairs merge into larger items without overflowing, playable in SOLO, DUEL, and SQUAD modes.",
      "howToPlay": [
        "Check the fruit, shape, or animal appearing at the top of the container.",
        "Slide left or right to choose the best drop spot.",
        "Release the item so it touches an identical neighbor.",
        "Watch identical items merge into a larger tier while keeping the stack below the rim."
      ],
      "learningBenefits": [
        "Introduces size progression and gentle touch-based physics intuition.",
        "Develops spatial foresight so stacked items do not overflow the container.",
        "Encourages visual strategy in an engaging solo or group puzzle format."
      ],
      "learningObjectives": [
        "Introduce relative sizing and simple collision/drop physics.",
        "Strengthen spatial planning to manage container capacity.",
        "Develop visual strategy and prediction in SOLO, DUEL, and SQUAD play."
      ],
      "seoTitle": "Gabung Ceria – Suika-Style Kids Merge & Spatial Puzzle | Papan Interaktif",
      "metaDescription": "Drop and merge matching fruits, shapes, and animals in Gabung Ceria, a Suika-style spatial puzzle in SOLO, DUEL, and SQUAD modes on Papan Interaktif."
    },
    "verificationStatus": "VERIFIED",
    "evidenceReferences": [
      "App.tsx & all_games.json (catalog metadata, howToPlay, educationalBenefits)",
      "Live HTTP 200 probe (https://suika.papaninteraktif.com/; html lang=\"id\")",
      "PR03E Phase 1A owner confirmation (PAUD/SD, fruit/shape/animal merge mechanics, SOLO/DUEL/SQUAD)"
    ],
    "unresolvedQuestions": [],
    "enCanonicalUrl": "https://papaninteraktif.com/en/game/gabung-ceria"
  },
  {
    "id": "dunia-hewan",
    "slug": "/game/dunia-hewan",
    "canonicalUrl": "https://papaninteraktif.com/game/dunia-hewan",
    "officialName": "Dunia Hewan",
    "alternateNames": [
      "Dunia Hewan: Ayo Beri Makan!"
    ],
    "productKind": "VideoGame",
    "shortDescription": "Mengenal jenis makanan setiap hewan. Pasangkan makanan yang tepat untuk satwa kesayanganmu.",
    "fullDescription": "Dunia Hewan (berjudul Dunia Hewan: Ayo Beri Makan! pada aplikasi live) adalah game edukasi PAUD dan SD yang mengenalkan beragam satwa serta jenis makanannya melalui aktivitas mencocokkan secara interaktif.",
    "subject": "Sains Awal & Pengenalan Satwa",
    "educationalLevel": "paud",
    "gradeRange": "PAUD, SD",
    "learningObjectives": [
      "Mengenalkan pengetahuan dasar IPA tentang jenis hewan dan makanannya.",
      "Melatih kemampuan klasifikasi dan pencocokan.",
      "Membangun rasa empati terhadap makhluk hidup."
    ],
    "mechanics": "Anak mengamati satwa (44 entri pencocokan hewan dan makanannya) lalu melakukan pencocokan seret-dan-lepas (drag-and-drop) dengan umpan balik efek suara interaktif.",
    "howToPlay": [
      "Lihat hewan lucu yang sedang lapar di layar.",
      "Perhatikan berbagai jenis makanan yang disediakan di sekitarnya.",
      "Tarik makanan yang tepat dan berikan kepada hewan tersebut (misal: pisang untuk monyet).",
      "Pelajari respons gembira hewan saat diberi makanan yang benar."
    ],
    "learningBenefits": [
      "Mengenalkan pengetahuan dasar IPA tentang jenis hewan dan makanannya.",
      "Melatih kemampuan klasifikasi dan pencocokan.",
      "Membangun rasa empati terhadap makhluk hidup."
    ],
    "gameModes": [],
    "languageAvailability": {
      "portalLanguages": [
        "id",
        "en"
      ],
      "appInterfaceLanguages": [
        "Bahasa Indonesia"
      ],
      "schemaInLanguage": "id",
      "verifiedInterfaceNoteId": "Halaman portal dan antarmuka aplikasi live tersedia dalam Bahasa Indonesia.",
      "verifiedInterfaceNoteEn": "This portal product overview is available in English and Indonesian; the live in-game interface currently runs in Indonesian."
    },
    "deviceCompatibility": {
      "verifiedDevices": [
        "Interactive Flat Panel (IFP) / Smartboard",
        "Laptop & Desktop",
        "Tablet",
        "HP (Browser Web Modern)"
      ],
      "inputMethods": [
        "Layar sentuh (Touch)",
        "Mouse / Pointer"
      ],
      "ifpNoteId": "Dapat dijalankan melalui browser web modern di Interactive Flat Panel (IFP) dan smartboard untuk demonstrasi guru maupun aktivitas bergiliran siswa di depan kelas.",
      "ifpNoteEn": "Runs in modern web browsers on Interactive Flat Panels (IFP), interactive whiteboards, and smartboards for teacher demonstrations and turn-based student activities at the board."
    },
    "accessibility": {
      "isFree": true,
      "requiresLogin": false,
      "accessNoteId": "Gratis diakses langsung melalui browser web tanpa instalasi aplikasi.",
      "limitationsId": [
        "Memerlukan koneksi internet dan browser web modern untuk memuat aplikasi permainan.",
        "Tidak menyediakan sistem rapor otomatis atau ekspor nilai langsung ke LMS."
      ],
      "accessNoteEn": "Free to access directly in a modern web browser with no app installation required.",
      "limitationsEn": [
        "Requires an internet connection and a modern web browser to load the web app.",
        "Does not include automated report cards or direct score export to an LMS."
      ]
    },
    "seoTitle": "Dunia Hewan | Game Edukasi Interaktif | Papan Interaktif",
    "metaDescription": "Mengenal jenis makanan setiap hewan. Pasangkan makanan yang tepat untuk satwa kesayanganmu.",
    "keywords": [
      "game mengenal hewan dan makanannya",
      "dunia hewan PAUD TK",
      "sains awal anak usia dini",
      "animal match kids"
    ],
    "relatedProducts": [
      {
        "id": "rimba-pedia",
        "href": "/game/rimba-pedia",
        "label": "Rimba Pedia — Eksplorasi Zoologi IPA"
      },
      {
        "id": "mewarnai",
        "href": "/game/mewarnai",
        "label": "Sayuran — Mewarnai Digital & Pengenalan Sayur"
      }
    ],
    "relatedArticles": [
      {
        "href": "/panduan/memilih-game-edukasi-anak",
        "label": "Panduan Memilih Game Edukasi Anak PAUD & TK"
      }
    ],
    "en": {
      "officialName": "Dunia Hewan",
      "shortDescription": "Discover what animals eat! Drag and drop the right food to feed friendly animals in an interactive matching activity.",
      "fullDescription": "Dunia Hewan (titled Dunia Hewan: Ayo Beri Makan! in the live app) is an interactive early-science animal-feeding game for Pre-K and Elementary students introducing animal species and their diets through drag-and-drop matching.",
      "subject": "Early Science & Animal Recognition",
      "gradeRange": "Early Childhood (PAUD), Elementary (SD)",
      "mechanics": "Children observe animals across 44 animal-and-food matching entries and drag each food item to the matching animal with interactive sound-effect feedback.",
      "howToPlay": [
        "Look closely at the hungry animal displayed on screen.",
        "Observe the food items arranged nearby.",
        "Drag the matching food item (such as a banana for the monkey) to feed the animal.",
        "Enjoy the cheerful audio reaction when you pick the right match."
      ],
      "learningBenefits": [
        "Introduces foundational life-science knowledge about animals and their diets.",
        "Develops visual categorization and drag-and-drop matching skills.",
        "Encourages care and empathy toward living creatures."
      ],
      "learningObjectives": [
        "Build early science awareness of animal species and their natural foods.",
        "Strengthen visual classification and accurate matching.",
        "Foster empathy and curiosity about wildlife."
      ],
      "seoTitle": "Dunia Hewan – Interactive Animal Diet Matching Game | Papan Interaktif",
      "metaDescription": "Help hungry animals find their favorite foods across 44 matching pairs in Dunia Hewan, an early-science drag-and-drop game on Papan Interaktif."
    },
    "verificationStatus": "PARTIALLY_VERIFIED",
    "evidenceReferences": [
      "App.tsx & all_games.json (catalog metadata, howToPlay, educationalBenefits)",
      "Live HTTP 200 probe (https://animal-match-kids.papaninteraktif.com/; html lang=\"id\")",
      "PR03E Phase 1A owner confirmation (PAUD/SD, animal-food drag-and-drop matching; game modes intentionally unconfirmed/not fabricated)",
      "PR03E Phase 1C live inline JS audit (animal-match-kids.papaninteraktif.com: 44 animal-food matching entries, Web Audio sound effects confirmed; gameModes kept empty pending explicit owner confirmation of mode UI)"
    ],
    "unresolvedQuestions": [
      "Konfirmasi pemilik apakah mode multipemain aktif pada antarmuka pengguna live (kode inline memuat variabel currentMode, namun mode tidak diklaim tanpa konfirmasi pemilik)."
    ],
    "enCanonicalUrl": "https://papaninteraktif.com/en/game/dunia-hewan"
  },
  {
    "id": "basket-angka-junior",
    "slug": "/game/basket-angka-junior",
    "canonicalUrl": "https://papaninteraktif.com/game/basket-angka-junior",
    "officialName": "Basket Angka Junior",
    "alternateNames": [
      "Basket Angka Junior 3D"
    ],
    "productKind": "VideoGame",
    "shortDescription": "Belajar bilangan sambil bermain basket! Game matematika interaktif untuk PAUD, TK, dan SD kelas 1–3. Tersedia mode Solo, Duel, Trio, dan Squad.",
    "fullDescription": "Basket Angka Junior adalah game matematika interaktif 3D untuk anak PAUD, TK, dan SD kelas 1–3 yang mengajak siswa belajar bilangan, urutan angka, serta penjumlahan dan pengurangan dasar sambil bermain basket dalam empat mode bermain.",
    "subject": "Matematika & Numerasi",
    "educationalLevel": "paud",
    "gradeRange": "PAUD/TK, SD Kelas 1–3",
    "learningObjectives": [
      "Mengenalkan konsep bilangan dan urutan angka secara visual dan interaktif.",
      "Melatih kecepatan berhitung dan ketangkasan mental anak sejak usia dini.",
      "Mendukung aktivitas interaktif di layar sentuh IFP (Interactive Flat Panel) untuk kolaborasi kelas.",
      "Membangun sportivitas dan kerjasama tim melalui mode multipemain (Duel, Trio, dan Squad)."
    ],
    "mechanics": "Siswa memilih bola angka jawaban yang tepat untuk dimasukkan ke ring basket 3D pada mode SOLO, DUEL, TRIO, dan SQUAD.",
    "howToPlay": [
      "Pilih jenjang kelas (PAUD/TK, Kelas 1, 2, atau 3) dan mode bermain (Solo, Duel, Trio, atau Squad).",
      "Perhatikan tantangan angka atau soal matematika yang muncul di layar ring basket.",
      "Pilih jawaban yang benar untuk melakukan tembakan bola otomatis ke keranjang basket (SWISH!).",
      "Raih kombo beruntun dan kumpulkan skor tertinggi di papan juara Champions Arena!"
    ],
    "learningBenefits": [
      "Mengenalkan konsep bilangan dan urutan angka secara visual dan interaktif.",
      "Melatih kecepatan berhitung dan ketangkasan mental anak sejak usia dini.",
      "Mendukung aktivitas interaktif di layar sentuh IFP (Interactive Flat Panel) untuk kolaborasi kelas.",
      "Membangun sportivitas dan kerjasama tim melalui mode multipemain (Duel, Trio, dan Squad)."
    ],
    "gameModes": [
      "SOLO",
      "DUEL",
      "TRIO",
      "SQUAD"
    ],
    "languageAvailability": {
      "portalLanguages": [
        "id",
        "en"
      ],
      "appInterfaceLanguages": [
        "Bahasa Indonesia"
      ],
      "schemaInLanguage": "id",
      "verifiedInterfaceNoteId": "Halaman portal dan antarmuka aplikasi live tersedia dalam Bahasa Indonesia.",
      "verifiedInterfaceNoteEn": "This portal product overview is available in English and Indonesian; the live in-game interface currently runs in Indonesian."
    },
    "deviceCompatibility": {
      "verifiedDevices": [
        "Interactive Flat Panel (IFP) / Smartboard",
        "Laptop & Desktop",
        "Tablet",
        "HP (Browser Web Modern)"
      ],
      "inputMethods": [
        "Layar sentuh (Touch)",
        "Mouse / Pointer"
      ],
      "ifpNoteId": "Dapat dijalankan melalui browser web modern di Interactive Flat Panel (IFP) dan smartboard untuk aktivitas kelas bergiliran maupun mode lokal (SOLO, DUEL, TRIO, SQUAD).",
      "ifpNoteEn": "Runs in modern web browsers on Interactive Flat Panels (IFP), interactive whiteboards, and smartboards for turn-based classroom play and local modes (SOLO, DUEL, TRIO, SQUAD)."
    },
    "accessibility": {
      "isFree": true,
      "requiresLogin": false,
      "accessNoteId": "Gratis diakses langsung melalui browser web tanpa instalasi aplikasi.",
      "limitationsId": [
        "Memerlukan koneksi internet dan browser web modern untuk memuat aplikasi permainan.",
        "Tidak menyediakan sistem rapor otomatis atau ekspor nilai langsung ke LMS."
      ],
      "accessNoteEn": "Free to access directly in a modern web browser with no app installation required.",
      "limitationsEn": [
        "Requires an internet connection and a modern web browser to load the web app.",
        "Does not include automated report cards or direct score export to an LMS."
      ]
    },
    "seoTitle": "Basket Angka Junior – Game Matematika Interaktif untuk Anak",
    "metaDescription": "Belajar bilangan sambil bermain basket! Game matematika interaktif untuk PAUD, TK, dan SD kelas 1–3. Tersedia mode Solo, Duel, Trio, dan Squad.",
    "keywords": [
      "game matematika PAUD TK SD",
      "basket angka junior",
      "belajar berhitung 3D anak",
      "game numerasi IFP"
    ],
    "relatedProducts": [
      {
        "id": "junior-race-academy",
        "href": "/game/junior-race-academy",
        "label": "JUNIOR RACE ACADEMY — Balap Matematika & Kata"
      },
      {
        "id": "chicken-race-junior",
        "href": "/game/chicken-race-junior",
        "label": "CHICKEN RACE JUNIOR — Balap Huruf, Angka & Buah"
      },
      {
        "id": "wonder-math-arena",
        "href": "/game/wonder-math-arena",
        "label": "Wonder Math Arena — Numerasi SD 1–6"
      }
    ],
    "relatedArticles": [
      {
        "href": "/jurnal-guru/pembelajaran-matematika-interaktif-menggunakan-ifp",
        "label": "Pembelajaran Matematika Interaktif Menggunakan IFP"
      },
      {
        "href": "/jurnal-guru/pembelajaran-kolaboratif-menggunakan-ifp-di-kelas",
        "label": "Pembelajaran Kolaboratif Menggunakan IFP di Kelas"
      }
    ],
    "en": {
      "officialName": "Basket Angka Junior",
      "shortDescription": "Learn numbers while shooting hoops! A 3D interactive math basketball game for Pre-K, Kindergarten, and Grades 1–3 in Solo, Duel, Trio, and Squad modes.",
      "fullDescription": "Basket Angka Junior is an interactive 3D basketball math game for Pre-K, Kindergarten, and Elementary Grades 1–3 helping young children practice number recognition, number sequencing, and basic addition and subtraction across SOLO, DUEL, TRIO, and SQUAD modes.",
      "subject": "Mathematics & Numeracy",
      "gradeRange": "Pre-K / Kindergarten (PAUD/TK), Elementary Grades 1–3",
      "mechanics": "Students pick the basketball carrying the matching number or arithmetic answer to score in the 3D hoop across SOLO, DUEL, TRIO, and SQUAD modes.",
      "howToPlay": [
        "Select a grade level (Pre-K/TK, Grade 1, 2, or 3) and game mode (Solo, Duel, Trio, or Squad).",
        "Read the target number challenge or simple math prompt above the hoop.",
        "Tap the correct numbered basketball to shoot and score a swish.",
        "Build streaks and climb the Champions Arena scoreboard."
      ],
      "learningBenefits": [
        "Introduces number recognition, counting order, and basic operations visually.",
        "Builds early mental-math quickness and number confidence.",
        "Supports active classroom collaboration on Interactive Flat Panels (IFP).",
        "Encourages teamwork and sportsmanship across Solo, Duel, Trio, and Squad modes."
      ],
      "learningObjectives": [
        "Strengthen number sense and sequence recognition for Pre-K to Grade 3 learners.",
        "Improve speed and accuracy with early addition and subtraction.",
        "Support collaborative touchscreen classroom activities on IFP displays."
      ],
      "seoTitle": "Basket Angka Junior – 3D Kids Math Basketball Game | Papan Interaktif",
      "metaDescription": "Play Basket Angka Junior, a 3D math basketball game for Pre-K, Kindergarten, and Grades 1–3 with SOLO, DUEL, TRIO, and SQUAD modes."
    },
    "verificationStatus": "VERIFIED",
    "evidenceReferences": [
      "App.tsx & all_games.json (catalog metadata, howToPlay, educationalBenefits)",
      "Live HTTP 200 probe (https://math-basketball.papaninteraktif.com/; html lang=\"id\")",
      "PR03E Phase 1 owner-confirmed specifications",
      "PR03E Phase 1A owner confirmation (PAUD/TK & SD 1–3, SOLO/DUEL/TRIO/SQUAD)"
    ],
    "unresolvedQuestions": [],
    "enCanonicalUrl": "https://papaninteraktif.com/en/game/basket-angka-junior"
  },
  {
    "id": "junior-race-academy",
    "slug": "/game/junior-race-academy",
    "canonicalUrl": "https://papaninteraktif.com/game/junior-race-academy",
    "officialName": "JUNIOR RACE ACADEMY",
    "alternateNames": [],
    "productKind": "VideoGame",
    "shortDescription": "Balapan edukatif seru untuk PAUD, TK, dan SD kelas 1–3! Jawab tantangan matematika, hitung gambar, dan gambar & kata sambil berlomba bersama teman dalam mode DUEL 2 pemain atau SQUAD 4 pemain.",
    "fullDescription": "JUNIOR RACE ACADEMY adalah game balap edukatif multipemain untuk anak PAUD, TK, dan SD kelas 1–3 yang melatih matematika dasar, hitung gambar, serta literasi gambar dan kata dalam mode kompetitif DUEL (2 pemain) dan SQUAD (4 pemain). Produk ini berdiri terpisah dari Chicken Race Junior.",
    "subject": "Matematika, Numerasi & Literasi",
    "educationalLevel": "paud",
    "gradeRange": "PAUD/TK, SD Kelas 1–3",
    "learningObjectives": [
      "Melatih kemampuan numerasi dasar melalui soal matematika dan aktivitas hitung gambar yang visual dan menarik.",
      "Mengembangkan literasi awal serta pengenalan kosakata anak lewat aktivitas gambar & kata.",
      "Mendukung pembelajaran aktif dan ice breaking kelas menggunakan mode DUEL 2 pemain maupun SQUAD 4 pemain pada layar sentuh IFP.",
      "Meningkatkan fokus, ketelitian, dan sportivitas berkompetisi secara positif sejak usia PAUD/TK dan SD kelas 1–3."
    ],
    "mechanics": "Siswa berlomba mencapai garis finis dengan menjawab tantangan matematika dasar, hitung gambar, serta gambar dan kata secara bergiliran atau bersamaan dalam mode DUEL (2 pemain) dan SQUAD (4 pemain).",
    "howToPlay": [
      "Buka Junior Race Academy langsung melalui browser tanpa instalasi.",
      "Pilih mode bermain: DUEL (2 pemain) atau SQUAD (4 pemain) dalam satu layar.",
      "Pilih aktivitas belajar yang diinginkan: Matematika, Hitung Gambar, atau Gambar & Kata sesuai jenjang PAUD/TK hingga SD kelas 1–3.",
      "Jawab setiap tantangan dengan tepat pada panel pemain masing-masing agar kendaraan melaju menuju garis finis.",
      "Rayakan hasil balapan bersama teman dan mainkan kembali dengan kategori tantangan lainnya!"
    ],
    "learningBenefits": [
      "Melatih kemampuan numerasi dasar melalui soal matematika dan aktivitas hitung gambar yang visual dan menarik.",
      "Mengembangkan literasi awal serta pengenalan kosakata anak lewat aktivitas gambar & kata.",
      "Mendukung pembelajaran aktif dan ice breaking kelas menggunakan mode DUEL 2 pemain maupun SQUAD 4 pemain pada layar sentuh IFP.",
      "Meningkatkan fokus, ketelitian, dan sportivitas berkompetisi secara positif sejak usia PAUD/TK dan SD kelas 1–3."
    ],
    "gameModes": [
      "DUEL (2 Pemain)",
      "SQUAD (4 Pemain)"
    ],
    "languageAvailability": {
      "portalLanguages": [
        "id",
        "en"
      ],
      "appInterfaceLanguages": [
        "Bahasa Indonesia"
      ],
      "schemaInLanguage": "id",
      "verifiedInterfaceNoteId": "Halaman portal dan antarmuka aplikasi live tersedia dalam Bahasa Indonesia.",
      "verifiedInterfaceNoteEn": "This portal product overview is available in English and Indonesian; the live in-game interface currently runs in Indonesian."
    },
    "deviceCompatibility": {
      "verifiedDevices": [
        "Interactive Flat Panel (IFP) / Smartboard",
        "Laptop & Desktop",
        "Tablet",
        "HP (Browser Web Modern)"
      ],
      "inputMethods": [
        "Layar sentuh (Touch)",
        "Mouse / Pointer"
      ],
      "ifpNoteId": "Dapat dijalankan melalui browser web modern di Interactive Flat Panel (IFP) dan smartboard untuk aktivitas kelas bergiliran maupun mode lokal (DUEL (2 Pemain), SQUAD (4 Pemain)).",
      "ifpNoteEn": "Runs in modern web browsers on Interactive Flat Panels (IFP), interactive whiteboards, and smartboards for turn-based classroom play and local modes (DUEL 2 Players, SQUAD 4 Players)."
    },
    "accessibility": {
      "isFree": true,
      "requiresLogin": false,
      "accessNoteId": "Gratis diakses langsung melalui browser web tanpa instalasi aplikasi.",
      "limitationsId": [
        "Memerlukan koneksi internet dan browser web modern untuk memuat aplikasi permainan.",
        "Tidak menyediakan sistem rapor otomatis atau ekspor nilai langsung ke LMS.",
        "Mendukung mode DUEL (2 pemain) dan SQUAD (4 pemain) tanpa mode SOLO; berdiri terpisah dari Chicken Race Junior dengan tema dan mekanik berbeda."
      ],
      "accessNoteEn": "Free to access directly in a modern web browser with no app installation required.",
      "limitationsEn": [
        "Requires an internet connection and a modern web browser to load the web app.",
        "Does not include automated report cards or direct score export to an LMS.",
        "Supports DUEL (2 players) and SQUAD (4 players) without a SOLO mode; stands as a separate game from Chicken Race Junior with its own theme and mechanics."
      ]
    },
    "seoTitle": "JUNIOR RACE ACADEMY – Game Balap Matematika, Hitung & Kata Anak",
    "metaDescription": "Mainkan Junior Race Academy, game balap edukatif untuk PAUD, TK, dan SD kelas 1–3. Latih matematika, hitung gambar, dan gambar & kata dalam mode DUEL 2 pemain atau SQUAD 4 pemain.",
    "keywords": [
      "junior race academy",
      "game balap matematika anak",
      "game PAUD TK 2 pemain 4 pemain",
      "literasi numerasi SD kelas rendah"
    ],
    "relatedProducts": [
      {
        "id": "chicken-race-junior",
        "href": "/game/chicken-race-junior",
        "label": "CHICKEN RACE JUNIOR — Festival Balap Ayam (Produk Terpisah)"
      },
      {
        "id": "basket-angka-junior",
        "href": "/game/basket-angka-junior",
        "label": "Basket Angka Junior — Matematika 3D PAUD–SD 3"
      },
      {
        "id": "gebuk-guling-matematika",
        "href": "/game/gebuk-guling-matematika",
        "label": "GEBUK GULING MATEMATIKA — Duel Berhitung SD"
      }
    ],
    "relatedArticles": [
      {
        "href": "/jurnal-guru/pembelajaran-kolaboratif-menggunakan-ifp-di-kelas",
        "label": "Pembelajaran Kolaboratif Menggunakan IFP di Kelas"
      }
    ],
    "en": {
      "officialName": "JUNIOR RACE ACADEMY",
      "shortDescription": "An interactive racing game for Pre-K, Kindergarten, and Grades 1–3! Practice math, picture counting, and picture & word skills in 2-player DUEL or 4-player SQUAD modes.",
      "fullDescription": "JUNIOR RACE ACADEMY is a multiplayer educational racing game for Pre-K/Kindergarten and Elementary Grades 1–3 featuring three activities—Math, Picture Counting, and Picture & Word—in 2-player DUEL and 4-player SQUAD modes (separate from Chicken Race Junior).",
      "subject": "Mathematics, Numeracy & Literacy",
      "gradeRange": "Pre-K / Kindergarten (PAUD/TK), Elementary Grades 1–3",
      "mechanics": "Students select an activity (Math, Picture Counting, or Picture & Word) and compete on one screen in DUEL (2 Players) or SQUAD (4 Players) modes to speed their vehicle toward the finish line.",
      "howToPlay": [
        "Launch Junior Race Academy directly in your browser without installation.",
        "Choose a multiplayer mode: DUEL (2 Players) or SQUAD (4 Players) on a single screen.",
        "Select a learning mode: Math, Picture Counting, or Picture & Word for Pre-K/TK and Grades 1–3.",
        "Answer prompts accurately on your player panel to accelerate toward the finish line.",
        "Review race standings with classmates and start a fresh round."
      ],
      "learningBenefits": [
        "Builds early numeracy fluency through visual math and picture-counting challenges.",
        "Develops early literacy and word recognition via picture-and-word prompts.",
        "Supports classroom warm-ups and multi-touch group play in 2-player DUEL and 4-player SQUAD modes.",
        "Encourages focus, accuracy, and positive competition for young learners."
      ],
      "learningObjectives": [
        "Develop foundational arithmetic and visual counting skills for Pre-K to Grade 3.",
        "Support beginner literacy and object-word vocabulary matching.",
        "Enable energetic 2-player and 4-player touchscreen play on classroom IFPs."
      ],
      "seoTitle": "JUNIOR RACE ACADEMY – 2–4 Player Math & Word Racing Game | Papan Interaktif",
      "metaDescription": "Race and learn in JUNIOR RACE ACADEMY for Pre-K to Grade 3! Practice math, picture counting, and picture & word challenges in 2-player DUEL or 4-player SQUAD modes."
    },
    "verificationStatus": "VERIFIED",
    "evidenceReferences": [
      "App.tsx & all_games.json (catalog metadata, howToPlay, educationalBenefits)",
      "Live HTTP 200 probe (https://juniorrace.papaninteraktif.com/; html lang=\"id\")",
      "PR03E Phase 1 owner-confirmed specifications",
      "PR03E Phase 1A owner confirmation (PAUD/TK & SD 1–3, DUEL 2 players & SQUAD 4 players only — no SOLO)"
    ],
    "unresolvedQuestions": [],
    "enCanonicalUrl": "https://papaninteraktif.com/en/game/junior-race-academy"
  },
  {
    "id": "gebuk-guling-matematika",
    "slug": "/game/gebuk-guling-matematika",
    "canonicalUrl": "https://papaninteraktif.com/game/gebuk-guling-matematika",
    "officialName": "GEBUK GULING MATEMATIKA",
    "alternateNames": [],
    "productKind": "VideoGame",
    "shortDescription": "Permainan edukasi matematika SD dua pemain bertema lomba tradisional 17 Agustus gebuk guling di atas kolam desa. Tim Merah #10 dan Tim Biru #7 beradu cepat menjawab soal penjumlahan, pengurangan, perkalian, pembagian, dan campuran pada level Pemula atau Mahir dengan durasi 3, 5, atau 10 menit—dilengkapi Bank Soal Guru (Excel/CSV) serta Klasemen Juara lokal dengan ekspor Excel untuk kelas dan papan interaktif (IFP).",
    "fullDescription": "GEBUK GULING MATEMATIKA adalah game duel berhitung 2 pemain untuk siswa SD kelas 1–6 yang mengangkat identitas budaya tradisional lomba 17 Agustus gebuk guling di atas kolam desa, dilengkapi pilihan operasi penjumlahan, pengurangan, perkalian, pembagian, dan campuran.",
    "subject": "Matematika & Numerasi",
    "educationalLevel": "general",
    "gradeRange": "SD Kelas 1–6",
    "learningObjectives": [
      "Melatih kelancaran berhitung cepat (mental math) pada operasi penjumlahan, pengurangan, perkalian, pembagian, dan soal campuran secara menyenangkan.",
      "Mendukung pembelajaran adaptif melalui pilihan tingkat kesulitan Pemula (penjumlahan & pengurangan) dan Mahir (keempat operasi) serta fitur unggah Bank Soal Guru berbasis Excel/CSV.",
      "Mendorong partisipasi aktif, sportivitas, dan fokus siswa SD melalui format duel 2 pemain tatap muka di layar sentuh Interactive Flat Panel (IFP) atau smartboard kelas.",
      "Memudahkan dokumentasi capaian lomba kelas dengan pencatatan Klasemen Juara lokal dan fitur ekspor hasil ke Excel (.xlsx).",
      "Mengangkat nuansa kebersamaan lomba tradisional 17 Agustus Indonesia ke dalam aktivitas pembelajaran numerasi di kelas."
    ],
    "mechanics": "Dua pemain berduel secara sportif pada satu layar (mode DUEL 2 pemain) menjawab soal berhitung mental cepat dari 5 pilihan kategori operasi untuk menjaga keseimbangan di atas guling.",
    "howToPlay": [
      "Pilih sumber soal (Soal Otomatis bawaan atau Bank Soal Guru dari file Excel/CSV), topik matematika (Penjumlahan, Pengurangan, Perkalian, Pembagian, atau Campuran), serta tingkat kesulitan Pemula atau Mahir.",
      "Masukkan nama pemain untuk Tim Merah #10 dan Tim Biru #7, lalu pilih durasi pertandingan 3, 5, atau 10 menit.",
      "Setelah aba-aba hitungan mundur 3–2–1–MULAI!, kedua pemain menjawab soal matematika masing-masing melalui keypad angka lalu menekan tombol Go.",
      "Setiap jawaban benar menambah skor, mengayunkan bantal guling untuk menggoyahkan keseimbangan lawan, serta membantu memulihkan keseimbangan sendiri.",
      "Raih Menang KO dengan menjatuhkan lawan ke kolam atau Menang Skor saat waktu habis, lalu pantau peringkat di Klasemen Juara lokal dan ekspor laporan ke Excel (.xlsx)."
    ],
    "learningBenefits": [
      "Melatih kelancaran berhitung cepat (mental math) pada operasi penjumlahan, pengurangan, perkalian, pembagian, dan soal campuran secara menyenangkan.",
      "Mendukung pembelajaran adaptif melalui pilihan tingkat kesulitan Pemula (penjumlahan & pengurangan) dan Mahir (keempat operasi) serta fitur unggah Bank Soal Guru berbasis Excel/CSV.",
      "Mendorong partisipasi aktif, sportivitas, dan fokus siswa SD melalui format duel 2 pemain tatap muka di layar sentuh Interactive Flat Panel (IFP) atau smartboard kelas.",
      "Memudahkan dokumentasi capaian lomba kelas dengan pencatatan Klasemen Juara lokal dan fitur ekspor hasil ke Excel (.xlsx).",
      "Mengangkat nuansa kebersamaan lomba tradisional 17 Agustus Indonesia ke dalam aktivitas pembelajaran numerasi di kelas."
    ],
    "gameModes": [
      "DUEL (2 Pemain)"
    ],
    "languageAvailability": {
      "portalLanguages": [
        "id",
        "en"
      ],
      "appInterfaceLanguages": [
        "Bahasa Indonesia"
      ],
      "schemaInLanguage": "id",
      "verifiedInterfaceNoteId": "Halaman portal dan antarmuka aplikasi live tersedia dalam Bahasa Indonesia.",
      "verifiedInterfaceNoteEn": "This portal product overview is available in English and Indonesian; the live in-game interface currently runs in Indonesian."
    },
    "deviceCompatibility": {
      "verifiedDevices": [
        "Interactive Flat Panel (IFP) / Smartboard",
        "Laptop & Desktop",
        "Tablet",
        "HP (Browser Web Modern)"
      ],
      "inputMethods": [
        "Layar sentuh (Touch)",
        "Mouse / Pointer"
      ],
      "ifpNoteId": "Dapat dijalankan melalui browser web modern di Interactive Flat Panel (IFP) dan smartboard untuk aktivitas kelas bergiliran maupun mode lokal (DUEL (2 Pemain)).",
      "ifpNoteEn": "Runs in modern web browsers on Interactive Flat Panels (IFP), interactive whiteboards, and smartboards for turn-based classroom play and local mode (DUEL 2 Players)."
    },
    "accessibility": {
      "isFree": true,
      "requiresLogin": false,
      "accessNoteId": "Gratis diakses langsung melalui browser web tanpa instalasi aplikasi.",
      "limitationsId": [
        "Memerlukan koneksi internet dan browser web modern untuk memuat aplikasi permainan.",
        "Tidak menyediakan sistem rapor otomatis atau ekspor nilai langsung ke LMS."
      ],
      "accessNoteEn": "Free to access directly in a modern web browser with no app installation required.",
      "limitationsEn": [
        "Requires an internet connection and a modern web browser to load the web app.",
        "Does not include automated report cards or direct score export to an LMS."
      ]
    },
    "seoTitle": "GEBUK GULING MATEMATIKA – Game Duel Berhitung SD 2 Pemain",
    "metaDescription": "Mainkan Gebuk Guling Matematika, game edukasi SD 2 pemain bertema lomba 17 Agustus. Latih penjumlahan, pengurangan, perkalian, dan pembagian dengan Bank Soal Guru & Klasemen di IFP.",
    "keywords": [
      "gebuk guling matematika",
      "game duel matematika SD 2 pemain",
      "game lomba 17 agustus matematika",
      "hitung cepat SD IFP"
    ],
    "relatedProducts": [
      {
        "id": "tarik-tambang",
        "href": "/game/tarik-tambang",
        "label": "TARIK TAMBANG — Kuis 9 Mapel Tema 17 Agustus"
      },
      {
        "id": "wonder-math-arena",
        "href": "/game/wonder-math-arena",
        "label": "Wonder Math Arena — 17 Materi Numerasi SD"
      },
      {
        "id": "traditional",
        "href": "/game/traditional",
        "label": "Lomba 17an — Permainan Budaya Virtual"
      }
    ],
    "relatedArticles": [
      {
        "href": "/jurnal-guru/pembelajaran-matematika-interaktif-menggunakan-ifp",
        "label": "Pembelajaran Matematika Interaktif Menggunakan IFP"
      },
      {
        "href": "/jurnal-guru/pembelajaran-kolaboratif-menggunakan-ifp-di-kelas",
        "label": "Pembelajaran Kolaboratif Menggunakan IFP di Kelas"
      }
    ],
    "en": {
      "officialName": "GEBUK GULING MATEMATIKA",
      "shortDescription": "A 2-player elementary math duel inspired by Indonesia’s August 17th bolster-pillow pond game! Race in addition, subtraction, multiplication, division, or mixed operations with Teacher Question Bank (Excel/CSV) and local Leaderboard export.",
      "fullDescription": "GEBUK GULING MATEMATIKA is a simultaneous 2-player math duel for Elementary Grades 1–6 inspired by Indonesia’s August 17th Independence Day pond pillow fight, featuring five arithmetic operation modes (Addition, Subtraction, Multiplication, Division, and Mixed).",
      "subject": "Mathematics & Numeracy",
      "gradeRange": "Elementary Grades 1–6",
      "mechanics": "Two players compete side by side on a single screen (DUEL 2 Players) solving rapid mental arithmetic across 5 operation categories to stay balanced above the pond.",
      "howToPlay": [
        "Choose the question source (built-in Automatic Questions or Teacher Question Bank via Excel/CSV), operation (Addition, Subtraction, Multiplication, Division, or Mixed), and Beginner or Advanced tier.",
        "Enter player names for Red Team #10 and Blue Team #7 and set a 3, 5, or 10-minute match.",
        "Wait for the 3–2–1 countdown, then solve prompts simultaneously using each side’s keypad and tap Go.",
        "Each correct answer scores points, swings the bolster pillow to tip your opponent, and restores your balance.",
        "Win by Knockout (KO) or highest score when time ends, then review or export the local Leaderboard (.xlsx)."
      ],
      "learningBenefits": [
        "Strengthens mental arithmetic fluency across addition, subtraction, multiplication, division, and mixed operations.",
        "Supports classroom differentiation with Beginner/Advanced tiers and custom Excel/CSV Teacher Question Banks.",
        "Fosters focus, active participation, and friendly competition in 2-player IFP duels.",
        "Simplifies class tracking with a built-in local Leaderboard and Excel (.xlsx) export.",
        "Celebrates traditional Indonesian August 17th heritage alongside elementary numeracy."
      ],
      "learningObjectives": [
        "Build rapid mental calculation accuracy across all four elementary operations.",
        "Support adaptive teacher facilitation via difficulty levels and Excel/CSV custom banks.",
        "Encourage energetic 2-player head-to-head engagement on classroom touch displays."
      ],
      "seoTitle": "GEBUK GULING MATEMATIKA – 2-Player Elementary Math Duel | Papan Interaktif",
      "metaDescription": "Play GEBUK GULING MATEMATIKA, a 2-player elementary math duel with Teacher Excel/CSV Question Banks, local Leaderboard, and Beginner/Advanced modes on IFP."
    },
    "verificationStatus": "VERIFIED",
    "evidenceReferences": [
      "App.tsx & all_games.json (catalog metadata, howToPlay, educationalBenefits)",
      "Live HTTP 200 probe (https://game-17agustus.papaninteraktif.com/; html lang=\"id\")",
      "PR03E Phase 1 owner-confirmed specifications",
      "PR03E Phase 1A owner confirmation (SD 1–6, 2-player DUEL, 5 arithmetic configurations incl. mixed operations, traditional Indonesian cultural identity)"
    ],
    "unresolvedQuestions": [],
    "enCanonicalUrl": "https://papaninteraktif.com/en/game/gebuk-guling-matematika"
  },
  {
    "id": "tarik-tambang",
    "slug": "/game/tarik-tambang",
    "canonicalUrl": "https://papaninteraktif.com/game/tarik-tambang",
    "officialName": "TARIK TAMBANG",
    "alternateNames": [
      "MANDAI Tarik Tambang"
    ],
    "productKind": "VideoGame",
    "shortDescription": "MANDAI Tarik Tambang adalah game tarik tambang edukasi untuk siswa SD kelas 1–6 dan SMP kelas 7–9 dengan tema permainan tradisional 17 Agustus. Mendukung sembilan mata pelajaran (Matematika, Bahasa Indonesia, Bahasa Inggris, IPAS, IPA, IPS, Pendidikan Pancasila, PAI, dan PJOK) dengan ketersediaan materi menyesuaikan jenjang kelas, serta dapat dimainkan langsung di kelas menggunakan Interactive Flat Panel (IFP), smartboard, tablet, atau komputer dalam mode SOLO, DUEL (2 pemain), dan SQUAD (4 pemain) lokal.",
    "fullDescription": "MANDAI Tarik Tambang memadukan permainan tradisional tarik tambang bertema 17 Agustus dengan kuis interaktif 9 mata pelajaran untuk siswa SD kelas 1–6 dan SMP kelas 7–9 dalam mode SOLO, DUEL (1v1), dan SQUAD (2v2) pada papan interaktif IFP, komputer, maupun tablet lanskap.",
    "subject": "Multimapel SD–SMP (Matematika, Bahasa Indonesia, Bahasa Inggris, IPAS, IPA, IPS, Pendidikan Pancasila, PAI, PJOK)",
    "educationalLevel": "general",
    "gradeRange": "SD Kelas 1–6, SMP Kelas 7–9",
    "learningObjectives": [
      "Mendukung latihan soal lintas sembilan mata pelajaran SD dan SMP dengan cakupan materi menyesuaikan jenjang kelas di dalam game.",
      "Cocok digunakan guru sebagai kuis interaktif, asesmen formatif ringan, maupun ice breaking bertema kemerdekaan 17 Agustus di kelas.",
      "Melatih kerja sama kelompok, sportivitas, dan fokus cepat melalui mode SOLO, DUEL 2 pemain, dan SQUAD 4 pemain di satu layar.",
      "Optimal dijalankan pada Interactive Flat Panel (IFP), papan interaktif, dan perangkat belajar siswa tanpa perlu instalasi."
    ],
    "mechanics": "Siswa memilih jenjang dan salah satu dari 9 mata pelajaran, memilih mode SOLO, DUEL, atau SQUAD, menunggu peluit Pak Mandai, lalu menjawab kuis cepat dan tepat untuk menarik tali ke arah timnya.",
    "howToPlay": [
      "Buka MANDAI Tarik Tambang langsung melalui browser pada IFP, smartboard, komputer, atau tablet lanskap tanpa instalasi.",
      "Pilih mode bermain lokal pada satu perangkat: SOLO (1 pemain lawan komputer), DUEL (1 lawan 1), atau SQUAD (2 lawan 2).",
      "Pilih jenjang SD (kelas 1–6) atau SMP (kelas 7–9), lalu pilih mata pelajaran yang tersedia sesuai kelas dan durasi pertandingan.",
      "Tunggu aba-aba peluit dari Pak Mandai, lalu baca pertanyaan kuis yang muncul untuk masing-masing tim.",
      "Jawab soal dengan cepat dan tepat untuk memperkuat tarikan tali timmu hingga meraih kemenangan."
    ],
    "learningBenefits": [
      "Mendukung latihan soal lintas sembilan mata pelajaran SD dan SMP dengan cakupan materi menyesuaikan jenjang kelas di dalam game.",
      "Cocok digunakan guru sebagai kuis interaktif, asesmen formatif ringan, maupun ice breaking bertema kemerdekaan 17 Agustus di kelas.",
      "Melatih kerja sama kelompok, sportivitas, dan fokus cepat melalui mode SOLO, DUEL 2 pemain, dan SQUAD 4 pemain di satu layar.",
      "Optimal dijalankan pada Interactive Flat Panel (IFP), papan interaktif, dan perangkat belajar siswa tanpa perlu instalasi."
    ],
    "gameModes": [
      "SOLO",
      "DUEL (1v1)",
      "SQUAD (2v2)"
    ],
    "languageAvailability": {
      "portalLanguages": [
        "id",
        "en"
      ],
      "appInterfaceLanguages": [
        "Bahasa Indonesia"
      ],
      "schemaInLanguage": "id",
      "verifiedInterfaceNoteId": "Halaman portal dan antarmuka aplikasi live tersedia dalam Bahasa Indonesia.",
      "verifiedInterfaceNoteEn": "This portal product overview is available in English and Indonesian; the live in-game interface currently runs in Indonesian."
    },
    "deviceCompatibility": {
      "verifiedDevices": [
        "Interactive Flat Panel (IFP) / Smartboard",
        "Laptop & Desktop",
        "Tablet",
        "HP (Browser Web Modern)"
      ],
      "inputMethods": [
        "Layar sentuh (Touch)",
        "Mouse / Pointer"
      ],
      "ifpNoteId": "Dapat dijalankan melalui browser web modern di Interactive Flat Panel (IFP) dan smartboard untuk aktivitas kelas bergiliran maupun mode lokal (SOLO, DUEL (1v1), SQUAD (2v2)).",
      "ifpNoteEn": "Runs in modern web browsers on Interactive Flat Panels (IFP), interactive whiteboards, and smartboards for turn-based classroom play and local modes (SOLO, DUEL 1v1, SQUAD 2v2)."
    },
    "accessibility": {
      "isFree": true,
      "requiresLogin": false,
      "accessNoteId": "Gratis diakses langsung melalui browser web tanpa instalasi aplikasi.",
      "limitationsId": [
        "Memerlukan koneksi internet dan browser web modern untuk memuat aplikasi permainan.",
        "Tidak menyediakan sistem rapor otomatis atau ekspor nilai langsung ke LMS."
      ],
      "accessNoteEn": "Free to access directly in a modern web browser with no app installation required.",
      "limitationsEn": [
        "Requires an internet connection and a modern web browser to load the web app.",
        "Does not include automated report cards or direct score export to an LMS."
      ]
    },
    "seoTitle": "Tarik Tambang – Game Edukasi SD SMP Multimapel | MANDAI",
    "metaDescription": "Mainkan MANDAI Tarik Tambang, game kuis multimapel SD dan SMP dengan mode SOLO, DUEL, dan SQUAD untuk pembelajaran interaktif di kelas dan IFP.",
    "keywords": [
      "game tarik tambang edukasi",
      "kuis multimapel SD SMP",
      "MANDAI tarik tambang",
      "game kelas IFP 9 mapel"
    ],
    "relatedProducts": [
      {
        "id": "gebuk-guling-matematika",
        "href": "/game/gebuk-guling-matematika",
        "label": "GEBUK GULING MATEMATIKA — Duel Berhitung SD"
      },
      {
        "id": "mancing-kata",
        "href": "/game/mancing-kata",
        "label": "Mancing Kata — Game Lintas Mata Pelajaran"
      },
      {
        "id": "helirescue",
        "href": "/game/helirescue",
        "label": "HELI RESCUE — Kuis 13 Mapel SD–SMA"
      }
    ],
    "relatedArticles": [
      {
        "href": "/jurnal-guru/pembelajaran-kolaboratif-menggunakan-ifp-di-kelas",
        "label": "Pembelajaran Kolaboratif Menggunakan IFP di Kelas"
      },
      {
        "href": "/jurnal-guru/asesmen-formatif-menggunakan-ifp-di-kelas",
        "label": "Asesmen Formatif Menggunakan IFP di Kelas"
      }
    ],
    "classroomApplication": {
      "id": "Cocok untuk latihan soal harian, asesmen formatif ringan, review materi antar-tim, dan aktivitas ice breaking bertema kemerdekaan 17 Agustus di depan kelas.",
      "en": "Well suited for daily multi-subject review, light formative checks, team-based quiz competitions, and Indonesian Independence Day themed classroom ice breakers at the front of the room."
    },
    "en": {
      "officialName": "TARIK TAMBANG",
      "shortDescription": "MANDAI Tarik Tambang is a cross-subject tug-of-war quiz game for Elementary (Grades 1–6) and Middle School (Grades 7–9) supporting 9 subjects in local SOLO, DUEL (1v1), and SQUAD (2v2) modes.",
      "fullDescription": "MANDAI Tarik Tambang blends Indonesia’s August 17th tug-of-war tradition with an interactive 9-subject quiz for Elementary (Grades 1–6) and Middle School (Grades 7–9) students across SOLO, DUEL (1v1), and SQUAD (2v2) modes on IFP displays, desktops, and landscape tablets.",
      "subject": "Cross-Curricular SD–SMP (Math, Indonesian, English, IPAS, IPA, IPS, Civics, Islamic Ed, PE)",
      "gradeRange": "Elementary Grades 1–6, Middle School Grades 7–9",
      "mechanics": "Students choose a grade tier and one of 9 school subjects, select SOLO, DUEL, or SQUAD mode, wait for Pak Mandai’s whistle, and answer quiz questions rapidly to pull the rope toward their team.",
      "howToPlay": [
        "Launch MANDAI Tarik Tambang directly in a web browser on an IFP, smartboard, computer, or landscape tablet.",
        "Choose a local mode on one device: SOLO (1 player vs. computer), DUEL (1v1), or SQUAD (2v2).",
        "Select Elementary (Grades 1–6) or Middle School (Grades 7–9), pick an available subject, and set match duration.",
        "Wait for Pak Mandai’s whistle cue and read each team’s quiz prompt.",
        "Answer quickly and accurately to pull the rope and win the match."
      ],
      "learningBenefits": [
        "Provides grade-tailored practice across nine Elementary and Middle School subjects.",
        "Serves teachers as an interactive quiz, light formative check, or August 17th classroom ice breaker.",
        "Builds teamwork, quick thinking, and sportsmanship in SOLO, DUEL, and SQUAD modes.",
        "Runs smoothly on Interactive Flat Panels (IFP), laptops, and tablets with no installation."
      ],
      "learningObjectives": [
        "Support cross-curricular review across nine Elementary and Middle School subjects.",
        "Enable teacher-led interactive quizzes and collaborative team play on one shared screen.",
        "Foster positive teamwork, focus, and responsiveness in SOLO, DUEL, and SQUAD matches."
      ],
      "seoTitle": "MANDAI Tarik Tambang – 9-Subject SD & SMP Tug-of-War Quiz | Papan Interaktif",
      "metaDescription": "Play MANDAI Tarik Tambang, a 9-subject classroom tug-of-war quiz for Elementary and Middle School in SOLO, DUEL (1v1), and SQUAD (2v2) modes."
    },
    "verificationStatus": "VERIFIED",
    "evidenceReferences": [
      "App.tsx & all_games.json (catalog metadata, howToPlay, educationalBenefits)",
      "Live HTTP 200 probe (https://tariktambang.papaninteraktif.com/; html lang=\"id\")",
      "components/GameDetail.tsx (BATCH1_EDUCATIONAL_PROFILES verified notes)",
      "PR03E Phase 1 owner-confirmed specifications",
      "PR03E Phase 1A owner confirmation (SOLO/DUEL/SQUAD & 9-subject identity preserved)"
    ],
    "unresolvedQuestions": [],
    "enCanonicalUrl": "https://papaninteraktif.com/en/game/tarik-tambang"
  },
  {
    "id": "porogapit-arena",
    "slug": "/game/porogapit-arena",
    "canonicalUrl": "https://papaninteraktif.com/game/porogapit-arena",
    "officialName": "Porogapit Arena",
    "alternateNames": [
      "Porogapit Arena Arithmetic"
    ],
    "productKind": "VideoGame",
    "shortDescription": "Asah numerasi dan logika lewat tantangan aritmetika pembagian bersusun (porogapit). Kuasai langkah pembagian secara terstruktur dan interaktif.",
    "fullDescription": "Porogapit Arena adalah permainan aritmetika bersusun untuk siswa SD, SMP, dan SMA yang melatih algoritma pembagian bersusun (porogapit) dengan dukungan keterampilan penjumlahan, pengurangan, dan perkalian bersusun dalam mode SOLO, DUEL, dan TRIO.",
    "subject": "Matematika",
    "educationalLevel": "general",
    "gradeRange": "SD, SMP, SMA",
    "learningObjectives": [
      "Memperkuat penguasaan konsep algoritma pembagian bersusun (porogapit).",
      "Melatih ketelitian dan kecepatan kalkulasi aritmetika dasar.",
      "Meningkatkan rasa percaya diri siswa dalam memecahkan soal matematika bertingkat.",
      "Mengembangkan penalaran logis dan kedisiplinan alur berpikir matematis."
    ],
    "mechanics": "Siswa menyelesaikan algoritma pembagian bersusun (porogapit) langkah demi langkah dengan dukungan keterampilan penjumlahan, pengurangan, dan perkalian bersusun secara teliti dalam mode SOLO, DUEL, dan TRIO.",
    "howToPlay": [
      "Pilih tingkat kesulitan pembagian yang diinginkan.",
      "Perhatikan bilangan yang dibagi dan bilangan pembagi pada papan porogapit.",
      "Lakukan langkah pembagian, perkalian, dan pengurangan secara berurutan.",
      "Tuliskan hasil bagi di atas garis hingga mencapai sisa nol atau solusi akhir."
    ],
    "learningBenefits": [
      "Memperkuat penguasaan konsep algoritma pembagian bersusun (porogapit).",
      "Melatih ketelitian dan kecepatan kalkulasi aritmetika dasar.",
      "Meningkatkan rasa percaya diri siswa dalam memecahkan soal matematika bertingkat.",
      "Mengembangkan penalaran logis dan kedisiplinan alur berpikir matematis."
    ],
    "gameModes": [
      "SOLO",
      "DUEL",
      "TRIO"
    ],
    "languageAvailability": {
      "portalLanguages": [
        "id",
        "en"
      ],
      "appInterfaceLanguages": [
        "Bahasa Indonesia",
        "English"
      ],
      "schemaInLanguage": [
        "id",
        "en"
      ],
      "verifiedInterfaceNoteId": "Aplikasi live menyediakan pemilih bahasa runtime (Bahasa Indonesia dan English) dengan antarmuka lobi SOLO, DUEL 1v1, dan TRIO.",
      "verifiedInterfaceNoteEn": "The live web app provides a runtime language switcher (Indonesian and English) across the SOLO, DUEL 1v1, and TRIO lobbies."
    },
    "deviceCompatibility": {
      "verifiedDevices": [
        "Interactive Flat Panel (IFP) / Smartboard",
        "Laptop & Desktop",
        "Tablet",
        "HP (Browser Web Modern)"
      ],
      "inputMethods": [
        "Layar sentuh (Touch)",
        "Mouse / Pointer"
      ],
      "ifpNoteId": "Dapat dijalankan melalui browser web modern di Interactive Flat Panel (IFP) dan smartboard untuk aktivitas kelas bergiliran maupun mode lokal (SOLO, DUEL, TRIO).",
      "ifpNoteEn": "Runs in modern web browsers on Interactive Flat Panels (IFP), interactive whiteboards, and smartboards for turn-based classroom play and local modes (SOLO, DUEL, TRIO)."
    },
    "accessibility": {
      "isFree": true,
      "requiresLogin": false,
      "accessNoteId": "Gratis diakses langsung melalui browser web tanpa instalasi aplikasi.",
      "limitationsId": [
        "Memerlukan koneksi internet dan browser web modern untuk memuat aplikasi permainan.",
        "Tidak menyediakan sistem rapor otomatis atau ekspor nilai langsung ke LMS."
      ],
      "accessNoteEn": "Free to access directly in a modern web browser with no app installation required.",
      "limitationsEn": [
        "Requires an internet connection and a modern web browser to load the web app.",
        "Does not include automated report cards or direct score export to an LMS."
      ]
    },
    "seoTitle": "Porogapit Arena | Game Edukasi Interaktif | Papan Interaktif",
    "metaDescription": "Asah numerasi dan logika lewat tantangan aritmetika pembagian bersusun (porogapit). Kuasai langkah pembagian secara terstruktur dan interaktif.",
    "keywords": [
      "game pembagian porogapit",
      "porogapit arena",
      "aritmetika bersusun SD",
      "perkalian pengurangan bersusun interaktif"
    ],
    "relatedProducts": [
      {
        "id": "wonder-math-arena",
        "href": "/game/wonder-math-arena",
        "label": "Wonder Math Arena — 17 Materi Numerasi SD"
      },
      {
        "id": "math-domino-arena",
        "href": "/game/math-domino-arena",
        "label": "Math Domino Arena — 17 Domain Matematika"
      },
      {
        "id": "numeriq-math",
        "href": "/game/numeriq-math",
        "label": "NUMERIQ Math — Arena Nilai Tempat"
      }
    ],
    "relatedArticles": [
      {
        "href": "/jurnal-guru/pembelajaran-matematika-interaktif-menggunakan-ifp",
        "label": "Pembelajaran Matematika Interaktif Menggunakan IFP"
      }
    ],
    "en": {
      "officialName": "Porogapit Arena",
      "shortDescription": "Master structured long division (porogapit) step by step! Sharpen arithmetic logic and division accuracy in SOLO, DUEL, and TRIO modes.",
      "fullDescription": "Porogapit Arena is an interactive step-by-step arithmetic game for Elementary, Middle, and High School students training the long division algorithm alongside supporting addition, subtraction, and multiplication steps in SOLO, DUEL, and TRIO modes.",
      "subject": "Mathematics",
      "gradeRange": "Elementary (SD), Middle School (SMP), High School (SMA)",
      "mechanics": "Students execute long division (porogapit) step by step—combining division, multiplication, subtraction, and addition—with precision across SOLO, DUEL, and TRIO modes.",
      "howToPlay": [
        "Choose your desired long-division difficulty tier.",
        "Inspect the dividend and divisor arranged on the long-division board.",
        "Perform each division, multiplication, and subtraction step in sequence.",
        "Enter each quotient digit accurately until reaching zero remainder or final solution."
      ],
      "learningBenefits": [
        "Strengthens procedural mastery of the long division algorithm.",
        "Builds calculation accuracy and fluency across supporting arithmetic steps.",
        "Increases confidence in tackling multi-digit division problems.",
        "Reinforces logical precision and methodical mathematical workflow."
      ],
      "learningObjectives": [
        "Master the step-by-step long division (porogapit) algorithm.",
        "Improve computational accuracy across multi-step arithmetic operations.",
        "Develop methodical mathematical thinking and confidence in SOLO, DUEL, and TRIO modes."
      ],
      "seoTitle": "Porogapit Arena – Interactive Long Division Math Game | Papan Interaktif",
      "metaDescription": "Master step-by-step long division (porogapit) with bilingual ID/EN support in Porogapit Arena across SOLO, DUEL, and TRIO modes on Papan Interaktif."
    },
    "verificationStatus": "VERIFIED",
    "evidenceReferences": [
      "App.tsx & all_games.json (catalog metadata, howToPlay, educationalBenefits)",
      "Live HTTP 200 probe (https://game-porogapit.papaninteraktif.com/; html lang=\"en\")",
      "PR03E Phase 1 owner-confirmed specifications",
      "PR03E Phase 1A owner confirmation (SD/SMP/SMA, SOLO/DUEL/TRIO, division algorithm supported by addition, subtraction, and multiplication)",
      "PR03E Phase 1C live JS bundle audit (game-porogapit.papaninteraktif.com: verified runtime id/en setLanguage switcher explaining live html lang=\"en\" alongside full Indonesian UI)"
    ],
    "unresolvedQuestions": [],
    "enCanonicalUrl": "https://papaninteraktif.com/en/game/porogapit-arena"
  },
  {
    "id": "math-domino-arena",
    "slug": "/game/math-domino-arena",
    "canonicalUrl": "https://papaninteraktif.com/game/math-domino-arena",
    "officialName": "Math Domino Arena",
    "alternateNames": [
      "Math Domino Arena 3D"
    ],
    "productKind": "VideoGame",
    "shortDescription": "Asah kemampuan numerasi, penalaran, dan strategi melalui permainan domino matematika yang interaktif dan seru.",
    "fullDescription": "Math Domino Arena adalah permainan domino matematika 3D interaktif yang mencakup 17 domain matematika—mulai dari bilangan, operasi hitung, pecahan, geometri, hingga soal kontekstual—yang dapat dimainkan dalam mode SOLO, DUEL, dan SQUAD.",
    "subject": "Matematika",
    "educationalLevel": "general",
    "gradeRange": "SD, SMP, SMA",
    "learningObjectives": [
      "Melatih kemampuan numerasi dan penalaran matematika.",
      "Meningkatkan konsentrasi dan ketelitian.",
      "Mengembangkan strategi dan kemampuan pemecahan masalah."
    ],
    "mechanics": "Siswa menyambungkan keping domino matematika 3D secara strategis dengan mencocokkan nilai, ekspresi, atau konsep dari 17 domain matematika dalam mode SOLO, DUEL, dan SQUAD.",
    "howToPlay": [
      "Pilih mode permainan yang tersedia.",
      "Amati tantangan matematika pada keping domino.",
      "Pikirkan jawaban dan pilih keping yang sesuai.",
      "Susun keping dengan tepat untuk melanjutkan permainan dan meraih skor."
    ],
    "learningBenefits": [
      "Melatih kemampuan numerasi dan penalaran matematika.",
      "Meningkatkan konsentrasi dan ketelitian.",
      "Mengembangkan strategi dan kemampuan pemecahan masalah."
    ],
    "gameModes": [
      "SOLO",
      "DUEL",
      "SQUAD"
    ],
    "languageAvailability": {
      "portalLanguages": [
        "id",
        "en"
      ],
      "appInterfaceLanguages": [
        "Bahasa Indonesia",
        "English"
      ],
      "schemaInLanguage": [
        "id",
        "en"
      ],
      "verifiedInterfaceNoteId": "Aplikasi live menyediakan pemilih bahasa runtime (Bahasa Indonesia dan English) untuk seluruh 17 domain matematika dalam mode SOLO, DUEL, dan SQUAD.",
      "verifiedInterfaceNoteEn": "The live web app provides a runtime language switcher (Indonesian and English) across all 17 mathematics domains in SOLO, DUEL, and SQUAD modes."
    },
    "deviceCompatibility": {
      "verifiedDevices": [
        "Interactive Flat Panel (IFP) / Smartboard",
        "Laptop & Desktop",
        "Tablet",
        "HP (Browser Web Modern)"
      ],
      "inputMethods": [
        "Layar sentuh (Touch)",
        "Mouse / Pointer"
      ],
      "ifpNoteId": "Dapat dijalankan melalui browser web modern di Interactive Flat Panel (IFP) dan smartboard untuk aktivitas kelas bergiliran maupun mode lokal (SOLO, DUEL, SQUAD).",
      "ifpNoteEn": "Runs in modern web browsers on Interactive Flat Panels (IFP), interactive whiteboards, and smartboards for turn-based classroom play and local modes (SOLO, DUEL, SQUAD)."
    },
    "accessibility": {
      "isFree": true,
      "requiresLogin": false,
      "accessNoteId": "Gratis diakses langsung melalui browser web tanpa instalasi aplikasi.",
      "limitationsId": [
        "Memerlukan koneksi internet dan browser web modern untuk memuat aplikasi permainan.",
        "Tidak menyediakan sistem rapor otomatis atau ekspor nilai langsung ke LMS."
      ],
      "accessNoteEn": "Free to access directly in a modern web browser with no app installation required.",
      "limitationsEn": [
        "Requires an internet connection and a modern web browser to load the web app.",
        "Does not include automated report cards or direct score export to an LMS."
      ]
    },
    "seoTitle": "Math Domino Arena | Game Edukasi Interaktif | Papan Interaktif",
    "metaDescription": "Asah kemampuan numerasi, penalaran, dan strategi melalui permainan domino matematika yang interaktif dan seru.",
    "keywords": [
      "math domino arena",
      "game domino matematika",
      "17 domain matematika interaktif",
      "numerasi dan strategi"
    ],
    "relatedProducts": [
      {
        "id": "porogapit-arena",
        "href": "/game/porogapit-arena",
        "label": "Porogapit Arena — Aritmetika Bersusun"
      },
      {
        "id": "jejak-angka",
        "href": "/game/jejak-angka",
        "label": "Jejak Angka — Strategi Target Penjumlahan"
      },
      {
        "id": "ruang-io",
        "href": "/game/ruang-io",
        "label": "Ruang.io — Bangun Ruang 3D"
      }
    ],
    "relatedArticles": [
      {
        "href": "/jurnal-guru/pembelajaran-matematika-interaktif-menggunakan-ifp",
        "label": "Pembelajaran Matematika Interaktif Menggunakan IFP"
      }
    ],
    "en": {
      "officialName": "Math Domino Arena",
      "shortDescription": "Develop numeracy, reasoning, and tactical tile placement through a 3D interactive math domino challenge!",
      "fullDescription": "Math Domino Arena is an interactive 3D math domino game covering 17 mathematics domains—from whole numbers, operations, and fractions to geometry and word problems—playable in SOLO, DUEL, and SQUAD modes.",
      "subject": "Mathematics",
      "gradeRange": "Elementary (SD), Middle School (SMP), High School (SMA)",
      "mechanics": "Students strategically connect 3D math domino tiles by matching values, expressions, or concepts across 17 math domains in SOLO, DUEL, and SQUAD modes.",
      "howToPlay": [
        "Select your preferred game mode (SOLO, DUEL, or SQUAD).",
        "Examine the mathematical prompt or value shown on the active domino tiles.",
        "Calculate the answer and pick the matching domino tile.",
        "Connect matching tiles accurately to keep the chain going and score points."
      ],
      "learningBenefits": [
        "Strengthens numeracy fluency and mathematical reasoning across 17 topics.",
        "Improves sustained concentration and calculation accuracy.",
        "Develops tactical planning and problem-solving flexibility."
      ],
      "learningObjectives": [
        "Build numeracy mastery and analytical reasoning across 17 math domains.",
        "Enhance focus, verification habits, and arithmetic accuracy.",
        "Practice strategic tile placement and problem solving in SOLO, DUEL, and SQUAD modes."
      ],
      "seoTitle": "Math Domino Arena – 3D Interactive Math Domino Game | Papan Interaktif",
      "metaDescription": "Play Math Domino Arena, a 3D math domino game spanning 17 math domains with ID/EN switching in SOLO, DUEL, and SQUAD modes."
    },
    "verificationStatus": "VERIFIED",
    "evidenceReferences": [
      "App.tsx & all_games.json (catalog metadata, howToPlay, educationalBenefits)",
      "Live HTTP 200 probe (https://math-games.papaninteraktif.com/; html lang=\"en\")",
      "PR03E Phase 1 owner-confirmed specifications",
      "PR03E Phase 1A owner confirmation (SD/SMP/SMA, SOLO/DUEL/SQUAD, all 17 mathematics domains)",
      "PR03E Phase 1C live JS bundle audit (math-games.papaninteraktif.com: verified runtime id/en language switcher explaining live html lang=\"en\" alongside full Indonesian UI)"
    ],
    "unresolvedQuestions": [],
    "enCanonicalUrl": "https://papaninteraktif.com/en/game/math-domino-arena"
  },
  {
    "id": "jejak-angka",
    "slug": "/game/jejak-angka",
    "canonicalUrl": "https://papaninteraktif.com/game/jejak-angka",
    "officialName": "Jejak Angka",
    "alternateNames": [],
    "productKind": "VideoGame",
    "shortDescription": "Game numerasi dan logika yang melatih ketelitian berhitung, strategi memilih angka, dan kemampuan mencapai jumlah target dengan pilihan yang tepat.",
    "fullDescription": "Jejak Angka adalah permainan numerasi dan strategi logika yang melatih ketelitian berhitung serta pengambilan keputusan melalui pemilihan jalur angka untuk mencapai target jumlah yang ditentukan dalam mode SOLO, DUEL, dan SQUAD.",
    "subject": "Numerasi",
    "educationalLevel": "general",
    "gradeRange": "SD, SMP, SMA",
    "learningObjectives": [
      "Melatih ketelitian dalam berhitung.",
      "Menguatkan kemampuan penjumlahan.",
      "Melatih pengambilan keputusan.",
      "Mengembangkan strategi dan penalaran logis.",
      "Melatih fokus dan ketelitian melalui permainan interaktif."
    ],
    "mechanics": "Siswa memilih rangkaian angka pada papan jalur secara strategis agar jumlah totalnya tepat mencapai bilangan target dalam mode SOLO, DUEL, dan SQUAD.",
    "howToPlay": [
      "Pilih angka pada papan secara bebas.",
      "Setiap pilihan menambah jumlah menuju target.",
      "Capai jumlah target dengan pilihan angka yang tepat.",
      "Jika melewati target, gunakan undo untuk memperbaiki pilihan."
    ],
    "learningBenefits": [
      "Melatih ketelitian dalam berhitung.",
      "Menguatkan kemampuan penjumlahan.",
      "Melatih pengambilan keputusan.",
      "Mengembangkan strategi dan penalaran logis.",
      "Melatih fokus dan ketelitian melalui permainan interaktif."
    ],
    "gameModes": [
      "SOLO",
      "DUEL",
      "SQUAD"
    ],
    "languageAvailability": {
      "portalLanguages": [
        "id",
        "en"
      ],
      "appInterfaceLanguages": [
        "Bahasa Indonesia"
      ],
      "schemaInLanguage": "id",
      "verifiedInterfaceNoteId": "Halaman portal dan antarmuka aplikasi live tersedia dalam Bahasa Indonesia.",
      "verifiedInterfaceNoteEn": "This portal product overview is available in English and Indonesian; the live in-game interface currently runs in Indonesian."
    },
    "deviceCompatibility": {
      "verifiedDevices": [
        "Interactive Flat Panel (IFP) / Smartboard",
        "Laptop & Desktop",
        "Tablet",
        "HP (Browser Web Modern)"
      ],
      "inputMethods": [
        "Layar sentuh (Touch)",
        "Mouse / Pointer"
      ],
      "ifpNoteId": "Dapat dijalankan melalui browser web modern di Interactive Flat Panel (IFP) dan smartboard untuk aktivitas kelas bergiliran maupun mode lokal (SOLO, DUEL, SQUAD).",
      "ifpNoteEn": "Runs in modern web browsers on Interactive Flat Panels (IFP), interactive whiteboards, and smartboards for turn-based classroom play and local modes (SOLO, DUEL, SQUAD)."
    },
    "accessibility": {
      "isFree": true,
      "requiresLogin": false,
      "accessNoteId": "Gratis diakses langsung melalui browser web tanpa instalasi aplikasi.",
      "limitationsId": [
        "Memerlukan koneksi internet dan browser web modern untuk memuat aplikasi permainan.",
        "Tidak menyediakan sistem rapor otomatis atau ekspor nilai langsung ke LMS."
      ],
      "accessNoteEn": "Free to access directly in a modern web browser with no app installation required.",
      "limitationsEn": [
        "Requires an internet connection and a modern web browser to load the web app.",
        "Does not include automated report cards or direct score export to an LMS."
      ]
    },
    "seoTitle": "Jejak Angka | Game Edukasi Interaktif | Papan Interaktif",
    "metaDescription": "Game numerasi dan logika yang melatih ketelitian berhitung, strategi memilih angka, dan kemampuan mencapai jumlah target dengan pilihan yang tepat.",
    "keywords": [
      "game jejak angka",
      "strategi penjumlahan matematika",
      "numerasi logika siswa",
      "game berhitung target jumlah"
    ],
    "relatedProducts": [
      {
        "id": "math-domino-arena",
        "href": "/game/math-domino-arena",
        "label": "Math Domino Arena — Domino Matematika"
      },
      {
        "id": "si-taktik",
        "href": "/game/si-taktik",
        "label": "Si Taktik — Garis Bilangan Matematika"
      },
      {
        "id": "numeriq-math",
        "href": "/game/numeriq-math",
        "label": "NUMERIQ Math — Nilai Tempat & Numerasi"
      }
    ],
    "relatedArticles": [
      {
        "href": "/jurnal-guru/pembelajaran-matematika-interaktif-menggunakan-ifp",
        "label": "Pembelajaran Matematika Interaktif Menggunakan IFP"
      }
    ],
    "en": {
      "officialName": "Jejak Angka",
      "shortDescription": "A numeracy and path-logic game that trains calculation accuracy, number selection strategy, and hitting exact target sums.",
      "fullDescription": "Jejak Angka is a numeracy and strategic logic puzzle training accurate mental addition and number-path decision-making to hit exact target sums in SOLO, DUEL, and SQUAD modes.",
      "subject": "Numeracy",
      "gradeRange": "Elementary (SD), Middle School (SMP), High School (SMA)",
      "mechanics": "Students strategically select sequences of numbered tiles along the board so their cumulative sum equals the exact target number across SOLO, DUEL, and SQUAD modes.",
      "howToPlay": [
        "Select numbered tiles freely along the interactive board.",
        "Watch your running total add up toward the target sum with each choice.",
        "Hit the exact target sum through smart number combinations.",
        "Use Undo whenever you overshoot the target to adjust your path."
      ],
      "learningBenefits": [
        "Sharpens arithmetic accuracy when testing number combinations.",
        "Reinforces mental addition fluency and estimation.",
        "Builds strategic decision-making and logical foresight.",
        "Improves concentration through engaging number-path puzzles."
      ],
      "learningObjectives": [
        "Strengthen precision in mental addition and number combination testing.",
        "Develop strategic decision-making and logical reasoning.",
        "Enhance focus and self-correction habits using Undo in SOLO, DUEL, and SQUAD play."
      ],
      "seoTitle": "Jejak Angka – Target-Sum Numeracy & Logic Puzzle | Papan Interaktif",
      "metaDescription": "Build mental addition strategy by choosing exact number paths to hit target sums in Jejak Angka across SOLO, DUEL, and SQUAD modes."
    },
    "verificationStatus": "VERIFIED",
    "evidenceReferences": [
      "App.tsx & all_games.json (catalog metadata, howToPlay, educationalBenefits)",
      "Live HTTP 200 probe (https://gamejejakangka.papaninteraktif.com/; html lang=\"id\")",
      "PR03E Phase 1 owner-confirmed specifications",
      "PR03E Phase 1A owner confirmation (SD/SMP/SMA, SOLO/DUEL/SQUAD, number selection & target-sum puzzle)"
    ],
    "unresolvedQuestions": [],
    "enCanonicalUrl": "https://papaninteraktif.com/en/game/jejak-angka"
  },
  {
    "id": "helirescue",
    "slug": "/game/helirescue",
    "canonicalUrl": "https://papaninteraktif.com/game/helirescue",
    "officialName": "HELI RESCUE",
    "alternateNames": [],
    "productKind": "VideoGame",
    "shortDescription": "Terbang, temukan titik api, dan padamkan kebakaran hutan sambil belajar. Pilih misi, kendalikan helikopter, dan selamatkan lebih banyak hutan!",
    "fullDescription": "HELI RESCUE menggabungkan misi helikopter pemadam kebakaran hutan dengan bank soal terstruktur lintas 13 mata pelajaran untuk SD (Fase B–C), SMP (Fase D), dan SMA (Fase E–F)—termasuk Informatika serta Koding dan Kecerdasan Artifisial (KKA)—dalam mode SOLO, DUEL, dan SQUAD.",
    "subject": "Multimapel SD–SMA (13 Mapel: Matematika, B. Indonesia, Pancasila, PJOK, Seni Budaya, IPA, IPS, IPAS, Biologi, Fisika, B. Inggris, Informatika, KKA)",
    "educationalLevel": "general",
    "gradeRange": "SD, SMP, SMA",
    "learningObjectives": [
      "Melatih koordinasi mata dan tangan",
      "Meningkatkan kesadaran lingkungan",
      "Melatih kecepatan dalam mengambil keputusan"
    ],
    "mechanics": "Siswa mengendalikan helikopter penyelamat untuk menemukan titik api dan menyelesaikan tantangan kuis lintas 13 mata pelajaran (identifikasi, perhitungan, urutan, dan multi-target) dalam mode SOLO, DUEL, dan SQUAD.",
    "howToPlay": [
      "Pilih misi dari markas",
      "Kendalikan helikopter hijau",
      "Ambil air dan padamkan titik api",
      "Jawab pertanyaan untuk mendapatkan skor ekstra"
    ],
    "learningBenefits": [
      "Melatih koordinasi mata dan tangan",
      "Meningkatkan kesadaran lingkungan",
      "Melatih kecepatan dalam mengambil keputusan"
    ],
    "gameModes": [
      "SOLO",
      "DUEL",
      "SQUAD"
    ],
    "languageAvailability": {
      "portalLanguages": [
        "id",
        "en"
      ],
      "appInterfaceLanguages": [
        "Bahasa Indonesia"
      ],
      "schemaInLanguage": "id",
      "verifiedInterfaceNoteId": "Halaman portal dan antarmuka aplikasi live tersedia dalam Bahasa Indonesia.",
      "verifiedInterfaceNoteEn": "This portal product overview is available in English and Indonesian; the live in-game interface currently runs in Indonesian."
    },
    "deviceCompatibility": {
      "verifiedDevices": [
        "Interactive Flat Panel (IFP) / Smartboard",
        "Laptop & Desktop",
        "Tablet",
        "HP (Browser Web Modern)"
      ],
      "inputMethods": [
        "Layar sentuh (Touch)",
        "Mouse / Pointer"
      ],
      "ifpNoteId": "Dapat dijalankan melalui browser web modern di Interactive Flat Panel (IFP) dan smartboard untuk aktivitas kelas bergiliran maupun mode lokal (SOLO, DUEL, SQUAD).",
      "ifpNoteEn": "Runs in modern web browsers on Interactive Flat Panels (IFP), interactive whiteboards, and smartboards for turn-based classroom play and local modes (SOLO, DUEL, SQUAD)."
    },
    "accessibility": {
      "isFree": true,
      "requiresLogin": false,
      "accessNoteId": "Gratis diakses langsung melalui browser web tanpa instalasi aplikasi.",
      "limitationsId": [
        "Memerlukan koneksi internet dan browser web modern untuk memuat aplikasi permainan.",
        "Tidak menyediakan sistem rapor otomatis atau ekspor nilai langsung ke LMS."
      ],
      "accessNoteEn": "Free to access directly in a modern web browser with no app installation required.",
      "limitationsEn": [
        "Requires an internet connection and a modern web browser to load the web app.",
        "Does not include automated report cards or direct score export to an LMS."
      ]
    },
    "seoTitle": "HELI RESCUE | Game Edukasi Interaktif | Papan Interaktif",
    "metaDescription": "Terbang, temukan titik api, dan padamkan kebakaran hutan sambil belajar. Pilih misi, kendalikan helikopter, dan selamatkan lebih banyak hutan!",
    "keywords": [
      "heli rescue game edukasi",
      "game koding dan kecerdasan artifisial",
      "kuis lintas 13 mapel SD SMP SMA",
      "game informatika IFP"
    ],
    "relatedProducts": [
      {
        "id": "tarik-tambang",
        "href": "/game/tarik-tambang",
        "label": "TARIK TAMBANG — Kuis 9 Mapel SD–SMP"
      },
      {
        "id": "mancing-kata",
        "href": "/game/mancing-kata",
        "label": "Mancing Kata — Game Lintas Mata Pelajaran"
      },
      {
        "id": "kancil",
        "href": "/game/kancil",
        "label": "Jalan Kancil — Berpikir Komputasional"
      }
    ],
    "relatedArticles": [
      {
        "href": "/jurnal-guru/game-koding-kecerdasan-artifisial-ifp",
        "label": "Game Koding & Kecerdasan Artifisial di IFP"
      },
      {
        "href": "/jurnal-guru/literasi-digital-menggunakan-ifp-di-kelas",
        "label": "Literasi Digital Menggunakan IFP di Kelas"
      }
    ],
    "classroomApplication": {
      "id": "Cocok untuk review lintas mata pelajaran, latihan pemahaman konsep bergiliran maupun berkelompok di depan kelas dengan IFP, serta penguatan materi Informatika dan KKA di SMP–SMA.",
      "en": "Effective for cross-subject review, turn-based or team concept reinforcement on an interactive flat panel, and Informatics/computational thinking practice in middle and high school."
    },
    "en": {
      "officialName": "HELI RESCUE",
      "shortDescription": "Fly a rescue helicopter, spot forest fire hotspots, and answer cross-subject quizzes across 13 school subjects!",
      "fullDescription": "HELI RESCUE combines forest-firefighting rescue missions with structured question banks across 13 school subjects for Elementary (Phases B–C), Middle (Phase D), and High School (Phases E–F)—including Informatics and Coding & AI (KKA)—in SOLO, DUEL, and SQUAD modes.",
      "subject": "Cross-Curricular SD–SMA (13 Subjects: Math, Indonesian, Civics, PE, Arts, Science, Social Studies, IPAS, Biology, Physics, English, Informatics, Coding & AI)",
      "gradeRange": "Elementary (SD), Middle School (SMP), High School (SMA)",
      "mechanics": "Students pilot a rescue helicopter to locate fire hotspots and complete cross-subject quiz challenges (identification, calculation, ordering, and multi-target) across 13 subjects in SOLO, DUEL, and SQUAD modes.",
      "howToPlay": [
        "Select your mission, grade tier, and subject from command headquarters.",
        "Pilot the green rescue helicopter across the map.",
        "Collect water and extinguish active forest fire hotspots.",
        "Answer cross-subject quiz challenges accurately to earn bonus mission points."
      ],
      "learningBenefits": [
        "Develops hand-eye control alongside rapid subject recall.",
        "Raises awareness of forest conservation and environmental care.",
        "Builds quick decision-making across 13 academic subjects including Informatics and KKA."
      ],
      "learningObjectives": [
        "Reinforce academic concepts across 13 Elementary, Middle, and High School subjects.",
        "Encourage environmental stewardship through forest-fire rescue missions.",
        "Improve focus, coordination, and quick decision-making in SOLO, DUEL, and SQUAD modes."
      ],
      "seoTitle": "HELI RESCUE – 13-Subject Forest Rescue Educational Game | Papan Interaktif",
      "metaDescription": "Pilot rescue missions and tackle quizzes across 13 subjects (including Informatics & Coding/AI) in HELI RESCUE across SOLO, DUEL, and SQUAD modes."
    },
    "verificationStatus": "VERIFIED",
    "evidenceReferences": [
      "App.tsx & all_games.json (catalog metadata, howToPlay, educationalBenefits)",
      "Live HTTP 200 probe (https://helirescue.papaninteraktif.com/; html lang=\"id\")",
      "components/GameDetail.tsx (BATCH1_EDUCATIONAL_PROFILES verified notes)",
      "PR03E Phase 1 owner-confirmed specifications",
      "PR03E Phase 1A owner confirmation (SD/SMP/SMA, SOLO/DUEL/SQUAD, cross-subject helicopter firefighting gameplay)"
    ],
    "unresolvedQuestions": [],
    "enCanonicalUrl": "https://papaninteraktif.com/en/game/helirescue"
  },
  {
    "id": "color-link-junior",
    "slug": "/game/color-link-junior",
    "canonicalUrl": "https://papaninteraktif.com/game/color-link-junior",
    "officialName": "Color Link Junior",
    "alternateNames": [],
    "productKind": "VideoGame",
    "shortDescription": "Hubungkan warna dan pecahkan jalurnya! Game puzzle warna edukatif untuk anak PAUD, TK, dan SD yang melatih pemikiran logis, pengenalan warna, dan koordinasi motorik secara menyenangkan.",
    "fullDescription": "Color Link Junior adalah game puzzle logika dan penalaran spasial untuk anak PAUD, TK, dan SD yang menantang siswa menghubungkan pasangan titik warna hingga seluruh petak papan (full-grid) terisi tanpa jalur saling bertubrukan dalam mode SOLO, DUEL, dan SQUAD.",
    "subject": "Logika & Spasial",
    "educationalLevel": "paud",
    "gradeRange": "PAUD, SD",
    "learningObjectives": [
      "Melatih penalaran logis dan pemecahan masalah sejak usia dini.",
      "Mengasah kemampuan diskriminasi dan pengenalan warna visual.",
      "Mengembangkan koordinasi mata-tangan dan kelenturan motorik halus pada layar sentuh.",
      "Melatih daya konsentrasi, kesabaran, dan kemampuan berpikir strategis langkah-demi-langkah.",
      "Mendukung pembelajaran kolaboratif di kelas interaktif melalui mode permainan bersama."
    ],
    "mechanics": "Siswa menarik jalur menghubungkan setiap pasangan warna yang sama sehingga seluruh kotak grid terisi penuh tanpa jalur saling memotong, tersedia dalam mode SOLO, DUEL, dan SQUAD.",
    "howToPlay": [
      "Pilih mode permainan (Solo 26 level, Duel, atau Squad) dan ukuran papan grid.",
      "Sentuh titik warna dan tarik garis menuju pasangan titik dengan warna yang sama.",
      "Pastikan setiap jalur garis warna tidak saling bersilangan atau bertubrukan.",
      "Hubungkan seluruh warna hingga seluruh petak papan terisi penuh untuk menang!"
    ],
    "learningBenefits": [
      "Melatih penalaran logis dan pemecahan masalah sejak usia dini.",
      "Mengasah kemampuan diskriminasi dan pengenalan warna visual.",
      "Mengembangkan koordinasi mata-tangan dan kelenturan motorik halus pada layar sentuh.",
      "Melatih daya konsentrasi, kesabaran, dan kemampuan berpikir strategis langkah-demi-langkah.",
      "Mendukung pembelajaran kolaboratif di kelas interaktif melalui mode permainan bersama."
    ],
    "gameModes": [
      "SOLO",
      "DUEL",
      "SQUAD"
    ],
    "languageAvailability": {
      "portalLanguages": [
        "id",
        "en"
      ],
      "appInterfaceLanguages": [
        "Bahasa Indonesia"
      ],
      "schemaInLanguage": "id",
      "verifiedInterfaceNoteId": "Halaman portal dan antarmuka aplikasi live tersedia dalam Bahasa Indonesia.",
      "verifiedInterfaceNoteEn": "This portal product overview is available in English and Indonesian; the live in-game interface currently runs in Indonesian."
    },
    "deviceCompatibility": {
      "verifiedDevices": [
        "Interactive Flat Panel (IFP) / Smartboard",
        "Laptop & Desktop",
        "Tablet",
        "HP (Browser Web Modern)"
      ],
      "inputMethods": [
        "Layar sentuh (Touch)",
        "Mouse / Pointer"
      ],
      "ifpNoteId": "Dapat dijalankan melalui browser web modern di Interactive Flat Panel (IFP) dan smartboard untuk aktivitas kelas bergiliran maupun mode lokal (SOLO, DUEL, SQUAD).",
      "ifpNoteEn": "Runs in modern web browsers on Interactive Flat Panels (IFP), interactive whiteboards, and smartboards for turn-based classroom play and local modes (SOLO, DUEL, SQUAD)."
    },
    "accessibility": {
      "isFree": true,
      "requiresLogin": false,
      "accessNoteId": "Gratis diakses langsung melalui browser web tanpa instalasi aplikasi.",
      "limitationsId": [
        "Memerlukan koneksi internet dan browser web modern untuk memuat aplikasi permainan.",
        "Tidak menyediakan sistem rapor otomatis atau ekspor nilai langsung ke LMS."
      ],
      "accessNoteEn": "Free to access directly in a modern web browser with no app installation required.",
      "limitationsEn": [
        "Requires an internet connection and a modern web browser to load the web app.",
        "Does not include automated report cards or direct score export to an LMS."
      ]
    },
    "seoTitle": "Color Link Junior | Game Edukasi Interaktif | Papan Interaktif",
    "metaDescription": "Hubungkan warna dan pecahkan jalurnya! Game puzzle warna edukatif untuk anak PAUD, TK, dan SD yang melatih pemikiran logis, pengenalan warna, dan koordinasi motorik secara menyenangkan.",
    "keywords": [
      "color link junior",
      "puzzle logika warna anak",
      "game spasial PAUD TK SD",
      "hubungkan warna full grid"
    ],
    "relatedProducts": [
      {
        "id": "water-hero-junior",
        "href": "/game/water-hero-junior",
        "label": "WATER HERO JUNIOR — Puzzle Logika Jalur Air"
      },
      {
        "id": "cocok-logi",
        "href": "/game/cocok-logi",
        "label": "Cocok Logi — Puzzle Bentuk & Warna"
      },
      {
        "id": "Petualangan Satu Garis",
        "href": "/game/Petualangan%20Satu%20Garis",
        "label": "Satu Garis — Puzzle Alur Garis"
      }
    ],
    "relatedArticles": [
      {
        "href": "/panduan/memilih-game-edukasi-anak",
        "label": "Panduan Memilih Game Edukasi Anak PAUD & TK"
      }
    ],
    "en": {
      "officialName": "Color Link Junior",
      "shortDescription": "Connect matching colors and solve every path! A full-grid color logic puzzle for Pre-K, Kindergarten, and Elementary learners.",
      "fullDescription": "Color Link Junior is a spatial reasoning and logic puzzle for Pre-K, Kindergarten, and Elementary children challenging students to connect matching color pairs so the entire grid fills without crossing lines across SOLO, DUEL, and SQUAD modes.",
      "subject": "Logic & Spatial Reasoning",
      "gradeRange": "Early Childhood (PAUD), Elementary (SD)",
      "mechanics": "Students draw continuous paths connecting matching colored dots until every grid cell is filled without intersecting lines across SOLO, DUEL, and SQUAD modes.",
      "howToPlay": [
        "Choose your game mode (Solo 26 levels, Duel, or Squad) and grid board size.",
        "Touch a colored dot and drag a path to its matching colored partner.",
        "Keep every colored line separate so paths never cross or collide.",
        "Fill every tile on the grid board completely to clear the level."
      ],
      "learningBenefits": [
        "Develops logical reasoning and early spatial problem solving.",
        "Strengthens visual perception and color discrimination.",
        "Improves fine-motor control and hand-eye coordination on touch displays.",
        "Builds focus, patience, and step-by-step strategic planning.",
        "Supports collaborative classroom engagement across group modes."
      ],
      "learningObjectives": [
        "Cultivate logical path planning and spatial problem solving early on.",
        "Strengthen color recognition and visual grid tracking.",
        "Develop fine-motor precision, concentration, and collaborative play on touchscreens."
      ],
      "seoTitle": "Color Link Junior – Full-Grid Color Logic Puzzle | Papan Interaktif",
      "metaDescription": "Connect matching colors and fill every grid cell without crossing lines in Color Link Junior across Solo (26 levels), Duel, and Squad modes."
    },
    "verificationStatus": "VERIFIED",
    "evidenceReferences": [
      "App.tsx & all_games.json (catalog metadata, howToPlay, educationalBenefits)",
      "Live HTTP 200 probe (https://colorlinkjunior.papaninteraktif.com/; html lang=\"id\")",
      "PR03E Phase 1 owner-confirmed specifications",
      "PR03E Phase 1A owner confirmation (PAUD/SD, SOLO/DUEL/SQUAD, full-grid color connection puzzle)"
    ],
    "unresolvedQuestions": [
      "Konfirmasi daftar bahasa antarmuka tambahan pada tombol pemilih bahasa live app."
    ],
    "enCanonicalUrl": "https://papaninteraktif.com/en/game/color-link-junior"
  },
  {
    "id": "water-hero-junior",
    "slug": "/game/water-hero-junior",
    "canonicalUrl": "https://papaninteraktif.com/game/water-hero-junior",
    "officialName": "WATER HERO JUNIOR",
    "alternateNames": [],
    "productKind": "VideoGame",
    "shortDescription": "Jelajahi Water Hero Junior, permainan puzzle edukatif yang mengajak anak menghubungkan jalur air, memecahkan tantangan visual, dan mengenal pentingnya air serta lingkungan melalui 6 dunia petualangan interaktif. Dilengkapi 3 tingkat usia (3–4, 4–5, dan 5–6 tahun), mode SOLO, DUEL, TRIO, SQUAD, Gotong Royong, Mode Guru, serta 15 bahasa antarmuka.",
    "fullDescription": "Water Hero Junior adalah game puzzle edukasi alur air untuk anak PAUD, TK, dan SD kelas 1–3 yang mencakup 6 dunia petualangan air, 3 tingkat usia (3–4, 4–5, dan 5–6 tahun), 6 pilihan mode bermain (SOLO, DUEL, TRIO, SQUAD, Gotong Royong, dan Mode Guru), serta 15 bahasa antarmuka.",
    "subject": "Logika, Spasial & Kesadaran Lingkungan",
    "educationalLevel": "paud",
    "gradeRange": "PAUD, TK & SD Kelas 1–3",
    "learningObjectives": [
      "Mengasah berpikir logis dan penalaran spasial melalui penyambungan alur pipa air secara bertahap.",
      "Melatih pengenalan visual, pencocokan warna, dan pemecahan masalah dasar yang sesuai tahapan usia anak.",
      "Menumbuhkan kesadaran tentang pentingnya air bersih bagi tanaman, hewan, dan lingkungan sejak usia dini.",
      "Mendukung kolaborasi kelas di layar sentuh IFP melalui mode multi-pemain (DUEL, TRIO, SQUAD), gaya Gotong Royong, dan Mode Guru."
    ],
    "mechanics": "Anak memilih satu dari 6 dunia petualangan air dan 3 tingkat usia (3–4, 4–5, 5–6 tahun), lalu memutar dan menyambungkan pipa/jalur air agar kebun, kolam ikan, kincir air, hewan, dan kota kembali hidup melalui 6 opsi bermain: SOLO, DUEL, TRIO, SQUAD, Gotong Royong, dan Mode Guru tanpa batas waktu.",
    "howToPlay": [
      "Buka Water Hero Junior langsung melalui browser tanpa instalasi aplikasi.",
      "Pilih salah satu dari 6 dunia petualangan air (Kebun Haus, Kolam Ikan Ceria, Desa Kincir Air, Air Mancur Pelangi, Penyelamatan Air Hewan, atau Kota Air Indah).",
      "Tentukan tingkat usia petualangan (3–4, 4–5, atau 5–6 tahun) serta mode bermain: SOLO, DUEL, TRIO, SQUAD, Gotong Royong, atau Mode Guru tanpa batas waktu.",
      "Sentuh dan putar atau hubungkan jalur pipa air pada layar agar air mengalir lancar ke tujuan di setiap dunia.",
      "Gunakan pilihan 15 bahasa antarmuka bila ingin menyesuaikan bahasa panduan di kelas atau di rumah."
    ],
    "learningBenefits": [
      "Mengasah berpikir logis dan penalaran spasial melalui penyambungan alur pipa air secara bertahap.",
      "Melatih pengenalan visual, pencocokan warna, dan pemecahan masalah dasar yang sesuai tahapan usia anak.",
      "Menumbuhkan kesadaran tentang pentingnya air bersih bagi tanaman, hewan, dan lingkungan sejak usia dini.",
      "Mendukung kolaborasi kelas di layar sentuh IFP melalui mode multi-pemain (DUEL, TRIO, SQUAD), gaya Gotong Royong, dan Mode Guru."
    ],
    "gameModes": [
      "SOLO",
      "DUEL",
      "TRIO",
      "SQUAD",
      "Gotong Royong",
      "Mode Guru"
    ],
    "languageAvailability": {
      "portalLanguages": [
        "id",
        "en"
      ],
      "appInterfaceLanguages": [
        "Bahasa Indonesia",
        "15 bahasa antarmuka (terverifikasi pada aplikasi live; daftar kode ISO lengkap menunggu konfirmasi final)"
      ],
      "schemaInLanguage": "id",
      "verifiedInterfaceNoteId": "Aplikasi live mendukung 15 bahasa antarmuka (termasuk Bahasa Indonesia) yang dapat dipilih langsung di dalam permainan.",
      "verifiedInterfaceNoteEn": "The live web app supports 15 selectable in-game interface languages (including Indonesian) directly inside the game."
    },
    "deviceCompatibility": {
      "verifiedDevices": [
        "Interactive Flat Panel (IFP) / Smartboard",
        "Laptop & Desktop",
        "Tablet",
        "HP (Browser Web Modern)"
      ],
      "inputMethods": [
        "Layar sentuh (Touch)",
        "Mouse / Pointer"
      ],
      "ifpNoteId": "Dapat dijalankan melalui browser web modern di Interactive Flat Panel (IFP) dan smartboard untuk aktivitas kelas bergiliran maupun mode lokal (SOLO, DUEL, TRIO, SQUAD, Gotong Royong, Mode Guru).",
      "ifpNoteEn": "Runs in modern web browsers on Interactive Flat Panels (IFP), interactive whiteboards, and smartboards for turn-based classroom play and local modes (SOLO, DUEL, TRIO, SQUAD, Gotong Royong, Teacher Mode)."
    },
    "accessibility": {
      "isFree": true,
      "requiresLogin": false,
      "accessNoteId": "Gratis diakses langsung melalui browser web tanpa instalasi aplikasi.",
      "limitationsId": [
        "Memerlukan koneksi internet dan browser web modern untuk memuat aplikasi permainan.",
        "Tidak menyediakan sistem rapor otomatis atau ekspor nilai langsung ke LMS.",
        "Berfokus pada puzzle alur air, logika spasial, visual, dan kesadaran lingkungan—bukan latihan formal membaca atau berhitung."
      ],
      "accessNoteEn": "Free to access directly in a modern web browser with no app installation required.",
      "limitationsEn": [
        "Requires an internet connection and a modern web browser to load the web app.",
        "Does not include automated report cards or direct score export to an LMS.",
        "Focuses on water-path puzzles, spatial logic, visual reasoning, and environmental awareness—not formal reading or arithmetic drills."
      ]
    },
    "seoTitle": "Water Hero Junior – Game Puzzle Edukasi Air Anak | MANDAI",
    "metaDescription": "Jelajahi Water Hero Junior, permainan puzzle edukatif yang mengajak anak menghubungkan jalur air, memecahkan tantangan visual, dan mengenal pentingnya air serta lingkungan melalui petualangan interaktif.",
    "keywords": [
      "water hero junior",
      "game puzzle air anak PAUD TK",
      "game logika spasial 15 bahasa",
      "kesadaran air lingkungan anak"
    ],
    "relatedProducts": [
      {
        "id": "chicken-race-junior",
        "href": "/game/chicken-race-junior",
        "label": "CHICKEN RACE JUNIOR — Festival Balap Ayam Anak"
      },
      {
        "id": "color-link-junior",
        "href": "/game/color-link-junior",
        "label": "Color Link Junior — Puzzle Jalur Warna"
      },
      {
        "id": "Gass Damkar",
        "href": "/game/Gass%20Damkar",
        "label": "Damkar — Koordinasi Gerak & Keselamatan"
      },
      {
        "id": "Aksi Ambulans",
        "href": "/game/Aksi%20Ambulans",
        "label": "Ambulans — Puzzle Logika Lalu Lintas"
      }
    ],
    "relatedArticles": [
      {
        "href": "/panduan/memilih-game-edukasi-anak",
        "label": "Panduan Memilih Game Edukasi Anak PAUD & TK"
      }
    ],
    "classroomApplication": {
      "id": "Cocok untuk aktivitas pengenalan pentingnya air dan lingkungan, latihan logika spasial bersama lewat gaya Gotong Royong di papan interaktif (IFP), serta eksplorasi santai menggunakan Mode Guru tanpa batas waktu.",
      "en": "Great for early childhood water and environmental awareness lessons, collaborative spatial-logic practice via Gotong Royong mode on an interactive display, and untimed exploration in Teacher Mode."
    },
    "en": {
      "officialName": "WATER HERO JUNIOR",
      "shortDescription": "Explore Water Hero Junior, an interactive water-path puzzle teaching logic, spatial planning, and water conservation across 6 adventure worlds in SOLO, DUEL, TRIO, SQUAD, Cooperative, and Teacher modes.",
      "fullDescription": "Water Hero Junior is an interactive water-flow puzzle game for Pre-K, Kindergarten, and Elementary Grades 1–3 featuring 6 adventure worlds, 3 age tiers (3–4, 4–5, and 5–6 years), SOLO, DUEL, TRIO, SQUAD, Cooperative (Gotong Royong), and untimed Teacher modes, plus 15 interface languages.",
      "subject": "Logic, Spatial Reasoning & Environmental Awareness",
      "gradeRange": "Early Childhood (PAUD/TK) & Elementary Grades 1–3",
      "mechanics": "Children connect pipe tiles along water channels across 6 adventure worlds in 3 age tiers (3–4, 4–5, 5–6) using SOLO, DUEL, TRIO, SQUAD, Cooperative, or untimed Teacher modes with 15 interface languages.",
      "howToPlay": [
        "Open Water Hero Junior directly in your web browser without installation.",
        "Pick one of 6 adventure worlds—from thirsty gardens and fish ponds to rainbow fountains and animal rescue.",
        "Select an age tier (3–4, 4–5, or 5–6) and play mode: SOLO, DUEL, TRIO, SQUAD, Cooperative, or untimed Teacher Mode.",
        "Connect water-path tiles step by step so clean water reaches every destination.",
        "Switch among 15 interface languages anytime for multilingual classrooms or home learning."
      ],
      "learningBenefits": [
        "Sharpens logical thinking and spatial reasoning through progressive pipe-path puzzles.",
        "Builds age-appropriate visual recognition, color matching, and problem-solving skills.",
        "Nurtures early awareness of clean water conservation for plants, animals, and communities.",
        "Supports collaborative IFP classroom sessions via multi-player, Cooperative, and Teacher modes."
      ],
      "learningObjectives": [
        "Strengthen spatial reasoning and sequential water-path planning.",
        "Develop visual matching and confidence in solving multi-step puzzles.",
        "Promote early environmental stewardship and clean-water awareness."
      ],
      "seoTitle": "WATER HERO JUNIOR – Kids Water Logic & Environmental Puzzle | Papan Interaktif",
      "metaDescription": "Play WATER HERO JUNIOR across 6 water-path worlds, 3 age tiers, 15 UI languages, and SOLO, DUEL, TRIO, SQUAD, Cooperative, and Teacher modes."
    },
    "verificationStatus": "VERIFIED",
    "evidenceReferences": [
      "App.tsx & all_games.json (catalog metadata, howToPlay, educationalBenefits)",
      "Live HTTP 200 probe (https://waterhero.papaninteraktif.com/; html lang=\"id\")",
      "components/GameDetail.tsx (BATCH1_EDUCATIONAL_PROFILES verified notes)",
      "PR03E Phase 1 owner-confirmed specifications",
      "PR03E Phase 1A owner confirmation (6 worlds, 3 age levels, SOLO/DUEL/TRIO/SQUAD/Gotong Royong/Teacher Mode, 15 interface languages)"
    ],
    "unresolvedQuestions": [
      "Konfirmasi daftar resmi 15 kode bahasa ISO-639-1 untuk pemetaan terperinci di JSON-LD inLanguage."
    ],
    "enCanonicalUrl": "https://papaninteraktif.com/en/game/water-hero-junior"
  },
  {
    "id": "chicken-race-junior",
    "slug": "/game/chicken-race-junior",
    "canonicalUrl": "https://papaninteraktif.com/game/chicken-race-junior",
    "officialName": "CHICKEN RACE JUNIOR",
    "alternateNames": [],
    "productKind": "VideoGame",
    "shortDescription": "Mainkan Chicken Race Junior, game balap edukatif anak dengan petualangan mengenal huruf (Kampung Huruf), angka (Kampung Angka), dan buah (Kampung Buah) dalam festival 180 detik melintasi 5 zona kampung. Mendukung mode SOLO, DUEL, TRIO, dan SQUAD, fitur suara pembaca soal, serta 15 bahasa antarmuka untuk PAUD, TK, dan SD kelas rendah.",
    "fullDescription": "Chicken Race Junior adalah game balap ayam edukatif anak untuk PAUD, TK, dan SD kelas 1–3 dengan festival 180 detik melintasi 5 zona kampung melalui Kampung Huruf, Kampung Angka, dan Kampung Buah, lengkap dengan 4 mode bermain (SOLO, DUEL, TRIO, SQUAD), suara pembaca soal, dan 15 bahasa antarmuka. Berdiri terpisah dari Junior Race Academy.",
    "subject": "Literasi, Numerasi & Kosakata Anak",
    "educationalLevel": "paud",
    "gradeRange": "PAUD, TK & SD Kelas 1–3",
    "learningObjectives": [
      "Memperkuat literasi awal, pengenalan huruf alfabet, dan kosakata buah dengan visual yang ceria.",
      "Melatih pengenalan angka, berhitung dasar, dan ketangkasan numerasi awal anak.",
      "Mengembangkan pengenalan visual dan pemecahan masalah awal yang dibantu fitur suara pembaca soal.",
      "Mendorong partisipasi aktif dan sportivitas anak di kelas IFP melalui mode SOLO hingga SQUAD (4 pemain) dengan 15 pilihan bahasa."
    ],
    "mechanics": "Anak memilih dunia belajar (Kampung Huruf, Kampung Angka, atau Kampung Buah), menentukan mode SOLO, DUEL, TRIO, atau SQUAD, dapat mengaktifkan suara pembaca soal, lalu menjawab tantangan selama festival 180 detik melintasi 5 zona kampung.",
    "howToPlay": [
      "Buka Chicken Race Junior langsung di browser tanpa perlu instalasi.",
      "Pilih dunia belajar: Kampung Huruf, Kampung Angka, atau Kampung Buah.",
      "Pilih mode bermain (SOLO, DUEL, TRIO, atau SQUAD), atur tingkat kesulitan, dan aktifkan suara pembaca soal bila diperlukan.",
      "Ikuti festival balap ayam 180 detik melintasi 5 zona kampung dengan menjawab tantangan secepat dan setepat mungkin.",
      "Rayakan hasil festival bintang dan tinjau refleksi belajar bersama guru atau teman di akhir babak."
    ],
    "learningBenefits": [
      "Memperkuat literasi awal, pengenalan huruf alfabet, dan kosakata buah dengan visual yang ceria.",
      "Melatih pengenalan angka, berhitung dasar, dan ketangkasan numerasi awal anak.",
      "Mengembangkan pengenalan visual dan pemecahan masalah awal yang dibantu fitur suara pembaca soal.",
      "Mendorong partisipasi aktif dan sportivitas anak di kelas IFP melalui mode SOLO hingga SQUAD (4 pemain) dengan 15 pilihan bahasa."
    ],
    "gameModes": [
      "SOLO",
      "DUEL",
      "TRIO",
      "SQUAD"
    ],
    "languageAvailability": {
      "portalLanguages": [
        "id",
        "en"
      ],
      "appInterfaceLanguages": [
        "Bahasa Indonesia",
        "15 bahasa antarmuka (terverifikasi pada aplikasi live; daftar kode ISO lengkap menunggu konfirmasi final)"
      ],
      "schemaInLanguage": "id",
      "verifiedInterfaceNoteId": "Aplikasi live mendukung 15 bahasa antarmuka (termasuk Bahasa Indonesia) yang dapat dipilih langsung di dalam permainan.",
      "verifiedInterfaceNoteEn": "The live web app supports 15 selectable in-game interface languages (including Indonesian) directly inside the game."
    },
    "deviceCompatibility": {
      "verifiedDevices": [
        "Interactive Flat Panel (IFP) / Smartboard",
        "Laptop & Desktop",
        "Tablet",
        "HP (Browser Web Modern)"
      ],
      "inputMethods": [
        "Layar sentuh (Touch)",
        "Mouse / Pointer"
      ],
      "ifpNoteId": "Dapat dijalankan melalui browser web modern di Interactive Flat Panel (IFP) dan smartboard untuk aktivitas kelas bergiliran maupun mode lokal (SOLO, DUEL, TRIO, SQUAD).",
      "ifpNoteEn": "Runs in modern web browsers on Interactive Flat Panels (IFP), interactive whiteboards, and smartboards for turn-based classroom play and local modes (SOLO, DUEL, TRIO, SQUAD)."
    },
    "accessibility": {
      "isFree": true,
      "requiresLogin": false,
      "accessNoteId": "Gratis diakses langsung melalui browser web tanpa instalasi aplikasi.",
      "limitationsId": [
        "Memerlukan koneksi internet dan browser web modern untuk memuat aplikasi permainan.",
        "Tidak menyediakan sistem rapor otomatis atau ekspor nilai langsung ke LMS.",
        "Berdiri terpisah dari Junior Race Academy dengan tema festival balap ayam 180 detik dan mekanik tersendiri."
      ],
      "accessNoteEn": "Free to access directly in a modern web browser with no app installation required.",
      "limitationsEn": [
        "Requires an internet connection and a modern web browser to load the web app.",
        "Does not include automated report cards or direct score export to an LMS.",
        "Stands as a separate game from Junior Race Academy with its own 180-second chicken race festival theme and mechanics."
      ]
    },
    "seoTitle": "Chicken Race Junior – Game Balap Ayam Edukasi Anak | MANDAI",
    "metaDescription": "Mainkan Chicken Race Junior, game balap edukatif anak dengan petualangan mengenal huruf, angka, dan buah. Belajar sambil bermain dalam festival balap ayam yang seru untuk PAUD, TK, dan SD kelas rendah.",
    "keywords": [
      "chicken race junior",
      "game balap ayam huruf angka buah",
      "game edukasi PAUD 15 bahasa",
      "literasi numerasi awal anak"
    ],
    "relatedProducts": [
      {
        "id": "junior-race-academy",
        "href": "/game/junior-race-academy",
        "label": "JUNIOR RACE ACADEMY — Balap Matematika & Kata (Produk Terpisah)"
      },
      {
        "id": "water-hero-junior",
        "href": "/game/water-hero-junior",
        "label": "WATER HERO JUNIOR — Puzzle Edukasi Air Anak"
      },
      {
        "id": "pendekar-balon",
        "href": "/game/pendekar-balon",
        "label": "Pendekar Balon — Pengenalan Huruf & Angka"
      },
      {
        "id": "Jalur Huruf",
        "href": "/game/Jalur%20Huruf",
        "label": "Jalur Huruf — Latihan Tracing Alfabet"
      }
    ],
    "relatedArticles": [
      {
        "href": "/panduan/memilih-game-edukasi-anak",
        "label": "Panduan Memilih Game Edukasi Anak PAUD & TK"
      }
    ],
    "classroomApplication": {
      "id": "Cocok untuk ice breaking literasi dan numerasi awal, latihan pengenalan huruf, angka, dan kosakata buah bergiliran atau berkelompok (1–4 pemain) di layar IFP dengan bantuan suara pembaca soal.",
      "en": "Ideal for early literacy and numeracy warm-ups, letter/number/fruit vocabulary recognition in turn-based or 1–4 player local classroom rounds on an interactive display with read-aloud prompts."
    },
    "en": {
      "officialName": "CHICKEN RACE JUNIOR",
      "shortDescription": "Play Chicken Race Junior, an educational racing festival exploring letters (Letter Village), numbers (Number Village), and fruits (Fruit Village) over 180 seconds and 5 zones in SOLO, DUEL, TRIO, and SQUAD modes.",
      "fullDescription": "Chicken Race Junior is an early-learning chicken racing game for Pre-K, Kindergarten, and Elementary Grades 1–3 set across a 180-second, 5-zone festival through Letter Village, Number Village, and Fruit Village with SOLO, DUEL, TRIO, and SQUAD modes, voice question reader, and 15 interface languages (distinct from Junior Race Academy).",
      "subject": "Early Literacy, Numeracy & Vocabulary",
      "gradeRange": "Early Childhood (PAUD/TK) & Elementary Grades 1–3",
      "mechanics": "Children pick a learning world (Letter Village, Number Village, or Fruit Village), choose SOLO, DUEL, TRIO, or SQUAD mode with optional voice question reading, and answer prompts during a 180-second race across 5 village zones.",
      "howToPlay": [
        "Launch Chicken Race Junior directly in your web browser with no installation required.",
        "Choose a learning world: Letter Village, Number Village, or Fruit Village.",
        "Select SOLO, DUEL, TRIO, or SQUAD mode, set difficulty, and toggle the voice question reader if desired.",
        "Answer prompts quickly and accurately during the 180-second race across 5 village zones.",
        "Celebrate star rewards and review the learning summary together at the end of the round."
      ],
      "learningBenefits": [
        "Reinforces early literacy, alphabet letters, and cheerful fruit vocabulary.",
        "Builds number recognition, counting fluency, and early numeracy speed.",
        "Supports visual matching and problem solving with built-in voice question reading.",
        "Encourages active IFP classroom participation across SOLO–SQUAD modes and 15 languages."
      ],
      "learningObjectives": [
        "Strengthen alphabet recognition, basic counting, and everyday fruit vocabulary.",
        "Support audio-assisted comprehension via the optional voice question reader.",
        "Foster positive teamwork and touchscreen engagement for 1–4 players."
      ],
      "seoTitle": "CHICKEN RACE JUNIOR – Letters, Numbers & Fruits Racing Game | Papan Interaktif",
      "metaDescription": "Play CHICKEN RACE JUNIOR! Explore Letter, Number, and Fruit Villages in a 180-second, 5-zone educational race with voice reader, 15 languages, and SOLO–SQUAD modes."
    },
    "verificationStatus": "VERIFIED",
    "evidenceReferences": [
      "App.tsx & all_games.json (catalog metadata, howToPlay, educationalBenefits)",
      "Live HTTP 200 probe (https://chickenrace.papaninteraktif.com/; html lang=\"id\")",
      "components/GameDetail.tsx (BATCH1_EDUCATIONAL_PROFILES verified notes)",
      "PR03E Phase 1 owner-confirmed specifications",
      "PR03E Phase 1A owner confirmation (distinct from Junior Race Academy, 4 modes, 180-second festival, voice question reader, 15 interface languages)"
    ],
    "unresolvedQuestions": [
      "Konfirmasi daftar resmi 15 kode bahasa ISO-639-1 untuk pemetaan terperinci di JSON-LD inLanguage."
    ],
    "enCanonicalUrl": "https://papaninteraktif.com/en/game/chicken-race-junior"
  },
  {
    "id": "bawal-junior",
    "slug": "/game/bawal-junior",
    "canonicalUrl": "https://papaninteraktif.com/game/bawal-junior",
    "enCanonicalUrl": "https://papaninteraktif.com/en/game/bawal-junior",
    "officialName": "BAWAL JUNIOR",
    "subtitle": "Petualangan Sungai Ajaib",
    "alternateNames": [
      "BAWAL JUNIOR – Petualangan Sungai Ajaib",
      "BAWAL JUNIOR – The Magical River Adventure",
      "Bawal Junior Educational Game"
    ],
    "productKind": "VideoGame",
    "shortDescription": "Jelajahi sungai tropis Kalimantan bersama Bawal Junior! Game edukasi interaktif untuk anak PAUD, TK, dan SD awal guna melatih huruf, suku kata, kata, angka, berhitung, warna, bentuk, dan kosakata Bahasa Inggris dengan menangkap ikan jawaban yang tepat dalam mode SOLO, DUEL, TRIO, hingga SQUAD.",
    "fullDescription": "BAWAL JUNIOR (Petualangan Sungai Ajaib) adalah permainan edukasi anak usia dini untuk PAUD, TK, dan SD awal (usia 3–7 tahun) yang mengajak anak berinteraksi dengan ikan-ikan pembawa jawaban di 8 dunia sungai interaktif: Sungai Huruf, Aliran Suku Kata, Samudra Kata, Sungai Angka, Air Terjun Matematika, Laguna Warna, Anak Sungai Bentuk, dan Sungai Bahasa Inggris. Dilengkapi 3 tingkat kesulitan adaptif (Little Fisher 3–4 tahun, River Explorer 4–5 tahun, River Master 5–7 tahun), mode lokal SOLO, DUEL, TRIO, dan SQUAD (hingga 4 pemain di satu layar), pembaca suara, serta 15 bahasa antarmuka.",
    "subject": "Literasi Awal, Numerasi, Warna, Bentuk & Bahasa Inggris",
    "educationalLevel": "paud",
    "gradeRange": "PAUD, TK & SD Awal (Usia 3–7 Tahun)",
    "learningObjectives": [
      "Mengenalkan huruf A–Z, penggabungan suku kata sederhana, dan pembacaan kata dasar melalui visual sungai yang ramah anak.",
      "Melatih pengenalan angka 1–20, berhitung benda, serta penjumlahan dan pengurangan sederhana sesuai tahapan usia.",
      "Mengembangkan pengenalan warna (dilengkapi simbol pola aksesibilitas), bentuk geometri dasar, dan kosakata Bahasa Inggris awal.",
      "Menumbuhkan kerja sama, giliran belajar, dan kemandirian melalui dukungan adaptif 3 tahap di mode SOLO hingga SQUAD."
    ],
    "mechanics": "Anak memilih 1 dari 8 dunia belajar (Sungai Huruf, Aliran Suku Kata, Samudra Kata, Sungai Angka, Air Terjun Matematika, Laguna Warna, Anak Sungai Bentuk, atau Sungai Bahasa Inggris), menentukan mode bermain (SOLO, DUEL, TRIO, atau SQUAD) dan tingkat kesulitan (usia 3–4, 4–5, atau 5–7 tahun), lalu mengetuk atau menangkap ikan yang membawa jawaban tepat di layar sentuh maupun pointer.",
    "howToPlay": [
      "Buka BAWAL JUNIOR langsung di browser web modern tanpa instalasi atau login.",
      "Pilih salah satu dari 8 dunia petualangan sungai: Sungai Huruf, Aliran Suku Kata, Samudra Kata, Sungai Angka, Air Terjun Matematika, Laguna Warna, Anak Sungai Bentuk, atau Sungai Bahasa Inggris.",
      "Pilih mode bermain lokal (SOLO 1 pemain, DUEL 2 pemain, TRIO 3 pemain, atau SQUAD 4 jalur sejajar untuk layar lanskap IFP) serta tingkat kesulitan sesuai usia anak (3–4, 4–5, atau 5–7 tahun).",
      "Atur bahasa antarmuka dari 15 bahasa yang tersedia dan aktifkan fitur suara pembaca soal bila dibutuhkan.",
      "Sentuh atau klik ikan yang membawa huruf, suku kata, kata, angka, warna, bentuk, atau kosakata yang sesuai soal hingga mencapai perayaan dan laporan belajar."
    ],
    "learningBenefits": [
      "Memperkuat fondasi literasi awal mulai dari pengenalan huruf, suku kata, hingga membaca kata sederhana dengan dukungan audio.",
      "Membangun kepekaan numerasi awal melalui pengenalan angka 1–20, berhitung objek, dan operasi penjumlahan-pengurangan dasar.",
      "Mengenalkan warna, bentuk geometri dasar, dan kosakata Bahasa Inggris (buah, hewan, warna, angka) secara kontekstual dan menyenangkan.",
      "Mendukung pembelajaran kolaboratif di kelas pada layar sentuh melalui panel mandiri untuk 1 hingga 4 pemain serta dukungan adaptif per pemain."
    ],
    "gameModes": [
      "SOLO",
      "DUEL",
      "TRIO",
      "SQUAD"
    ],
    "languageAvailability": {
      "portalLanguages": [
        "id",
        "en"
      ],
      "appInterfaceLanguages": [
        "Bahasa Indonesia (id)",
        "English (en)",
        "Español (es)",
        "Français (fr)",
        "Deutsch (de)",
        "Português (pt)",
        "Русский (ru)",
        "العربية (ar, RTL)",
        "中文 (zh)",
        "日本語 (ja)",
        "한국어 (ko)",
        "Türkçe (tr)",
        "हिन्दी (hi)",
        "ไทย (th)",
        "Tiếng Việt (vi)"
      ],
      "schemaInLanguage": [
        "id",
        "en",
        "es",
        "fr",
        "de",
        "pt",
        "ru",
        "ar",
        "zh",
        "ja",
        "ko",
        "tr",
        "hi",
        "th",
        "vi"
      ],
      "verifiedInterfaceNoteId": "Aplikasi live BAWAL JUNIOR mendukung 15 bahasa antarmuka dan suara pembaca soal (termasuk Bahasa Indonesia dan Bahasa Inggris, serta dukungan arah kanan-ke-kiri untuk Bahasa Arab).",
      "verifiedInterfaceNoteEn": "The live BAWAL JUNIOR web app supports 15 interface and voice-prompt languages (including Indonesian, English, and RTL Arabic), selectable directly inside the game."
    },
    "deviceCompatibility": {
      "verifiedDevices": [
        "Interactive Flat Panel (IFP) / Smartboard",
        "Laptop & Desktop",
        "Tablet",
        "HP (Browser Web Modern)"
      ],
      "inputMethods": [
        "Layar sentuh (Touch)",
        "Mouse / Pointer"
      ],
      "ifpNoteId": "Didesain untuk berjalan langsung di browser web modern pada HP, tablet, laptop, maupun layar lanskap Interactive Flat Panel (IFP) dengan tata letak panel mandiri hingga 4 jalur vertikal (mode SQUAD).",
      "ifpNoteEn": "Designed to run directly in modern web browsers across smartphones, tablets, laptops, and landscape Interactive Flat Panels (IFP) with up to four side-by-side vertical player lanes in SQUAD mode."
    },
    "accessibility": {
      "isFree": true,
      "requiresLogin": false,
      "accessNoteId": "Gratis diakses langsung melalui browser web tanpa instalasi aplikasi dan tanpa login akun.",
      "accessNoteEn": "Free to play directly in any modern web browser with no app installation and no user login required.",
      "limitationsId": [
        "Memerlukan koneksi internet dan browser web modern untuk memuat permainan.",
        "Pengucapan suara otomatis (Web Speech API) bergantung pada dukungan suara browser dan perangkat pengguna.",
        "Laporan belajar tampil pada sesi permainan lokal dan tidak terhubung ke sistem rapor atau LMS eksternal."
      ],
      "limitationsEn": [
        "Requires an internet connection and a modern web browser to load the game.",
        "Built-in voice narration relies on browser and device Web Speech API voice availability.",
        "Learning summaries are session-based and do not sync to external gradebooks or LMS platforms."
      ]
    },
    "seoTitle": "BAWAL JUNIOR – Game Edukasi Anak PAUD & TK Petualangan Sungai Ajaib | MANDAI",
    "metaDescription": "Mainkan BAWAL JUNIOR (Petualangan Sungai Ajaib), game edukasi anak PAUD & TK untuk belajar huruf, suku kata, kata, angka, warna, bentuk, dan Bahasa Inggris. Mendukung mode SOLO hingga SQUAD dan 15 bahasa.",
    "keywords": [
      "bawal junior",
      "petualangan sungai ajaib",
      "the magical river adventure",
      "game edukasi anak",
      "game PAUD",
      "game TK",
      "belajar huruf anak",
      "belajar suku kata",
      "belajar angka warna bentuk",
      "belajar bahasa inggris anak",
      "SOLO DUEL TRIO SQUAD",
      "MANDAI Junior",
      "papan interaktif"
    ],
    "relatedProducts": [
      {
        "id": "water-hero-junior",
        "href": "/game/water-hero-junior",
        "label": "WATER HERO JUNIOR — Puzzle Edukasi Air Anak"
      },
      {
        "id": "chicken-race-junior",
        "href": "/game/chicken-race-junior",
        "label": "CHICKEN RACE JUNIOR — Balap Ayam Huruf, Angka & Buah"
      },
      {
        "id": "color-link-junior",
        "href": "/game/color-link-junior",
        "label": "COLOR LINK JUNIOR — Puzzle Logika Warna Anak"
      },
      {
        "id": "Jalur Huruf",
        "href": "/game/Jalur%20Huruf",
        "label": "Jalur Huruf — Latihan Tracing Alfabet"
      }
    ],
    "relatedArticles": [
      {
        "href": "/panduan/memilih-game-edukasi-anak",
        "label": "Panduan Memilih Game Edukasi Anak PAUD & TK"
      }
    ],
    "classroomApplication": {
      "id": "Ideal untuk aktivitas pengenalan literasi awal, numerasi, warna, bentuk, dan kosakata Bahasa Inggris di kelas PAUD, TK, dan SD kelas rendah melalui giliran individu (SOLO) maupun latihan paralel 2–4 siswa (DUEL, TRIO, SQUAD) pada satu layar sentuh.",
      "en": "Ideal for preschool, kindergarten, and early elementary classroom rotations covering letters, syllables, early words, numbers, basic math, colors, shapes, and starter English vocabulary—supporting solo guided practice or 2–4 students playing side by side on one touchscreen."
    },
    "en": {
      "officialName": "BAWAL JUNIOR",
      "subtitle": "The Magical River Adventure",
      "shortDescription": "Explore Borneo's magical rivers with Bawal Junior! An interactive preschool and kindergarten learning game where young children catch fish carrying answers to practice letters, syllables, words, numbers, basic math, colors, shapes, and beginner English across SOLO, DUEL, TRIO, and SQUAD modes.",
      "fullDescription": "BAWAL JUNIOR (The Magical River Adventure) is an early childhood educational web game for preschool, kindergarten, and early elementary learners (ages 3–7). Children catch fish carrying answers across eight themed learning worlds—Letter River, Syllable Stream, Word Ocean, Number River, Math Waterfall, Color Lagoon, Shape Creek, and English River—with three age-based difficulty levels (ages 3–4, 4–5, and 5–7), per-player adaptive support, voice narration, 15 interface languages, and local 1–4 player modes (SOLO, DUEL, TRIO, and SQUAD).",
      "subject": "Early Literacy, Numeracy, Colors, Shapes & Starter English",
      "gradeRange": "Preschool, Kindergarten & Early Elementary (Ages 3–7)",
      "mechanics": "Young learners select one of eight river worlds, choose a player mode (SOLO, DUEL, TRIO, or SQUAD) and age-appropriate difficulty tier (Little Fisher 3–4, River Explorer 4–5, or River Master 5–7), and tap or click swimming fish carrying the matching letter, syllable, word, number, math answer, color, shape, or English vocabulary item.",
      "howToPlay": [
        "Open BAWAL JUNIOR directly in any modern web browser with no download or sign-in required.",
        "Choose one of eight themed worlds: Letter River, Syllable Stream, Word Ocean, Number River, Math Waterfall, Color Lagoon, Shape Creek, or English River.",
        "Pick a local player mode (SOLO for 1 player, DUEL for 2, TRIO for 3, or SQUAD for 4 vertical lanes on landscape screens) and select an age tier (ages 3–4, 4–5, or 5–7).",
        "Select any of the 15 supported interface languages and toggle voice narration or accessibility options as needed.",
        "Tap or click the swimming fish carrying the correct answer to progress through challenges and view the end-of-session learning summary."
      ],
      "learningBenefits": [
        "Builds early reading readiness from alphabet letters and syllable blending to simple everyday word recognition.",
        "Strengthens foundational numeracy through counting, number recognition (1–20), and age-friendly addition and subtraction.",
        "Supports visual recognition of colors (with accessible pattern symbols), geometric shapes, and starter English vocabulary.",
        "Encourages collaborative classroom play on shared touchscreens with independent panels for up to four learners and bounded adaptive pacing."
      ],
      "learningObjectives": [
        "Recognize uppercase and lowercase letters, combine basic syllables, and match familiar early-reader words.",
        "Identify numbers 1–20, count visual sets, and solve simple addition and subtraction prompts.",
        "Distinguish primary colors, geometric shapes, and foundational English words for fruits, animals, colors, and numbers.",
        "Practice turn-taking, independent focus, and group engagement across SOLO, DUEL, TRIO, and SQUAD touchscreen layouts."
      ],
      "seoTitle": "BAWAL JUNIOR – Preschool & Kindergarten River Adventure Learning Game | MANDAI",
      "metaDescription": "Play BAWAL JUNIOR (The Magical River Adventure), a free preschool & kindergarten educational game for letters, syllables, words, numbers, colors, shapes & English with SOLO–SQUAD modes and 15 languages."
    },
    "verificationStatus": "VERIFIED",
    "evidenceReferences": [
      "Owner-authorized product directive (PR03F-05: official name BAWAL JUNIOR, id bawal-junior, Junior catalog, launch URL https://bawaljunior.papaninteraktif.com/, mascot raw WebP URL)",
      "Live HTTP 200 inspection of https://bawaljunior.papaninteraktif.com/ (354 KB self-contained HTML5 app: verified 8 WORLDS, 3 DIFFICULTIES ages 3–7, 4 MODES SOLO/DUEL/TRIO/SQUAD, 15 LANGUAGES with ISO codes and Web Speech API, pointer/multi-touch handlers, JSON-LD isAccessibleForFree=true, no login)",
      "Live HTTP/2 200 verification of mascot asset https://raw.githubusercontent.com/deniranoptri/media/sibungas/Maskot%20Ikan%20Bawal%20Junior%20Ceria%20%281%29.webp (image/webp, 218,912 bytes, 1536x1024 px)"
    ],
    "unresolvedQuestions": [
      "Konfirmasi pengujian perangkat keras IFP fisik secara langsung (multi-touch 4 pemain) sebelum pencantuman di artikel flagship IFP pada PR03F-06/07.",
      "Persetujuan owner untuk penerbitan rute /game/bawal-junior dan /en/game/bawal-junior ke sitemap.xml pada fase PR03F-06/07."
    ]
  }
];
export const PRODUCT_PROFILES: Record<string, CanonicalProductProfile> = Object.fromEntries(
  PRODUCT_PROFILES_LIST.map((profile) => [profile.id, profile])
);

export function getProductProfile(id: string): CanonicalProductProfile | undefined {
  if (!id) return undefined;
  if (PRODUCT_PROFILES[id]) return PRODUCT_PROFILES[id];
  try {
    const decoded = decodeURIComponent(id);
    if (PRODUCT_PROFILES[decoded]) return PRODUCT_PROFILES[decoded];
  } catch {
    // ignore malformed URI sequence
  }
  return undefined;
}
