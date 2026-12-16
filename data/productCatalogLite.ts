/**
 * MANDAI / Papan Interaktif — Lightweight Canonical Product Catalog Index
 * Derived strictly from data/productProfiles.ts (50 canonical products).
 * Used on homepage, localeEngine, and product cards so the full ~407 kB
 * productProfiles.ts prose dataset loads lazily only on GameDetail routes.
 */

export type LiteVerificationStatus =
  | 'VERIFIED'
  | 'PARTIALLY_VERIFIED'
  | 'PENDING_OWNER_CONFIRMATION';

export interface ProductCatalogLiteEntry {
  readonly id: string;
  readonly officialName: string;
  readonly subtitle?: string;
  readonly subject: string;
  readonly gradeRange: string;
  readonly shortDescription: string;
  readonly alternateNames: readonly string[];
  readonly keywords: readonly string[];
  readonly gameModes: readonly string[];
  readonly verificationStatus: LiteVerificationStatus;
  readonly schemaInLanguage: string | readonly string[];
  readonly hasEnglishProfile: boolean;
  readonly en?: {
    readonly officialName: string;
    readonly subtitle?: string;
    readonly subject: string;
    readonly gradeRange: string;
    readonly shortDescription: string;
    readonly mechanics: string;
  };
}

export const PRODUCT_CATALOG_LITE_LIST: readonly ProductCatalogLiteEntry[] = [
  {
    "id": "numeriq-math",
    "officialName": "NUMERIQ Math",
    "subject": "Matematika / Numerasi",
    "gradeRange": "SD Kelas 2–5 (nilai tempat Satuan hingga Jutaan & Desimal)",
    "shortDescription": "Asah ketangkasan numerasi, logika operasi hitung, dan penalaran matematika interaktif bersama Robot Numeriq. Cocok untuk tantangan berhitung siswa SD dan SMP.",
    "alternateNames": [
      "NUMERIQ Place Value Arena",
      "Arena Nilai Tempat"
    ],
    "keywords": [
      "game matematika nilai tempat",
      "numerasi SD",
      "place value arena",
      "game edukasi matematika interaktif"
    ],
    "gameModes": [
      "SOLO",
      "DUEL",
      "SQUAD"
    ],
    "verificationStatus": "VERIFIED",
    "schemaInLanguage": [
      "id",
      "en"
    ],
    "hasEnglishProfile": true,
    "en": {
      "officialName": "NUMERIQ Math",
      "subject": "Mathematics / Numeracy",
      "gradeRange": "Elementary Grades 2–5 (place values from Ones to Millions & Decimals)",
      "shortDescription": "Build numeracy fluency, arithmetic logic, and mathematical reasoning with Robot Numeriq. Designed for interactive place-value and calculation challenges for elementary and middle school students.",
      "mechanics": "Students identify, combine, and solve place-value challenges (Ones through Millions and Decimals) alongside Robot Numeriq in SOLO, DUEL, and SQUAD modes."
    }
  },
  {
    "id": "kata-gol",
    "officialName": "KATA GOL!",
    "subject": "Bahasa Indonesia & Literasi",
    "gradeRange": "SD 1–6, SMP 7–9, SMA 10–12",
    "shortDescription": "Susun kalimat, cetak gol! Game edukasi Bahasa Indonesia interaktif bertema sepak bola untuk SD, SMP, dan SMA. Kuasai struktur kalimat SPOK dan cetak skor bersama tim dalam mode Solo, Duel, Trio, dan Squad.",
    "alternateNames": [],
    "keywords": [
      "game menyusun kalimat",
      "game bahasa indonesia SPOK",
      "literasi SD SMP SMA",
      "game edukasi bahasa indonesia IFP"
    ],
    "gameModes": [
      "SOLO",
      "DUEL",
      "TRIO",
      "SQUAD"
    ],
    "verificationStatus": "VERIFIED",
    "schemaInLanguage": "id",
    "hasEnglishProfile": true,
    "en": {
      "officialName": "KATA GOL!",
      "subject": "Indonesian Language & Literacy",
      "gradeRange": "Elementary (Grades 1–6), Middle School (Grades 7–9), High School (Grades 10–12)",
      "shortDescription": "Arrange words, score goals! An interactive Indonesian language educational game with a soccer theme for elementary, middle, and high school students. Master SPOK sentence structure in Solo, Duel, Trio, and Squad modes.",
      "mechanics": "Players read scrambled word cards and arrange them into grammatical Indonesian sentences (SPOK structure) to kick and score goals across SOLO, DUEL, TRIO, and SQUAD modes."
    }
  },
  {
    "id": "ketapel-sakti",
    "officialName": "KETAPEL SAKTI",
    "subject": "Literasi, Numerasi, Logika",
    "gradeRange": "SD, SMP, SMA",
    "shortDescription": "KETAPEL SAKTI adalah game edukasi interaktif yang memadukan tantangan membidik sasaran dengan latihan soal akademik. Siswa membaca pertanyaan, menentukan jawaban, lalu membidik keranjang jawaban yang tepat melalui mekanik ketapel virtual.",
    "alternateNames": [],
    "keywords": [
      "game edukasi literasi numerasi",
      "latihan soal TKA interaktif",
      "game ketapel edukasi",
      "media asesmen kelas IFP"
    ],
    "gameModes": [
      "SOLO",
      "DUEL",
      "TRIO",
      "SQUAD"
    ],
    "verificationStatus": "VERIFIED",
    "schemaInLanguage": "id",
    "hasEnglishProfile": true,
    "en": {
      "officialName": "KETAPEL SAKTI",
      "subject": "Literacy, Numeracy & Logic",
      "gradeRange": "Elementary (SD), Middle School (SMP), High School (SMA), plus Custom Questions",
      "shortDescription": "Aim your answer and conquer the challenge! An interactive educational slingshot game combining target-aiming mechanics with academic practice across literacy, numeracy, and logic.",
      "mechanics": "Students read academic prompts, determine the correct answer, and pull and aim the virtual slingshot toward the matching answer basket."
    }
  },
  {
    "id": "wonder-math-arena",
    "officialName": "Wonder Math Arena",
    "subject": "Matematika & Numerasi",
    "gradeRange": "SD Kelas 1–6",
    "shortDescription": "Petualangan matematika interaktif menjelajahi destinasi wisata nusantara sambil berkompetisi menjawab soal berhitung. Dilengkapi 17 materi matematika SD kelas 1–6, 3 tingkat kesulitan (Mudah, Sedang, Sulit), serta mode bermain Solo, Duel split-screen, Trio, dan Squad hingga 4 pemain di layar sentuh IFP.",
    "alternateNames": [],
    "keywords": [
      "game matematika SD kelas 1-6",
      "numerasi kurikulum merdeka",
      "game matematika IFP",
      "wonder math arena"
    ],
    "gameModes": [
      "SOLO",
      "DUEL (Split-Screen)",
      "TRIO",
      "SQUAD"
    ],
    "verificationStatus": "VERIFIED",
    "schemaInLanguage": "id",
    "hasEnglishProfile": true,
    "en": {
      "officialName": "Wonder Math Arena",
      "subject": "Mathematics & Numeracy",
      "gradeRange": "Elementary School (Grades 1–6)",
      "shortDescription": "An interactive elementary math adventure exploring Indonesian travel destinations while competing in mental arithmetic. Includes 17 math topics for Grades 1–6, 3 difficulty levels (Easy, Medium, Hard), and Solo, Split-Screen Duel, Trio, and Squad modes.",
      "mechanics": "Students select a grade level and topic from 17 elementary numeracy modules and compete to answer mental math prompts quickly and accurately in SOLO, DUEL (split-screen), TRIO, or SQUAD modes."
    }
  },
  {
    "id": "bee-english-arena",
    "officialName": "BEE ENGLISH ARENA",
    "subject": "Bahasa Inggris",
    "gradeRange": "SD, SMP, SMA",
    "shortDescription": "Jelajahi kerajaan madu bersama BEELO! Susun huruf, temukan kosakata Bahasa Inggris, jawab tantangan, dan bermain dalam mode Solo, Duel, Trio, atau Squad.",
    "alternateNames": [],
    "keywords": [
      "game bahasa inggris interaktif",
      "spelling bee edukasi",
      "kosakata bahasa inggris sekolah",
      "game edukasi bahasa inggris IFP"
    ],
    "gameModes": [
      "SOLO",
      "DUEL",
      "TRIO",
      "SQUAD",
      "Mode Guru"
    ],
    "verificationStatus": "VERIFIED",
    "schemaInLanguage": [
      "id",
      "en"
    ],
    "hasEnglishProfile": true,
    "en": {
      "officialName": "BEE ENGLISH ARENA",
      "subject": "English Language",
      "gradeRange": "Elementary (SD), Middle School (SMP), High School (SMA), plus Teacher & Diagnostic Mode",
      "shortDescription": "Explore the honey kingdom with BEELO! Form words, discover English vocabulary, conquer spelling challenges, and play in Solo, Duel, Trio, Squad, or Teacher Mode.",
      "mechanics": "Students connect honeycomb grid tiles to form accurate English vocabulary words and complete spelling challenges in SOLO, DUEL, TRIO, SQUAD, and Teacher Mode."
    }
  },
  {
    "id": "sciencelink",
    "officialName": "SCIENCELINK",
    "subject": "IPA",
    "gradeRange": "SD, SMP",
    "shortDescription": "Game edukasi IPA interaktif berbasis puzzle yang melatih pemahaman konsep sains dan logika penalaran.",
    "alternateNames": [],
    "keywords": [
      "game edukasi IPA",
      "puzzle sains interaktif",
      "media pembelajaran IPA SMP",
      "game IPA IFP"
    ],
    "gameModes": [
      "SOLO",
      "DUEL",
      "SQUAD"
    ],
    "verificationStatus": "VERIFIED",
    "schemaInLanguage": [
      "id",
      "en"
    ],
    "hasEnglishProfile": true,
    "en": {
      "officialName": "SCIENCELINK",
      "subject": "Natural Science (IPA)",
      "gradeRange": "Elementary (SD) & Middle School (SMP)",
      "shortDescription": "Interactive science reasoning puzzle game designed to strengthen conceptual understanding and logical connections in natural science.",
      "mechanics": "Students select Elementary (SD) or Middle School (SMP) science pools and connect related scientific concepts to solve reasoning puzzles in SOLO, DUEL, and SQUAD modes."
    }
  },
  {
    "id": "banua-fruit-blast",
    "officialName": "Banua Fruit Blast",
    "subject": "Matematika",
    "gradeRange": "SD, SMP, SMA",
    "shortDescription": "Game edukasi interaktif untuk melatih ketangkasan berhitung dengan tema memotong buah. Cocok digunakan sebagai ice breaking seru dalam pembelajaran matematika.",
    "alternateNames": [
      "Borneo Fruit Math",
      "Panen Buah Banua"
    ],
    "keywords": [
      "game berhitung cepat",
      "borneo fruit math",
      "game matematika buah banua",
      "mental math sekolah"
    ],
    "gameModes": [
      "SOLO",
      "DUEL",
      "SQUAD"
    ],
    "verificationStatus": "VERIFIED",
    "schemaInLanguage": "id",
    "hasEnglishProfile": true,
    "en": {
      "officialName": "Banua Fruit Blast",
      "subject": "Mathematics",
      "gradeRange": "Elementary, Middle, High School (catalog listing)",
      "shortDescription": "Fast-paced mental math game themed around harvesting traditional Kalimantan fruits (Borneo Fruit Math).",
      "mechanics": "Students solve rapid arithmetic prompts by selecting or slicing the matching fruit answer on touchscreens or mouse-enabled browsers."
    }
  },
  {
    "id": "si-pemanah",
    "officialName": "Si Pemanah",
    "subject": "Matematika",
    "gradeRange": "PAUD, SD Kelas 1–6, SMP (serta mode Kustom)",
    "shortDescription": "Latih ketepatan dan kecepatan berhitungmu bersama Si Pemanah. Jawab soal matematika dengan benar untuk mengumpulkan skor tertinggi!",
    "alternateNames": [
      "Si Pemanah Angka",
      "Math Archer"
    ],
    "keywords": [
      "game hitung cepat matematika",
      "si pemanah angka",
      "math archer edukasi",
      "game matematika smartboard"
    ],
    "gameModes": [
      "SOLO",
      "DUEL",
      "TRIO",
      "SQUAD"
    ],
    "verificationStatus": "VERIFIED",
    "schemaInLanguage": [
      "id",
      "en"
    ],
    "hasEnglishProfile": true,
    "en": {
      "officialName": "Si Pemanah",
      "subject": "Mathematics",
      "gradeRange": "Pre-K (PAUD), Elementary Grades 1–6, Middle School (SMP), plus Custom Mode",
      "shortDescription": "Sharpen your calculation accuracy and speed with Si Pemanah! Solve arithmetic prompts accurately to hit targets and collect the highest score.",
      "mechanics": "Students select a difficulty tier (Easy Pre-K/Grades 1–2, Medium Grades 3–4, Hard Grades 5–6/SMP, or Custom) and mode (SOLO, DUEL, TRIO, or SQUAD), then aim and shoot arrows at the matching math answer target."
    }
  },
  {
    "id": "rimba-pedia",
    "officialName": "Rimba Pedia",
    "subject": "Ilmu Pengetahuan Alam (IPA)",
    "gradeRange": "SD, SMP, SMA",
    "shortDescription": "Jelajahi dunia satwa melalui permainan logika dan literasi. Temukan fakta menarik tentang hewan di setiap tantangannya.",
    "alternateNames": [
      "Rimba Pedia Zoologi Interaktif"
    ],
    "keywords": [
      "ensiklopedia satwa interaktif",
      "game edukasi zoologi IPA",
      "rimba pedia",
      "media belajar hewan sekolah"
    ],
    "gameModes": [
      "SOLO",
      "DUEL",
      "SQUAD"
    ],
    "verificationStatus": "VERIFIED",
    "schemaInLanguage": "id",
    "hasEnglishProfile": true,
    "en": {
      "officialName": "Rimba Pedia",
      "subject": "Natural Science (IPA)",
      "gradeRange": "Elementary (SD), Middle School (SMP), High School (SMA)",
      "shortDescription": "Explore the animal kingdom through interactive encyclopedia discovery and logic quizzes. Learn fascinating animal habitat and diet facts in every challenge.",
      "mechanics": "Students explore an interactive wildlife encyclopedia covering animal habitats and diets and answer animal-recognition quizzes in SOLO, DUEL, and SQUAD modes."
    }
  },
  {
    "id": "celestial-weaver",
    "officialName": "Celestial Weaver",
    "subject": "Pendidikan Agama Islam",
    "gradeRange": "SD, SMP, SMA",
    "shortDescription": "Bermain sambil mengingat ayat suci Al-Qur'an. Game edukasi Islami ini mengajak pemain menyusun dan merangkai ayat dengan interaktif.",
    "alternateNames": [
      "Celestial Weaver Juz 30"
    ],
    "keywords": [
      "game susun ayat al-quran",
      "game edukasi PAI",
      "murojaah juz 30 interaktif",
      "celestial weaver"
    ],
    "gameModes": [
      "SOLO",
      "DUEL",
      "SQUAD"
    ],
    "verificationStatus": "VERIFIED",
    "schemaInLanguage": [
      "id",
      "en",
      "ar"
    ],
    "hasEnglishProfile": true,
    "en": {
      "officialName": "Celestial Weaver",
      "subject": "Islamic Religious Education",
      "gradeRange": "Elementary (SD), Middle School (SMP), High School (SMA)",
      "shortDescription": "Practice Quranic verse memorization interactively! Arrange verses from short Juz 30 surahs in SOLO, DUEL, and SQUAD modes with audio and translations.",
      "mechanics": "Students arrange verse segments from 11 short Juz 30 surahs into the correct order across SOLO, DUEL, and SQUAD modes with Indonesian/English translations and audio support."
    }
  },
  {
    "id": "tanzib",
    "officialName": "Tanzib",
    "subject": "Pendidikan Agama Islam",
    "gradeRange": "PAUD, SD",
    "shortDescription": "Gunakan logika dan pengetahuan agamamu pada Timbangan Ajaib Tanzib. Media pembelajaran Islami yang menyenangkan untuk anak.",
    "alternateNames": [
      "Timbangan Ajaib Tanzib",
      "Magic Arabic Scale"
    ],
    "keywords": [
      "game edukasi PAI",
      "timbangan arab ajaib",
      "tanzib papan interaktif",
      "media belajar bahasa arab anak"
    ],
    "gameModes": [
      "SOLO",
      "DUEL (1v1)",
      "SQUAD (4 Pemain)"
    ],
    "verificationStatus": "VERIFIED",
    "schemaInLanguage": [
      "id",
      "en",
      "ar"
    ],
    "hasEnglishProfile": true,
    "en": {
      "officialName": "Tanzib",
      "subject": "Islamic Religious Education",
      "gradeRange": "Early Childhood (PAUD), Elementary (SD)",
      "shortDescription": "Apply logic and Arabic language knowledge on the Tanzib Magic Arabic Scale—an interactive Islamic education and beginner Arabic learning game.",
      "mechanics": "Students match Arabic prompts (numbers or picture vocabulary) on a digital balance scale across SOLO, DUEL (1v1), and SQUAD (4 Players) modes with audio feedback."
    }
  },
  {
    "id": "puzzle",
    "officialName": "Puzzle Gambar",
    "subject": "Umum",
    "gradeRange": "SD, SMP, SMA",
    "shortDescription": "Susun kepingan puzzle menjadi gambar yang utuh. Kamu juga bisa mengunggah foto sendiri atau materi pelajaran untuk dijadikan puzzle interaktif!",
    "alternateNames": [
      "Baurak Gambar",
      "Smart Puzzle"
    ],
    "keywords": [
      "game jigsaw puzzle edukasi",
      "baurak gambar",
      "puzzle upload foto sendiri",
      "game logika visual IFP"
    ],
    "gameModes": [
      "SOLO",
      "DUEL (1v1)",
      "SQUAD (4 Pemain)"
    ],
    "verificationStatus": "VERIFIED",
    "schemaInLanguage": [
      "id",
      "en"
    ],
    "hasEnglishProfile": true,
    "en": {
      "officialName": "Photo Puzzle",
      "subject": "General / Visual Logic",
      "gradeRange": "Elementary, Middle, High School",
      "shortDescription": "Interactive educational jigsaw puzzle (Baurak Gambar / Smart Puzzle) where teachers can also upload custom classroom images.",
      "mechanics": "Students drag and snap jigsaw pieces into place on touchscreens or desktop browsers using built-in images or teacher-uploaded visuals."
    }
  },
  {
    "id": "martabak-pecahan",
    "officialName": "Martabak Pecahan",
    "subject": "Matematika",
    "gradeRange": "SD Kelas 3–6",
    "shortDescription": "Belajar konsep pecahan matematika jadi lebih mudah dan lezat menggunakan analogi potongan martabak.",
    "alternateNames": [
      "Juragan Martabak"
    ],
    "keywords": [
      "game pecahan matematika SD",
      "martabak pecahan",
      "juragan martabak",
      "media belajar pecahan interaktif"
    ],
    "gameModes": [
      "SOLO",
      "DUEL",
      "SQUAD",
      "Mode Guru"
    ],
    "verificationStatus": "VERIFIED",
    "schemaInLanguage": "id",
    "hasEnglishProfile": true,
    "en": {
      "officialName": "Martabak Pecahan",
      "subject": "Mathematics",
      "gradeRange": "Elementary Grades 3–6",
      "shortDescription": "Make fractions visual and appetizing! Slice and serve Indonesian martabak orders to master fraction values, equivalents, and addition.",
      "mechanics": "Students slice and assemble martabak orders matching target fractions—including equivalent fractions and adding fractions with different denominators—in SOLO, DUEL, SQUAD, or custom Teacher Mode."
    }
  },
  {
    "id": "doodle",
    "officialName": "Doodle AI",
    "subject": "Seni Budaya",
    "gradeRange": "SD, SMP, SMA",
    "shortDescription": "Uji kreativitasmu dalam menggambar! Kecerdasan buatan (AI) akan menebak setiap gambar yang kamu buat dalam waktu singkat.",
    "alternateNames": [
      "DOODLE AI — Gambar & Tebak!"
    ],
    "keywords": [
      "game menggambar AI",
      "doodle AI edukasi",
      "game seni budaya interaktif",
      "pengenalan kecerdasan artifisial kelas"
    ],
    "gameModes": [
      "LEARN MODE",
      "ZEN",
      "DUEL"
    ],
    "verificationStatus": "VERIFIED",
    "schemaInLanguage": [
      "id",
      "en"
    ],
    "hasEnglishProfile": true,
    "en": {
      "officialName": "Doodle AI",
      "subject": "Arts, Creativity & Introductory AI Interaction",
      "gradeRange": "Elementary, Middle, High School",
      "shortDescription": "Draw-and-guess educational game where AI recognizes student sketches to support visual creativity and introductory AI literacy.",
      "mechanics": "Students draw prompted objects using touch, stylus, or mouse before the timer ends while AI evaluates the sketch."
    }
  },
  {
    "id": "si-taktik",
    "officialName": "Si Taktik",
    "subject": "Matematika",
    "gradeRange": "SD, SMP, SMA",
    "shortDescription": "Pahami konsep urutan dan nilai angka melalui permainan garis bilangan interaktif bersama Si Taktik.",
    "alternateNames": [
      "Si Katak Bungas"
    ],
    "keywords": [
      "game garis bilangan matematika",
      "si taktik",
      "si katak bungas",
      "logika bilangan SD"
    ],
    "gameModes": [
      "SOLO",
      "DUEL",
      "SQUAD (4 Pemain)"
    ],
    "verificationStatus": "VERIFIED",
    "schemaInLanguage": "id",
    "hasEnglishProfile": true,
    "en": {
      "officialName": "Si Taktik",
      "subject": "Mathematics",
      "gradeRange": "Elementary (SD), Middle School (SMP), High School (SMA)",
      "shortDescription": "Master number ordering and integer operations on an interactive number line (-10 to 10) with Si Taktik.",
      "mechanics": "Students solve mathematics challenges along an integer number line spanning negative to positive values (-10 to 10) to jump strategically toward targets in SOLO, DUEL, and SQUAD (4 Players) modes."
    }
  },
  {
    "id": "traditional",
    "officialName": "Lomba 17an",
    "subject": "Umum",
    "gradeRange": "SD, SMP, SMA",
    "shortDescription": "Rasakan keseruan berbagai perlombaan khas 17 Agustus secara virtual. Sangat cocok digunakan untuk ice breaking memeriahkan kelas.",
    "alternateNames": [
      "Lomba 17an Virtual"
    ],
    "keywords": [
      "game lomba 17 agustus virtual",
      "permainan tradisional edukasi",
      "ice breaking kelas 17an",
      "lomba 17an IFP"
    ],
    "gameModes": [],
    "verificationStatus": "PENDING_OWNER_CONFIRMATION",
    "schemaInLanguage": "id",
    "hasEnglishProfile": true,
    "en": {
      "officialName": "Lomba 17an (Indonesian Traditional Games)",
      "subject": "Cultural Heritage & Classroom Ice Breaking",
      "gradeRange": "Elementary, Middle, High School",
      "shortDescription": "Virtual Indonesian Independence Day celebration activities designed for cultural awareness and interactive classroom brain breaks.",
      "mechanics": "Students participate in virtual Independence Day themed interactive challenges hosted via an embedded web application."
    }
  },
  {
    "id": "space-war",
    "officialName": "Perang Antariksa",
    "subject": "Matematika",
    "gradeRange": "PAUD, SD, SMP (tingkat Mudah hingga Extreme: aritmetika dasar sampai pangkat & akar)",
    "shortDescription": "Berpetualang di luar angkasa sambil berduel matematika! Jawab soal perhitungan secepat mungkin untuk mengalahkan musuh.",
    "alternateNames": [
      "Antariksa Edukasi",
      "Space Math War"
    ],
    "keywords": [
      "game duel matematika luar angkasa",
      "perang antariksa edukasi",
      "space math war",
      "hitung cepat anak"
    ],
    "gameModes": [
      "SOLO",
      "DUEL",
      "SQUAD (4 Pemain / QUAD)"
    ],
    "verificationStatus": "VERIFIED",
    "schemaInLanguage": "id",
    "hasEnglishProfile": true,
    "en": {
      "officialName": "Perang Antariksa",
      "subject": "Mathematics",
      "gradeRange": "Early Childhood (PAUD), Elementary (SD), Middle School (SMP) — Easy to Extreme tiers (basic arithmetic to powers & roots)",
      "shortDescription": "Venture into outer space with fast mental-math duels! Solve arithmetic challenges quickly to defeat incoming waves.",
      "mechanics": "Students pilot a spacecraft by solving rapid calculation prompts (from basic four operations up to powers and roots of 2 and 3) across Easy–Extreme tiers in SOLO, DUEL, or SQUAD (QUAD 4 Players) modes."
    }
  },
  {
    "id": "ai-basketball",
    "officialName": "AI Basketball",
    "subject": "Pendidikan Jasmani Olahraga dan Kesehatan (PJOK)",
    "gradeRange": "SD, SMP, SMA",
    "shortDescription": "Ayo aktif bergerak! Gunakan kamera perangkatmu untuk mendeteksi gerakan tubuh dan masukkan bola basket ke dalam ring secara virtual.",
    "alternateNames": [
      "Basket Motion Arena"
    ],
    "keywords": [
      "game PJOK sensor kamera",
      "AI basketball edukasi",
      "basket motion arena",
      "game gerak aktif kelas IFP"
    ],
    "gameModes": [
      "Latihan",
      "Challenge",
      "VS"
    ],
    "verificationStatus": "VERIFIED",
    "schemaInLanguage": "id",
    "hasEnglishProfile": true,
    "en": {
      "officialName": "AI Basketball",
      "subject": "Physical Education, Sports & Health (PJOK)",
      "gradeRange": "Elementary (SD), Middle School (SMP), High School (SMA)",
      "shortDescription": "Get moving in class! Use your device camera for hand/body motion tracking or use touch controls to shoot virtual basketballs.",
      "mechanics": "Students move their hands or bodies in front of the device camera to aim and shoot virtual basketballs—or switch to touch controls—across Practice, Challenge, and VS modes."
    }
  },
  {
    "id": "mancing-kata",
    "officialName": "Mancing Kata",
    "subject": "Multimapel PAUD–SMP (Bahasa Indonesia, Pendidikan Pancasila, Matematika Dasar, IPAS, PJOK, Seni Budaya, PAI, Bahasa Inggris)",
    "gradeRange": "SD, SMP, SMA",
    "shortDescription": "Uji ketangkasanmu memancing huruf dan kata yang tersembunyi di dalam air.",
    "alternateNames": [],
    "keywords": [
      "game mancing kata",
      "game edukasi lintas mapel",
      "game soal custom guru",
      "game literasi IFP"
    ],
    "gameModes": [
      "SOLO",
      "DUEL (2 Pemain)",
      "TRIO"
    ],
    "verificationStatus": "VERIFIED",
    "schemaInLanguage": "id",
    "hasEnglishProfile": true,
    "en": {
      "officialName": "Mancing Kata",
      "subject": "Cross-Curricular Pre-K–SMP (Indonesian, Civics, Basic Math, IPAS, PE, Arts, Islamic Education, English)",
      "gradeRange": "Elementary (SD), Middle School (SMP), High School (SMA)",
      "shortDescription": "Test your reflexes by fishing letters, words, and cross-subject answers hidden underwater.",
      "mechanics": "Students read prompts or questions on screen and steer the virtual fishing hook to catch matching letters or answers across SOLO, DUEL (2 Players), and TRIO modes, including custom teacher question support."
    }
  },
  {
    "id": "kancil",
    "officialName": "Jalan Kancil",
    "subject": "Umum",
    "gradeRange": "SD, SMP, SMA",
    "shortDescription": "Bantu Kancil mencari jalan keluar! Permainan teka-teki logika yang melatih otak untuk berpikir kritis dan menyusun strategi.",
    "alternateNames": [
      "Jalan Pintar Kancil"
    ],
    "keywords": [
      "game berpikir komputasional",
      "jalan pintar kancil",
      "puzzle logika jalur",
      "game logika anak sekolah"
    ],
    "gameModes": [
      "SOLO",
      "DUEL",
      "SQUAD"
    ],
    "verificationStatus": "VERIFIED",
    "schemaInLanguage": "id",
    "hasEnglishProfile": true,
    "en": {
      "officialName": "Jalan Kancil",
      "subject": "General / Computational Thinking",
      "gradeRange": "Elementary (SD), Middle School (SMP), High School (SMA)",
      "shortDescription": "Help Kancil find the way out! A visual path-logic puzzle game developing critical thinking and step-by-step planning.",
      "mechanics": "Students inspect obstacle mazes and arrange the exact sequence of directional steps to guide Kancil safely to the goal."
    }
  },
  {
    "id": "nusaboard",
    "officialName": "NusaBoard",
    "subject": "Umum",
    "gradeRange": "SD, SMP, SMA",
    "shortDescription": "Kanvas interaktif untuk menyusun ide, mind mapping, dan kolaborasi pemikiran secara visual.",
    "alternateNames": [
      "Merah Putih Board"
    ],
    "keywords": [
      "papan tulis digital gratis",
      "mind mapping sekolah IFP",
      "nusaboard",
      "merah putih board"
    ],
    "gameModes": [
      "Mode Solo",
      "Mode Duel"
    ],
    "verificationStatus": "PENDING_OWNER_CONFIRMATION",
    "schemaInLanguage": "id",
    "hasEnglishProfile": true,
    "en": {
      "officialName": "NusaBoard",
      "subject": "General / Visual Thinking & Concept Mapping",
      "gradeRange": "Elementary, Middle, High School & Teachers",
      "shortDescription": "Free browser-based interactive digital whiteboard and mind mapping tool (launched as Merah Putih Board) for classroom concept mapping.",
      "mechanics": "Users create concept nodes, draw connections, and organize collaborative mind maps directly on a browser canvas."
    }
  },
  {
    "id": "jagoan-kata",
    "officialName": "Jagoan Kata",
    "subject": "Bahasa Indonesia",
    "gradeRange": "TK, SD (Fase A–C / Kelas 1–6), SMP (Fase D / Kelas 7–9)",
    "shortDescription": "Perkaya kosa kata dan kemampuan bahasamu! Rangkai huruf menjadi kata bermakna dalam tantangan literasi yang seru.",
    "alternateNames": [],
    "keywords": [
      "game belajar membaca",
      "game suku kata bahasa indonesia",
      "jagoan kata",
      "literasi dasar sekolah"
    ],
    "gameModes": [
      "SOLO",
      "DUEL (2 Pemain)",
      "SQUAD (4 Pemain)"
    ],
    "verificationStatus": "VERIFIED",
    "schemaInLanguage": "id",
    "hasEnglishProfile": true,
    "en": {
      "officialName": "Jagoan Kata",
      "subject": "Indonesian Language",
      "gradeRange": "Kindergarten (TK), Elementary (Phases A–C / Grades 1–6), Middle School (Phase D / Grades 7–9)",
      "shortDescription": "Expand your Indonesian vocabulary and spelling! Arrange letter tiles into standard words in an interactive literacy arena.",
      "mechanics": "Students pick a tier (TK, SD Phases A–C, or SMP Phase D) and mode (SOLO, DUEL, or SQUAD), then arrange scrambled letters and syllables into standard Indonesian words supported by Indonesian Web Speech pronunciation."
    }
  },
  {
    "id": "geo-squad",
    "officialName": "Geo Squad",
    "subject": "Matematika",
    "gradeRange": "PAUD/TK, SD",
    "shortDescription": "Mari mengenal berbagai macam bentuk geometri dan bangun datar bersama pasukan Geo Squad.",
    "alternateNames": [],
    "keywords": [
      "game geometri bangun datar",
      "geo squad matematika",
      "belajar bangun datar interaktif",
      "puzzle bentuk geometri"
    ],
    "gameModes": [
      "SOLO",
      "DUEL",
      "SQUAD (4 Pemain)"
    ],
    "verificationStatus": "VERIFIED",
    "schemaInLanguage": "id",
    "hasEnglishProfile": true,
    "en": {
      "officialName": "Geo Squad",
      "subject": "Mathematics",
      "gradeRange": "Early Childhood (Pre-K/TK), Elementary (SD)",
      "shortDescription": "Explore 2D geometric shapes and properties with Geo Squad through interactive identification, comparison, and matching challenges.",
      "mechanics": "Students select play mode (SOLO, DUEL, or SQUAD 4 Players), observe geometric shape attributes (sides, corners, or properties), and match or select the right 2D shape."
    }
  },
  {
    "id": "ruang-io",
    "officialName": "Ruang.io",
    "subject": "Matematika",
    "gradeRange": "SD, SMP, SMA",
    "shortDescription": "Eksplorasi konsep bangun ruang tiga dimensi secara interaktif. Putar dan lihat objek dari berbagai sudut pandang.",
    "alternateNames": [
      "Ruang IO"
    ],
    "keywords": [
      "game bangun ruang 3D",
      "ruang io matematika",
      "jaring-jaring bangun ruang interaktif",
      "geometri spasial IFP"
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
    "verificationStatus": "VERIFIED",
    "schemaInLanguage": "id",
    "hasEnglishProfile": true,
    "en": {
      "officialName": "Ruang.io",
      "subject": "Mathematics",
      "gradeRange": "Elementary (SD), Middle School (SMP), High School (SMA)",
      "shortDescription": "Explore 3D geometric solids interactively! Rotate objects 360 degrees, inspect faces/edges/vertices, and unfold 3D nets.",
      "mechanics": "Students rotate and unfold nets of 7 3D solids (Cube, Rectangular Prism, Cylinder, Cone, Sphere, Prism, Pyramid) and complete interactive tasks across Lesson, Simulation, Action, Puzzle, Duel, Worksheet, Story, and Teacher Mode."
    }
  },
  {
    "id": "adu-tarik-dino",
    "officialName": "Tarik Dino",
    "subject": "Motorik, Perbandingan & Kolaborasi Kelas",
    "gradeRange": "PAUD, SD",
    "shortDescription": "Permainan tarik tambang seru bertema Dinosaurus untuk mengenalkan konsep perbandingan ukuran dan kekuatan dasar.",
    "alternateNames": [
      "Adu Tarik Dino"
    ],
    "keywords": [
      "game adu tarik dino",
      "game PAUD split screen",
      "game edukasi anak IFP",
      "tarik dino papan interaktif"
    ],
    "gameModes": [
      "DUEL",
      "SQUAD"
    ],
    "verificationStatus": "VERIFIED",
    "schemaInLanguage": "id",
    "hasEnglishProfile": true,
    "en": {
      "officialName": "Dino Tug-of-War (Tarik Dino)",
      "subject": "Early Comparison, Motor Coordination & Classroom Teamwork",
      "gradeRange": "Early Childhood (PAUD/TK) & Elementary (SD)",
      "shortDescription": "Early-childhood split-screen classroom tug-of-war game introducing comparison concepts and friendly teamwork.",
      "mechanics": "Two players compete side by side on a split screen, tapping answers to pull the rope toward their dino side."
    }
  },
  {
    "id": "tatap-hap",
    "officialName": "Tatap Hap",
    "subject": "Fokus Visual & Observasi",
    "gradeRange": "PAUD, SD",
    "shortDescription": "Latih fokus dan kejelian mata anak dalam mencari objek tersembunyi dengan cepat dan tepat.",
    "alternateNames": [
      "Mata Jeli, Cepat Cari!"
    ],
    "keywords": [
      "game fokus visual anak",
      "mata jeli cepat cari",
      "tatap hap PAUD",
      "game ketelitian anak TK SD"
    ],
    "gameModes": [
      "SOLO",
      "DUEL",
      "SQUAD"
    ],
    "verificationStatus": "VERIFIED",
    "schemaInLanguage": "id",
    "hasEnglishProfile": true,
    "en": {
      "officialName": "Tatap Hap",
      "subject": "Visual Focus & Observation",
      "gradeRange": "Early Childhood (PAUD), Elementary (SD)",
      "shortDescription": "Train visual focus and keen observation skills as young learners spot and tap targets quickly and accurately.",
      "mechanics": "Children carefully observe visual patterns or target objects on screen and tap responses rapidly and accurately to build focus and visual precision."
    }
  },
  {
    "id": "cocok-logi",
    "officialName": "Cocok Logi",
    "subject": "Logika & Pengenalan Pola",
    "gradeRange": "PAUD, SD",
    "shortDescription": "Permainan puzzle sederhana yang dirancang khusus untuk anak. Pasangkan bentuk dengan tempat yang sesuai.",
    "alternateNames": [],
    "keywords": [
      "game puzzle bentuk anak",
      "cocok logi PAUD",
      "pengenalan pola TK SD",
      "game logika anak usia dini"
    ],
    "gameModes": [
      "SOLO",
      "DUEL",
      "SQUAD"
    ],
    "verificationStatus": "VERIFIED",
    "schemaInLanguage": "id",
    "hasEnglishProfile": true,
    "en": {
      "officialName": "Cocok Logi",
      "subject": "Logic & Pattern Recognition",
      "gradeRange": "Early Childhood (PAUD), Elementary (SD)",
      "shortDescription": "A friendly logic-matching puzzle designed for young learners! Match shapes, colors, and patterns to their right places.",
      "mechanics": "Children examine a target shape, color, or pattern and match or drag objects to their corresponding silhouettes or pairs."
    }
  },
  {
    "id": "mesin-koleksi",
    "officialName": "Mesin Gacha",
    "subject": "Kuis Interaktif & Media Ajar Kelas",
    "gradeRange": "PAUD, SD",
    "shortDescription": "Tarik tuas mesin Gacha virtual dan dapatkan berbagai kejutan menarik di dalamnya!",
    "alternateNames": [
      "Gacha Pintar"
    ],
    "keywords": [
      "gacha pintar edukasi",
      "mesin gacha kelas",
      "media ajar interaktif PAUD SD",
      "kuis mesin capit anak"
    ],
    "gameModes": [],
    "verificationStatus": "VERIFIED",
    "schemaInLanguage": "id",
    "hasEnglishProfile": true,
    "en": {
      "officialName": "Mesin Gacha",
      "subject": "Interactive Quiz & Classroom Teaching Tool",
      "gradeRange": "Early Childhood (PAUD), Elementary (SD)",
      "shortDescription": "Turn the virtual Gacha handle and unlock educational classroom surprises and custom teacher prompts!",
      "mechanics": "Teachers and students insert virtual coins, spin the Gacha Pintar machine (supporting custom teacher lists/entries), and open surprise capsules interactively on the classroom display."
    }
  },
  {
    "id": "pendekar-balon",
    "officialName": "Pendekar Balon",
    "subject": "Literasi & Numerasi Awal",
    "gradeRange": "PAUD, SD",
    "shortDescription": "Bantu Pendekar Balon menjaga angka dan huruf yang berterbangan. Cara interaktif mengenalkan simbol dasar pada anak.",
    "alternateNames": [
      "Pendekar Balon Kuis"
    ],
    "keywords": [
      "game huruf dan angka PAUD",
      "pendekar balon edukasi",
      "kuis letus balon anak",
      "literasi numerasi awal TK"
    ],
    "gameModes": [
      "SOLO",
      "DUEL",
      "SQUAD",
      "Mode Guru"
    ],
    "verificationStatus": "VERIFIED",
    "schemaInLanguage": "id",
    "hasEnglishProfile": true,
    "en": {
      "officialName": "Pendekar Balon",
      "subject": "Early Literacy & Numeracy",
      "gradeRange": "Early Childhood (PAUD), Elementary (SD)",
      "shortDescription": "Pop floating alphabet and number balloons with Pendekar Balon! A playful touchscreen quiz for early symbol recognition.",
      "mechanics": "Students tap floating letter and number balloons matching audio instructions across Literacy (Easy/Medium), Numeracy (Easy/Medium), or Teacher Custom banks in SOLO, DUEL, SQUAD, and Teacher Mode."
    }
  },
  {
    "id": "detektif-cilik",
    "officialName": "Detektif",
    "subject": "Observasi & Kosakata Benda",
    "gradeRange": "PAUD, SD",
    "shortDescription": "Jadilah detektif cilik yang hebat! Cari dan temukan berbagai benda tersembunyi di sekitar kita.",
    "alternateNames": [
      "Detektif Cilik"
    ],
    "keywords": [
      "game cari benda tersembunyi anak",
      "detektif cilik PAUD",
      "kosakata benda TK SD",
      "observasi visual anak"
    ],
    "gameModes": [
      "SOLO",
      "DUEL",
      "SQUAD"
    ],
    "verificationStatus": "VERIFIED",
    "schemaInLanguage": "id",
    "hasEnglishProfile": true,
    "en": {
      "officialName": "Detektif",
      "subject": "Observation & Everyday Vocabulary",
      "gradeRange": "Early Childhood (PAUD), Elementary (SD)",
      "shortDescription": "Become a keen little detective! Search busy illustrated scenes to spot hidden everyday objects.",
      "mechanics": "Children locate hidden objects matching the target checklist and Indonesian voice prompts across tiered Pre-K/TK/SD difficulty levels in SOLO, DUEL, and SQUAD modes."
    }
  },
  {
    "id": "mewarnai",
    "officialName": "Sayuran",
    "subject": "Seni Rupa Awal & Pengenalan Sayuran",
    "gradeRange": "PAUD, SD",
    "shortDescription": "Aktivitas mewarnai digital bertema sayuran. Mengenalkan jenis-jenis sayur bergizi sambil menyalurkan kreativitas.",
    "alternateNames": [
      "Mengenal Sayuran"
    ],
    "keywords": [
      "mewarnai digital anak PAUD",
      "mengenal sayuran TK SD",
      "seni rupa anak usia dini",
      "learning resource mewarnai"
    ],
    "gameModes": [
      "SOLO",
      "DUEL",
      "SQUAD"
    ],
    "verificationStatus": "VERIFIED",
    "schemaInLanguage": "id",
    "hasEnglishProfile": true,
    "en": {
      "officialName": "Sayuran",
      "subject": "Early Art & Vegetable Recognition",
      "gradeRange": "Early Childhood (PAUD), Elementary (SD)",
      "shortDescription": "A digital vegetable coloring learning resource introducing nutritious vegetables alongside creative color exploration.",
      "mechanics": "Children select vegetable illustrations (such as tomato, carrot, eggplant, broccoli, corn, pumpkin, potato, and chili), fill areas from a color palette, and download their finished artwork in SOLO, DUEL, or SQUAD modes."
    }
  },
  {
    "id": "belajar-angka",
    "officialName": "Lab Warna",
    "subject": "Sains Awal & Teori Warna",
    "gradeRange": "PAUD, SD",
    "shortDescription": "Bermain di laboratorium ajaib untuk bereksperimen mencampur berbagai warna dasar menjadi warna baru.",
    "alternateNames": [],
    "keywords": [
      "lab warna anak",
      "eksperimen campur warna PAUD",
      "teori warna dasar TK SD",
      "sains anak usia dini"
    ],
    "gameModes": [
      "SOLO",
      "DUEL",
      "SQUAD"
    ],
    "verificationStatus": "VERIFIED",
    "schemaInLanguage": "id",
    "hasEnglishProfile": true,
    "en": {
      "officialName": "Lab Warna",
      "subject": "Early Science & Color Theory",
      "gradeRange": "Early Childhood (PAUD), Elementary (SD)",
      "shortDescription": "Experiment in a virtual color laboratory by mixing primary colors to discover new secondary and target shades!",
      "mechanics": "Children mix primary colors across 11 interactive color-experiment challenges with voice guidance in SOLO, DUEL, and SQUAD modes."
    }
  },
  {
    "id": "Aksi Ambulans",
    "officialName": "Ambulans",
    "subject": "Logika Spasial & Pemecahan Masalah",
    "gradeRange": "PAUD, SD",
    "shortDescription": "Buka jalan dan bantu mobil Ambulans melewati kemacetan agar cepat sampai ke rumah sakit.",
    "alternateNames": [
      "Pahlawan Ambulans"
    ],
    "keywords": [
      "game puzzle ambulans anak",
      "pahlawan ambulans PAUD",
      "logika spasial TK SD",
      "game penyelamatan anak"
    ],
    "gameModes": [
      "SOLO",
      "DUEL",
      "SQUAD"
    ],
    "verificationStatus": "VERIFIED",
    "schemaInLanguage": "id",
    "hasEnglishProfile": true,
    "en": {
      "officialName": "Ambulans",
      "subject": "Spatial Logic & Problem Solving",
      "gradeRange": "Early Childhood (PAUD), Elementary (SD)",
      "shortDescription": "Clear the traffic jam and guide the Ambulance smoothly to the hospital in this spatial logic puzzle!",
      "mechanics": "Children examine blocked traffic lanes and slide surrounding vehicles forward or backward to clear a route so the ambulance reaches the hospital exit."
    }
  },
  {
    "id": "Gass Damkar",
    "officialName": "Damkar",
    "subject": "Koordinasi Visual-Motorik & Keselamatan",
    "gradeRange": "PAUD, SD",
    "shortDescription": "Bantu petugas pemadam kebakaran (Damkar) mengarahkan selang air untuk memadamkan api dengan tepat.",
    "alternateNames": [
      "GASS DAMKAR",
      "Firefighter Simulator Kids"
    ],
    "keywords": [
      "game pemadam kebakaran anak",
      "gass damkar PAUD",
      "koordinasi visual motorik TK SD",
      "simulasi damkar edukasi"
    ],
    "gameModes": [
      "SOLO",
      "DUEL",
      "SQUAD"
    ],
    "verificationStatus": "VERIFIED",
    "schemaInLanguage": "id",
    "hasEnglishProfile": true,
    "en": {
      "officialName": "Damkar",
      "subject": "Visual-Motor Coordination & Safety",
      "gradeRange": "Early Childhood (PAUD), Elementary (SD)",
      "shortDescription": "Help firefighters aim the water hose accurately to extinguish fires in a playful coordination challenge!",
      "mechanics": "Children locate active fire spots and adjust water-stream angle and aim accurately using touch, mouse, or keyboard controls to put out fires."
    }
  },
  {
    "id": "Jalur Huruf",
    "officialName": "Jalur Huruf",
    "subject": "Literasi Awal & Pra-Menulis",
    "gradeRange": "PAUD, SD",
    "shortDescription": "Media interaktif untuk membimbing anak belajar menulis huruf dengan mengikuti pola garis (tracing).",
    "alternateNames": [
      "Jalur Huruf Letter Tracing"
    ],
    "keywords": [
      "game tracing huruf anak",
      "belajar menulis alfabet PAUD TK",
      "jalur huruf interaktif",
      "pra-menulis layar sentuh IFP"
    ],
    "gameModes": [
      "SOLO",
      "DUEL",
      "SQUAD"
    ],
    "verificationStatus": "VERIFIED",
    "schemaInLanguage": "id",
    "hasEnglishProfile": true,
    "en": {
      "officialName": "Jalur Huruf",
      "subject": "Early Literacy & Pre-Writing",
      "gradeRange": "Early Childhood (PAUD), Elementary (SD)",
      "shortDescription": "An interactive letter-tracing game guiding young children to write uppercase and lowercase letters step by step.",
      "mechanics": "Children trace guided stroke paths to practice writing both uppercase and lowercase letters (A–Z and a–z) with voice guidance across SOLO, DUEL, and SQUAD modes."
    }
  },
  {
    "id": "Petualangan Satu Garis",
    "officialName": "Satu Garis",
    "subject": "Logika Alur & Perencanaan Gerak",
    "gradeRange": "PAUD, SD",
    "shortDescription": "Hubungkan titik-titik dengan satu tarikan garis tanpa terputus untuk membentuk sebuah pola.",
    "alternateNames": [
      "One Line Logic Puzzle"
    ],
    "keywords": [
      "game puzzle satu garis",
      "one line logic puzzle anak",
      "logika alur PAUD SD",
      "game asah otak anak"
    ],
    "gameModes": [
      "SOLO",
      "DUEL",
      "SQUAD"
    ],
    "verificationStatus": "VERIFIED",
    "schemaInLanguage": "id",
    "hasEnglishProfile": true,
    "en": {
      "officialName": "Satu Garis",
      "subject": "Path Logic & Move Planning",
      "gradeRange": "Early Childhood (PAUD), Elementary (SD)",
      "shortDescription": "Connect all dots in one continuous stroke without lifting your finger or retracing any line across 20 puzzles!",
      "mechanics": "Children draw one continuous line passing through every point across 20 path-puzzle patterns without repeating edges in SOLO, DUEL, and SQUAD modes."
    }
  },
  {
    "id": "gabung-ceria",
    "officialName": "Gabung Ceria",
    "subject": "Logika Ruang & Fisika Sederhana",
    "gradeRange": "PAUD, SD",
    "shortDescription": "Permainan menjatuhkan dan menggabungkan objek serupa agar menjadi lebih besar (gaya permainan Suika).",
    "alternateNames": [
      "Happy Merge"
    ],
    "keywords": [
      "game gabung buah edukasi",
      "gabung ceria PAUD SD",
      "logika ruang anak",
      "puzzle fisika sederhana"
    ],
    "gameModes": [
      "SOLO",
      "DUEL",
      "SQUAD"
    ],
    "verificationStatus": "VERIFIED",
    "schemaInLanguage": "id",
    "hasEnglishProfile": true,
    "en": {
      "officialName": "Gabung Ceria",
      "subject": "Spatial Logic & Simple Physics",
      "gradeRange": "Early Childhood (PAUD), Elementary (SD)",
      "shortDescription": "Drop and merge matching fruits, shapes, and animals into bigger items in a Suika-style spatial physics puzzle!",
      "mechanics": "Children position fruits, shapes, or animals across the top of the container and drop them so matching pairs merge into larger items without overflowing, playable in SOLO, DUEL, and SQUAD modes."
    }
  },
  {
    "id": "dunia-hewan",
    "officialName": "Dunia Hewan",
    "subject": "Sains Awal & Pengenalan Satwa",
    "gradeRange": "PAUD, SD",
    "shortDescription": "Mengenal jenis makanan setiap hewan. Pasangkan makanan yang tepat untuk satwa kesayanganmu.",
    "alternateNames": [
      "Dunia Hewan: Ayo Beri Makan!"
    ],
    "keywords": [
      "game mengenal hewan dan makanannya",
      "dunia hewan PAUD TK",
      "sains awal anak usia dini",
      "animal match kids"
    ],
    "gameModes": [],
    "verificationStatus": "PARTIALLY_VERIFIED",
    "schemaInLanguage": "id",
    "hasEnglishProfile": true,
    "en": {
      "officialName": "Dunia Hewan",
      "subject": "Early Science & Animal Recognition",
      "gradeRange": "Early Childhood (PAUD), Elementary (SD)",
      "shortDescription": "Discover what animals eat! Drag and drop the right food to feed friendly animals in an interactive matching activity.",
      "mechanics": "Children observe animals across 44 animal-and-food matching entries and drag each food item to the matching animal with interactive sound-effect feedback."
    }
  },
  {
    "id": "basket-angka-junior",
    "officialName": "Basket Angka Junior",
    "subject": "Matematika & Numerasi",
    "gradeRange": "PAUD/TK, SD Kelas 1–3",
    "shortDescription": "Belajar bilangan sambil bermain basket! Game matematika interaktif untuk PAUD, TK, dan SD kelas 1–3. Tersedia mode Solo, Duel, Trio, dan Squad.",
    "alternateNames": [
      "Basket Angka Junior 3D"
    ],
    "keywords": [
      "game matematika PAUD TK SD",
      "basket angka junior",
      "belajar berhitung 3D anak",
      "game numerasi IFP"
    ],
    "gameModes": [
      "SOLO",
      "DUEL",
      "TRIO",
      "SQUAD"
    ],
    "verificationStatus": "VERIFIED",
    "schemaInLanguage": "id",
    "hasEnglishProfile": true,
    "en": {
      "officialName": "Basket Angka Junior",
      "subject": "Mathematics & Numeracy",
      "gradeRange": "Pre-K / Kindergarten (PAUD/TK), Elementary Grades 1–3",
      "shortDescription": "Learn numbers while shooting hoops! A 3D interactive math basketball game for Pre-K, Kindergarten, and Grades 1–3 in Solo, Duel, Trio, and Squad modes.",
      "mechanics": "Students pick the basketball carrying the matching number or arithmetic answer to score in the 3D hoop across SOLO, DUEL, TRIO, and SQUAD modes."
    }
  },
  {
    "id": "junior-race-academy",
    "officialName": "JUNIOR RACE ACADEMY",
    "subject": "Matematika, Numerasi & Literasi",
    "gradeRange": "PAUD/TK, SD Kelas 1–3",
    "shortDescription": "Balapan edukatif seru untuk PAUD, TK, dan SD kelas 1–3! Jawab tantangan matematika, hitung gambar, dan gambar & kata sambil berlomba bersama teman dalam mode DUEL 2 pemain atau SQUAD 4 pemain.",
    "alternateNames": [],
    "keywords": [
      "junior race academy",
      "game balap matematika anak",
      "game PAUD TK 2 pemain 4 pemain",
      "literasi numerasi SD kelas rendah"
    ],
    "gameModes": [
      "DUEL (2 Pemain)",
      "SQUAD (4 Pemain)"
    ],
    "verificationStatus": "VERIFIED",
    "schemaInLanguage": "id",
    "hasEnglishProfile": true,
    "en": {
      "officialName": "JUNIOR RACE ACADEMY",
      "subject": "Mathematics, Numeracy & Literacy",
      "gradeRange": "Pre-K / Kindergarten (PAUD/TK), Elementary Grades 1–3",
      "shortDescription": "An interactive racing game for Pre-K, Kindergarten, and Grades 1–3! Practice math, picture counting, and picture & word skills in 2-player DUEL or 4-player SQUAD modes.",
      "mechanics": "Students select an activity (Math, Picture Counting, or Picture & Word) and compete on one screen in DUEL (2 Players) or SQUAD (4 Players) modes to speed their vehicle toward the finish line."
    }
  },
  {
    "id": "gebuk-guling-matematika",
    "officialName": "GEBUK GULING MATEMATIKA",
    "subject": "Matematika & Numerasi",
    "gradeRange": "SD Kelas 1–6",
    "shortDescription": "Permainan edukasi matematika SD dua pemain bertema lomba tradisional 17 Agustus gebuk guling di atas kolam desa. Tim Merah #10 dan Tim Biru #7 beradu cepat menjawab soal penjumlahan, pengurangan, perkalian, pembagian, dan campuran pada level Pemula atau Mahir dengan durasi 3, 5, atau 10 menit—dilengkapi Bank Soal Guru (Excel/CSV) serta Klasemen Juara lokal dengan ekspor Excel untuk kelas dan papan interaktif (IFP).",
    "alternateNames": [],
    "keywords": [
      "gebuk guling matematika",
      "game duel matematika SD 2 pemain",
      "game lomba 17 agustus matematika",
      "hitung cepat SD IFP"
    ],
    "gameModes": [
      "DUEL (2 Pemain)"
    ],
    "verificationStatus": "VERIFIED",
    "schemaInLanguage": "id",
    "hasEnglishProfile": true,
    "en": {
      "officialName": "GEBUK GULING MATEMATIKA",
      "subject": "Mathematics & Numeracy",
      "gradeRange": "Elementary Grades 1–6",
      "shortDescription": "A 2-player elementary math duel inspired by Indonesia’s August 17th bolster-pillow pond game! Race in addition, subtraction, multiplication, division, or mixed operations with Teacher Question Bank (Excel/CSV) and local Leaderboard export.",
      "mechanics": "Two players compete side by side on a single screen (DUEL 2 Players) solving rapid mental arithmetic across 5 operation categories to stay balanced above the pond."
    }
  },
  {
    "id": "tarik-tambang",
    "officialName": "TARIK TAMBANG",
    "subject": "Multimapel SD–SMP (Matematika, Bahasa Indonesia, Bahasa Inggris, IPAS, IPA, IPS, Pendidikan Pancasila, PAI, PJOK)",
    "gradeRange": "SD Kelas 1–6, SMP Kelas 7–9",
    "shortDescription": "MANDAI Tarik Tambang adalah game tarik tambang edukasi untuk siswa SD kelas 1–6 dan SMP kelas 7–9 dengan tema permainan tradisional 17 Agustus. Mendukung sembilan mata pelajaran (Matematika, Bahasa Indonesia, Bahasa Inggris, IPAS, IPA, IPS, Pendidikan Pancasila, PAI, dan PJOK) dengan ketersediaan materi menyesuaikan jenjang kelas, serta dapat dimainkan langsung di kelas menggunakan Interactive Flat Panel (IFP), smartboard, tablet, atau komputer dalam mode SOLO, DUEL (2 pemain), dan SQUAD (4 pemain) lokal.",
    "alternateNames": [
      "MANDAI Tarik Tambang"
    ],
    "keywords": [
      "game tarik tambang edukasi",
      "kuis multimapel SD SMP",
      "MANDAI tarik tambang",
      "game kelas IFP 9 mapel"
    ],
    "gameModes": [
      "SOLO",
      "DUEL (1v1)",
      "SQUAD (2v2)"
    ],
    "verificationStatus": "VERIFIED",
    "schemaInLanguage": "id",
    "hasEnglishProfile": true,
    "en": {
      "officialName": "TARIK TAMBANG",
      "subject": "Cross-Curricular SD–SMP (Math, Indonesian, English, IPAS, IPA, IPS, Civics, Islamic Ed, PE)",
      "gradeRange": "Elementary Grades 1–6, Middle School Grades 7–9",
      "shortDescription": "MANDAI Tarik Tambang is a cross-subject tug-of-war quiz game for Elementary (Grades 1–6) and Middle School (Grades 7–9) supporting 9 subjects in local SOLO, DUEL (1v1), and SQUAD (2v2) modes.",
      "mechanics": "Students choose a grade tier and one of 9 school subjects, select SOLO, DUEL, or SQUAD mode, wait for Pak Mandai’s whistle, and answer quiz questions rapidly to pull the rope toward their team."
    }
  },
  {
    "id": "porogapit-arena",
    "officialName": "Porogapit Arena",
    "subject": "Matematika",
    "gradeRange": "SD, SMP, SMA",
    "shortDescription": "Asah numerasi dan logika lewat tantangan aritmetika pembagian bersusun (porogapit). Kuasai langkah pembagian secara terstruktur dan interaktif.",
    "alternateNames": [
      "Porogapit Arena Arithmetic"
    ],
    "keywords": [
      "game pembagian porogapit",
      "porogapit arena",
      "aritmetika bersusun SD",
      "perkalian pengurangan bersusun interaktif"
    ],
    "gameModes": [
      "SOLO",
      "DUEL",
      "TRIO"
    ],
    "verificationStatus": "VERIFIED",
    "schemaInLanguage": [
      "id",
      "en"
    ],
    "hasEnglishProfile": true,
    "en": {
      "officialName": "Porogapit Arena",
      "subject": "Mathematics",
      "gradeRange": "Elementary (SD), Middle School (SMP), High School (SMA)",
      "shortDescription": "Master structured long division (porogapit) step by step! Sharpen arithmetic logic and division accuracy in SOLO, DUEL, and TRIO modes.",
      "mechanics": "Students execute long division (porogapit) step by step—combining division, multiplication, subtraction, and addition—with precision across SOLO, DUEL, and TRIO modes."
    }
  },
  {
    "id": "math-domino-arena",
    "officialName": "Math Domino Arena",
    "subject": "Matematika",
    "gradeRange": "SD, SMP, SMA",
    "shortDescription": "Asah kemampuan numerasi, penalaran, dan strategi melalui permainan domino matematika yang interaktif dan seru.",
    "alternateNames": [
      "Math Domino Arena 3D"
    ],
    "keywords": [
      "math domino arena",
      "game domino matematika",
      "17 domain matematika interaktif",
      "numerasi dan strategi"
    ],
    "gameModes": [
      "SOLO",
      "DUEL",
      "SQUAD"
    ],
    "verificationStatus": "VERIFIED",
    "schemaInLanguage": [
      "id",
      "en"
    ],
    "hasEnglishProfile": true,
    "en": {
      "officialName": "Math Domino Arena",
      "subject": "Mathematics",
      "gradeRange": "Elementary (SD), Middle School (SMP), High School (SMA)",
      "shortDescription": "Develop numeracy, reasoning, and tactical tile placement through a 3D interactive math domino challenge!",
      "mechanics": "Students strategically connect 3D math domino tiles by matching values, expressions, or concepts across 17 math domains in SOLO, DUEL, and SQUAD modes."
    }
  },
  {
    "id": "jejak-angka",
    "officialName": "Jejak Angka",
    "subject": "Numerasi",
    "gradeRange": "SD, SMP, SMA",
    "shortDescription": "Game numerasi dan logika yang melatih ketelitian berhitung, strategi memilih angka, dan kemampuan mencapai jumlah target dengan pilihan yang tepat.",
    "alternateNames": [],
    "keywords": [
      "game jejak angka",
      "strategi penjumlahan matematika",
      "numerasi logika siswa",
      "game berhitung target jumlah"
    ],
    "gameModes": [
      "SOLO",
      "DUEL",
      "SQUAD"
    ],
    "verificationStatus": "VERIFIED",
    "schemaInLanguage": "id",
    "hasEnglishProfile": true,
    "en": {
      "officialName": "Jejak Angka",
      "subject": "Numeracy",
      "gradeRange": "Elementary (SD), Middle School (SMP), High School (SMA)",
      "shortDescription": "A numeracy and path-logic game that trains calculation accuracy, number selection strategy, and hitting exact target sums.",
      "mechanics": "Students strategically select sequences of numbered tiles along the board so their cumulative sum equals the exact target number across SOLO, DUEL, and SQUAD modes."
    }
  },
  {
    "id": "helirescue",
    "officialName": "HELI RESCUE",
    "subject": "Multimapel SD–SMA (13 Mapel: Matematika, B. Indonesia, Pancasila, PJOK, Seni Budaya, IPA, IPS, IPAS, Biologi, Fisika, B. Inggris, Informatika, KKA)",
    "gradeRange": "SD, SMP, SMA",
    "shortDescription": "Terbang, temukan titik api, dan padamkan kebakaran hutan sambil belajar. Pilih misi, kendalikan helikopter, dan selamatkan lebih banyak hutan!",
    "alternateNames": [],
    "keywords": [
      "heli rescue game edukasi",
      "game koding dan kecerdasan artifisial",
      "kuis lintas 13 mapel SD SMP SMA",
      "game informatika IFP"
    ],
    "gameModes": [
      "SOLO",
      "DUEL",
      "SQUAD"
    ],
    "verificationStatus": "VERIFIED",
    "schemaInLanguage": "id",
    "hasEnglishProfile": true,
    "en": {
      "officialName": "HELI RESCUE",
      "subject": "Cross-Curricular SD–SMA (13 Subjects: Math, Indonesian, Civics, PE, Arts, Science, Social Studies, IPAS, Biology, Physics, English, Informatics, Coding & AI)",
      "gradeRange": "Elementary (SD), Middle School (SMP), High School (SMA)",
      "shortDescription": "Fly a rescue helicopter, spot forest fire hotspots, and answer cross-subject quizzes across 13 school subjects!",
      "mechanics": "Students pilot a rescue helicopter to locate fire hotspots and complete cross-subject quiz challenges (identification, calculation, ordering, and multi-target) across 13 subjects in SOLO, DUEL, and SQUAD modes."
    }
  },
  {
    "id": "color-link-junior",
    "officialName": "Color Link Junior",
    "subject": "Logika & Spasial",
    "gradeRange": "PAUD, SD",
    "shortDescription": "Hubungkan warna dan pecahkan jalurnya! Game puzzle warna edukatif untuk anak PAUD, TK, dan SD yang melatih pemikiran logis, pengenalan warna, dan koordinasi motorik secara menyenangkan.",
    "alternateNames": [],
    "keywords": [
      "color link junior",
      "puzzle logika warna anak",
      "game spasial PAUD TK SD",
      "hubungkan warna full grid"
    ],
    "gameModes": [
      "SOLO",
      "DUEL",
      "SQUAD"
    ],
    "verificationStatus": "VERIFIED",
    "schemaInLanguage": "id",
    "hasEnglishProfile": true,
    "en": {
      "officialName": "Color Link Junior",
      "subject": "Logic & Spatial Reasoning",
      "gradeRange": "Early Childhood (PAUD), Elementary (SD)",
      "shortDescription": "Connect matching colors and solve every path! A full-grid color logic puzzle for Pre-K, Kindergarten, and Elementary learners.",
      "mechanics": "Students draw continuous paths connecting matching colored dots until every grid cell is filled without intersecting lines across SOLO, DUEL, and SQUAD modes."
    }
  },
  {
    "id": "water-hero-junior",
    "officialName": "WATER HERO JUNIOR",
    "subject": "Logika, Spasial & Kesadaran Lingkungan",
    "gradeRange": "PAUD, TK & SD Kelas 1–3",
    "shortDescription": "Jelajahi Water Hero Junior, permainan puzzle edukatif yang mengajak anak menghubungkan jalur air, memecahkan tantangan visual, dan mengenal pentingnya air serta lingkungan melalui 6 dunia petualangan interaktif. Dilengkapi 3 tingkat usia (3–4, 4–5, dan 5–6 tahun), mode SOLO, DUEL, TRIO, SQUAD, Gotong Royong, Mode Guru, serta 15 bahasa antarmuka.",
    "alternateNames": [],
    "keywords": [
      "water hero junior",
      "game puzzle air anak PAUD TK",
      "game logika spasial 15 bahasa",
      "kesadaran air lingkungan anak"
    ],
    "gameModes": [
      "SOLO",
      "DUEL",
      "TRIO",
      "SQUAD",
      "Gotong Royong",
      "Mode Guru"
    ],
    "verificationStatus": "VERIFIED",
    "schemaInLanguage": "id",
    "hasEnglishProfile": true,
    "en": {
      "officialName": "WATER HERO JUNIOR",
      "subject": "Logic, Spatial Reasoning & Environmental Awareness",
      "gradeRange": "Early Childhood (PAUD/TK) & Elementary Grades 1–3",
      "shortDescription": "Explore Water Hero Junior, an interactive water-path puzzle teaching logic, spatial planning, and water conservation across 6 adventure worlds in SOLO, DUEL, TRIO, SQUAD, Cooperative, and Teacher modes.",
      "mechanics": "Children connect pipe tiles along water channels across 6 adventure worlds in 3 age tiers (3–4, 4–5, 5–6) using SOLO, DUEL, TRIO, SQUAD, Cooperative, or untimed Teacher modes with 15 interface languages."
    }
  },
  {
    "id": "chicken-race-junior",
    "officialName": "CHICKEN RACE JUNIOR",
    "subject": "Literasi, Numerasi & Kosakata Anak",
    "gradeRange": "PAUD, TK & SD Kelas 1–3",
    "shortDescription": "Mainkan Chicken Race Junior, game balap edukatif anak dengan petualangan mengenal huruf (Kampung Huruf), angka (Kampung Angka), dan buah (Kampung Buah) dalam festival 180 detik melintasi 5 zona kampung. Mendukung mode SOLO, DUEL, TRIO, dan SQUAD, fitur suara pembaca soal, serta 15 bahasa antarmuka untuk PAUD, TK, dan SD kelas rendah.",
    "alternateNames": [],
    "keywords": [
      "chicken race junior",
      "game balap ayam huruf angka buah",
      "game edukasi PAUD 15 bahasa",
      "literasi numerasi awal anak"
    ],
    "gameModes": [
      "SOLO",
      "DUEL",
      "TRIO",
      "SQUAD"
    ],
    "verificationStatus": "VERIFIED",
    "schemaInLanguage": "id",
    "hasEnglishProfile": true,
    "en": {
      "officialName": "CHICKEN RACE JUNIOR",
      "subject": "Early Literacy, Numeracy & Vocabulary",
      "gradeRange": "Early Childhood (PAUD/TK) & Elementary Grades 1–3",
      "shortDescription": "Play Chicken Race Junior, an educational racing festival exploring letters (Letter Village), numbers (Number Village), and fruits (Fruit Village) over 180 seconds and 5 zones in SOLO, DUEL, TRIO, and SQUAD modes.",
      "mechanics": "Children pick a learning world (Letter Village, Number Village, or Fruit Village), choose SOLO, DUEL, TRIO, or SQUAD mode with optional voice question reading, and answer prompts during a 180-second race across 5 village zones."
    }
  },
  {
    "id": "bawal-junior",
    "officialName": "BAWAL JUNIOR",
    "subtitle": "Petualangan Sungai Ajaib",
    "subject": "Literasi Awal, Numerasi, Warna, Bentuk & Bahasa Inggris",
    "gradeRange": "PAUD, TK & SD Awal (Usia 3–7 Tahun)",
    "shortDescription": "Jelajahi sungai tropis Kalimantan bersama Bawal Junior! Game edukasi interaktif untuk anak PAUD, TK, dan SD awal guna melatih huruf, suku kata, kata, angka, berhitung, warna, bentuk, dan kosakata Bahasa Inggris dengan menangkap ikan jawaban yang tepat dalam mode SOLO, DUEL, TRIO, hingga SQUAD.",
    "alternateNames": [
      "BAWAL JUNIOR – Petualangan Sungai Ajaib",
      "BAWAL JUNIOR – The Magical River Adventure",
      "Bawal Junior Educational Game"
    ],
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
    "gameModes": [
      "SOLO",
      "DUEL",
      "TRIO",
      "SQUAD"
    ],
    "verificationStatus": "VERIFIED",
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
    "hasEnglishProfile": true,
    "en": {
      "officialName": "BAWAL JUNIOR",
      "subtitle": "The Magical River Adventure",
      "subject": "Early Literacy, Numeracy, Colors, Shapes & Starter English",
      "gradeRange": "Preschool, Kindergarten & Early Elementary (Ages 3–7)",
      "shortDescription": "Explore Borneo's magical rivers with Bawal Junior! An interactive preschool and kindergarten learning game where young children catch fish carrying answers to practice letters, syllables, words, numbers, basic math, colors, shapes, and beginner English across SOLO, DUEL, TRIO, and SQUAD modes.",
      "mechanics": "Young learners select one of eight river worlds, choose a player mode (SOLO, DUEL, TRIO, or SQUAD) and age-appropriate difficulty tier (Little Fisher 3–4, River Explorer 4–5, or River Master 5–7), and tap or click swimming fish carrying the matching letter, syllable, word, number, math answer, color, shape, or English vocabulary item."
    }
  }
] as const;

export const PRODUCT_CATALOG_LITE_MAP: ReadonlyMap<string, ProductCatalogLiteEntry> = new Map(
  PRODUCT_CATALOG_LITE_LIST.map((entry) => [entry.id.toLowerCase(), entry])
);

export function getProductCatalogLite(id: string): ProductCatalogLiteEntry | undefined {
  if (!id) return undefined;
  return PRODUCT_CATALOG_LITE_MAP.get(id.toLowerCase());
}
