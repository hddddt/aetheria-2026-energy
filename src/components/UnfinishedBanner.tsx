import { useStore } from '../store';
import { UI_TEXT } from '../i18n';
import { useNavigate } from 'react-router-dom';
export default function UnfinishedBanner() {
  const { lang, cards, deleteCard, setActiveCardId } = useStore();
  const nav = useNavigate();

  const unfinished = cards.find(c => c.status === 'draft' || c.status === 'incomplete');
  if (!unfinished) return null;

  const t = (k: keyof typeof UI_TEXT) => {
    const v = UI_TEXT[k];
    return typeof v === 'object' && 'zh' in v ? v[lang] : '';
  };

  const handleContinue = () => {
    setActiveCardId(unfinished.id);
    nav('/cardflow');
  };
  const handleDiscard = () => {
    deleteCard(unfinished.id);
  };

  return (
    <div className="top-banner">
      <div className="banner-content">
        <span className="banner-title">{t('banner_msg')}</span>
        <span className="banner-preview">{unfinished.rawQuote.slice(0, 20)}</span>
      </div>
      <div className="banner-actions">
        <button className="banner-btn banner-btn-primary" onClick={handleContinue}>{t('banner_cont')}</button>
        <button className="banner-btn banner-btn-ghost" onClick={handleDiscard}>{t('banner_discard')}</button>
      </div>
    </div>
  );
}
