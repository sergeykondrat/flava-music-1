
import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Release, User } from './types';
import { INITIAL_RELEASES } from './constants';
import LoginPage from './pages/LoginPage';
import MainPage from './pages/MainPage';
import MonthPage from './pages/MonthPage';
import DayPage from './pages/DayPage';

const App: React.FC = () => {
  const [releases, setReleases] = useState<Release[]>(() => {
    const saved = localStorage.getItem('flava_releases');
    return saved ? JSON.parse(saved) : INITIAL_RELEASES;
  });

  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('flava_user');
    return saved ? JSON.parse(saved) : null;
  });

  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('flava_theme');
    return saved === 'dark';
  });

  useEffect(() => {
    localStorage.setItem('flava_releases', JSON.stringify(releases));
  }, [releases]);

  useEffect(() => {
    localStorage.setItem('flava_theme', darkMode ? 'dark' : 'light');
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
      document.body.classList.add('bg-slate-900', 'text-white');
      document.body.classList.remove('bg-gray-50', 'text-gray-900');
    } else {
      root.classList.remove('dark');
      document.body.classList.remove('bg-slate-900', 'text-white');
      document.body.classList.add('bg-gray-50', 'text-gray-900');
    }
  }, [darkMode]);

  const toggleTheme = () => setDarkMode(!darkMode);

  const login = (userData: User) => {
    setUser(userData);
    localStorage.setItem('flava_user', JSON.stringify(userData));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('flava_user');
  };

  const addRelease = (newRelease: Release) => {
    setReleases(prev => [...prev, newRelease]);
  };

  const updateRelease = (updated: Release) => {
    setReleases(prev => prev.map(r => r.id === updated.id ? updated : r));
  };

  const deleteRelease = (id: string) => {
    if (window.confirm('Вы точно хотите удалить этот релиз?')) {
      setReleases(prev => prev.filter(r => r.id !== id));
    }
  };

  // Helper component to wrap protected routes
  const ProtectedRoute = ({ children }: { children: React.ReactElement }) => {
    if (!user) {
      return <Navigate to="/login" replace />;
    }
    return children;
  };

  return (
    <HashRouter>
      <div className="min-h-screen">
        <Routes>
          <Route 
            path="/login" 
            element={user ? <Navigate to="/" replace /> : <LoginPage onLogin={login} />} 
          />
          
          <Route 
            path="/" 
            element={
              <ProtectedRoute>
                <MainPage 
                  user={user} 
                  releases={releases} 
                  toggleTheme={toggleTheme} 
                  darkMode={darkMode}
                  onLogout={logout}
                />
              </ProtectedRoute>
            } 
          />
          
          <Route 
            path="/month/:year/:month" 
            element={
              <ProtectedRoute>
                <MonthPage 
                  user={user} 
                  releases={releases} 
                  toggleTheme={toggleTheme} 
                  darkMode={darkMode}
                  onLogout={logout}
                />
              </ProtectedRoute>
            } 
          />
          
          <Route 
            path="/day/:year/:month/:day" 
            element={
              <ProtectedRoute>
                <DayPage 
                  user={user} 
                  releases={releases} 
                  onAdd={addRelease} 
                  onUpdate={updateRelease} 
                  onDelete={deleteRelease}
                  toggleTheme={toggleTheme}
                  darkMode={darkMode}
                  onLogout={logout}
                />
              </ProtectedRoute>
            } 
          />
          
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </HashRouter>
  );
};

export default App;
