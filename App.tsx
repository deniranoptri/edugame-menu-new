import React, { useState, useEffect, useLayoutEffect, Suspense, lazy } from 'react';
import { GameConfig, GameConfigWithTags } from './types';
import MenuCard from './components/MenuCard';
import EduGameSEOContent from './components/EduGameSEOContent';
import { AdSenseDisplay } from './components/AdSenseDisplay';
import LanguageSwitcher from './components/LanguageSwitcher';
import { applySEOMetadata } from './seo';
import { getDailyGame, getWitaEpochDay, getMsUntilNextWitaMidnight } from './rotationEngine';
import {
  AppView,
  AlternateRouteResolution,
  SupportedLocale,
  buildLocalizedPath,
  getProductNavigationPath,
  isArticleView,
  isLocalDevPreviewEnabled,
  resolveInitialRouteState,
  resolveRouteState,
} from './localeEngine';
import { getLocalizedSearchHaystack, resolveProductCardData } from './productCardIntelligence';
import { getTranslations, interpolate, pluralizeCount } from './i18n';

// Route-level & below-the-fold code splitting (PR03F-08/09)
const ProfileModal = lazy(() => import('./components/ProfileModal'));
const PrivacyPolicy = lazy(() => import('./components/PrivacyPolicy'));
const ContactUs = lazy(() => import('./components/ContactUs'));
const AboutUs = lazy(() => import('./components/AboutUs'));
const JurnalGuru = lazy(() => import('./components/JurnalGuru'));
const GuideIFP = lazy(() => import('./components/GuideIFP'));
const GuideKids = lazy(() => import('./components/GuideKids'));
const GameDetail = lazy(() => import('./components/GameDetail'));
const NotFound = lazy(() => import('./components/NotFound'));
const HubIfp = lazy(() => import('./components/HubIfp').then((m) => ({ default: m.HubIfp })));
const HubKids = lazy(() => import('./components/HubKids').then((m) => ({ default: m.HubKids })));
const HubLogic = lazy(() => import('./components/HubLogic').then((m) => ({ default: m.HubLogic })));
const StatistikDewa = lazy(() => import('./components/StatistikDewa'));
const CommunityHub = lazy(() => import('./components/CommunityHub'));
const GaleriAksi = lazy(() => import('./components/GaleriAksi'));

// All 59 Teacher Journal articles (lazy-loaded per route)
const ArticleIfpMedia = lazy(() => import('./components/ArticleIfpMedia'));
const ArticleGuideIfp = lazy(() => import('./components/ArticleGuideIfp'));
const ArticleIfpActivities = lazy(() => import('./components/ArticleIfpActivities'));
const ArticleMathIfp = lazy(() => import('./components/ArticleMathIfp'));
const ArticleMatematikaIfp = lazy(() => import('./components/ArticleMatematikaIfp'));
const ArticleIpaIfp = lazy(() => import('./components/ArticleIpaIfp'));
const ArticleBahasaIfp = lazy(() => import('./components/ArticleBahasaIfp'));
const ArticleBahasaIndonesiaIfp = lazy(() => import('./components/ArticleBahasaIndonesiaIfp'));
const ArticleEnglishIfp = lazy(() => import('./components/ArticleEnglishIfp'));
const ArticleIpsIfp = lazy(() => import('./components/ArticleIpsIfp'));
const ArticleAktivitasIpsIfp = lazy(() => import('./components/ArticleAktivitasIpsIfp'));
const ArticleGamificationIfp = lazy(() => import('./components/ArticleGamificationIfp'));
const ArticleGamificationIfpEn = lazy(() => import('./components/ArticleGamificationIfpEn'));
const ArticleDifferentiatedIfpEn = lazy(() => import('./components/ArticleDifferentiatedIfpEn'));
const ArticleInkuiriIfpEn = lazy(() => import('./components/ArticleInkuiriIfpEn'));
const ArticlePjblIfpEn = lazy(() => import('./components/ArticlePjblIfpEn'));
const ArticleSteamIfp = lazy(() => import('./components/ArticleSteamIfp'));
const ArticleSteamIfpEn = lazy(() => import('./components/ArticleSteamIfpEn'));
const ArticlePseIfp = lazy(() => import('./components/ArticlePseIfp'));
const ArticlePseIfpEn = lazy(() => import('./components/ArticlePseIfpEn'));
const ArticleInkuiriIfp = lazy(() => import('./components/ArticleInkuiriIfp'));
const ArticleFlippedIfp = lazy(() => import('./components/ArticleFlippedIfp'));
const ArticleFlippedIfpEn = lazy(() => import('./components/ArticleFlippedIfpEn'));
const ArticleStationRotationIfp = lazy(() => import('./components/ArticleStationRotationIfp'));
const ArticleStationRotationIfpEn = lazy(() => import('./components/ArticleStationRotationIfpEn'));
const ArticleVisualIfp = lazy(() => import('./components/ArticleVisualIfp'));
const ArticleVisualIfpEn = lazy(() => import('./components/ArticleVisualIfpEn'));
const ArticleAssessmentIfp = lazy(() => import('./components/ArticleAssessmentIfp'));
const ArticleAssessmentIfpEn = lazy(() => import('./components/ArticleAssessmentIfpEn'));
const ArticleCollaborativeIfp = lazy(() => import('./components/ArticleCollaborativeIfp'));
const ArticleCollaborativeIfpEn = lazy(() => import('./components/ArticleCollaborativeIfpEn'));
const ArticleClassroomManagementIfp = lazy(() => import('./components/ArticleClassroomManagementIfp'));
const ArticleIfpFeatures = lazy(() => import('./components/ArticleIfpFeatures'));
const ArticleChooseIfp = lazy(() => import('./components/ArticleChooseIfp'));
const ArticleDifferentiatedIfp = lazy(() => import('./components/ArticleDifferentiatedIfp'));
const ArticleDeepLearningIfp = lazy(() => import('./components/ArticleDeepLearningIfp'));
const ArticleDeepLearningIfpEn = lazy(() => import('./components/ArticleDeepLearningIfpEn'));
const ArticleModuleIfp = lazy(() => import('./components/ArticleModuleIfp'));
const ArticleInclusiveIfp = lazy(() => import('./components/ArticleInclusiveIfp'));
const ArticlePjblIfp = lazy(() => import('./components/ArticlePjblIfp'));
const ArticleDiagnosticIfp = lazy(() => import('./components/ArticleDiagnosticIfp'));
const ArticleAuthenticAssessmentIfpEn = lazy(() => import('./components/ArticleAuthenticAssessmentIfpEn'));
const ArticleReflectiveLearningIfpEn = lazy(() => import('./components/ArticleReflectiveLearningIfpEn'));
const ArticleCooperativeIfpEn = lazy(() => import('./components/ArticleCooperativeIfpEn'));
const ArticleClassroomManagementIfpEn = lazy(() => import('./components/ArticleClassroomManagementIfpEn'));
const ArticleDiagnosticIfpEn = lazy(() => import('./components/ArticleDiagnosticIfpEn'));
const ArticleReflectionIfp = lazy(() => import('./components/ArticleReflectionIfp'));
const ArticleDigitalLiteracyIfp = lazy(() => import('./components/ArticleDigitalLiteracyIfp'));
const ArticleAuthenticAssessmentIfp = lazy(() => import('./components/ArticleAuthenticAssessmentIfp'));
const ArticlePblIfp = lazy(() => import('./components/ArticlePblIfp'));
const ArticlePblIfpEn = lazy(() => import('./components/ArticlePblIfpEn'));
const ArticleCooperativeIfp = lazy(() => import('./components/ArticleCooperativeIfp'));
const ArticleSeniRupaIfp = lazy(() => import('./components/ArticleSeniRupaIfp'));
const ArticlePjokIfp = lazy(() => import('./components/ArticlePjokIfp'));
const ArticlePancasilaIfp = lazy(() => import('./components/ArticlePancasilaIfp'));
const ArticleKkaIfp = lazy(() => import('./components/ArticleKkaIfp'));
const ArticlePaiIfp = lazy(() => import('./components/ArticlePaiIfp'));
const ArticleGameIfpId = lazy(() => import('./components/ArticleGameIfpId'));
const ArticleInteractiveWhiteboardGamesEn = lazy(() => import('./components/ArticleInteractiveWhiteboardGamesEn'));

type GameMode = 'general' | 'kids';

const SIDEBAR_IMAGE_URL = 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEioYACaf1j7wDRqM1azWCF4O9aZEUDo_k7UPVv1qm4MQ9OPTqkX3S-9qmFBBCFVagHwJkWtpbU3LQrUmpLWUgT7qxYJJZr6XLpzH6u2Aiq0l72Vpc_Zdfj2ZgMvXu3n7UrWsoHK8W66ccg33oAEx5eQgDhHyzfoLakBj8lRFliltrXVwzBownSu9Ys_k7M/s1200/Barcode%20Edupid.png';

const socialLinks = [
  { name: "TikTok", url: "https://www.tiktok.com/@denipositif", icon: "https://img.icons8.com/fluency/96/tiktok.png" },
  { name: "Facebook", url: "https://web.facebook.com/demian.renovtri.3?rdid=NebkE1tEAlxKk8ZM&share_url=https%3A%2F%2Fweb.facebook.com%2Fshare%2F1FwSzyNwVW%2F%3F_rdc%3D1%26_rdr", icon: "https://img.icons8.com/fluency/96/facebook-new.png" },
  { name: "YouTube", url: "https://www.youtube.com/@DeniRanoptri", icon: "https://img.icons8.com/fluency/96/youtube-play.png" }
];

