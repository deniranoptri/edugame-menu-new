/**
 * MANDAI GLOBAL SEO 2.0 — PHASE 10C-R2
 * Structured Teacher-First Educational Query Intent Parser
 * Separates explicit hard textual constraints, soft preferences, ambiguous aliases,
 * teacher intents, conflict signals, and residual topic tokens.
 */
import { tokenizeQuery } from './normalizer.mjs';

const ROMAN_GRADES = {
  i: 1, ii: 2, iii: 3, iv: 4, v: 5, vi: 6,
  vii: 7, viii: 8, ix: 9, x: 10, xi: 11, xii: 12, xiii: 13,
};

export const GENERIC_STOPWORDS = new Set([
  'game', 'games', 'permainan', 'kelas', 'kls', 'grade', 'gr',
  'belajar', 'learn', 'learning', 'edukasi', 'edu', 'education', 'educational',
  'untuk', 'for', 'dan', 'and', 'di', 'in', 'pada', 'yang', 'the', 'a', 'an', 'of', 'with',
  'tubuh', 'body', 'anak', 'siswa', 'student', 'students', 'guru', 'teacher', 'teachers',
  'pemain', 'player', 'players', 'interaktif', 'interactive', 'media',
  'alat', 'bantu', 'mengajar', 'teaching', 'tool', 'tools', 'mode',
  'papan', 'tulis', 'digital', 'whiteboard', 'smartboard',
]);

const CATEGORY_PHRASES = [
  { id: 'teaching_tools', phrases: ['alat bantu mengajar', 'alat bantu guru', 'teaching tools', 'teaching tool', 'classroom tool', 'classroom presentation tools', 'presentation tools', 'papan tulis digital'] },
  { id: 'interactive_learning_media', phrases: ['media pembelajaran interaktif', 'media interaktif', 'interactive learning media', 'learning media', 'sumber belajar interaktif'] },
  { id: 'virtual_laboratories', phrases: ['laboratorium maya', 'virtual laboratory', 'virtual laboratories', 'virtual lab'] },
  { id: 'interactive_cinema', phrases: ['interactive cinema', 'sinema interaktif'] },
  { id: 'teacher_journal', phrases: ['jurnal guru', 'teacher journal', 'panduan guru', 'panduan', 'artikel pengajaran', 'artikel', 'article', 'journal', 'teacher guide'] },
  { id: 'educational_games', phrases: ['game edukasi', 'educational game', 'educational games', 'permainan edukasi', 'interactive whiteboard games', 'game', 'games', 'permainan'] },
];

const STAGE_TOKENS = new Map([
  ['paud', 'stage_paud'],
  ['prasekolah', 'stage_paud'],
  ['preschool', 'stage_paud'],
  ['tk', 'stage_tk'],
  ['kindergarten', 'stage_tk'],
  ['sd', 'stage_sd'],
  ['mi', 'stage_sd'],
  ['elementary', 'stage_sd'],
  ['primary', 'stage_sd'],
  ['smp', 'stage_smp'],
  ['mts', 'stage_smp'],
  ['middle', 'stage_smp'],
  ['sma', 'stage_sma'],
  ['ma', 'stage_sma'],
  ['smk', 'stage_smk'],
  ['vocational', 'stage_smk'],
  ['kejuruan', 'stage_smk'],
  ['umum', 'stage_umum'],
  ['general', 'stage_umum'],
]);

const STAGE_PHRASES = [
  { id: 'stage_paud', phrases: ['anak usia dini', 'early childhood'] },
  { id: 'stage_tk', phrases: ['taman kanak', 'tk ra'] },
  { id: 'stage_sd', phrases: ['sekolah dasar', 'sd mi'] },
  { id: 'stage_smp', phrases: ['sekolah menengah pertama', 'middle school', 'junior high'] },
  { id: 'stage_sma', phrases: ['sekolah menengah atas', 'high school', 'senior high'] },
];

const STAGE_ALLOWED_GRADES = Object.freeze({
  stage_paud: new Set([]),
  stage_tk: new Set([]),
  stage_sd: new Set(['grade_1', 'grade_2', 'grade_3', 'grade_4', 'grade_5', 'grade_6']),
  stage_smp: new Set(['grade_7', 'grade_8', 'grade_9']),
  stage_sma: new Set(['grade_10', 'grade_11', 'grade_12']),
  stage_smk: new Set(['grade_10', 'grade_11', 'grade_12']),
});

