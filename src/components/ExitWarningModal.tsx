import { useStore } from '../store';
import { UI_TEXT } from '../i18n';

interface Props {
  onSave: () => void;
  onDiscard: () => void;
  onKeep: () => void;
}

export default function ExitWarningModal({ onSave, onDiscard, onKeep }: Props) {
  const lang = useStore(s => s.lang);
  const t = (k: keyof typeof UI_TEXT) => {
    const v = UI_TEXT[k];
    return typeof v === 'object' && 'zh' in v ? v[lang] : '';
  };
  return (
    <div className="modal-overlay center">
      <div className="modal-card" style={{ maxWidth: 320 }}>
        <div style={{ fontWeight: 600, fontSize: 16, marginBottom: 16 }}>{t('exit_title')}</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <button className="btn btn-primary" onClick={onSave}>{t('exit_save')}</button>
          <button className="btn btn-outline btn" onClick={onDiscard}>{t('exit_discard')}</button>
          <button className="btn-ghost" onClick={onKeep}>{t('exit_keep')}</button>
        </div>
      </div>
    </div>
  );
}
