import { lazy } from 'react';
import { createBrowserRouter } from 'react-router-dom';
import { Layout } from './components/layout/Layout';

const Home = lazy(() => import('./pages/Home'));
const Models = lazy(() => import('./pages/Models'));
const ModelDetail = lazy(() => import('./pages/ModelDetail'));
const Showroom = lazy(() => import('./pages/Showroom'));
const Vans = lazy(() => import('./pages/Vans'));
const TestDrive = lazy(() => import('./pages/TestDrive'));
const Services = lazy(() => import('./pages/Services'));
const ServiceBook = lazy(() => import('./pages/ServiceBook'));
const Parts = lazy(() => import('./pages/Parts'));
const Finance = lazy(() => import('./pages/Finance'));
const TradeIn = lazy(() => import('./pages/TradeIn'));
const About = lazy(() => import('./pages/About'));
const Weststar = lazy(() => import('./pages/Weststar'));
const Gallery = lazy(() => import('./pages/Gallery'));
const Visit = lazy(() => import('./pages/Visit'));
const Contact = lazy(() => import('./pages/Contact'));
const Faq = lazy(() => import('./pages/Faq'));
const Sources = lazy(() => import('./pages/Sources'));
const Privacy = lazy(() => import('./pages/Privacy'));
const Terms = lazy(() => import('./pages/Terms'));
const NotFound = lazy(() => import('./pages/NotFound'));

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: 'models', element: <Models /> },
      { path: 'models/:slug', element: <ModelDetail /> },
      { path: 'showroom', element: <Showroom /> },
      { path: 'vans', element: <Vans /> },
      { path: 'test-drive', element: <TestDrive /> },
      { path: 'services', element: <Services /> },
      { path: 'services/book', element: <ServiceBook /> },
      { path: 'parts', element: <Parts /> },
      { path: 'finance', element: <Finance /> },
      { path: 'trade-in', element: <TradeIn /> },
      { path: 'about', element: <About /> },
      { path: 'weststar', element: <Weststar /> },
      { path: 'gallery', element: <Gallery /> },
      { path: 'visit', element: <Visit /> },
      { path: 'contact', element: <Contact /> },
      { path: 'faq', element: <Faq /> },
      { path: 'sources', element: <Sources /> },
      { path: 'privacy', element: <Privacy /> },
      { path: 'terms', element: <Terms /> },
      { path: '*', element: <NotFound /> },
    ],
  },
]);
