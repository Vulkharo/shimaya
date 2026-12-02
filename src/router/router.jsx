import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from '../components/subcomponents/Layout';
import HomePage from '../pages/HomePage';
import ReservaClientePage from '../pages/ReservaClientePage';
import AdminCalendarioPage from '../pages/AdminCalendarioPage';
import AdminListaPage from '../pages/AdminListaPage';

export default function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="reservar" element={<ReservaClientePage />} />
          <Route path="admin" element={<AdminCalendarioPage />} />
          <Route path="admin/lista" element={<AdminListaPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}