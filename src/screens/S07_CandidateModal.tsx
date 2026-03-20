import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useStore, simulateCandidateExpressions } from '../store';
import { UI_TEXT } from '../i18n';
import LoadingDots from '../components/LoadingDots';

export default function S07_CandidateModal() {
  const nav = useNavigate();
  const lang = useStore(s => s.lang);
  const { setShowCandidateModal, candidateCardIds, cards, createPattern, setCandidateCardIds } = useStore();

  const [expressions, setExpressions] = useState<{A:string;B:string;C:string}|null>(null);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<'A'|'B'|'C'|null>(null);

  const candidateCards = (candidateCardIds || [])
    .map(id => cards.find(c => c.id === id))
    .filter(Boolean);

  useEffect(() => {
    setLoading(true);
    simulateCandidateExpressions().then(exp => {
      setExpressions(exp);
      setLoading(false);
    });
  }, []);

  const t = (k: keyof typeof UI_TEXT) => {
    const v = UI_TEXT[k];
    if (typeof v === 'object' && 'zh' in v) return v[lang];
    if (typeof v === 'string') return v;
    return '';
  };

  const close = () => {
    setShowCandidateModal(false);
    setCandidateCardIds(null);
  };

  const handleSelect = (key: 'A'|'B'|'C') => {
    setSelected(key);
  };

  const handleConfirm = () => {
    if (!selected || !expressions || !candidateCardIds) return;
    createPattern(candidateCardIds, expressions, selected);
    close();
    nav('/patterns');
  };

  const guideText = lang === 'zh' ? UI_TEXT.s07_guide_zh : UI_TEXT.s07_guide_en;

  // Show last 2 candidate cards as comparison
  const showCards = candidateCards.slice(-2);

  return (
    <div className="modal-overlay" onClick={e => { if (e.target === e.currentTarget) close(); }}>
      <div className="modal-sheet">
        {/* Guide */}
        <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.65, marginBottom: 16 }}>
          {guideText}
        </p>

        {/* Comparison area */}
        {showCards.length >= 2 && (
          <div style={{ display:'flex', flexDirection:'column', gap:8, marginBottom:16 }}>
            {showCards.map((c, i) => (
              <div key={c!.id} style={{
                background: 'var(--surface-2)', borderRadius: 10, padding: '10px 12px',
                display: 'flex', flexDirection: 'column', gap: 4
              }}>
                <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>
                  {i === showCards.length - 1
                    ? (lang === 'zh' ? '刚刚' : 'Just now')
                    : (lang === 'zh' ? '之前' : 'Earlier')}
                </span>
                <span style={{ fontSize: 13, color: 'var(--text-primary)', lineHeight: 1.5 }}>
                  "{c!.rawQuote.slice(0, 40)}{c!.rawQuote.length > 40 ? '…' : ''}"
                </span>
              </div>
            ))}
          </div>
        )}

        {/* Common label */}
        <p style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: 10 }}>{t('s07_common')}</p>

        {/* A/B/C expressions */}
        {loading ? (
          <LoadingDots />
        ) : expressions ? (
          <div style={{ display:'flex', flexDirection:'column', gap:8, marginBottom:16 }}>
            {(['A','B','C'] as const).map(key => (
              <button
                key={key}
                className={`pair-btn ${selected === key ? 'selected' : ''}`}
                style={{ textAlign:'left', lineHeight:1.55, padding:'12px 14px' }}
                onClick={() => handleSelect(key)}
              >
                <span style={{ color:'var(--text-muted)', marginRight: 8 }}>{key}.</span>
                {expressions[key]}
              </button>
            ))}
          </div>
        ) : null}

        {selected && (
          <button className="btn btn-primary" style={{ marginBottom: 8 }} onClick={handleConfirm}>
            {lang === 'zh' ? '确认这条线 →' : 'Confirm this pattern →'}
          </button>
        )}

        <button className="btn-ghost" style={{ width:'100%', textAlign:'center', marginBottom:4 }}
          onClick={close}>{t('s07_none')}</button>
        <button className="btn-ghost" style={{ width:'100%', textAlign:'center', color:'var(--text-muted)' }}
          onClick={close}>{t('s07_later')}</button>
      </div>
    </div>
  );
}
