import React,{useState,useEffect,useMemo,useCallback} from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  Dimensions,RefreshControl,Image
} from 'react-native';
import { BarChart } from 'react-native-chart-kit';
import Header from './Header';
import {
  accumulateRoomEnergy,
  DeviceEnergyData,
} from './utils/energyAccumulator';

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
import energyDataJson from './data/energyData.json';

import {Light,Dark} from "../styles/colors"
import {useTheme } from "../components/theme/ThemeContext"
import { rooms } from "../components/data/roomsData/rooms"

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
const roomNameMap: Record<string, string> = {
  "HAVAC System": "HVAC",
  "Data Center": "Data Center",
  "Utility": "Utility",
  "Conference Room": "Conference",
  "Lightning": "Lighting",
  "Cafeteria": "Cafeteria",
};

const averageUsage: Record<string, number> = {
  HVAC: 50,
  Utility: 20,
  Lighting: 5,
  "Data Center": 10,
  Cafeteria: 3,
  Conference: 1,
};

const DepartmentComparisonScreen = ({onBack,openDeviceDetails, goHome}) => {

   const { theme, toggleTheme } = useTheme(); // 'light' | 'dark'
       const colors = theme === 'dark' ? Dark : Light;
  
      const [refreshTick, setRefreshTick] = useState(0);
        const [refreshing, setRefreshing] = useState(false);
  
    /* -------------------- AUTO REFRESH EVERY 15 MIN -------------------- */
  
    
      const onRefresh = useCallback(() => {
      setRefreshing(true);
    
      // ✅ Here you can re-fetch your data or trigger a state update
      setTimeout(() => {
    
    
        setRefreshTick(prev => prev + 1); // trigger memo updates if needed
        setRefreshing(false);
      }, 1000); // 1 second delay for demo
    }, []);

    useEffect(() => {
      const interval = setInterval(() => {
        setRefreshTick((prev) => prev + 1);
      }, 15 * 60 * 1000); // 15 minutes
  
      return () => clearInterval(interval);
    }, []);
 
      
    const Main_Electrical = useMemo(() => ({
      Hvac_panel:ac_jb_main.ac_jb_main,
      Office_lighting:lights_jb.lights_jb,
      Computers_UPS_backup_system:ups_jb.ups_jb
      // controls_people_bay:controls_people_bay.controls_people_bay,
      // mep_people_bay:mep_people_bay.mep_people_bay,
      // Ac_outdoor_1:Ac_outdoor_1.Ac_outdoor_1,
      // Ac_outdoor_2:Ac_outdoor_2.Ac_outdoor_2,
      // reception_ac:reception_ac.reception_ac,
      // sales_people_bay:sales_people_bay.sales_people_bay,
      // scm_people_bay:scm_people_bay.scm_people_bay
    }), []);


    const IT= useMemo(() => ({
        Server_Room_Primary_HVAC:server_room_ac_1.server_room_ac_1,
        Server_Room_Redundant_HVAC:server_room_ac_2.server_room_ac_2
     }), []);
    
    const Lobby_and_Entry = useMemo(() => ({
      Service_Area:under_stairs.under_stairs,
      Lobby_HVAC:reception_ac.reception_ac,
     }), []);
     
      const Meeting_Spaces = useMemo(() => ({
        Conference_Room:conference_room.conference_room
     }), []);

       const Work_Area = useMemo(() => ({
        Engineering_Department:controls_people_bay.controls_people_bay,
        MEP_Department:mep_people_bay.mep_people_bay,
        Sales_Department:sales_people_bay.sales_people_bay,
        Supply_Department:scm_people_bay.scm_people_bay
     }), []);

      const Breakroom = useMemo(() => ({
        Breakroom :pantry_2.pantry_2
     }), [])

        const Utility = useMemo(() => ({
        Condenser_Unit_1 : Ac_outdoor_1.Ac_outdoor_1,
        Condenser_Unit_2: Ac_outdoor_2.Ac_outdoor_2
     }), [])


      const Main_Electrical_Room_Graph_Data = useMemo(() => {
      return accumulateRoomEnergy(Main_Electrical);
    }, [Main_Electrical]);

      const IT_Room_Graph_Data = useMemo(() => {
      return accumulateRoomEnergy(IT);
    }, [IT]);

      const Lobby_and_Entry_Graph_Data = useMemo(() => {
      return accumulateRoomEnergy(Lobby_and_Entry);
    }, [Lobby_and_Entry]);

        const Meeting_Spaces_Graph_Data = useMemo(() => {
      return accumulateRoomEnergy(Meeting_Spaces);
    }, [Meeting_Spaces]);

      const Work_Area_Graph_Data = useMemo(() => {
      return accumulateRoomEnergy(Work_Area);
    }, [Work_Area]);
    
    const Breakroom_Graph_Data = useMemo(() => {
      return accumulateRoomEnergy(Breakroom);
    }, [Breakroom]);

      const utilityRoomGraphData = useMemo(() => {
      return accumulateRoomEnergy(Utility);
    }, [Utility]);

 

 

   const totalGraphData = useMemo(() => {
    const combined = accumulateRoomEnergy({
      ...Main_Electrical,
      ...IT,
      ...Lobby_and_Entry,
      ...Meeting_Spaces,
      ...Work_Area,
      ...Breakroom,
      ...Utility

    });

    const normalized = normalizeToToday(combined);
    const filtered = filterTillNow(normalized);

     return filtered;
  }, [Main_Electrical, IT, Lobby_and_Entry, Meeting_Spaces,Work_Area,Breakroom,Utility,refreshTick]);
   
  
     /* -------------------- REAL TIME TOTAL -------------------- */
  
    const grandTotalEnergy = useMemo(() => {
      return getTotalEnergy(totalGraphData);
    }, [totalGraphData]);
  
    /* -------------------- CURRENT INTERVAL VALUE -------------------- */
  
    const currentIntervalValue = useMemo(() => {
      if (!totalGraphData.length) return 0;
      return totalGraphData[totalGraphData.length - 1].totalEnergy;
    }, [totalGraphData]);
  
 
  
  
const roomTotals = useMemo(() => {

  const processRoom = (data: any[]) => {
    const normalized = normalizeToToday(data);
    const filtered = filterTillNow(normalized);
    return getTotalEnergy(filtered);
  };

  return {
    "Main Electrical": processRoom(Main_Electrical_Room_Graph_Data),
    "IT": processRoom(IT_Room_Graph_Data),
    "Lobby & Entry": processRoom(Lobby_and_Entry_Graph_Data),
    Utility: processRoom(utilityRoomGraphData),
    "Meeting Spaces": processRoom(Meeting_Spaces_Graph_Data),
    "Work Area": processRoom(Work_Area_Graph_Data),
    Breakroom: processRoom(Breakroom_Graph_Data),
  };

}, [
  Main_Electrical_Room_Graph_Data,
  IT_Room_Graph_Data,
  Lobby_and_Entry_Graph_Data,
  utilityRoomGraphData,
  Meeting_Spaces_Graph_Data,
  Work_Area_Graph_Data,
  Breakroom_Graph_Data,
  refreshTick
]);



  const highestRoom = useMemo(() => {
    const entries = Object.entries(roomTotals);
  
    if (!entries.length) return null;
  
    return entries.reduce((max, current) =>
      current[1] > max[1] ? current : max
    );
  }, [roomTotals]);
  
  const highUsageAlert = useMemo(() => {
    if (!highestRoom || grandTotalEnergy === 0) return null;
  
    const [roomName, roomEnergy] = highestRoom;
  
    const contribution =
      ((roomEnergy / grandTotalEnergy) * 100).toFixed(0);
  
    return {
      roomName,
      contribution,
    };
  }, [highestRoom, grandTotalEnergy]);
  
  
  
   const target =200;
  const used = grandTotalEnergy;
  
  // calculate hbelow % daily target progress
  const belowPercentage =
    used < target
      ? (((target - used) / target) * 100).toFixed(0)
      : 0;
  
  // calculate peak hours 
  const peakHour = useMemo(() => {
    if (!totalGraphData.length) return null;
  
    return totalGraphData.reduce((max, current) =>
      current.totalEnergy > max.totalEnergy ? current : max
    );
  }, [totalGraphData]);
  
  // format time for peak hours
  const formattedPeakHour = useMemo(() => {
    if (!peakHour) return null;
  
    const date = new Date(peakHour.time);
  
    const start = date.toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    });
  
    const endDate = new Date(date);
    endDate.setHours(endDate.getHours() + 1);
  
    const end = endDate.toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    });
  
    return { start, end };
  }, [peakHour]);
  
  // top consumer 
  const topConsumers = useMemo(() => {
    const entries = Object.entries(roomTotals);
  
    if (!entries.length || grandTotalEnergy === 0 || !target)
      return [];
  
    const sorted = entries.sort((a, b) => b[1] - a[1]);
  
    return sorted.map(([name, usageKW]) => {
      const contribution =
        ((usageKW / grandTotalEnergy) * 100).toFixed(0);
  
      const targetWidth =
        ((usageKW / target) * 100);
  
      return {
        name,
        usageKW: Number(usageKW.toFixed(2)),
        contribution,
        targetWidth,
      };
    });
  }, [roomTotals, grandTotalEnergy, target, refreshTick]);