const generalGames: GameConfigWithTags[] = [
  {
    id: 'tarik-tambang',
    title: 'TARIK TAMBANG',
    subtitle: 'Adu Kekuatan. Adu Kecerdasan.',
    bgColor: '#DC2626',
    isNew: true,
    image: 'https://raw.githubusercontent.com/deniranoptri/media/refs/heads/sibungas/MASKOT-MANDAI.webp',
    url: 'https://tariktambang.papaninteraktif.com/',
    description: 'MANDAI Tarik Tambang adalah game tarik tambang edukasi untuk siswa SD kelas 1–6 dan SMP kelas 7–9 dengan tema permainan tradisional 17 Agustus. Mendukung sembilan mata pelajaran (Matematika, Bahasa Indonesia, Bahasa Inggris, IPAS, IPA, IPS, Pendidikan Pancasila, PAI, dan PJOK) dengan ketersediaan materi menyesuaikan jenjang kelas, serta dapat dimainkan langsung di kelas menggunakan Interactive Flat Panel (IFP), smartboard, tablet, atau komputer dalam mode SOLO, DUEL (2 pemain), dan SQUAD (4 pemain) lokal.',
    seoTitle: 'Tarik Tambang – Game Edukasi SD SMP Multimapel | MANDAI',
    seoDescription: 'Mainkan MANDAI Tarik Tambang, game kuis multimapel SD dan SMP dengan mode SOLO, DUEL, dan SQUAD untuk pembelajaran interaktif di kelas dan IFP.',
    subject: 'Multimapel SD–SMP (Matematika, Bahasa Indonesia, Bahasa Inggris, IPAS, IPA, IPS, Pendidikan Pancasila, PAI, PJOK)',
    audience: 'SD Kelas 1–6, SMP Kelas 7–9',
    educationLevel: 'general',
    learningFocus: 'Latihan soal dan kuis interaktif multimapel SD–SMP, asesmen formatif, kerja sama tim, dan sportivitas melalui mode lokal SOLO, DUEL, dan SQUAD di layar sentuh IFP.',
    howToPlay: [
      'Buka MANDAI Tarik Tambang langsung melalui browser pada IFP, smartboard, komputer, atau tablet lanskap tanpa instalasi.',
      'Pilih mode bermain lokal pada satu perangkat: SOLO (1 pemain lawan komputer), DUEL (1 lawan 1), atau SQUAD (2 lawan 2).',
      'Pilih jenjang SD (kelas 1–6) atau SMP (kelas 7–9), lalu pilih mata pelajaran yang tersedia sesuai kelas dan durasi pertandingan.',
      'Tunggu aba-aba peluit dari Pak Mandai, lalu baca pertanyaan kuis yang muncul untuk masing-masing tim.',
      'Jawab soal dengan cepat dan tepat untuk memperkuat tarikan tali timmu hingga meraih kemenangan.'
    ],
    educationalBenefits: [
      'Mendukung latihan soal lintas sembilan mata pelajaran SD dan SMP dengan cakupan materi menyesuaikan jenjang kelas di dalam game.',
      'Cocok digunakan guru sebagai kuis interaktif, asesmen formatif ringan, maupun ice breaking bertema kemerdekaan 17 Agustus di kelas.',
      'Melatih kerja sama kelompok, sportivitas, dan fokus cepat melalui mode SOLO, DUEL 2 pemain, dan SQUAD 4 pemain di satu layar.',
      'Optimal dijalankan pada Interactive Flat Panel (IFP), papan interaktif, dan perangkat belajar siswa tanpa perlu instalasi.'
    ],
    tags: ['🔢 Numerasi', '📚 Literasi', '🐝 Bahasa Inggris', '🕌 Religion', '🏀 Sport', '🎯 Ice Breaking'],
    categoryKeys: ['numeracy', 'literacy', 'english', 'religion', 'sport', 'ice-breaking'],
    hashtags: [
      '#TarikTambang',
      '#MANDAI',
      '#GameTarikTambangEdukasi',
      '#GameEdukasiSDSMP',
      '#GamePembelajaranMultimapel',
      '#GameEdukasi2Pemain',
      '#GameEdukasi4Pemain',
      '#GameEdukasiIFP',
      '#Game17Agustus',
      '#GameKuisInteraktif'
    ],
    keywords: [
      'tarik tambang',
      'tug of war',
      'mandai',
      'permainan tradisional',
      'kemerdekaan',
      '17 agustus',
      'game edukasi',
      'SD',
      'SMP',
      'matematika',
      'numerasi',
      'bahasa indonesia',
      'bahasa inggris',
      'literasi',
      'pendidikan pancasila',
      'PPKn',
      'PAI',
      'pendidikan agama islam',
      'PJOK',
      'IPAS',
      'IPA',
      'IPS',
      'multimapel',
      'kuis interaktif',
      'latihan soal',
      'asesmen formatif',
      'ice breaking',
      'kerja sama',
      'sportivitas',
      'SOLO',
      'DUEL',
      'SQUAD',
      '2 pemain',
      '4 pemain',
      'multiplayer lokal',
      'IFP',
      'smartboard',
      'papan interaktif',
      'layar sentuh'
    ]
  },
  {
    id: 'gebuk-guling-matematika',
    title: 'GEBUK GULING MATEMATIKA',
    subtitle: 'Adu Cepat Berhitung di Atas Bambu!',
    bgColor: 'linear-gradient(180deg, #B91C1C 0%, #DC2626 35%, #F59E0B 35.8%, #FFFFFF 36.8%, #FFF7F7 100%)',
    variant: 'light',
    isNew: true,
    image: 'https://raw.githubusercontent.com/deniranoptri/media/sibungas/Gebuk_Guling_Matematika_Ceria-removebg-preview%20(1).png',
    url: 'https://game-17agustus.papaninteraktif.com/',
    description: 'Permainan edukasi matematika SD dua pemain bertema lomba tradisional 17 Agustus gebuk guling di atas kolam desa. Tim Merah #10 dan Tim Biru #7 beradu cepat menjawab soal penjumlahan, pengurangan, perkalian, pembagian, dan campuran pada level Pemula atau Mahir dengan durasi 3, 5, atau 10 menit—dilengkapi Bank Soal Guru (Excel/CSV) serta Klasemen Juara lokal dengan ekspor Excel untuk kelas dan papan interaktif (IFP).',
    seoTitle: 'GEBUK GULING MATEMATIKA – Game Duel Berhitung SD 2 Pemain',
    seoDescription: 'Mainkan Gebuk Guling Matematika, game edukasi SD 2 pemain bertema lomba 17 Agustus. Latih penjumlahan, pengurangan, perkalian, dan pembagian dengan Bank Soal Guru & Klasemen di IFP.',
    subject: 'Matematika & Numerasi',
    audience: 'SD Kelas 1–6',
    educationLevel: 'general',
    learningFocus: 'Kecepatan berhitung mental pada operasi penjumlahan, pengurangan, perkalian, pembagian, dan campuran untuk siswa SD dalam duel 2 pemain yang sportif di kelas maupun papan interaktif (IFP).',
    howToPlay: [
      'Pilih sumber soal (Soal Otomatis bawaan atau Bank Soal Guru dari file Excel/CSV), topik matematika (Penjumlahan, Pengurangan, Perkalian, Pembagian, atau Campuran), serta tingkat kesulitan Pemula atau Mahir.',
      'Masukkan nama pemain untuk Tim Merah #10 dan Tim Biru #7, lalu pilih durasi pertandingan 3, 5, atau 10 menit.',
      'Setelah aba-aba hitungan mundur 3–2–1–MULAI!, kedua pemain menjawab soal matematika masing-masing melalui keypad angka lalu menekan tombol Go.',
      'Setiap jawaban benar menambah skor, mengayunkan bantal guling untuk menggoyahkan keseimbangan lawan, serta membantu memulihkan keseimbangan sendiri.',
      'Raih Menang KO dengan menjatuhkan lawan ke kolam atau Menang Skor saat waktu habis, lalu pantau peringkat di Klasemen Juara lokal dan ekspor laporan ke Excel (.xlsx).'
    ],
    educationalBenefits: [
      'Melatih kelancaran berhitung cepat (mental math) pada operasi penjumlahan, pengurangan, perkalian, pembagian, dan soal campuran secara menyenangkan.',
      'Mendukung pembelajaran adaptif melalui pilihan tingkat kesulitan Pemula (penjumlahan & pengurangan) dan Mahir (keempat operasi) serta fitur unggah Bank Soal Guru berbasis Excel/CSV.',
      'Mendorong partisipasi aktif, sportivitas, dan fokus siswa SD melalui format duel 2 pemain tatap muka di layar sentuh Interactive Flat Panel (IFP) atau smartboard kelas.',
      'Memudahkan dokumentasi capaian lomba kelas dengan pencatatan Klasemen Juara lokal dan fitur ekspor hasil ke Excel (.xlsx).',
      'Mengangkat nuansa kebersamaan lomba tradisional 17 Agustus Indonesia ke dalam aktivitas pembelajaran numerasi di kelas.'
    ],
    tags: ['🔢 Numerasi', '🎯 Ice Breaking', '🏀 Sport'],
    categoryKeys: ['numeracy', 'ice-breaking', 'sport'],
    hashtags: [
      '#GebukGulingMatematika',
      '#PapanInteraktif',
      '#GameMatematikaSD',
      '#Lomba17Agustus',
      '#NumerasiSD',
      '#GameIFP',
      '#IceBreakingKelas'
    ],
    en: {
      title: 'GEBUK GULING MATEMATIKA',
      subtitle: 'Fast Math Pillow-Fight Duel!',
      description: 'A 2-player elementary math educational game inspired by Indonesia’s traditional August 17th pillow-fight competition over a village pond. Red Team #10 and Blue Team #7 race to solve addition, subtraction, multiplication, division, and mixed arithmetic across Beginner or Advanced levels in 3, 5, or 10-minute matches—complete with Teacher Question Bank (Excel/CSV) and local Leaderboard with Excel export for classroom IFP displays.',
      subject: 'Mathematics & Numeracy',
      audience: 'Elementary Grades 1–6',
      learningFocus: 'Rapid mental arithmetic across addition, subtraction, multiplication, division, and mixed operations through a head-to-head 2-player classroom duel.',
      howToPlay: [
        'Choose the question source (built-in Automatic Questions or Teacher Question Bank via Excel/CSV), arithmetic topic (Addition, Subtraction, Multiplication, Division, or Mixed), and Beginner or Advanced difficulty.',
        'Enter player names for Red Team #10 and Blue Team #7, then select a 3, 5, or 10-minute match duration.',
        'After the 3–2–1–GO countdown, both players solve their math problems simultaneously on their numeric keypads and tap Go.',
        'Each correct answer awards points, swings the bolster pillow to reduce the opponent’s balance, and restores your own stability.',
        'Win by Knockout (KO) when the opponent falls into the pond or by highest score when time runs out, then review local Leaderboard rankings and export results to Excel (.xlsx).'
      ],
      educationalBenefits: [
        'Builds rapid mental calculation fluency in addition, subtraction, multiplication, division, and mixed arithmetic.',
        'Supports differentiated classroom instruction with Beginner and Advanced difficulty tiers plus custom Teacher Question Bank uploads (Excel/CSV).',
        'Promotes active engagement, focus, and friendly sportsmanship in simultaneous 2-player duels on Interactive Flat Panels (IFP) and smartboards.',
        'Simplifies classroom tournament tracking with a built-in local Leaderboard and Excel (.xlsx) export.',
        'Celebrates Indonesian Independence Day traditional games while reinforcing elementary numeracy.'
      ]
    }
  },
  {
    id: 'kata-gol',
    title: 'KATA GOL!',
    subtitle: 'Susun Kalimat, Cetak Gol!',
    bgColor: 'linear-gradient(135deg, #0B4A38 0%, #126B4E 50%, #0F5132 100%)',
    isNew: true,
    image: 'https://game-bahasa-indonesia.papaninteraktif.com/assets/logo_kata.png',
    url: 'https://game-bahasa-indonesia.papaninteraktif.com/',
    description: 'Susun kalimat, cetak gol! Game edukasi Bahasa Indonesia interaktif bertema sepak bola untuk SD, SMP, dan SMA. Kuasai struktur kalimat SPOK dan cetak skor bersama tim dalam mode Solo, Duel, Trio, dan Squad.',
    seoTitle: 'KATA GOL! — Game Menyusun Kalimat Bahasa Indonesia',
    seoDescription: 'Main KATA GOL!, game Bahasa Indonesia interaktif untuk SD, SMP, dan SMA. Susun kalimat, cetak gol, dan bermain bersama hingga 4 pemain.',
    subject: 'Bahasa Indonesia & Literasi',
    audience: 'SD 1–6, SMP 7–9, SMA 10–12',
    educationLevel: 'general',
    learningFocus: 'Menyusun kalimat Bahasa Indonesia yang benar, struktur SPOK, pengayaan kosakata, dan ketangkasan berbahasa melalui simulasi sepak bola interaktif.',
    howToPlay: [
      'Pilih mode permainan: Solo, Duel, Trio, atau Squad sesuai jumlah pemain di kelas.',
      'Amati kartu kata acak yang muncul di layar lapangan sepak bola.',
      'Susun kata-kata acak menjadi struktur kalimat Bahasa Indonesia yang gramatikal dan padu (SPOK).',
      'Setiap susunan kalimat yang benar akan menghasilkan tendangan ke gawang dan mencetak gol!',
      'Kumpulkan skor tertinggi dan raih trofi juara sepak bola literasi kelas.'
    ],
    educationalBenefits: [
      'Meningkatkan pemahaman tata bahasa dan struktur kalimat bahasa Indonesia baku (Subjek-Predikat-Objek-Keterangan).',
      'Memperkaya perbendaharaan kosakata dan pemahaman sintaksis secara kontekstual.',
      'Melatih kecepatan berpikir, ketelitian verbal, dan keterampilan pemecahan masalah berbasis bahasa.',
      'Membangun sportivitas, kolaborasi kelompok, dan keterlibatan aktif dalam pembelajaran di layar sentuh interaktif (IFP).',
      'Menjadikan pelajaran literasi dan bahasa Indonesia lebih dinamis, seru, dan menyenangkan melalui gamifikasi olahraga.'
    ],
    tags: ['📚 Literasi', '🧠 Logika', '🏀 Sport'],
    categoryKeys: ['literacy', 'logic', 'sport'],
    hashtags: [
      '#PapanInteraktif',
      '#KataGol',
      '#GameEdukasi',
      '#LiterasiIndonesia',
      '#GameBahasaIndonesia',
      '#BelajarBahasaIndonesia',
      '#IceBreakingGuru',
      '#MediaPembelajaranInteraktif'
    ],
    en: {
      title: 'KATA GOL!',
      subtitle: 'Arrange Words, Score Goals!',
      description: 'Arrange words, score goals! An interactive Indonesian language educational game with a soccer theme for elementary, junior high, and high school students. Master sentence structure and score with your team in Solo, Duel, Trio, and Squad modes.',
      subject: 'Indonesian Language & Literacy',
      audience: 'Elementary, Middle & High School',
      learningFocus: 'Sentence structure (SPOK), vocabulary enrichment, syntax accuracy, and rapid language processing through soccer gamification.',
      howToPlay: [
        'Select game mode: Solo, Duel, Trio, or Squad based on your classroom participants.',
        'Examine the scrambled word cards displayed on the virtual soccer pitch.',
        'Rearrange the words into correct Indonesian grammatical sentences.',
        'Each accurate sentence unleashes a powerful shot to score a goal!',
        'Accumulate points and take home the literacy champions trophy.'
      ],
      educationalBenefits: [
        'Enhances syntactic competence and structural sentence formation in Indonesian.',
        'Expands functional vocabulary and comprehension through contextual sentence building.',
        'Develops rapid cognitive verbal processing and acute grammatical precision.',
        'Fosters collaborative teamwork and healthy competition on classroom touch displays.',
        'Transforms language learning into an active, high-energy soccer game experience.'
      ]
    }
  },
  {
    id: 'ketapel-sakti',
    title: 'KETAPEL SAKTI',
    subtitle: 'Bidik Jawaban, Taklukkan Tantangan!',
    bgColor: 'linear-gradient(135deg, #5D3A1A 0%, #8B5E3C 50%, #B8860B 100%)',
    isNew: true,
    image: 'https://raw.githubusercontent.com/deniranoptri/media/sibungas/Maskot%20Ketapel%20papaninteraktif.com.png',
    url: 'https://slingshot.papaninteraktif.com/',
    description: 'KETAPEL SAKTI adalah game edukasi interaktif yang memadukan tantangan membidik sasaran dengan latihan soal akademik. Siswa membaca pertanyaan, menentukan jawaban, lalu membidik keranjang jawaban yang tepat melalui mekanik ketapel virtual.',
    subject: 'Literasi, Numerasi, Logika',
    audience: 'SD, SMP, SMA',
    educationLevel: 'general',
    learningFocus: 'Literasi, numerasi, logika penalaran, latihan akademik, dan persiapan Tes Kemampuan Akademik (TKA)',
    howToPlay: [
      'Pilih jenjang, mata pelajaran, dan mode permainan yang tersedia.',
      'Baca dan pahami pertanyaan dengan cermat.',
      'Tentukan keranjang jawaban yang benar.',
      'Tarik dan arahkan ketapel virtual ke sasaran.',
      'Lepaskan tembakan dan kumpulkan skor tertinggi!'
    ],
    educationalBenefits: [
      'Literasi: melatih pemahaman bacaan, pemahaman informasi, dan ketelitian dalam menentukan jawaban.',
      'Numerasi: mendukung latihan memahami angka, perhitungan, dan penalaran matematis sesuai materi yang tersedia.',
      'Logika: melatih pemikiran runtut, analisis pilihan jawaban, dan pengambilan keputusan.',
      'Latihan akademik: menyediakan pengalaman latihan yang interaktif bagi siswa SD, SMP, dan SMA.',
      'Persiapan Tes Kemampuan Akademik (TKA): mendukung latihan dan pembiasaan menghadapi soal akademik yang relevan, sesuai konten yang tersedia dalam game.',
      'Pembelajaran kolaboratif: mode Solo, Duel, dan Trio dapat dimanfaatkan untuk aktivitas mandiri maupun kelompok.'
    ],
    tags: ['🎯 Ice Breaking', '🧠 Logika', '🔢 Numerasi', '📚 Literasi'],
    categoryKeys: ['literacy', 'numeracy', 'logic', 'ice-breaking'],
    hashtags: [
      '#KetapelSakti',
      '#PapanInteraktif',
      '#GameEdukasi',
      '#Literasi',
      '#Numerasi',
      '#Logika',
      '#LatihanTKA',
      '#TesKemampuanAkademik',
      '#PendidikanDigital',
      '#PembelajaranInteraktif'
    ],
    en: {
      title: 'KETAPEL SAKTI',
      subtitle: 'Aim Your Answer, Conquer the Challenge!',
      description: 'An interactive educational slingshot game combining target-aiming fun with academic practice. Read questions, analyze answers, and launch virtual slingshot shots into the correct goal baskets.',
      subject: 'Literacy, Numeracy, Logic',
      audience: 'Primary, Middle, and High School',
      learningFocus: 'Literacy comprehension, numerical reasoning, logical analysis, academic practice, and TKA question fluency',
      howToPlay: [
        'Select school grade level, subject, and available game mode.',
        'Read and comprehend the question carefully.',
        'Identify the correct target answer basket.',
        'Pull back and align the virtual slingshot.',
        'Release your shot and score points!'
      ],
      educationalBenefits: [
        'Literacy: sharpens reading comprehension, information retention, and answer precision.',
        'Numeracy: reinforces calculation fluency and mathematical reasoning.',
        'Logic: develops structured thinking and strategic decision making.',
        'Academic Practice: provides interactive question practice for Elementary, Middle, and High School students.',
        'TKA Test Preparation: supports question familiarity and practice for Academic Ability Tests (TKA).',
        'Collaborative Learning: Solo, Duel, and Trio modes engage individual practice and classroom team competitions.'
      ]
    }
  },
  {
    id: 'wonder-math-arena',
    title: 'Wonder Math Arena',
    subtitle: 'Petualangan Numerasi & Matematika Wisata Nusantara',
    bgColor: 'linear-gradient(135deg, #064E3B 0%, #047857 50%, #0D9488 100%)',
    isNew: true,
    image: 'https://wondermath.papaninteraktif.com/assets/menu/raka_mascot.png',
    url: 'https://wondermath.papaninteraktif.com/',
    description: 'Petualangan matematika interaktif menjelajahi destinasi wisata nusantara sambil berkompetisi menjawab soal berhitung. Dilengkapi 17 materi matematika SD kelas 1–6, 3 tingkat kesulitan (Mudah, Sedang, Sulit), serta mode bermain Solo, Duel split-screen, Trio, dan Squad hingga 4 pemain di layar sentuh IFP.',
    seoTitle: 'Wonder Math Arena – Game Matematika SD Interaktif Gratis',
    seoDescription: 'Mainkan Wonder Math Arena, game matematika interaktif SD kelas 1–6 dengan 17 materi, 3 tingkat kesulitan, dan mode hingga 4 pemain.',
    subject: 'Matematika & Numerasi',
    audience: 'SD Kelas 1–6',
    educationLevel: 'general',
    learningFocus: 'Operasi hitung dasar (penjumlahan, pengurangan, perkalian, pembagian), pecahan, desimal, geometri SD Kurikulum Merdeka, kecepatan respon mental math, dan kolaborasi kompetisi kelas.',
    howToPlay: [
      'Buka Wonder Math Arena di peramban tanpa perlu instalasi aplikasi atau registrasi.',
      'Pilih mode permainan: SOLO, DUEL (split-screen), TRIO, atau SQUAD (hingga 4 pemain).',
      'Tentukan durasi pertandingan arena: 180 detik (3 menit) atau 300 detik (5 menit), atau mode latihan bebas.',
      'Pilih tingkatan kelas (SD Kelas 1 sampai 6), tentukan materi matematika dari 17 pilihan topik, dan atur tingkat kesulitan (Mudah, Sedang, atau Sulit).',
      'Bersiaplah bersama teman di depan layar saat hitung mundur 3-2-1-GO dimulai.',
      'Jawab soal matematika secepat dan setepat mungkin sesuai panel kontrol pemain masing-masing.',
      'Kumpulkan skor tertinggi dan buka potongan gambar serta petunjuk destinasi wisata nusantara bersama Maskot RAKA.',
      'Lihat pengumuman pemenang di akhir babak dan pilih bermain kembali untuk mencoba tantangan baru.'
    ],
    educationalBenefits: [
      'Meningkatkan otomatisasi dan kelancaran berhitung cepat (mental math) pada materi penjumlahan, pengurangan, perkalian, pembagian, pecahan, desimal, dan geometri.',
      'Mendukung pembelajaran berdiferensiasi melalui 3 tingkat kesulitan (Mudah, Sedang, Sulit) sesuai kesiapan belajar siswa.',
      'Menumbuhkan sportivitas, daya juang kognitif, dan motivasi belajar melalui mekanisme gamifikasi pertandingan yang seru.',
      'Mengenalkan kekayaan geografi dan budaya nusantara melalui penyingkapan petunjuk destinasi wisata Indonesia di setiap babak.',
      'Panduan Guru IFP: Manfaatkan mode DUEL atau SQUAD pada layar sentuh interaktif (IFP) sebagai ice breaking dan asesmen formatif interaktif tanpa hambatan multi-touch.'
    ],
    tags: ['🔢 Numerasi', '🧠 Logika', '⚡ Ice Breaking'],
    categoryKeys: ['numeracy', 'logic', 'ice-breaking'],
    hashtags: [
      '#PapanInteraktif',
      '#WonderMathArena',
      '#GameMatematika',
      '#NumerasiSD',
      '#KurikulumMerdeka',
      '#MediaPembelajaranInteraktif'
    ],
    en: {
      title: 'Wonder Math Arena',
      subtitle: 'Interactive Math Adventure & Indonesian Destinations',
      description: 'Wonder Math Arena is an interactive elementary mathematics educational game designed for Grades 1–6. Master 17 curriculum math topics across 3 difficulty tiers (Easy, Medium, Hard) while exploring Indonesia\'s iconic cultural destinations in Solo, Duel, Trio, or Squad multiplayer modes.',
      subject: 'Mathematics & Numeracy',
      audience: 'Elementary School (Grades 1–6)',
      learningFocus: 'Mental arithmetic speed, basic operations (addition, subtraction, multiplication, division), fractions, decimals, geometry, and collaborative problem-solving on classroom interactive smartboards.',
      howToPlay: [
        'Open Wonder Math Arena in your modern web browser without downloading or registering.',
        'Select your game mode: SOLO, DUEL (split-screen), TRIO, or SQUAD (up to 4 players).',
        'Choose your match duration: 180 seconds, 300 seconds, or free practice mode.',
        'Select your elementary grade level (Grades 1 to 6), mathematics topic, and difficulty tier (Easy, Medium, Hard).',
        'Get ready as the on-screen countdown displays 3-2-1-GO.',
        'Solve math problems rapidly using each player\'s dedicated touch or numeric controls.',
        'Collect points and unlock Indonesian travel destination clues alongside RAKA the mascot.',
        'Review final score rankings and play again to explore new topics!'
      ],
      educationalBenefits: [
        'Strengthens elementary numeracy fluency aligned with modern mathematics standards.',
        'Supports differentiated classroom instruction with three tailored difficulty tiers.',
        'Encourages healthy peer engagement and active learning on multi-touch interactive displays (IFP).',
        'Integrates cultural appreciation with core STEM competencies.',
        'Teacher IFP Guide: Utilize DUEL or SQUAD modes on classroom interactive displays for high-engagement math ice breaking and formative evaluation.'
      ]
    }
  },
  {
    id: 'numeriq-math',
    title: 'NUMERIQ Math',
    subtitle: 'Matriks & Tantangan Numerasi',
    bgColor: 'linear-gradient(135deg, #4F46E5 0%, #7C3AED 50%, #2563EB 100%)',
    isNew: true,
    image: 'https://raw.githubusercontent.com/deniranoptri/media/sibungas/Maskot_Robot_Numeriq.png',
    url: 'https://numeriqmath.papaninteraktif.com/',
    description: 'Asah ketangkasan numerasi, logika operasi hitung, dan penalaran matematika interaktif bersama Robot Numeriq. Cocok untuk tantangan berhitung siswa SD dan SMP.',
    subject: 'Matematika / Numerasi',
    audience: 'SD, SMP',
    educationLevel: 'general',
    learningFocus: 'Operasi aritmetika, penalaran numerasi, logika matriks angka, dan pemecahan masalah matematika',
    howToPlay: [
      'Pilih tingkat kesulitan tantangan numerasi yang diinginkan.',
      'Amati matriks angka dan soal operasi hitung pada papan interaktif.',
      'Hitung dengan teliti dan pilih solusi angka yang paling tepat.',
      'Selesaikan setiap ronde untuk mengumpulkan skor dan naik level.'
    ],
    educationalBenefits: [
      'Memperkuat penguasaan konsep aritmetika dan operasi hitung matematika.',
      'Melatih kecepatan berhitung mental dan ketangkasan penalaran numerasi.',
      'Meningkatkan konsentrasi, ketelitian, dan pemecahan masalah terstruktur.',
      'Membangun rasa percaya diri siswa SD & SMP dalam menyelesaikan soal matematika.'
    ],
    tags: ['🔢 Numerasi', '🧠 Logika'],
    categoryKeys: ['numeracy', 'logic'],
    en: {
      title: 'NUMERIQ Math',
      subtitle: 'Interactive Math & Numeracy Challenge',
      description: 'Build numeracy fluency, mental arithmetic, and mathematical reasoning through interactive matrix puzzles with Robot Numeriq.',
      subject: 'Mathematics',
      audience: 'Primary & Middle School',
      learningFocus: 'Arithmetic fluency, numeracy reasoning, and structured problem solving',
      howToPlay: [
        'Select your preferred numeracy challenge level.',
        'Observe the number matrix and arithmetic problem on screen.',
        'Calculate quickly and tap the matching numerical answer.',
        'Clear rounds to build streak points and master math concepts.'
      ],
      educationalBenefits: [
        'Enhances basic arithmetic fluency and mental calculation speed.',
        'Strengthens logical mathematical reasoning and numerical problem solving.',
        'Builds student confidence in interactive classroom math challenges.'
      ]
    }
  },
  {
    id: 'porogapit-arena',
    title: 'Porogapit Arena',
    subtitle: 'Tantangan Numerasi Pembagian',
    bgColor: 'linear-gradient(135deg, #0284C7 0%, #0EA5E9 50%, #06B6D4 100%)',
    isNew: true,
    image: 'https://raw.githubusercontent.com/deniranoptri/media/sibungas/Maskot%20Porogaphit.png',
    url: 'https://game-porogapit.papaninteraktif.com/',
    description: 'Asah numerasi dan logika lewat tantangan aritmetika pembagian bersusun (porogapit). Kuasai langkah pembagian secara terstruktur dan interaktif.',
    subject: 'Matematika',
    audience: 'SD, SMP, SMA',
    educationLevel: 'general',
    learningFocus: 'Operasi pembagian bersusun (porogapit), aritmetika dasar, penalaran numerasi, dan ketelitian kalkulasi.',
    howToPlay: [
      'Pilih tingkat kesulitan pembagian yang diinginkan.',
      'Perhatikan bilangan yang dibagi dan bilangan pembagi pada papan porogapit.',
      'Lakukan langkah pembagian, perkalian, dan pengurangan secara berurutan.',
      'Tuliskan hasil bagi di atas garis hingga mencapai sisa nol atau solusi akhir.'
    ],
    educationalBenefits: [
      'Memperkuat penguasaan konsep algoritma pembagian bersusun (porogapit).',
      'Melatih ketelitian dan kecepatan kalkulasi aritmetika dasar.',
      'Meningkatkan rasa percaya diri siswa dalam memecahkan soal matematika bertingkat.',
      'Mengembangkan penalaran logis dan kedisiplinan alur berpikir matematis.'
    ],
    tags: ['🔢 Numerasi', '🧠 Logika'],
    categoryKeys: ['numeracy', 'logic'],
    en: {
      title: 'Porogapit Arena',
      subtitle: 'Long Division Math Challenge',
      description: 'Master long division and step-by-step arithmetic through an engaging, interactive mathematical arena.',
      subject: 'Mathematics',
      audience: 'Elementary, Middle, and High School',
      learningFocus: 'Long division algorithms, arithmetic fluency, step-by-step calculation, and mathematical reasoning.',
      howToPlay: [
        'Select your preferred difficulty tier.',
        'Observe the dividend and divisor on the step-by-step division board.',
        'Execute division, multiplication, and subtraction cycles methodically.',
        'Complete the quotient and solve the challenge to earn mastery points.'
      ],
      educationalBenefits: [
        'Strengthens algorithmic understanding of multi-digit long division.',
        'Improves computational fluency and calculation precision.',
        'Builds student confidence in structured arithmetic problem solving.'
      ]
    }
  },
  {
    id: 'bee-english-arena',
    title: 'BEE ENGLISH ARENA',
    subtitle: 'Game Bahasa Inggris Interaktif SD, SMP & SMA',
    bgColor: 'linear-gradient(135deg, #78350F 0%, #D97706 50%, #FBBF24 100%)',
    isNew: true,
    image: 'https://raw.githubusercontent.com/deniranoptri/media/sibungas/Maskot%20Bee%20Learn.png',
    url: 'https://bee-english.papaninteraktif.com/',
    description: 'Jelajahi kerajaan madu bersama BEELO! Susun huruf, temukan kosakata Bahasa Inggris, jawab tantangan, dan bermain dalam mode Solo, Duel, Trio, atau Squad.',
    subject: 'Bahasa Inggris',
    audience: 'SD, SMP, SMA',
    educationLevel: 'general',
    learningFocus: 'Memperkaya kosakata Bahasa Inggris, melatih kemampuan mengeja, dan memahami makna kata.',
    howToPlay: [
      'Pilih jenjang SD, SMP, atau SMA.',
      'Pilih mode Solo, Duel, Trio, atau Squad.',
      'Pilih durasi permainan.',
      'Susun huruf menjadi kata Bahasa Inggris.',
      'Jawab tantangan dan kumpulkan poin.'
    ],
    educationalBenefits: [
      'Meningkatkan keterlibatan belajar, ketelitian, dan kerja sama siswa.',
      'Memperkaya kosakata Bahasa Inggris, melatih kemampuan mengeja, dan memahami makna kata.',
      'Mendukung pembelajaran interaktif mandiri dan kelompok melalui mode Solo, Duel, Trio, dan Squad.'
    ],
    tags: ['🐝 Bahasa Inggris', '📚 Literasi', '🎯 Ice Breaking'],
    categoryKeys: ['english', 'literacy', 'ice-breaking'],
    hashtags: [
      '#BeeEnglishArena',
      '#PapanInteraktif',
      '#GameEdukasi',
      '#BahasaInggris',
      '#EnglishArena',
      '#BelajarBahasaInggris',
      '#SpellingGame',
      '#PendidikanDigital',
      '#PembelajaranInteraktif'
    ],
    en: {
      title: 'BEE ENGLISH ARENA',
      subtitle: 'Interactive English Word Challenge for SD, SMP & SMA',
      description: 'Explore the honey kingdom with BEELO! Form words, discover English vocabulary, conquer language challenges, and play in Solo, Duel, Trio, or Squad modes.',
      subject: 'English Language',
      audience: 'Elementary, Middle, and High School',
      learningFocus: 'English vocabulary enrichment, spelling accuracy, and word comprehension.',
      howToPlay: [
        'Select grade level (SD, SMP, or SMA).',
        'Choose game mode: Solo, Duel, Trio, or Squad.',
        'Choose your game duration.',
        'Arrange letters to form English words.',
        'Answer challenges and collect points.'
      ],
      educationalBenefits: [
        'Boosts student engagement, precision, and collaborative teamwork.',
        'Enriches English vocabulary and spelling proficiency.',
        'Encourages active and interactive language learning in classrooms.'
      ]
    }
  },
  {
    id: 'math-domino-arena',
    title: 'Math Domino Arena',
    subtitle: 'Game Numerasi Interaktif',
    bgColor: 'linear-gradient(135deg, #0F766E 0%, #14B8A6 50%, #F59E0B 100%)',
    isNew: true,
    image: 'https://raw.githubusercontent.com/deniranoptri/media/sibungas/Maskot_Domino_Ceria_Melompat-removebg-preview%20(1).png',
    url: 'https://math-games.papaninteraktif.com/',
    description: 'Asah kemampuan numerasi, penalaran, dan strategi melalui permainan domino matematika yang interaktif dan seru.',
    subject: 'Matematika',
    audience: 'SD, SMP, SMA',
    educationLevel: 'general',
    learningFocus: 'Numerasi, penalaran matematika, strategi, dan pemecahan masalah',
    howToPlay: [
      'Pilih mode permainan yang tersedia.',
      'Amati tantangan matematika pada keping domino.',
      'Pikirkan jawaban dan pilih keping yang sesuai.',
      'Susun keping dengan tepat untuk melanjutkan permainan dan meraih skor.'
    ],
    educationalBenefits: [
      'Melatih kemampuan numerasi dan penalaran matematika.',
      'Meningkatkan konsentrasi dan ketelitian.',
      'Mengembangkan strategi dan kemampuan pemecahan masalah.'
    ],
    tags: ['🔢 Numerasi'],
    categoryKeys: ['numeracy'],
    en: {
      title: 'Math Domino Arena',
      subtitle: 'Interactive Math & Numeracy Game',
      description: 'Build numeracy, mathematical reasoning, and strategic thinking through an interactive domino math game.',
      subject: 'Mathematics',
      audience: 'Elementary, Middle, and High School',
      learningFocus: 'Numeracy, mathematical reasoning, strategy, and problem solving',
      howToPlay: [
        'Choose an available game mode.',
        'Observe the math challenge on the domino tiles.',
        'Think through the answer and choose the matching tile.',
        'Place the correct tiles to continue the game and earn points.'
      ],
      educationalBenefits: [
        'Builds numeracy and mathematical reasoning skills.',
        'Improves concentration and accuracy.',
        'Develops strategy and problem-solving skills.'
      ]
    }
  },
  {
    id: 'jejak-angka',
    title: 'Jejak Angka',
    subtitle: 'Petualangan Numerasi & Logika',
    bgColor: 'linear-gradient(135deg, #2563EB 0%, #4F46E5 100%)',
    isNew: true,
    image: 'https://raw.githubusercontent.com/deniranoptri/media/sibungas/Jejak%20Angka%20.png',
    url: 'https://gamejejakangka.papaninteraktif.com/',
    description: "Game numerasi dan logika yang melatih ketelitian berhitung, strategi memilih angka, dan kemampuan mencapai jumlah target dengan pilihan yang tepat.",
    subject: "Numerasi",
    audience: "SD, SMP, SMA",
    educationLevel: 'general',
    learningFocus: "Ketelitian berhitung, penjumlahan, strategi memilih angka, pengambilan keputusan, dan logika.",
    howToPlay: [
      "Pilih angka pada papan secara bebas.",
      "Setiap pilihan menambah jumlah menuju target.",
      "Capai jumlah target dengan pilihan angka yang tepat.",
      "Jika melewati target, gunakan undo untuk memperbaiki pilihan."
    ],
    educationalBenefits: [
      "Melatih ketelitian dalam berhitung.",
      "Menguatkan kemampuan penjumlahan.",
      "Melatih pengambilan keputusan.",
      "Mengembangkan strategi dan penalaran logis.",
      "Melatih fokus dan ketelitian melalui permainan interaktif."
    ],
    tags: ['🔢 Numerasi', '🧠 Logika'],
    categoryKeys: ['numeracy', 'logic']
  },
  {
    id: 'helirescue',
    title: 'HELI RESCUE',
    subtitle: 'Misi Penyelamat Hutan',
    bgColor: 'linear-gradient(135deg, #064E3B 0%, #059669 100%)',
    isNew: true,
    image: 'https://raw.githubusercontent.com/deniranoptri/media/sibungas/Heli%20Hijau.png',
    url: 'https://helirescue.papaninteraktif.com/',
    description: "Terbang, temukan titik api, dan padamkan kebakaran hutan sambil belajar. Pilih misi, kendalikan helikopter, dan selamatkan lebih banyak hutan!",
    subject: "Multimapel SD–SMA (13 Mapel: Matematika, B. Indonesia, Pancasila, PJOK, Seni Budaya, IPA, IPS, IPAS, Biologi, Fisika, B. Inggris, Informatika, KKA)",
    audience: "SD, SMP, SMA",
    educationLevel: 'general',
    learningFocus: "Ketangkasan, Logika, Pengambilan Keputusan",
    howToPlay: [
      "Pilih misi dari markas",
      "Kendalikan helikopter hijau",
      "Ambil air dan padamkan titik api",
      "Jawab pertanyaan untuk mendapatkan skor ekstra"
    ],
    educationalBenefits: [
      "Melatih koordinasi mata dan tangan",
      "Meningkatkan kesadaran lingkungan",
      "Melatih kecepatan dalam mengambil keputusan"
    ],
    tags: ['🔢 Numerasi', '📚 Literasi', '🎯 Ice Breaking', '🧠 Logika', '🏀 Sport'],
    categoryKeys: ['numeracy', 'literacy', 'ice-breaking', 'logic', 'sport']
  },
  { 
    id: 'sciencelink', 
    title: 'SCIENCELINK', 
    subtitle: 'Hubungkan. Pikirkan. Pecahkan.', 
    bgColor: '#3B82F6', 
    isNew: true, 
    image: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiGqPeG33pZdH1f3z1vSv9MC5lNhiqmO1QuhCWRMEcCxmhVwDq0OkjVBXH0vVJtHDPLZtADD_hc3DiBvEyU5VAEe72mhxhp-ZPxnTfHFvXoh0DNx4WUfX2mHrm8yaEe-SPRxnrnNALjhxDed8__Xb34zDX0asS-Cxc_qCO5IH4zpzblU35E18KJ67tymE0/s320/ChatGPT_Image_3_Sep_2026__18.46.21-removebg-preview%20(1).png', 
    url: 'https://sciencelink-game.papaninteraktif.com/', 
    description: "Game edukasi IPA interaktif berbasis puzzle yang melatih pemahaman konsep sains dan logika penalaran.", 
    subject: "IPA", 
    audience: "SD, SMP", 
    educationLevel: 'sd', 
    learningFocus: "IPA, pemahaman konsep sains, logika penalaran", 
    howToPlay: [
      "Amati kepingan puzzle sains yang tersedia.",
      "Hubungkan konsep yang memiliki keterkaitan.",
      "Pecahkan teka-teki logika untuk menyelesaikan level."
    ],
    educationalBenefits: [
      "Meningkatkan daya nalar logika analitis.",
      "Memperkuat pemahaman konsep dasar sains.",
      "Melatih kemampuan literasi dan memecahkan masalah."
    ],
    tags: ['🧠 Logika', '🧪 Science', '📖 Literasi'], 
    categoryKeys: ['logic'], 
    en: { 
      title: 'SCIENCELINK', 
      subtitle: 'Connect. Think. Solve.', 
      description: 'An interactive science puzzle game designed to strengthen science concept understanding and reasoning skills.', 
      subject: 'Science', 
      audience: 'SD, SMP', 
      learningFocus: 'Science concept understanding and reasoning skills',
      howToPlay: [
        "Observe the available science puzzle pieces.",
        "Connect related scientific concepts together.",
        "Solve the logic puzzles to complete the level."
      ],
      educationalBenefits: [
        "Enhances analytical and logical reasoning.",
        "Strengthens foundational science concepts.",
        "Trains literacy and problem-solving skills."
      ]
    } 
  },
  { id: 'banua-fruit-blast', howToPlay: ["Perhatikan soal matematika yang muncul di layar utama.","Tunggu buah-buahan melayang yang membawa berbagai pilihan angka.","Ayunkan tangan untuk mengiris buah yang membawa jawaban yang benar.","Hindari mengiris bom atau buah dengan jawaban yang salah.","Kumpulkan skor tertinggi sebelum batas waktu berakhir."], educationalBenefits: ["Melatih kemampuan berhitung cepat (aritmatika dasar).","Meningkatkan koordinasi mata dan motorik tangan.","Melatih fokus dan konsentrasi di bawah tekanan waktu."], title: 'Banua Fruit Blast', subtitle: 'Tangkas Berhitung!', bgColor: '#FDE047', variant: 'light', isNew: true, image: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEh7_-xIdrFuZldq1efv-ZFHF96-JfzrXLhrEc20MJCag0mugIOTe6h47St9n7eU8pxR1r_YuQiSUXKRU4pnXVvtKsKqY1bsMXo3KvvUYkVeSYLzbO4-BTsbFIwroLY2Wu8DTk61LPMOC0MriY2i56esO1oHyF7zufg9nfMAd4F41nN8yJQezs7cihxMK4A/s320/Durian%20(1).png', url: 'https://borneo-fruit-math.papaninteraktif.com/', description: "Game edukasi interaktif untuk melatih ketangkasan berhitung dengan tema memotong buah. Cocok digunakan sebagai ice breaking seru dalam pembelajaran matematika.", subject: "Matematika", audience: "SD, SMP, SMA", educationLevel: 'sd', learningFocus: "Berhitung cepat, penjumlahan, dan pengurangan", tags: ['🔢 Numerasi', '🎯 Ice Breaking'], categoryKeys: ['numeracy', 'ice-breaking'], 
    
    
    en: { howToPlay: ["Observe the math problem displayed on the screen.","Wait for the flying fruits carrying various number choices.","Swipe your hand to slice the fruit with the correct answer.","Avoid slicing bombs or fruits with incorrect answers.","Collect the highest score before the time runs out."], educationalBenefits: ["Practices rapid mental calculation (basic arithmetic).","Improves hand-eye coordination and motor skills.","Trains focus and concentration under time pressure."], 
      
       title: 'Fruit Blast', subtitle: 'Math Ninja!', description: 'Slice the flying fruits bearing the correct answers! An energetic, physical math game perfect for classroom interactive displays.', subject: 'Mathematics', audience: 'Primary & Middle School', learningFocus: 'Rapid arithmetic and hand-eye coordination' } },
  { id: 'si-pemanah', howToPlay: ["Lihat target angka atau soal matematika yang diberikan.","Arahkan busur panah ke jawaban yang paling tepat.","Tarik dan lepaskan anak panah untuk menembak target.","Lanjutkan ke level berikutnya dengan tingkat kesulitan yang meningkat."], educationalBenefits: ["Meningkatkan kecepatan dan ketepatan menghitung.","Melatih fokus visual dan akurasi.","Membangun pemahaman konsep angka secara interaktif."], title: 'Si Pemanah', subtitle: 'Hitung Cepat!', bgColor: '#FF8FA3', isNew: true, image: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjFK-Ir2BUVTmlaGzV279kgueLH1lPZGVKYrqcvyn_vXZZ2XQ1pvhwNFGr_1O3gYwrB_lDuBIKPyZ2oW00vziBkPeCUFyJd7FWnacC-h12HuyQevX2GIfhxOc33n3II8nxdZjv0N6o7pADC5aYoX5ik4i84NuBr3e9Igsno5tIPCLKveqFd23jKQ5x9KUI/s320/Banner%20Panah%20(1).png', url: 'https://matharcher.papaninteraktif.com/', description: "Latih ketepatan dan kecepatan berhitungmu bersama Si Pemanah. Jawab soal matematika dengan benar untuk mengumpulkan skor tertinggi!", subject: "Matematika", audience: "SD, SMP, SMA", educationLevel: 'sd', learningFocus: "Ketangkasan operasi hitung matematika", tags: ['🔢 Numerasi', '🎯 Ice Breaking'], categoryKeys: ['numeracy', 'ice-breaking']
    
    
  },
  { id: 'rimba-pedia', howToPlay: ["Jelajahi peta virtual hutan Nusantara.","Cari dan temukan berbagai hewan langka yang bersembunyi.","Pilih hewan yang ditemukan untuk membaca ensiklopedia informasinya.","Jawab pertanyaan singkat terkait hewan tersebut untuk mendapatkan poin."], educationalBenefits: ["Meningkatkan literasi membaca melalui informasi ensiklopedia.","Menambah wawasan tentang keanekaragaman hayati Indonesia.","Melatih ketelitian visual dalam mencari objek."], title: 'Rimba Pedia', subtitle: 'Si Juara Rimba', bgColor: '#84CC16', image: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjd7ulS7iCpTxTVH-Tz2kcglmGvWbO2-UKqbuSeFU6WWvebWkhLPvWLI_TKXw84qI3ZdX-cSQ2k9rSAHLgY2UJSa3s3OxY-zrrmRrvzY7QBJjygEkrATNdH1KOgYLNFCViUhOi2v1insda58uYeeeVjBFmqejfFvE-t_QZ47cwn8zjygL_4-GUXL5cGHto/s320/Maskot%20Rimba%20Pedia.png', url: 'https://zoology-game.papaninteraktif.com/', description: "Jelajahi dunia satwa melalui permainan logika dan literasi. Temukan fakta menarik tentang hewan di setiap tantangannya.", subject: "Ilmu Pengetahuan Alam (IPA)", audience: "SD, SMP, SMA", educationLevel: 'sd', learningFocus: "Pengenalan hewan dan kemampuan literasi dasar", tags: ['🧠 Logika', '📚 Literasi'], categoryKeys: ['logic', 'literacy']
    
    
  },
  { id: 'celestial-weaver', howToPlay: ["Pilih tantangan menenun dari motif tradisional yang tersedia.","Perhatikan pola warna dan bentuk pada panduan.","Tarik benang virtual dan ikuti pola yang sesuai.","Selesaikan tenunan hingga membentuk kain tradisional yang utuh."], educationalBenefits: ["Melatih pengenalan pola dan logika algoritmik dasar.","Menumbuhkan apresiasi terhadap seni budaya tradisional.","Meningkatkan ketelitian dan motorik halus."], title: 'Celestial Weaver', subtitle: "Cahaya Al-Qur'an", bgColor: '#D4AF37', variant: 'light', image: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjjuGE36YiPnipfJQm5p2co9Z0yarZ16G7pGNrtMjWzgS2KH-CUb8p36cgQWXsDRd3eor6VwajJSzaB20Vqcg6xWBAVHyG7_OZ6aQuFYZ-2HAxJ_pR50eUaMYmW0dpJxddxXQbTlHLvoOJYXrpIFpdl4Mr5C__jZRZBxbXA9vYWnb1Z_d_I3yBOOKWinhE/s320/Maskot%20Penenun%20Langit.png', url: 'https://susunayat.papaninteraktif.com/', description: "Bermain sambil mengingat ayat suci Al-Qur'an. Game edukasi Islami ini mengajak pemain menyusun dan merangkai ayat dengan interaktif.", subject: "Pendidikan Agama Islam", audience: "SD, SMP, SMA", educationLevel: 'sd', learningFocus: "Menyusun dan menghafal ayat Al-Qur'an", tags: ['🕌 Religion'], categoryKeys: ['religion']
    
    
  },
  { id: 'tanzib', howToPlay: ["Pilih tingkat kesulitan kuis seputar sejarah Islam.","Baca pertanyaan yang ditampilkan di layar.","Pilih jawaban yang paling tepat dari opsi yang tersedia.","Pelajari penjelasan sejarah setelah menjawab pertanyaan."], educationalBenefits: ["Meningkatkan wawasan literasi sejarah kebudayaan Islam.","Melatih kemampuan membaca dan pemahaman teks.","Membangun karakter dan nilai moral dari tokoh sejarah."], title: 'Tanzib', subtitle: 'Timbangan Ajaib', bgColor: '#86EFAC', variant: 'light', image: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhhFouZ_ymguwUi_5JpQEwVTYYxEgYssqJz3Bi4Z8GZ-bfdMV3S3apdKlvzuyk5MaNaEdnoY6_8JNKKCE_fBjLWZ5_kaOHoCkHZiFWS_SFkJiCtiyB1f4M8PeKIoTaJd7LsEZ5hRGZ-B9rCP8abGvvsm68i_-LMsAyTWo8ols4JYZUQtyddiJio1oQcB70/s320/Maskot%20Tanzib.png', url: 'https://tanzib.papaninteraktif.com/', description: "Gunakan logika dan pengetahuan agamamu pada Timbangan Ajaib Tanzib. Media pembelajaran Islami yang menyenangkan untuk anak.", subject: "Pendidikan Agama Islam", audience: "SD, SMP, SMA", educationLevel: 'paud', learningFocus: "Logika dan pengetahuan dasar agama Islam", tags: ['🕌 Religion'], categoryKeys: ['religion']
    
    
  },
  { id: 'puzzle', howToPlay: ["Perhatikan gambar utuh sebelum diacak.","Pilih kepingan puzzle yang berserakan.","Tarik dan letakkan kepingan ke tempat yang tepat di kanvas.","Susun hingga gambar Nusantara kembali utuh."], educationalBenefits: ["Melatih kemampuan logika spasial dan visual.","Meningkatkan memori jangka pendek anak.","Mengenalkan keragaman budaya Nusantara secara visual."], title: 'Puzzle Gambar', subtitle: 'Upload Fotomu', bgColor: '#E45C63', isNew: true, image: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgDiOjA2nF3n1UofFD8_i9djAN1Qkri6qB2RQ96FZWQRoG2l_44YOYgeEKSR02oM2A5PDXe7oBMBirKANMy707iY5qbgOaW15x6fygGuaCdfEK6Afl-J3DDYFBLKhZIq25i1c6T0iknRFs0i544lfLJXH--3vq62ni3Q3pAWvXdjgpS-gbTuporOLpp4KE/s320/Gemini_Generated_Image_uszotzuszotzuszo.png', url: 'https://gamepuzzle.papaninteraktif.com/', description: "Susun kepingan puzzle menjadi gambar yang utuh. Kamu juga bisa mengunggah foto sendiri atau materi pelajaran untuk dijadikan puzzle interaktif!", subject: "Umum", audience: "SD, SMP, SMA", educationLevel: 'general', learningFocus: "Pemecahan masalah, pengenalan pola, dan ketelitian", tags: ['🎯 Ice Breaking', '🧠 Logika'], categoryKeys: ['ice-breaking', 'logic'], 
    
    
    en: { howToPlay: ["Observe the complete image before it is scrambled.","Select the scattered jigsaw puzzle pieces.","Drag and drop each piece into its matching spot on the canvas.","Complete the puzzle until the full image is restored."], educationalBenefits: ["Trains spatial and visual logic skills.","Improves pattern recognition and attention to detail.","Supports visual classroom learning with built-in or custom uploaded images."], 
      
       title: 'Image Jigsaw Puzzle', subtitle: 'Upload Your Photo', description: 'Arrange scattered jigsaw puzzle pieces into a complete image. You can also upload your own photos or classroom materials to turn them into an interactive jigsaw puzzle!', subject: 'General', audience: 'Elementary, Middle & High School', learningFocus: 'Problem solving, pattern recognition, and attention to detail' } },
  { id: 'martabak-pecahan', howToPlay: ["Terima pesanan pelanggan yang meminta porsi martabak tertentu.","Pilih alat pemotong untuk membagi martabak sesuai nilai pecahan.","Seret potongan martabak yang bernilai benar ke dalam kotak pesanan.","Selesaikan pesanan sebelum pelanggan pergi."], educationalBenefits: ["Mengenalkan konsep pecahan matematika secara visual dan konkret.","Melatih kemampuan pemecahan masalah sederhana.","Mengaitkan matematika dengan kehidupan sehari-hari."], title: 'Martabak Pecahan', subtitle: 'Pecahan Lezat!', bgColor: '#FFCA28', variant: 'light', image: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhu5jvoWO1DRyKA0D0CD832i-WsHCSU4nKms58i1r4aFkoQZ8IOnrPiOu8mw3OkvHUh677iLoDu1aEbze6almA56iSYkk0troBFT9XlOVn8l_74yLTg9wHTb-wSdWm8YRbIPvLpXpROqhC_Hv13U9mHCjugfWdlnKHNSvar5lUDhs_KxM2BjtX77-6ZfJQ/s320/Maskot%20Martabak%20Pecahan.png', url: 'https://fraction.papaninteraktif.com/', description: "Belajar konsep pecahan matematika jadi lebih mudah dan lezat menggunakan analogi potongan martabak.", subject: "Matematika", audience: "SD, SMP, SMA", educationLevel: 'sd', learningFocus: "Pemahaman konsep dasar pecahan matematika", tags: ['🔢 Numerasi'], categoryKeys: ['numeracy']
    
    
  },
  { id: 'doodle', howToPlay: ["Pilih alat gambar (kuas, pensil, atau penghapus).","Gunakan layar sentuh untuk menggambar bebas di atas kanvas.","Eksperimen dengan berbagai warna untuk menghias karya.","Simpan atau hapus kanvas untuk memulai kembali."], educationalBenefits: ["Merangsang imajinasi dan kreativitas visual.","Melatih motorik halus dan koordinasi tangan-mata.","Menjadi media ekspresi bebas untuk anak."], title: 'Doodle AI', subtitle: 'Gambar & Tebak', bgColor: '#41A89A', image: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiv278dz0lS1ghi7uhC-cmG_Q1aj6_GSPxB0S1HzXTt2Pe_gW8D2ctjfXor7Zw5fbBhPu7MtMAzB4J0pxOMC6744AQR_Ca1TRHLPV3D9aFuQdXvugTc5UX2NbMAmRfe5wX26yi9BBX9YUv4w1vmw8LFndt-X_Hiwj_Lau0hzeJ7frOEjbLjCW0QjkFKd1g/s320/Gemini_Generated_Image_mwdim1mwdim1mwdi.png', url: 'https://doodleai.papaninteraktif.com/', description: "Uji kreativitasmu dalam menggambar! Kecerdasan buatan (AI) akan menebak setiap gambar yang kamu buat dalam waktu singkat.", subject: "Seni Budaya", audience: "SD, SMP, SMA", educationLevel: 'general', learningFocus: "Kreativitas, ekspresi seni, dan motorik halus", tags: ['🎯 Ice Breaking'], categoryKeys: ['ice-breaking'], 
    
    
    en: { howToPlay: ["Use the touch screen or pointer to draw on the canvas.","Sketch clearly so the AI can recognize your drawing.","Watch the AI guess what you drew in a short time.","Clear the canvas to try another drawing challenge."], educationalBenefits: ["Stimulates imagination and visual creativity.","Trains fine motor skills and hand-eye coordination.","Introduces interactive AI drawing recognition in a fun classroom activity."], 
      
       title: 'Doodle AI', subtitle: 'Draw & Guess', description: 'Test your drawing creativity! Artificial intelligence (AI) guesses the sketches you draw on the canvas in a short time.', subject: 'Arts & Culture', audience: 'Elementary, Middle & High School', learningFocus: 'Creativity, artistic expression, and fine motor skills' } },
  { id: 'si-taktik', howToPlay: ["Perhatikan area permainan Tic-Tac-Toe.","Pilih kotak kosong untuk meletakkan simbol milikmu (X atau O).","Coba susun tiga simbol berurutan secara horizontal, vertikal, atau diagonal.","Halangi lawan agar tidak menyusun tiga simbol lebih dulu."], educationalBenefits: ["Melatih pemikiran strategis dan perencanaan langkah.","Meningkatkan kemampuan problem solving dan antisipasi.","Membangun logika berpikir sederhana."], title: 'Si Taktik', subtitle: 'Garis Bilangan', bgColor: '#8B5CF6', image: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEif7b-vf9o0OzbR5jrTj5pFKuxAAExEuQzhqq63VPuPhaMP75IuTBAn1lKQgDyN1mw9GOuhICQe5L9xYGBuXtu5PYp8Z9k92kV0tKAgkguAIF-buJUTlST49XhgCKJhZ9jhXyOxk2AN1ZyPLmVfePQX6LQCX2yHn_OzIdeGHiZcmXX63JA1iHvlX8bpEC4/s320/Maskot%20Sitaktik.png', url: 'https://line.papaninteraktif.com/', description: "Pahami konsep urutan dan nilai angka melalui permainan garis bilangan interaktif bersama Si Taktik.", subject: "Matematika", audience: "SD, SMP, SMA", educationLevel: 'sd', learningFocus: "Logika matematika dan pemahaman garis bilangan", tags: ['🔢 Numerasi', '🧠 Logika'], categoryKeys: ['numeracy', 'logic']
    
    
  },
  { id: 'traditional', howToPlay: ["Pilih jenis alat musik gamelan yang ingin dimainkan.","Sentuh atau ketuk bilah/instrumen di layar untuk menghasilkan suara.","Ikuti panduan nada untuk memainkan lagu tradisional sederhana.","Eksplorasi harmoni dengan membunyikan beberapa instrumen."], educationalBenefits: ["Mengenalkan kekayaan alat musik tradisional Indonesia.","Melatih kecerdasan musikal dan ritme.","Meningkatkan apresiasi terhadap seni budaya lokal."], title: 'Lomba 17an', subtitle: 'Seru & Edukatif', bgColor: '#F97316', image: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgXDLPkdDSdK6fnr5gBL21nQ-b0OOa_JnzXOB0f5upVp4zi8A_kfgPexBA6vbZ-EDxRRNjIm6Sz2KlxXqXqEwAvNLrjQq_bVrO936mzj7lUdKSzrpPLD9VuCHc7AIiNKIlZ-k4NNOr2lvlXmTp7Ra1w6Hgr2T2JKjA6JW32B68DDtpN7PRG1auA62_Dvv0/s320/Gemini_Generated_Image_ryqss2ryqss2ryqs.png', url: 'https://script.google.com/a/macros/guru.sd.belajar.id/s/AKfycbx7noID9ShAAhj5-Us7pS2SZSGQthsb88u74G78i0o9pTGJxg2RUIeXznQi8EsnYvGYFg/exec', description: "Rasakan keseruan berbagai perlombaan khas 17 Agustus secara virtual. Sangat cocok digunakan untuk ice breaking memeriahkan kelas.", subject: "Umum", audience: "SD, SMP, SMA", educationLevel: 'general', learningFocus: "Ketangkasan dan perayaan budaya lokal", tags: ['🎯 Ice Breaking'], categoryKeys: ['ice-breaking'], 
    
    
    en: { howToPlay: ["Open Lomba 17an on an Interactive Flat Panel or classroom device.","Participate in August 17 themed virtual challenges individually or in group turns.","Follow the interactive on-screen prompts to complete each challenge.","Enjoy friendly competition and classroom ice-breaking together."], educationalBenefits: ["Introduces Indonesian Independence Day traditions and local cultural celebration.","Encourages agility, teamwork, and friendly sportsmanship in the classroom.","Provides a lively virtual ice-breaking activity for interactive displays."], 
      
       title: 'Lomba 17an', subtitle: 'Fun & Educational', description: 'Experience the excitement of traditional Indonesian August 17 Independence Day games virtually. Ideal for lively classroom ice-breaking activities.', subject: 'General', audience: 'Elementary, Middle & High School', learningFocus: 'Agility and local cultural celebration' } },
  { id: 'space-war', howToPlay: ["Kendalikan pesawat luar angkasa dengan memecahkan soal matematika.","Tembak musuh yang datang dengan mengetik atau memilih jawaban benar.","Jawab secepat mungkin sebelum musuh mendekat.","Kalahkan bos musuh di akhir setiap level."], educationalBenefits: ["Melatih kemampuan aritmatika mental di bawah tekanan.","Meningkatkan fokus dan refleks cepat.","Membangun kepercayaan diri dalam menyelesaikan soal matematika."], title: 'Perang Antariksa', subtitle: 'Duel Matematika', bgColor: '#2563EB', isNew: true, image: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjfNq2O2XWhCVJzkLTaPoiCkcivk0Zlq_JAG-hSdNNBDCaVZk5WM-iuqkGDmki55wDi58SfRPrmL8b_VUQfPPhNlPtKufTnK5VHl0rc0utlKjHx7CpC1lbOP3bEFHZdM86rp6naEpUd8wosYHZUoXG2BIHBF3J6NMc8lnIZPPspYnt-e6ullW1c4vzo3t_E/s320/Rocket.png', url: 'https://spacewar.papaninteraktif.com/', description: "Berpetualang di luar angkasa sambil berduel matematika! Jawab soal perhitungan secepat mungkin untuk mengalahkan musuh.", subject: "Matematika", audience: "SD, SMP, SMA", educationLevel: 'sd', learningFocus: "Berhitung cepat di bawah tekanan waktu", tags: ['🔢 Numerasi', '🎯 Ice Breaking'], categoryKeys: ['numeracy', 'ice-breaking']
    
    
  },
  { id: 'ai-basketball', howToPlay: ["Berdiri di depan kamera panel interaktif.","Ikuti instruksi gerakan (seperti melompat atau melempar) untuk memasukkan bola.","Sinkronkan gerakan fisikmu dengan timing di layar.","Kumpulkan poin terbanyak dari setiap tembakan sukses."], educationalBenefits: ["Meningkatkan aktivitas fisik dan kesehatan tubuh.","Melatih koordinasi motorik kasar dan ketepatan gerak.","Memberikan pengalaman olahraga secara imersif dan interaktif."], title: 'AI Basketball', subtitle: 'Aktif Bergerak!', bgColor: '#E11D48', image: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjp3sVIyv-kJXG-Fc10xuPFZsf08StShfsHuGfBT_m7uQ2IqLjYHZsLkgavpxY55AtKstI5vMpmZ88JCViHbG9iOx5PpW0iRc4V3dL4LXPqktPASKTJYwrM4UYHvCt4gOQvd8lmgJTBY_cnA2UXSjuDirZ9uR0inJQDQtu1LPfassmjaAI5NY9WwgvsMpY/s320/Gandrung%20Banyuwangi%20(5).png', url: 'https://gamebasket.papaninteraktif.com/', requiresCamera: true, description: "Ayo aktif bergerak! Gunakan kamera perangkatmu untuk mendeteksi gerakan tubuh dan masukkan bola basket ke dalam ring secara virtual.", subject: "Pendidikan Jasmani Olahraga dan Kesehatan (PJOK)", audience: "SD, SMP, SMA", educationLevel: 'sd', learningFocus: "Aktivitas fisik, koordinasi gerak, dan motorik kasar", tags: ['🏀 Sport'], categoryKeys: ['sport']
    
    
  },
  { id: 'mancing-kata', howToPlay: ["Perhatikan kata target yang diminta di layar.","Arahkan kail pancing virtual ke ikan yang membawa huruf yang tepat.","Tangkap huruf secara berurutan agar membentuk kata.","Hindari menangkap rintangan atau huruf yang salah."], educationalBenefits: ["Meningkatkan penguasaan kosa kata dan ejaan.","Melatih ketelitian visual dan fokus.","Mengenalkan struktur bahasa secara interaktif."], title: 'Mancing Kata', subtitle: 'Cari Kata Di Air', bgColor: '#0891B2', isNew: true, image: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgpSjLuKJrEQPtuH1smtS9YzOmHnGuQHA7spa1Sx7f-VgSAbVvOfxWhXa8dzNwVSRsBX12siu0UktZ-i8I4z7SBVSlAvaygRmhkrXifqbUVv0DPo9Efa-dUALggq57aV8Ut9w5rZ-eewS1i5DS8jmefv6wjN0QxW4XHEas8SmxL1qvdQlb_LwhJqnfQK-Y/s320/Mancing%20Kata%20(1).png', url: 'https://fishing.papaninteraktif.com/', description: "Uji ketangkasanmu memancing huruf dan kata yang tersembunyi di dalam air.", subject: "Multimapel PAUD–SMP (Bahasa Indonesia, Pendidikan Pancasila, Matematika Dasar, IPAS, PJOK, Seni Budaya, PAI, Bahasa Inggris)", audience: "SD, SMP, SMA", educationLevel: 'sd', learningFocus: "Pengenalan kosa kata dan ketelitian", tags: ['🏀 Sport'], categoryKeys: ['sport']
    
    
  },
  { id: 'kancil', howToPlay: ["Perhatikan peta labirin atau rintangan di layar.","Rancang jalur pergerakan menggunakan blok-blok perintah arah.","Susun algoritma (maju, belok kiri, belok kanan) agar Kancil mencapai tujuan.","Jalankan program dan perbaiki jika Kancil menabrak rintangan."], educationalBenefits: ["Mengenalkan dasar-dasar pemikiran komputasional (coding).","Melatih pemecahan masalah (problem solving) secara logis.","Membangun kemampuan perencanaan dan prediksi."], title: 'Jalan Kancil', subtitle: 'Logika Cerdik', bgColor: '#34D399', isNew: true, image: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEijXtqFFq3xZyu4xI6Nsbcy72LwNLy-ldn1JoPY7u87ZCV7CZBJZQX826CpHECNfq3BQBwFEwg7NqoCb1UTkMw0r93vpsAM6r_C3BzzUoamg-E-pSWDsStY87jV2_SghUkuJWhaLbEpOzFp4kso6UF9buCTnvqo7wE0PSdfE4-nMt83wPNH1LilNZ-AsKc/s320/Kancil.png', url: 'https://kancil-logic-puzzle-game.papaninteraktif.com/', description: "Bantu Kancil mencari jalan keluar! Permainan teka-teki logika yang melatih otak untuk berpikir kritis dan menyusun strategi.", subject: "Umum", audience: "SD, SMP, SMA", educationLevel: 'sd', learningFocus: "Berpikir komputasional dan pemecahan masalah", tags: ['🧠 Logika'], categoryKeys: ['logic']
    
    
  },
  { id: 'nusaboard', howToPlay: ["Buka kanvas kosong interaktif NusaBoard.","Tambahkan teks, bentuk, atau gambar untuk memulai diskusi.","Tarik garis penghubung antar elemen untuk membuat peta pikiran (mind map).","Gunakan bersama teman dalam sesi kolaborasi kelas."], educationalBenefits: ["Meningkatkan kemampuan pengorganisasian ide dan informasi.","Melatih kreativitas presentasi visual.","Mendukung kerja sama tim dan kolaborasi ide secara real-time."], title: 'NusaBoard', subtitle: 'Mind Mapping', bgColor: 'linear-gradient(135deg, #FFFFFF 50%, #FFEBEE 100%)', image: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhEOjCuKDE5__LJd0D3T9HZ8geCq_1ZllO24IyjsnY8RAya4AcCrnXUTWP8P4qFsIO1WSlk0CLi2YhlaVC_yaTXksTq4DC6W7g2f7okaDfKbyoPpuhzZjyMCR8EiTwdpY-NbOF6qW3JZZrPP0DhpLg5mIqXJYdyAWnRfGTgaa5RVU7UeG6jGpORcPm80KHl/s320/Maskot%20Kanvas%20Merah%20Putih.png', url: 'https://nusa.papaninteraktif.com/', variant: 'light', description: "Kanvas interaktif untuk menyusun ide, mind mapping, dan kolaborasi pemikiran secara visual.", subject: "Umum", audience: "SD, SMP, SMA", educationLevel: 'general', learningFocus: "Pengorganisasian ide dan visualisasi konsep", tags: ['🧠 Logika'], categoryKeys: ['logic'], 
    
    
    en: { howToPlay: ["Open the interactive blank NusaBoard canvas.","Add text, shapes, or images to start the discussion.","Draw connecting lines between elements to create mind maps.","Use it together with peers during classroom collaboration sessions."], educationalBenefits: ["Improves idea and information organization skills.","Trains creative visual presentation.","Supports teamwork and real-time idea collaboration."], 
      
       title: 'NusaBoard', subtitle: 'Mind Mapping', description: 'An interactive canvas designed for collaborative brainstorming, mind mapping, and visual concept organization on large touch displays.', subject: 'General', audience: 'Middle School & Teachers', learningFocus: 'Idea organization and visual collaboration' } },
  { id: 'jagoan-kata', howToPlay: ["Lihat serangkaian huruf acak yang diberikan.","Geser dan rangkai huruf-huruf tersebut menjadi sebuah kata baku.","Temukan sebanyak mungkin kombinasi kata tersembunyi.","Selesaikan teka-teki sebelum waktu habis."], educationalBenefits: ["Memperkaya perbendaharaan kosa kata Bahasa Indonesia.","Melatih kemampuan anagram dan pemrosesan bahasa.","Meningkatkan kemampuan mengeja kata dengan benar."], title: 'Jagoan Kata', subtitle: 'Juara Literasi', bgColor: '#6366F1', isNew: true, image: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgJLVBGFE3CLamQlfD91je9a9DbkTCFUIqZmSDUTpi1_ZYis_NCXGQLGgVXeNxD2b4vd_3PC1J3OuBHcdYQFb7FvPctkf-yE5kxNW-nIfha6O26S8g74MHVcsl1sfuPXlbabDhEBEaiNnHD8BPqy2h4l_5H0FOYDGtwF9Tf1UrpJfvWZLBAa81YoH4ebLUv/s320/Maskot%20Jagoan%20Kata.png', url: 'https://literasi.papaninteraktif.com/', description: "Perkaya kosa kata dan kemampuan bahasamu! Rangkai huruf menjadi kata bermakna dalam tantangan literasi yang seru.", subject: "Bahasa Indonesia", audience: "SD, SMP, SMA", educationLevel: 'sd', learningFocus: "Penguasaan kosa kata dan ejaan baku", tags: ['📚 Literasi'], categoryKeys: ['literacy']
    
    
  },
  { id: 'geo-squad', howToPlay: ["Perhatikan properti bangun datar atau ruang yang diminta (contoh: cari yang memiliki 4 sisi).","Pilih karakter Geo Squad yang merepresentasikan bentuk yang tepat.","Pasangkan bentuk dengan bayangan atau slot yang sesuai.","Selesaikan level untuk mempelajari karakteristik bangun geometri baru."], educationalBenefits: ["Mengenalkan konsep geometri dasar secara visual.","Melatih kemampuan klasifikasi dan pencocokan bentuk.","Meningkatkan pemahaman tentang sifat-sifat bangun datar."], title: 'Geo Squad', subtitle: 'Bentuk Geometri', bgColor: '#F59E0B', image: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhP6SQ551PG1rvTWvjyKGWhInex414We3djygptaWKp3vrdqp1tHP9CTUo8nr1pUx8YeJHnMn8wXZaRMiGdFBSShdXu-HlBKhjw828HIn-goRIKGap7O-UYehBa4Py8wPiJMvNAzAYTEmY-FtcimhTIDR3q59O-ehoCuCl2XSbewUYz9MHfE2UbjGrKNNs/s320/Maskot%20Geo%20Squad.png', url: 'https://geo.papaninteraktif.com/', description: "Mari mengenal berbagai macam bentuk geometri dan bangun datar bersama pasukan Geo Squad.", subject: "Matematika", audience: "SD, SMP, SMA", educationLevel: 'sd', learningFocus: "Pengenalan bentuk ruang dan bangun datar", tags: ['🧠 Logika'], categoryKeys: ['logic']
    
    
  },
  { id: 'ruang-io', howToPlay: ["Pilih objek bangun ruang 3D yang ingin dieksplorasi.","Gunakan jari untuk memutar objek ke segala arah (360 derajat).","Perhatikan jumlah sisi, rusuk, dan titik sudut dari objek tersebut.","Buka jaring-jaring bangun ruang untuk melihat struktur datarnya."], educationalBenefits: ["Meningkatkan kemampuan spasial dan visualisasi 3D.","Membantu pemahaman konsep jaring-jaring bangun ruang.","Mempermudah abstraksi materi matematika geometri."], title: 'Ruang.io', subtitle: 'Eksplorasi 3D', bgColor: '#FDE68A', variant: 'light', image: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgvSSVg4PZ0a2WywBqpYgUrNFtKhlVR2yvFXP7_NuuRY-ETLFHEOdmQWehjZEoXeJb7Hradt0Wmj6821UFS9EVugF9ogtiTosuRIYp_hWFNb1-3iMA4Ml6RUYBuORmrvo0kF23SLwvYRHldl8tTud9Le1u1cesQsVIP_vPhwj0mqEq7hdc4eW_2vUQivQ8/s320/Maskot%20Bangun%20Ruang.png', url: 'https://gabung.papaninteraktif.com/', description: "Eksplorasi konsep bangun ruang tiga dimensi secara interaktif. Putar dan lihat objek dari berbagai sudut pandang.", subject: "Matematika", audience: "SD, SMP, SMA", educationLevel: 'sd', learningFocus: "Pemahaman bangun ruang dan spasial 3D", tags: ['🧠 Logika'], categoryKeys: ['logic']
    
    
  }
];

