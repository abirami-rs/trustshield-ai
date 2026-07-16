import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/layout/Layout';
import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/DashboardPage';
import ThreatIntelPage from './pages/ThreatIntelPage';
import FraudDetectionPage from './pages/FraudDetectionPage';
import CallerVerificationPage from './pages/CallerVerificationPage';
import SMSVerificationPage from './pages/SMSVerificationPage';
import ScamDetectionPage from './pages/ScamDetectionPage';
import LiveScoringPage from './pages/LiveScoringPage';
import ScannersPage from './pages/ScannersPage';
import GraphIntelPage from './pages/GraphIntelPage';
import QuantumRiskPage from './pages/QuantumRiskPage';
import AnalyticsPage from './pages/AnalyticsPage';
import SimulatorPage from './pages/SimulatorPage';
import FamilyShieldPage from './pages/FamilyShieldPage';
import SettingsPage from './pages/SettingsPage';
import { useStore } from './store/useStore';

export default function App() {
  const { isAuthenticated } = useStore();

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        
        {/* Protected routes */}
        <Route
          path="/"
          element={isAuthenticated ? <Layout /> : <Navigate to="/login" replace />}
        >
          <Route index element={<DashboardPage />} />
          <Route path="threats" element={<ThreatIntelPage />} />
          <Route path="fraud" element={<FraudDetectionPage />} />
          <Route path="verify/caller" element={<CallerVerificationPage />} />
          <Route path="verify/sms" element={<SMSVerificationPage />} />
          <Route path="scams" element={<ScamDetectionPage />} />
          <Route path="live-scoring" element={<LiveScoringPage />} />
          <Route path="scanners" element={<ScannersPage />} />
          <Route path="graph" element={<GraphIntelPage />} />
          <Route path="quantum" element={<QuantumRiskPage />} />
          <Route path="analytics" element={<AnalyticsPage />} />
          <Route path="simulator" element={<SimulatorPage />} />
          <Route path="family" element={<FamilyShieldPage />} />
          <Route path="settings" element={<SettingsPage />} />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
