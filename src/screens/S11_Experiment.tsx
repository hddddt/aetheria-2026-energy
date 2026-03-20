import { useNavigate } from 'react-router-dom';
import { useStore } from '../store';
import { UI_TEXT } from '../i18n';
import LangToggle from '../components/LangToggle';
import type { ExperimentStatus } from '../types';

const STATUS_LABELS: Record<ExperimentStatus, { zh: string; en: string }> = {
  active:  { zh: '进行中',   en: 'In progress' },
  done:    { zh: '做了',     en: 'Done' },
  half:    { zh: '做了一半', en: 'Half done' },
  skipped: { zh: '没做',     en: 'Skipped' },
  closed:  { zh: '已结束',   en: 'Closed' },
};

export default function S11_Experiment() {
  const nav = useNavigate();
  const lang = useStore(s => s.lang);
  const { experiments, patterns, updateExperiment } = useStore();

  const t = (k: keyof typeof UI_TEXT) => {
    const v = UI_TEXT[k];
    if (typeof v === 'object' && 'zh' in v) return v[lang];
    if (typeof v === 'string') return v;
    return '';
  };

  const active = experiments.filter(e => e.status === 'active');
  const history = experiments.filter(e => e.status !== 'active');

  const getPattern = (patternId: string) => patterns.find(p => p.id === patternId);

  const handleStatus = (expId: string, status: ExperimentStatus) => {
    updateExperiment(expId, { status });
  };

  const emptyState = (
    <div style={{ flex:1, display:'flex', alignItems:'center', justifyContent:'center', padding:32, textAlign:'center' }}>
      <p style={{ fontSize:14, color:'var(--text-muted)', lineHeight:1.7 }}>
        {lang === 'zh' ? UI_TEXT.s11_empty_zh : UI_TEXT.s11_empty_en}
      </p>
    </div>
  );

  return (
    <div className="screen">
      <div className="top-bar">
        <span className="top-bar-title">{t('s11_title')}</span>
        <LangToggle />
      </div>

      <div className="scroll-area" style={{ padding:'16px 20px', display:'flex', flexDirection:'column', gap:16 }}>
        {experiments.length === 0 && emptyState}

        {/* Active experiments */}
        {active.map(exp => {
          const pat = getPattern(exp.patternId);
          const patName = pat?.customName || pat?.expressionA || '';
          return (
            <div key={exp.id} className="card-block">
              {/* Pattern reference */}
              {pat && (
                <div style={{ display:'flex', alignItems:'center', gap:6, marginBottom:10 }}>
                  <span style={{ fontSize:11, color:'var(--text-muted)' }}>◈</span>
                  <span onClick={() => nav(`/patterns/${pat.id}`)}
                    style={{ fontSize:12, color:'var(--accent)', cursor:'pointer' }}>
                    {patName}
                  </span>
                  <span className="exp-status active">{STATUS_LABELS.active[lang]}</span>
                </div>
              )}

              {/* Pattern reminder */}
              <div style={{ background:'var(--surface-2)', borderRadius:8, padding:'10px 12px', marginBottom:10 }}>
                <p style={{ fontSize:12, color:'var(--text-muted)', marginBottom:3 }}>{t('s11_usually')}</p>
                <p style={{ fontSize:13, color:'var(--text-secondary)' }}>{patName}</p>
              </div>

              {/* Try suggestion */}
              <p style={{ fontSize:12, color:'var(--text-muted)', marginBottom:8 }}>{t('s11_try')}</p>
              <div style={{ display:'flex', flexDirection:'column', gap:8, marginBottom:12 }}>
                <div className="direction-item">
                  <span className="direction-arrow">→</span>
                  <span style={{ fontSize:13 }}>{exp.actionA}</span>
                </div>
                <div className="direction-item">
                  <span className="direction-arrow">→</span>
                  <span style={{ fontSize:13 }}>{exp.actionB}</span>
                </div>
              </div>

              {/* Status update */}
              <p style={{ fontSize:12, color:'var(--text-muted)', marginBottom:6 }}>
                {lang==='zh'?'进展如何？':'How is it going?'}
              </p>
              <div style={{ display:'flex', gap:6, flexWrap:'wrap' }}>
                {(['done','half','skipped'] as ExperimentStatus[]).map(s => (
                  <button key={s}
                    className={`exp-status ${s}`}
                    style={{ cursor:'pointer', background:'none', fontFamily:'inherit' }}
                    onClick={() => handleStatus(exp.id, s)}>
                    {STATUS_LABELS[s][lang]}
                  </button>
                ))}
                <button style={{ background:'none', border:'none', cursor:'pointer', fontSize:12,
                  color:'var(--text-muted)', fontFamily:'inherit' }}
                  onClick={() => handleStatus(exp.id, 'closed')}>
                  {lang==='zh'?'结束':'Close'}
                </button>
              </div>
            </div>
          );
        })}

        {/* History */}
        {history.length > 0 && (
          <>
            <p className="section-header">{lang==='zh'?'历史记录':'History'}</p>
            {history.map(exp => {
              const pat = getPattern(exp.patternId);
              const patName = pat?.customName || pat?.expressionA || '';
              return (
                <div key={exp.id} style={{ background:'var(--surface-2)', borderRadius:10, padding:'12px 14px',
                  display:'flex', justifyContent:'space-between', alignItems:'center', gap:8 }}>
                  <div style={{ flex:1, minWidth:0 }}>
                    <p style={{ fontSize:13, color:'var(--text-secondary)', lineHeight:1.4,
                      whiteSpace:'nowrap', overflow:'hidden', textOverflow:'ellipsis' }}>
                      {patName}
                    </p>
                  </div>
                  <span className={`exp-status ${exp.status}`}>{STATUS_LABELS[exp.status][lang]}</span>
                </div>
              );
            })}
          </>
        )}
      </div>
    </div>
  );
}
