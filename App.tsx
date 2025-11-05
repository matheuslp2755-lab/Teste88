
import React, { useState, useEffect, useCallback } from 'react';
import Navbar from './components/Navbar';
import AuthForm from './components/AuthForm';
import Profile from './components/Profile';
import type { User } from './types';

type View = 'login' | 'signup';

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [currentView, setCurrentView] = useState<View>('login');
  const [authError, setAuthError] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    // Check for a logged-in user in session storage on initial load
    try {
      const storedUser = sessionStorage.getItem('currentUser');
      if (storedUser) {
        setCurrentUser(JSON.parse(storedUser));
      }
    } catch (error) {
      console.error("Failed to parse user from session storage", error);
      sessionStorage.removeItem('currentUser');
    } finally {
        setLoading(false);
    }
  }, []);

  const handleLogout = useCallback(() => {
    setCurrentUser(null);
    sessionStorage.removeItem('currentUser');
    setCurrentView('login');
  }, []);

  const handleNavigation = useCallback((view: View) => {
    setAuthError(null);
    setCurrentView(view);
  }, []);

  const handleAuthSubmit = useCallback((email: string, password: string, name?: string) => {
    setLoading(true);
    setAuthError(null);
    
    // Simulate API call
    setTimeout(() => {
      try {
        if (currentView === 'signup') {
          if (!name) {
            throw new Error("Name is required for signup.");
          }
          // Simulate user creation
          const users = JSON.parse(localStorage.getItem('users') || '[]');
          if (users.some((u: { email: string; }) => u.email === email)) {
            throw new Error("An account with this email already exists.");
          }

          const newUser: User = { id: Date.now().toString(), name, email };
          const newUserWithPassword = { ...newUser, password }; // Don't store password in real apps!
          
          localStorage.setItem('users', JSON.stringify([...users, newUserWithPassword]));
          sessionStorage.setItem('currentUser', JSON.stringify(newUser));
          setCurrentUser(newUser);

        } else { // Login
          const users = JSON.parse(localStorage.getItem('users') || '[]');
          const foundUser = users.find((u: { email: string; password: any; }) => u.email === email && u.password === password);
          
          if (!foundUser) {
            throw new Error("Invalid email or password.");
          }
          const userToStore: User = { id: foundUser.id, name: foundUser.name, email: foundUser.email };
          sessionStorage.setItem('currentUser', JSON.stringify(userToStore));
          setCurrentUser(userToStore);
        }
      } catch (error) {
        if (error instanceof Error) {
            setAuthError(error.message);
        } else {
            setAuthError("An unknown error occurred.");
        }
      } finally {
        setLoading(false);
      }
    }, 1000);
  }, [currentView]);

  if (loading && !currentUser) {
      return <div className="flex justify-center items-center h-screen"><div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div></div>;
  }
  
  return (
    <div className="font-sans">
      <Navbar user={currentUser} onLogout={handleLogout} onNavigate={handleNavigation} />
      <main>
        {currentUser ? (
          <Profile user={currentUser} onLogout={handleLogout} />
        ) : (
          <AuthForm
            mode={currentView}
            onSubmit={handleAuthSubmit}
            onSwitchMode={() => setCurrentView(currentView === 'login' ? 'signup' : 'login')}
            error={authError}
            loading={loading}
          />
        )}
      </main>
    </div>
  );
};

export default App;
