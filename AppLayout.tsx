import React, { useState } from 'react';
import { View, StyleSheet,StatusBar } from 'react-native';

// import Header from '.';
import BottomNav, { TabType } from './src/components/BottomNav';

import HomeScreen from './src/components/Home';
import LiveMonitorScreen from './src/components/LiveMonitor';
import ControlScreen from './src/components/Control';
import StatsScreen from './src/components/Stats';
import SettingsScreen from './src/components/Settings';
import AddDeviceFlow from './src/components/AddDevice';
import ViewDetails from "./src/components/ViewDetails"
import AlertsScreen from './src/components/Alert';
import DeviceDetails from "./src/components/DeviceDetails"
import WireLessDeviceAdd from "./src/components/WireLessDeviceAdd"
const AppLayout = () => {
  const [activeTab, setActiveTab] = useState<TabType>('home');
  const [overlayScreen, setOverlayScreen] = useState<
    null | 'details' | 'addDevice' | 'alerts' | 'deviceDetails'
  >(null);
  const [selectedDevice, setSelectedDevice] = useState<string | null>(null);

  // ✅ Open DeviceDetails with the selected item
  const openDeviceDetails = (itemName: string) => {
    setSelectedDevice(itemName);       // store selected device
    setOverlayScreen('deviceDetails'); // open overlay
  };

const goHome = () => {
  setOverlayScreen(null);   // close overlay
  setActiveTab('home');     // go to home tab
};

console.log("active tab",activeTab)

  const renderScreen = () => {
       // 🔴 Overlay screens (NOT part of BottomNav)
    if (overlayScreen === 'details') {
      return <ViewDetails onBack={() => setOverlayScreen(null)} 
      //  openDeviceDetails={() => setOverlayScreen('deviceDetails')} 
       openDeviceDetails={openDeviceDetails}
         goHome={goHome} 
      />;
    }

    if (overlayScreen === 'addDevice') {
      return <WireLessDeviceAdd onBack={() => setOverlayScreen(null)} 
        goHome={goHome} 
      />;
    }

    if (overlayScreen === 'alerts') {
      return <AlertsScreen onBack={() => setOverlayScreen(null)} 
        goHome={goHome} 
      />;
    }

    if (overlayScreen === 'deviceDetails') {
      return (
        <DeviceDetails
          deviceName={selectedDevice}           // pass selected device
          onBack={() => setOverlayScreen('details')} // go back to details overlay
           goHome={goHome} 
        />
      );
    }
    switch (activeTab) {
      case 'home':
        return <HomeScreen 
        openDetails={() => setOverlayScreen('details')}
        goToControl={() => setActiveTab('live')}
        goToControlPage={()=>setActiveTab('control')}
        openAlert={() => setOverlayScreen('alerts')} 
        goHome={goHome} 
         />;
      case 'live':
        return <LiveMonitorScreen 
         openAlert={() => setOverlayScreen('alerts')} 
           goHome={goHome} 
        />;
      case 'control':
        return <ControlScreen 
        openAddDevice={() => setOverlayScreen('addDevice')}
        openAlert={() => setOverlayScreen('alerts')} 
          goHome={goHome} 
        />;
      case 'stats':
        return <StatsScreen 
         openAlert={() => setOverlayScreen('alerts')} 
           goHome={goHome} 
        />;
      case 'settings':
        return <SettingsScreen 
         openAlert={() => setOverlayScreen('alerts')}
           goHome={goHome}  
        />;
      default:
        return <HomeScreen 
        openDetails={() => setOverlayScreen('details')}
        goToControl={() => setActiveTab('live')}
        goToControlPage={()=>setActiveTab('control')} 
       openAlert={() => setOverlayScreen('alerts')} 
         goHome={goHome} 
          />
    }
  };

  return (
    <View style={styles.container}>
          <StatusBar barStyle="dark-content" backgroundColor="#F5F7FA" />
      {/* <Header
        title="Energy Monitor"
        subtitle="Main Office - Downtown"
      /> */}

      <View style={styles.content}>
        {renderScreen()}
      </View>

   {!overlayScreen && (
        <BottomNav
          activeTab={activeTab}
          onTabPress={setActiveTab}
        />
      )}
      {/* <BottomNav
        activeTab={activeTab}
        onTabPress={setActiveTab}
      /> */}
    </View>
  );
};

export default AppLayout;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
  },
});
