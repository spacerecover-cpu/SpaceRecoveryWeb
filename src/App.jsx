import './App.css'
import { Toaster } from "@/components/ui/toaster"
import { QueryClientProvider } from '@tanstack/react-query'
import { queryClientInstance } from '@/lib/query-client'
import VisualEditAgent from '@/lib/VisualEditAgent'
import NavigationTracker from '@/lib/NavigationTracker'
import { pagesConfig } from './pages.config'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import PageNotFound from './lib/PageNotFound';
import { AuthProvider, useAuth } from '@/lib/AuthContext';
import UserNotRegisteredError from '@/components/UserNotRegisteredError';
import { Suspense, lazy } from 'react';
import ErrorBoundary from './components/common/ErrorBoundary';

const CityLanding = lazy(() => import('./pages/CityLanding'));
const ReviewsAdmin = lazy(() => import('./pages/ReviewsAdmin'));
const AdminLayout = lazy(() => import('./pages/admin/AdminLayout'));
const AdminDashboard = lazy(() => import('./pages/admin/AdminDashboard'));
const AdminBlog = lazy(() => import('./pages/admin/AdminBlog'));
const AdminGallery = lazy(() => import('./pages/admin/AdminGallery'));
const AdminFAQ = lazy(() => import('./pages/admin/AdminFAQ'));
const AdminGuides = lazy(() => import('./pages/admin/AdminGuides'));
const AdminDownloads = lazy(() => import('./pages/admin/AdminDownloads'));
const AdminReviews = lazy(() => import('./pages/admin/AdminReviews'));
const AdminMedia = lazy(() => import('./pages/admin/AdminMedia'));
const AdminSEO = lazy(() => import('./pages/admin/AdminSEO'));
const AdminLanguage = lazy(() => import('./pages/admin/AdminLanguage'));
const AdminAnalytics = lazy(() => import('./pages/admin/AdminAnalytics'));
const AdminUsers = lazy(() => import('./pages/admin/AdminUsers'));
const AdminModule = lazy(() => import('./pages/admin/AdminModule'));
const AdminDigitalAssets = lazy(() => import('./pages/admin/AdminDigitalAssets'));
const Pricing = lazy(() => import('./pages/Pricing'));

const { Pages, Layout, mainPage } = pagesConfig;
const mainPageKey = mainPage ?? Object.keys(Pages)[0];
const MainPage = mainPageKey ? Pages[mainPageKey] : <></>;

const LayoutWrapper = ({ children, currentPageName }) => Layout ?
  <Layout currentPageName={currentPageName}>{children}</Layout>
  : <>{children}</>;

const AuthenticatedApp = () => {
  const { isLoadingAuth, isLoadingPublicSettings, authError, isAuthenticated, navigateToLogin } = useAuth();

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
      // Redirect to login automatically
      navigateToLogin();
      return null;
    }
  }

  // Render the main app
  return (
    <ErrorBoundary>
    <Suspense fallback={<div className="fixed inset-0 flex items-center justify-center"><div className="w-8 h-8 border-4 border-slate-200 border-t-slate-800 rounded-full animate-spin"></div></div>}>
    <Routes>
      <Route path="/" element={
        <LayoutWrapper currentPageName={mainPageKey}>
          <MainPage />
        </LayoutWrapper>
      } />
      {Object.entries(Pages).map(([path, Page]) => (
        <Route
          key={path}
          path={`/${path}`}
          element={
            <LayoutWrapper currentPageName={path}>
              <Page />
            </LayoutWrapper>
          }
        />
      ))}
      <Route path="/Salalah" element={<LayoutWrapper currentPageName="Salalah"><CityLanding /></LayoutWrapper>} />
      <Route path="/Sohar" element={<LayoutWrapper currentPageName="Sohar"><CityLanding /></LayoutWrapper>} />
      <Route path="/Nizwa" element={<LayoutWrapper currentPageName="Nizwa"><CityLanding /></LayoutWrapper>} />
      <Route path="/ReviewsAdmin" element={<LayoutWrapper currentPageName="ReviewsAdmin"><ReviewsAdmin /></LayoutWrapper>} />
      <Route path="/Pricing" element={<LayoutWrapper currentPageName="Pricing"><Pricing /></LayoutWrapper>} />
      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<AdminDashboard />} />
        <Route path="blog" element={<AdminBlog />} />
        <Route path="gallery" element={<AdminDigitalAssets />} />
        <Route path="faq" element={<AdminFAQ />} />
        <Route path="guides" element={<AdminGuides />} />
        <Route path="downloads" element={<AdminDownloads />} />
        <Route path="reviews" element={<AdminReviews />} />
        <Route path="media" element={<AdminDigitalAssets />} />
        <Route path="seo" element={<AdminSEO />} />
        <Route path="language" element={<AdminLanguage />} />
        <Route path="analytics" element={<AdminAnalytics />} />
        <Route path="users" element={<AdminUsers />} />
        <Route path="module/:key" element={<AdminModule />} />
        <Route path="digital-assets" element={<AdminDigitalAssets />} />
      </Route>
      <Route path="*" element={<LayoutWrapper currentPageName="404"><PageNotFound /></LayoutWrapper>} />
    </Routes>
    </Suspense>
    </ErrorBoundary>
  );
};


function App() {

  return (
    <AuthProvider>
      <QueryClientProvider client={queryClientInstance}>
        <Router>
          <NavigationTracker />
          <AuthenticatedApp />
        </Router>
        <Toaster />
        <VisualEditAgent />
      </QueryClientProvider>
    </AuthProvider>
  )
}

export default App