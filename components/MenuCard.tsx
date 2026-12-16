import React, { useEffect, useRef, useState } from 'react';
import { MenuCardProps } from '../types';
import {
  getProductNavigationPath,
  SupportedLocale,
} from '../localeEngine';
import { resolveProductCardData } from '../productCardIntelligence';
import { getTranslations, interpolate } from '../i18n';

type ImageLifecycleStatus = 'loading' | 'loaded' | 'error';

const MenuCard: React.FC<MenuCardProps & { priority?: boolean }> = ({ config, onClick, locale = "id", priority = false }) => {
  const activeLocale: SupportedLocale = locale === 'en' ? 'en' : 'id';
  const tr = getTranslations(activeLocale).menuCard;
  const cardData = resolveProductCardData(config, activeLocale);
  const imageSrc = config.image || '';
  const imageRef = useRef<HTMLImageElement | null>(null);
  const activeSrcRef = useRef<string>(imageSrc);
  const [imgState, setImgState] = useState<{ src: string; status: ImageLifecycleStatus }>(() => ({
    src: imageSrc,
    status: imageSrc ? 'loading' : 'error',
  }));

  activeSrcRef.current = imageSrc;

  const effectiveStatus: ImageLifecycleStatus = !imageSrc
    ? 'error'
    : imgState.src === imageSrc
    ? imgState.status
    : 'loading';
  const isLoaded = effectiveStatus === 'loaded';
  const hasImgError = effectiveStatus === 'error';

  const setStatusForSrc = (src: string, status: ImageLifecycleStatus) => {
    setImgState((prev) =>
      prev.src === src && prev.status === status ? prev : { src, status }
    );
  };

  useEffect(() => {
    activeSrcRef.current = imageSrc;
    if (!imageSrc) {
      setStatusForSrc('', 'error');
      return;
    }

    const img = imageRef.current;
    if (img && img.getAttribute('src') === imageSrc && img.complete) {
      if (img.naturalWidth > 0) {
        setStatusForSrc(imageSrc, 'loaded');
      } else {
        setStatusForSrc(imageSrc, 'error');
      }
      return;
    }

    setStatusForSrc(imageSrc, 'loading');
  }, [imageSrc]);

  const handleImageLoad = (e: React.SyntheticEvent<HTMLImageElement>) => {
    const target = e.currentTarget;
    if (activeSrcRef.current !== imageSrc || target.getAttribute('src') !== imageSrc) {
      return;
    }
    if (target.naturalWidth > 0) {
      setStatusForSrc(imageSrc, 'loaded');
    } else {
      setStatusForSrc(imageSrc, 'error');
    }
  };

  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement>) => {
    const target = e.currentTarget;
    if (activeSrcRef.current !== imageSrc || target.getAttribute('src') !== imageSrc) {
      return;
    }
    setStatusForSrc(imageSrc, 'error');
  };
  const isColorLink = config.id === 'color-link-junior';
  const isBee = config.id === 'bee-english-arena';
  const isGebukGuling = config.id === 'gebuk-guling-matematika';
  const isTarikTambang = config.id === 'tarik-tambang';
  const isChickenRace = config.id === 'chicken-race-junior';
  const isWaterHero = config.id === 'water-hero-junior';
  const isBawalJunior = config.id === 'bawal-junior';
  const isJuniorMascot = isChickenRace || isWaterHero;
  const isLight = config.variant === 'light' && !isColorLink;
  const displayTitle = cardData.officialName;
  const displaySubtitle = cardData.subtitle;
  const cardHref = getProductNavigationPath(config.id, activeLocale);
  const isIndonesianOnlyRoute = cardData.isIndonesianOnlyRoute;

  const isComingSoon = config.isComingSoon;
  
  const textColorClass = isGebukGuling ? 'text-[#7F1D1D]' : isColorLink ? 'text-[#0C1A69]' : isLight ? 'text-[#B71C1C]' : 'text-white';
  const subTextColorClass = isGebukGuling ? 'text-[#7F1D1D]/90' : isColorLink ? 'text-[#0C1A69]/75' : isLight ? 'text-[#B71C1C]' : 'text-white';
  const borderClass = isGebukGuling
    ? 'border-[#F59E0B]/80 shadow-[0_8px_24px_-6px_rgba(185,28,28,0.25)] hover:border-[#F59E0B] hover:shadow-[0_12px_28px_-4px_rgba(185,28,28,0.34)] ring-1 ring-red-600/15'
    : isColorLink 
    ? 'border-indigo-100/90 shadow-[0_8px_24px_-6px_rgba(79,70,229,0.18)] hover:border-indigo-300 hover:shadow-[0_12px_28px_-4px_rgba(79,70,229,0.25)] ring-1 ring-indigo-500/10' 
    : isLight ? 'border-[#EF9A9A]' : 'border-white/40';
  const focusRingClass = isGebukGuling ? 'focus:ring-red-400/60' : isColorLink ? 'focus:ring-indigo-400/50' : isLight ? 'focus:ring-[#EF9A9A]/50' : 'focus:ring-white/50';
  
  const iconContainerBg = isGebukGuling
    ? 'bg-white shadow-md'
    : isColorLink 
    ? 'bg-gradient-to-tr from-cyan-50/90 via-blue-50/90 to-indigo-50/90' 
    : isLight ? 'bg-[#FFEBEE]' : 'bg-white/20';
  const iconBorder = isGebukGuling
    ? 'border-[#F59E0B] ring-2 ring-white/85 shadow-md'
    : isColorLink ? 'border-indigo-200/80 shadow-xs' : isLight ? 'border-[#EF9A9A]' : 'border-white/50';
  const pillBg = isGebukGuling
    ? 'bg-gradient-to-r from-[#B91C1C] to-[#DC2626] text-white shadow-sm hover:brightness-110'
    : isColorLink 
    ? 'bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 text-white shadow-sm hover:brightness-105' 
    : isLight ? 'bg-[#FFEBEE] text-[#B71C1C]' : isComingSoon ? 'bg-black/20 text-white/80' : 'bg-white/30 text-white';
  
  const arrowContainerClass = isGebukGuling
    ? 'bg-[#B91C1C] text-white group-hover:bg-[#7F1D1D] group-hover:scale-110'
    : isColorLink
    ? 'bg-indigo-600 text-white group-hover:bg-[#0C1A69] group-hover:scale-110'
    : isLight 
    ? 'bg-[#FFEBEE] group-hover:bg-[#B71C1C] group-hover:scale-110' 
    : 'bg-white/30 group-hover:bg-white group-hover:scale-110';
  const arrowIconClass = isGebukGuling
    ? 'text-white'
    : isColorLink
    ? 'text-white'
    : isLight
    ? 'text-[#B71C1C] group-hover:text-white'
    : 'text-white group-hover:text-gray-800';

  // Strict card-specific gating for padding, icon scaling, and typography
  const cardPaddingClass = (isBee || isColorLink) ? 'p-1.5 sm:p-2 xl:p-2.5' : 'p-2.5 sm:p-3 md:p-4';
  const iconSizeClass = config.id === 'helirescue'
    ? 'w-[50%] max-w-[120px] aspect-square drop-shadow-[0_0_15px_rgba(249,115,22,0.6)]'
    : isColorLink
    ? 'w-[25%] max-w-[46px] sm:max-w-[50px] xl:max-w-[62px] aspect-square drop-shadow-sm'
    : isBee
    ? 'w-[27%] max-w-[50px] sm:max-w-[54px] xl:max-w-[66px] aspect-square'
    : 'w-[35%] max-w-[80px] aspect-square';
  const textContainerSpacing = isGebukGuling
    ? 'mt-1.5 mb-0.5 pt-1 min-h-0'
    : isColorLink
    ? 'my-0.5 min-h-0 gap-0.5 xl:gap-1'
    : isBee
    ? 'my-0.5 xl:my-1 min-h-0'
    : 'my-1 sm:my-1.5 min-h-0';
  const titleClass = isGebukGuling
    ? 'text-[10px] sm:text-[11px] md:text-[11.5px] lg:text-[13px] xl:text-[14px] font-black tracking-tight leading-[1.12] mb-0.5 w-full line-clamp-2'
    : isBee
    ? 'text-[8.5px] sm:text-[9.5px] xl:text-[12.5px] font-black tracking-tight leading-[1.08] mb-0.5 drop-shadow-xs w-full line-clamp-2'
    : isColorLink
    ? 'text-[8.5px] sm:text-[9.5px] xl:text-[12px] font-black tracking-tight leading-tight drop-shadow-xs w-full line-clamp-1'
    : 'text-[11px] sm:text-[12px] md:text-[13px] lg:text-[14px] xl:text-[15px] font-black tracking-tight leading-[1.15] mb-0.5 drop-shadow-xs w-full line-clamp-2';
  const subtitleClass = isGebukGuling
    ? `text-[7.5px] sm:text-[8.5px] md:text-[9px] lg:text-[10px] xl:text-[10.5px] leading-[1.18] font-bold opacity-95 line-clamp-2 w-full px-1 ${subTextColorClass}`
    : isBee
    ? `text-[6.5px] sm:text-[7.2px] xl:text-[9px] leading-[1.15] font-semibold opacity-95 line-clamp-2 w-full px-0.5 ${subTextColorClass}`
    : isColorLink
    ? `text-[7px] sm:text-[7.5px] xl:text-[9px] leading-tight font-bold opacity-90 line-clamp-1 w-full px-1 ${subTextColorClass}`
    : `text-[8px] sm:text-[9px] md:text-[10px] lg:text-[11px] leading-[1.2] font-bold opacity-90 line-clamp-2 w-full px-1 ${subTextColorClass}`;

  // === FUNGSI SHARE WHATSAPP KHUSUS GAME ===
  const handleShare = (e: React.MouseEvent) => {
    e.stopPropagation(); // Cegah kartu game terklik saat pencet tombol share
    e.preventDefault();
    const shareUrl = `https://papaninteraktif.com${cardHref}`;
    const message = encodeURIComponent(
      interpolate(tr.shareWhatsAppText, { title: displayTitle, url: shareUrl })
    );
    window.open(`https://wa.me/?text=${message}`, '_blank');
  };

  return (
    <div data-menu-card={config.id} className={`relative group w-full h-full select-none touch-manipulation backface-hidden ${isComingSoon ? 'opacity-80' : ''}`}>
      
      {/* BADGES KANAN ATAS (HOT! / SEGERA / ID FALLBACK) */}
      <div className="absolute top-2 right-2 md:top-3 md:right-3 z-40 flex flex-col gap-1 items-end pointer-events-none">
        {config.isNew && !isComingSoon && (
          <span className="relative flex h-7 w-7 sm:h-9 sm:w-9 md:h-10 md:w-10">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-500 opacity-60 duration-1000"></span>
            <span className="relative inline-flex rounded-full h-7 w-7 sm:h-9 sm:w-9 md:h-10 md:w-10 bg-gradient-to-br from-red-500 via-orange-500 to-yellow-400 border-2 border-white items-center justify-center shadow-[0_0_15px_rgba(239,68,68,0.8)] transform rotate-12 transition-transform hover:rotate-0">
               <span className="text-[7px] sm:text-[9px] md:text-[10px] font-black text-white leading-none drop-shadow-md">{tr.hotBadge}</span>
            </span>
          </span>
        )}
        {isComingSoon && (
           <span className="relative inline-flex rounded-full px-2 py-0.5 sm:px-2.5 sm:py-1 bg-slate-700/90 border-2 border-white items-center justify-center shadow-lg transform rotate-6">
              <span className="text-[7px] sm:text-[9px] font-black text-white leading-none tracking-wider">{tr.soonBadge}</span>
           </span>
        )}
        {isIndonesianOnlyRoute && !isComingSoon && (
          <span
            data-locale-fallback="id"
            title={tr.indonesianOnlyTooltip}
            aria-label={tr.indonesianOnlyTooltip}
            className="inline-flex items-center justify-center rounded-md px-1.5 py-0.5 bg-[#0C1A69]/80 text-white border border-white/70 text-[7px] sm:text-[8px] font-black tracking-wider shadow-xs"
          >
            {tr.indonesianOnlyBadge}
          </span>
        )}
      </div>

      {/* === TOMBOL SHARE KIRI ATAS === */}
      {!isComingSoon && (
        <div className="absolute top-2 left-2 md:top-3 md:left-3 z-40 flex flex-col gap-1 items-start">
          <button 
            onClick={handleShare}
            aria-label={interpolate(tr.shareAriaLabel, { title: displayTitle })}
            className={`w-7 h-7 sm:w-8 sm:h-8 md:w-9 md:h-9 rounded-full ${isColorLink ? 'bg-white/80 border-2 border-indigo-200 text-[#0C1A69] shadow-sm hover:bg-[#25D366] hover:border-white hover:text-white' : 'bg-white/20 backdrop-blur-sm border-2 border-white/50 text-white shadow-sm hover:bg-[#25D366] hover:border-white'} flex items-center justify-center transition-all duration-300 hover:scale-110 focus:outline-none`}
          >
            <svg 
              xmlns="http://www.w3.org/2000/svg" 
              width="14" 
              height="14" 
              viewBox="0 0 24 24" 
              fill="none" 
              stroke="currentColor" 
              strokeWidth="2.5" 
              strokeLinecap="round" 
              strokeLinejoin="round"
              className="sm:w-4 sm:h-4 md:w-4 md:h-4 drop-shadow-md"
            >
              <circle cx="18" cy="5" r="3"></circle>
              <circle cx="6" cy="12" r="3"></circle>
              <circle cx="18" cy="19" r="3"></circle>
              <line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line>
              <line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line>
            </svg>
          </button>
        </div>
      )}

      {/* GLOW EFFECT */}
      {!isComingSoon && (
        <div 
          className="absolute inset-1 rounded-[20px] md:rounded-[24px] opacity-20 transition-all duration-300 group-hover:inset-0 group-hover:opacity-60 group-hover:blur-md will-change-transform"
          style={{ background: config.bgColor }}
        ></div>
      )}

      {/* MAIN CARD CONTENT */}
      {React.createElement(
        (!isComingSoon && config.url) ? 'a' : 'div',
        {
          ...((!isComingSoon && config.url) 
            ? {
                href: cardHref,
                onClick: (e: React.MouseEvent) => {
                  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                  e.preventDefault();
                  onClick(config.id);
                },
                "aria-label": cardData.accessibleName
              }
            : {
                onClick: () => !isComingSoon && onClick(config.id),
                onKeyDown: (e: React.KeyboardEvent) => {
                  if (!isComingSoon && (e.key === 'Enter' || e.key === ' ')) {
                    e.preventDefault();
                    onClick(config.id);
                  }
                },
                role: "button",
                tabIndex: isComingSoon ? -1 : 0,
                "aria-disabled": isComingSoon,
                "aria-label": cardData.accessibleName
              }),
          className: `
            relative w-full h-full
            flex flex-col items-center justify-start text-center
            ${cardPaddingClass}
            rounded-[20px] md:rounded-[28px]
            border-2 ${borderClass}
            transform-gpu transition-transform duration-200 block
            ${!isComingSoon ? 'hover:scale-[1.03] active:scale-[0.96] cursor-pointer' : 'cursor-default grayscale-[0.3]'}
            overflow-hidden shadow-lg outline-none focus:ring-4 ${focusRingClass}
          `,
          style: { background: config.bgColor }
        },
        <>
          {/* Dekorasi Latar Belakang */}
          {isColorLink ? (
            <>
              {/* Subtle multi-color node accents: Violet, Blue, Cyan, Green, Orange */}
              <div aria-hidden="true" className="absolute -top-8 -right-8 w-24 h-24 md:w-32 md:h-32 rounded-full bg-gradient-to-br from-cyan-400/15 via-blue-400/15 to-violet-500/15 blur-xl pointer-events-none"></div>
              <div aria-hidden="true" className="absolute -bottom-8 -left-8 w-24 h-24 md:w-32 md:h-32 rounded-full bg-gradient-to-tr from-emerald-400/15 via-amber-400/15 to-orange-400/15 blur-xl pointer-events-none"></div>
            </>
          ) : (
            <>
              <div aria-hidden="true" className={`absolute -top-10 -right-10 w-24 h-24 md:w-32 md:h-32 rounded-full pointer-events-none ${isLight ? 'bg-[#B71C1C]/5' : 'bg-white/10'}`}></div>
              <div aria-hidden="true" className={`absolute -bottom-10 -left-10 w-20 h-20 md:w-28 md:h-28 rounded-full pointer-events-none ${isLight ? 'bg-[#B71C1C]/5' : 'bg-white/10'}`}></div>
            </>
          )}
          
          {/* ICON CONTAINER */}
          <div className={`z-20 mt-1 shrink-0 transition-transform duration-300 ${iconSizeClass} ${!isComingSoon ? 'group-hover:scale-105' : ''}`}>
            <div className={`
              w-full h-full
              ${config.id === 'helirescue' ? 'flex items-center justify-center relative' : `rounded-full overflow-hidden flex items-center justify-center ${iconContainerBg} border-2 md:border-[3px] ${iconBorder} shadow-sm relative`}
            `}>
              {isTarikTambang && hasImgError ? (
                <div
                  role="img"
                  aria-label={tr.tarikTambangAlt}
                  className="w-full h-full flex flex-col items-center justify-center p-2 text-white"
                >
                  <svg viewBox="0 0 64 64" className="w-10 h-10 md:w-12 md:h-12 drop-shadow-sm" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M8 32h48" />
                    <path d="M26 24l-8 8 8 8" />
                    <path d="M38 24l8 8-8 8" />
                    <circle cx="32" cy="32" r="5" fill="#FACC15" stroke="white" strokeWidth="2.5" />
                  </svg>
                </div>
              ) : isChickenRace && hasImgError ? (
                <div
                  role="img"
                  aria-label={tr.chickenRaceAlt}
                  className="w-full h-full flex flex-col items-center justify-center p-2 text-white"
                >
                  <svg viewBox="0 0 64 64" className="w-10 h-10 md:w-12 md:h-12 drop-shadow-sm" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <circle cx="32" cy="36" r="18" fill="#FACC15" stroke="white" />
                    <path d="M26 16c0-3 3-5 6-5s6 2 6 5" fill="#EF4444" stroke="white" />
                    <polygon points="28,38 36,38 32,44" fill="#EA580C" stroke="white" strokeWidth="2" />
                    <circle cx="26" cy="32" r="2.2" fill="#0F172A" stroke="none" />
                    <circle cx="38" cy="32" r="2.2" fill="#0F172A" stroke="none" />
                  </svg>
                </div>
              ) : isWaterHero && hasImgError ? (
                <div
                  role="img"
                  aria-label={tr.waterHeroAlt}
                  className="w-full h-full flex flex-col items-center justify-center p-2 text-white"
                >
                  <svg viewBox="0 0 64 64" className="w-10 h-10 md:w-12 md:h-12 drop-shadow-sm" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M32 10C32 10 14 29 14 40a18 18 0 0 0 36 0C50 29 32 10 32 10Z" fill="#38BDF8" stroke="white" />
                    <circle cx="26" cy="38" r="2.2" fill="#0C1A69" stroke="none" />
                    <circle cx="38" cy="38" r="2.2" fill="#0C1A69" stroke="none" />
                    <path d="M27 45c2 2 8 2 10 0" stroke="#0C1A69" strokeWidth="2.5" />
                  </svg>
                </div>
              ) : hasImgError ? (
                <div
                  role="img"
                  aria-label={displayTitle}
                  data-image-fallback="generic"
                  className={`w-full h-full flex flex-col items-center justify-center p-2 ${textColorClass}`}
                >
                  <span className="text-base sm:text-lg md:text-xl font-black tracking-tight leading-none opacity-90 select-none">
                    {displayTitle
                      .split(/\s+/)
                      .filter(Boolean)
                      .slice(0, 2)
                      .map((word) => word[0])
                      .join('')
                      .toUpperCase() || 'M'}
                  </span>
                </div>
              ) : imageSrc && (
                <>
                   <div
                    data-image-placeholder="true"
                    className={`absolute inset-0 bg-gray-300/20 ${!isLoaded && !isJuniorMascot ? 'animate-pulse' : ''} transition-opacity duration-300 ${isLoaded ? 'opacity-0 pointer-events-none' : 'opacity-100'} ${config.id === 'helirescue' ? 'rounded-full' : ''}`}
                   />
                   <img
                    ref={imageRef}
                    src={imageSrc}
                    alt={cardData.imageAlt}
                    width={isJuniorMascot ? 1254 : isBawalJunior ? 1536 : 256}
                    height={isJuniorMascot ? 1254 : isBawalJunior ? 1024 : 256}
                    className={`w-full h-full ${config.id === 'helirescue' ? 'object-contain scale-125 origin-bottom' : isJuniorMascot ? 'object-contain p-1.5' : (isColorLink || config.id === 'kata-gol' || config.id === 'wonder-math-arena' || config.id === 'junior-race-academy' || isGebukGuling || isTarikTambang) ? 'object-contain p-1 transform-gpu hover:scale-110 transition-transform' : 'object-cover'} transition-opacity duration-300 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}
                    referrerPolicy="no-referrer"
                    loading={priority ? 'eager' : 'lazy'}
                    fetchPriority={priority ? 'high' : 'auto'}
                    decoding="async"
                    onLoad={handleImageLoad}
                    onError={handleImageError}
                  />
                </>
              )}
            </div>
          </div>

          {/* TEXT CONTAINER */}
          <div className={`flex-1 w-full flex flex-col justify-center items-center ${textColorClass} z-20 relative px-1 ${textContainerSpacing}`}>
            <h3 className={titleClass}>
              {displayTitle}
            </h3>
            {isColorLink && (
              <div className="flex items-center justify-center gap-1 my-0.5 shrink-0">
                <span className="inline-flex items-center px-1.5 py-0.2 sm:px-2 sm:py-0.5 rounded-full text-[6.5px] sm:text-[7.5px] xl:text-[8.5px] font-black tracking-wider bg-indigo-50/90 text-indigo-700 border border-indigo-200/70 shadow-2xs whitespace-nowrap">
                  {tr.logicBadge}
                </span>
                <div className="flex items-center gap-0.5 opacity-90 shrink-0" aria-hidden="true" title={tr.logicNodesTitle}>
                  <span className="w-1 h-1 sm:w-1.5 sm:h-1.5 rounded-full bg-[#8B5CF6]"></span>
                  <span className="w-1 h-1 sm:w-1.5 sm:h-1.5 rounded-full bg-[#3B82F6]"></span>
                  <span className="w-1 h-1 sm:w-1.5 sm:h-1.5 rounded-full bg-[#06B6D4]"></span>
                  <span className="w-1 h-1 sm:w-1.5 sm:h-1.5 rounded-full bg-[#10B981]"></span>
                  <span className="w-1 h-1 sm:w-1.5 sm:h-1.5 rounded-full bg-[#F97316]"></span>
                </div>
              </div>
            )}
            <p className={subtitleClass}>
              {displaySubtitle}
            </p>
          </div>

          {/* ACTION BUTTON */}
          <div className={`shrink-0 mt-auto pt-1 mb-1 flex flex-wrap items-center justify-center gap-1.5 z-20 ${subTextColorClass}`}>
             <span className={`${pillBg} px-2.5 py-0.5 sm:px-3 sm:py-1 md:px-4 md:py-1.5 rounded-md md:rounded-lg text-[7px] sm:text-[8px] md:text-[10px] uppercase font-black whitespace-nowrap shadow-sm tracking-widest`}>
              {isComingSoon ? tr.soon : tr.play}
            </span>
            {config.requiresCamera && (
              <span className={`${pillBg} px-1.5 py-0.5 sm:px-2 sm:py-1 md:px-3 md:py-1.5 rounded-md md:rounded-lg text-[7px] sm:text-[8px] md:text-[10px] uppercase font-black shadow-sm flex items-center gap-1`}>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-2.5 h-2.5 sm:w-3 sm:h-3"><path d="M12 9a3.75 3.75 0 100 7.5A3.75 3.75 0 0012 9z" /><path fillRule="evenodd" d="M9.344 3.071a4.993 4.993 0 015.312 0l.205.096a6.993 6.993 0 003.433 2.914l.18.066a3 3 0 012.306 3.01v6.242a3 3 0 01-3 3H6.22a3 3 0 01-3-3V9.157a3 3 0 012.306-3.01l.18-.066a6.993 6.993 0 003.433-2.914l.205-.096zM12 7.5a5.25 5.25 0 100 10.5 5.25 5.25 0 000-10.5z" clipRule="evenodd" /></svg>
                <span className="hidden sm:inline">{tr.camera}</span>
                <span className="sm:hidden">{tr.cameraShort}</span>
              </span>
            )}
          </div>

          {/* ACTION ARROW */}
          {!isComingSoon && (
            <div className="z-20 absolute bottom-2.5 right-2.5 hidden landscape:block">
              <div className={`w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 rounded-full flex items-center justify-center transition-all duration-300 ${arrowContainerClass} opacity-0 group-hover:opacity-100 shadow-md`}>
                <svg xmlns="http://www.w3.org/2000/svg" className={`w-3.5 h-3.5 md:w-4 md:h-4 ${arrowIconClass}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={4}><path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" /></svg>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default MenuCard;