const SUBJECT_RULES = [
  { id: 'subject_matematika', phrases: ['matematika', 'math', 'mathematics', 'numerasi', 'numeracy', 'aritmetika', 'aritmatika'] },
  { id: 'subject_bahasa_indonesia', phrases: ['bahasa indonesia', 'indonesian'] },
  { id: 'subject_bahasa_inggris', phrases: ['bahasa inggris', 'english', 'spelling'] },
  { id: 'subject_ipas', phrases: ['ipas'] },
  { id: 'subject_ipa', phrases: ['ipa', 'science', 'biologi', 'fisika', 'kimia'] },
  { id: 'subject_ips', phrases: ['ips', 'social studies', 'geografi', 'sejarah'] },
  { id: 'subject_pai_budi_pekerti', phrases: ['pai', 'agama islam', 'pendidikan agama islam', 'islamic studies', 'budi pekerti'] },
  { id: 'subject_pendidikan_pancasila', phrases: ['pancasila', 'pendidikan pancasila', 'ppkn', 'civics'] },
  { id: 'subject_pjok', phrases: ['pjok', 'penjaskes', 'olahraga', 'physical education'] },
  { id: 'subject_seni_budaya', phrases: ['seni budaya', 'seni rupa', 'seni', 'art'] },
  { id: 'subject_informatika', phrases: ['informatika', 'informatics', 'computational thinking'] },
  { id: 'subject_kka_coding_ai', phrases: ['kka', 'kecerdasan artifisial'] },
  { id: 'subject_fisika', phrases: ['fisika', 'physics'] },
  { id: 'subject_biologi', phrases: ['biologi', 'biology'] },
];

const TOPIC_RULES = [
  { id: 'topic_fractions', phrases: ['pecahan', 'fraction', 'fractions'] },
  { id: 'topic_multiplication', phrases: ['perkalian', 'multiplication', 'multiply'] },
  { id: 'topic_division', phrases: ['pembagian', 'division', 'porogapit'] },
  { id: 'topic_addition', phrases: ['penjumlahan', 'addition'] },
  { id: 'topic_numbers_place_value', phrases: ['nilai tempat', 'place value', 'bilangan'] },
  { id: 'topic_geometry', phrases: ['geometri', 'geometry', 'bangun datar', 'bangun ruang'] },
  { id: 'topic_animals_zoology', phrases: ['hewan', 'satwa', 'animal', 'animals', 'zoology', 'zoologi'] },
  { id: 'topic_plants_botany', phrases: ['sayuran', 'tumbuhan', 'tanaman', 'botany', 'plants'] },
  { id: 'topic_letters_phonics', phrases: ['belajar huruf', 'huruf', 'alfabet', 'alphabet', 'letter', 'letters', 'phonics'] },
  { id: 'topic_vocabulary', phrases: ['kosakata', 'kosa kata', 'vocabulary'] },
  { id: 'topic_reading_comprehension', phrases: ['membaca', 'bacaan', 'reading comprehension'] },
  { id: 'topic_sentences_grammar', phrases: ['kalimat', 'grammar', 'spok', 'sintaksis'] },
  { id: 'topic_cooperation_gotong_royong', phrases: ['gotong royong', 'kerja sama', 'cooperation'] },
  { id: 'topic_data_statistics', phrases: ['data', 'statistik', 'statistics', 'klasifikasi', 'pola'] },
  { id: 'topic_energy_forces', phrases: ['energi', 'gaya', 'gerak', 'forces', 'energy'] },
  { id: 'topic_matter_color_light', phrases: ['teori warna', 'campur warna', 'warna', 'color', 'light'] },
  { id: 'topic_quran_islamic_literacy', phrases: ['quran', 'alquran', 'juz 30', 'surah', 'ayat', 'murojaah'] },
  { id: 'topic_environmental_literacy', phrases: ['lingkungan', 'ekosistem', 'kebersihan'] },
];

const MODE_RULES = [
  { id: 'SOLO', phrases: ['solo', 'mandiri', '1 pemain', 'satu pemain', '1 player', 'single player'] },
  { id: 'DUEL', phrases: ['duel', 'duet', '1v1', '1 vs 1', '2 pemain', 'dua pemain', '2 player', '2 players', 'two player'] },
  { id: 'TRIO', phrases: ['trio', '3 pemain', 'tiga pemain', '3 player', '3 players', 'three player'] },
  { id: 'SQUAD', phrases: ['squad', 'beregu'] },
  { id: 'TEACHER_LED', phrases: ['mode guru', 'teacher led', 'dipandu guru'] },
  { id: 'COOPERATIVE', phrases: ['kooperatif', 'cooperative'] },
];

