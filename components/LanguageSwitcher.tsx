import React from 'react';
import {
  SupportedLocale,
  AlternateRouteResolution,
  resolveAlternateUrl,
} from '../localeEngine';
import { getTranslations } from '../i18n';

export interface LanguageSwitcherProps {
  currentLocale: SupportedLocale;
  currentPath?: string;
  onSelectLocale: (resolution: AlternateRouteResolution) => void;
  size?: 'sm' | 'md';
  className?: string;
}

const LanguageSwitcher: React.FC<LanguageSwitcherProps> = ({
  currentLocale,
  currentPath,
  onSelectLocale,
  size = 'sm',
  className = '',
}) => {
  const effectivePath =
    currentPath ?? (typeof window !== 'undefined' ? window.location.pathname : '/');

  const tr = getTranslations(currentLocale).localeSwitcher;
  const idResolution = resolveAlternateUrl(effectivePath, 'id');
  const enResolution = resolveAlternateUrl(effectivePath, 'en');

  const handleSwitch = (targetLocale: SupportedLocale) => {
    if (targetLocale === currentLocale) return;
    const resolution = targetLocale === 'en' ? enResolution : idResolution;
    onSelectLocale(resolution);
  };

  // Both sizes enforce >= 44x44 CSS px interactive touch targets across all viewports
  const buttonSizeClass =
    size === 'md'
      ? 'min-h-[44px] min-w-[46px] px-3.5 py-2 text-xs'
      : 'min-h-[44px] min-w-[44px] px-3 py-2 text-xs';

  const idTitle = currentLocale === 'id' ? tr.activeId : tr.switchToId;

  const enTitle =
    currentLocale === 'en'
      ? tr.activeEn
      : enResolution.exactMatch
      ? tr.switchToEn
      : enResolution.fallbackReason === 'journal_index'
      ? tr.switchToEnJournal
      : tr.switchToEnHome;

  return (
    <div
      role="group"
      aria-label={tr.groupAriaLabel}
      data-testid="global-language-switcher"
      data-current-locale={currentLocale}
      className={`inline-flex items-center gap-0.5 rounded-xl bg-white/90 p-1 shadow-sm border border-[#0C1A69]/15 backdrop-blur-sm shrink-0 ${className}`}
    >
      <button
        type="button"
        onClick={() => handleSwitch('id')}
        aria-pressed={currentLocale === 'id'}
        aria-current={currentLocale === 'id' ? 'true' : undefined}
        aria-label={idTitle}
        title={idTitle}
        data-locale-option="id"
        className={`${buttonSizeClass} inline-flex items-center justify-center rounded-lg font-black uppercase tracking-wider transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0C1A69] focus-visible:ring-offset-1 ${
          currentLocale === 'id'
            ? 'bg-[#0C1A69] text-white shadow-sm'
            : 'text-[#0C1A69]/80 hover:bg-blue-50 hover:text-[#0C1A69]'
        }`}
      >
        {tr.idCode}
      </button>
      <button
        type="button"
        onClick={() => handleSwitch('en')}
        aria-pressed={currentLocale === 'en'}
        aria-current={currentLocale === 'en' ? 'true' : undefined}
        aria-label={enTitle}
        title={enTitle}
        data-locale-option="en"
        className={`${buttonSizeClass} inline-flex items-center justify-center rounded-lg font-black uppercase tracking-wider transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0C1A69] focus-visible:ring-offset-1 ${
          currentLocale === 'en'
            ? 'bg-[#0C1A69] text-white shadow-sm'
            : 'text-[#0C1A69]/80 hover:bg-blue-50 hover:text-[#0C1A69]'
        }`}
      >
        {tr.enCode}
      </button>
    </div>
  );
};

export default LanguageSwitcher;