//       const rooms = [
//   { key: 'ac_jb_main',   name: 'HVAC Panel', room:"Main Electrical",type: 'Climate',  "enabled": true,"temperature": 70,"icon": "https://workspace.cadrush.com/ems/dev/api/v1/common/s3-image-proxy/dev$meters$ac_jb_main-min.jpg" },
//   { key: 'Ac_outdoor_1', name: 'Condenser Unit 1', type: 'Climate' , room:"Utility", "enabled": true,"temperature": 70,"icon": "https://workspace.cadrush.com/ems/dev/api/v1/common/s3-image-proxy/dev$meters$outdoor_1-min.jpg"},
//   { key: 'Ac_outdoor_2', name: 'Condenser Unit 2', type: 'Climate', room:"Utility", "enabled": true,"temperature": 70,"icon": "https://workspace.cadrush.com/ems/dev/api/v1/common/s3-image-proxy/dev$meters$outdoor_2-min.jpg" },
//   { key: 'conference_room', name: 'Conference Room', type: 'Meeting Spaces' ,room:"Conference Room","enabled": true,"icon": "https://workspace.cadrush.com/ems/dev/api/v1/common/s3-image-proxy/dev$meters$conference_room-min.jpg"},
//   { key: 'controls_people_bay', name: 'Engineering Department', type: 'Climate' ,room:"Work Area", "enabled": true,"temperature": 70,"icon": "https://workspace.cadrush.com/ems/dev/api/v1/common/s3-image-proxy/dev$meters$controls_people_bay-min.jpg"},
//   { key: 'lights_jb', name: 'Office Lighting', type: 'Lighting', room:"Main Electrical",brightness: 75,"enabled": true,"icon": "https://workspace.cadrush.com/ems/dev/api/v1/common/s3-image-proxy/dev$meters$lights_jb-min.jpg" },
//   { key: 'mep_people_bay', name: 'MEP Department',room:"Work Area", type: 'Climate', "temperature": 70,"enabled": true,"icon": "https://workspace.cadrush.com/ems/dev/api/v1/common/s3-image-proxy/dev$meters$mep_people_bay-min.jpg" },
//   { key: 'reception_ac', name: 'Lobby HVAC', room:"Lobby & Entry",type: 'Climate', "temperature": 70,"enabled": true,"icon": "https://workspace.cadrush.com/ems/dev/api/v1/common/s3-image-proxy/dev$meters$reception_ac-min.jpg" },
//   { key: 'pantry_2', name: 'Breakroom',room:"Breakroom", type: 'Equipment' ,"enabled": true,"icon": "https://workspace.cadrush.com/ems/dev/api/v1/common/s3-image-proxy/dev$meters$pantry_2-min.jpg"},
//   { key: 'sales_people_bay', name: 'Sales Department', room:"Work Area",type: 'Climate', "temperature": 70,"enabled": true,"icon": "https://workspace.cadrush.com/ems/dev/api/v1/common/s3-image-proxy/dev$meters$sales_people_bay-min.jpg" },
//   { key: 'server_room_ac_1', name: 'Server Room - Primary HVAC',room:"IT", type: 'Climate', "temperature": 70,"enabled": true,"icon": "https://workspace.cadrush.com/ems/dev/api/v1/common/s3-image-proxy/dev$meters$server_room_ac_1-min.jpg" },
//   { key: 'server_room_ac_2', name: 'Server Room - Redundant HVAC',room:"IT", type: 'Climate' , "temperature": 70,"enabled": true,"icon": "https://workspace.cadrush.com/ems/dev/api/v1/common/s3-image-proxy/dev$meters$server_room_ac_2-min.jpg"},
//   { key: 'scm_people_bay', name: 'Supply Chain Department', type: 'Climate' , room:"Work Area","temperature": 70,"enabled": true,"icon": "https://workspace.cadrush.com/ems/dev/api/v1/common/s3-image-proxy/dev$meters$scm_people_bay-min.jpg"},
//   { key: 'under_stairs', name: 'Service Area', type: 'Climate',room:"Lobby & Entry", "temperature": 70,"enabled": true,"icon": "https://workspace.cadrush.com/ems/dev/api/v1/common/s3-image-proxy/dev$meters$under_stairs-min.jpg" },
//   { key: 'ups_jb', name: 'Computers (UPS backup system)', type: 'Climate' , room:"Main Electrical","temperature": 70,"enabled": true,"icon": "https://workspace.cadrush.com/ems/dev/api/v1/common/s3-image-proxy/dev$meters$ups_jb-min.jpg"},
// ];

