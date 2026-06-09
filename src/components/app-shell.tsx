'use client';

import { AnimatePresence } from 'framer-motion';
import { useAppStore } from '@/store/app-store';
import { BottomNav } from '@/components/shared/bottom-nav';
import { HomeScreen } from '@/components/screens/home-screen';
import { DigestScreen } from '@/components/screens/digest-screen';
import { WinsScreen } from '@/components/screens/wins-screen';
import { PropertiesScreen } from '@/components/screens/properties-screen';
import { ReviewDetailPanel } from '@/components/panels/review-detail-panel';
import { NotificationPanel } from '@/components/panels/notification-panel';

export function AppShell() {
  const activeScreen = useAppStore((s) => s.activeScreen);
  const setActiveScreen = useAppStore((s) => s.setActiveScreen);

  const renderScreen = () => {
    switch (activeScreen) {
      case 'home':
        return <HomeScreen />;
      case 'digest':
        return <DigestScreen />;
      case 'wins':
        return <WinsScreen />;
      case 'properties':
        return <PropertiesScreen />;
      default:
        return <HomeScreen />;
    }
  };

  return (
    <div className="mobile-frame">
      {/* screen area — takes all remaining space above the nav */}
      <div className="screen-area">
        <AnimatePresence mode="wait">
          <div key={activeScreen} className="h-full flex flex-col">
            {renderScreen()}
          </div>
        </AnimatePresence>
      </div>

      {/* bottom nav — fixed height, part of flex flow */}
      <BottomNav activeTab={activeScreen} onTabChange={setActiveScreen} />

      {/* overlay panels (absolute, z-indexed above everything) */}
      <ReviewDetailPanel />
      <NotificationPanel />
    </div>
  );
}