const WATER_RESCUE_JUNIOR_IDS = ['water-hero-junior', 'Gass Damkar', 'Aksi Ambulans', 'color-link-junior'];
const CHICKEN_RACING_JUNIOR_IDS = ['chicken-race-junior', 'junior-race-academy'];

const kidsGames: GameConfigWithTags[] = [
  {
    id: 'water-hero-junior',
    title: 'WATER HERO JUNIOR',
    subtitle: 'Alirkan Air, Hidupkan Dunia!',
    bgColor: 'linear-gradient(135deg, #0369A1 0%, #0284C7 55%, #0EA5E9 100%)',
    variant: 'default',
    isNew: true,
    image: 'https://raw.githubusercontent.com/deniranoptri/media/refs/heads/sibungas/Maskot%20Air.webp',
    url: 'https://waterhero.papaninteraktif.com/',
    description: 'Jelajahi Water Hero Junior, permainan puzzle edukatif yang mengajak anak menghubungkan jalur air, memecahkan tantangan visual, dan mengenal pentingnya air serta lingkungan melalui 6 dunia petualangan interaktif. Dilengkapi 3 tingkat usia (3–4, 4–5, dan 5–6 tahun), mode SOLO, DUEL, TRIO, SQUAD, Gotong Royong, Mode Guru, serta 15 bahasa antarmuka.',
    seoTitle: 'Water Hero Junior – Game Puzzle Edukasi Air Anak | MANDAI',
    seoDescription: 'Jelajahi Water Hero Junior, permainan puzzle edukatif yang mengajak anak menghubungkan jalur air, memecahkan tantangan visual, dan mengenal pentingnya air serta lingkungan melalui petualangan interaktif.',
    subject: 'Logika, Spasial & Kesadaran Lingkungan',
    audience: 'PAUD, TK & SD Kelas 1–3',
    educationLevel: 'paud',
    learningFocus: 'Berpikir logis, penalaran spasial, pengenalan visual dan warna, pemecahan masalah dasar, serta kesadaran air dan lingkungan.',
    howToPlay: [
      'Buka Water Hero Junior langsung melalui browser tanpa instalasi aplikasi.',
      'Pilih salah satu dari 6 dunia petualangan air (Kebun Haus, Kolam Ikan Ceria, Desa Kincir Air, Air Mancur Pelangi, Penyelamatan Air Hewan, atau Kota Air Indah).',
      'Tentukan tingkat usia petualangan (3–4, 4–5, atau 5–6 tahun) serta mode bermain: SOLO, DUEL, TRIO, SQUAD, Gotong Royong, atau Mode Guru tanpa batas waktu.',
      'Sentuh dan putar atau hubungkan jalur pipa air pada layar agar air mengalir lancar ke tujuan di setiap dunia.',
      'Gunakan pilihan 15 bahasa antarmuka bila ingin menyesuaikan bahasa panduan di kelas atau di rumah.'
    ],
    educationalBenefits: [
      'Mengasah berpikir logis dan penalaran spasial melalui penyambungan alur pipa air secara bertahap.',
      'Melatih pengenalan visual, pencocokan warna, dan pemecahan masalah dasar yang sesuai tahapan usia anak.',
      'Menumbuhkan kesadaran tentang pentingnya air bersih bagi tanaman, hewan, dan lingkungan sejak usia dini.',
      'Mendukung kolaborasi kelas di layar sentuh IFP melalui mode multi-pemain (DUEL, TRIO, SQUAD), gaya Gotong Royong, dan Mode Guru.'
    ],
    tags: ['🧠 Logika', '💧 Lingkungan', '🎯 Ice Breaking'],
    categoryKeys: ['logic', 'ice-breaking'],
    hashtags: [
      '#WaterHeroJunior',
      '#MANDAIJunior',
      '#GameEdukasiAir',
      '#PuzzleLogikaAnak',
      '#PapanInteraktif',
      '#GameIFP'
    ],
    keywords: [
      'water hero junior',
      'water hero',
      'mandai junior',
      'game edukasi air',
      'water educational game',
      'water adventure game',
      'puzzle air',
      'alirkan air',
      'pipa air',
      'lingkungan',
      'kesadaran air',
      'environmental learning',
      'logika anak',
      'kids logic games',
      'penalaran spasial',
      'pengenalan visual',
      'pemecahan masalah',
      'gotong royong',
      'mode guru',
      'SOLO',
      'DUEL',
      'TRIO',
      'SQUAD',
      'PAUD',
      'TK',
      'SD',
      'SD kelas rendah',
      'IFP',
      'papan interaktif',
      'layar sentuh'
    ],
    en: {
      title: 'WATER HERO JUNIOR',
      subtitle: 'Connect Water Paths, Bring Worlds to Life!',
      description: 'Explore Water Hero Junior, an interactive water-flow puzzle game where young children connect water paths, solve visual challenges, and build water and environmental awareness across 6 adventure worlds. Includes 3 age tiers (3–4, 4–5, 5–6), SOLO, DUEL, TRIO, SQUAD, Cooperative mode, Teacher mode, and 15 interface languages.',
      subject: 'Logic, Spatial Reasoning & Environmental Awareness',
      audience: 'Preschool, Kindergarten & Early Elementary (Grades 1–3)',
      learningFocus: 'Logical thinking, spatial reasoning, visual and color recognition, basic problem solving, and water and environmental awareness.',
      howToPlay: [
        'Open Water Hero Junior directly in your web browser with no download required.',
        'Choose from 6 water adventure worlds, from thirsty gardens and fish ponds to rainbow fountains and animal rescue.',
        'Select an age tier (3–4, 4–5, or 5–6) and play mode: SOLO, DUEL, TRIO, SQUAD, Cooperative (Gotong Royong), or untimed Teacher Mode.',
        'Tap and connect water path tiles so fresh water flows smoothly to every destination.',
        'Switch among 15 interface languages anytime to support multilingual classrooms or home play.'
      ],
      educationalBenefits: [
        'Builds logical thinking and spatial path planning through child-friendly water pipe puzzles.',
        'Strengthens visual recognition and basic problem-solving confidence step by step.',
        'Encourages early water conservation and environmental awareness through playful storytelling.',
        'Supports collaborative touchscreen classroom sessions on Interactive Flat Panels (IFP) with multi-player and Teacher modes.'
      ]
    }
  },
  {
    id: 'chicken-race-junior',
    title: 'CHICKEN RACE JUNIOR',
    subtitle: 'Balap Ayam Huruf, Angka & Buah!',
    bgColor: 'linear-gradient(135deg, #C2410C 0%, #EA580C 55%, #F59E0B 100%)',
    variant: 'default',
    isNew: true,
    image: 'https://raw.githubusercontent.com/deniranoptri/media/refs/heads/sibungas/Maskot%20Ayam.webp',
    url: 'https://chickenrace.papaninteraktif.com/',
    description: 'Mainkan Chicken Race Junior, game balap edukatif anak dengan petualangan mengenal huruf (Kampung Huruf), angka (Kampung Angka), dan buah (Kampung Buah) dalam festival 180 detik melintasi 5 zona kampung. Mendukung mode SOLO, DUEL, TRIO, dan SQUAD, fitur suara pembaca soal, serta 15 bahasa antarmuka untuk PAUD, TK, dan SD kelas rendah.',
    seoTitle: 'Chicken Race Junior – Game Balap Ayam Edukasi Anak | MANDAI',
    seoDescription: 'Mainkan Chicken Race Junior, game balap edukatif anak dengan petualangan mengenal huruf, angka, dan buah. Belajar sambil bermain dalam festival balap ayam yang seru untuk PAUD, TK, dan SD kelas rendah.',
    subject: 'Literasi, Numerasi & Kosakata Anak',
    audience: 'PAUD, TK & SD Kelas 1–3',
    educationLevel: 'paud',
    learningFocus: 'Literasi awal dan pengenalan huruf, numerasi dan pengenalan angka, kosakata buah, pengenalan visual, serta pemecahan masalah awal.',
    howToPlay: [
      'Buka Chicken Race Junior langsung di browser tanpa perlu instalasi.',
      'Pilih dunia belajar: Kampung Huruf, Kampung Angka, atau Kampung Buah.',
      'Pilih mode bermain (SOLO, DUEL, TRIO, atau SQUAD), atur tingkat kesulitan, dan aktifkan suara pembaca soal bila diperlukan.',
      'Ikuti festival balap ayam 180 detik melintasi 5 zona kampung dengan menjawab tantangan secepat dan setepat mungkin.',
      'Rayakan hasil festival bintang dan tinjau refleksi belajar bersama guru atau teman di akhir babak.'
    ],
    educationalBenefits: [
      'Memperkuat literasi awal, pengenalan huruf alfabet, dan kosakata buah dengan visual yang ceria.',
      'Melatih pengenalan angka, berhitung dasar, dan ketangkasan numerasi awal anak.',
      'Mengembangkan pengenalan visual dan pemecahan masalah awal yang dibantu fitur suara pembaca soal.',
      'Mendorong partisipasi aktif dan sportivitas anak di kelas IFP melalui mode SOLO hingga SQUAD (4 pemain) dengan 15 pilihan bahasa.'
    ],
    tags: ['📚 Literasi', '🔢 Numerasi', '🎯 Ice Breaking'],
    categoryKeys: ['literacy', 'numeracy', 'ice-breaking'],
    hashtags: [
      '#ChickenRaceJunior',
      '#MANDAIJunior',
      '#GameBalapAyam',
      '#BelajarHurufAngka',
      '#PapanInteraktif',
      '#GameIFP'
    ],
    keywords: [
      'chicken race junior',
      'chicken race',
      'balap ayam',
      'game balap ayam edukasi',
      'mandai junior',
      'educational chicken racing game',
      'kids racing game',
      'kampung huruf',
      'kampung angka',
      'kampung buah',
      'huruf',
      'alfabet',
      'alphabet learning game',
      'angka',
      'berhitung',
      'number learning game',
      'counting games',
      'buah',
      'kosakata',
      'literasi',
      'numerasi',
      'suara pembaca soal',
      'SOLO',
      'DUEL',
      'TRIO',
      'SQUAD',
      'PAUD',
      'TK',
      'SD',
      'SD kelas rendah',
      'IFP',
      'papan interaktif'
    ],
    en: {
      title: 'CHICKEN RACE JUNIOR',
      subtitle: 'Letters, Numbers & Fruits Racing Festival!',
      description: 'Play Chicken Race Junior, a joyful educational racing game where children explore letters (Letter Village), numbers (Number Village), and fruits (Fruit Village) across five festival zones in an exciting 180-second adventure. Supports SOLO, DUEL, TRIO, and SQUAD modes, voice question reader, and 15 interface languages for preschool, kindergarten, and early elementary learners.',
      subject: 'Early Literacy, Numeracy & Vocabulary',
      audience: 'Preschool, Kindergarten & Early Elementary (Grades 1–3)',
      learningFocus: 'Alphabet recognition, number recognition and counting, fruit vocabulary, visual recognition, and early problem solving.',
      howToPlay: [
        'Open Chicken Race Junior directly in your browser with no installation needed.',
        'Pick a learning world: Letter Village (Kampung Huruf), Number Village (Kampung Angka), or Fruit Village (Kampung Buah).',
        'Select your player mode (SOLO, DUEL, TRIO, or SQUAD), difficulty level, and optional voice question reader.',
        'Race through the 180-second, 5-zone village festival by answering prompts accurately to earn celebration stars.',
        'Review the learning reflection summary together at the end of the race.'
      ],
      educationalBenefits: [
        'Reinforces alphabet recognition, early literacy, and everyday fruit vocabulary in an engaging racing format.',
        'Builds number sense, counting fluency, and early mathematical thinking for young learners.',
        'Supports audio-assisted comprehension via the voice question reader and 15 interface languages.',
        'Encourages friendly teamwork and interactive touchscreen play on classroom IFPs for 1 to 4 players.'
      ]
    }
  },
  {
    id: 'bawal-junior',
    title: 'BAWAL JUNIOR',
    subtitle: 'Petualangan Sungai Ajaib',
    bgColor: 'linear-gradient(135deg, #065F73 0%, #0E7490 55%, #06B6D4 100%)',
    variant: 'default',
    isNew: true,
    image: 'https://raw.githubusercontent.com/deniranoptri/media/sibungas/Maskot%20Ikan%20Bawal%20Junior%20Ceria%20%281%29.webp',
    url: 'https://bawaljunior.papaninteraktif.com/',
    description: 'Jelajahi sungai tropis Kalimantan bersama Bawal Junior! Game edukasi interaktif untuk anak PAUD, TK, dan SD awal guna melatih huruf, suku kata, kata, angka, berhitung, warna, bentuk, dan kosakata Bahasa Inggris dengan menangkap ikan jawaban yang tepat dalam mode SOLO, DUEL, TRIO, hingga SQUAD.',
    seoTitle: 'BAWAL JUNIOR – Game Edukasi Anak PAUD & TK Petualangan Sungai Ajaib | MANDAI',
    seoDescription: 'Mainkan BAWAL JUNIOR (Petualangan Sungai Ajaib), game edukasi anak PAUD & TK untuk belajar huruf, suku kata, kata, angka, warna, bentuk, dan Bahasa Inggris. Mendukung mode SOLO hingga SQUAD dan 15 bahasa.',
    subject: 'Literasi Awal, Numerasi, Warna, Bentuk & Bahasa Inggris',
    audience: 'PAUD, TK & SD Awal (Usia 3–7 Tahun)',
    educationLevel: 'paud',
    learningFocus: 'Pengenalan huruf A–Z, suku kata, kata dasar, angka 1–20, berhitung sederhana, warna, bentuk geometri, serta kosakata Bahasa Inggris awal.',
    howToPlay: [
      'Buka BAWAL JUNIOR langsung di browser web modern tanpa instalasi atau login.',
      'Pilih salah satu dari 8 dunia petualangan sungai: Sungai Huruf, Aliran Suku Kata, Samudra Kata, Sungai Angka, Air Terjun Matematika, Laguna Warna, Anak Sungai Bentuk, atau Sungai Bahasa Inggris.',
      'Pilih mode bermain lokal (SOLO 1 pemain, DUEL 2 pemain, TRIO 3 pemain, atau SQUAD 4 jalur sejajar untuk layar lanskap IFP) serta tingkat kesulitan sesuai usia anak (3–4, 4–5, atau 5–7 tahun).',
      'Atur bahasa antarmuka dari 15 bahasa yang tersedia dan aktifkan fitur suara pembaca soal bila dibutuhkan.',
      'Sentuh atau klik ikan yang membawa huruf, suku kata, kata, angka, warna, bentuk, atau kosakata yang sesuai soal hingga mencapai perayaan dan laporan belajar.'
    ],
    educationalBenefits: [
      'Memperkuat fondasi literasi awal mulai dari pengenalan huruf, suku kata, hingga membaca kata sederhana dengan dukungan audio.',
      'Membangun kepekaan numerasi awal melalui pengenalan angka 1–20, berhitung objek, dan operasi penjumlahan-pengurangan dasar.',
      'Mengenalkan warna, bentuk geometri dasar, dan kosakata Bahasa Inggris (buah, hewan, warna, angka) secara kontekstual dan menyenangkan.',
      'Mendukung pembelajaran kolaboratif di kelas pada layar sentuh melalui panel mandiri untuk 1 hingga 4 pemain serta dukungan adaptif per pemain.'
    ],
    tags: ['📚 Literasi', '🔢 Numerasi', '🐝 Bahasa Inggris', '🎯 Ice Breaking'],
    categoryKeys: ['literacy', 'numeracy', 'english', 'ice-breaking'],
    hashtags: [
      '#BawalJunior',
      '#MANDAIJunior',
      '#PetualanganSungaiAjaib',
      '#GameEdukasiPAUD',
      '#BelajarHurufAngka',
      '#PapanInteraktif'
    ],
    keywords: [
      'bawal junior',
      'bawal',
      'petualangan sungai ajaib',
      'the magical river adventure',
      'mandai junior',
      'game edukasi anak',
      'game PAUD',
      'game TK',
      'preschool learning game',
      'kindergarten game',
      'huruf',
      'suku kata',
      'kata',
      'angka',
      'warna',
      'bentuk',
      'bahasa inggris',
      'letters',
      'syllables',
      'words',
      'numbers',
      'colors',
      'shapes',
      'english',
      'SOLO',
      'DUEL',
      'TRIO',
      'SQUAD',
      'papan interaktif'
    ],
    en: {
      title: 'BAWAL JUNIOR',
      subtitle: 'The Magical River Adventure',
      description: 'Explore Borneo\'s magical rivers with Bawal Junior! An interactive preschool and kindergarten learning game where young children catch fish carrying answers to practice letters, syllables, words, numbers, basic math, colors, shapes, and beginner English across SOLO, DUEL, TRIO, and SQUAD modes.',
      subject: 'Early Literacy, Numeracy, Colors, Shapes & Starter English',
      audience: 'Preschool, Kindergarten & Early Elementary (Ages 3–7)',
      learningFocus: 'Alphabet letters A–Z, syllable blending, early words, numbers 1–20, simple arithmetic, colors, geometric shapes, and starter English vocabulary.',
      howToPlay: [
        'Open BAWAL JUNIOR directly in any modern web browser with no download or sign-in required.',
        'Choose one of eight themed worlds: Letter River, Syllable Stream, Word Ocean, Number River, Math Waterfall, Color Lagoon, Shape Creek, or English River.',
        'Pick a local player mode (SOLO for 1 player, DUEL for 2, TRIO for 3, or SQUAD for 4 vertical lanes on landscape screens) and select an age tier (ages 3–4, 4–5, or 5–7).',
        'Select any of the 15 supported interface languages and toggle voice narration or accessibility options as needed.',
        'Tap or click the swimming fish carrying the correct answer to progress through challenges and view the end-of-session learning summary.'
      ],
      educationalBenefits: [
        'Builds early reading readiness from alphabet letters and syllable blending to simple everyday word recognition.',
        'Strengthens foundational numeracy through counting, number recognition (1–20), and age-friendly addition and subtraction.',
        'Supports visual recognition of colors (with accessible pattern symbols), geometric shapes, and starter English vocabulary.',
        'Encourages collaborative classroom play on shared touchscreens with independent panels for up to four learners and bounded adaptive pacing.'
      ]
    }
  },
  {
    id: 'junior-race-academy',
    title: 'JUNIOR RACE ACADEMY',
    subtitle: 'Balap Matematika, Hitung & Kata!',
    bgColor: 'linear-gradient(135deg, #0369A1 0%, #2563EB 52%, #6D28D9 100%)',
    variant: 'default',
    isNew: true,
    image: 'https://raw.githubusercontent.com/deniranoptri/media/sibungas/Maskot%20JRA.png',
    url: 'https://juniorrace.papaninteraktif.com/',
    description: 'Balapan edukatif seru untuk PAUD, TK, dan SD kelas 1–3! Jawab tantangan matematika, hitung gambar, dan gambar & kata sambil berlomba bersama teman dalam mode DUEL 2 pemain atau SQUAD 4 pemain.',
    seoTitle: 'JUNIOR RACE ACADEMY – Game Balap Matematika, Hitung & Kata Anak',
    seoDescription: 'Mainkan Junior Race Academy, game balap edukatif untuk PAUD, TK, dan SD kelas 1–3. Latih matematika, hitung gambar, dan gambar & kata dalam mode DUEL 2 pemain atau SQUAD 4 pemain.',
    subject: 'Matematika, Numerasi & Literasi',
    audience: 'PAUD/TK, SD Kelas 1–3',
    educationLevel: 'paud',
    learningFocus: 'Matematika dasar (penjumlahan dan pengurangan), aktivitas hitung gambar, literasi gambar & kata, serta kecepatan respons dan kolaborasi di layar sentuh.',
    howToPlay: [
      'Buka Junior Race Academy langsung melalui browser tanpa instalasi.',
      'Pilih mode bermain: DUEL (2 pemain) atau SQUAD (4 pemain) dalam satu layar.',
      'Pilih aktivitas belajar yang diinginkan: Matematika, Hitung Gambar, atau Gambar & Kata sesuai jenjang PAUD/TK hingga SD kelas 1–3.',
      'Jawab setiap tantangan dengan tepat pada panel pemain masing-masing agar kendaraan melaju menuju garis finis.',
      'Rayakan hasil balapan bersama teman dan mainkan kembali dengan kategori tantangan lainnya!'
    ],
    educationalBenefits: [
      'Melatih kemampuan numerasi dasar melalui soal matematika dan aktivitas hitung gambar yang visual dan menarik.',
      'Mengembangkan literasi awal serta pengenalan kosakata anak lewat aktivitas gambar & kata.',
      'Mendukung pembelajaran aktif dan ice breaking kelas menggunakan mode DUEL 2 pemain maupun SQUAD 4 pemain pada layar sentuh IFP.',
      'Meningkatkan fokus, ketelitian, dan sportivitas berkompetisi secara positif sejak usia PAUD/TK dan SD kelas 1–3.'
    ],
    tags: ['🔢 Numerasi', '📚 Literasi', '🎯 Ice Breaking', '🏎️ Sport'],
    categoryKeys: ['numeracy', 'literacy', 'ice-breaking', 'sport'],
    hashtags: [
      '#JuniorRaceAcademy',
      '#GameJunior',
      '#PapanInteraktif',
      '#GameIFP',
      '#NumerasiAnak',
      '#LiterasiAnak'
    ],
    en: {
      title: 'JUNIOR RACE ACADEMY',
      subtitle: 'Math, Picture Counting & Word Race!',
      description: 'An exciting educational racing game for Preschool, Kindergarten, and Grades 1–3! Solve math challenges, picture counting, and picture & word activities while racing friends in 2-player DUEL or 4-player SQUAD modes.',
      subject: 'Mathematics, Numeracy & Literacy',
      audience: 'Early Childhood (Pre-K/TK), Elementary Grades 1–3',
      learningFocus: 'Early arithmetic, visual picture counting, beginner word-picture literacy, and responsive multiplayer engagement.',
      howToPlay: [
        'Open Junior Race Academy directly in your browser with no installation required.',
        'Choose your multiplayer mode: 2-player DUEL or 4-player SQUAD on a single screen.',
        'Select your learning activity: Math, Picture Counting, or Picture & Word tailored for Pre-K/TK and Grades 1–3.',
        'Answer each prompt accurately on your player panel to race your vehicle toward the finish line.',
        'Review the race results with classmates and play another round to practice new challenges!'
      ],
      educationalBenefits: [
        'Builds foundational numeracy fluency through interactive math and visual picture-counting exercises.',
        'Supports early literacy and vocabulary recognition through engaging picture & word matching.',
        'Ideal for classroom ice breaking and multi-touch engagement in 2-player DUEL and 4-player SQUAD modes on IFP displays.',
        'Encourages focus, accuracy, and positive sportsmanship for young learners.'
      ]
    }
  },
  {
    id: 'color-link-junior',
    title: 'Color Link Junior',
    subtitle: 'Puzzle Logika Warna',
    bgColor: 'linear-gradient(135deg, #FFFFFF 0%, #F0F9FF 45%, #FAF5FF 100%)',
    variant: 'light',
    isNew: true,
    image: 'https://raw.githubusercontent.com/deniranoptri/media/sibungas/Maskot%20Colorlink.png',
    url: 'https://colorlinkjunior.papaninteraktif.com/',
    description: 'Hubungkan warna dan pecahkan jalurnya! Game puzzle warna edukatif untuk anak PAUD, TK, dan SD yang melatih pemikiran logis, pengenalan warna, dan koordinasi motorik secara menyenangkan.',
    subject: 'Logika & Spasial',
    audience: 'PAUD, SD',
    educationLevel: 'paud',
    learningFocus: 'Pengenalan warna, penalaran spasial, pemecahan masalah logika, dan koordinasi motorik halus.',
    howToPlay: [
      'Pilih mode permainan (Solo 26 level, Duel, atau Squad) dan ukuran papan grid.',
      'Sentuh titik warna dan tarik garis menuju pasangan titik dengan warna yang sama.',
      'Pastikan setiap jalur garis warna tidak saling bersilangan atau bertubrukan.',
      'Hubungkan seluruh warna hingga seluruh petak papan terisi penuh untuk menang!'
    ],
    educationalBenefits: [
      'Melatih penalaran logis dan pemecahan masalah sejak usia dini.',
      'Mengasah kemampuan diskriminasi dan pengenalan warna visual.',
      'Mengembangkan koordinasi mata-tangan dan kelenturan motorik halus pada layar sentuh.',
      'Melatih daya konsentrasi, kesabaran, dan kemampuan berpikir strategis langkah-demi-langkah.',
      'Mendukung pembelajaran kolaboratif di kelas interaktif melalui mode permainan bersama.'
    ],
    tags: ['🧠 Logika'],
    categoryKeys: ['logic'],
    en: {
      title: 'Color Link Junior',
      subtitle: 'Color Logic Puzzle',
      description: 'Connect colors and clear the path! An engaging color-matching logic puzzle game for early childhood and elementary learners, designed to build spatial reasoning and fine motor skills.',
      subject: 'Logic & Spatial Reasoning',
      audience: 'Early Childhood, Elementary (K-5)',
      learningFocus: 'Color discrimination, spatial reasoning, logical planning, and fine motor coordination.',
      howToPlay: [
        'Select your game mode (Solo 26 levels, Duel, or Squad) and grid board size.',
        'Touch a colored dot and drag a line to its matching colored pair.',
        'Ensure that no color lines collide, intersect, or cross each other.',
        'Fill every tile on the grid board to complete the puzzle challenge!'
      ],
      educationalBenefits: [
        'Fosters logical reasoning and spatial problem-solving skills at an early age.',
        'Enhances visual perception and color recognition abilities.',
        'Strengthens fine motor control and hand-eye coordination on touchscreen devices.',
        'Builds focus, patience, and step-by-step strategic planning.',
        'Promotes collaborative classroom engagement through multi-touch group modes.'
      ]
    }
  },
  {
    id: 'basket-angka-junior',
    title: 'Basket Angka Junior',
    subtitle: 'Belajar Bilangan Sambil Bermain Basket!',
    bgColor: 'linear-gradient(135deg, #FF6B35 0%, #F7931E 50%, #FFB03B 100%)',
    variant: 'default',
    isNew: true,
    image: 'https://raw.githubusercontent.com/deniranoptri/media/sibungas/Maskot_Bola_Basket_Ceria_Berujung_Jempol-removebg-preview%20(1).png',
    url: 'https://math-basketball.papaninteraktif.com/',
    description: 'Belajar bilangan sambil bermain basket! Game matematika interaktif untuk PAUD, TK, dan SD kelas 1–3. Tersedia mode Solo, Duel, Trio, dan Squad.',
    seoTitle: 'Basket Angka Junior – Game Matematika Interaktif untuk Anak',
    seoDescription: 'Belajar bilangan sambil bermain basket! Game matematika interaktif untuk PAUD, TK, dan SD kelas 1–3. Tersedia mode Solo, Duel, Trio, dan Squad.',
    subject: 'Matematika & Numerasi',
    audience: 'PAUD/TK, SD Kelas 1–3',
    educationLevel: 'paud',
    learningFocus: 'Pengenalan bilangan, urutan angka, penjumlahan & pengurangan dasar, dan koordinasi motorik.',
    howToPlay: [
      'Pilih jenjang kelas (PAUD/TK, Kelas 1, 2, atau 3) dan mode bermain (Solo, Duel, Trio, atau Squad).',
      'Perhatikan tantangan angka atau soal matematika yang muncul di layar ring basket.',
      'Pilih jawaban yang benar untuk melakukan tembakan bola otomatis ke keranjang basket (SWISH!).',
      'Raih kombo beruntun dan kumpulkan skor tertinggi di papan juara Champions Arena!'
    ],
    educationalBenefits: [
      'Mengenalkan konsep bilangan dan urutan angka secara visual dan interaktif.',
      'Melatih kecepatan berhitung dan ketangkasan mental anak sejak usia dini.',
      'Mendukung aktivitas interaktif di layar sentuh IFP (Interactive Flat Panel) untuk kolaborasi kelas.',
      'Membangun sportivitas dan kerjasama tim melalui mode multipemain (Duel, Trio, dan Squad).'
    ],
    tags: ['🔢 Numerasi', '🏀 Sport', '🎯 Ice Breaking'],
    categoryKeys: ['numeracy', 'sport', 'ice-breaking'],
    hashtags: ['#BasketAngkaJunior', '#GameMatematika', '#PapanInteraktif', '#GameIFP', '#NumerasiAnak'],
    en: {
      title: 'Junior Math Basketball',
      subtitle: 'Learn Numbers While Shooting Hoops!',
      description: 'Learn numbers while playing basketball! An interactive math game for preschool, kindergarten, and elementary grades 1–3. Master number recognition, fast counting, and hoop shooting in Solo, Duel, Trio, and Squad modes.',
      subject: 'Mathematics & Numeracy',
      audience: 'Early Childhood, Elementary Grades 1–3',
      learningFocus: 'Number recognition, basic addition and subtraction, fast arithmetic, and hand-eye coordination.',
      howToPlay: [
        'Select your grade level (Pre-K/Kindergarten, Grade 1, 2, or 3) and game mode (Solo, Duel, Trio, or Squad).',
        'Observe the number challenge or arithmetic problem displayed on the backboard.',
        'Choose the correct answer to make an automatic shot right through the hoop (SWISH!).',
        'Build consecutive answer streaks and claim the top spot on the Champions Arena leaderboard!'
      ],
      educationalBenefits: [
        'Reinforces number sense and early arithmetic through engaging gamified basketball drills.',
        'Improves mental math fluency and reaction speed in young learners.',
        'Supports touchscreen collaboration on Interactive Flat Panels (IFP) for classroom engagement.',
        'Fosters healthy sportsmanship and team collaboration through multiplayer modes.'
      ]
    }
  },
  { id: 'adu-tarik-dino', howToPlay: ["Bermain berdua dalam mode layar terbagi (split-screen).","Perhatikan soal perbandingan atau perhitungan matematika yang muncul.","Pilih jawaban benar lebih cepat dari lawanmu.","Tarik tali ke arah dinosaurusmu untuk setiap jawaban yang benar."], educationalBenefits: ["Melatih kecepatan pemrosesan informasi matematika.","Meningkatkan pemahaman konsep lebih besar dan lebih kecil.","Membangun sportivitas melalui kompetisi yang sehat."], title: 'Tarik Dino', subtitle: 'Adu Kuat!', bgColor: '#FF8FA3', isNew: true, image: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEg0-UeNvrM6NqoMMYlCp4_hsPKZ6qzIlLl9l3nSU4dGEppp1gFJkcLqHOtbReV0gdIrOwMcC4bMvILREr37zsjR0OmBesBbS8h8hWNF6FMl3vRI9xKrHj_sv8DbuNNDftSi41zsRNZWLyrsA4NM1iCZ76-xSpooz6CVD4Iu_9oQ7fdAcN4tU0upk-itvak/s320/Gemini_Generated_Image_fim7njfim7njfim7-removebg-preview%20(1).png', url: 'https://dino-tug-of-war.papaninteraktif.com/', description: "Permainan tarik tambang seru bertema Dinosaurus untuk mengenalkan konsep perbandingan ukuran dan kekuatan dasar.", subject: "Motorik, Perbandingan & Kolaborasi Kelas", audience: "PAUD, SD", educationLevel: 'paud', learningFocus: "Pengenalan konsep logika dasar dan perbandingan", tags: ['🧠 Logika', '🔢 Numerasi'], categoryKeys: ['logic', 'numeracy'], 
    
    
    en: { howToPlay: ["Play head-to-head in local split-screen tug-of-war mode.","Compare the dinosaurs and prompts shown on screen to judge relative size and strength.","Tap or respond accurately with your team to pull the rope toward your dinosaur.","Celebrate friendly classroom teamwork and review size and strength comparisons together."], educationalBenefits: ["Introduces early childhood learners to basic concepts of size and strength comparison.","Builds sportsmanship and turn-taking through collaborative classroom play.","Develops quick visual observation and early logical reasoning on touchscreens."], 
      
       title: 'Dino Tug-of-War', subtitle: 'Strength Showdown!', description: 'A fun dinosaur-themed tug-of-war educational game introducing early childhood students to basic concepts of size and strength comparison.', subject: 'Early Logic & Comparison', audience: 'Early Childhood (PAUD/TK) & Elementary', learningFocus: 'Basic logic, size and strength comparison' } },
  { id: 'tatap-hap', howToPlay: ["Perhatikan urutan pola atau warna yang menyala di layar.","Ingat baik-baik urutan tersebut.","Ketuk layar untuk mengulangi pola dengan urutan yang sama persis.","Tantangan akan semakin panjang dan cepat setiap ronde."], educationalBenefits: ["Melatih memori jangka pendek dan daya ingat visual.","Meningkatkan rentang konsentrasi (attention span).","Membangun fokus dan kecepatan respons."], title: 'Tatap Hap', subtitle: 'Mata Jeli', bgColor: '#38BDF8', image: 'https://raw.githubusercontent.com/deniranoptri/media/sibungas/Maskot%20Tatap%20hap.webp', url: 'https://paudgame.papaninteraktif.com/', description: "Latih fokus dan kejelian mata anak dalam mencari objek tersembunyi dengan cepat dan tepat.", subject: "Fokus Visual & Observasi", audience: "PAUD, SD", educationLevel: 'paud', learningFocus: "Ketelitian, fokus visual, dan observasi", tags: ['🧠 Logika'], categoryKeys: ['logic']
    
    
  },
  { id: 'cocok-logi', howToPlay: ["Perhatikan bentuk atau objek utama yang ditampilkan.","Cari bentuk pasangannya dari beberapa pilihan yang ada.","Tarik garis atau seret objek ke tempat yang memiliki siluet atau fungsi serupa.","Selesaikan semua pasangan untuk melanjutkan."], educationalBenefits: ["Mengenalkan logika relasi dan pengelompokan objek.","Melatih motorik halus saat menyentuh dan menarik objek.","Meningkatkan kemampuan identifikasi visual anak PAUD."], title: 'Cocok Logi', subtitle: 'Puzzle Anak', bgColor: '#F472B6', image: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgh9z0_DMiTSAxcExp51aoOM_rTAzF34WulrWOcaIqIEoB0oir87qVzTDgcgZNTXMAwYLZOE6pF4M7IoNc0I4KkckJvS10YovN-3Zi3KbOXTGzhE00gC4iiobRfQk16xkdgxEa8aeD7uNl3fQXaw3K7GZn0cZSk3WCyAL1vOumbDAxEJCBCylEHYFzEkAs/s320/Maskot%20Cocok%20Logi.png', url: 'https://logic.papaninteraktif.com/', description: "Permainan puzzle sederhana yang dirancang khusus untuk anak. Pasangkan bentuk dengan tempat yang sesuai.", subject: "Logika & Pengenalan Pola", audience: "PAUD, SD", educationLevel: 'paud', learningFocus: "Pengenalan bentuk, warna, dan motorik halus", tags: ['🧠 Logika'], categoryKeys: ['logic']
    
    
  },
  { id: 'mesin-koleksi', howToPlay: ["Sentuh layar untuk memasukkan koin virtual.","Tarik tuas atau putar tombol pada mesin Gacha.","Buka kapsul yang keluar untuk melihat hadiah hewan atau bentuk.","Kumpulkan semua kejutan di rak koleksi."], educationalBenefits: ["Mengenalkan konsep sebab dan akibat secara sederhana.","Memberikan stimulus hadiah (reward) untuk eksplorasi.","Melatih motorik tangan dan kesabaran."], title: 'Mesin Gacha', subtitle: 'Buka Kejutan', bgColor: '#C084FC', image: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjZYkahisT2k4glee7vD6C-pWSGUmfHmP6kd2SNrPYoQW8RG7eXe_lI0PY5hq0-kAIypfrLi4fMNM3Uc61Rn_9aLhVIJP3UEuhQKvjD-gcYsvHyuCJZJXTyWBTOsGv5Bn42hiAfungfvuOY1t3eNUULQYaoNAJ05Y4Ih97lG0aIaUb7t6qojTkCsJHd8XE/s320/Gemini_Generated_Image_i73h4qi73h4qi73h.png', url: 'https://lucky.papaninteraktif.com/', description: "Tarik tuas mesin Gacha virtual dan dapatkan berbagai kejutan menarik di dalamnya!", subject: "Kuis Interaktif & Media Ajar Kelas", audience: "PAUD, SD", educationLevel: 'paud', learningFocus: "Mengenal konsep sebab-akibat sederhana", tags: ['🎯 Ice Breaking'], categoryKeys: ['ice-breaking']
    
    
  },
  { id: 'pendekar-balon', howToPlay: ["Dengarkan instruksi angka atau huruf yang harus dicari.","Perhatikan balon-balon terbang yang membawa angka atau huruf.","Ketuk (pop) balon yang membawa target yang tepat.","Jangan ketuk balon yang membawa jawaban salah."], educationalBenefits: ["Melatih pengenalan dini pada huruf alfabet dan angka.","Meningkatkan koordinasi mata-tangan dan respons motorik.","Melatih pendengaran dan instruksi selektif."], title: 'Pendekar Balon', subtitle: 'Penjaga Angka', bgColor: '#FB923C', image: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgqyrmLKQOwzf_CjWeVhX1gNfLd3FOWfItQD2u2N-uyXQfhm_g3DU3Longky_9ilZJKYbzjyOItwlZFTLPJ2ChIC0iPIMJk0bzD0VDwgjmirToCNwUoPRR_ZZvvvUpwSnIVMreKg8zFShF9tv6MPh49iGH7AyBUcy5Acu454tYkgoJKpYydOGLQYd-CSuA/s320/Maskot%20Pendekar%20Balon.png', url: 'https://pop.papaninteraktif.com/', description: "Bantu Pendekar Balon menjaga angka dan huruf yang berterbangan. Cara interaktif mengenalkan simbol dasar pada anak.", subject: "Literasi & Numerasi Awal", audience: "PAUD, SD", educationLevel: 'paud', learningFocus: "Pengenalan dasar huruf alfabet dan angka", tags: ['📚 Literasi', '🔢 Numerasi'], categoryKeys: ['literacy', 'numeracy']
    
    
  },
  { id: 'detektif-cilik', howToPlay: ["Lihat daftar benda yang harus ditemukan di panel bawah.","Telusuri gambar pemandangan yang penuh dengan berbagai objek.","Ketuk benda yang tersembunyi jika kamu menemukannya.","Gunakan kaca pembesar jika kesulitan mencari benda yang kecil."], educationalBenefits: ["Meningkatkan fokus dan ketelitian visual (visual scanning).","Menambah perbendaharaan kosakata benda sehari-hari.","Melatih kesabaran dalam observasi."], title: 'Detektif', subtitle: 'Cari Benda', bgColor: '#2DD4BF', isNew: true, image: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEj3vJ6-0Wd7vFqMW8KsmfF8k7A2KpEuK76G_UH3pZiI6CC3R1y7egNHibNWf1CLzJvjQxOVMmOrCfjdmolqUAnmnVSJzgiBo6YXvWCJR1YHy_MjC7hJOuSiav1tVO3kYRod5ozxYbudMg-21ZpzAdgS_iSYYtnmdFmr4sZV29dK-ELuDv_rDSMWFRZooAM/s320/Maskot%20Detektif%20Cilik.png', url: 'https://gamedetektif.papaninteraktif.com/', description: "Jadilah detektif cilik yang hebat! Cari dan temukan berbagai benda tersembunyi di sekitar kita.", subject: "Observasi & Kosakata Benda", audience: "PAUD, SD", educationLevel: 'paud', learningFocus: "Fokus, konsentrasi, dan pengenalan kosakata benda", tags: ['🧠 Logika'], categoryKeys: ['logic']
    
    
  },
  { id: 'mewarnai', howToPlay: ["Pilih sketsa gambar sayuran yang ingin diwarnai.","Pilih warna dari palet di sebelah layar.","Ketuk area kosong pada gambar untuk mengisi warna (fill).","Campurkan berbagai warna untuk membuat karyamu lebih hidup."], educationalBenefits: ["Mengembangkan kreativitas dan ekspresi seni anak.","Mengenalkan berbagai jenis sayuran sehat secara visual.","Meningkatkan pengenalan warna dasar dan kombinasi."], title: 'Sayuran', subtitle: 'Hijau Bergizi', bgColor: '#FBBF24', isNew: true, image: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjNyS2UfjDZkxdXHsPWZki6K3Lw7WUQae5JpGzg-Z55VGq4fQCSDMLZ4fBziHkM4YSIJIbW5TJs_mro8Tlalb3LCXzASV_T_2ErR26VRXgpMDcgoODOGmlI_BrCW-loCkAxnrwTQolYLv_5Mwn9fZ2l8kOcY5r1C0OCYkxmCP5dal7BQT9RMcWGsWnlnRU/s320/Maskot%20Game.png', url: 'https://veggie.papaninteraktif.com//', description: "Aktivitas mewarnai digital bertema sayuran. Mengenalkan jenis-jenis sayur bergizi sambil menyalurkan kreativitas.", subject: "Seni Rupa Awal & Pengenalan Sayuran", audience: "PAUD, SD", educationLevel: 'paud', learningFocus: "Kreativitas seni, pengenalan warna, dan literasi nama sayur", tags: ['📚 Literasi'], categoryKeys: ['literacy']
    
    
  },
  { id: 'belajar-angka', howToPlay: ["Pilih dua tabung reaksi yang berisi warna dasar (merah, kuning, biru).","Tuangkan isi kedua tabung ke dalam gelas ukur.","Aduk perlahan dan perhatikan perubahan warna yang terjadi.","Coba temukan semua kombinasi warna sekunder yang mungkin."], educationalBenefits: ["Mengenalkan teori warna dasar dan pencampuran warna.","Memberikan pengalaman observasi eksperimen sains sederhana.","Merangsang rasa ingin tahu logis."], title: 'Lab Warna', subtitle: 'Campur Warna', bgColor: '#4ADE80', isNew: true, image: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhQyO-RQE7XJ3UUTukrLgt4qFFs71LcUHljrMwvRK9mjlALyLBWyQjsdg56v3ovip6VZCD8MMeeHfUrtijl86SLKPWyvv9BWah6AC_TfXUHZuBzjDnq0x3lfoAtTJSG1883EwdJGslxoVStOAHKwWNM4d64CHgqQ8JE5H2eVzFrx9gNFsf7Vkra8-9N5e8/s320/Maskot%20Lab%20Warna.png', url: 'https://color.papaninteraktif.com/', description: "Bermain di laboratorium ajaib untuk bereksperimen mencampur berbagai warna dasar menjadi warna baru.", subject: "Sains Awal & Teori Warna", audience: "PAUD, SD", educationLevel: 'paud', learningFocus: "Eksperimen sains dasar dan pengenalan teori warna", tags: ['🧠 Logika'], categoryKeys: ['logic']
    
    
  },
  { id: 'Aksi Ambulans', howToPlay: ["Perhatikan mobil Ambulans dan kendaraan lain yang menghalangi jalan.","Geser kendaraan lain maju atau mundur untuk membuat jalan keluar.","Arahkan Ambulans keluar dari area parkir menuju rumah sakit.","Selesaikan teka-teki dengan jumlah geseran sesedikit mungkin."], educationalBenefits: ["Melatih pemikiran logis dan perencanaan spasial.","Meningkatkan kemampuan pemecahan masalah (problem solving).","Mengenalkan konsep simpati untuk memberikan jalan pada Ambulans."], title: 'Ambulans', subtitle: 'Bantu Lewat!', bgColor: '#60A5FA', image: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEihsM6WEEihH2V1lHzknn88nmzhzzq3rolgQj22RoI7QaU8CDjDikIz8AL0IuLJ85qNhEoaHAZf-cYtAcK2DIEc6RcUo7QzyInkqrlaDzvLEG32oduhPjBVKhfNAQGBX5j_blxoL4rUcznSZs0XR9e3CLIaMPzILvl8nlJRRTtg6mAhEzXD0fD3SUWBETQ/s320/ambulance.png', url: 'https://gamelogika.papaninteraktif.com//', description: "Buka jalan dan bantu mobil Ambulans melewati kemacetan agar cepat sampai ke rumah sakit.", subject: "Logika Spasial & Pemecahan Masalah", audience: "PAUD, SD", educationLevel: 'paud', learningFocus: "Logika spasial dan pemecahan masalah sederhana", tags: ['🧠 Logika'], categoryKeys: ['logic']
    
    
  },
  { id: 'Gass Damkar', howToPlay: ["Perhatikan titik sumber api yang menyala di gedung.","Arahkan selang air dengan memutar sudut pancuran.","Hitung kekuatan semprotan agar air tepat mengenai api.","Padamkan seluruh titik api sebelum waktu habis."], educationalBenefits: ["Melatih koordinasi visual dan perhitungan sudut sederhana.","Meningkatkan motorik halus dalam mengendalikan objek di layar.","Mengenalkan profesi petugas pemadam kebakaran dan keselamatan dasar."], title: 'Damkar', subtitle: 'Padamkan Api', bgColor: '#FB7185', isNew: true, image: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjgcYRWzMzh38PGy9b3gBodByXgdDjpYToSZTw-jCY_CThnWb0JmJcCrbaxU782JT5f386kQph6tadgRHX16rFmz1r4IkR-YvpKLqd1aGHGl35u2zWp-mCqkpDJbGLx6lGuIwaJoUtgzWmckD_RzTvcFOxCaUKT6AlS1hcUraO57fuJFRGdYFMhsD_Nvnc/s320/pemadam%20(1).png', url: 'https://braingame.papaninteraktif.com//', description: "Bantu petugas pemadam kebakaran (Damkar) mengarahkan selang air untuk memadamkan api dengan tepat.", subject: "Koordinasi Visual-Motorik & Keselamatan", audience: "PAUD, SD", educationLevel: 'paud', learningFocus: "Koordinasi visual dan motorik anak", tags: ['🎯 Ice Breaking', '🧠 Logika'], categoryKeys: ['ice-breaking', 'logic']
    
    
  },
  { id: 'Jalur Huruf', howToPlay: ["Pilih huruf alfabet yang ingin dipelajari.","Perhatikan titik awal dan tanda panah panduan.","Gunakan jari untuk menelusuri garis (tracing) mengikuti arah panah.","Selesaikan tarikan garis tanpa terputus hingga huruf terbentuk."], educationalBenefits: ["Melatih memori otot dan persiapan menulis secara fisik.","Mengenalkan bentuk baku huruf alfabet.","Meningkatkan koordinasi mata dan tangan secara presisi."], title: 'Jalur Huruf', subtitle: 'Belajar Menulis', bgColor: '#F87171', image: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEi-rC7JTiN9mmqQOOkI8JTpogtFcjvn77GhLme6oe6Qs0bhzEvAh3HA0wWo1MtmrKt25WWZ_Rs6fKucwoEd5Wah5EV3ZkkWx9pV8-NGJnyemCHShdJhw5OhFXYQNLLJMcunaf5TjC_s6HgBzcwHVpdfPFz8WBZeuXAjB9Jw79GAmZQDHi4wxfo8a_D-1ak/s320/Maskot%20Jalur%20Huruf.png', url: 'https://gamehuruf.papaninteraktif.com//', description: "Media interaktif untuk membimbing anak belajar menulis huruf dengan mengikuti pola garis (tracing).", subject: "Literasi Awal & Pra-Menulis", audience: "PAUD, SD", educationLevel: 'paud', learningFocus: "Persiapan menulis, motorik halus, dan bentuk huruf", tags: ['📚 Literasi'], categoryKeys: ['literacy']
    
    
  },
  { id: 'Petualangan Satu Garis', howToPlay: ["Perhatikan sekumpulan titik yang membentuk suatu pola atau bentuk.","Mulai dari satu titik awal.","Tarik garis menghubungkan seluruh titik tanpa mengangkat jari.","Selesaikan teka-teki tanpa melewati garis yang sama dua kali."], educationalBenefits: ["Melatih logika alur dan pemikiran topologi dasar.","Meningkatkan konsentrasi dan perencanaan langkah.","Melatih kesabaran anak dalam mencoba berbagai alternatif solusi."], title: 'Satu Garis', subtitle: 'Mengenal Bentuk', bgColor: '#81D4FA', image: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiLJbwFiZwMEryEsFJCM5jGA6ybRiJIE10wGi_-KGB_BiWjdSVeeMeap-Hm7eLyFB047pW7fLJDcIF2t4gyDmykyhsZNhYsMWtgkD4AAb2xiBQ2WRUMKWjgFe4XAawx03bqEC6H2z3NF6mk_aNaFc43m7ru4ul2akQ8Y7QcLcOolGqlwF1VGSIxvi1v7yI/s320/Maskot%20Satu%20Garis.png', url: 'https://gamegaris.papaninteraktif.com/', description: "Hubungkan titik-titik dengan satu tarikan garis tanpa terputus untuk membentuk sebuah pola.", subject: "Logika Alur & Perencanaan Gerak", audience: "PAUD, SD", educationLevel: 'paud', learningFocus: "Logika alur, perencanaan gerak, dan fokus", tags: ['🧠 Logika'], categoryKeys: ['logic']
    
    
  },
  { id: 'gabung-ceria', howToPlay: ["Perhatikan objek (buah atau bentuk) yang muncul di atas layar.","Geser objek ke kiri atau kanan untuk menentukan posisi jatuh.","Jatuhkan objek agar menyentuh objek lain yang identik.","Dua objek identik akan bergabung menjadi satu objek yang lebih besar."], educationalBenefits: ["Mengenalkan konsep ukuran dan hukum fisika sentuhan ringan.","Melatih perencanaan spasial agar tumpukan tidak melewati batas.","Meningkatkan strategi visual secara menyenangkan."], title: 'Gabung Ceria', subtitle: 'Tarik Kejutan', bgColor: '#A3E635', image: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEimxD0LG01Unp6sbm11VxHGr6Z83s1I1KrcrELL9K9Wxzaq0RTlZF9PlzWCm2fzmijJz0CjttBZ1qQJ5n61QEtxl_4JKfxJ0TRjE4F4-LRWsPaEyc4D3KZMf0na0Vc0ckcjRGXG7_pGsNBKuUztxTdteHNuu8uI4kUIob5p7b-VoU4KDGNGOoQSMp7taT8/s320/Maskot%20Gabung.png', url: 'https://suika.papaninteraktif.com/', description: "Permainan menjatuhkan dan menggabungkan objek serupa agar menjadi lebih besar (gaya permainan Suika).", subject: "Logika Ruang & Fisika Sederhana", audience: "PAUD, SD", educationLevel: 'general', learningFocus: "Logika ruang dan fisika sederhana", tags: ['🎯 Ice Breaking', '🧠 Logika'], categoryKeys: ['ice-breaking', 'logic']
    
    
  },
  { id: 'dunia-hewan', howToPlay: ["Lihat hewan lucu yang sedang lapar di layar.","Perhatikan berbagai jenis makanan yang disediakan di sekitarnya.","Tarik makanan yang tepat dan berikan kepada hewan tersebut (misal: pisang untuk monyet).","Pelajari respons gembira hewan saat diberi makanan yang benar."], educationalBenefits: ["Mengenalkan pengetahuan dasar IPA tentang jenis hewan dan makanannya.","Melatih kemampuan klasifikasi dan pencocokan.","Membangun rasa empati terhadap makhluk hidup."], title: 'Dunia Hewan', subtitle: 'Beri Makan', bgColor: '#FDBA74', variant: 'light', image: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhQsVd79ecJeB_TWaM-8LRX9FMjShTHGfyhyphenhyphen0szj6TArbAPRs_lkJgYZJ8yOySBV00TuahoObLz9gcrExuvXPVUf49qIZCC4CHGChsfIgu1ZRtv3shnsUhDVSIAMT5V-jkcqpMqKnsmLMniLmMozFx0nqxj6RkG7ZfxSRwYvH_qO0BQD3Ed3HVFA8Titlg/s320/Maskot%20Game%20Dunia%20Hewan.png', url: 'https://animal-match-kids.papaninteraktif.com/', description: "Mengenal jenis makanan setiap hewan. Pasangkan makanan yang tepat untuk satwa kesayanganmu.", subject: "Sains Awal & Pengenalan Satwa", audience: "PAUD, SD", educationLevel: 'paud', learningFocus: "Pengetahuan alam dasar dan logika mencocokkan", tags: ['🧠 Logika'], categoryKeys: ['logic']
    
    
  }
];

