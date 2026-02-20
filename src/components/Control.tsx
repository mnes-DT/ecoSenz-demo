import React, { useState,useEffect,useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  Switch,Image
} from 'react-native';
import Header from './Header';
import Slider from '@react-native-community/slider';
import ControlData from "./data/ControlData.json"
import {
  accumulateRoomEnergy,
  DeviceEnergyData,
} from './utils/energyAccumulator';
import Power from "../assets/svg/powerOn.svg"

import ac_jb_main from "./data/device_graph/ac_jb_main.json"
import Ac_outdoor_1 from "./data/device_graph/Ac_outdoor_1.json"
import Ac_outdoor_2 from "./data/device_graph/Ac_outdoor_2.json"
import conference_room from "./data/device_graph/conference_room.json"
import controls_people_bay from "./data/device_graph/controls_people_bay.json"
import lights_jb from "./data/device_graph/lights_jb.json"
import mep_people_bay from "./data/device_graph/mep_people_bay.json"
import reception_ac from "./data/device_graph/reception_ac.json"
import pantry_2 from "./data/device_graph/pantry_2.json"
import sales_people_bay from "./data/device_graph/sales_people_bay.json"
import server_room_ac_2 from "./data/device_graph/server_room_ac_2.json"
import scm_people_bay from "./data/device_graph/scm_people_bay.json"
import  server_room_ac_1 from  "./data/device_graph/server_room_ac_1.json"
import  under_stairs from "./data/device_graph/under_stairs.json"
import ups_jb from "./data/device_graph/ups_jb.json"
import getTotalEnergy from "./utils/getTotalEnergy"
import { rooms } from "../components/data/roomsData/rooms"
import {Light,Dark} from "../styles/colors"
import {useTheme } from "../components/theme/ThemeContext"
import AsyncStorage from '@react-native-async-storage/async-storage';


// Treat all timestamps as TODAY
const normalizeToToday = (data: any[]) => {
  const today = new Date();

  return data.map((item) => {
    const original = new Date(item.time);
    const updated = new Date(today);

    updated.setHours(
      original.getHours(),
      original.getMinutes(),
      0,
      0
    );

    return {
      ...item,
      time: updated,
    };
  });
};

// Filter only till current time
const filterTillNow = (data: any[]) => {
  const now = new Date();
  return data.filter((item) => new Date(item.time) <= now);
};


// Calculate total energy for a single device
const getDeviceEnergyTillNow = (deviceData: any[]) => {
  if (!Array.isArray(deviceData) || deviceData.length === 0) {
    console.log("No device data");
    return 0;
  }

  const now = new Date();

  let total = 0;

  deviceData.forEach((item) => {
    const original = new Date(item.timeStamp);

    const todayVersion = new Date();
    todayVersion.setHours(
      original.getHours(),
      original.getMinutes(),
      0,
      0
    );

    if (todayVersion <= now) {
      total += Number(item.activeEnergy || 0);
    }
  });

  return Number(total.toFixed(4));
};

