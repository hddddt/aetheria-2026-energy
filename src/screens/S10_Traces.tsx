import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useStore } from '../store';
import { UI_TEXT, DOMAIN_LABELS, IMPULSE_LABELS } from '../i18n';
import LangToggle from '../components/LangToggle';

type ViewMode = 'time' | 'tag' | 'favorites';

export default function S10_Traces() {
  const nav = useNavigate();
  const lang = useStore(s => s.lang);
  const { cards, patterns, cardTags, cardFavorites, toggleFavorite, userTags, addUserTag, addCardTag } = useStore();
  const [view, setView] = useState<ViewMode>('time');
  const [multiSelect, setMultiSelect] = useState(false);
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [activeTag, setActiveTag] = useState<string | null>(null);
  const [addingTag, setAddingTag] = useState(false);
  const [newTag, setNewTag] = useState('');

  const t = (k: keyof typeof UI_TEXT) => {
    const v = UI_TEXT[k];
    if (typeof v === 'object' && 'zh' in v) return v[lang];
    if (typeof v === 'string') return v;
    return '';
  };

  const completeCards = [...cards].filter(c => c.status === 'complete').reverse();

  const visibleCards = view === 'favorites'
    ? completeCards.filter(c => cardFavorites[c.id])
    : view === 'tag' && activeTag
      ? completeCards.filter(c => (cardTags[c.id] || []).includes(activeTag))
      : completeCards;

  const toggleSelect = (id: string) => {
    setSelected(prev => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  const handleAddTagToSelected = () => {
    if (!newTag.trim()) return;
    addUserTag(newTag.trim());
    selected.forEach(id => addCardTag(id, newTag.trim()));
    setNewTag('');
    setAddingTag(false);
    setMultiSelect(false);
    setSelected(new Set());
  };

  const timeAgo = (ts: number) => {
    const diff = Date.now() - ts;
    const days = Math.floor(diff / 86400000);
    const hours = Math.floor(diff / 3600000);
    const mins = Math.floor(diff / 60000);
    if (mins < 60) return lang === 'zh' ? `${mins}分钟前` : `${mins}m ago`;
    if (hours < 24) return lang === 'zh' ? `${hours}小时前` : `${hours}h ago`;
    if (days === 1) return lang === 'zh' ? '昨天' : 'Yesterday';
    return lang === 'zh' ? `${days}天前` : `${days}d ago`;
  };

  const getPatternForCard = (cardId: string) => {
    return patterns.find(p => p.cardIds.includes(cardId) && p.status === 'confirmed');
  };

  const emptyState = (
    <div style={{ flex:1, display:'flex', alignItems:'center', justifyContent:'center', padding:32, textAlign:'center' }}>
      <p style={{ fontSize:14, color:'var(--text-muted)', lineHeight:1.7 }}>
        {lang === 'zh' ? UI_TEXT.s10_empty_zh : UI_TEXT.s10_empty_en}
      </p>
    </div>
  );

  return (
    <div className="screen">
      <div className="top-bar">
        <span className="top-bar-title">{t('s10_title')}</span>
        <div style={{ display:'flex', gap:8, alignItems:'center' }}>
          <button className="btn-ghost" style={{ fontSize:12, padding:'4px 8px' }}
            onClick={() => { setMultiSelect(!multiSelect); setSelected(new Set()); }}>
            {multiSelect ? (lang==='zh'?'完成':'Done') : (lang==='zh'?'多选':'Select')}
          </button>
          <LangToggle />
        </div>
      </div>

      {/* View toggle */}
      <div style={{ padding:'10px 20px 0', display:'flex', gap:8, flexShrink:0 }}>
        {(['time','tag','favorites'] as ViewMode[]).map(v => (
          <button key={v} className={`chip ${view === v ? 'selected' : ''}`}
            style={{ fontSize:12, padding:'5px 12px' }}
            onClick={() => { setView(v); setActiveTag(null); }}>
            {v === 'time' ? t('s10_view_time') : v === 'tag' ? t('s10_view_tag') : t('s10_view_fav')}
          </button>
        ))}
      </div>

      {/* Tag filter (when view=tag) */}
      {view === 'tag' && (
        <div style={{ padding:'8px 20px 0', display:'flex', gap:6, flexWrap:'wrap', flexShrink:0 }}>
          {userTags.map(tag => (
            <button key={tag} className={`chip ${activeTag === tag ? 'selected' : ''}`}
              style={{ fontSize:12, padding:'4px 10px' }}
              onClick={() => setActiveTag(activeTag === tag ? null : tag)}>
              {tag}
            </button>
          ))}
          {userTags.length === 0 && (
            <p style={{ fontSize:12, color:'var(--text-muted)' }}>
              {lang==='zh'?'还没有标签，多选卡片后可以添加':'No tags yet. Select cards to add tags.'}
            </p>
          )}
        </div>
      )}

      <div className="scroll-area" style={{ padding:'12px 20px 20px', display:'flex', flexDirection:'column', gap:10 }}>
        {visibleCards.length === 0 && emptyState}

        {visibleCards.map(c => {
          const isSelected = selected.has(c.id);
          const pat = getPatternForCard(c.id);
          const tags = cardTags[c.id] || [];
          const isFav = cardFavorites[c.id];
          return (
            <div key={c.id}
              className={`trace-card ${isSelected ? 'selected' : ''}`}
              onClick={() => multiSelect ? toggleSelect(c.id) : undefined}
              onDoubleClick={() => !multiSelect && setMultiSelect(false)}>
              <div style={{ display:'flex', justifyContent:'space-between', marginBottom:6, alignItems:'center' }}>
                <span style={{ fontSize:11, color:'var(--text-muted)' }}>{timeAgo(c.createdAt)}</span>
                <div style={{ display:'flex', gap:6, alignItems:'center' }}>
                  {c.domains.map(d => (
                    <span key={d} className="badge">{DOMAIN_LABELS[d].emoji} {DOMAIN_LABELS[d][lang]}</span>
                  ))}
                  <button style={{ background:'none', border:'none', cursor:'pointer', fontSize:14,
                    color: isFav ? '#f0c040' : 'var(--text-muted)' }}
                    onClick={e => { e.stopPropagation(); toggleFavorite(c.id); }}>
                    {isFav ? '★' : '☆'}
                  </button>
                </div>
              </div>
              <p style={{ fontSize:14, color:'var(--text-primary)', lineHeight:1.55 }}>
                {c.rawQuote.slice(0,120)}{c.rawQuote.length>120?'…':''}
              </p>
              {c.impulse && c.impulse !== 'none' && (
                <p style={{ fontSize:12, color:'var(--text-muted)', marginTop:4 }}>
                  {IMPULSE_LABELS[c.impulse]?.[lang]}
                </p>
              )}
              {tags.length > 0 && (
                <div style={{ display:'flex', gap:4, flexWrap:'wrap', marginTop:6 }}>
                  {tags.map(tag => <span key={tag} className="badge"># {tag}</span>)}
                </div>
              )}
              {pat && (
                <button style={{ background:'none', border:'none', cursor:'pointer', marginTop:6,
                  display:'flex', alignItems:'center', gap:4, color:'var(--accent)', fontSize:12, padding:0, fontFamily:'inherit' }}
                  onClick={e => { e.stopPropagation(); nav(`/patterns/${pat.id}`); }}>
                  ◈ {pat.customName || pat.expressionA}
                </button>
              )}
              {multiSelect && (
                <div style={{ position:'absolute', top:12, right:12 }}>
                  <div className={`check-box ${isSelected?'checked':''}`}>{isSelected?'✓':''}</div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Multi-select actions */}
      {multiSelect && selected.size > 0 && (
        <div style={{ padding:'12px 20px 20px', borderTop:'1px solid var(--border)', flexShrink:0,
          background:'var(--surface)', display:'flex', flexDirection:'column', gap:8 }}>
          <p style={{ fontSize:13, color:'var(--text-secondary)' }}>
            {lang==='zh'?`已选 ${selected.size} 条`:`${selected.size} selected`}
          </p>
          {addingTag ? (
            <div style={{ display:'flex', gap:8 }}>
              <input className="input-sm" style={{ flex:1 }} value={newTag}
                onChange={e => setNewTag(e.target.value)}
                placeholder={lang==='zh'?'输入标签名':'Tag name'} autoFocus />
              <button className="btn btn-primary" style={{ width:'auto', padding:'10px 14px' }}
                onClick={handleAddTagToSelected}>
                {lang==='zh'?'添加':'Add'}
              </button>
            </div>
          ) : (
            <div style={{ display:'flex', gap:8 }}>
              <button className="btn btn-outline btn" style={{ flex:1 }}
                onClick={() => setAddingTag(true)}>
                {lang==='zh'?'加入标签':'Add tag'}
              </button>
              <button className="btn btn-outline btn" style={{ flex:1 }}
                onClick={() => { selected.forEach(id => toggleFavorite(id)); setMultiSelect(false); setSelected(new Set()); }}>
                {lang==='zh'?'加入收藏':'Favorite'}
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