// ==========================================
// KOMPONEN PENDUKUNG (Aksesibilitas Tinggi)
// ==========================================
const QRCodeModal = ({ isOpen, onClose, locale = 'id' }: { isOpen: boolean, onClose: () => void, locale?: SupportedLocale }) => {
  if (!isOpen) return null;
  const tr = getTranslations(locale).qrWidget;
  return (
    <div className="fixed inset-0 z-[10000] flex items-center justify-center p-4 bg-[#0C1A69]/90 backdrop-blur-md animate-fadeIn" role="dialog" aria-modal="true" aria-labelledby="qr-title">
      <div className="relative bg-white p-6 md:p-10 rounded-[40px] shadow-2xl max-w-lg w-full flex flex-col items-center animate-zoomIn">
        <button onClick={onClose} aria-label={tr.closeAriaLabel} className="absolute -top-4 -right-4 bg-red-500 text-white w-12 h-12 rounded-full font-black shadow-lg hover:scale-110 transition-transform flex items-center justify-center border-4 border-white">✕</button>
        <h2 id="qr-title" className="text-2xl font-black text-[#0C1A69] mb-2 text-center uppercase tracking-tight leading-none">{tr.modalTitle}</h2>
        <p className="text-sm text-gray-500 font-bold mb-6 text-center">{tr.modalSubtitle}</p>
        <div className="bg-[#DDEBF8] p-4 rounded-3xl border-4 border-[#0C1A69]/10">
          <img src={SIDEBAR_IMAGE_URL} alt={tr.qrImageAlt} width="320" height="320" className="w-64 h-64 md:w-80 md:h-80 object-contain" />
        </div>
        <button onClick={onClose} aria-label={tr.closeAriaLabel} className="mt-8 px-8 py-4 bg-[#0C1A69] text-white rounded-2xl font-black shadow-lg hover:bg-blue-700 transition-colors w-full uppercase tracking-wider">{tr.closeButton}</button>
      </div>
    </div>
  );
};

