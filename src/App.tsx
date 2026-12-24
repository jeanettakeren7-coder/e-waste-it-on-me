import { ErrorBoundary } from './components/ErrorBoundary';
import { Layout } from './components/Layout';
import { EwasteProvider, useEwaste } from './context/EwasteContext';
import { AuditPage } from './pages/AuditPage';
import { ColabBackendPage } from './pages/ColabBackendPage';
import { DropoffPage } from './pages/DropoffPage';
import { FacilityPage } from './pages/FacilityPage';
import { FigmaUiKitPage } from './pages/FigmaUiKitPage';
import { OverviewPage } from './pages/OverviewPage';
import { ReportsPage } from './pages/ReportsPage';
import { RewardPage } from './pages/RewardPage';
import { SchemaPage } from './pages/SchemaPage';
import { SetorPage } from './pages/SetorPage';
import { TrackingPage } from './pages/TrackingPage';
import { TransportPage } from './pages/TransportPage';

function AppRoutes() {
  const { activePage } = useEwaste();
  switch (activePage) {
    case 'dashboard':
      return <OverviewPage />;
    case 'setor':
      return <SetorPage />;
    case 'tracking':
      return <TrackingPage />;
    case 'dropoff':
      return <DropoffPage />;
    case 'transport':
      return <TransportPage />;
    case 'facility':
      return <FacilityPage />;
    case 'audit':
      return <AuditPage />;
    case 'reward':
      return <RewardPage />;
    case 'reports':
      return <ReportsPage />;
    case 'schema':
      return <SchemaPage />;
    case 'colab':
      return <ColabBackendPage />;
    case 'figma':
      return <FigmaUiKitPage />;
    default:
      return <OverviewPage />;
  }
}

export default function App() {
  return (
    <ErrorBoundary>
      <EwasteProvider>
        <Layout>
          <AppRoutes />
        </Layout>
      </EwasteProvider>
    </ErrorBoundary>
  );
}
