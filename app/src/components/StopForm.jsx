import { useState } from 'react';
import ImageSlot from './ImageSlot.jsx';
import { CATEGORIES, DIFFICULTY_LEVELS } from '../data/routes.js';
import { isSafeHttpUrl } from '../utils/url.js';
import { removeImages } from '../lib/imagesApi.js';
import { press } from '../utils/a11y.js';

const newImgKey = () => Date.now() + '-' + Math.random().toString(36).slice(2, 8);

const EMPTY_FIELDS = {
  name: '',
  cat: 'nature',
  spend: '',
  travel: '',
  hours: '',
  note: '',
  mapLink: '',
  difficulty: '',
  price: '',
  accessible: false,
};

// Where a stop's photo is right now, if it already has one that was published with the route.
// (A photo added in this draft lives under draft-stop-<key> until the route is saved.)
function publishedImagePath(stop) {
  if (!stop || stop.draftImage || !stop.image) return null;
  if (stop.imgId) return 'stop-img-' + stop.imgId;
  return stop.legacyPath || null;
}

// The form for one stop: adding a new stop at the end of the route, or (with `stop`) changing
// a stop that is already in it.
export default function StopForm({ stop, number, onSubmit, onCancel }) {
  const isEdit = !!stop;
  const [fields, setFields] = useState(() => {
    if (!stop) return EMPTY_FIELDS;
    const f = {};
    for (const k of Object.keys(EMPTY_FIELDS)) f[k] = stop[k] ?? EMPTY_FIELDS[k];
    if (f.spend === 'לא צוין') f.spend = '';
    return f;
  });
  const set = (patch) => setFields((f) => ({ ...f, ...patch }));
  const [mapLinkError, setMapLinkError] = useState(false);

  // photo: a photo added in this draft is changed in place; a published one is kept until the
  // creator picks a new one (uploaded to a new draft key, so the live route is untouched until
  // the route is saved) or removes it.
  const oldPath = publishedImagePath(stop);
  const [imgKey, setImgKey] = useState(() => stop?.draftImage || newImgKey());
  const [hasImage, setHasImage] = useState(!!stop?.draftImage);
  const [photo, setPhoto] = useState(oldPath ? 'keep' : 'slot'); // 'keep' | 'slot' | 'none'
  const [uploadedNew, setUploadedNew] = useState(false);

  function reset() {
    setFields(EMPTY_FIELDS);
    setImgKey(newImgKey());
    setHasImage(false);
    setUploadedNew(false);
    setMapLinkError(false);
  }

  function submit() {
    if (!fields.name.trim()) return;
    const mapLink = fields.mapLink.trim();
    if (mapLink && !isSafeHttpUrl(mapLink)) {
      setMapLinkError(true);
      return;
    }
    const out = {
      ...(stop || {}),
      name: fields.name.trim(),
      cat: fields.cat,
      spend: fields.spend || 'לא צוין',
      travel: fields.travel,
      hours: fields.hours,
      note: fields.note,
      mapLink,
      difficulty: fields.cat === 'nature' ? fields.difficulty : '',
      price: fields.price,
      accessible: fields.accessible,
    };
    if (photo === 'none') {
      delete out.draftImage;
      delete out.imgId;
      delete out.legacyPath;
      out.image = false;
      if (stop?.draftImage) removeImages(['draft-stop-' + stop.draftImage]).catch(() => {});
    } else if (photo === 'slot' && hasImage) {
      delete out.imgId;
      delete out.legacyPath;
      delete out.image;
      out.draftImage = imgKey;
    }
    onSubmit(out);
    if (!isEdit) reset();
  }

  function cancel() {
    // a new photo picked for this stop and then given up is thrown away
    if (uploadedNew && imgKey !== stop?.draftImage) removeImages(['draft-stop-' + imgKey]).catch(() => {});
    onCancel?.();
  }

  return (
    <div className={'add-stop' + (isEdit ? ' add-stop--edit' : '')}>
      <span className="add-stop__title">{isEdit ? 'עריכת תחנה ' + number : 'הוספת תחנה'}</span>
      <input
        value={fields.name}
        onChange={(e) => set({ name: e.target.value })}
        placeholder="שם המקום" aria-label="שם המקום"
        dir="rtl"
      />

      {photo === 'keep' && (
        <div className="cover-slot">
          <ImageSlot id={oldPath} placeholder="התמונה של התחנה" />
        </div>
      )}
      {photo === 'slot' && (
        <div className="cover-slot">
          <ImageSlot
            id={'draft-stop-' + imgKey}
            placeholder={oldPath ? 'תמונה חדשה לתחנה' : 'תמונה לתחנה (לא חובה)'}
            aria-label={oldPath ? 'תמונה חדשה לתחנה' : 'תמונה לתחנה (לא חובה)'}
            editable
            onUploaded={() => { setHasImage(true); setUploadedNew(true); }}
          />
        </div>
      )}
      {isEdit && (oldPath || hasImage || photo === 'none') && (
        <div className="add-stop__photo-actions">
          {photo === 'keep' && (
            <button type="button" className="small-chip" onClick={() => setPhoto('slot')}>החלפת התמונה</button>
          )}
          {photo !== 'none' && (
            <button type="button" className="small-chip" onClick={() => setPhoto('none')}>הסרת התמונה</button>
          )}
          {photo === 'none' && (
            <>
              <span className="add-stop__photo-note">התמונה תוסר כשתשמרו</span>
              <button type="button" className="small-chip" onClick={() => setPhoto(oldPath ? 'keep' : 'slot')}>ביטול</button>
            </>
          )}
        </div>
      )}

      <div className="chips-wrap">
        {Object.keys(CATEGORIES).map((k) => (
          <div
            key={k}
            className={'small-chip' + (fields.cat === k ? ' small-chip--active' : '')} aria-pressed={fields.cat === k}
            {...press(() => set({ cat: k }))}
          >
            {CATEGORIES[k].label}
          </div>
        ))}
      </div>
      {fields.cat === 'nature' && (
        <div className="chips-wrap">
          {DIFFICULTY_LEVELS.map((level) => (
            <div
              key={level}
              className={'small-chip' + (fields.difficulty === level ? ' small-chip--active' : '')} aria-pressed={fields.difficulty === level}
              {...press(() => set({ difficulty: level }))}
            >
              {level}
            </div>
          ))}
        </div>
      )}
      <div className="add-stop__row">
        <input
          value={fields.spend}
          onChange={(e) => set({ spend: e.target.value })}
          placeholder="זמן בתחנה" aria-label="זמן בתחנה"
          dir="rtl"
        />
        <input
          value={fields.travel}
          onChange={(e) => set({ travel: e.target.value })}
          placeholder="נסיעה לתחנה הבאה" aria-label="נסיעה לתחנה הבאה"
          dir="rtl"
        />
      </div>
      <div className="add-stop__row">
        <input
          value={fields.hours}
          onChange={(e) => set({ hours: e.target.value })}
          placeholder="שעות פתיחה" aria-label="שעות פתיחה"
          dir="rtl"
        />
        <input
          value={fields.price}
          onChange={(e) => set({ price: e.target.value })}
          placeholder="עלות, למשל: 30 ש״ח לכניסה" aria-label="עלות, למשל: 30 ש״ח לכניסה"
          dir="rtl"
        />
      </div>
      <input
        value={fields.mapLink}
        onChange={(e) => {
          set({ mapLink: e.target.value });
          setMapLinkError(false);
        }}
        placeholder="קישור למיקום בגוגל מפות" aria-label="קישור למיקום בגוגל מפות"
        dir="ltr"
      />
      {mapLinkError && (
        <span style={{ fontSize: 12, color: '#A4503C' }}>
          הקישור חייב להתחיל ב-http:// או https://
        </span>
      )}
      <div
        className={'small-chip' + (fields.accessible ? ' small-chip--active' : '')} aria-pressed={fields.accessible}
        style={{ alignSelf: 'flex-start' }}
        {...press(() => set({ accessible: !fields.accessible }))}
      >
        ♿ נגיש לעגלות/כיסאות גלגלים
      </div>
      <textarea
        value={fields.note}
        onChange={(e) => set({ note: e.target.value })}
        placeholder="הערה שלכם – למה כדאי לעצור פה?" aria-label="הערה שלכם – למה כדאי לעצור פה?"
        dir="rtl"
        rows={2}
      />
      {isEdit ? (
        <div className="add-stop__actions">
          <div className="add-stop__submit" {...press(submit)}>שמירת התחנה</div>
          <div className="add-stop__cancel" {...press(cancel)}>ביטול</div>
        </div>
      ) : (
        <div className="add-stop__submit" {...press(submit)}>הוספה למסלול</div>
      )}
    </div>
  );
}