const SidebarImageWidget = ({ onClick, locale = 'id' }: { onClick: () => void, locale?: SupportedLocale }) => {
  const tr = getTranslations(locale).qrWidget;
  return (
    <button onClick={onClick} aria-label={tr.openAriaLabel} className="w-full flex flex-col items-center justify-center mb-3 group perspective-1000 cursor-pointer border-none bg-transparent appearance-none">
      <div className="relative min-h-[120px] md:min-h-[150px] w-full flex items-center justify-center p-2 md:p-3 bg-white/30 backdrop-blur-sm rounded-2xl border border-white/50 shadow-sm transition-all duration-500 group-hover:shadow-lg group-hover:scale-[1.02] group-hover:bg-white/50">
        <div className="relative overflow-hidden rounded-xl">
           <img src={SIDEBAR_IMAGE_URL} alt="" width="144" height="144" loading="eager" fetchPriority="high" className="w-28 md:w-36 h-auto object-contain transform transition-transform duration-500 group-hover:scale-110" />
           <div className="absolute inset-0 bg-[#0C1A69]/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 3 21 3 21 9"></polyline><polyline points="9 21 3 21 3 15"></polyline><line x1="21" y1="3" x2="14" y2="10"></line><line x1="3" y1="21" x2="10" y2="14"></line></svg>
           </div>
        </div>
      </div>
      <span className="text-[10px] font-black text-[#0C1A69]/50 mt-1 uppercase tracking-tighter">{tr.clickToEnlarge}</span>
    </button>
  );
};

