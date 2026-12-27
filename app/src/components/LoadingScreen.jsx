import { useState } from 'react';

// The same loading screen index.html shows before the app's JavaScript arrives (its
// styles live there too). When React takes over the page it replaces that copy with this
// one; --t0 shifts every animation by the time already passed, so the loops carry on
// where they were instead of jumping back to the start.

export default function LoadingScreen({ leaving = false }) {
  const [t0] = useState(() => -Math.round(performance.now()) + 'ms');
  return (
    <div className={leaving ? 'boot boot--leaving' : 'boot'} role="status" aria-hidden={leaving || undefined} style={{ '--t0': t0 }}>
      <span className="boot__sr">טוען מסלולים</span>
      <svg className="boot__peak" viewBox="0 0 400 300" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">
        <path d="M0 150 L70 118 L120 132 L200 70 L262 114 L320 86 L400 128 V300 H0Z" fill="#1A4436" />
        <path d="M0 200 L60 170 L110 188 L170 150 L230 182 L300 160 L400 196 V300 H0Z" fill="#163A2E" />
        <path d="M0 252 L80 226 L150 246 L240 218 L320 240 L400 224 V300 H0Z" fill="#102A22" />
        <path className="boot__trail" d="M28 300 C 70 270 96 236 128 214 S 166 170 178 136 S 194 92 200 74" fill="none" stroke="#F7F5EF" strokeWidth="2.6" strokeLinecap="round" />
        <circle cx="200" cy="72" r="6" fill="none" stroke="#F7F5EF" strokeWidth="2.6" />
        </svg>
      <div className="boot__mark" aria-hidden="true">
        <svg viewBox="0 0 64 64" fill="none">
          <rect width="64" height="64" rx="18" fill="#14342B" stroke="#F7F5EF" strokeOpacity=".12" />
          <path className="boot__path" d="M17 45C17 45 22 34 31 34C40 34 43 24 43 19" stroke="#7FBF9A" strokeWidth="3.2" strokeLinecap="round" strokeDasharray="1 7" />
          <circle className="boot__pin boot__pin--1" cx="17" cy="45" r="5.2" fill="#F7F5EF" />
          <circle className="boot__pin boot__pin--2" cx="31" cy="34" r="4" fill="#E0B15C" />
          <circle className="boot__pin boot__pin--3" cx="43" cy="19" r="5.2" fill="#F7F5EF" />
        </svg>
        <span className="boot__walker" />
      </div>
      <div aria-hidden="true">
        <div className="boot__name">מיטיבי לסת</div>
        <div className="boot__sub">חוויה שלמה, לא רק נקודה</div>
      </div>
      <div className="boot__hints" aria-hidden="true">
        <span className="boot__hint">מכינים את המסלולים</span>
        <span className="boot__hint">מחפשים את הקפה הכי טוב בדרך</span>
        <span className="boot__hint">בודקים איפה אוכלים בסוף</span>
      </div>
      <div className="boot__bar" aria-hidden="true" />
      <div className="boot__slow">החיבור איטי, עוד רגע וזה כאן</div>
    </div>
  );
}