const FOUR_PLAYER_PHRASES = [
  '4 pemain', 'empat pemain', '4 player', '4 players', 'four player', 'four players', '2v2', '2 vs 2',
];

const DEVICE_RULES = [
  { id: 'ifp', phrases: ['ifp', 'interactive flat panel', 'interactive whiteboard', 'papan interaktif', 'smartboard'] },
  { id: 'desktop', phrases: ['desktop', 'pc', 'komputer'] },
  { id: 'tablet', phrases: ['tablet', 'ipad'] },
  { id: 'mobile', phrases: ['mobile', 'hp', 'smartphone'] },
  { id: 'chromebook', phrases: ['chromebook'] },
];

const TEACHER_USE_CASE_RULES = [
  { id: 'tuc_interactive_teaching', phrases: ['asesmen formatif', 'formative assessment', 'pembelajaran interaktif', 'ice breaking', 'icebreaker'] },
  { id: 'tuc_classroom_management', phrases: ['pengelolaan kelas', 'classroom management'] },
  { id: 'tuc_classroom_facilitation', phrases: ['fasilitasi', 'classroom facilitation', 'diskusi kelas'] },
  { id: 'tuc_classroom_presentation', phrases: ['presentasi', 'presentation'] },
  { id: 'tuc_group_activity_support', phrases: ['aktivitas kelompok', 'group activity', 'kerja kelompok'] },
  { id: 'tuc_visual_instruction', phrases: ['visual', 'visual thinking', 'instruksi visual'] },
];

const FUTURE_PRODUCT_HOLD_PHRASES = [
  'jelajah tubuh', 'hijaiyah builder', 'garuda race', 'eco world lab',
  'bungas world', 'dream job city', 'my amazing self',
];

function containsPhrase(paddedNorm, phrase) {
  const cleanPhrase = phrase.trim().toLowerCase();
  if (!cleanPhrase) return false;
  return paddedNorm.includes(` ${cleanPhrase} `);
}

