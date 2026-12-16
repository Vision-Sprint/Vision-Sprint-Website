import { lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import './App.css'

const DiscussProject = lazy(() => import('./pages/DiscussProject'));
const DiscoveryCall = lazy(() => import('./pages/DiscoveryCall'));
const Crm = lazy(() => import('./pages/Crm'));
const ServicesPage = lazy(() => import('./pages/Services'));
const ServiceDetail = lazy(() => import('./pages/ServiceDetail'));
const Blog = lazy(() => import('./pages/Blog'));
const BlogPost = lazy(() => import('./pages/BlogPost'));

function App() {
  return (
    <Router>
      <Suspense fallback={null}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/services/:slug" element={<ServiceDetail />} />
          <Route path="/discuss-project" element={<DiscussProject />} />
          <Route path="/discuss-a-project" element={<DiscussProject />} />
          <Route path="/contact" element={<DiscussProject />} />
          <Route path="/crm" element={<Crm />} />
          <Route path="/discovery-call" element={<DiscoveryCall />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:slug" element={<BlogPost />} />
        </Routes>
      </Suspense>
    </Router>
  );
}

export default App;