const ModeSwitcher = ({ gameMode, setGameMode, playSound, locale = 'id' }: { gameMode: GameMode, setGameMode: (mode: GameMode) => void, playSound: (type: 'pop' | 'bloop') => void, locale?: SupportedLocale }) => {
  const tr = getTranslations(locale).modeSwitcher;
  return (
    <div className="w-full flex flex-col items-center">
      <span className="text-[9px] md:text-[10px] font-black text-[#0C1A69] uppercase tracking-widest mb-1.5 animate-pulse drop-shadow-sm">{tr.prompt}</span>
      <div className="bg-white/60 p-1.5 rounded-2xl flex relative w-full shadow-md border-2 border-white/80 backdrop-blur-md overflow-visible">
        <div className={`absolute top-1.5 bottom-1.5 w-[calc(50%-6px)] rounded-xl transition-all duration-500 shadow-lg ${gameMode === 'general' ? 'left-1.5 bg-[#0C1A69]' : 'left-[calc(50%+4px)] bg-gradient-to-r from-pink-400 to-purple-500'}`} />
        <button onClick={() => { playSound('pop'); setGameMode('general'); }} aria-label={tr.generalAriaLabel} className={`relative flex-1 py-2 md:py-2.5 text-xs md:text-sm font-black uppercase tracking-wider rounded-xl transition-colors duration-300 z-10 flex items-center justify-center gap-1.5 ${gameMode === 'general' ? 'text-white' : 'text-[#0C1A69]/80 hover:bg-white/50'}`}>
          <span className="text-base md:text-lg drop-shadow-md">🎓</span><span>{tr.general}</span>
        </button>
        <button onClick={() => { playSound('pop'); setGameMode('kids'); }} aria-label={tr.juniorAriaLabel} className={`relative flex-1 py-2 md:py-2.5 text-xs md:text-sm font-black uppercase tracking-wider rounded-xl transition-colors duration-300 z-10 flex items-center justify-center gap-1.5 ${gameMode === 'kids' ? 'text-white' : 'text-[#0C1A69]/80 hover:bg-white/50'}`}>
          <span className="text-base md:text-lg drop-shadow-md">🎈</span><span>{tr.junior}</span>
          {gameMode === 'general' && (<span className="absolute -top-3 -right-2 bg-red-500 text-white text-[8px] md:text-[9px] px-2 py-0.5 rounded-full shadow-md border-2 border-white animate-bounce whitespace-nowrap">{tr.checkHere}</span>)}
        </button>
      </div>
    </div>
  );
};

// ==========================================
// KOMPONEN PENGANTAR EDUGAME
// ==========================================
const EduGameIntro = ({ lang = "id" }: { lang?: "id" | "en" }) => (
  <section className="bg-white/80 backdrop-blur-sm rounded-2xl p-5 md:p-6 mb-6 shadow-sm border border-white/50">
    <h1 className="text-xl md:text-2xl font-black text-[#0C1A69] mb-3">{lang === "en" ? "Educational Games & Interactive Learning Media" : "Game Edukasi & Media Pembelajaran Interaktif"}</h1>
    <p className="text-sm md:text-base text-[#0C1A69]/80 leading-relaxed font-medium">
      {lang === 'en' ? (
        <>Welcome to the <strong>Papan Interaktif</strong> digital portal. We provide a diverse collection of interactive <strong>educational games</strong> designed for children and students to learn through play. Our game collection includes activities to sharpen literacy, numeracy, and logic, and can be used by teachers as <strong>interactive learning media</strong> and classroom ice breakers. Explore the GENERAL mode (Elementary, Middle, High School), or JUNIOR mode (Early Childhood, Elementary) which contains basic learning activities.</>
      ) : (
        <>Selamat datang di portal digital <strong>Papan Interaktif</strong>. Kami menyediakan berbagai koleksi <strong>game edukasi</strong> interaktif yang dirancang agar anak dan siswa dapat belajar sambil bermain. Koleksi permainan kami mencakup aktivitas untuk mengasah literasi, numerasi, dan logika, serta dapat digunakan oleh guru sebagai <strong>media pembelajaran interaktif</strong> dan ice breaking di kelas. Silakan jelajahi mode UMUM (SD, SMP, SMA), atau mode JUNIOR (PAUD, SD) yang berisi aktivitas belajar dasar.</>
      )}
    </p>
  </section>
);

// ==========================================
// KOMPONEN TANTANGAN HARIAN (Ganti Otomatis - WITA Rotation Engine)
// ==========================================
const DailyChallenge = ({ onClickGame, lang = 'id' }: { onClickGame: (id: string) => void, lang?: 'id' | 'en' }) => {
  const allGames = [...generalGames, ...kidsGames].filter(g => g.url && g.id);
  
  if (allGames.length === 0) return null;

  // State inisialisasi kalender WITA (Asia/Makassar, UTC+8)
  const [currentWitaDay, setCurrentWitaDay] = useState<number>(() => getWitaEpochDay());

  // Automatic midnight rollover: Jadwalkan pembaruan tepat saat pergantian hari 00:00:00 WITA
  useEffect(() => {
    let timerId: ReturnType<typeof setTimeout> | undefined;

    const scheduleNextMidnight = () => {
      const msUntilMidnight = getMsUntilNextWitaMidnight();
      // Tambahkan safety buffer 250ms agar pasti telah melewati batas 00:00:00 WITA
      timerId = setTimeout(() => {
        setCurrentWitaDay(getWitaEpochDay());
        scheduleNextMidnight();
      }, msUntilMidnight + 250);
    };

    scheduleNextMidnight();

    return () => {
      if (timerId) clearTimeout(timerId);
    };
  }, []);

  // Ambil rekomendasi game harian berdasarkan rotasi deterministik
  const dailyResult = getDailyGame(allGames, currentWitaDay);
  if (!dailyResult || !dailyResult.game) return null;

  const challengeGame = dailyResult.game;
  const challengeCard = resolveProductCardData(challengeGame, lang);
  const gameUrl = getDailyChallengeGameUrl(challengeGame.id, lang);

  const dailyTr = getTranslations(lang).dailyChallenge;
  const label = dailyTr.label;
  const cta = dailyTr.cta;
  
  const title = challengeCard.officialName;
  const subtitle = challengeCard.subtitle;
  const displayText = subtitle ? `${title}: ${subtitle}` : title;
  
  const gradients = [
    "bg-gradient-to-r from-pink-400 to-rose-500",
    "bg-gradient-to-r from-yellow-400 to-orange-500",
    "bg-gradient-to-r from-emerald-400 to-green-500",
    "bg-gradient-to-r from-lime-400 to-green-600",
    "bg-gradient-to-r from-blue-400 to-indigo-500",
    "bg-gradient-to-r from-cyan-400 to-blue-500",
    "bg-gradient-to-r from-red-400 to-rose-600"
  ];
  const icons = ["🎮", "🎯", "🌟", "🚀", "🔥", "✨", "🏆"];
  
  const bg = gradients[Math.abs(currentWitaDay) % gradients.length];
  const icon = icons[Math.abs(currentWitaDay) % icons.length];

  return (
    <a 
      href={gameUrl}
      onClick={(e) => {
        if (challengeGame?.url) {
          e.preventDefault();
          onClickGame(challengeGame.id);
        }
      }}
      className={`block w-full ${bg} text-white p-3 md:p-4 rounded-2xl shadow-md mb-6 cursor-pointer transform transition-all duration-300 hover:scale-[1.02] hover:shadow-xl border-2 border-white/50 animate-fadeIn focus:outline-none focus:ring-4 focus:ring-white/50`}
      aria-label={displayText}
    >
      <div className="flex items-center justify-between group">
        <div className="flex items-center gap-3 md:gap-4">
          <span className="text-3xl md:text-4xl group-hover:animate-bounce drop-shadow-md">
            {icon}
          </span>
          <div className="flex flex-col">
            <span className="text-[9px] md:text-[10px] font-black uppercase tracking-widest text-white/80 mb-0.5">
              {label}
            </span>
            <span className="text-sm md:text-base font-bold leading-tight drop-shadow-sm line-clamp-1">
              {displayText}
            </span>
          </div>
        </div>
        <div className="bg-white/20 px-3 py-2 rounded-xl group-hover:bg-white/30 transition-colors hidden sm:block shrink-0">
          <span className="text-xs font-black uppercase tracking-wider">{cta}</span>
        </div>
      </div>
    </a>
  );
};
// ==========================================
// KOMPONEN SAPAAN WAKTU (Elegan & Ringan)
// ==========================================
const SapaanWaktu = ({ locale = 'id' }: { locale?: SupportedLocale }) => {
  const tr = getTranslations(locale).greetings;
  const hour = new Date().getHours();
  let sapaan = tr.default;
  let ikon = "👋";

  if (hour >= 5 && hour < 11) {
    sapaan = tr.morning;
    ikon = "🌅";
  } else if (hour >= 11 && hour < 15) {
    sapaan = tr.afternoon;
    ikon = "☀️";
  } else if (hour >= 15 && hour < 18) {
    sapaan = tr.evening;
    ikon = "🌇";
  } else {
    sapaan = tr.night;
    ikon = "🌙";
  }

  return (
    <div className="mb-4 flex items-center gap-2 text-[#0C1A69] animate-fadeIn">
      <span className="text-2xl md:text-3xl animate-pulse">{ikon}</span>
      <h2 className="text-sm md:text-lg font-black tracking-wide drop-shadow-sm">{sapaan}</h2>
    </div>
  );
};

// ==========================================
// KOMPONEN UTAMA (Struktur Berlapis Anti-CLS)
// ==========================================


// CENTRALIZED LOCALE ENGINE DELEGATION (PR03F-03)
export const getDailyChallengeGameUrl = (gameId: string, lang: SupportedLocale): string => {
  return getProductNavigationPath(gameId, lang);
};

const clearHreflangs = () => {
  const links = document.querySelectorAll('link[rel="alternate"][hreflang]');
  links.forEach(link => link.remove());
};

