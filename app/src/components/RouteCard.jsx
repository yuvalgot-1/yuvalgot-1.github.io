import ImageSlot from './ImageSlot.jsx';
import { CATEGORIES, COLLECTIONS, getCategory } from '../data/routes.js';
import { press } from '../utils/a11y.js';
import RatingSummary from './RatingSummary.jsx';
import Icon from './Icon.jsx';

// how many stops the card lists before "ועוד N"
const STOPS_SHOWN = 3;

export default function RouteCard({ route, saved, onOpen, onToggleSave, onOpenProfile, priority }) {
  const shown = route.stops.slice(0, STOPS_SHOWN);
  const more = route.stops.length - shown.length;
  const collections = route.collections.filter((c) => COLLECTIONS.some((x) => x.id === c));
  return (
    <div className="route-card" {...press(() => onOpen(route.id))}>
      <div className="route-card__cover">
        <ImageSlot id={'cover-' + route.id} placeholder={'תמונת שער · ' + route.area} known={!!route.has_cover} priority={priority} thumb />
        <div className="route-card__scrim" />
        <RatingSummary className="rating-summary--badge" avg={route.rating_avg} count={route.rating_count} />
        {route.is_featured && <span className="editors-pick-badge">✦ בחירת העורכים</span>}
        <div className="route-card__cover-text">
          <span className="route-card__title">{route.title}</span>
          <span className="route-card__chain">{route.area} · {route.duration} · {route.stops.length} תחנות</span>
        </div>
        <span className="route-card__view" aria-hidden="true"><Icon name="spark" size={15} />צפייה במסלול</span>
        <div
          className={'save-btn' + (saved ? ' save-btn--active' : '')}
          aria-label={saved ? 'הסרה מהשמורים' : 'שמירה'}
          aria-pressed={!!saved}
          {...press((e) => { e.stopPropagation(); onToggleSave(route.id); })}
        >
          <span className="save-btn__icon">{saved ? '♥' : '♡'}</span>
        </div>
      </div>
      <ol className="route-card__stops" aria-label="התחנות בדרך">
        {shown.map((s, i) => (
          <li className="route-card__stop" key={i}>
            <span className="route-card__stop-icon" style={{ color: getCategory(s.cat).color }}><Icon name={CATEGORIES[s.cat] ? s.cat : 'nature'} size={17} /></span>
            <span className="route-card__stop-text">
              <span className="route-card__stop-name">{s.name}</span>
              <span className="route-card__stop-kind">{getCategory(s.cat).label}{s.spend && s.spend !== 'לא צוין' ? ' · ' + s.spend : ''}</span>
            </span>
            <span className="route-card__stop-num">{String(i + 1).padStart(2, '0')}</span>
          </li>
        ))}
        {more > 0 && <li className="route-card__more">ועוד {more} {more === 1 ? 'תחנה' : 'תחנות'}</li>}
      </ol>
      <div className="route-card__meta">
        <div className="route-card__tags">
          {collections.map((c) => (
            <span className="route-card__tag route-card__tag--plain" key={c}>
              {COLLECTIONS.find((x) => x.id === c).label}
            </span>
          ))}
        </div>
        <div
          className={'route-card__author' + (onOpenProfile ? ' route-card__author--link' : '')}
          {...press(onOpenProfile ? (e) => { e.stopPropagation(); onOpenProfile(route.owner_id); } : undefined)}
        >
          <span className="route-card__initials">{route.author.slice(0, 1)}</span>
          <span>מאת {route.author}</span>
        </div>
      </div>
    </div>
  );
}
