import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useStore } from '../store';
import { UI_TEXT, IMPULSE_LABELS, AXIS_LABELS } from '../i18n';
import LangToggle from '../components/LangToggle';
import type { ImpulseKey, AxisKey } from '../types';

const ALL_IMPULSE_KEYS: ImpulseKey[] = ['ruminate','withdraw','explain','push','contact','escape','savor'];
const ALL_AXIS_KEYS: AxisKey[] = ['validity','alignment','safety','control','delivery','fairness'];

export default function S12_CardEditFlow() {
  const nav = useNavigate();
  const { id } = useParams<{ id: string }>();
  const lang = useStore(s => s.lang);
  const { cards, updateCard, patterns, updatePattern } = useStore();

  const original = cards.find(c => c.id === id);

  const [impulse, setImpulse] = useState<ImpulseKey | null>(original?.impulse ?? null);
  const [axis, setAxis] = useState<AxisKey | null>(original?.axis ?? null);
  const [rawQuote, setRawQuote] = useState(original?.rawQuote ?? '');
  const [confirmed, setConfirmed] = useState(false);

  if (!original) {
    return (
      <div className="screen" style={{ alignItems:'center', justifyContent:'center' }}>
        <button className="btn-ghost" onClick={() => nav(-1)}>← {lang==='zh'?'返回':'Back'}</button>
      </div>
    );
  }

  const axisChanged = axis !== (original.axis ?? null);

  const handleConfirm = () => {
    updateCard(original.id, {
      rawQuote,
      impulse: impulse ?? undefined,
      axis: axis ?? undefined,
    });
    // If axis changed, potentially re-evaluate patterns
    if (axisChanged) {
      const relatedPatterns = patterns.filter(p => p.cardIds.includes(original.id));
      relatedPatterns.forEach(p => {
        if (p.cardIds.length < 2) {
          updatePattern(p.id, { status: 'candidate' });
        }
      });
    }
    setConfirmed(true);
    setTimeout(() => nav(-1), 500);
  };

  const changedRows: { label: string; before: string; after: string }[] = [];
  if (rawQuote !== original.rawQuote) {
    changedRows.push({
      label: lang === 'zh' ? '原话' : 'Text',
      before: original.rawQuote.slice(0, 60),
      after: rawQuote.slice(0, 60),
    });
  }
  if (impulse !== (original.impulse ?? null)) {
    changedRows.push({
      label: lang === 'zh' ? '第一反应' : 'First move',
      before: original.impulse ? IMPULSE_LABELS[original.impulse]?.[lang] || '' : '—',
      after: impulse ? IMPULSE_LABELS[impulse]?.[lang] || '' : '—',
    });
  }
  if (axis !== (original.axis ?? null)) {
    changedRows.push({
      label: lang === 'zh' ? '更在意的层' : 'Axis',
      before: original.axis ? AXIS_LABELS[original.axis]?.[lang] || '' : '—',
      after: axis ? AXIS_LABELS[axis]?.[lang] || '' : '—',
    });
  }

  return (
    <div className="screen">
      <div className="top-bar">
        <button className="top-bar-back" onClick={() => nav(-1)}>←</button>
        <span className="top-bar-title">{lang==='zh'?'修改记录':'Edit Record'}</span>
        <LangToggle />
      </div>

      <div style={{ padding:'10px 20px', background:'rgba(255,107,107,0.06)',
        borderBottom:'1px solid rgba(255,107,107,0.15)', flexShrink:0 }}>
        <p style={{ fontSize:12, color:'#ff9999' }}>
          {lang === 'zh' ? UI_TEXT.s12_top_notice_zh : UI_TEXT.s12_top_notice_en}
        </p>
      </div>

      <div className="scroll-area" style={{ padding:'16px 20px', display:'flex', flexDirection:'column', gap:16 }}>
        {/* Edit raw text */}
        <div>
          <p className="section-header" style={{ marginBottom:8 }}>{lang==='zh'?'原话':'Original text'}</p>
          <textarea className="textarea" rows={4} value={rawQuote}
            onChange={e => setRawQuote(e.target.value)} />
        </div>

        {/* Edit impulse (Step 1) */}
        <div>
          <p className="section-header" style={{ marginBottom:8 }}>
            {lang==='zh'?'第一反应':'First move'}
          </p>
          <div className="chip-grid">
            {ALL_IMPULSE_KEYS.map(k => (
              <button key={k} className={`chip ${impulse === k ? 'selected' : ''}`}
                onClick={() => setImpulse(k)}>
                {IMPULSE_LABELS[k][lang]}
              </button>
            ))}
          </div>
        </div>

        {/* Edit axis (Step 2) */}
        <div>
          <p className="section-header" style={{ marginBottom:8 }}>
            {lang==='zh'?'更在意的层':'Axis'}
          </p>
          {axisChanged && (
            <div className="notice-bar" style={{ marginBottom:8 }}>
              {lang === 'zh' ? UI_TEXT.s12_axis_notice_zh : UI_TEXT.s12_axis_notice_en}
            </div>
          )}
          <div className="chip-grid">
            {ALL_AXIS_KEYS.map(k => (
              <button key={k} className={`chip ${axis === k ? 'selected' : ''}`}
                onClick={() => setAxis(k)}>
                {AXIS_LABELS[k][lang]}
              </button>
            ))}
          </div>
        </div>

        {/* Review changes */}
        {changedRows.length > 0 && (
          <div>
            <p className="section-header" style={{ marginBottom:8 }}>
              {lang==='zh'?'修改预览':'Change preview'}
            </p>
            <div className="card-block">
              {changedRows.map((row, i) => (
                <div key={i} className="card-row">
                  <span className="card-row-label">{row.label}</span>
                  <div style={{ display:'flex', gap:6, alignItems:'center', flexWrap:'wrap' }}>
                    <span style={{ fontSize:13, color:'var(--text-muted)', textDecoration:'line-through' }}>
                      {row.before}
                    </span>
                    <span style={{ color:'var(--text-muted)' }}>→</span>
                    <span style={{ fontSize:13, color:'var(--text-primary)' }}>{row.after}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        <button className="btn btn-primary"
          disabled={changedRows.length === 0 || confirmed}
          onClick={handleConfirm}>
          {confirmed
            ? (lang==='zh'?'✓ 已保存':'✓ Saved')
            : (lang==='zh'?'确认修改':'Confirm changes')}
        </button>
        <button className="btn-ghost" style={{ textAlign:'center' }} onClick={() => nav(-1)}>
          {lang==='zh'?'取消':'Cancel'}
        </button>
      </div>
    </div>
  );
}
