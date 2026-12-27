import { useEffect, useRef, useState } from 'react';
import { COLLECTIONS, AREAS, CATEGORIES } from '../data/routes.js';
import { press } from '../utils/a11y.js';
import Icon from './Icon.jsx';

const AREA_FILTERS = ['all', ...AREAS];

export default function Header({
  mode,
  onToggleMode,
  showSearch,
  query,
  onQuery,
  collection,
  onCollection,
  areaFilter,
  onAreaFilter,
  stopCat,
  onStopCat,
  hasFilters,
  onReset,
  signedIn,
  accountActive,
  onOpenAccount,
  dark,
  onToggleDark,
}) {
  const isCreator = mode === 'creator';
  const [open, setOpen] = useState(null);
  const filtersRef = useRef(null);
  // an open list closes on a tap anywhere else, or on Escape
  useEffect(() => {
    if (!open) return undefined;
    const onDown = (e) => { if (!filtersRef.current?.contains(e.target)) setOpen(null); };
    const onKey = (e) => { if (e.key === 'Escape') setOpen(null); };
    document.addEventListener('pointerdown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);
  const dropdowns = [
    { key: 'area', title: 'אזור', allLabel: 'כל האזורים', value: areaFilter, options: AREA_FILTERS, labelOf: (v) => v, onPick: onAreaFilter },
    { key: 'cat', title: 'סוג תחנה', allLabel: 'הכול', group: 'יש בדרך תחנה של', value: stopCat, options: ['all', ...Object.keys(CATEGORIES)], labelOf: (v) => CATEGORIES[v].label, onPick: onStopCat },
    { key: 'col', title: 'סוג טיול', allLabel: 'הכול', value: collection, options: COLLECTIONS.map((c) => c.id), labelOf: (v) => COLLECTIONS.find((c) => c.id === v).label, onPick: onCollection },
  ];

  return (
    <div className={'app-header' + (showSearch ? ' app-header--hero' : '')}>
      <div className="app-header__top">
        <div className="app-header__title">
          <span className="app-header__mark" aria-hidden="true"><Icon name="spark" size={21} /></span>
          <span className="app-header__title-main">מיטיבי לסת</span>
          <span className="app-header__title-sub">חוויה שלמה, לא רק נקודה</span>
        </div>
        <div className="app-header__actions">
          <button
            type="button"
            className="header-btn"
            data-tour="theme"
            aria-label={dark ? 'מעבר למצב בהיר' : 'מעבר למצב כהה'}
            aria-pressed={dark}
            onClick={onToggleDark}
          >
            <Icon name={dark ? 'sun' : 'moon'} size={18} />
          </button>
          <button
            type="button"
            className={'header-btn' + (accountActive ? ' header-btn--active' : '')}
            aria-label={signedIn ? 'החשבון שלי (מחוברים)' : 'התחברות או הרשמה'}
            onClick={onOpenAccount}
          >
            <Icon name="user" size={19} />
          </button>
          <div className="mode-toggle" aria-label={isCreator ? 'מצב יוצר, לחצו למעבר למצב גולש' : 'מצב גולש, לחצו למעבר למצב יוצר'} {...press(onToggleMode)}>
            <span className="mode-toggle__dot" style={{ background: isCreator ? 'var(--dot-creator)' : 'var(--dot-public)' }} />
            <span>{isCreator ? 'מצב יוצר' : 'מצב גולש'}</span>
          </div>
        </div>
      </div>

      {showSearch && (
        <div className="hero__intro">
          <h1 className="hero__title">חוויה שלמה,<br />לא רק נקודה</h1>
          <p className="hero__text">מסלולי טיול מלאים מפסגת ההר ועד המסעדה</p>
        </div>
      )}

      {showSearch && (
        // a hand-drawn trail with its stops over the mountain picture (decoration only)
        <svg className="hero__trail" viewBox="0 0 393 852" aria-hidden="true" focusable="false">
          {/* drawn in the picture's own coordinates (the svg is laid over it at the same offset and
              width), so the line ends on the peak whatever the height of the screen */}
          <path d="M-4 432 C 36 428 60 404 92 392 S 132 362 152 334 S 176 288 190 266 S 208 236 216 222" />
          <circle cx="92" cy="392" r="5" />
          <circle cx="190" cy="266" r="5" />
          <circle className="hero__trail-end" cx="216" cy="222" r="8" />
        </svg>
      )}

      {showSearch && (
        <div className="hero__dock" data-tour="search">
          <div className="search-row">
            <span className="search-row__icon" aria-hidden="true"><Icon name="search" size={18} /></span>
            <input
              value={query}
              onChange={(e) => onQuery(e.target.value)}
              placeholder="חפשו מסלול, מקום או אזור" aria-label="חפשו מסלול, מקום או אזור"
              dir="rtl"
            />
          </div>
          <div className="filter-row" ref={filtersRef}>
            {dropdowns.map((d) => (
              <div className="area-filter" key={d.key}>
                <div
                  className={'chip area-filter__btn' + (d.value !== 'all' ? ' chip--active' : '')}
                  aria-haspopup="true"
                  aria-expanded={open === d.key}
                  {...press(() => setOpen((o) => (o === d.key ? null : d.key)))}
                >
                  <span>{d.value === 'all' ? d.title : d.labelOf(d.value)}</span>
                  <span className="area-filter__arrow">{open === d.key ? '▾' : '▴'}</span>
                </div>
                {open === d.key && (
                  <div className="area-filter__panel">
                    {d.group && <span className="area-filter__group">{d.group}</span>}
                    {d.options.map((o) => (
                      <div
                        key={o}
                        className={'small-chip' + (d.value === o ? ' small-chip--active' : '')} aria-pressed={d.value === o}
                        {...press(() => { d.onPick(o); setOpen(null); })}
                      >
                        {o === 'all' ? d.allLabel : d.labelOf(o)}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
          {hasFilters && (
            <div className="chip-row">
              <div className="chip chip--reset" {...press(onReset)}>נקה סינון ✕</div>
            </div>
          )}
        </div>
      )}

      {showSearch && (
        // the home screen fills the whole screen; this takes the visitor down to the routes
        <button
          type="button"
          className="hero__more"
          onClick={() => {
            const feed = document.querySelector('.feed');
            if (!feed) return;
            const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
            window.scrollTo({ top: feed.getBoundingClientRect().top + window.scrollY, behavior: reduce ? 'auto' : 'smooth' });
          }}
        >
          <span>לכל המסלולים</span>
          <svg className="hero__more-arrow" viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" focusable="false">
            <path d="M6 9.5l6 6 6-6" />
          </svg>
        </button>
      )}
    </div>
  );
}
