import { lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import './App.css'

const DiscussProject = lazy(() => import('./pages/DiscussProject'));
const DiscoveryCall = lazy(() => import('./pages/DiscoveryCall'));
const Crm = lazy(() => import('./pages/Crm'));
const ServicesPage = lazy(() => import('./pages/Services'));
const ServiceDetail = lazy(() => import('./pages/ServiceDetail'));

function App() {
  return (
    <Router>
      <Suspense fallback={null}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/services/:slug" element={<ServiceDetail />} />
          <Route path="/discuss-project" element={<DiscussProject />} />
          <Route path="/contact" element={<DiscussProject />} />
          <Route path="/crm" element={<Crm />} />
          <Route path="/discovery-call" element={<DiscoveryCall />} />
        </Routes>
      </Suspense>
    </Router>
  );
}

export default App;
