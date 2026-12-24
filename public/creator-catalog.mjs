// MC-06-12G — verified public Creator Studio catalog receipts only.
// Existing shadow registry stays immutable. This overlay never reads Supabase,
// exposes private snapshots, or publishes approved/held/draft content.
const rows = [
  {
    "id": "my-wonderful-school",
    "kind": "interactive_media",
    "status": "published",
    "contentId": "04d9597f-dfad-4aca-8746-3951ed0a5cd4",
    "revisionId": "1077c428-d8c9-449a-b630-6b9f809dded7",
    "releaseDigest": "4cdcf1cb25045bd96e131984fbc3ef9a76f983c55b85b2558a28f3665bdd0ce0",
    "publishedAt": "2026-12-24 06:44:19.560735+00",
    "sequence": 6,
    "title": {
      "id": "My Wonderful School!",
      "en": "My Wonderful School!"
    },
    "theme": {
      "id": "Lingkungan Sekolah",
      "en": "My School"
    },
    "stageIds": [
      "stage_paud",
      "stage_tk"
    ],
    "thumbnail": "/assets/mandai-learning/thumb-dashboard/mandai-learning-mascot.avif",
    "thumbnailStatus": "brand-placeholder",
    "routes": {
      "id": "/learning/my-wonderful-school-petualangan-seru-mengenal-sekolah-untuk-paud",
      "en": "/en/learning/my-wonderful-school-interactive-preschool-and-kindergarten-learning"
    },
    "description": {
      "id": "MY WONDERFUL SCHOOL! adalah media pembelajaran interaktif bertema sekolah dari MANDAI LEARNING yang dirancang untuk anak PAUD dan TK. Media ini membantu anak mengenal lingkungan sekolah, warga sekolah, kebiasaan positif, serta pentingnya belajar dan bermain bersama melalui pengalaman pembelajaran yang menyenangkan. Dirancang untuk mendukung pembelajaran Fase Fondasi dan pemanfaatan Papan Interaktif Digital (IFP) di kelas.",
      "en": "MY WONDERFUL SCHOOL! is an interactive early childhood learning resource by MANDAI LEARNING. Designed for preschool and kindergarten learners, it encourages children to explore their school environment, recognize members of the school community, develop positive habits, and enjoy learning together. It supports play-based learning, classroom participation, and teacher-guided activities using interactive flat panels and compatible digital devices."
    },
    "goals": {
      "id": [
        "Anak mampu mengenal lingkungan dan warga sekolah, mengembangkan kemandirian dan kebiasaan positif, melatih kemampuan berkomunikasi dan bekerja sama, serta menumbuhkan rasa ingin tahu melalui kegiatan bermain dan pembelajaran interaktif yang menyenangkan."
      ],
      "en": [
        "Children will be able to explore their school environment and recognize members of the school community, develop independence and positive habits, practice communication and collaboration skills, and foster curiosity through enjoyable play-based and interactive learning activities."
      ]
    },
    "keywords": {
      "id": [
        "media pembelajaran PAUD TK",
        "tema sekolah",
        "lingkungan sekolah",
        "warga sekolah",
        "fase fondasi",
        "belajar bersama"
      ],
      "en": [
        "preschool kindergarten learning",
        "school theme",
        "school community",
        "school environment",
        "foundation stage",
        "learning together"
      ]
    }
  },
  {
    "id": "game-ifp-untuk-kelas-besar",
    "kind": "article",
    "status": "published",
    "contentId": "b3882430-8258-44f0-9d7e-35f0c2182088",
    "revisionId": "de7a3798-d391-4d1e-84c7-73c8a1982fdc",
    "routes": {
      "id": "/jurnal-guru/game-ifp-untuk-kelas-besar",
      "en": "/en/journal/ifp-educational-games-for-large-classes"
    },
    "title": {
      "id": "Game IFP untuk Kelas Besar: Strategi Belajar Aktif dan Kolaboratif",
      "en": "IFP Educational Games for Large Classes: Active and Collaborative Learning"
    },
    "description": {
      "id": "Panduan praktis bagi guru memanfaatkan game edukasi berbasis IFP atau game IFP untuk meningkatkan partisipasi, kolaborasi, dan keterlibatan siswa di kelas besar.",
      "en": "A practical guide for teachers using IFP educational games to improve student participation, collaboration, and engagement in large classrooms."
    },
    "goals": {
      "id": [
        "Guru mampu menerapkan game IFP untuk mendukung pembelajaran aktif, kolaboratif, dan asesmen formatif di kelas besar."
      ],
      "en": []
    },
    "keywords": {
      "id": [],
      "en": []
    },
    "stageIds": [],
    "thumbnail": "/assets/creator/6c230c5742e6ee40ab941ee30fca2f6441d3b39e16918c568566722c5e1e863e.avif",
    "thumbnailStatus": "author-provided",
    "releaseDigest": "602a9760afb5b79cbb994518b2dda35cb368ba7f072484b95bfe86af243a134e",
    "publishedAt": "2026-12-24T15:05:50.390Z",
    "sequence": 7
  }
];
const categories = Object.freeze({interactive_media:'interactive_learning_media',game:'educational_games',teacher_tool:'teaching_tools',article:'teacher_journal'});
const prefixes = Object.freeze({interactive_media:['/learning/','/en/learning/'],game:['/game/','/en/game/'],teacher_tool:['/tool/','/en/tool/'],article:['/jurnal-guru/','/en/journal/']});
const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
const slug = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const text = v => typeof v === 'string' && v.trim().length>0;
const safeRoute = (r,p) => typeof r==='string' && r.startsWith(p) && slug.test(r.slice(p.length));
export function eligibleCreatorEntry(r) {
  if (!r || !Object.hasOwn(categories,r.kind) || r.status!=='published' ||
      !slug.test(r.id||'') || !uuid.test(r.contentId||'') || !uuid.test(r.revisionId||'') ||
      !/^[a-f0-9]{64}$/.test(r.releaseDigest||'') || !Number.isFinite(Date.parse(r.publishedAt)) ||
      !Number.isInteger(r.sequence) || r.sequence<1 || !Array.isArray(r.stageIds)) return false;
  return ['id','en'].every((l,i)=>safeRoute(r.routes?.[l],prefixes[r.kind][i]) &&
    text(r.title?.[l]) && text(r.description?.[l]) && Array.isArray(r.goals?.[l]) &&
    r.goals[l].every(text) && Array.isArray(r.keywords?.[l]) && r.keywords[l].every(text));
}
export const creatorCatalog = Object.freeze(rows.filter(eligibleCreatorEntry));
export const creatorEntryFor = id => creatorCatalog.find(r=>r.id===id);
export const creatorRouteFor = (id,locale) => creatorEntryFor(id)?.routes[locale==='en'?'en':'id'] || null;
export const creatorLatestItems = () => creatorCatalog.filter(r=>['game','interactive_media'].includes(r.kind)).map(r=>({
  id:r.id,title:r.title,kind:r.kind==='interactive_media'?'learning':'game',sequence:r.sequence,
  publishedAt:r.publishedAt,status:r.status,routes:r.routes,thumbnail:r.thumbnail
}));
export function mergeCreatorCatalog(base, entries=creatorCatalog) {
  const original=base.sharedCore.documents;
  const docs=original.slice();
  const id={...base.localeId,projections:{...base.localeId.projections}};
  const en={...base.localeEn,projections:{...base.localeEn.projections}};
  const dest={...base.destinationMetaById};
  const usedIds=new Set(original.map(d=>d.entityId));
  const usedRoutes=new Set([id,en].flatMap(l=>Object.values(l.projections).map(p=>p.routePath)));
  const added=[];
  for(const r of entries) {
    if(!eligibleCreatorEntry(r) || usedIds.has(r.id) || ['id','en'].some(l=>usedRoutes.has(r.routes[l]))) continue;
    const category=categories[r.kind];
    const entityKind=r.kind==='article'?'article_resource':'product_resource';
    docs.push({entityId:r.id,entityKind,primaryCategory:category,primaryType:category,secondaryCategories:[],
      lifecycleState:'PUBLISHED_OBSERVED',searchEligible:true,evidenceState:'VERIFIED',availableLocales:['id','en'],
      stageIds:[...r.stageIds],gradeIds:[],subjectIds:[],topicIds:[],verifiedModes:[],verifiedDevices:[],
      verifiedFourPlayer:false,gradeDerivationType:'NONE',hasVerifiedStudentGrade:false,
      provenanceSources:['CREATOR_STUDIO_PUBLISHED_RECEIPT'],isIndonesianOnlyArticle:false});
    for(const [l,shard] of [['id',id],['en',en]]) {
      shard.projections[r.id]={locale:l,title:r.title[l],description:r.description[l],
        alternateNames:[r.id.replaceAll('-',' ')],keywords:[...r.keywords[l]],learningGoals:[...r.goals[l]],
        routePath:r.routes[l],observedUrl:'https://papaninteraktif.com'+r.routes[l],
        gradeDisplay:r.stageIds.includes('stage_paud')?(l==='en'?'Preschool / Kindergarten':'PAUD / TK'):'',
        subjectDisplay:'',isAlternateLocaleFallback:false};
      usedRoutes.add(r.routes[l]);
    }
    dest[r.id]={hostingClassification:'FIRST_PARTY_PORTAL_ROUTE',healthCheckStatus:'VERIFIED'};
    usedIds.add(r.id);added.push(r.id);
  }
  if(!added.length) return base;
  return {...base,sharedCore:{...base.sharedCore,documents:docs,indexVersion:base.sharedCore.indexVersion+'+creator-12g'},
    localeId:id,localeEn:en,destinationMetaById:dest,
    manifest:{...base.manifest,baseCombinedIndexSha256:base.manifest?.combinedIndexSha256,combinedIndexSha256:undefined,creatorOverlayIds:added}};
}