const shortLabelMap: Record<string, string> = {
  "Main Electrical": "Main Elec",
  "Lobby & Entry": "Lobby",
  "Meeting Spaces": "Meeting",
  "Work Area": "Work",
  "Breakroom": "Break",
  "Utility": "Utility",
  "IT": "IT",
};


// Prepare chart data for BarChart
const chartData = useMemo(() => {
  const entries = Object.entries(roomTotals);

  if (!entries.length) {
    return { labels: [], datasets: [{ data: [] }] };
  }

  return {
    labels: entries.map(([name]) =>
      shortLabelMap[name] || name
    ),
    datasets: [
      {
        data: entries.map(([, value]) => value),
      },
    ],
  };
}, [roomTotals]);



const departments = useMemo(() => { 
  const grouped: Record<string, string[]> = {};
rooms.forEach(r => {
  if (!grouped[r.room]) grouped[r.room] = [];
  grouped[r.room].push(r.name);
});

  return Object.entries(grouped).map(([roomKey, components], index) => {
    const topName = roomNameMap[roomKey];             // map internal room -> topConsumers name
    const consumerInfo = topConsumers.find(tc => tc.name === topName) || {};

    // const usageKW = consumerInfo.usageKW ? consumerInfo.usageKW.toFixed(2) : "0";
        // ✅ Directly use roomTotals
    const usageValue = roomTotals[roomKey] || 0;

    const usageKW = usageValue.toFixed(2);
    
    const contribution = consumerInfo.contribution ? consumerInfo.contribution + "%" : "0%";
   const statusPercent = target
      ? ((consumerInfo.usageKW / target) * 100).toFixed(0)
      : "0";
    return {
      id: index,
      name: roomKey,                                  // room name
      components: `${components.length} components`, // show count
      power: `${usageKW} kW`,
      status: `${statusPercent}`,
      statusBg: "#D1FAE5",
      statusColor: "#065F46",
      icon: rooms.find(r => r.room === roomKey)?.icon || "🏢",
      iconBg: "#ECFDF5",
      items: components,                              // keep full list for details
      alert: null,
      alertIcon: "⚠️",
    };
  });
}, [rooms, topConsumers]);

  return (
    <SafeAreaView style={[styles.container,{backgroundColor:colors.background}]}>
        <Header
        title="View Details"
        showBack
     goHome={goHome} 
        onBack={onBack}
      
      />
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}
             refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            colors={['#65A30D']}          // Android: spinner color
            tintColor="#65A30D"           // iOS: spinner color
            title="Loading..."            // optional (iOS)
            titleColor="#65A30D"
          />
        }
      >
        {/* Department Comparison Chart */}
        <View style={[styles.chartCard,{backgroundColor:colors.homePageSmallCardsBackground}]}>
          <Text style={[styles.chartTitle,{color:colors.homePageSmallCardsText}]}>Department Comparison</Text>

          <View style={styles.chartContainer}>
            <BarChart
              data={{
                labels: chartData.labels,
                datasets: [
                  {
                    data: chartData.datasets[0].data,
                  },
                ],
              }}
              width={Dimensions.get('window').width - 64}
              height={220}
              fromZero={true}
              chartConfig={{
                backgroundColor: colors.homePageSmallCardsBackground,
                backgroundGradientFrom: colors.homePageSmallCardsBackground,
                backgroundGradientTo:  colors.homePageSmallCardsBackground,
                decimalPlaces: 0,
                color: (opacity = 1) => `rgba(101, 163, 13, ${opacity})`,
                labelColor: (opacity = 1) => `rgba(107, 114, 128, ${opacity})`,
                style: {
                  borderRadius: 16,
                },
                barPercentage: 0.7,
                fillShadowGradient: '#65A30D',
                fillShadowGradientOpacity: 1,
                propsForBackgroundLines: {
                  strokeDasharray: '',
                  stroke: '#F3F4F6',
                  strokeWidth: 1,
                },
              }}
              style={styles.chart}
              withInnerLines={true}
              withVerticalLines={false}
              withHorizontalLines={true}
              segments={4}
              showBarTops={false}
            />
          </View>

          {/* Legend */}
          <View style={styles.legend}>
            <View style={styles.legendItem}>
              <View style={[styles.legendDot, { backgroundColor: '#65A30D' }]} />
              <Text style={styles.legendText}>Current Usage</Text>
            </View>
            {/* <View style={styles.legendItem}>
              <View style={[styles.legendDot, { backgroundColor: '#D1D5DB' }]} />
              <Text style={styles.legendText}>Average</Text>
            </View> */}
          </View>
        </View>

        {/* Department Cards */}
        {departments.map((dept) => (
          <View key={dept.id} style={[styles.departmentCard,{backgroundColor:colors.homePageSmallCardsBackground}]}>
            {/* Department Header */}
            <View style={styles.deptHeader}>
              <View style={styles.deptLeft}>
                <View style={[styles.deptIcon, { backgroundColor: dept.iconBg }]}>
                  {/* <Text style={styles.deptIconText}>{dept.icon}</Text> */}
                   <Image source={{uri:dept.icon}} style={styles.deptIconText}/>
                </View>
                <View style={styles.deptInfo}>
                  <Text style={[styles.deptName,{color:colors.homePageSmallCardsText}]}>{dept.name}</Text>
                  <Text style={styles.deptComponents}>{dept.components} </Text>
                </View>
              </View>
              <View style={styles.deptRight}>
                <Text style={[styles.deptPower,{color:colors.homePageSmallCardsText}]}>{dept.power}</Text>
                {/* <View style={[styles.statusBadge, { backgroundColor: dept.statusBg }]}>
                  <Text style={[styles.statusText, { color: dept.statusColor }]}>
                    {dept.status === 'NaN'?'0':dept.status}%
                  </Text>
                </View> */}
              </View>
            </View>

            {/* Alert Message */}
            {dept.alert && (
              <View style={styles.alertBox}>
                <Text style={styles.alertIcon}>{dept.alertIcon}</Text>
                <Text style={styles.alertText}>{dept.alert}</Text>
              </View>
            )}

            {/* Component Items */}
            <View style={[styles.itemsList,{borderColor:colors.progressBackground}]}>
            
              {dept.items.map((item, index) => (
              
                <TouchableOpacity
                  key={index}
                  style={[
                    styles.itemRow,
                    index < dept.items.length - 1 && styles.itemRowBorder,{borderColor:colors.progressBackground}
                  ]}
                   onPress={() => openDeviceDetails(item)}
                >
                  <Text style={[styles.itemText,{color:colors.homePageSmallCardsText}]}>{item}</Text>
                  <Text style={styles.itemArrow}>›</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        ))}

        <View style={{ height: 30 }} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    // backgroundColor: '#F9FAFB',
  },
  scrollView: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  chartCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  chartTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 16,
  },
  chartContainer: {
    marginHorizontal: -10,
  },
  chart: {
    marginVertical: 8,
    borderRadius: 16,
  },
  legend: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 24,
    marginTop: 16,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  legendDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: 8,
  },
  legendText: {
    fontSize: 13,
    color: '#6B7280',
  },
  departmentCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  deptHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  deptLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  deptIcon: {
    width: 48,
    height: 48,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  deptIconText: {
    width:42,
    height:42,
    objectFit:'cover'
  },
  deptInfo: {
    flex: 1,
  },
  deptName: {
    fontSize: 16,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 4,
  },
  deptComponents: {
    fontSize: 13,
    color: '#6B7280',
  },
  deptRight: {
    alignItems: 'flex-end',
  },
  deptPower: {
    fontSize: 18,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 6,
  },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  statusText: {
    fontSize: 11,
    fontWeight: '600',
  },
  alertBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FEF3C7',
    borderRadius: 8,
    padding: 10,
    marginBottom: 12,
  },
  alertIcon: {
    fontSize: 16,
    marginRight: 8,
  },
  alertText: {
    fontSize: 12,
    color: '#92400E',
    flex: 1,
  },
  itemsList: {
    borderTopWidth: 1,
    // borderTopColor: '#F3F4F6',
    paddingTop: 8,
  },
  itemRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
  },
  itemRowBorder: {
    borderBottomWidth: 1,
    // borderBottomColor: '#F3F4F6',
  },
  itemText: {
    fontSize: 14,
    color: '#6B7280',
  },
  itemArrow: {
    fontSize: 20,
    color: '#D1D5DB',
    fontWeight: '300',
  },
});

export default DepartmentComparisonScreen;