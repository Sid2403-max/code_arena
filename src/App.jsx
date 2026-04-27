import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import MainLayout from './components/MainLayout';
import LandingPage from './pages/LandingPage';
import AuthPage from './pages/AuthPage';
import Dashboard from './pages/Dashboard';
import ProblemList from './pages/ProblemList';
import ProblemSolve from './pages/ProblemSolve';
import InterviewSetup from './pages/InterviewSetup';
import InterviewSession from './pages/InterviewSession';
import InterviewReport from './pages/InterviewReport';
import Analytics from './pages/Analytics';
import ContestList from './pages/ContestList';
import ContestSession from './pages/ContestSession';
import Profile from './pages/Profile';
import Pricing from './pages/Pricing';
import Billing from './pages/Billing';
import AdminPanel from './pages/AdminPanel';
import { Toaster } from 'react-hot-toast';

const NotFound = () => (
  <div className="h-screen flex flex-col items-center justify-center bg-background text-white">
    <h1 className="text-4xl font-bold mb-4">404 - Page Not Found</h1>
    <Link to="/" className="text-primary hover:underline">Go back home</Link>
  </div>
);

function App() {
  return (
    <Router>
      <Toaster position="bottom-right" toastOptions={{
        style: { background: '#1e1e1e', color: '#fff', border: '1px solid #333' }
      }} />
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/auth" element={<AuthPage />} />
        <Route path="/dashboard" element={<MainLayout><Dashboard /></MainLayout>} />
        <Route path="/dashboard/analytics" element={<MainLayout><Analytics /></MainLayout>} />
        <Route path="/profile" element={<MainLayout><Profile /></MainLayout>} />
        <Route path="/pricing" element={<MainLayout><Pricing /></MainLayout>} />
        <Route path="/billing" element={<MainLayout><Billing /></MainLayout>} />
        <Route path="/admin" element={<MainLayout><AdminPanel /></MainLayout>} />
        <Route path="/contests" element={<MainLayout><ContestList /></MainLayout>} />
        <Route path="/contests/:id" element={<ContestSession />} />
        <Route path="/problems" element={<MainLayout><ProblemList /></MainLayout>} />
        <Route path="/problems/:id" element={<ProblemSolve />} />
        <Route path="/interview/setup" element={<MainLayout><InterviewSetup /></MainLayout>} />
        <Route path="/interview/session" element={<InterviewSession />} />
        <Route path="/interview/report/:id" element={<MainLayout><InterviewReport /></MainLayout>} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  );
}

export default App;
