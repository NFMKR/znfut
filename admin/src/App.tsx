import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './auth';
import Login from './pages/Login';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import Banners from './pages/Banners';

import CoreBusiness from './pages/CoreBusiness';
import Products from './pages/Products';
import News from './pages/News';
import Mall from './pages/Mall';
import RDSections from './pages/RDSections';
import Milestones from './pages/Milestones';
import AboutSections from './pages/AboutSections';
import Users from './pages/Users';
import Contact from './pages/Contact';

function RequireAuth({ children }: { children: JSX.Element }) {
  const { token } = useAuth();
  return token ? children : <Navigate to="/login" replace />;
}

function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route
        path="/"
        element={
          <RequireAuth>
            <Layout />
          </RequireAuth>
        }
      >
        <Route index element={<Dashboard />} />
        <Route path="banners" element={<Banners />} />
        <Route path="core-business" element={<CoreBusiness />} />
        <Route path="products" element={<Products />} />
        <Route path="news" element={<News />} />
        <Route path="mall" element={<Mall />} />
        <Route path="rd-sections" element={<RDSections />} />
        <Route path="milestones" element={<Milestones />} />
        <Route path="about-sections" element={<AboutSections />} />
        <Route path="users" element={<Users />} />
        <Route path="contact" element={<Contact />} />
      </Route>
    </Routes>
  );
}

export default function App() {
  return (
    <BrowserRouter basename="/">
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </BrowserRouter>
  );
}
