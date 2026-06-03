import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navigation from './components/Navigation';
import Dashboard from './components/Dashboard';
import DailyReport from './components/DailyReport';
import PhotoEvidence from './components/PhotoEvidence';
import MenuScreen from './components/MenuScreen';
import NewReportFlow from './components/NewReport';
import ProgressTracking from './components/ProgressTracking';
import Minutes from './components/Minutes';
import Equipment from './components/Equipment';
import ClientView from './components/ClientView';
import Alerts from './components/Alerts';
import Timeline from './components/Timeline';
import Documents from './components/Documents';

function AppContent() {
  const location = useLocation();
  const hideNav = location.pathname === '/nueva';

  return (
    <div className="h-screen bg-background overflow-hidden">
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/reportes" element={<DailyReport />} />
        <Route path="/evidencia" element={<PhotoEvidence />} />
        <Route path="/menu" element={<MenuScreen />} />
        <Route path="/nueva" element={<NewReportFlow />} />
        <Route path="/avances" element={<ProgressTracking />} />
        <Route path="/minutas" element={<Minutes />} />
        <Route path="/maquinaria" element={<Equipment />} />
        <Route path="/cliente" element={<ClientView />} />
        <Route path="/alertas" element={<Alerts />} />
        <Route path="/bitacora" element={<Timeline />} />
        <Route path="/documentos" element={<Documents />} />
      </Routes>
      {!hideNav && <Navigation />}
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}