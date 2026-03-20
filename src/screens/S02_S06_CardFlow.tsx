import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useStore, simulateCardInsight } from '../store';
import { UI_TEXT, DOMAIN_ECHO, IMPULSE_LABELS, AXIS_LABELS, BOUNDARY_LABELS, SAVOR_LABELS } from '../i18n';
import LangToggle from '../components/LangToggle';
import ProgressDots from '../components/ProgressDots';
import LoadingDots from '../components/LoadingDots';
import type { ImpulseKey, AxisKey, BoundaryKey, ShiftKey, SavorKey, Step3Branch, Step3BranchKey } from '../types';

type Step = 0 | 1 | 2 | 3 | 4;

// All 7 impulse keys (7 candidates, pick 5 to show)
const ALL_IMPULSE_KEYS: ImpulseKey[] = ['ruminate', 'withdraw', 'explain', 'push', 'contact', 'escape', 'savor'];
const ALL_AXIS_KEYS: AxisKey[] = ['validity', 'alignment', 'safety', 'control', 'delivery', 'fairness'];
const BOUNDARY_KEYS: BoundaryKey[] = ['dismissed', 'misunderstood', 'ignored', 'judged', 'out_of_control', 'uncertain', 'unfair', 'boundary_crossed', 'promise_broken', 'time_pressure'];
const _SHIFT_KEYS: ShiftKey[] = ['calmer', 'boundaries', 'less_care', 'expressive', 'distance', 'observing']; void _SHIFT_KEYS;
const SAVOR_KEYS: SavorKey[] = ['uncertain', 'dismissed', 'time_pressure'];

function pick5<T>(arr: T[]): T[] {
  // Deterministic "random" 5
  const shuffled = [...arr].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, Math.min(5, arr.length));
}

