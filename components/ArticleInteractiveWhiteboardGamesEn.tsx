import React, { useEffect } from 'react';
import { applySEOMetadata } from '../seo';
import { AlternateRouteResolution } from '../localeEngine';
import LanguageSwitcher from './LanguageSwitcher';

interface ArticleInteractiveWhiteboardGamesEnProps {
  onBack: () => void;
  navigateTo: (view: any, path: string) => void;
  onSwitchLocale?: (resolution: AlternateRouteResolution) => void;
}

const ArticleInteractiveWhiteboardGamesEn: React.FC<ArticleInteractiveWhiteboardGamesEnProps> = ({
  onBack,
  navigateTo,
  onSwitchLocale,
}) => {
  const origin = 'https://papaninteraktif.com';
  const idPath = '/jurnal-guru/game-ifp';
  const enPath = '/en/journal/interactive-whiteboard-games';
  const currentUrl = `${origin}${enPath}`;

  useEffect(() => {
    window.scrollTo(0, 0);

    const title = 'Interactive Whiteboard & Smartboard Games for Teachers | Papan Interaktif';
    const description =
      'A practical guide to free educational interactive whiteboard (IWB), smartboard, and Interactive Flat Panel (IFP) games for early years, primary, and elementary classrooms—including local multiplayer modes and BAWAL JUNIOR.';
    const headline = 'Educational Interactive Whiteboard Games: A Practical Guide for Teachers';

    applySEOMetadata({
      lang: 'en',
      title,
      description,
      canonical: currentUrl,
      hreflangs: [
        { lang: 'id', href: `${origin}${idPath}` },
        { lang: 'en', href: `${origin}${enPath}` },
        { lang: 'x-default', href: `${origin}${idPath}` },
      ],
      openGraph: {
        title,
        description,
        type: 'article',
        url: currentUrl,
        locale: 'en_US',
        siteName: 'Papan Interaktif',
      },
      twitter: {
        card: 'summary_large_image',
        title,
        description,
      },
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'WebPage',
            '@id': currentUrl,
            url: currentUrl,
            name: title,
            description,
            inLanguage: 'en',
            isPartOf: { '@id': `${origin}/#website` },
            mainEntity: { '@id': `${currentUrl}#article` },
            breadcrumb: { '@id': `${currentUrl}#breadcrumb` },
          },
          {
            '@type': 'Article',
            '@id': `${currentUrl}#article`,
            headline,
            description,
            inLanguage: 'en',
            url: currentUrl,
            datePublished: '2026-12-16',
            dateModified: '2026-12-16',
            author: { '@id': `${origin}/#founder` },
            publisher: { '@id': `${origin}/#organization` },
            mainEntityOfPage: { '@id': currentUrl },
            about: [
              'Interactive Whiteboard Games',
              'Smartboard Games for Teachers',
              'Interactive Flat Panel Educational Games',
              'Classroom Touchscreen Learning',
            ],
          },
          {
            '@type': 'BreadcrumbList',
            '@id': `${currentUrl}#breadcrumb`,
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: `${origin}/en/` },
              { '@type': 'ListItem', position: 2, name: 'Teacher Journal', item: `${origin}/en/journal` },
              { '@type': 'ListItem', position: 3, name: 'Educational Interactive Whiteboard Games', item: currentUrl },
            ],
          },
          {
            '@type': 'FAQPage',
            '@id': `${currentUrl}#faq`,
            inLanguage: 'en',
            isPartOf: { '@id': `${origin}/#website` },
            mainEntity: [
              {
                '@type': 'Question',
                name: 'What is the difference between an Interactive Whiteboard (IWB), a smartboard, and an Interactive Flat Panel (IFP)?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Historically, an interactive whiteboard (IWB) paired a projector with a wall-mounted touch surface, whereas an Interactive Flat Panel (IFP/IFPD) is an all-in-one backlit LED touchscreen display. In everyday classroom conversation, many teachers use smartboard, interactive board, and interactive display as umbrella terms for both.',
                },
              },
              {
                '@type': 'Question',
                name: 'Are these classroom games compatible with every smartboard brand?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Papan Interaktif games are standard browser-based web applications rather than proprietary hardware software. They are designed to run in modern web browsers on interactive flat panels, smartboards, laptops, and tablets, though display scaling and multi-touch behavior depend on each device’s browser engine and hardware touch support. Papan Interaktif is independent and not affiliated with SMART Technologies, BenQ, ViewSonic, or Promethean.',
                },
              },
              {
                '@type': 'Question',
                name: 'Which games support simultaneous same-screen multiplayer versus turn-based play?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Verified same-screen local multiplayer titles include BAWAL JUNIOR (SOLO, DUEL, TRIO, SQUAD), TARIK TAMBANG (SOLO, DUEL, SQUAD), GEBUK GULING MATEMATIKA (2-player duel), and Dino Tug-of-War (2-player). Other titles such as Color Link Junior, WATER HERO JUNIOR, SCIENCELINK, and NusaBoard are ideal for turn-based or team-rotation play.',
                },
              },
              {
                '@type': 'Question',
                name: 'How many languages does BAWAL JUNIOR support compared to the Papan Interaktif portal?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'The Papan Interaktif portal publishes its pages in 2 interface languages (Indonesian and English). Inside the standalone BAWAL JUNIOR game itself, teachers and families can choose from 15 selectable in-game languages for interface and voice prompts.',
                },
              },
            ],
          },
        ],
      },
    });
  }, [currentUrl, enPath, idPath, origin]);

  const handleSpaLink = (e: React.MouseEvent<HTMLAnchorElement>, view: string, path: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    navigateTo(view, path);
  };

  return (
    <div className="min-h-[100dvh] bg-[#F4F8FD] text-slate-800 font-sans pb-16">
      <div className="bg-white/95 backdrop-blur-md border-b border-slate-200 sticky top-0 z-40">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 text-[#0C1A69] font-black hover:text-blue-700 bg-slate-50 hover:bg-blue-50 px-4 py-2 rounded-xl text-xs sm:text-sm border border-slate-200 transition-colors min-h-[44px]"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <line x1="19" y1="12" x2="5" y2="12"></line>
              <polyline points="12 19 5 12 12 5"></polyline>
            </svg>
            TEACHER JOURNAL
          </button>
          <LanguageSwitcher
            currentLocale="en"
            currentPath={enPath}
            onSelectLocale={(res) => {
              if (onSwitchLocale) {
                onSwitchLocale(res);
              } else {
                navigateTo(res.view, res.path);
              }
            }}
          />
        </div>
      </div>

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pt-8 md:pt-12">
        <nav aria-label="Breadcrumb" className="mb-5">
          <ol className="flex flex-wrap items-center gap-2 text-xs sm:text-sm font-semibold text-slate-500">
            <li>
              <a href="/en/" onClick={(e) => handleSpaLink(e, 'home', '/en/')} className="hover:text-[#0C1A69] transition-colors">
                Home
              </a>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <a href="/en/journal" onClick={(e) => handleSpaLink(e, 'blogEn', '/en/journal')} className="hover:text-[#0C1A69] transition-colors">
                Teacher Journal
              </a>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-[#0C1A69] font-bold">
              Interactive Whiteboard Games
            </li>
          </ol>
        </nav>

        <header className="bg-white rounded-3xl p-6 md:p-10 shadow-sm border border-slate-200/80 mb-8">
          <div className="flex flex-wrap items-center gap-2 mb-4">
            <span className="inline-block bg-blue-100 text-[#0C1A69] px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider">
              Flagship International Teacher Guide
            </span>
            <span className="inline-block bg-emerald-50 text-emerald-800 px-3 py-1 rounded-full text-xs font-bold border border-emerald-200">
              IWB · Smartboard · IFP · Touchscreen Learning
            </span>
          </div>

          <h1 className="text-3xl md:text-5xl font-black text-[#0C1A69] tracking-tight leading-[1.15] mb-5">
            Educational Interactive Whiteboard Games: A Practical Guide for Teachers
          </h1>

          <p className="text-base md:text-lg text-slate-700 leading-relaxed font-medium mb-6">
            Whether your classroom uses an <strong>interactive whiteboard (IWB)</strong>, an{' '}
            <strong>Interactive Flat Panel (IFP / IFPD)</strong>, a <strong>smartboard</strong>, or a large{' '}
            <strong>classroom interactive touchscreen</strong>, browser-based educational games turn whole-class
            practice into hands-on learning. This practical guide explains display terminology, compares local
            multiplayer versus turn-based play, and maps free teacher-created MANDAI games across early years,
            kindergarten, primary, and elementary classrooms.
          </p>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-slate-100 text-xs sm:text-sm text-slate-600">
            <div>
              <strong className="text-[#0C1A69]">Author:</strong> Deni Ranoptri, S.Pd., M.Pd. · Educator &amp; Creator of MANDAI (Papan Interaktif)
            </div>
            <div>
              <span className="font-semibold">Motto:</span> <em>&ldquo;From Borneo, Inspiring the World.&rdquo;</em>
            </div>
          </div>
        </header>

        <div className="bg-white rounded-3xl p-6 md:p-10 shadow-sm border border-slate-200/80 space-y-10 leading-relaxed text-slate-700">
          {/* TABLE OF CONTENTS */}
          <nav aria-label="Guide Table of Contents" className="bg-blue-50/70 rounded-2xl p-5 border border-blue-100">
            <h2 className="text-base font-black text-[#0C1A69] mb-3 uppercase tracking-wide">In This Guide</h2>
            <ol className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm font-semibold text-blue-900 list-decimal pl-5">
              <li><a href="#device-terminology" className="hover:underline">IWB, IFP, Smartboard &amp; Interactive Display Terms Explained</a></li>
              <li><a href="#multiplayer-modes" className="hover:underline">Same-Screen Local Multiplayer vs. Turn-Based &amp; Online Play</a></li>
              <li><a href="#curriculum-clusters" className="hover:underline">Subject &amp; Age Clusters (Early Years, Primary &amp; Elementary)</a></li>
              <li><a href="#bawal-junior-spotlight" className="hover:underline">Spotlight: BAWAL JUNIOR (8 Worlds &amp; 15 In-Game Languages)</a></li>
              <li><a href="#classroom-playbook" className="hover:underline">Classroom Playbook: Warm-Ups, Brain Breaks &amp; Station Rotation</a></li>
              <li><a href="#teacher-faq" className="hover:underline">Frequently Asked Questions for Teachers</a></li>
            </ol>
          </nav>

          {/* SECTION 1: DEVICE TERMINOLOGY */}
          <section id="device-terminology" className="scroll-mt-24 space-y-4">
            <h2 className="text-2xl md:text-3xl font-black text-[#0C1A69]">
              1. Understanding Classroom Display Terminology: IWB, IFP, IFPD, and Smartboards
            </h2>
            <p>
              Teachers across North America, the UK, Australia, New Zealand, and Southeast Asia often search for the
              same classroom activity using different hardware names—ranging from <em>smartboard games</em> and{' '}
              <em>interactive whiteboard games</em> to <em>interactive flat panel games</em> and{' '}
              <em>interactive touch display activities</em>. Understanding the technical distinctions helps you plan
              reliable browser sessions:
            </p>
            <div className="overflow-x-auto rounded-2xl border border-slate-200">
              <table className="w-full text-left text-sm border-collapse">
                <thead className="bg-slate-100 text-[#0C1A69]">
                  <tr>
                    <th className="p-3.5 font-black border-b border-slate-200">Device Term</th>
                    <th className="p-3.5 font-black border-b border-slate-200">Technical Distinction</th>
                    <th className="p-3.5 font-black border-b border-slate-200">Classroom Gameplay Note</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  <tr>
                    <td className="p-3.5 font-bold text-[#0C1A69]">Interactive Flat Panel (IFP / IFPD)</td>
                    <td className="p-3.5">A self-contained 65&Prime;–86&Prime; LED/LCD interactive touchscreen with built-in OS or connected OPS/laptop—no external projector required.</td>
                    <td className="p-3.5">Crisp visibility in bright rooms and direct finger/stylus touch; well suited for local 2–4 player classroom zones when supported by the browser.</td>
                  </tr>
                  <tr>
                    <td className="p-3.5 font-bold text-[#0C1A69]">Interactive Whiteboard (IWB)</td>
                    <td className="p-3.5">Common UK, Australian, and international term; traditionally a projector-fed touch board, now also used broadly for modern classroom touch displays.</td>
                    <td className="p-3.5">Projector-based boards may allow only single-touch or dual-touch; turn-based puzzles and team rotations work reliably on every setup.</td>
                  </tr>
                  <tr>
                    <td className="p-3.5 font-bold text-[#0C1A69]">Smartboard / Smart Board</td>
                    <td className="p-3.5">Widely used generic term in US and Canadian elementary schools for classroom interactive boards and digital displays.</td>
                    <td className="p-3.5">Browser-based HTML5 games avoid proprietary whiteboard file formats and open quickly from a pinned bookmark.</td>
                  </tr>
                  <tr>
                    <td className="p-3.5 font-bold text-[#0C1A69]">Interactive Digital Board &amp; Classroom Touchscreen</td>
                    <td className="p-3.5">General descriptors covering large wall-mounted displays, mobile touch carts, and classroom interactive monitors.</td>
                    <td className="p-3.5">Adjust browser zoom or full-screen mode (F11) so early years and primary learners can reach every button comfortably.</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="bg-amber-50/80 border border-amber-200 rounded-2xl p-4 text-sm text-amber-950">
              <strong>Independence &amp; Compatibility Disclosure:</strong> Papan Interaktif (MANDAI) is an independent,
              teacher-created educational game platform and is <strong>not affiliated with or endorsed by</strong> SMART
              Technologies, BenQ, ViewSonic, Promethean, or any display manufacturer. Because schools operate diverse
              operating systems, browser engines, and touch sensors, we do not claim universal hardware compatibility;
              actual multi-touch and rendering performance depend on your classroom device and browser.
            </div>
          </section>

          {/* SECTION 2: MULTIPLAYER ACCURACY */}
          <section id="multiplayer-modes" className="scroll-mt-24 space-y-4">
            <h2 className="text-2xl md:text-3xl font-black text-[#0C1A69]">
              2. Classroom Play Modes: Simultaneous Same-Screen vs. Turn-Based vs. Online
            </h2>
            <p>
              When planning whole-class activities, knowing exactly how students interact with the screen prevents
              crowding and technical surprises. Across our 50-game catalog, we separate play formats clearly:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-slate-50 rounded-2xl p-5 border border-slate-200">
                <h3 className="font-black text-[#0C1A69] text-base mb-2">A. Simultaneous Local Same-Screen Multiplayer</h3>
                <p className="text-sm">
                  Selected titles provide dedicated local zones on one display—using each game&rsquo;s exact verified modes:
                </p>
                <ul className="list-disc pl-5 text-sm mt-2 space-y-1">
                  <li>
                    <a href="/en/game/bawal-junior" onClick={(e) => handleSpaLink(e, 'gameDetail', '/en/game/bawal-junior')} className="text-blue-700 font-bold underline">BAWAL JUNIOR</a>: <strong>SOLO, DUEL, TRIO, and SQUAD</strong> local play for ages 3–7.
                  </li>
                  <li>
                    <a href="/en/game/tarik-tambang" onClick={(e) => handleSpaLink(e, 'gameDetail', '/en/game/tarik-tambang')} className="text-blue-700 font-bold underline">TARIK TAMBANG</a>: <strong>SOLO, DUEL, and SQUAD</strong> multi-subject quiz tug-of-war.
                  </li>
                  <li>
                    <a href="/en/game/gebuk-guling-matematika" onClick={(e) => handleSpaLink(e, 'gameDetail', '/en/game/gebuk-guling-matematika')} className="text-blue-700 font-bold underline">GEBUK GULING MATEMATIKA</a>: <strong>2-player</strong> head-to-head mental math duel.
                  </li>
                  <li>
                    <a href="/en/game/adu-tarik-dino" onClick={(e) => handleSpaLink(e, 'gameDetail', '/en/game/adu-tarik-dino')} className="text-blue-700 font-bold underline">Dino Tug-of-War</a>: <strong>2-player</strong> quick classroom reflex duel.
                  </li>
                </ul>
              </div>
              <div className="bg-slate-50 rounded-2xl p-5 border border-slate-200">
                <h3 className="font-black text-[#0C1A69] text-base mb-2">B. Turn-Based &amp; Guided Problem Solving</h3>
                <p className="text-sm">
                  Ideal when you want the whole class to reason aloud while one student manipulates objects on the board—great for{' '}
                  <a href="/en/game/color-link-junior" onClick={(e) => handleSpaLink(e, 'gameDetail', '/en/game/color-link-junior')} className="text-blue-700 font-bold underline">Color Link Junior</a>,{' '}
                  <a href="/en/game/water-hero-junior" onClick={(e) => handleSpaLink(e, 'gameDetail', '/en/game/water-hero-junior')} className="text-blue-700 font-bold underline">WATER HERO JUNIOR</a>,{' '}
                  <a href="/en/game/sciencelink" onClick={(e) => handleSpaLink(e, 'gameDetail', '/en/game/sciencelink')} className="text-blue-700 font-bold underline">SCIENCELINK</a>, and{' '}
                  <a href="/en/game/nusaboard" onClick={(e) => handleSpaLink(e, 'gameDetail', '/en/game/nusaboard')} className="text-blue-700 font-bold underline">NusaBoard</a>.
                </p>
              </div>
              <div className="bg-slate-50 rounded-2xl p-5 border border-slate-200">
                <h3 className="font-black text-[#0C1A69] text-base mb-2">C. Team Competition &amp; Whole-Class Rotation</h3>
                <p className="text-sm">
                  Divide your elementary or primary class into small teams that rotate representatives to the board for timed rounds in{' '}
                  <a href="/en/game/banua-fruit-blast" onClick={(e) => handleSpaLink(e, 'gameDetail', '/en/game/banua-fruit-blast')} className="text-blue-700 font-bold underline">Banua Fruit Blast</a>,{' '}
                  <a href="/en/game/wonder-math-arena" onClick={(e) => handleSpaLink(e, 'gameDetail', '/en/game/wonder-math-arena')} className="text-blue-700 font-bold underline">Wonder Math Arena</a>, or{' '}
                  <a href="/en/game/bee-english-arena" onClick={(e) => handleSpaLink(e, 'gameDetail', '/en/game/bee-english-arena')} className="text-blue-700 font-bold underline">BEE ENGLISH ARENA</a>.
                </p>
              </div>
              <div className="bg-slate-50 rounded-2xl p-5 border border-slate-200">
                <h3 className="font-black text-[#0C1A69] text-base mb-2">D. Local Classroom Focus vs. Online Multiplayer</h3>
                <p className="text-sm">
                  Unlike account-based online quiz rooms where every student joins from a separate phone, Papan Interaktif focuses on <strong>free, no-login local browser play</strong> at the front-of-room board or shared tablet—keeping attention together without student sign-ups.
                </p>
              </div>
            </div>
          </section>

          {/* SECTION 3: CURRICULUM CLUSTERS */}
          <section id="curriculum-clusters" className="scroll-mt-24 space-y-4">
            <h2 className="text-2xl md:text-3xl font-black text-[#0C1A69]">
              3. Free Interactive Classroom Games by Age &amp; Subject Cluster
            </h2>
            <p>
              Every one of our 50 educational titles has a dedicated English product page documenting its verified
              learning focus, play modes, and in-game language availability. Explore by classroom need:
            </p>
            <div className="overflow-x-auto rounded-2xl border border-slate-200">
              <table className="w-full text-left text-sm border-collapse">
                <thead className="bg-slate-100 text-[#0C1A69]">
                  <tr>
                    <th className="p-3.5 font-black border-b border-slate-200">Educational Cluster</th>
                    <th className="p-3.5 font-black border-b border-slate-200">Verified MANDAI Games</th>
                    <th className="p-3.5 font-black border-b border-slate-200">Classroom Use &amp; Hub Link</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  <tr>
                    <td className="p-3.5 font-bold text-[#0C1A69]">Early Years, Preschool &amp; Kindergarten</td>
                    <td className="p-3.5">
                      <a href="/en/game/bawal-junior" onClick={(e) => handleSpaLink(e, 'gameDetail', '/en/game/bawal-junior')} className="text-blue-700 font-bold underline">BAWAL JUNIOR</a>,{' '}
                      <a href="/en/game/chicken-race-junior" onClick={(e) => handleSpaLink(e, 'gameDetail', '/en/game/chicken-race-junior')} className="text-blue-700 font-bold underline">CHICKEN RACE JUNIOR</a>,{' '}
                      <a href="/en/game/basket-angka-junior" onClick={(e) => handleSpaLink(e, 'gameDetail', '/en/game/basket-angka-junior')} className="text-blue-700 font-bold underline">Basket Angka Junior</a>
                    </td>
                    <td className="p-3.5">Letters, counting, shapes, colors, and touch motor control. Browse all 20 titles in the <a href="/en/educational-games-for-kids" onClick={(e) => handleSpaLink(e, 'hubKids', '/en/educational-games-for-kids')} className="text-blue-700 font-bold underline">Educational Games for Kids Hub</a>.</td>
                  </tr>
                  <tr>
                    <td className="p-3.5 font-bold text-[#0C1A69]">Elementary &amp; Primary Math / Maths</td>
                    <td className="p-3.5">
                      <a href="/en/game/gebuk-guling-matematika" onClick={(e) => handleSpaLink(e, 'gameDetail', '/en/game/gebuk-guling-matematika')} className="text-blue-700 font-bold underline">GEBUK GULING MATEMATIKA</a>,{' '}
                      <a href="/en/game/wonder-math-arena" onClick={(e) => handleSpaLink(e, 'gameDetail', '/en/game/wonder-math-arena')} className="text-blue-700 font-bold underline">Wonder Math Arena</a>,{' '}
                      <a href="/en/game/numeriq-math" onClick={(e) => handleSpaLink(e, 'gameDetail', '/en/game/numeriq-math')} className="text-blue-700 font-bold underline">NUMERIQ Math</a>
                    </td>
                    <td className="p-3.5">Mental arithmetic, addition/subtraction/multiplication/division fluency, and number matrices for elementary &amp; primary school lessons.</td>
                  </tr>
                  <tr>
                    <td className="p-3.5 font-bold text-[#0C1A69]">Literacy, Vocabulary &amp; ESL / EFL</td>
                    <td className="p-3.5">
                      <a href="/en/game/bee-english-arena" onClick={(e) => handleSpaLink(e, 'gameDetail', '/en/game/bee-english-arena')} className="text-blue-700 font-bold underline">BEE ENGLISH ARENA</a>,{' '}
                      <a href="/en/game/junior-race-academy" onClick={(e) => handleSpaLink(e, 'gameDetail', '/en/game/junior-race-academy')} className="text-blue-700 font-bold underline">JUNIOR RACE ACADEMY</a>,{' '}
                      <a href="/en/game/kata-gol" onClick={(e) => handleSpaLink(e, 'gameDetail', '/en/game/kata-gol')} className="text-blue-700 font-bold underline">KATA GOL!</a>
                    </td>
                    <td className="p-3.5">English vocabulary reinforcement for ESL/EFL classes plus early reading and sentence-building practice.</td>
                  </tr>
                  <tr>
                    <td className="p-3.5 font-bold text-[#0C1A69]">Science &amp; Spatial Logic Puzzles</td>
                    <td className="p-3.5">
                      <a href="/en/game/sciencelink" onClick={(e) => handleSpaLink(e, 'gameDetail', '/en/game/sciencelink')} className="text-blue-700 font-bold underline">SCIENCELINK</a>,{' '}
                      <a href="/en/game/color-link-junior" onClick={(e) => handleSpaLink(e, 'gameDetail', '/en/game/color-link-junior')} className="text-blue-700 font-bold underline">Color Link Junior</a>,{' '}
                      <a href="/en/game/water-hero-junior" onClick={(e) => handleSpaLink(e, 'gameDetail', '/en/game/water-hero-junior')} className="text-blue-700 font-bold underline">WATER HERO JUNIOR</a>
                    </td>
                    <td className="p-3.5">Visual reasoning, pathway planning, and science connections. Explore the <a href="/en/logic-educational-games" onClick={(e) => handleSpaLink(e, 'hubLogic', '/en/logic-educational-games')} className="text-blue-700 font-bold underline">Logic Educational Games Hub</a>.</td>
                  </tr>
                  <tr>
                    <td className="p-3.5 font-bold text-[#0C1A69]">Warm-Ups, Brain Breaks &amp; Ice Breakers</td>
                    <td className="p-3.5">
                      <a href="/en/game/adu-tarik-dino" onClick={(e) => handleSpaLink(e, 'gameDetail', '/en/game/adu-tarik-dino')} className="text-blue-700 font-bold underline">Dino Tug-of-War</a>,{' '}
                      <a href="/en/game/doodle" onClick={(e) => handleSpaLink(e, 'gameDetail', '/en/game/doodle')} className="text-blue-700 font-bold underline">Doodle AI</a>,{' '}
                      <a href="/en/game/banua-fruit-blast" onClick={(e) => handleSpaLink(e, 'gameDetail', '/en/game/banua-fruit-blast')} className="text-blue-700 font-bold underline">Banua Fruit Blast</a>
                    </td>
                    <td className="p-3.5">Short 3-to-5-minute energy resets between subjects. See the <a href="/en/educational-games-for-interactive-flat-panels" onClick={(e) => handleSpaLink(e, 'hubIfp', '/en/educational-games-for-interactive-flat-panels')} className="text-blue-700 font-bold underline">IFP &amp; Interactive Whiteboard Hub</a>.</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* SECTION 4: BAWAL JUNIOR SPOTLIGHT */}
          <section id="bawal-junior-spotlight" className="scroll-mt-24 bg-gradient-to-br from-sky-50 to-cyan-50 rounded-3xl p-6 md:p-8 border-2 border-sky-200 space-y-4">
            <div className="inline-block bg-sky-700 text-white px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider">
              International Early Years Spotlight · Catalog #50
            </div>
            <h2 className="text-2xl md:text-3xl font-black text-[#0C1A69]">
              4. BAWAL JUNIOR: Preschool &amp; Kindergarten Adventure for Global Classrooms
            </h2>
            <p>
              <strong>BAWAL JUNIOR</strong> (<em>The Magical River Adventure</em>) is built for early years, preschool,
              and kindergarten learners aged <strong>3–7</strong> across <strong>3 progressive age tiers</strong> and{' '}
              <strong>8 themed worlds</strong>. Designed for large touchscreens as well as tablets and laptops, it
              supports free, no-login browser play in <strong>SOLO, DUEL, TRIO, and SQUAD</strong> local modes.
            </p>
            <p>
              For multilingual schools and international families, BAWAL JUNIOR offers{' '}
              <strong>15 selectable in-game languages</strong> covering interface and voice prompts. To keep scope
              completely accurate: the <strong>Papan Interaktif web portal</strong> itself is published in{' '}
              <strong>2 languages (Indonesian and English)</strong>, while the 15-language selector lives directly inside
              the BAWAL JUNIOR game experience.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href="/en/game/bawal-junior"
                onClick={(e) => handleSpaLink(e, 'gameDetail', '/en/game/bawal-junior')}
                className="inline-flex items-center px-5 py-2.5 rounded-xl bg-[#0C1A69] text-white font-black text-sm hover:bg-blue-800 transition-colors"
              >
                Explore BAWAL JUNIOR Profile &rarr;
              </a>
              <a
                href="/en/guides/choosing-educational-games-for-kids"
                onClick={(e) => handleSpaLink(e, 'guideKids', '/en/guides/choosing-educational-games-for-kids')}
                className="inline-flex items-center px-5 py-2.5 rounded-xl bg-white text-[#0C1A69] font-bold text-sm border border-sky-300 hover:bg-sky-50 transition-colors"
              >
                Read: Choosing Educational Games for Kids
              </a>
            </div>
          </section>

          {/* SECTION 5: CLASSROOM PLAYBOOK */}
          <section id="classroom-playbook" className="scroll-mt-24 space-y-4">
            <h2 className="text-2xl md:text-3xl font-black text-[#0C1A69]">
              5. Practical Classroom Playbook: Making Every Minute Count
            </h2>
            <div className="space-y-4">
              <div className="bg-slate-50 rounded-2xl p-5 border border-slate-200">
                <h3 className="font-black text-lg text-[#0C1A69] mb-1">1. Five-Minute Lesson Warm-Ups &amp; Brain Breaks</h3>
                <p className="text-sm">
                  Open a single round of <strong>Dino Tug-of-War</strong>, <strong>Doodle AI</strong>, or{' '}
                  <strong>Banua Fruit Blast</strong> right as students settle in or transition between numeracy and
                  literacy blocks. Keep the browser tab pinned so setup takes under 15 seconds.
                </p>
              </div>
              <div className="bg-slate-50 rounded-2xl p-5 border border-slate-200">
                <h3 className="font-black text-lg text-[#0C1A69] mb-1">2. Station Rotation for Large Primary Classes</h3>
                <p className="text-sm">
                  Pair one interactive board station (for 2–4 students in <strong>BAWAL JUNIOR</strong> or{' '}
                  <strong>TARIK TAMBANG</strong>) with small-group desk stations. Rotate every 5–7 minutes so every
                  child gets direct touchscreen time. See our detailed{' '}
                  <a href="/en/journal/blended-learning-station-rotation-using-ifp" onClick={(e) => handleSpaLink(e, 'articleStationRotationIfpEn', '/en/journal/blended-learning-station-rotation-using-ifp')} className="text-blue-700 font-bold underline">
                    Station Rotation Using Interactive Flat Panels
                  </a>{' '}
                  article.
                </p>
              </div>
              <div className="bg-slate-50 rounded-2xl p-5 border border-slate-200">
                <h3 className="font-black text-lg text-[#0C1A69] mb-1">3. Low-Stakes Formative Assessment</h3>
                <p className="text-sm">
                  Use whole-class math duels or concept matching in <strong>SCIENCELINK</strong> and{' '}
                  <strong>NusaBoard</strong> to spot misconceptions immediately—before moving to independent worksheets.
                  Explore more techniques in{' '}
                  <a href="/en/journal/formative-assessment-using-interactive-flat-panel" onClick={(e) => handleSpaLink(e, 'articleAssessmentIfpEn', '/en/journal/formative-assessment-using-interactive-flat-panel')} className="text-blue-700 font-bold underline">
                    Formative Assessment Using Interactive Flat Panels
                  </a>.
                </p>
              </div>
            </div>
          </section>

          {/* SECTION 6: FAQ */}
          <section id="teacher-faq" className="scroll-mt-24 space-y-4">
            <h2 className="text-2xl md:text-3xl font-black text-[#0C1A69]">
              6. Frequently Asked Questions for Teachers
            </h2>
            <div className="space-y-4">
              <div className="bg-slate-50 rounded-2xl p-5 border border-slate-200">
                <h3 className="font-black text-[#0C1A69] mb-1.5">What is the difference between an Interactive Whiteboard (IWB), a smartboard, and an Interactive Flat Panel (IFP)?</h3>
                <p className="text-sm">
                  Historically, an interactive whiteboard (IWB) paired a projector with a wall-mounted touch surface, whereas an Interactive Flat Panel (IFP/IFPD) is an all-in-one backlit LED touchscreen display. In everyday classroom conversation, many teachers use smartboard, interactive board, and interactive display as umbrella terms for both.
                </p>
              </div>
              <div className="bg-slate-50 rounded-2xl p-5 border border-slate-200">
                <h3 className="font-black text-[#0C1A69] mb-1.5">Are these classroom games compatible with every smartboard brand?</h3>
                <p className="text-sm">
                  Papan Interaktif games are standard browser-based web applications rather than proprietary hardware software. They are designed to run in modern web browsers on interactive flat panels, smartboards, laptops, and tablets, though display scaling and multi-touch behavior depend on each device&rsquo;s browser engine and hardware touch support. Papan Interaktif is independent and not affiliated with SMART Technologies, BenQ, ViewSonic, or Promethean.
                </p>
              </div>
              <div className="bg-slate-50 rounded-2xl p-5 border border-slate-200">
                <h3 className="font-black text-[#0C1A69] mb-1.5">Which games support simultaneous same-screen multiplayer versus turn-based play?</h3>
                <p className="text-sm">
                  Verified same-screen local multiplayer titles include BAWAL JUNIOR (SOLO, DUEL, TRIO, SQUAD), TARIK TAMBANG (SOLO, DUEL, SQUAD), GEBUK GULING MATEMATIKA (2-player duel), and Dino Tug-of-War (2-player). Other titles such as Color Link Junior, WATER HERO JUNIOR, SCIENCELINK, and NusaBoard are ideal for turn-based or team-rotation play.
                </p>
              </div>
              <div className="bg-slate-50 rounded-2xl p-5 border border-slate-200">
                <h3 className="font-black text-[#0C1A69] mb-1.5">How many languages does BAWAL JUNIOR support compared to the Papan Interaktif portal?</h3>
                <p className="text-sm">
                  The Papan Interaktif portal publishes its pages in 2 interface languages (Indonesian and English). Inside the standalone BAWAL JUNIOR game itself, teachers and families can choose from 15 selectable in-game languages for interface and voice prompts.
                </p>
              </div>
            </div>
          </section>

          {/* SECTION 9: HARDWARE & ACCESSIBILITY CHECKLIST */}
          <section className="space-y-4">
            <h2 className="text-2xl md:text-3xl font-black text-[#0C1A69]">
              9. Two-Minute Classroom Hardware, Touch Calibration &amp; Accessibility Checklist
            </h2>
            <p>
              Because classrooms vary widely—from Android-based Interactive Flat Panels (IFPs) and Windows OPS modules to laptops connected via HDMI and USB Touch to a smartboard or interactive whiteboard—a quick two-minute check before students enter keeps whole-class transitions smooth and avoids preventable interruptions:
            </p>
            <ol className="list-decimal pl-6 space-y-2.5">
              <li>
                <strong>Open in full-screen browser mode:</strong> Launch your chosen game in Chrome, Edge, or another current HTML5 browser and toggle full-screen mode so browser tabs and address bars stay out of reach during active student turns.
              </li>
              <li>
                <strong>Check physical reach height for younger learners:</strong> On wall-mounted 65-inch to 86-inch interactive displays, confirm that kindergarten, early years, and lower primary students can reach active answer zones comfortably without stretching or standing on chairs.
              </li>
              <li>
                <strong>Confirm simultaneous touch behavior before DUEL, TRIO, or SQUAD rounds:</strong> Some classroom browsers or display drivers process multi-point touch differently. Test two fingers tapping simultaneously before starting a split-screen round, or switch smoothly to timed team relays if your display prefers single-point input.
              </li>
              <li>
                <strong>Balance classroom audio and screen glare:</strong> Test spoken prompts (such as the voice narration inside BAWAL JUNIOR and Chicken Race Junior) from the back row, and dim overhead lights directly above the display when glare lowers contrast for students with visual sensitivity.
              </li>
              <li>
                <strong>Pre-load your lesson tab when school Wi-Fi fluctuates:</strong> Opening the game tab during transition time ensures instant start-up with zero student login prompts or account friction.
              </li>
            </ol>
          </section>

          {/* RELATED LINKS */}
          <section className="pt-6 border-t border-slate-200">
            <h2 className="text-xl font-black text-[#0C1A69] mb-4">Explore Related Hubs &amp; Teacher Guides</h2>
            <nav aria-label="Related Interactive Whiteboard Resources" className="flex flex-wrap gap-3">
              <a href="/en/educational-games-for-interactive-flat-panels" onClick={(e) => handleSpaLink(e, 'hubIfp', '/en/educational-games-for-interactive-flat-panels')} className="inline-flex items-center px-4 py-2.5 rounded-xl bg-blue-50 text-[#0C1A69] font-bold text-sm border border-blue-200 hover:bg-blue-100">
                IFP &amp; Interactive Whiteboard Games Hub
              </a>
              <a href="/en/guides/using-educational-games-on-interactive-flat-panels" onClick={(e) => handleSpaLink(e, 'guideIfp', '/en/guides/using-educational-games-on-interactive-flat-panels')} className="inline-flex items-center px-4 py-2.5 rounded-xl bg-blue-50 text-[#0C1A69] font-bold text-sm border border-blue-200 hover:bg-blue-100">
                Classroom Setup Guide for IFPs
              </a>
              <a href="/en/educational-games-for-kids" onClick={(e) => handleSpaLink(e, 'hubKids', '/en/educational-games-for-kids')} className="inline-flex items-center px-4 py-2.5 rounded-xl bg-blue-50 text-[#0C1A69] font-bold text-sm border border-blue-200 hover:bg-blue-100">
                Educational Games for Kids Hub
              </a>
              <a href="/en/logic-educational-games" onClick={(e) => handleSpaLink(e, 'hubLogic', '/en/logic-educational-games')} className="inline-flex items-center px-4 py-2.5 rounded-xl bg-blue-50 text-[#0C1A69] font-bold text-sm border border-blue-200 hover:bg-blue-100">
                Logic Educational Games Hub
              </a>
              <a href="/jurnal-guru/game-ifp" onClick={(e) => handleSpaLink(e, 'articleGameIfpId', '/jurnal-guru/game-ifp')} className="inline-flex items-center px-4 py-2.5 rounded-xl bg-slate-100 text-[#0C1A69] font-bold text-sm border border-slate-300 hover:bg-slate-200">
                Baca Versi Bahasa Indonesia: Panduan Game Edukasi IFP
              </a>
            </nav>
          </section>
        </div>
      </article>
    </div>
  );
};

export default ArticleInteractiveWhiteboardGamesEn;
