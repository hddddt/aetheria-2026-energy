import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useStore } from '../store';
import { UI_TEXT } from '../i18n';
import LangToggle from '../components/LangToggle';
import S07_CandidateModal from './S07_CandidateModal';
import type { Pattern } from '../types';

export default function S08_PatternSpace() {
  const nav = useNavigate();
  const lang = useStore(s => s.lang);
  const { patterns, showCandidateModal, setCandidateCardIds, setShowCandidateModal } = useStore();
  const [focusedId, setFocusedId] = useState<string | null>(null);
  const [filter, setFilter] = useState<'all'|'confirmed'|'candidate'>('all');

  const t = (k: keyof typeof UI_TEXT) => {
    const v = UI_TEXT[k];
    if (typeof v === 'object' && 'zh' in v) return v[lang];
    if (typeof v === 'string') return v;
    return '';
  };

  const confirmed = patterns.filter(p => p.status === 'confirmed');
  const candidates = patterns.filter(p => p.status === 'candidate');

  const visible = filter === 'confirmed' ? confirmed
    : filter === 'candidate' ? candidates
    : patterns;

  const focused = focusedId ? patterns.find(p => p.id === focusedId) : null;

  const handleNodeClick = (p: Pattern) => {
    if (p.status === 'confirmed') {
      nav(`/patterns/${p.id}`);
    } else {
      // Re-open candidate modal for this pattern
      setCandidateCardIds(p.cardIds);
      setShowCandidateModal(true);
      setFocusedId(null);
    }
  };

  const emptyState = (
    <div style={{ flex:1, display:'flex', alignItems:'center', justifyContent:'center', padding: 32, textAlign:'center' }}>
      <p style={{ fontSize: 14, color: 'var(--text-muted)', lineHeight: 1.7 }}>
        {lang === 'zh' ? UI_TEXT.s08_empty_zh : UI_TEXT.s08_empty_en}
      </p>
    </div>
  );

  return (
    <div className="screen">
      <div className="top-bar">
        <div>
          <p className="top-bar-title">{t('s08_title')}</p>
          <p style={{ fontSize: 11, color: 'var(--text-muted)' }}>{t('s08_subtitle')}</p>
        </div>
        <LangToggle />
      </div>

      {/* Filter bar */}
      <div style={{ padding: '10px 20px 0', display:'flex', gap:8, flexShrink:0 }}>
        {(['all','confirmed','candidate'] as const).map(f => (
          <button key={f}
            className={`chip ${filter === f ? 'selected' : ''}`}
            style={{ fontSize: 12, padding: '5px 12px' }}
            onClick={() => setFilter(f)}>
            {f === 'all' ? (lang === 'zh' ? '全部' : 'All')
              : f === 'confirmed' ? (lang === 'zh' ? '已确认' : 'Confirmed')
              : (lang === 'zh' ? '待确认' : 'Candidate')}
          </button>
        ))}
      </div>

      <div className="scroll-area" style={{ padding: '16px 20px', display:'flex', flexDirection:'column', gap:12 }}>
        {visible.length === 0 && emptyState}

        {visible.map(p => {
          const name = p.customName || (p.selectedExpression ? p[`expression${p.selectedExpression}` as keyof Pattern] as string : p.expressionA);
          const isFocused = focusedId === p.id;
          return (
            <div key={p.id}>
              <div
                className={`pattern-node ${p.status}`}
                onClick={() => {
                  setFocusedId(isFocused ? null : p.id);
                  handleNodeClick(p);
                }}
              >
                <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start' }}>
                  <p style={{ fontSize: 14, fontWeight:500, color: p.status === 'confirmed' ? 'var(--text-primary)' : 'var(--text-secondary)', lineHeight:1.5, flex:1 }}>
                    {p.status === 'candidate'
                      ? (lang === 'zh' ? '还在积累中…' : 'Still forming…')
                      : name}
                  </p>
                  <span style={{ fontSize:11, color:'var(--text-muted)', marginLeft:8, flexShrink:0 }}>
                    {p.cardIds.length} {lang === 'zh' ? '条' : 'records'}
                  </span>
                </div>
                {p.status === 'candidate' && (
                  <p style={{ fontSize:12, color:'var(--text-muted)', marginTop:4 }}>
                    {name}
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Bottom info area */}
      {focused && (
        <div style={{
          padding:'12px 20px', borderTop:'1px solid var(--border)', flexShrink:0,
          background:'var(--surface)', display:'flex', justifyContent:'space-between', alignItems:'center'
        }}>
          <p style={{ fontSize:13, color:'var(--text-secondary)', flex:1, lineHeight:1.5 }}>
            {focused.customName || focused.expressionA}
          </p>
          <button className="btn-ghost" onClick={() => nav(`/patterns/${focused.id}`)}>
            {lang === 'zh' ? '查看详情' : 'Details'} →
          </button>
        </div>
      )}

      {showCandidateModal && <S07_CandidateModal />}
    </div>
  );
}
