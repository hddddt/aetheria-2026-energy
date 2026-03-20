import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { useStore } from './store';
import TabBar from './components/TabBar';
import S01_AnchorInput from './screens/S01_AnchorInput';
import S02_S06_CardFlow from './screens/S02_S06_CardFlow';
import S08_PatternSpace from './screens/S08_PatternSpace';
import S09_PatternDetail from './screens/S09_PatternDetail';
import S10_Traces from './screens/S10_Traces';
import S11_Experiment from './screens/S11_Experiment';
import S12_CardEditFlow from './screens/S12_CardEditFlow';
import S07_CandidateModal from './screens/S07_CandidateModal';

// Routes that should NOT show the TabBar
const NO_TAB_ROUTES = ['/cardflow', '/edit'];

function AppShell() {
  const loc = useLocation();
  const showCandidateModal = useStore(s => s.showCandidateModal);
  const hideTab = NO_TAB_ROUTES.some(r => loc.pathname.startsWith(r));

  return (
    <div style={{ display:'flex', flexDirection:'column', height:'100%' }}>
      <div style={{ flex:1, overflow:'hidden', display:'flex', flexDirection:'column' }}>
        <Routes>
          <Route path="/" element={<S01_AnchorInput />} />
          <Route path="/cardflow" element={<S02_S06_CardFlow />} />
          <Route path="/patterns" element={<S08_PatternSpace />} />
          <Route path="/patterns/:id" element={<S09_PatternDetail />} />
          <Route path="/traces" element={<S10_Traces />} />
          <Route path="/try" element={<S11_Experiment />} />
          <Route path="/edit/:id" element={<S12_CardEditFlow />} />
        </Routes>
      </div>
      {!hideTab && <TabBar />}
      {showCandidateModal && !loc.pathname.startsWith('/patterns') && <S07_CandidateModal />}
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
}