const EnergyManagementApp = ({openAddDevice,openAlert, goHome}) => {
 const { theme, toggleTheme } = useTheme(); // 'light' | 'dark'
   const colors = theme === 'dark' ? Dark : Light;
    

  const [devices, setDevices] = useState(ControlData.devices);



  const toggleDevice = (id) => {
    setDevices(devices.map(d => 
      d.id === id ? { ...d, enabled: !d.enabled } : d
    ));
  };

  const updateTemperature = (id, temp) => {
    setDevices(devices.map(d => 
      d.id === id ? { ...d, temperature: temp } : d
    ));
  };

  const updateBrightness = (id, brightness) => {
    setDevices(devices.map(d => 
      d.id === id ? { ...d, brightness } : d
    ));
  };



      const [refreshTick, setRefreshTick] = useState(0);
      const [roomsState, setRoomsState] = useState(rooms);

  
    /* -------------------- AUTO REFRESH EVERY 15 MIN -------------------- */
  
    useEffect(() => {
      const interval = setInterval(() => {
        setRefreshTick((prev) => prev + 1);
      }, 15 * 60 * 1000); // 15 minutes
  
      return () => clearInterval(interval);
    }, []);


  
const deviceDataSources = {
  ac_jb_main,
  Ac_outdoor_1,
  Ac_outdoor_2,
  conference_room,
  controls_people_bay,
  lights_jb,
  mep_people_bay,
  reception_ac,
  pantry_2,
  sales_people_bay,
  server_room_ac_1,
  server_room_ac_2,
  scm_people_bay,
  under_stairs,
  ups_jb,
};


const getRoomEnergyTillNow = (data: any[]) => {
   if (!data?.length) return 0;

  const normalized = normalizeToToday(
    data.map(d => ({
      time: d.timeStamp,
      activeEnergy: d.activeEnergy
    }))
  );

  const now = new Date();

  return normalized
    .filter(d => new Date(d.time) <= now)
    .reduce((sum, d) => sum + d.activeEnergy, 0);
};

const roomTotals = useMemo(() => {
  const totals: Record<string, number> = {};

  rooms.forEach((room) => {
    const deviceArray =
      deviceDataSources[room.key]?.[room.key] || [];

    totals[room.key] =
      getDeviceEnergyTillNow(deviceArray);
  });


  return totals;
}, [refreshTick]);

 
const overallEnergy = useMemo(() => {
  if (!roomTotals) return 0;

  const total = Object.values(roomTotals).reduce(
    (sum, value) => sum + Number(value || 0),
    0
  );

  return Number(total.toFixed(2));
}, [roomTotals,refreshTick]);



// const toggleRoom = (key: string) => {
//   setRoomsState(prev =>
//     prev.map(r =>
//       r.key === key ? { ...r, enabled: !r.enabled } : r
//     )
//   );
// };
const checkStorage = async () => {
  const data = await AsyncStorage.getItem('ROOMS_STATE');
 
};
useEffect(() => {
  checkStorage();

}, [roomsState]);


const getStoredRooms = async () => {
  try {
    const storedData = await AsyncStorage.getItem('ROOMS_STATE');
    console.log(storedData)
    if (storedData !== null) {
      const parsedData = JSON.parse(storedData);
      console.log("Parsed Data:", parsedData);

      // Set to state
      setRoomsState(parsedData);
    } else {
      console.log("No data found");
    }
  } catch (error) {
    console.log("Error reading data", error);
  }
};


const toggleRoom = async (key: string) => {
  const updatedRooms = roomsState.map(r => {
    if (r.key === key) {
      const isTurningOff = r.enabled === true;

      return {
        ...r,
        enabled: !r.enabled,
        offTime: isTurningOff ? new Date().toISOString() : null,
      };
    }
    return r;
  });

  setRoomsState(updatedRooms);

  try {
    await AsyncStorage.setItem('ROOMS_STATE', JSON.stringify(updatedRooms));
  } catch (error) {
    console.log('Error saving room state', error);
  }
};

useEffect(() => {
  const loadRooms = async () => {
    try {
      const storedRooms = await AsyncStorage.getItem('ROOMS_STATE');
      if (storedRooms) {
        setRoomsState(JSON.parse(storedRooms));
      }
    } catch (error) {
      console.log('Error loading room state', error);
    }
  };

  loadRooms();
}, []);


const updateRoomTemperature = (key: string, temp: number) => {
  setRoomsState(prev =>
    prev.map(r =>
      r.key === key ? { ...r, temperature: temp } : r
    )
  );
};

const updateRoomBrightness = (key: string, brightness: number) => {
  setRoomsState(prev =>
    prev.map(r =>
      r.key === key ? { ...r, brightness } : r
    )
  );
};

  const activeDevices = useMemo(() => {
  return roomsState.filter(room => room.enabled).length;
}, [roomsState]);


  return (
     <SafeAreaView style={[styles.container,{backgroundColor:colors.background}]}>
         <Header 
        title="Control Device" 
        subtitle=""
         openAlert={openAlert}
          goHome={goHome} 
      />
     <ScrollView 
           style={styles.scrollView}
           showsVerticalScrollIndicator={false}
           
         >
      {/* Active Devices Card */}
      <View style={[styles.activeCard,{backgroundColor:colors.cardBackground}]}>
        <View style={styles.activeHeader}>
          <Text style={styles.activeLabel}>Active Devices</Text>
          <Text style={styles.powerIcon}><Power  width={24} height={24}/></Text>
        </View>
        <Text style={styles.activeCount}>{activeDevices}/{devices.length}</Text>
        <Text style={styles.totalPower}>Total Power: {overallEnergy.toFixed(2)} kW</Text>
      </View>

      {/* Quick Actions */}
      <Text style={[styles.sectionTitle,{color:colors.homePageSmallCardsText}]}>Quick Actions</Text>
      <View style={styles.quickActions}>
        <TouchableOpacity style={styles.actionButton}>
          <Text style={styles.actionButtonText}>Energy Saver Mode</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.actionButton, styles.actionButtonSecondary]}>
          <Text style={styles.actionButtonTextSecondary}>Turn Off Non-Essential</Text>
        </TouchableOpacity>
      </View>

      {/* Add New Device Button */}
      <TouchableOpacity style={[styles.addDeviceButton,{backgroundColor:colors.cardBackground}]} onPress={openAddDevice}>
        <Text style={styles.addDeviceText}>+ Add New Device</Text>
      </TouchableOpacity>

      {/* All Devices */}
      <Text style={[styles.sectionTitle,{color:colors.homePageSmallCardsText}]}>All Devices</Text>

