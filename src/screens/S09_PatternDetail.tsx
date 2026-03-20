import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useStore } from '../store';
import { UI_TEXT } from '../i18n';
import LangToggle from '../components/LangToggle';

export default function S09_PatternDetail() {
  const nav = useNavigate();
  const { id } = useParams<{ id: string }>();
  const lang = useStore(s => s.lang);
  const { patterns, updatePattern, cards, createExperiment } = useStore();
  const [insightExpanded, setInsightExpanded] = useState(false);
  const [renaming, setRenaming] = useState(false);
  const [newName, setNewName] = useState('');

  const pattern = patterns.find(p => p.id === id);

  const t = (k: keyof typeof UI_TEXT) => {
    const v = UI_TEXT[k];
    if (typeof v === 'object' && 'zh' in v) return v[lang];
    if (typeof v === 'string') return v;
    return '';
  };

  if (!pattern) {
    return (
      <div className="screen" style={{ alignItems:'center', justifyContent:'center' }}>
        <button className="btn-ghost" onClick={() => nav('/patterns')}>← {lang === 'zh' ? '返回' : 'Back'}</button>
      </div>
    );
  }

  const patternName = pattern.customName
    || (pattern.selectedExpression === 'A' ? pattern.expressionA
      : pattern.selectedExpression === 'B' ? pattern.expressionB
      : pattern.expressionC);

  const relatedCards = pattern.cardIds
    .map(cid => cards.find(c => c.id === cid))
    .filter(Boolean);

  const handlePause = () => {
    updatePattern(pattern.id, { status: 'inactive' });
    nav('/patterns');
  };

  const handleRename = () => {
    if (newName.trim()) {
      updatePattern(pattern.id, { customName: newName.trim() });
    }
    setRenaming(false);
    setNewName('');
  };

  const handleStartExperiment = () => {
    const actionA = lang === 'zh'
      ? '先写下一句：如果这件事没有回应，我会怎么处理'
      : 'Write one line first: if this goes unanswered, what will I do';
    const actionB = lang === 'zh'
      ? '先问自己一次：我现在还想不想继续投入'
      : 'Ask yourself once: do I still want to keep investing in this';
    createExperiment(pattern.id, actionA, actionB);
    nav('/try');
  };

  const insight = pattern.insight;

  const timeAgo = (ts: number) => {
    const diff = Date.now() - ts;
    const days = Math.floor(diff / 86400000);
    if (days === 0) return lang === 'zh' ? '今天' : 'Today';
    if (days === 1) return lang === 'zh' ? '昨天' : 'Yesterday';
    return lang === 'zh' ? `${days}天前` : `${days} days ago`;
  };

  return (
    <div className="screen">
      <div className="top-bar">
        <button className="top-bar-back" onClick={() => nav('/patterns')}>←</button>
        <span className="top-bar-title">{t('s09_title')}</span>
        <LangToggle />
      </div>

      {pattern.status === 'inactive' && (
        <div className="notice-bar" style={{ margin: '8px 20px 0', borderRadius: 8 }}>
          {t('s09_paused')}
        </div>
      )}

      <div className="scroll-area" style={{ padding: '16px 20px', display:'flex', flexDirection:'column', gap:16 }}>
        {/* Pattern name */}
        {renaming ? (
          <div style={{ display:'flex', gap:8 }}>
            <input className="input-sm" style={{ flex:1 }}
              value={newName} onChange={e => setNewName(e.target.value)}
              placeholder={patternName} autoFocus />
            <button className="btn btn-primary" style={{ width:'auto', padding:'10px 16px' }} onClick={handleRename}>
              {lang === 'zh' ? '确认' : 'Save'}
            </button>
            <button className="btn-ghost" onClick={() => setRenaming(false)}>✕</button>
          </div>
        ) : (
          <div>
            <p style={{ fontSize: 22, fontWeight: 700, color: 'var(--text-primary)', lineHeight: 1.4 }}>
              {patternName}
            </p>
            <p style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 4 }}>
              {relatedCards.length} {lang === 'zh' ? '条相关记录' : 'related records'}
            </p>
          </div>
        )}

        {/* Insight */}
        <div className="insight-block">
          <p className="insight-label">
            {lang === 'zh' ? '一句话总结' : 'In one line'}
          </p>
          {insight ? (
            <>
              <p className="insight-text">{insight.summary}</p>
              {insightExpanded && (
                <div style={{ marginTop: 12, display:'flex', flexDirection:'column', gap: 8 }}>
                  {insight.mechanism && (
                    <p className="insight-text" style={{ borderTop:'1px solid var(--border)', paddingTop:8 }}>
                      {insight.mechanism}
                    </p>
                  )}
                  {insight.outcome && <p className="insight-text">{insight.outcome}</p>}
                  {insight.direction && (
                    <div className="direction-item" style={{ marginTop:4 }}>
                      <span className="direction-arrow">→</span>
                      <span>{insight.direction}</span>
                    </div>
                  )}
                </div>
              )}
              <button className="expand-toggle" onClick={() => setInsightExpanded(!insightExpanded)}>
                {insightExpanded ? t('s06_collapse') : t('s06_expand')}
              </button>
            </>
          ) : (
            <p className="insight-text" style={{ color:'var(--text-muted)' }}>
              {lang === 'zh'
                ? '你有时会让自己停在一个还没结束的位置上，等待外部给出信号后再决定。'
                : 'You sometimes keep yourself in an unfinished position, waiting for an external signal before deciding.'}
            </p>
          )}
        </div>

        {/* Related cards */}
        {relatedCards.length > 0 && (
          <div>
            <p className="section-header">{lang === 'zh' ? '相关记录' : 'Related records'}</p>
            <div style={{ display:'flex', flexDirection:'column', gap:8, marginTop:8 }}>
              {relatedCards.map(c => (
                <div key={c!.id} className="trace-card"
                  onClick={() => nav('/traces')}>
                  <div style={{ display:'flex', justifyContent:'space-between', marginBottom:4 }}>
                    <span style={{ fontSize:11, color:'var(--text-muted)' }}>{timeAgo(c!.createdAt)}</span>
                    {c!.domains.length > 0 && (
                      <span className="badge">{c!.domains[0]}</span>
                    )}
                  </div>
                  <p style={{ fontSize:13, color:'var(--text-secondary)', lineHeight:1.5 }}>
                    {c!.rawQuote.slice(0,80)}{c!.rawQuote.length>80?'…':''}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Actions */}
        <div style={{ display:'flex', flexDirection:'column', gap:8 }}>
          <button className="btn btn-primary" onClick={handleStartExperiment}>
            {t('s09_experiment')}
          </button>
          <button className="btn btn-outline btn" onClick={() => { setRenaming(true); setNewName(patternName); }}>
            {t('s09_rename')}
          </button>
          {pattern.status !== 'inactive' && (
            <button className="btn-ghost" style={{ textAlign:'center', color:'var(--text-muted)' }}
              onClick={handlePause}>
              {t('s09_pause')}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
