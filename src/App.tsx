import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { WebGISMap } from './components/Map/WebGISMap';
import { TopSearchBar } from './components/Navigation/TopSearchBar';
import { LeftSidebar } from './components/Navigation/LeftSidebar';
import { FloatingStats } from './components/Navigation/FloatingStats';
import { BottomAssetCard } from './components/Cards/BottomAssetCard';
import { AssetDetailModal } from './components/Cards/AssetDetailModal';
import { AssetListView } from './components/Cards/AssetListView';
import { AssetCRUDModal } from './components/Admin/AssetCRUDModal';
import { KNAManagementView } from './components/Admin/KNAManagementView';
import { KNACRUDModal } from './components/Admin/KNACRUDModal';
import { SubmissionManagement } from './components/Admin/SubmissionManagement';
import { SubmissionModal } from './components/User/SubmissionModal';
import { MaintenanceModal } from './components/User/MaintenanceModal';
import { ToastContainer } from './components/Common/Toast';

const MainLayout: React.FC = () => {
  const { activeTab } = useApp();

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-slate-950">
      {/* 1. Fullscreen Interactive Map Canvas */}
      <WebGISMap />

      {/* 2. Floating Top Search & Filter Bar (Matching Reference Image) */}
      <TopSearchBar />

      {/* 3. Floating 3 Stat Pills (Matching Reference Image) */}
      {activeTab === 'map' && <FloatingStats />}

      {/* 4. Floating Left Vertical Glass Navbar */}
      <LeftSidebar />

      {/* 5. Floating Bottom Asset Preview Card (Matching Reference Image) */}
      {activeTab === 'map' && <BottomAssetCard />}

      {/* 6. Overlay Views for Other Tabs */}
      {activeTab === 'list' && <AssetListView />}
      {activeTab === 'kna' && <KNAManagementView />}
      {activeTab === 'submissions' && <SubmissionManagement />}

      {/* 7. Modals & Dialogs */}
      <AssetDetailModal />
      <AssetCRUDModal />
      <KNACRUDModal />
      <SubmissionModal />
      <MaintenanceModal />

      {/* 8. Toast Notifications */}
      <ToastContainer />
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <MainLayout />
    </AppProvider>
  );
}