// Static prerender discovery compatibility table for locked generate_route_prerender.js.
// Tree-shaken from production JS bundle (unused at runtime); runtime routing uses localeEngine.ts exclusively.
const _prerenderArticleRouteDiscovery = (locale: 'id' | 'en', pathType: string) => {
  if (locale === 'id' && pathType === 'jurnal-guru/memaksimalkan-ifp-sebagai-media-pembelajaran-interaktif') { return { locale, type: 'articleIfpMedia' }; }
  else if (locale === 'id' && pathType === 'jurnal-guru/panduan-menggunakan-ifp-untuk-pembelajaran-interaktif-di-kelas') { return { locale, type: 'articleGuideIfp' }; }
  else if (locale === 'id' && pathType === 'jurnal-guru/aktivitas-pembelajaran-interaktif-menggunakan-ifp-di-kelas') { return { locale, type: 'articleIfpActivities' }; }
  else if (locale === 'id' && pathType === 'jurnal-guru/aktivitas-matematika-interaktif-menggunakan-ifp-di-kelas') { return { locale, type: 'articleMathIfp' }; }
  else if (locale === 'id' && pathType === 'jurnal-guru/pembelajaran-matematika-interaktif-menggunakan-ifp') { return { locale, type: 'articleMatematikaIfp' }; }
  else if (locale === 'id' && pathType === 'jurnal-guru/aktivitas-ipa-interaktif-menggunakan-ifp-di-kelas') { return { locale, type: 'articleIpaIfp' }; }
  else if (locale === 'id' && pathType === 'jurnal-guru/aktivitas-bahasa-indonesia-interaktif-menggunakan-ifp-di-kelas') { return { locale, type: 'articleBahasaIfp' }; }
  else if (locale === 'id' && pathType === 'jurnal-guru/pembelajaran-bahasa-indonesia-interaktif-menggunakan-ifp') { return { locale, type: 'articleBahasaIndonesiaIfp' }; }
  else if (locale === 'id' && pathType === 'jurnal-guru/pembelajaran-bahasa-inggris-interaktif-menggunakan-ifp') { return { locale, type: 'articleEnglishIfp' }; }
  else if (locale === 'id' && pathType === 'jurnal-guru/aktivitas-ips-interaktif-menggunakan-ifp-di-kelas') { return { locale, type: 'articleAktivitasIpsIfp' }; }
  else if (locale === 'id' && pathType === 'jurnal-guru/pembelajaran-ips-interaktif-menggunakan-ifp') { return { locale, type: 'articleIpsIfp' }; }
  else if (locale === 'id' && pathType === 'jurnal-guru/gamifikasi-pembelajaran-menggunakan-ifp') { return { locale, type: 'articleGamificationIfp' }; }
  else if (locale === 'en' && pathType === 'journal/gamification-using-interactive-flat-panel') { return { locale, type: 'articleGamificationIfpEn' }; }
  else if (locale === 'id' && pathType === 'jurnal-guru/pembelajaran-steam-menggunakan-ifp') { return { locale, type: 'articleSteamIfp' }; }
  else if (locale === 'id' && pathType === 'jurnal-guru/pembelajaran-sosial-emosional-menggunakan-ifp') { return { locale, type: 'articlePseIfp' }; }
  else if (locale === 'en' && pathType === 'journal/social-emotional-learning-using-interactive-flat-panel') { return { locale, type: 'articlePseIfpEn' }; }
  else if (locale === 'id' && pathType === 'jurnal-guru/pembelajaran-berbasis-inkuiri-menggunakan-ifp') { return { locale, type: 'articleInkuiriIfp' }; }
  else if (locale === 'id' && pathType === 'jurnal-guru/flipped-classroom-menggunakan-ifp') { return { locale, type: 'articleFlippedIfp' }; }
  else if (locale === 'id' && pathType === 'jurnal-guru/blended-learning-station-rotation-menggunakan-ifp') { return { locale, type: 'articleStationRotationIfp' }; }
  else if (locale === 'id' && pathType === 'jurnal-guru/pembelajaran-berbasis-visual-menggunakan-ifp') { return { locale, type: 'articleVisualIfp' }; }
  else if (locale === 'id' && pathType === 'jurnal-guru/asesmen-formatif-menggunakan-ifp-di-kelas') { return { locale, type: 'articleAssessmentIfp' }; }
  else if (locale === 'id' && pathType === 'jurnal-guru/pembelajaran-kolaboratif-menggunakan-ifp-di-kelas') { return { locale, type: 'articleCollaborativeIfp' }; }
  else if (locale === 'id' && pathType === 'jurnal-guru/strategi-pengelolaan-kelas-menggunakan-ifp') { return { locale, type: 'articleClassroomManagementIfp' }; }
  else if (locale === 'id' && pathType === 'jurnal-guru/fitur-ifp-untuk-pembelajaran-interaktif') { return { locale, type: 'articleIfpFeatures' }; }
  else if (locale === 'id' && pathType === 'jurnal-guru/cara-memilih-ifp-untuk-pembelajaran-di-sekolah') { return { locale, type: 'articleChooseIfp' }; }
  else if (locale === 'id' && pathType === 'jurnal-guru/pembelajaran-berdiferensiasi-menggunakan-ifp-di-kelas') { return { locale, type: 'articleDifferentiatedIfp' }; }
  else if (locale === 'en' && pathType === 'journal/differentiated-learning-using-interactive-flat-panel') { return { locale, type: 'articleDifferentiatedIfpEn' }; }
  else if (locale === 'en' && pathType === 'journal/inquiry-based-learning-using-interactive-flat-panel') { return { locale, type: 'articleInkuiriIfpEn' }; }
  else if (locale === 'en' && pathType === 'journal/project-based-learning-using-interactive-flat-panel') { return { locale, type: 'articlePjblIfpEn' }; }
  else if (locale === 'en' && pathType === 'journal/steam-learning-using-interactive-flat-panel') { return { locale, type: 'articleSteamIfpEn' }; }
  else if (locale === 'en' && pathType === 'journal/flipped-classroom-using-interactive-flat-panel') { return { locale, type: 'articleFlippedIfpEn' }; }
  else if (locale === 'en' && pathType === 'journal/blended-learning-station-rotation-using-ifp') { return { locale, type: 'articleStationRotationIfpEn' }; }
  else if (locale === 'en' && pathType === 'journal/visual-learning-using-interactive-flat-panel') { return { locale, type: 'articleVisualIfpEn' }; }
  else if (locale === 'en' && pathType === 'journal/collaborative-learning-using-interactive-flat-panel') { return { locale, type: 'articleCollaborativeIfpEn' }; }
  else if (locale === 'en' && pathType === 'journal/formative-assessment-using-interactive-flat-panel') { return { locale, type: 'articleAssessmentIfpEn' }; }
  else if (locale === 'en' && pathType === 'journal/authentic-assessment-using-interactive-flat-panel') { return { locale, type: 'articleAuthenticAssessmentIfpEn' }; }
  else if (locale === 'en' && pathType === 'journal/reflective-learning-using-interactive-flat-panel') { return { locale, type: 'articleReflectiveLearningIfpEn' }; }
  else if (locale === 'en' && pathType === 'journal/cooperative-learning-using-interactive-flat-panel') { return { locale, type: 'articleCooperativeIfpEn' }; }
  else if (locale === 'en' && pathType === 'journal/classroom-management-using-interactive-flat-panel') { return { locale, type: 'articleClassroomManagementIfpEn' }; }
  else if (locale === 'en' && pathType === 'journal/diagnostic-assessment-using-interactive-flat-panel') { return { locale, type: 'articleDiagnosticIfpEn' }; }
  else if (locale === 'en' && pathType === 'journal/meaningful-learning-using-interactive-flat-panel') { return { locale, type: 'articleDeepLearningIfpEn' }; }
  else if (locale === 'id' && pathType === 'jurnal-guru/pembelajaran-mendalam-menggunakan-ifp-di-kelas') { return { locale, type: 'articleDeepLearningIfp' }; }
  else if (locale === 'id' && pathType === 'jurnal-guru/modul-ajar-menggunakan-ifp-untuk-pembelajaran-interaktif') { return { locale, type: 'articleModuleIfp' }; }
  else if (locale === 'id' && pathType === 'jurnal-guru/pembelajaran-inklusif-menggunakan-ifp-di-kelas') { return { locale, type: 'articleInclusiveIfp' }; }
  else if (locale === 'id' && pathType === 'jurnal-guru/pembelajaran-berbasis-proyek-menggunakan-ifp') { return { locale, type: 'articlePjblIfp' }; }
  else if (locale === 'id' && pathType === 'jurnal-guru/asesmen-diagnostik-menggunakan-ifp-di-kelas') { return { locale, type: 'articleDiagnosticIfp' }; }
  else if (locale === 'id' && pathType === 'jurnal-guru/refleksi-pembelajaran-menggunakan-ifp-di-kelas') { return { locale, type: 'articleReflectionIfp' }; }
  else if (locale === 'id' && pathType === 'jurnal-guru/literasi-digital-menggunakan-ifp-di-kelas') { return { locale, type: 'articleDigitalLiteracyIfp' }; }
  else if (locale === 'id' && pathType === 'jurnal-guru/asesmen-autentik-menggunakan-ifp-di-kelas') { return { locale, type: 'articleAuthenticAssessmentIfp' }; }
  else if (locale === 'id' && pathType === 'jurnal-guru/pembelajaran-berbasis-masalah-menggunakan-ifp') { return { locale, type: 'articlePblIfp' }; }
  else if (locale === 'en' && pathType === 'journal/problem-based-learning-using-interactive-flat-panel') { return { locale, type: 'articlePblIfpEn' }; }
  else if (locale === 'id' && pathType === 'jurnal-guru/pembelajaran-kooperatif-menggunakan-ifp') { return { locale, type: 'articleCooperativeIfp' }; }
  else if (locale === 'id' && pathType === 'jurnal-guru/game-seni-rupa-interaktif-menggunakan-ifp') { return { locale, type: 'articleSeniRupaIfp' }; }
  else if (locale === 'id' && pathType === 'jurnal-guru/game-pjok-interaktif-menggunakan-ifp') { return { locale, type: 'articlePjokIfp' }; }
  else if (locale === 'id' && pathType === 'jurnal-guru/game-pendidikan-pancasila-interaktif-menggunakan-ifp') { return { locale, type: 'articlePancasilaIfp' }; }
  else if (locale === 'id' && pathType === 'jurnal-guru/game-koding-kecerdasan-artifisial-ifp') { return { locale, type: 'articleKkaIfp' }; }
  else if (locale === 'id' && pathType === 'jurnal-guru/game-pendidikan-agama-islam-interaktif-ifp') { return { locale, type: 'articlePaiIfp' }; }
  else if (locale === 'id' && pathType === 'jurnal-guru/game-ifp') { return { locale, type: 'articleGameIfpId' }; }
  else if (locale === 'en' && pathType === 'journal/interactive-whiteboard-games') { return { locale, type: 'articleInteractiveWhiteboardGamesEn' }; }
  return null;
};
void _prerenderArticleRouteDiscovery;


const HomeSEOManager = ({ locale }: { locale: 'id' | 'en' }) => {
  useEffect(() => {
    const isEn = locale === 'en';
    const faqSchema = isEn
      ? {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: [
            {
              '@type': 'Question',
              name: 'What is Papan Interaktif?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'A digital platform providing a collection of free interactive educational games with no installation required.'
              }
            },
            {
              '@type': 'Question',
              name: 'What are interactive flat panel games?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Interactive Flat Panel games, interactive whiteboard games, or smartboard educational games are learning activities specifically designed for large touch screens in modern classrooms. They help teachers create engaging interactive classroom games through multi-touch technology.'
              }
            },
            {
              '@type': 'Question',
              name: 'Who can use it?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Our games are designed as educational games for kids and students across Early Childhood, Elementary, Middle, and High School. They are highly effective classroom games for teachers to use as ice breakers and interactive teaching activities.'
              }
            },
            {
              '@type': 'Question',
              name: 'Can the games be played on mobile phones and classroom boards?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Yes, these browser-based games are designed for modern web browsers across mobile phones, tablets, laptops, Interactive Flat Panels (IFP), interactive whiteboards, and smartboards, depending on each device’s browser and touch support.'
              }
            },
            {
              '@type': 'Question',
              name: 'Are these games free to play?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Yes, our entire collection of free educational games is 100% free for teachers and students to access without any subscription fees.'
              }
            },
            {
              '@type': 'Question',
              name: 'Are these games suitable for Early Childhood (PAUD/TK) and Elementary students?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Absolutely! We offer a dedicated JUNIOR Mode specifically for Early Childhood activities, as well as a GENERAL mode featuring basic numeracy and literacy challenges for Elementary, Middle, and High School students.'
              }
            },
            {
              '@type': 'Question',
              name: 'What is the difference between GENERAL and JUNIOR mode?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'GENERAL mode features logic, literacy, and numeracy challenges for Elementary through High School levels. JUNIOR mode focuses on basic activities for Early Childhood education.'
              }
            }
          ]
        }
      : {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: [
            {
              '@type': 'Question',
              name: 'Apa itu Papan Interaktif?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Platform digital yang menyediakan koleksi game pendidikan interaktif gratis tanpa perlu instalasi.'
              }
            },
            {
              '@type': 'Question',
              name: 'Apa itu game papan interaktif digital (PID)?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Game papan interaktif digital (PID) atau game IFP adalah game edukasi yang dirancang khusus untuk dimainkan di layar sentuh besar di kelas, membantu guru menciptakan aktivitas pembelajaran interaktif yang menyenangkan.'
              }
            },
            {
              '@type': 'Question',
              name: 'Siapa yang dapat menggunakannya?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Game belajar kami dirancang untuk mendukung pembelajaran bagi siswa dari tingkat PAUD, SD, SMP, hingga SMA. Seluruh permainan sangat cocok digunakan sebagai game untuk guru dalam mengisi ice breaking dan aktivitas kelas interaktif.'
              }
            },
            {
              '@type': 'Question',
              name: 'Apakah game dapat dimainkan di HP dan papan interaktif?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Ya, game berbasis web ini dirancang untuk browser modern pada HP, tablet, laptop, Interactive Flat Panel (IFP), papan tulis interaktif, dan smartboard sesuai dukungan browser dan layar masing-masing perangkat.'
              }
            },
            {
              '@type': 'Question',
              name: 'Apakah game ini gratis?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Ya, seluruh koleksi game edukasi interaktif gratis kami 100% gratis untuk diakses oleh guru dan siswa tanpa perlu biaya berlangganan.'
              }
            },
            {
              '@type': 'Question',
              name: 'Apakah cocok untuk anak usia dini (PAUD/TK) dan siswa SD?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Sangat cocok! Kami menyediakan Mode JUNIOR khusus untuk aktivitas PAUD/TK, serta mode UMUM yang berisi materi numerasi dan literasi dasar untuk siswa SD, SMP, hingga SMA.'
              }
            },
            {
              '@type': 'Question',
              name: 'Apa perbedaan mode UMUM dan JUNIOR?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Mode UMUM berisi tantangan logika, literasi, dan numerasi untuk tingkat SD hingga SMA. Mode JUNIOR difokuskan pada aktivitas dasar untuk anak usia dini (PAUD/TK).'
              }
            }
          ]
        };

    const homeCanonical = isEn ? 'https://papaninteraktif.com/en/' : 'https://papaninteraktif.com/';
    const homeTitle = isEn
      ? 'Educational Games & Interactive Learning Media | Papan Interaktif'
      : 'Game Edukasi & Media Pembelajaran Interaktif | Papan Interaktif';
    const homeDescription = isEn
      ? 'Papan Interaktif provides free interactive educational games and learning media for kids, students, and teachers. Learn through play on mobile, laptop, and smartboards.'
      : 'Papan Interaktif menyediakan game edukasi dan media pembelajaran interaktif untuk anak, siswa, dan guru. Belajar sambil bermain dengan berbagai pilihan game.';

    const homeGraph = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebPage',
          '@id': homeCanonical,
          url: homeCanonical,
          name: homeTitle,
          description: homeDescription,
          inLanguage: isEn ? 'en' : 'id',
          isPartOf: { '@id': 'https://papaninteraktif.com/#website' },
          about: { '@id': 'https://papaninteraktif.com/#organization' },
          publisher: { '@id': 'https://papaninteraktif.com/#organization' }
        },
        {
          '@type': 'FAQPage',
          '@id': `${homeCanonical}#faq`,
          inLanguage: isEn ? 'en' : 'id',
          isPartOf: { '@id': 'https://papaninteraktif.com/#website' },
          mainEntity: faqSchema.mainEntity
        }
      ]
    };

    applySEOMetadata({
      lang: locale,
      title: homeTitle,
      description: homeDescription,
      canonical: homeCanonical,
      hreflangs: [
        { lang: 'id', href: 'https://papaninteraktif.com/' },
        { lang: 'en', href: 'https://papaninteraktif.com/en/' },
        { lang: 'x-default', href: 'https://papaninteraktif.com/' }
      ],
      jsonLd: homeGraph
    });
  }, [locale]);
  return null;
};

const RouteLoadingFallback = ({ locale }: { locale: SupportedLocale }) => (
  <div className="min-h-screen w-full bg-[#DDEBF8] flex flex-col items-center justify-center p-6 text-center">
    <div className="text-2xl md:text-3xl font-black text-[#0C1A69] tracking-tighter">PAPAN INTERAKTIF</div>
    <p className="text-xs font-bold text-[#0C1A69]/65 uppercase tracking-[0.2em] mt-2 animate-pulse">
      {locale === 'en' ? 'Loading page...' : 'Memuat halaman...'}
    </p>
  </div>
);

