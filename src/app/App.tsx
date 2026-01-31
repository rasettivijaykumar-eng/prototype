import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { LandingPage } from '@/app/components/LandingPage';
import { LoginPage } from '@/app/components/LoginPage';
import { DashboardLayout } from '@/app/components/DashboardLayout';
import { DashboardOverview } from '@/app/components/DashboardOverview';
import { ReservationsPage } from '@/app/components/ReservationsPage';
import { AnalyticsPage } from '@/app/components/AnalyticsPage';
import { VoiceFlowPage } from '@/app/components/VoiceFlowPage';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/dashboard" element={<DashboardLayout />}>
          <Route index element={<DashboardOverview />} />
        </Route>
        <Route path="/reservations" element={<DashboardLayout />}>
          <Route index element={<ReservationsPage />} />
        </Route>
        <Route path="/analytics" element={<DashboardLayout />}>
          <Route index element={<AnalyticsPage />} />
        </Route>
        <Route path="/voice-flow" element={<DashboardLayout />}>
          <Route index element={<VoiceFlowPage />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}