import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { UserProvider, useUser } from './context/UserContext';
import BottomNav from './components/BottomNav';
import Home from './pages/Home';
import Workouts from './pages/Workouts';
import Challenges from './pages/Challenges';
import Evolution from './pages/Evolution';
import Profile from './pages/Profile';
import Auth from './pages/Auth';

function ProtectedLayout({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, isLoading } = useUser();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#0a0a0a]">
        <div className="text-[#a3e635] text-lg font-semibold animate-pulse">
          Ficando em Forma...
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a] max-w-lg mx-auto relative">
      {children}
      <BottomNav />
    </div>
  );
}

function AppRoutes() {
  const { isAuthenticated, isLoading } = useUser();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#0a0a0a]">
        <div className="text-[#a3e635] text-lg font-semibold animate-pulse">
          Ficando em Forma...
        </div>
      </div>
    );
  }

  return (
    <Routes>
      <Route
        path="/login"
        element={isAuthenticated ? <Navigate to="/" replace /> : <Auth />}
      />
      <Route
        path="/"
        element={
          <ProtectedLayout>
            <Home />
          </ProtectedLayout>
        }
      />
      <Route
        path="/treinos"
        element={
          <ProtectedLayout>
            <Workouts />
          </ProtectedLayout>
        }
      />
      <Route
        path="/desafios"
        element={
          <ProtectedLayout>
            <Challenges />
          </ProtectedLayout>
        }
      />
      <Route
        path="/evolucao"
        element={
          <ProtectedLayout>
            <Evolution />
          </ProtectedLayout>
        }
      />
      <Route
        path="/perfil"
        element={
          <ProtectedLayout>
            <Profile />
          </ProtectedLayout>
        }
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <UserProvider>
        <AppRoutes />
      </UserProvider>
    </BrowserRouter>
  );
}
