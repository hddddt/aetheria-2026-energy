import { useNavigate, useLocation } from 'react-router-dom';
import { useStore } from '../store';
import { UI_TEXT } from '../i18n';

const TABS = [
  { path: '/', icon: '✦', key: 'tab_now' as const },
  { path: '/traces', icon: '◎', key: 'tab_traces' as const },
  { path: '/patterns', icon: '◈', key: 'tab_patterns' as const },
  { path: '/try', icon: '◇', key: 'tab_try' as const },
];

export default function TabBar() {
  const nav = useNavigate();
  const loc = useLocation();
  const lang = useStore(s => s.lang);
  return (
    <nav className="tab-bar">
      {TABS.map(t => (
        <button
          key={t.path}
          className={`tab-item ${loc.pathname === t.path ? 'active' : ''}`}
          onClick={() => nav(t.path)}
        >
          <span className="tab-icon">{t.icon}</span>
          <span>{UI_TEXT[t.key][lang]}</span>
        </button>
      ))}
    </nav>
  );
}