{roomsState.map((room) => (
  <View key={room.key} style={[styles.deviceCard,{backgroundColor:colors.homePageSmallCardsBackground}]}>
    <View style={styles.deviceHeader}>
      <View style={styles.deviceInfo}>
        {/* <Text style={styles.deviceIcon}> */}
          <Image source={{uri:room.icon}} style={styles.deviceIcon}/>
          {/* </Text> */}
        <View style={styles.deviceText}>
          <Text style={[styles.deviceName,{color:colors.homePageSmallCardsText}]}>{room.name}</Text>
          <Text style={styles.deviceLocation}>{room.room}</Text>
          <Text style={styles.deviceMeta}>
            {roomTotals[room.key]?.toFixed(2)} kWh
          </Text>
        </View>
      </View>
      <Switch
        value={room.enabled}
        onValueChange={() => toggleRoom(room.key)}
        trackColor={{ false: "#d1d5db", true: "#86efac" }}
        thumbColor={room.enabled ? "#22c55e" : "#f4f4f5"}
      />
    </View>

    {/* Temperature Control */}
    {room.type === "Climate" && room.enabled && (
      <View style={styles.controlSection}>
        <View style={styles.controlHeader}>
          <Text style={styles.controlLabel}>Temperature</Text>
          <Text style={styles.controlValue}>{room.temperature}°C</Text>
        </View>
        <Slider
          style={styles.slider}
          minimumValue={16}
          maximumValue={30}
          value={room.temperature}
          onValueChange={(val) =>
            updateRoomTemperature(room.key, Math.round(val))
          }
          minimumTrackTintColor={colors.controlProgres1}
          maximumTrackTintColor={colors.controlProgres2}
          thumbTintColor={colors.controlProgres3}
         
        />
      </View>
    )}

    {/* Brightness Control */}
    {room.type === "Lighting" && room.enabled && (
      <View style={styles.controlSection}>
        <View style={styles.controlHeader}>
          <Text style={styles.controlLabel}>Brightness</Text>
          <Text style={styles.controlValue}>{room.brightness}%</Text>
        </View>
        <Slider
          style={styles.slider}
          minimumValue={0}
          maximumValue={100}
          value={room.brightness}
          onValueChange={(val) =>
            updateRoomBrightness(room.key, Math.round(val))
          }
          minimumTrackTintColor="#1e293b"
          maximumTrackTintColor="#e2e8f0"
          thumbTintColor="#ffffff"
        />
      </View>
    )}
  </View>
))}


    </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
   
  },
   scrollView: {
    flex: 1,
    paddingHorizontal: 16,
    marginTop:5
  },
  activeCard: {
    // backgroundColor: '#22c55e',
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
  },
  activeHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  activeLabel: {
    color: '#fff',
    fontSize: 14,
    opacity: 0.9,
  },
  powerIcon: {
    color: '#fff',
    fontSize: 20,
  },
  activeCount: {
    color: '#fff',
    fontSize: 36,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  totalPower: {
    color: '#fff',
    fontSize: 14,
    opacity: 0.9,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1e293b',
    marginBottom: 12,
    marginTop: 8,
  },
  quickActions: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 16,
  },
  actionButton: {
    flex: 1,
    backgroundColor: '#f0fdf4',
    padding: 14,
    borderRadius: 8,
    alignItems: 'center',
  },
  actionButtonSecondary: {
    backgroundColor: '#fef2f2',
  },
  actionButtonText: {
    color: '#16a34a',
    fontSize: 13,
    fontWeight: '500',
  },
  actionButtonTextSecondary: {
    color: '#dc2626',
    fontSize: 13,
    fontWeight: '500',
  },
  addDeviceButton: {
    backgroundColor: '#22c55e',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 20,
  },
  addDeviceText: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '600',
  },
  deviceCard: {
    // backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  deviceHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  deviceInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  deviceIcon: {
    // fontSize: 24,
    marginRight: 12,
    width:42,
    height:42,
    objectFit:'cover',
    
  },
  deviceText: {
    flex: 1,
  },
  deviceName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1e293b',
    marginBottom: 2,
  },
  deviceLocation: {
    fontSize: 13,
    color: '#64748b',
    marginBottom: 2,
  },
  deviceMeta: {
    fontSize: 13,
    color: '#94a3b8',
  },
  controlSection: {
    marginTop: 16,
  },
  controlHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  controlLabel: {
    fontSize: 13,
    color: '#64748b',
  },
  controlValue: {
    fontSize: 13,
    color: '#1e293b',
    fontWeight: '600',
  },
  slider: {
    width: '100%',
    // height: 40,
  },
});

export default EnergyManagementApp;