import { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useStore } from '../store';
import { UI_TEXT, DOMAIN_LABELS } from '../i18n';
import LangToggle from '../components/LangToggle';
import UnfinishedBanner from '../components/UnfinishedBanner';
import ExitWarningModal from '../components/ExitWarningModal';
import type { DomainKey } from '../types';

const MAX_CHARS = 1000;
const DOMAINS: DomainKey[] = ['work', 'relationship', 'self', 'decision', 'body', 'other'];

type VoiceState = 'idle' | 'recording' | 'transcribing';

export default function S01_AnchorInput() {
  const nav = useNavigate();
  const lang = useStore(s => s.lang);
  const { createCard, setActiveCardId, updateCard } = useStore();

  const [text, setText] = useState('');
  const [selectedDomains, setSelectedDomains] = useState<DomainKey[]>([]);
  const [voiceState, setVoiceState] = useState<VoiceState>('idle');
  const [showExit, setShowExit] = useState(false);
  const [truncated, setTruncated] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const t = (k: keyof typeof UI_TEXT) => {
    const v = UI_TEXT[k];
    if (typeof v === 'object' && 'zh' in v) return v[lang];
    if (typeof v === 'string') return v;
    return '';
  };

  const toggleDomain = (d: DomainKey) => {
    setSelectedDomains(prev =>
      prev.includes(d) ? prev.filter(x => x !== d) : [...prev, d]
    );
  };

  const handleTextChange = (val: string) => {
    if (val.length > MAX_CHARS) {
      setText(val.slice(0, MAX_CHARS));
      setTruncated(true);
    } else {
      setText(val);
      setTruncated(false);
    }
  };

  const handlePaste = (e: React.ClipboardEvent<HTMLTextAreaElement>) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData('text');
    const combined = (text + pasted).slice(0, MAX_CHARS);
    setText(combined);
    if ((text + pasted).length > MAX_CHARS) setTruncated(true);
  };

  const handleVoice = () => {
    if (voiceState === 'idle') {
      setVoiceState('recording');
    } else if (voiceState === 'recording') {
      setVoiceState('transcribing');
      // Simulate transcription
      setTimeout(() => {
        const simulated = lang === 'zh'
          ? '（语音转写模拟内容）我今天在工作中遇到了一些困难。'
          : '(Simulated transcription) I had a tough moment at work today.';
        const combined = (text + ' ' + simulated).trim();
        handleTextChange(combined);
        setVoiceState('idle');
      }, 1800);
    }
  };

  const handleSubmit = () => {
    if (!text.trim()) return;
    const source = 'text';
    const cardId = createCard(text.trim(), selectedDomains, source);
    setActiveCardId(cardId);
    nav('/cardflow');
  };

  const handleSaveDraft = () => {
    if (text.trim()) {
      const cardId = createCard(text.trim(), selectedDomains, 'text');
      updateCard(cardId, { status: 'draft' });
    }
    setShowExit(false);
  };

  const handleDiscard = () => {
    setText('');
    setSelectedDomains([]);
    setShowExit(false);
  };

  const charCount = text.length;
  const nearLimit = charCount >= 800;
  const atLimit = charCount >= MAX_CHARS;
  const canSubmit = text.trim().length > 0 && voiceState !== 'recording' && voiceState !== 'transcribing';

  const counterClass = atLimit ? 'char-counter danger' : nearLimit ? 'char-counter warning' : 'char-counter';

  return (
    <div className="screen">
      <UnfinishedBanner />

      {/* Top bar */}
      <div className="top-bar">
        <div style={{ width: 60 }} />
        <LangToggle />
      </div>

      {/* Main scrollable */}
      <div className="scroll-area" style={{ padding: '12px 20px 20px', display: 'flex', flexDirection: 'column', gap: 14 }}>
        {/* Projection */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, paddingTop: 8 }}>
          <div className="projection">
            <div className="projection-orb" />
          </div>
          <span className="proj-text">Aetheria</span>
        </div>

        {/* Input area */}
        <div style={{ position: 'relative' }}>
          <textarea
            ref={textareaRef}
            className="textarea"
            style={{ minHeight: 140, paddingBottom: 36 }}
            placeholder={t('s01_placeholder')}
            value={text}
            onChange={e => handleTextChange(e.target.value)}
            onPaste={handlePaste}
            maxLength={MAX_CHARS}
            autoFocus
          />
          {/* Voice button inside textarea bottom */}
          <div style={{ position: 'absolute', bottom: 10, left: 12, right: 12, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <button
              className={`voice-btn ${voiceState === 'recording' ? 'recording' : ''}`}
              onClick={handleVoice}
            >
              <span>{voiceState === 'recording' ? '●' : '🎙'}</span>
              <span>
                {voiceState === 'recording'
                  ? t('s01_stop')
                  : voiceState === 'transcribing'
                    ? t('s01_transcribing')
                    : t('s01_speak')}
              </span>
            </button>
            <span className={counterClass}>{charCount}/{MAX_CHARS}</span>
          </div>
        </div>

        {truncated && (
          <div className="notice-bar">{t('s01_char_limit')}</div>
        )}

        {voiceState === 'transcribing' && (
          <div className="assist-text">{t('s01_transcribing')}</div>
        )}

        {/* Hint */}
        <p className="assist-text">{t('s01_hint')}</p>

        {/* Domain chips */}
        <div className="chip-grid">
          {DOMAINS.map(d => (
            <button
              key={d}
              className={`chip ${selectedDomains.includes(d) ? 'selected' : ''}`}
              onClick={() => toggleDomain(d)}
            >
              <span>{DOMAIN_LABELS[d].emoji}</span>
              <span>{DOMAIN_LABELS[d][lang]}</span>
            </button>
          ))}
        </div>

        {/* Submit */}
        <button
          className="btn btn-primary"
          disabled={!canSubmit}
          onClick={handleSubmit}
        >
          {t('s01_submit')}
        </button>
      </div>

      {showExit && (
        <ExitWarningModal
          onSave={handleSaveDraft}
          onDiscard={handleDiscard}
          onKeep={() => setShowExit(false)}
        />
      )}
    </div>
  );
}
