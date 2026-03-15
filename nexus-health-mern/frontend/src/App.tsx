import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import Patients from './pages/Patients';
import Auth from './pages/Auth';
import VoicePrescribe from './pages/VoicePrescribe';
import GestureControl from './pages/GestureControl';
import FaceRecognition from './pages/FaceRecognition';
import Reports from './pages/Reports';
import Upload from './pages/Upload';
import Analytics from './pages/Analytics';
import Notifications from './pages/Notifications';
import Settings from './pages/Settings';
import Feedback from './pages/Feedback';
import PatientPortal from './pages/PatientPortal';
import CriticalTracking from './pages/CriticalTracking';

const AppContent: React.FC = () => {
  const { user, token, loading } = useAuth();
  const [collapsed, setCollapsed] = useState(false);

  if (loading) return (
    <div className="h-screen w-screen flex items-center justify-center bg-slate-900">
      <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
    </div>
  );

  if (!token) return <Auth />;

  return (
    <Router>
      <div className="flex bg-[#0f172a] min-h-screen text-slate-200 overflow-hidden">
        <Sidebar collapsed={collapsed} setCollapsed={setCollapsed} />
        <main className="flex-1 overflow-y-auto p-8 lg:p-12 relative">
          {/* Background Blobs */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/10 blur-[120px] rounded-full -z-10" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-indigo-600/10 blur-[120px] rounded-full -z-10" />
          
          <Routes>
            {/* Common Routes */}
            <Route path="/notifications" element={<Notifications />} />
            <Route path="/settings" element={<Settings />} />

            {/* Role-Based Dashboards */}
            <Route path="/" element={
              user?.role === 'Patient' ? <PatientPortal /> :
              user?.role === 'Staff' ? <Analytics /> :
              <Dashboard />
            } />

            {/* Doctor Routes */}
            {user?.role === 'Doctor' && (
              <>
                <Route path="/patients" element={<Patients />} />
                <Route path="/reports" element={<Reports />} />
                <Route path="/ai/voice" element={<VoicePrescribe />} />
                <Route path="/ai/gesture" element={<GestureControl />} />
                <Route path="/ai/face" element={<FaceRecognition />} />
              </>
            )}

            {/* Staff Routes */}
            {user?.role === 'Staff' && (
              <>
                <Route path="/patients" element={<Patients />} />
                <Route path="/critical" element={<CriticalTracking />} />
                <Route path="/analytics" element={<Analytics />} />
              </>
            )}

            {/* Patient Routes */}
            {user?.role === 'Patient' && (
              <>
                <Route path="/reports" element={<Reports />} />
                <Route path="/feedback" element={<Feedback />} />
              </>
            )}

            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
};

const App: React.FC = () => {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
};

export default App;
