import { Toaster } from "@/components/ui/toaster"
import { Toaster as SonnerToaster } from "sonner"
import { QueryClientProvider } from '@tanstack/react-query'
import { queryClientInstance } from '@/lib/query-client'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import PageNotFound from './lib/PageNotFound';
import { AuthProvider, useAuth } from '@/lib/AuthContext';
import UserNotRegisteredError from '@/components/UserNotRegisteredError';
import ProfilePicker from './pages/ProfilePicker';
import Home from './pages/Home';
import UserProfile from './pages/UserProfile';
import UserSettings from './pages/UserSettings';
import Vault from './pages/Vault';
import CategoryDetail from './pages/CategoryDetail';
import DocumentDetail from './pages/DocumentDetail';
import Timeline from './pages/Timeline';
import Bills from './pages/Bills';
import NeighborhoodTeaser from './pages/NeighborhoodTeaser';
import EmberDock from '@/components/hearth/EmberDock';

const AuthenticatedApp = () => {
  const { isLoadingAuth, isLoadingPublicSettings, authError, navigateToLogin } = useAuth();

  // Show loading spinner while checking app public settings or auth
  if (isLoadingPublicSettings || isLoadingAuth) {
    return (
      <div className="fixed inset-0 flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-slate-200 border-t-slate-800 rounded-full animate-spin"></div>
      </div>
    );
  }

  // Handle authentication errors
  if (authError) {
    if (authError.type === 'user_not_registered') {
      return <UserNotRegisteredError />;
    } else if (authError.type === 'auth_required') {
      // Redirect to login automatically (avoid a blank screen while redirecting)
      navigateToLogin();
      return (
        <div className="fixed inset-0 flex flex-col items-center justify-center gap-3 bg-cream text-charcoal px-6 text-center">
          <div className="w-8 h-8 border-4 border-slate-200 border-t-slate-800 rounded-full animate-spin" />
          <p className="font-serif text-lg font-semibold">Sign in to Hearth</p>
          <p className="text-sm text-soft-brown max-w-sm">
            Redirecting to Base44 login… If nothing happens, open your deployed app URL, sign in there, then reload localhost.
          </p>
        </div>
      );
    }
  }

  // Render the main app
  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/profile" element={<ProfilePicker />} />
        <Route path="/account" element={<UserProfile />} />
        <Route path="/settings" element={<UserSettings />} />
        <Route path="/vault" element={<Vault />} />
        <Route path="/vault/:categoryId" element={<CategoryDetail />} />
        <Route path="/doc/:docId" element={<DocumentDetail />} />
        <Route path="/timeline" element={<Timeline />} />
        <Route path="/bills" element={<Bills />} />
        <Route path="/neighborhood" element={<NeighborhoodTeaser />} />
        <Route path="*" element={<PageNotFound />} />
      </Routes>
      <EmberDock />
    </>
  );
};


function App() {

  return (
    <AuthProvider>
      <QueryClientProvider client={queryClientInstance}>
        <Router>
          <AuthenticatedApp />
        </Router>
        <Toaster />
        <SonnerToaster richColors position="bottom-right" />
      </QueryClientProvider>
    </AuthProvider>
  )
}

export default App