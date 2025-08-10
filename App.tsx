import { useState, useEffect } from "react";
import { WelcomeScreen } from "./components/WelcomeScreen";
import { ProfileSetup } from "./components/ProfileSetup";
import { PreferenceAnalysis } from "./components/PreferenceAnalysis";
import { MapView } from "./components/MapView";
import { StoreDetail } from "./components/StoreDetail";
import { FavoritesScreen } from "./components/FavoritesScreen";
import { AccountScreen } from "./components/AccountScreen";
import { PushNotificationScreen } from "./components/PushNotificationScreen";
import { BottomNavigation } from "./components/BottomNavigation";

const mockNotificationStore = {
  id: 1,
  name: "京都伝統工芸館",
  description: "伝統的な京都の工芸品を取り扱う老舗店舗",
  image:
    "https://images.unsplash.com/photo-1528164344705-47542687000d?w=400&h=300&fit=crop",
  tags: ["伝統工芸", "手作り", "京都"],
  matchPercentage: 95,
  distance: "0.2km",
  address: "京都市東山区清水1-294",
  hours: "9:00-18:00",
};

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<
    "welcome" | "profile" | "preference" | "main"
  >("welcome");
  const [currentTab, setCurrentTab] = useState<
    "home" | "favorites" | "account"
  >("home");
  const [currentMainScreen, setCurrentMainScreen] = useState<
    "map" | "store"
  >("map");
  const [userMode, setUserMode] = useState<
    "guest" | "account" | null
  >(null);
  const [userProfile, setUserProfile] = useState<any>(null);
  const [selectedStore, setSelectedStore] = useState<any>(null);
  const [showNotification, setShowNotification] =
    useState(false);

  // Simulate push notification after a delay
  useEffect(() => {
    if (currentScreen === "main" && currentTab === "home") {
      const timer = setTimeout(() => {
        setShowNotification(true);
      }, 5000); // Show notification after 5 seconds

      return () => clearTimeout(timer);
    }
  }, [currentScreen, currentTab]);

  const handleModeSelect = (mode: "guest" | "account") => {
    setUserMode(mode);
    setCurrentScreen("profile");
  };

  const handleProfileComplete = (profile: any) => {
    setUserProfile(profile);
    setCurrentScreen("preference");
  };

  const handlePreferenceComplete = () => {
    setCurrentScreen("main");
  };

  const handleStoreSelect = (store: any) => {
    setSelectedStore(store);
    setCurrentMainScreen("store");
  };

  const handleBackToMap = () => {
    setCurrentMainScreen("map");
  };

  const handleTabChange = (
    tab: "home" | "favorites" | "account",
  ) => {
    setCurrentTab(tab);
    if (tab === "home") {
      setCurrentMainScreen("map");
    }
  };

  const handleEditProfile = () => {
    setCurrentScreen("preference");
  };

  const handleLogout = () => {
    setCurrentScreen("welcome");
    setUserMode(null);
    setUserProfile(null);
    setCurrentTab("home");
    setCurrentMainScreen("map");
  };

  const handleNotificationNavigate = () => {
    setShowNotification(false);
    // In a real app, this would open navigation app
    window.open(
      `https://maps.google.com/?q=${encodeURIComponent(mockNotificationStore.address)}`,
      "_blank",
    );
  };

  const handleNotificationViewDetails = () => {
    setShowNotification(false);
    setSelectedStore(mockNotificationStore);
    setCurrentMainScreen("store");
    setCurrentTab("home");
  };

  const handleNotificationDismiss = () => {
    setShowNotification(false);
    // In a real app, this would add to favorites
  };

  const showBottomNav = currentScreen === "main";

  return (
    <div className="min-h-screen bg-background">
      {currentScreen === "welcome" && (
        <WelcomeScreen onModeSelect={handleModeSelect} />
      )}

      {currentScreen === "profile" && (
        <ProfileSetup
          mode={userMode!}
          onComplete={handleProfileComplete}
          onBack={() => setCurrentScreen("welcome")}
        />
      )}

      {currentScreen === "preference" && (
        <PreferenceAnalysis
          userProfile={userProfile}
          onComplete={handlePreferenceComplete}
          onBack={() => setCurrentScreen("profile")}
        />
      )}

      {currentScreen === "main" && (
        <>
          {currentTab === "home" && (
            <>
              {currentMainScreen === "map" && (
                <MapView
                  userProfile={userProfile}
                  onStoreSelect={handleStoreSelect}
                />
              )}
              {currentMainScreen === "store" &&
                selectedStore && (
                  <StoreDetail
                    store={selectedStore}
                    onBack={handleBackToMap}
                  />
                )}
            </>
          )}

          {currentTab === "favorites" && (
            <FavoritesScreen
              onStoreSelect={handleStoreSelect}
            />
          )}

          {currentTab === "account" && (
            <AccountScreen
              userProfile={userProfile}
              userMode={userMode!}
              onEditProfile={handleEditProfile}
              onLogout={handleLogout}
            />
          )}
        </>
      )}

      {/* Bottom Navigation */}
      {showBottomNav && (
        <BottomNavigation
          currentTab={currentTab}
          onTabChange={handleTabChange}
        />
      )}

      {/* Push Notification Modal */}
      {showNotification && (
        <PushNotificationScreen
          store={mockNotificationStore}
          onClose={() => setShowNotification(false)}
          onNavigate={handleNotificationNavigate}
          onViewDetails={handleNotificationViewDetails}
          onDismiss={handleNotificationDismiss}
        />
      )}
    </div>
  );
}