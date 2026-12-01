import { Routes, Route, Navigate } from 'react-router-dom';
import Landing from './pages/Landing.jsx';
import Dashboard from './pages/Dashboard.jsx';
import ScanCrop from './pages/ScanCrop.jsx';
import PredictionResult from './pages/PredictionResult.jsx';
import ScanHistory from './pages/ScanHistory.jsx';
import AdminDashboard from './pages/AdminDashboard.jsx';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/scan" element={<ScanCrop />} />
      <Route path="/result" element={<PredictionResult />} />
      <Route path="/history" element={<ScanHistory />} />
      <Route path="/admin" element={<AdminDashboard />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
