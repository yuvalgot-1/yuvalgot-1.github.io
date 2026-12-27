import { AndroidSteps, IosSteps, isIosDevice } from './InstallSteps.jsx';

export default function InstallScreen({ onBack, installPrompt, onInstall, installed }) {
  const isIos = isIosDevice();

  const ios = (
    <div className="builder-card install-steps">
      <span className="install-steps__title">באייפון (Safari)</span>
      <IosSteps />
    </div>
  );

  const android = (
    <div className="builder-card install-steps">
      <span className="install-steps__title">באנדרואיד (Chrome)</span>
      <AndroidSteps />
    </div>
  );

  return (
    <div className="builder">
      <div className="page-head">
        <button type="button" className="page-back" onClick={onBack} aria-label="חזרה">›</button>
        <div className="builder__heading">
          <span className="builder__title">הוספה למסך הבית</span>
          <span className="builder__progress">כך האתר נפתח כמו אפליקציה, בלי שורת כתובת.</span>
        </div>
      </div>

      {installed && (
        <div className="builder-card" style={{ color: 'var(--link)', fontWeight: 700 }}>
          האתר כבר מותקן אצלכם ✓
        </div>
      )}

      {!installed && installPrompt && (
        <button
          type="button"
          className="publish-btn"
          style={{ background: 'var(--bg-header)', border: 'none', width: '100%' }}
          onClick={onInstall}
        >
          התקנה בלחיצה אחת
        </button>
      )}

      {isIos ? <>{ios}{android}</> : <>{android}{ios}</>}

    </div>
  );
}
