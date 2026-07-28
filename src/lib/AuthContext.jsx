import React, { createContext, useState, useContext } from 'react';

// Auth is stubbed for standalone (off-Base44) hosting. The deployed app is
// open and treats every visitor as a signed-in guest — no external login,
// no token, no network probe. Same context shape the app already consumes.

const AuthContext = createContext();

const GUEST = { id: 'local-user', full_name: 'Guest', email: 'guest@localhost', role: 'admin' };

export const AuthProvider = ({ children }) => {
  const [user] = useState(GUEST);
  const noop = () => {};

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: true,
        isLoadingAuth: false,
        isLoadingPublicSettings: false,
        authError: null,
        appPublicSettings: null,
        authChecked: true,
        logout: noop,
        navigateToLogin: noop,
        checkUserAuth: noop,
        checkAppState: noop,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
