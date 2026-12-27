import { useState } from 'react';
import ImageSlot from './ImageSlot.jsx';
import StopForm from './StopForm.jsx';
import { AREAS, COLLECTIONS, getCategory } from '../data/routes.js';
import { press } from '../utils/a11y.js';

const DRAFT_COLLECTIONS = COLLECTIONS.filter((c) => c.id !== 'all');

export default function BuilderScreen({
  draft,
  userId,
  onTitleChange,
  onAreaChange,
  onDurationChange,
  onToggleCollection,
  onAddStop,
  onRemoveStop,
  onMoveStop,
  onUpdateStop,
  onPublish,
  onCancelEdit,
  onCoverUploaded,
  justPublished,
}) {
  // the stop whose details are open for changes (one at a time), by its place in the list
  const [editingStop, setEditingStop] = useState(null);
  const isEditing = !!draft.editingId;

  const progress = draft.stops.length < 2
    ? 'הוסיפו לפחות שתי תחנות כדי לפרסם'
    : (isEditing ? 'אפשר לשמור – ' : 'אפשר לפרסם – ') + draft.stops.length + ' תחנות במסלול';

  const canPublish = draft.stops.length >= 2;

  return (
    <div className="builder">
      <div className="builder__heading">
        <span className="builder__title">{isEditing ? 'עריכת מסלול' : 'מסלול חדש'}</span>
        <span className="builder__progress">{progress}</span>
        {isEditing && (
          <span className="link-action" style={{ marginTop: 6 }} {...press(onCancelEdit)}>
            ביטול עריכה
          </span>
        )}
      </div>

      <div className="builder-card">
        <label className="field">
          <span className="field__label">שם המסלול</span>
          <input
            value={draft.title}
            onChange={(e) => onTitleChange(e.target.value)}
            placeholder="למשל: אגם, קפה ושקיעה" aria-label="למשל: אגם, קפה ושקיעה"
            dir="rtl"
          />
        </label>
        <div className="field" role="group">
          <span className="field__label">אזור</span>
          <div className="chips-wrap">
            {AREAS.map((a) => (
              <div
                key={a}
                className={'small-chip' + (draft.area === a ? ' small-chip--active' : '')} aria-pressed={draft.area === a}
                {...press(() => onAreaChange(a))}
              >
                {a}
              </div>
            ))}
          </div>
        </div>
        <div className="field" role="group">
          <span className="field__label">תמונת שער</span>
          <div className="cover-slot">
            <ImageSlot
              id={draft.editingId ? 'cover-' + draft.editingId : 'draft-cover-' + userId}
              placeholder="גררו תמונה מהטיול" aria-label="גררו תמונה מהטיול"
              editable
              onUploaded={draft.editingId ? onCoverUploaded : undefined}
            />
          </div>
          <span className="builder__hint">
            תמונה מגוגל פוטוס: פתחו אותה באפליקציה, שיתוף ← העתקה, ואז "הדבקת תמונה" כאן.
          </span>
        </div>
        <label className="field">
          <span className="field__label">משך</span>
          <input
            value={draft.duration}
            onChange={(e) => onDurationChange(e.target.value)}
            placeholder="למשל: חצי יום · 3–4 שעות" aria-label="למשל: חצי יום · 3–4 שעות"
            dir="rtl"
          />
        </label>
        <div className="field" role="group">
          <span className="field__label">מתאים ל...</span>
          <div className="chips-wrap">
            {DRAFT_COLLECTIONS.map((c) => (
              <div
                key={c.id}
                className={'small-chip' + (draft.collections.includes(c.id) ? ' small-chip--active' : '')}
                {...press(() => onToggleCollection(c.id))}
              >
                {c.label}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="stops-section">
        <span className="stops-section__title">תחנות ({draft.stops.length})</span>

        {draft.stops.map((d, i) => (editingStop === i ? (
          <StopForm
            key={'edit-' + i}
            stop={d}
            number={i + 1}
            onSubmit={(updated) => { onUpdateStop(i, updated); setEditingStop(null); }}
            onCancel={() => setEditingStop(null)}
          />
        ) : (
          <div className="draft-stop" key={i}>
            <div className="draft-stop__num">{i + 1}</div>
            <div className="draft-stop__info">
              <span className="draft-stop__name">{d.name}</span>
              <span className="draft-stop__meta">
                {[getCategory(d.cat).label, d.difficulty, d.spend, d.travel, d.price, d.accessible ? '♿ נגיש' : '', d.draftImage || d.image ? '📷 עם תמונה' : '']
                  .filter(Boolean)
                  .join(' · ')}
              </span>
            </div>
            <div className="draft-stop__reorder">
              <button
                className="draft-stop__remove"
                disabled={i === 0 || editingStop !== null}
                onClick={() => onMoveStop(i, -1)}
                title="הזזה למעלה"
              >
                ↑
              </button>
              <button
                className="draft-stop__remove"
                disabled={i === draft.stops.length - 1 || editingStop !== null}
                onClick={() => onMoveStop(i, 1)}
                title="הזזה למטה"
              >
                ↓
              </button>
            </div>
            <button
              className="draft-stop__remove draft-stop__edit"
              disabled={editingStop !== null}
              onClick={() => setEditingStop(i)}
              title="עריכת התחנה"
              aria-label={'עריכת התחנה ' + d.name}
            >
              <svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true" focusable="false">
                <path d="M4 20h4L19 9l-4-4L4 16v4z M13.5 6.5l4 4" />
              </svg>
            </button>
            <button className="draft-stop__remove" disabled={editingStop !== null} onClick={() => onRemoveStop(i)} title="הסרת התחנה" aria-label="הסרת התחנה">×</button>
          </div>
        )))}

        <StopForm onSubmit={onAddStop} />
      </div>

      <div
        className="publish-btn"
        style={{ background: canPublish ? 'var(--bg-header)' : 'var(--text-inactive)' }}
        {...press(onPublish)}
      >
        {justPublished ? (isEditing ? 'נשמר ✓' : 'פורסם ✓') : (isEditing ? 'שמירת שינויים' : 'פרסום המסלול')}
      </div>
    </div>
  );
}