export function parseQueryIntent(rawQuery, uiLocale = 'id') {
  const { boundedQuery, normalizedQuery, truncated, tokens } = tokenizeQuery(rawQuery);
  const padded = ` ${normalizedQuery} `;

  const inferredCategoryIds = [];
  const inferredStageIds = [];
  const inferredGradeIds = [];
  const inferredSubjectIds = [];
  const inferredTopicIds = [];
  const inferredModes = [];
  const inferredDevices = [];
  const inferredTeacherUseCases = [];
  const ambiguityHints = [];
  const unsupportedIntentHints = [];
  const conflictingConstraints = [];
  const teacherIntents = [];
  const recognizedTokens = new Set();

  let fourPlayerRequired = false;
  let explicitGameIntent = false;
  let explicitJournalIntent = false;
  let explicitToolIntent = false;
  let explicitUnsupportedGrade = false;
  let isFutureProductQuery = false;

  const markTokensRecognized = (phrase) => {
    for (const t of phrase.split(' ')) {
      if (t) recognizedTokens.add(t);
    }
  };

  for (const fp of FUTURE_PRODUCT_HOLD_PHRASES) {
    if (containsPhrase(padded, fp)) {
      isFutureProductQuery = true;
      unsupportedIntentHints.push(
        uiLocale === 'en'
          ? `"${fp}" is an unpublished future roadmap item currently on HOLD and excluded from strict search.`
          : `"${fp}" adalah produk masa depan yang masih HOLD dan belum terbit, sehingga dikecualikan dari hasil ketat.`
      );
      markTokensRecognized(fp);
    }
  }

  for (const rule of CATEGORY_PHRASES) {
    for (const p of rule.phrases) {
      if (containsPhrase(padded, p)) {
        if (!inferredCategoryIds.includes(rule.id)) inferredCategoryIds.push(rule.id);
        if (rule.id === 'educational_games') explicitGameIntent = true;
        if (rule.id === 'teacher_journal') explicitJournalIntent = true;
        if (rule.id === 'teaching_tools') explicitToolIntent = true;
        markTokensRecognized(p);
      }
    }
  }

  // Distinguish teacher intent categories for transparent routing
  if (explicitToolIntent) teacherIntents.push('teaching_aid');
  if (explicitJournalIntent) teacherIntents.push('teacher_reading');
  if (explicitGameIntent) teacherIntents.push('play_practice');
  if (containsPhrase(padded, 'asesmen formatif') || containsPhrase(padded, 'formative assessment')) {
    teacherIntents.push('formative_assessment');
  }
  if (containsPhrase(padded, 'ice breaking') || containsPhrase(padded, 'icebreaker') || containsPhrase(padded, 'aktivitas kelompok')) {
    teacherIntents.push('classroom_activity_ideas');
  }

  for (const tok of tokens) {
    const stageId = STAGE_TOKENS.get(tok);
    if (stageId) {
      if (!inferredStageIds.includes(stageId)) inferredStageIds.push(stageId);
      recognizedTokens.add(tok);
    }
  }
  for (const rule of STAGE_PHRASES) {
    for (const p of rule.phrases) {
      if (containsPhrase(padded, p)) {
        if (!inferredStageIds.includes(rule.id)) inferredStageIds.push(rule.id);
        markTokensRecognized(p);
      }
    }
  }

  // Conservative grade extraction (anchored numerals, Roman numerals, and English ordinals)
  for (let i = 0; i < tokens.length; i++) {
    const t = tokens[i];
    if (t === 'kelas' || t === 'kls' || t === 'grade' || t === 'gr') {
      recognizedTokens.add(t);
      const next = tokens[i + 1];
      if (next) {
        let num = null;
        if (/^\d+$/.test(next)) {
          num = Number.parseInt(next, 10);
        } else if (Object.prototype.hasOwnProperty.call(ROMAN_GRADES, next)) {
          num = ROMAN_GRADES[next];
        }
        if (num !== null) {
          recognizedTokens.add(next);
          if (num >= 1 && num <= 12) {
            const gid = `grade_${num}`;
            if (!inferredGradeIds.includes(gid)) inferredGradeIds.push(gid);
          } else if (num === 13) {
            explicitUnsupportedGrade = true;
            unsupportedIntentHints.push('Grade XIII (SMK) recognized, but zero published products currently verify Grade XIII.');
          } else {
            explicitUnsupportedGrade = true;
            unsupportedIntentHints.push(`Grade "${next}" is outside supported K-12 / SMK grade range.`);
          }
        }
      }
    }
    const ordMatch = t.match(/^(\d+)(st|nd|rd|th)$/);
    if (ordMatch && tokens[i + 1] === 'grade') {
      const num = Number.parseInt(ordMatch[1], 10);
      recognizedTokens.add(t);
      recognizedTokens.add('grade');
      if (num >= 1 && num <= 12) {
        const gid = `grade_${num}`;
        if (!inferredGradeIds.includes(gid)) inferredGradeIds.push(gid);
      } else {
        explicitUnsupportedGrade = true;
        unsupportedIntentHints.push(`Grade "${t}" is outside supported K-12 / SMK grade range.`);
      }
    }
  }

  for (const rule of SUBJECT_RULES) {
    for (const p of rule.phrases) {
      if (containsPhrase(padded, p)) {
        if (!inferredSubjectIds.includes(rule.id)) inferredSubjectIds.push(rule.id);
        markTokensRecognized(p);
      }
    }
  }

  // Three Phase 10B-03 Ambiguous Aliases preserved explicitly (SOFT intent — never collapsed!)
  let hasAmbiguousSubjectAlias = false;
  if (containsPhrase(padded, 'sains')) {
    recognizedTokens.add('sains');
    hasAmbiguousSubjectAlias = true;
    if (inferredStageIds.includes('stage_sd') && !inferredStageIds.includes('stage_smp') && !inferredStageIds.includes('stage_sma')) {
      if (!inferredSubjectIds.includes('subject_ipas')) inferredSubjectIds.push('subject_ipas');
    } else if ((inferredStageIds.includes('stage_smp') || inferredStageIds.includes('stage_sma')) && !inferredStageIds.includes('stage_sd')) {
      if (!inferredSubjectIds.includes('subject_ipa')) inferredSubjectIds.push('subject_ipa');
    } else {
      for (const sid of ['subject_ipas', 'subject_ipa']) {
        if (!inferredSubjectIds.includes(sid)) inferredSubjectIds.push(sid);
      }
      ambiguityHints.push({
        term: 'sains',
        candidateSubjectIds: ['subject_ipas', 'subject_ipa'],
        messageId: 'Istilah "sains" dapat merujuk pada IPAS (SD) atau IPA (SMP/SMA); hasil menampilkan keduanya.',
        messageEn: '"sains" can refer to IPAS (Elementary) or IPA (Middle/High School); showing both subjects.',
      });
    }
  }

  if (containsPhrase(padded, 'ilmu sosial')) {
    markTokensRecognized('ilmu sosial');
    hasAmbiguousSubjectAlias = true;
    if (inferredStageIds.includes('stage_sd') && !inferredStageIds.includes('stage_smp') && !inferredStageIds.includes('stage_sma')) {
      if (!inferredSubjectIds.includes('subject_ipas')) inferredSubjectIds.push('subject_ipas');
    } else if ((inferredStageIds.includes('stage_smp') || inferredStageIds.includes('stage_sma')) && !inferredStageIds.includes('stage_sd')) {
      if (!inferredSubjectIds.includes('subject_ips')) inferredSubjectIds.push('subject_ips');
    } else {
      for (const sid of ['subject_ipas', 'subject_ips']) {
        if (!inferredSubjectIds.includes(sid)) inferredSubjectIds.push(sid);
      }
      ambiguityHints.push({
        term: 'ilmu sosial',
        candidateSubjectIds: ['subject_ipas', 'subject_ips'],
        messageId: 'Istilah "ilmu sosial" dibedakan antara IPAS (SD) dan IPS (SMP/SMA).',
        messageEn: '"ilmu sosial" spans IPAS (Elementary) and IPS (Middle/High School).',
      });
    }
  }

  if (containsPhrase(padded, 'koding') || containsPhrase(padded, 'coding')) {
    recognizedTokens.add('koding');
    recognizedTokens.add('coding');
    hasAmbiguousSubjectAlias = true;
    for (const sid of ['subject_kka_coding_ai', 'subject_informatika']) {
      if (!inferredSubjectIds.includes(sid)) inferredSubjectIds.push(sid);
    }
    ambiguityHints.push({
      term: containsPhrase(padded, 'koding') ? 'koding' : 'coding',
      candidateSubjectIds: ['subject_kka_coding_ai', 'subject_informatika'],
      messageId: 'Istilah "koding/coding" mencakup mata pelajaran KKA (Koding & Kecerdasan Artifisial) dan Informatika.',
      messageEn: '"koding/coding" spans KKA (Coding & AI) and Informatics.',
    });
  }

  for (const rule of TOPIC_RULES) {
    for (const p of rule.phrases) {
      if (containsPhrase(padded, p)) {
        if (!inferredTopicIds.includes(rule.id)) inferredTopicIds.push(rule.id);
        markTokensRecognized(p);
      }
    }
  }

  for (const rule of MODE_RULES) {
    for (const p of rule.phrases) {
      if (containsPhrase(padded, p)) {
        if (!inferredModes.includes(rule.id)) inferredModes.push(rule.id);
        markTokensRecognized(p);
      }
    }
  }

  for (const p of FOUR_PLAYER_PHRASES) {
    if (containsPhrase(padded, p)) {
      fourPlayerRequired = true;
      if (!inferredModes.includes('SQUAD')) inferredModes.push('SQUAD');
      markTokensRecognized(p);
    }
  }

  if (containsPhrase(padded, '2x2') || containsPhrase(padded, 'squad 2x2')) {
    recognizedTokens.add('2x2');
    unsupportedIntentHints.push(
      'SQUAD 2x2 is not a universal or core mode across MANDAI products; check individual verified modes.'
    );
  }

  for (const rule of DEVICE_RULES) {
    for (const p of rule.phrases) {
      if (containsPhrase(padded, p)) {
        if (!inferredDevices.includes(rule.id)) inferredDevices.push(rule.id);
        markTokensRecognized(p);
      }
    }
  }

  for (const rule of TEACHER_USE_CASE_RULES) {
    for (const p of rule.phrases) {
      if (containsPhrase(padded, p)) {
        if (!inferredTeacherUseCases.includes(rule.id)) inferredTeacherUseCases.push(rule.id);
        markTokensRecognized(p);
      }
    }
  }

  // Detect explicit conflicting constraints (NEVER silently relax!)
  if (explicitJournalIntent && (explicitGameIntent || fourPlayerRequired)) {
    conflictingConstraints.push({
      code: 'CONFLICT_JOURNAL_AND_GAME',
      messageId: 'Konflik filter: jurnal/artikel guru tidak memiliki mode permainan atau 4 pemain. Ubah atau hapus salah satu kata kunci.',
      messageEn: 'Conflicting constraints: teacher journal articles cannot satisfy game or 4-player requirements. Reset or broaden your query.',
    });
  }
  if (inferredStageIds.length > 0 && inferredGradeIds.length > 0) {
    const anyStageCompatible = inferredStageIds.some((st) => {
      const allowed = STAGE_ALLOWED_GRADES[st];
      if (!allowed || allowed.size === 0) return false;
      return inferredGradeIds.some((g) => allowed.has(g));
    });
    if (!anyStageCompatible) {
      conflictingConstraints.push({
        code: 'CONFLICT_STAGE_AND_GRADE',
        messageId: `Konflik jenjang/kelas: ${inferredStageIds.join(', ')} tidak sesuai dengan ${inferredGradeIds.join(', ')}.`,
        messageEn: `Conflicting stage and grade: ${inferredStageIds.join(', ')} does not align with ${inferredGradeIds.join(', ')}.`,
      });
    }
  }

  const unknownTerms = tokens.filter((t) => !recognizedTokens.has(t));
  const residualTopicTokens = unknownTerms.filter((t) => !GENERIC_STOPWORDS.has(t));

  // Separate HIGH-CONFIDENCE explicit hard constraints vs SOFT preferences
  const hardConstraints = {
    categoryIds: [...inferredCategoryIds].filter((c) => {
      // Do not hard-lock teaching_tools and teacher_journal together unless both requested
      if (explicitJournalIntent && explicitGameIntent) return true;
      if (c === 'educational_games' && explicitJournalIntent) return false;
      return true;
    }),
    stageIds: [...inferredStageIds],
    gradeIds: [...inferredGradeIds],
    subjectIds: hasAmbiguousSubjectAlias ? [] : [...inferredSubjectIds],
    topicIds: [...inferredTopicIds],
    modes: fourPlayerRequired ? [] : [...inferredModes],
    devices: [...inferredDevices],
    fourPlayerRequired,
    excludeJournals: explicitGameIntent && !explicitJournalIntent,
    explicitUnsupportedGrade,
  };

  // Special case: if user typed "game" WITH "panduan guru" or "artikel", journal wins only if explicitly no conflict
  if (explicitJournalIntent && !explicitGameIntent && !fourPlayerRequired) {
    hardConstraints.categoryIds = ['teacher_journal'];
  }

  const softPreferences = {
    subjectIds: hasAmbiguousSubjectAlias ? [...inferredSubjectIds] : [],
    teacherUseCaseIds: [...inferredTeacherUseCases],
    typoDerivedIntent: false,
  };

  const hasAnyStructured =
    hardConstraints.categoryIds.length > 0 ||
    hardConstraints.stageIds.length > 0 ||
    hardConstraints.gradeIds.length > 0 ||
    hardConstraints.subjectIds.length > 0 ||
    hardConstraints.topicIds.length > 0 ||
    hardConstraints.modes.length > 0 ||
    hardConstraints.devices.length > 0 ||
    hardConstraints.fourPlayerRequired ||
    softPreferences.subjectIds.length > 0 ||
    softPreferences.teacherUseCaseIds.length > 0;

  const confidence = conflictingConstraints.length > 0
    ? 'CONFLICT'
    : isFutureProductQuery
      ? 'UNPUBLISHED_HOLD'
      : hasAnyStructured
        ? (residualTopicTokens.length === 0 ? 'HIGH' : 'MEDIUM')
        : 'LEXICAL_ONLY';

  return {
    rawQuery: boundedQuery,
    normalizedQuery,
    truncated,
    tokens,
    recognizedTokens: Array.from(recognizedTokens),
    residualTopicTokens,
    inferredCategoryIds,
    inferredStageIds,
    inferredGradeIds,
    inferredSubjectIds,
    inferredTopicIds,
    inferredModes,
    inferredDevices,
    inferredTeacherUseCases,
    hardConstraints,
    softPreferences,
    teacherIntents,
    fourPlayerRequired,
    isFutureProductQuery,
    conflictingConstraints,
    ambiguityHints,
    unsupportedIntentHints,
    unknownTerms,
    confidence,
    provenance: 'RULE_BASED_TAXONOMY_PARSER_V2',
    gradeEstablishesLegalAge: false,
    uiLocale,
  };
}