const App: React.FC = () => {
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [gameMode, setGameMode] = useState<GameMode>('general');
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const [isQRModalOpen, setIsQRModalOpen] = useState(false); 
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>('all');
  // Zero-flicker synchronous initialization directly from URL pathname
  const [routeState, setRouteState] = useState(() => resolveInitialRouteState());
  const currentLocale: SupportedLocale = routeState.locale;
  const currentView: AppView = routeState.view;
  const selectedGameId: string | null = routeState.selectedGameId;

  useLayoutEffect(() => {
    document.documentElement.lang = currentLocale;
    const isValidHome = currentView === 'home' && (currentLocale === 'id' || currentLocale === 'en');
    if (!isValidHome) {
      clearHreflangs();
    }
  }, [currentLocale, currentView]);

  useEffect(() => {
    const handleFullscreenChange = () => setIsFullscreen(!!document.fullscreenElement);
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => { document.removeEventListener('fullscreenchange', handleFullscreenChange); };
  }, []);

  useEffect(() => {
    const handlePopState = () => {
      setRouteState(
        resolveRouteState(window.location.pathname, {
          allowUnpublishedPreview: isLocalDevPreviewEnabled(),
        })
      );
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    setActiveCategory('all');
    setSearchTerm('');
  }, [gameMode]);

  const currentGames = gameMode === 'general' ? generalGames : kidsGames;
  const filteredGames = currentGames.filter(game => {
    const searchLower = searchTerm.trim().toLowerCase();
    const matchesSearch =
      !searchLower ||
      getLocalizedSearchHaystack(game, currentLocale).includes(searchLower);
    const matchesCategory = activeCategory === 'all' || (game.categoryKeys && game.categoryKeys.includes(activeCategory));
    return matchesSearch && matchesCategory;
  });

  const navigateTo = (_view: AppView, path: string) => {
    const resolved = resolveRouteState(path, {
      allowUnpublishedPreview: isLocalDevPreviewEnabled(),
    });
    window.history.pushState({}, '', path);
    setRouteState(resolved);
  };

  const playSound = (type: 'bloop' | 'pop') => {
    try {
      const url = type === 'bloop' ? 'https://actions.google.com/sounds/v1/water/water_splash.ogg' : 'https://actions.google.com/sounds/v1/ui/button_click.ogg'; 
      const audio = new Audio(url);
      audio.volume = 0.5;
      audio.play().catch(() => {}); 
    } catch (error) {}
  };

  const handleLocaleSwitch = (resolution: AlternateRouteResolution) => {
    playSound('pop');
    navigateTo(resolution.view, resolution.path);
  };

  const handleCardClick = (id: string) => {
    playSound('bloop');
    navigateTo('gameDetail', getProductNavigationPath(id, currentLocale));
  };

  const toggleFullscreen = () => {
    playSound('pop');
    if (!document.fullscreenElement) { document.documentElement.requestFullscreen().catch(() => {}); } 
    else { document.exitFullscreen().catch(() => {}); }
  };

  const withFloatingLanguageSwitcher = (content: React.ReactNode) => (
    <>
      <div className="fixed top-4 right-4 z-[60]">
        <LanguageSwitcher
          currentLocale={currentLocale}
          currentPath={routeState.normalizedPath}
          onSelectLocale={handleLocaleSwitch}
        />
      </div>
      {content}
    </>
  );

  const withRouteSuspense = (node: React.ReactNode) => (
    <Suspense fallback={<RouteLoadingFallback locale={currentLocale} />}>
      {node}
    </Suspense>
  );

  const homePathForLocale = buildLocalizedPath('home', currentLocale);
  const backToIdJournal = () => navigateTo('blog', '/jurnal-guru');
  const backToEnJournal = () => navigateTo('blogEn', '/en/journal');

  if (currentView === 'hubKids') return withRouteSuspense(<HubKids locale={currentLocale} games={kidsGames} onBack={() => navigateTo('home', homePathForLocale)} navigateTo={navigateTo} onSwitchLocale={handleLocaleSwitch} />);
  if (currentView === 'hubLogic') return withRouteSuspense(<HubLogic locale={currentLocale} games={[...generalGames, ...kidsGames].filter(g => g.categoryKeys?.includes('logic'))} onBack={() => navigateTo('home', homePathForLocale)} navigateTo={navigateTo} onSwitchLocale={handleLocaleSwitch} />);
  if (currentView === 'hubIfp') {
    // Curated IFP hub games kept strictly separate from canonical 50-product catalog
    const ifpGames = ['nusaboard', 'doodle', 'adu-tarik-dino', 'puzzle', 'banua-fruit-blast', 'traditional', 'sciencelink'];
    return withRouteSuspense(<HubIfp locale={currentLocale} games={[...generalGames, ...kidsGames].filter(g => ifpGames.includes(g.id))} onBack={() => navigateTo('home', homePathForLocale)} navigateTo={navigateTo} onSwitchLocale={handleLocaleSwitch} />);
  }
  if (currentView === 'privacy') return withRouteSuspense(<PrivacyPolicy locale={currentLocale} onBack={() => navigateTo('home', homePathForLocale)} navigateTo={navigateTo} onSwitchLocale={handleLocaleSwitch} />);
  if (currentView === 'contact') return withRouteSuspense(<ContactUs locale={currentLocale} onBack={() => navigateTo('home', homePathForLocale)} navigateTo={navigateTo} onSwitchLocale={handleLocaleSwitch} />);
  if (currentView === 'about') return withRouteSuspense(<AboutUs locale={currentLocale} onBack={() => navigateTo('home', homePathForLocale)} navigateTo={navigateTo} onSwitchLocale={handleLocaleSwitch} />);
  if (currentView === 'blog') return withRouteSuspense(<JurnalGuru locale="id" onBack={() => navigateTo('home', '/')} navigateTo={navigateTo} />);
  if (currentView === 'blogEn') return withRouteSuspense(<JurnalGuru locale="en" onBack={() => navigateTo('home', '/en/')} navigateTo={navigateTo} />);

  // All 59 Teacher Journal articles (57 existing untouched + 2 flagship articles)
  const renderArticleView = (): React.ReactNode => {
    if (currentView === 'articleIfpMedia') return <ArticleIfpMedia onBack={backToIdJournal} navigateTo={navigateTo} />;
    if (currentView === 'articleGuideIfp') return <ArticleGuideIfp onBack={backToIdJournal} navigateTo={navigateTo} />;
    if (currentView === 'articleIfpActivities') return <ArticleIfpActivities onBack={backToIdJournal} navigateTo={navigateTo} />;
    if (currentView === 'articleVisualIfp') return <ArticleVisualIfp onBack={backToIdJournal} navigateTo={navigateTo} />;
    if (currentView === 'articleMathIfp') return <ArticleMathIfp onBack={backToIdJournal} navigateTo={navigateTo} />;
    if (currentView === 'articleMatematikaIfp') return <ArticleMatematikaIfp onBack={backToIdJournal} navigateTo={navigateTo} />;
    if (currentView === 'articleStationRotationIfp') return <ArticleStationRotationIfp onBack={backToIdJournal} navigateTo={navigateTo} />;
    if (currentView === 'articleIpaIfp') return <ArticleIpaIfp onBack={backToIdJournal} navigateTo={navigateTo} />;
    if (currentView === 'articlePseIfp') return <ArticlePseIfp onBack={backToIdJournal} navigateTo={navigateTo} />;
    if (currentView === 'articlePseIfpEn') return <ArticlePseIfpEn onBack={backToEnJournal} navigateTo={navigateTo} />;
    if (currentView === 'articleFlippedIfp') return <ArticleFlippedIfp onBack={backToIdJournal} navigateTo={navigateTo} />;
    if (currentView === 'articleInkuiriIfp') return <ArticleInkuiriIfp onBack={backToIdJournal} navigateTo={navigateTo} />;
    if (currentView === 'articleBahasaIfp') return <ArticleBahasaIfp onBack={backToIdJournal} navigateTo={navigateTo} />;
    if (currentView === 'articleGamificationIfp') return <ArticleGamificationIfp onBack={backToIdJournal} navigateTo={navigateTo} />;
    if (currentView === 'articleGamificationIfpEn') return <ArticleGamificationIfpEn onBack={backToEnJournal} navigateTo={navigateTo} />;
    if (currentView === 'articleSteamIfp') return <ArticleSteamIfp onBack={backToIdJournal} navigateTo={navigateTo} />;
    if (currentView === 'articleBahasaIndonesiaIfp') return <ArticleBahasaIndonesiaIfp onBack={backToIdJournal} navigateTo={navigateTo} />;
    if (currentView === 'articleEnglishIfp') return <ArticleEnglishIfp onBack={backToIdJournal} navigateTo={navigateTo} />;
    if (currentView === 'articleIpsIfp') return <ArticleIpsIfp onBack={backToIdJournal} navigateTo={navigateTo} />;
    if (currentView === 'articleAktivitasIpsIfp') return <ArticleAktivitasIpsIfp onBack={backToIdJournal} navigateTo={navigateTo} />;
    if (currentView === 'articleAssessmentIfp') return <ArticleAssessmentIfp onBack={backToIdJournal} navigateTo={navigateTo} />;
    if (currentView === 'articleCollaborativeIfp') return <ArticleCollaborativeIfp onBack={backToIdJournal} navigateTo={navigateTo} />;
    if (currentView === 'articleClassroomManagementIfp') return <ArticleClassroomManagementIfp onBack={backToIdJournal} navigateTo={navigateTo} />;
    if (currentView === 'articleIfpFeatures') return <ArticleIfpFeatures onBack={backToIdJournal} navigateTo={navigateTo} />;
    if (currentView === 'articleChooseIfp') return <ArticleChooseIfp onBack={backToIdJournal} navigateTo={navigateTo} />;
    if (currentView === 'articleDifferentiatedIfp') return <ArticleDifferentiatedIfp onBack={backToIdJournal} navigateTo={navigateTo} />;
    if (currentView === 'articleDifferentiatedIfpEn') return <ArticleDifferentiatedIfpEn onBack={backToEnJournal} navigateTo={navigateTo} />;
    if (currentView === 'articleInkuiriIfpEn') return <ArticleInkuiriIfpEn onBack={backToEnJournal} navigateTo={navigateTo} />;
    if (currentView === 'articlePjblIfpEn') return <ArticlePjblIfpEn onBack={backToEnJournal} navigateTo={navigateTo} />;
    if (currentView === 'articleSteamIfpEn') return <ArticleSteamIfpEn onBack={backToEnJournal} navigateTo={navigateTo} />;
    if (currentView === 'articleFlippedIfpEn') return <ArticleFlippedIfpEn onBack={backToEnJournal} navigateTo={navigateTo} />;
    if (currentView === 'articleStationRotationIfpEn') return <ArticleStationRotationIfpEn onBack={backToEnJournal} navigateTo={navigateTo} />;
    if (currentView === 'articleVisualIfpEn') return <ArticleVisualIfpEn onBack={backToEnJournal} navigateTo={navigateTo} />;
    if (currentView === 'articleCollaborativeIfpEn') return <ArticleCollaborativeIfpEn onBack={backToEnJournal} navigateTo={navigateTo} />;
    if (currentView === 'articleAssessmentIfpEn') return <ArticleAssessmentIfpEn onBack={backToEnJournal} navigateTo={navigateTo} />;
    if (currentView === 'articleDiagnosticIfpEn') return <ArticleDiagnosticIfpEn onBack={backToEnJournal} navigateTo={navigateTo} />;
    if (currentView === 'articleDeepLearningIfpEn') return <ArticleDeepLearningIfpEn onBack={backToEnJournal} navigateTo={navigateTo} />;
    if (currentView === 'articleDeepLearningIfp') return <ArticleDeepLearningIfp onBack={backToIdJournal} navigateTo={navigateTo} />;
    if (currentView === 'articleModuleIfp') return <ArticleModuleIfp onBack={backToIdJournal} navigateTo={navigateTo} />;
    if (currentView === 'articleInclusiveIfp') return <ArticleInclusiveIfp onBack={backToIdJournal} navigateTo={navigateTo} />;
    if (currentView === 'articlePjblIfp') return <ArticlePjblIfp onBack={backToIdJournal} navigateTo={navigateTo} />;
    if (currentView === 'articleDiagnosticIfp') return <ArticleDiagnosticIfp onBack={backToIdJournal} navigateTo={navigateTo} />;
    if (currentView === 'articleReflectionIfp') return <ArticleReflectionIfp onBack={backToIdJournal} navigateTo={navigateTo} />;
    if (currentView === 'articleDigitalLiteracyIfp') return <ArticleDigitalLiteracyIfp onBack={backToIdJournal} navigateTo={navigateTo} />;
    if (currentView === 'articleAuthenticAssessmentIfp') return <ArticleAuthenticAssessmentIfp onBack={backToIdJournal} navigateTo={navigateTo} />;
    if (currentView === 'articlePblIfp') return <ArticlePblIfp onBack={backToIdJournal} navigateTo={navigateTo} />;
    if (currentView === 'articlePblIfpEn') return <ArticlePblIfpEn onBack={backToEnJournal} navigateTo={navigateTo} />;
    if (currentView === 'articleCooperativeIfp') return <ArticleCooperativeIfp onBack={backToIdJournal} navigateTo={navigateTo} />;
    if (currentView === 'articleAuthenticAssessmentIfpEn') return <ArticleAuthenticAssessmentIfpEn onBack={backToEnJournal} navigateTo={navigateTo} />;
    if (currentView === 'articleReflectiveLearningIfpEn') return <ArticleReflectiveLearningIfpEn onBack={backToEnJournal} navigateTo={navigateTo} />;
    if (currentView === 'articleCooperativeIfpEn') return <ArticleCooperativeIfpEn onBack={backToEnJournal} navigateTo={navigateTo} />;
    if (currentView === 'articleClassroomManagementIfpEn') return <ArticleClassroomManagementIfpEn onBack={backToEnJournal} navigateTo={navigateTo} />;
    if (currentView === 'articleSeniRupaIfp') return <ArticleSeniRupaIfp onBack={backToIdJournal} navigateTo={navigateTo} />;
    if (currentView === 'articlePjokIfp') return <ArticlePjokIfp onBack={backToIdJournal} navigateTo={navigateTo} />;
    if (currentView === 'articlePancasilaIfp') return <ArticlePancasilaIfp onBack={backToIdJournal} navigateTo={navigateTo} />;
    if (currentView === 'articleKkaIfp') return <ArticleKkaIfp onBack={backToIdJournal} navigateTo={navigateTo} />;
    if (currentView === 'articlePaiIfp') return <ArticlePaiIfp onBack={backToIdJournal} navigateTo={navigateTo} />;
    if (currentView === 'articleGameIfpId') return <ArticleGameIfpId onBack={backToIdJournal} navigateTo={navigateTo} onSwitchLocale={handleLocaleSwitch} />;
    if (currentView === 'articleInteractiveWhiteboardGamesEn') return <ArticleInteractiveWhiteboardGamesEn onBack={backToEnJournal} navigateTo={navigateTo} onSwitchLocale={handleLocaleSwitch} />;
    return null;
  };

  if (isArticleView(currentView)) {
    if (currentView === 'articleGameIfpId' || currentView === 'articleInteractiveWhiteboardGamesEn') {
      return withRouteSuspense(renderArticleView());
    }
    return withFloatingLanguageSwitcher(withRouteSuspense(renderArticleView()));
  }

  if (currentView === 'guideIfp') return withRouteSuspense(<GuideIFP locale={currentLocale} onBack={() => navigateTo('home', homePathForLocale)} navigateTo={navigateTo} onSwitchLocale={handleLocaleSwitch} />);
  if (currentView === 'guideKids') return withRouteSuspense(<GuideKids locale={currentLocale} onBack={() => navigateTo('home', homePathForLocale)} navigateTo={navigateTo} onSwitchLocale={handleLocaleSwitch} />);

  if (currentView === 'gameDetail' && selectedGameId) {
    const normalizedSelectedId = selectedGameId.toLowerCase();
    const game =
      currentGames.find(g => g.id === selectedGameId) ||
      generalGames.find(g => g.id === selectedGameId) ||
      kidsGames.find(g => g.id === selectedGameId) ||
      currentGames.find(g => g.id.toLowerCase() === normalizedSelectedId) ||
      generalGames.find(g => g.id.toLowerCase() === normalizedSelectedId) ||
      kidsGames.find(g => g.id.toLowerCase() === normalizedSelectedId);
    if (game) {
      return withRouteSuspense(
        <GameDetail
          locale={currentLocale}
          game={game}
          onBack={() => navigateTo('home', homePathForLocale)}
          onSwitchLocale={handleLocaleSwitch}
        />
      );
    } else {
      return withRouteSuspense(
        <NotFound
          locale={currentLocale}
          onBack={() => navigateTo('home', homePathForLocale)}
          onSwitchLocale={handleLocaleSwitch}
        />
      );
    }
  }
  if (currentView === 'notfound') {
    return withRouteSuspense(
      <NotFound
        locale={currentLocale}
        onBack={() => navigateTo('home', homePathForLocale)}
        onSwitchLocale={handleLocaleSwitch}
      />
    );
  }

  const mainBg = gameMode === 'kids' ? 'bg-[#FFF8E1]' : 'bg-[#DDEBF8]';
  const sidebarBg = gameMode === 'kids' ? 'bg-[#FFE0B2]' : 'bg-[#CBE1F4]';
  const tr = getTranslations(currentLocale);
  const hasActiveFilter = Boolean(searchTerm.trim()) || activeCategory !== 'all';

  return (
    <>
      <HomeSEOManager locale={currentLocale} />

      {/* APLIKASI UTAMA (Instant FCP/LCP — blocking splash removed in PR03F-08/09) */}
      <div className={`h-[100dvh] overflow-hidden ${mainBg} w-full font-sans flex flex-col md:flex-row relative transition-colors duration-500`}>
        <button onClick={toggleFullscreen} aria-label={isFullscreen ? tr.sidebar.fullscreenExitAriaLabel : tr.sidebar.fullscreenEnterAriaLabel} style={{ position: 'fixed', bottom: '20px', left: '20px', zIndex: 99, width: '52px', height: '52px', borderRadius: '50%', backgroundColor: '#0C1A69', border: '2px solid white', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 15px rgba(0,0,0,0.3)' }}>
          <div style={{ width: '26px', height: '26px' }}>
            {isFullscreen ? (
              <svg fill="none" viewBox="0 0 24 24" stroke="white" strokeWidth={3}><path d="M9 9V4.5M9 9H4.5M9 9l-6-6M15 9h4.5M15 9V4.5M15 9l6-6M9 15v4.5M9 15H4.5M9 15l-6 6M15 15h4.5M15 15v4.5M15 15l6 6" /></svg>
            ) : (
              <svg fill="none" viewBox="0 0 24 24" stroke="white" strokeWidth={3}><path d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l-5-5m11 5l-5-5m5 5v-4m0 4h-4" /></svg>
            )}
          </div>
        </button>

        {/* SIDEBAR - HANYA TAMPIL DI DESKTOP/TABLET (hidden md:flex) */}
        <aside className={`w-full md:w-[280px] lg:w-[320px] md:fixed md:left-0 md:top-0 md:h-screen ${sidebarBg} p-4 lg:p-6 flex flex-col z-50 overflow-y-auto pb-20 shadow-xl`}>
          <header className="text-center md:text-left">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tighter text-[#0C1A69] relative inline-block shrink-0">{tr.brand.name}<span className="absolute -bottom-1 left-0 w-full h-2 bg-[#81D4FA] rounded-full"></span></h2>
              <LanguageSwitcher
                currentLocale={currentLocale}
                currentPath={routeState.normalizedPath}
                onSelectLocale={handleLocaleSwitch}
              />
            </div>
            <p className="text-[10px] md:text-xs font-bold text-[#0C1A69]/75 mt-2 uppercase tracking-widest leading-tight">{tr.brand.acronym}</p>
            <p className="text-[11px] font-semibold text-[#0C1A69]/80 mt-0.5 leading-snug" data-testid="brand-tagline">{tr.brand.tagline}</p>
            <div className="w-full mt-4 border-b border-[#0C1A69]/20 pb-4"><ModeSwitcher gameMode={gameMode} setGameMode={setGameMode} playSound={playSound} locale={currentLocale} /></div>
          </header>

          <div className="mt-4 hidden md:flex flex-col gap-4">
            <SidebarImageWidget onClick={() => { playSound('pop'); setIsQRModalOpen(true); }} locale={currentLocale} />
            <a href="https://whatsapp.com/channel/0029Vb84szt65yDK88AA4X0h" target="_blank" rel="noopener noreferrer" aria-label={tr.sidebar.joinChannelAriaLabel} className="block text-center w-full py-3 bg-[#25D366] text-white rounded-xl shadow-lg font-black uppercase text-xs hover:scale-105 transition-transform">{tr.sidebar.joinChannel}</a>
            <a href={buildLocalizedPath('journal', currentLocale)} onClick={(e) => { e.preventDefault(); playSound('pop'); navigateTo(currentLocale === 'en' ? 'blogEn' : 'blog', buildLocalizedPath('journal', currentLocale)); }} aria-label={tr.sidebar.teacherJournalAriaLabel} className="block text-center w-full py-3 bg-gradient-to-r from-blue-100 to-white text-[#0C1A69] rounded-xl shadow-md border-2 border-[#0C1A69]/20 font-black uppercase text-xs hover:scale-105 transition-transform">{tr.sidebar.teacherJournal}</a>
            
            <div className="mt-2 text-center md:text-left">
              <button onClick={() => setIsProfileModalOpen(true)} aria-label={tr.sidebar.developerProfileAriaLabel} className="block w-full text-left text-[#0C1A69] text-xs font-black cursor-pointer hover:underline uppercase bg-transparent border-none">{tr.brand.creatorName}</button>
              <div className="flex gap-2 justify-center md:justify-start mt-2">
                {socialLinks.map((s, idx) => (
                  <a key={idx} href={s.url} target="_blank" rel="noopener noreferrer" aria-label={interpolate(tr.sidebar.socialAriaLabel, { name: s.name })} className="p-2 rounded-lg bg-[#E3F2FD] hover:bg-white transition-colors shadow-sm"><img src={s.icon} alt="" width="16" height="16" loading="lazy" decoding="async" className="w-4 h-4" /></a>
                ))}
              </div>

              {/* --- TAMBAHAN MENU WAJIB ADSENSE (DESKTOP SIDEBAR) --- */}
              <nav className="mt-8 pt-4 border-t border-[#0C1A69]/10 flex flex-col gap-2 text-[10px] font-black text-[#0C1A69]/60 uppercase tracking-widest" aria-label={tr.sidebar.mainNavAriaLabel}>
                <a href={buildLocalizedPath('hubKids', currentLocale)} onClick={(e) => { e.preventDefault(); playSound('pop'); navigateTo('hubKids', buildLocalizedPath('hubKids', currentLocale)); }} className="hover:text-[#E45C63] transition-colors w-fit text-left">{tr.nav.kidsHub}</a>
                <a href={buildLocalizedPath('hubLogic', currentLocale)} onClick={(e) => { e.preventDefault(); playSound('pop'); navigateTo('hubLogic', buildLocalizedPath('hubLogic', currentLocale)); }} className="hover:text-[#E45C63] transition-colors w-fit text-left">{tr.nav.logicHub}</a>
                <a href={buildLocalizedPath('hubIfp', currentLocale)} onClick={(e) => { e.preventDefault(); playSound('pop'); navigateTo('hubIfp', buildLocalizedPath('hubIfp', currentLocale)); }} className="hover:text-[#E45C63] transition-colors w-fit text-left">{tr.nav.ifpHub}</a>
                <div className="h-2"></div>
                <a href={buildLocalizedPath('about', currentLocale)} onClick={(e) => { e.preventDefault(); playSound('pop'); navigateTo('about', buildLocalizedPath('about', currentLocale)); }} className="hover:text-[#E45C63] transition-colors w-fit text-left">{tr.nav.about}</a>
                <a href={buildLocalizedPath('privacy', currentLocale)} onClick={(e) => { e.preventDefault(); playSound('pop'); navigateTo('privacy', buildLocalizedPath('privacy', currentLocale)); }} className="hover:text-[#E45C63] transition-colors w-fit text-left">{tr.nav.privacy}</a>
                <a href={buildLocalizedPath('contact', currentLocale)} onClick={(e) => { e.preventDefault(); playSound('pop'); navigateTo('contact', buildLocalizedPath('contact', currentLocale)); }} className="hover:text-[#E45C63] transition-colors w-fit text-left">{tr.nav.contact}</a>
              </nav>
              <p className="mt-4 text-[10px] font-semibold text-[#0C1A69]/50">{tr.brand.copyright}</p>
              {/* --------------------------------------------------- */}

            </div>
          </div>
        </aside>

        <main className="flex-1 md:ml-[280px] lg:ml-[320px] h-[100dvh] overflow-y-auto custom-scrollbar">
          <div className="p-4 md:p-8 max-w-[1600px] mx-auto">
            
            {/* TAMBAHAN SAPAAN WAKTU OTOMATIS */}
            <SapaanWaktu locale={currentLocale} />
            {/* ============================= */}
            
            <EduGameIntro lang={currentLocale as "id" | "en"} />

            <label htmlFor="search-game" className="sr-only">{tr.search.srLabel}</label>
            <input id="search-game" type="text" placeholder={tr.search.placeholder} aria-label={tr.search.ariaLabel} className="w-full pl-6 pr-6 py-4 bg-white/60 backdrop-blur-md rounded-2xl text-[#0C1A69] font-bold shadow-sm mb-6 focus:ring-4 focus:ring-blue-200 outline-none" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
            
            {/* TAMBAHAN BANNER TANTANGAN HARIAN */}
            <DailyChallenge
              onClickGame={(id) => {
                playSound('bloop');
                navigateTo('gameDetail', getDailyChallengeGameUrl(id, currentLocale));
              }}
              lang={currentLocale as "id" | "en"}
            />
            {/* ================================== */}

            <AdSenseDisplay />

            <h2 className="sr-only">{tr.categories.srHeading}</h2>
            <div className="flex flex-wrap gap-2 mb-6">
              {[
                { id: 'all', label: tr.categories.all },
                { id: 'english', label: tr.categories.english },
                { id: 'numeracy', label: tr.categories.numeracy },
                { id: 'literacy', label: tr.categories.literacy },
                { id: 'ice-breaking', label: tr.categories.iceBreaking },
                { id: 'logic', label: tr.categories.logic },
                { id: 'religion', label: tr.categories.religion },
                { id: 'sport', label: tr.categories.sport }
              ].map((cat) => (
                <button key={cat.id} aria-label={interpolate(tr.categories.filterAriaLabel, { label: cat.label })} onClick={() => setActiveCategory(cat.id)} className={`px-4 py-2 rounded-full text-xs font-black transition-all ${activeCategory === cat.id ? 'bg-[#0C1A69] text-white shadow-lg scale-105' : 'bg-white/50 text-[#0C1A69]/60 border border-white hover:bg-white'}`}>{cat.label}</button>
              ))}
            </div>

            {hasActiveFilter && (
              <div className="flex flex-wrap items-center justify-between gap-2 mb-6 px-1" role="status" aria-live="polite" data-testid="search-results-status">
                <p className="text-xs md:text-sm font-bold text-[#0C1A69]/80">
                  {pluralizeCount(currentLocale, filteredGames.length, 'search.resultsCountOne', 'search.resultsCountMany')}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearchTerm('');
                    setActiveCategory('all');
                  }}
                  className="text-xs font-black uppercase tracking-wider text-[#0C1A69] bg-white/80 hover:bg-white px-3 py-1.5 rounded-lg border border-[#0C1A69]/15 transition-colors"
                >
                  {tr.search.resetFilters}
                </button>
              </div>
            )}

            <h2 className="sr-only">{tr.catalog.srGamesHeading}</h2>
            {gameMode === 'kids' && activeCategory === 'all' && !searchTerm.trim() ? (() => {
              const kidsById = new Map(kidsGames.map(g => [g.id, g]));
              const waterRescueGames = WATER_RESCUE_JUNIOR_IDS.map(id => kidsById.get(id)).filter((g): g is GameConfigWithTags => Boolean(g));
              const chickenRacingGames = CHICKEN_RACING_JUNIOR_IDS.map(id => kidsById.get(id)).filter((g): g is GameConfigWithTags => Boolean(g));
              const groupedIds = new Set([...WATER_RESCUE_JUNIOR_IDS, ...CHICKEN_RACING_JUNIOR_IDS]);
              const otherJuniorGames = kidsGames.filter(g => !groupedIds.has(g.id));

              const juniorShelves = [
                {
                  id: 'water-rescue',
                  badge: tr.catalog.juniorShelves.waterRescue.badge,
                  title: tr.catalog.juniorShelves.waterRescue.title,
                  desc: tr.catalog.juniorShelves.waterRescue.description,
                  accent: 'border-sky-200 bg-sky-50/75 text-sky-900',
                  games: waterRescueGames,
                },
                {
                  id: 'chicken-racing',
                  badge: tr.catalog.juniorShelves.chickenRacing.badge,
                  title: tr.catalog.juniorShelves.chickenRacing.title,
                  desc: tr.catalog.juniorShelves.chickenRacing.description,
                  accent: 'border-amber-200 bg-amber-50/75 text-amber-900',
                  games: chickenRacingGames,
                },
                {
                  id: 'other-junior',
                  badge: tr.catalog.juniorShelves.otherJunior.badge,
                  title: tr.catalog.juniorShelves.otherJunior.title,
                  desc: tr.catalog.juniorShelves.otherJunior.description,
                  accent: 'border-orange-200/80 bg-white/65 text-[#0C1A69]',
                  games: otherJuniorGames,
                },
              ];

              return (
                <div className="flex flex-col gap-8">
                  {juniorShelves.map((shelf) => (
                    <section key={shelf.id} aria-labelledby={`shelf-${shelf.id}`} className="flex flex-col gap-4">
                      <div className={`rounded-2xl border-2 px-4 py-3 md:px-5 md:py-4 shadow-xs ${shelf.accent}`}>
                        <span className="inline-block text-[10px] md:text-xs font-black uppercase tracking-widest opacity-80">
                          {shelf.badge}
                        </span>
                        <h3 id={`shelf-${shelf.id}`} className="text-base md:text-lg font-black leading-snug mt-0.5">
                          {shelf.title}
                        </h3>
                        <p className="text-xs md:text-sm font-semibold opacity-80 mt-0.5">
                          {shelf.desc}
                        </p>
                      </div>
                      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
                        {shelf.games.map((game, gIdx) => (
                          <article key={game.id} className="w-full aspect-[4/4.5]">
                            <MenuCard config={game} locale={currentLocale} priority={shelf.id === 'water-rescue' && gIdx < 4} onClick={() => handleCardClick(game.id)} />
                          </article>
                        ))}
                      </div>
                    </section>
                  ))}
                </div>
              );
            })() : filteredGames.length === 0 ? (
              <div
                data-testid="empty-search-state"
                className="bg-white/80 backdrop-blur-md rounded-3xl p-8 md:p-10 text-center border-2 border-white shadow-sm flex flex-col items-center gap-3"
              >
                <span className="text-4xl" aria-hidden="true">🔍</span>
                <h3 className="text-lg md:text-xl font-black text-[#0C1A69]">{tr.search.emptyTitle}</h3>
                <p className="text-sm font-semibold text-[#0C1A69]/70 max-w-md">{tr.search.emptyDescription}</p>
                <button
                  type="button"
                  onClick={() => {
                    setSearchTerm('');
                    setActiveCategory('all');
                  }}
                  className="mt-2 px-6 py-2.5 rounded-xl bg-[#0C1A69] text-white text-xs font-black uppercase tracking-wider hover:bg-blue-800 transition-colors shadow-sm"
                >
                  {tr.search.resetFilters}
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
                {filteredGames.map((game, idx) => (<article key={game.id} className="w-full aspect-[4/4.5]"><MenuCard config={game} locale={currentLocale} priority={idx < 4} onClick={() => handleCardClick(game.id)} /></article>))}
              </div>
            )}

            <EduGameSEOContent navigateTo={navigateTo} lang={currentLocale as "id" | "en"} />

            <div className="flex flex-col gap-16 mt-16 pb-12">
              <Suspense fallback={<div className="h-[180px] w-full animate-pulse bg-white/50 rounded-3xl" />}>
                <StatistikDewa locale={currentLocale} />
              </Suspense>
              <div className="border-t border-[#0C1A69]/10 pt-16">
                <Suspense fallback={<div className="h-[260px] w-full animate-pulse bg-white/50 rounded-3xl" />}>
                  <CommunityHub locale={currentLocale} />
                </Suspense>
              </div>
              
              {/* LAZY LOAD DENGAN KUNCIAN TINGGI */}
              <div className="border-t border-[#0C1A69]/10 pt-16 min-h-[400px]">
                <Suspense fallback={<div className="h-[400px] w-full animate-pulse bg-white/50 rounded-3xl flex items-center justify-center"><span className="text-[#0C1A69]/50 font-bold uppercase tracking-widest">{tr.sidebar.galleryLoading}</span></div>}>
                  <GaleriAksi locale={currentLocale} />
                </Suspense>
              </div>
            </div>

            {/* TAMPILAN MOBILE (HP) */}
            <div className="md:hidden w-full mt-4 flex flex-col items-center gap-5 pb-8 pt-8 border-t-2 border-[#0C1A69]/10">
              <SidebarImageWidget onClick={() => { playSound('pop'); setIsQRModalOpen(true); }} locale={currentLocale} />
              
              <a href="https://whatsapp.com/channel/0029Vb84szt65yDK88AA4X0h" target="_blank" rel="noopener noreferrer" aria-label={tr.sidebar.joinChannelAriaLabel} className="block text-center w-full py-3.5 bg-[#25D366] text-white rounded-xl shadow-lg font-black uppercase text-xs hover:scale-105 transition-transform tracking-wider">
                {tr.sidebar.joinChannel}
              </a>
              
              <a href={buildLocalizedPath('journal', currentLocale)} onClick={(e) => { e.preventDefault(); playSound('pop'); navigateTo(currentLocale === 'en' ? 'blogEn' : 'blog', buildLocalizedPath('journal', currentLocale)); }} aria-label={tr.sidebar.teacherJournalAriaLabel} className="block text-center w-full py-3.5 bg-white text-[#0C1A69] rounded-xl shadow-md border-2 border-[#0C1A69]/20 font-black uppercase text-xs hover:scale-105 transition-transform tracking-wider">
                {tr.sidebar.teacherJournal}
              </a>
              
              <div className="mt-4 flex flex-col items-center text-center w-full">
                <p className="text-[10px] text-[#0C1A69]/60 font-bold uppercase tracking-widest mb-1">{tr.sidebar.developerLabel}</p>
                <button onClick={() => setIsProfileModalOpen(true)} aria-label={tr.sidebar.developerProfileAriaLabel} className="block text-[#0C1A69] text-sm font-black cursor-pointer hover:underline uppercase bg-transparent border-none mb-4">
                  {tr.brand.creatorName}
                </button>
                <div className="flex gap-4 justify-center w-full">
                  {socialLinks.map((s, idx) => (
                    <a key={idx} href={s.url} target="_blank" rel="noopener noreferrer" aria-label={interpolate(tr.sidebar.socialAriaLabel, { name: s.name })} className="p-3 rounded-xl bg-white/60 border border-[#0C1A69]/10 hover:bg-white transition-colors shadow-sm">
                      <img src={s.icon} alt="" width="24" height="24" loading="lazy" decoding="async" className="w-6 h-6" />
                    </a>
                  ))}
                </div>

                {/* --- TAMBAHAN MENU WAJIB ADSENSE (MOBILE FOOTER) --- */}
                <nav className="mt-8 pt-6 border-t border-[#0C1A69]/10 flex flex-wrap justify-center gap-3 text-[10px] font-black text-[#0C1A69]/60 uppercase tracking-widest w-full" aria-label={tr.sidebar.mobileCategoriesAriaLabel}>
                  <a href={buildLocalizedPath('hubKids', currentLocale)} onClick={(e) => { e.preventDefault(); playSound('pop'); navigateTo('hubKids', buildLocalizedPath('hubKids', currentLocale)); }} className="hover:text-[#E45C63] transition-colors">{tr.nav.kidsHubShort}</a>
                  <span className="text-[#0C1A69]/30" aria-hidden="true">|</span>
                  <a href={buildLocalizedPath('hubLogic', currentLocale)} onClick={(e) => { e.preventDefault(); playSound('pop'); navigateTo('hubLogic', buildLocalizedPath('hubLogic', currentLocale)); }} className="hover:text-[#E45C63] transition-colors">{tr.nav.logicHubShort}</a>
                  <span className="text-[#0C1A69]/30" aria-hidden="true">|</span>
                  <a href={buildLocalizedPath('hubIfp', currentLocale)} onClick={(e) => { e.preventDefault(); playSound('pop'); navigateTo('hubIfp', buildLocalizedPath('hubIfp', currentLocale)); }} className="hover:text-[#E45C63] transition-colors">{tr.nav.ifpHub}</a>
                </nav>
                <nav className="mt-4 flex flex-wrap justify-center gap-3 text-[10px] font-black text-[#0C1A69]/60 uppercase tracking-widest w-full" aria-label={tr.sidebar.mobileMoreAriaLabel}>
                  <a href={buildLocalizedPath('about', currentLocale)} onClick={(e) => { e.preventDefault(); playSound('pop'); navigateTo('about', buildLocalizedPath('about', currentLocale)); }} className="hover:text-[#E45C63] transition-colors">{tr.nav.aboutShort}</a>
                  <span className="text-[#0C1A69]/30" aria-hidden="true">|</span>
                  <a href={buildLocalizedPath('privacy', currentLocale)} onClick={(e) => { e.preventDefault(); playSound('pop'); navigateTo('privacy', buildLocalizedPath('privacy', currentLocale)); }} className="hover:text-[#E45C63] transition-colors">{tr.nav.privacyShort}</a>
                  <span className="text-[#0C1A69]/30" aria-hidden="true">|</span>
                  <a href={buildLocalizedPath('contact', currentLocale)} onClick={(e) => { e.preventDefault(); playSound('pop'); navigateTo('contact', buildLocalizedPath('contact', currentLocale)); }} className="hover:text-[#E45C63] transition-colors">{tr.nav.contactShort}</a>
                </nav>
                <p className="mt-4 text-[10px] font-semibold text-[#0C1A69]/50">{tr.brand.copyright}</p>
                {/* ------------------------------------------------- */}

              </div>
            </div>
            {/* END TAMPILAN MOBILE */}

          </div>
        </main>

        {isProfileModalOpen && (
          <Suspense fallback={null}>
            <ProfileModal isOpen={isProfileModalOpen} onClose={() => setIsProfileModalOpen(false)} locale={currentLocale} />
          </Suspense>
        )}
        <QRCodeModal isOpen={isQRModalOpen} onClose={() => setIsQRModalOpen(false)} locale={currentLocale} />
      </div>
    </>
  );
};

export default App;