export default function CardFlow() {
  const nav = useNavigate();
  const lang = useStore(s => s.lang);
  const { activeCardId, getCard, updateCard,
          setShowCandidateModal, setCandidateCardIds, cards } = useStore();

  const card = activeCardId ? getCard(activeCardId) : null;

  const [step, setStep] = useState<Step>(0);

  // Step 1 state
  const [impulse, setImpulse] = useState<ImpulseKey | null>(null);
  const [impulseNone, setImpulseNone] = useState(false);
  const [impulseText, setImpulseText] = useState('');
  const [impulse5] = useState(() => pick5(ALL_IMPULSE_KEYS));
  const [highlightImpulse] = useState(() => impulse5[0]);

  // Step 2 state
  const [axis, setAxis] = useState<AxisKey | null>(null);
  const [axisNone, setAxisNone] = useState(false);
  const [axisText, setAxisText] = useState('');
  const [axis5] = useState(() => pick5(ALL_AXIS_KEYS));
  const [highlightAxis] = useState(() => axis5[0]);
  const [highlightAxis2] = useState(() => axis5[1]);
  const [axisSkipped, setAxisSkipped] = useState(false);

  // Step 3 state
  const step3Branch: Step3Branch = impulse === 'savor' ? 'savor' : 'boundary';
  const [step3Value, setStep3Value] = useState<Step3BranchKey | null>(null);
  const [step3None, setStep3None] = useState(false);
  const [step3Text, setStep3Text] = useState('');
  const [step3Skipped, setStep3Skipped] = useState(false);
  const [savorComplete, setSavorComplete] = useState(false);
  const [step3Keys] = useState<string[]>(() => {
    if (impulse === 'savor') return SAVOR_KEYS;
    return pick5(BOUNDARY_KEYS);
  });

  // Step 4 state
  const [insight, setInsight] = useState<{mechanism:string;directionA:string;directionB:string}|null>(null);
  const [insightLoading, setInsightLoading] = useState(false);
  const [insightExpanded, setInsightExpanded] = useState(false);
  const [accuracyAnswer, setAccuracyAnswer] = useState<'yes'|'no'|null>(null);
  const [adjustReasons, setAdjustReasons] = useState<string[]>([]);
  const [adjustText, setAdjustText] = useState('');
  const [regenerating, setRegenerating] = useState(false);
  const [regenCount, setRegenCount] = useState(0);

  // Progress dots
  const dots: ('done'|'skipped'|'pending')[] = [
    step > 1 ? 'done' : 'pending',
    step > 2 ? (axisSkipped ? 'skipped' : 'done') : 'pending',
    step > 3 ? (step3Skipped ? 'skipped' : 'done') : 'pending',
  ];

  const t = (k: keyof typeof UI_TEXT) => {
    const v = UI_TEXT[k];
    if (typeof v === 'object' && 'zh' in v) return v[lang];
    if (typeof v === 'string') return v;
    return '';
  };

  // Domain echo
  const domainEchoKey = !card || card.domains.length === 0 ? 'none'
    : card.domains.length > 1 ? 'multi'
    : card.domains[0];
  const echoText = DOMAIN_ECHO[domainEchoKey as keyof typeof DOMAIN_ECHO][lang];

  // Load insight when entering step 4
  useEffect(() => {
    if (step === 4 && !insight && !insightLoading && card) {
      setInsightLoading(true);
      simulateCardInsight(card).then(res => {
        setInsight(res);
        setInsightLoading(false);
      });
    }
  }, [step]);

  if (!card) {
    return (
      <div className="screen" style={{ alignItems: 'center', justifyContent: 'center' }}>
        <button className="btn-ghost" onClick={() => nav('/')}>← {lang === 'zh' ? '返回' : 'Back'}</button>
      </div>
    );
  }

  // ── Fixed area ──────────────────────────────────────────────────────────────
  const fixedArea = (
    <div className="fixed-area">
      {step === 0 ? (
        <>
          <p style={{ fontSize: 14, color: 'var(--text-muted)' }}>{echoText}</p>
          <div className="raw-quote">{card.rawQuote}</div>
          <ProgressDots dots={['pending','pending','pending']} />
        </>
      ) : (
        <>
          <div className="raw-quote" style={{ maxHeight: 80 }}>{card.rawQuote}</div>
          <ProgressDots dots={dots} />
        </>
      )}
    </div>
  );

  // ── Step 0 ──────────────────────────────────────────────────────────────────
  const step0Area = (
    <div className="ask-area">
      <p className="assist-text">{t('s02_assist')}</p>
      <button className="btn btn-primary" onClick={() => setStep(1)}>{t('s02_btn')}</button>
      <button className="btn-ghost" style={{ textAlign:'center' }}
        onClick={() => { updateCard(card.id, { status: 'incomplete' }); nav('/'); }}>
        {t('s02_save')}
      </button>
    </div>
  );

  // ── Step 1 ──────────────────────────────────────────────────────────────────
  const step1CanContinue = impulse !== null || impulseNone || impulseText.trim().length > 0;
  const handleStep1Continue = () => {
    updateCard(card.id, {
      impulse: impulse ?? (impulseNone ? 'none' : undefined),
      impulseNotes: impulseText || undefined,
    });
    setStep(2);
  };

  const step1Area = (
    <div className="ask-area">
      <p className="assist-text">{t('s03_assist')}</p>
      <p className="question-text">{t('s03_q')}</p>
      <div className="chip-grid">
        {impulse5.map(k => (
          <button
            key={k}
            className={`chip ${impulse === k ? 'selected' : ''} ${k === highlightImpulse && !impulse ? 'highlight' : ''}`}
            onClick={() => { setImpulse(k); setImpulseNone(false); }}
          >
            {IMPULSE_LABELS[k][lang]}
          </button>
        ))}
      </div>
      <input className="input-sm" placeholder={t('s03_placeholder')} value={impulseText}
        onChange={e => setImpulseText(e.target.value)} />
      <button className="btn-ghost" style={{ textAlign:'left', color: impulseNone ? 'var(--accent)' : undefined }}
        onClick={() => { setImpulseNone(!impulseNone); setImpulse(null); }}>
        {t('s03_none')}
      </button>
      <button className="btn btn-primary" disabled={!step1CanContinue} onClick={handleStep1Continue}>
        {t('s03_continue')}
      </button>
      <button className="btn-ghost" style={{ textAlign:'center' }} onClick={() => setStep(0)}>←</button>
    </div>
  );

  // ── Step 2 ──────────────────────────────────────────────────────────────────
  const step2CanContinue = axis !== null || axisNone || axisText.trim().length > 0;
  const handleStep2Continue = () => {
    updateCard(card.id, {
      axis: axis ?? (axisNone ? 'none' : undefined),
      axisNotes: axisText || undefined,
      axisSkipped: false,
    });
    setStep(3);
  };
  const handleStep2Skip = () => {
    setAxisSkipped(true);
    updateCard(card.id, { axisSkipped: true });
    setStep(3);
  };

  const step2Area = (
    <div className="ask-area">
      <p className="assist-text">{t('s04_assist')}</p>
      <p className="question-text">{t('s04_q')}</p>
      <div className="chip-grid">
        {axis5.map((k) => (
          <button
            key={k}
            className={`chip ${axis === k ? 'selected' : ''}
              ${k === highlightAxis && !axis ? 'highlight' : ''}
              ${k === highlightAxis2 && !axis ? 'secondary-highlight' : ''}`}
            onClick={() => { setAxis(k); setAxisNone(false); }}
          >
            {AXIS_LABELS[k][lang]}
          </button>
        ))}
      </div>
      <input className="input-sm" placeholder={t('s04_placeholder')} value={axisText}
        onChange={e => setAxisText(e.target.value)} />
      <button className="btn-ghost" style={{ textAlign:'left', color: axisNone ? 'var(--accent)' : undefined }}
        onClick={() => { setAxisNone(!axisNone); setAxis(null); }}>
        {t('s04_none')}
      </button>
      <div style={{ display:'flex', gap:8 }}>
        <button className="btn btn-primary" disabled={!step2CanContinue} onClick={handleStep2Continue}
          style={{ flex:2 }}>
          {t('s04_continue')}
        </button>
        <button className="btn btn-outline btn" onClick={handleStep2Skip} style={{ flex:1 }}>
          {t('s04_skip')}
        </button>
      </div>
      <button className="btn-ghost" style={{ textAlign:'center' }} onClick={() => setStep(1)}>←</button>
    </div>
  );

  // ── Step 3 ──────────────────────────────────────────────────────────────────
  const step3CanContinue = step3Value !== null || step3None || step3Text.trim().length > 0 || savorComplete;
  const handleStep3Continue = () => {
    updateCard(card.id, {
      step3Branch,
      step3Value: step3Value ?? (step3None ? 'none' : undefined),
      step3Notes: step3Text || undefined,
      step3Skipped: false,
      savor_completion: savorComplete ? 'full' : undefined,
    });
    setStep(4);
  };
  const handleStep3Skip = () => {
    setStep3Skipped(true);
    updateCard(card.id, { step3Skipped: true });
    setStep(4);
  };

  const step3Q = step3Branch === 'savor' ? t('s05_q_savor') : t('s05_q_boundary');

  const getStep3Label = (k: string): string => {
    if (step3Branch === 'savor') return SAVOR_LABELS[k as SavorKey]?.[lang] || k;
    return BOUNDARY_LABELS[k as BoundaryKey]?.[lang] || k;
  };

  const step3Area = (
    <div className="ask-area">
      <p className="assist-text">{t('s05_assist')}</p>
      <p className="question-text">{step3Q}</p>
      <div className="chip-grid">
        {step3Keys.map(k => (
          <button
            key={k}
            className={`chip ${step3Value === k ? 'selected' : ''}`}
            onClick={() => { setStep3Value(k as Step3BranchKey); setStep3None(false); setSavorComplete(false); }}
          >
            {getStep3Label(k)}
          </button>
        ))}
      </div>
      <input className="input-sm" placeholder={t('s05_placeholder')} value={step3Text}
        onChange={e => setStep3Text(e.target.value)} />
      {step3Branch === 'savor' && (
        <button className="btn-ghost"
          style={{ textAlign:'left', color: savorComplete ? 'var(--success)' : undefined }}
          onClick={() => { setSavorComplete(true); setStep3Value(null); setStep3None(false); }}>
          {t('s05_savor_good')}
        </button>
      )}
      <button className="btn-ghost" style={{ textAlign:'left', color: step3None ? 'var(--accent)' : undefined }}
        onClick={() => { setStep3None(!step3None); setStep3Value(null); setSavorComplete(false); }}>
        {t('s05_none')}
      </button>
      <div style={{ display:'flex', gap:8 }}>
        <button className="btn btn-primary" disabled={!step3CanContinue} onClick={handleStep3Continue}
          style={{ flex:2 }}>
          {t('s05_continue')}
        </button>
        <button className="btn btn-outline btn" onClick={handleStep3Skip} style={{ flex:1 }}>
          {t('s05_skip')}
        </button>
      </div>
      <button className="btn-ghost" style={{ textAlign:'center' }} onClick={() => setStep(2)}>←</button>
    </div>
  );

  // ── Step 4 ──────────────────────────────────────────────────────────────────
  const toggleReason = (r: string) => {
    setAdjustReasons(prev => prev.includes(r) ? prev.filter(x => x !== r) : [...prev, r]);
  };

  const handleRegenerate = () => {
    if (regenCount >= 2) return;
    setRegenerating(true);
    setRegenCount(c => c+1);
    setTimeout(() => {
      setInsight({
        mechanism: '你可能更在意的不是结果，而是在这个过程中你是否还能掌握方向。',
        directionA: '先停下来问自己：这件事里，什么还在你手里',
        directionB: '观察自己：当方向变得模糊时，你通常会先做什么',
      });
      setRegenerating(false);
      setAccuracyAnswer(null);
    }, 1500);
  };

  const handleSave = () => {
    updateCard(card.id, {
      status: 'complete',
      cardInsight: insight || undefined,
    });
    // Check for candidate
    const relatedCards = cards.filter(c => c.id !== card.id && c.status === 'complete');
    if (relatedCards.length >= 1) {
      setCandidateCardIds([...relatedCards.slice(0, 2).map(c => c.id), card.id]);
      setShowCandidateModal(true);
    }
    nav('/traces');
  };

  const impulseLabel = card.impulse && card.impulse !== 'none'
    ? IMPULSE_LABELS[card.impulse]?.[lang] : null;

  const reasons_zh = ['对这件事的理解偏了','两个方向都不太对','有重要信息没被包含','我想自己补一句'];
  const reasons_en = ['The understanding is off','Both directions don\'t fit','Important info is missing','I want to add something'];
  const reasons = lang === 'zh' ? reasons_zh : reasons_en;

  const step4Area = (
    <div className="ask-area">
      {/* Part 1 */}
      <div>
        <p className="section-header">{t('s06_part1_title')}</p>
        <div className="card-block" style={{ marginTop: 8 }}>
          <div className="card-row">
            <span className="card-row-label">{t('s06_event')}</span>
            <span className="card-row-value">{card.rawQuote.slice(0,120)}{card.rawQuote.length>120?'…':''}</span>
          </div>
          {impulseLabel && (
            <div className="card-row">
              <span className="card-row-label">{t('s06_first_reaction')}</span>
              <span className="card-row-value">{impulseLabel}</span>
            </div>
          )}
          {step3Value && step3Value !== 'none' && (
            <div className="card-row">
              <span className="card-row-label">{t('s06_stuck')}</span>
              <span className="card-row-value">
                {step3Branch === 'savor'
                  ? SAVOR_LABELS[step3Value as SavorKey]?.[lang]
                  : BOUNDARY_LABELS[step3Value as BoundaryKey]?.[lang]}
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Part 2 */}
      <div>
        <p className="section-header">{t('s06_part2_title')}</p>
        <div className="insight-block" style={{ marginTop: 8 }}>
          <p className="insight-label">{t('s06_insight_notice')}</p>
          {(insightLoading || regenerating) ? (
            <LoadingDots />
          ) : insight ? (
            <>
              <div style={{ marginBottom: 10 }}>
                <span style={{ fontSize: 11, color: 'var(--text-muted)', textTransform:'uppercase', letterSpacing:'0.06em' }}>
                  【{t('s06_mechanism_label')}】
                </span>
                <p className="insight-text" style={{ marginTop: 4 }}>{insight.mechanism}</p>
              </div>
              {insightExpanded && (
                <div style={{ display:'flex', flexDirection:'column', gap:8, marginTop:8 }}>
                  <span style={{ fontSize: 11, color: 'var(--text-muted)', textTransform:'uppercase', letterSpacing:'0.06em' }}>
                    【{t('s06_directions_label')}】
                  </span>
                  <div className="direction-item">
                    <span className="direction-arrow">→</span>
                    <span>{insight.directionA}</span>
                  </div>
                  <div className="direction-item">
                    <span className="direction-arrow">→</span>
                    <span>{insight.directionB}</span>
                  </div>
                </div>
              )}
              <button className="expand-toggle" onClick={() => setInsightExpanded(!insightExpanded)}>
                {insightExpanded ? t('s06_collapse') : t('s06_expand')}
              </button>
            </>
          ) : (
            <p className="insight-text" style={{ color:'var(--text-muted)' }}>{t('s06_loading_hint')}</p>
          )}
        </div>
      </div>

      {/* Adjustment */}
      {!insightLoading && !regenerating && insight && (
        <div className="adjust-section">
          <p style={{ fontSize: 14, color: 'var(--text-secondary)' }}>{t('s06_accurate_q')}</p>
          {accuracyAnswer === null && (
            <div className="pair-btns">
              <button className="pair-btn" onClick={() => setAccuracyAnswer('yes')}>{t('s06_accurate_yes')}</button>
              <button className="pair-btn" onClick={() => setAccuracyAnswer('no')}>{t('s06_accurate_no')}</button>
            </div>
          )}
          {accuracyAnswer === 'no' && (
            <div style={{ display:'flex', flexDirection:'column', gap:10 }}>
              <p style={{ fontSize: 13, color: 'var(--text-muted)' }}>{t('s06_adjust_q')}</p>
              {reasons.map(r => (
                <div key={r} className="check-item" onClick={() => toggleReason(r)}>
                  <div className={`check-box ${adjustReasons.includes(r) ? 'checked' : ''}`}>
                    {adjustReasons.includes(r) ? '✓' : ''}
                  </div>
                  <span className="check-label">{r}</span>
                </div>
              ))}
              <input className="input-sm" placeholder={lang==='zh'?'补充一下（可选）':'Add a note (optional)'}
                value={adjustText} onChange={e => setAdjustText(e.target.value)} />
              {regenCount < 2 ? (
                <button className="btn btn-outline btn" onClick={handleRegenerate}>{t('s06_regen')}</button>
              ) : (
                <p style={{ fontSize:12, color:'var(--text-muted)' }}>
                  {lang==='zh'?'你可以直接修改上面的内容':'You can edit the content above directly'}
                </p>
              )}
            </div>
          )}
          {accuracyAnswer === 'yes' && (
            <p style={{ fontSize:13, color:'var(--success)' }}>✓ {lang==='zh'?'好的':'Got it'}</p>
          )}
        </div>
      )}

      <button className="btn btn-primary" onClick={handleSave}>{t('s06_save')}</button>
      <button className="btn-ghost" style={{ textAlign:'center' }} onClick={() => setStep(3)}>←</button>
    </div>
  );

  return (
    <div className="screen">
      <div className="top-bar">
        <button className="top-bar-back" onClick={() => nav('/')}>←</button>
        <span className="top-bar-title">
          {step === 4 ? t('s06_header') : `Step ${step}`}
        </span>
        <LangToggle />
      </div>

      {fixedArea}

      {step === 0 && step0Area}
      {step === 1 && step1Area}
      {step === 2 && step2Area}
      {step === 3 && step3Area}
      {step === 4 && step4Area}
    </div>
  );
}
