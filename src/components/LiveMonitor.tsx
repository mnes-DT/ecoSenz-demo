import React, { useMemo,useEffect,useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  SafeAreaView,
  Dimensions
} from 'react-native';
import { LineChart } from 'react-native-chart-kit';
import Header from './Header';

import liveData from './data/liveMonitoring.json';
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

import {Light,Dark} from "../styles/colors"
import {useTheme } from "../components/theme/ThemeContext"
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
      time: updated.toISOString(),
    };
  });
};

// Filter only till current time
const filterTillNow = (data: any[]) => {
  const now = new Date();
  return data.filter((item) => new Date(item.time) <= now);
};

const EnergyMonitoringScreen = ({ openAlert ,goHome}) => {

   const { theme, toggleTheme } = useTheme(); // 'light' | 'dark'
     const colors = theme === 'dark' ? Dark : Light;

  const data = liveData.liveMonitoring;

  // ✅ Prepare chart dynamically
 const chartData = useMemo(() => {
  // ✅ Filter data for 1-hour intervals
  const hourlyData = data.energyLineGraph.filter((_, index) => index % 4 === 0);

  return {
    labels: hourlyData.map(item => item.time),
    datasets: [
      {
        data: hourlyData.map(item => item.usageKW),
        color: (opacity = 1) => `rgba(134, 176, 70, ${opacity})`,
        strokeWidth: 2,
      },
    ],
  };
}, [data]);


 const [refreshTick, setRefreshTick] = useState(0);
 const [zoomLevel, setZoomLevel] = useState(1);
// 1 = full day
// 2 = half
// 4 = quarter


  /* -------------------- AUTO REFRESH EVERY 15 MIN -------------------- */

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
           const accumulated = accumulateRoomEnergy(Main_Electrical);
           const normalized = normalizeToToday(accumulated);
           return filterTillNow(normalized);
         }, [Main_Electrical, refreshTick]);
     
     
         const IT_Room_Graph_Data = useMemo(() => {
            const accumulated = accumulateRoomEnergy(IT);
            const normalized = normalizeToToday(accumulated);
           return filterTillNow(normalized);
         }, [IT,refreshTick]);
     
           const Lobby_and_Entry_Graph_Data = useMemo(() => {
            const accumulated =  accumulateRoomEnergy(Lobby_and_Entry);
             const normalized = normalizeToToday(accumulated);
           return filterTillNow(normalized);
         }, [Lobby_and_Entry,refreshTick]);
     
             const Meeting_Spaces_Graph_Data = useMemo(() => {
           const accumulated =  accumulateRoomEnergy(Meeting_Spaces);
             const normalized = normalizeToToday(accumulated);
           return filterTillNow(normalized);
         }, [Meeting_Spaces,refreshTick]);
     
           const Work_Area_Graph_Data = useMemo(() => {
             const accumulated =   accumulateRoomEnergy(Work_Area);
             const normalized = normalizeToToday(accumulated);
           return filterTillNow(normalized);
         }, [Work_Area,refreshTick]);
         
         const Breakroom_Graph_Data = useMemo(() => {
            const accumulated =  accumulateRoomEnergy(Breakroom);
           const normalized = normalizeToToday(accumulated);
           return filterTillNow(normalized);
         }, [Breakroom,refreshTick]);
     
           const utilityRoomGraphData = useMemo(() => {
            const accumulated =  accumulateRoomEnergy(Utility);
            const normalized = normalizeToToday(accumulated);
           return filterTillNow(normalized);
         }, [Utility,refreshTick]);

 

 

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
    console.log("filters",filtered)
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
  return {
    "Main Electrical": getTotalEnergy(Main_Electrical_Room_Graph_Data),
    "IT": getTotalEnergy(IT_Room_Graph_Data),
    "Lobby & Entry":getTotalEnergy(Lobby_and_Entry_Graph_Data),
    Utility: getTotalEnergy(utilityRoomGraphData),
    "Meeting Spaces": getTotalEnergy(Meeting_Spaces_Graph_Data),
    "Work Area": getTotalEnergy(Work_Area_Graph_Data),
    Breakroom : getTotalEnergy(Breakroom_Graph_Data),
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





const sampledChartData = useMemo(() => {
  if (!totalGraphData.length) {
    return { labels: [], datasets: [{ data: [] }] };
  }

  const points = 7;

  // If less than 8 points, just return all
  if (totalGraphData.length <= points) {
    const labels = totalGraphData.map(item =>
      new Date(item.time).toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
      })
    );

    const data = totalGraphData.map(item => item.totalEnergy);

    return {
      labels,
      datasets: [{ data }],
    };
  }

  const step = (totalGraphData.length - 1) / (points - 1);

  const sampled = Array.from({ length: points }, (_, i) => {
    const index = Math.round(i * step);
    return totalGraphData[index];
  });

  const labels = sampled.map(item =>
    new Date(item.time).toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
    })
  );

  const data = sampled.map(item => item.totalEnergy);

  return {
    labels,
    datasets: [{ data }],
  };
}, [totalGraphData]);

const roomWiseConsumption = useMemo(() => {
  if (!roomTotals || grandTotalEnergy === 0) return [];

  return Object.entries(roomTotals).map(([name, usageKW]) => {
    const percentage = (usageKW / grandTotalEnergy) * 100;

    let status = "Normal";
    if (percentage > 40) status = "High";
    else if (percentage < 10) status = "Low";

    return {
      name,
      usageKW: Number(usageKW.toFixed(2)),
      status,
    };
  });
}, [roomTotals, grandTotalEnergy, refreshTick]);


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


  // ✅ Dynamic status color
  const getStatusColor = (status) => {
    switch (status) {
      case 'High':
        return '#F97316';
      case 'Normal':
        return '#10B981';
      default:
        return '#6B7280';
    }
  };

  return (
    <SafeAreaView style={[styles.container,{backgroundColor:colors.background}]}>
      <Header
        title="Live Monitoring"
        subtitle=""
        openAlert={openAlert}
         goHome={goHome}
      />

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>

        {/* Live Monitoring Card */}
        <View style={[styles.card,{backgroundColor:colors.homePageSmallCardsBackground}]}>
          <View style={styles.headerRow}>
            <View style={styles.titleRow}>
              <Text style={styles.pulseIcon}>📊</Text>
              <Text style={[styles.cardTitle,{color:colors.homePageSmallCardsText}]}>Live Monitoring</Text>
            </View>
            <View style={styles.liveBadge}>
              <View style={styles.liveDot} />
              <Text style={styles.liveText}>LIVE</Text>
            </View>
          </View>

          {/* ✅ Dynamic Total */}
          <Text style={[styles.mainValue,{color:colors.homePageSmallCardsText}]}>{grandTotalEnergy.toFixed(2) } kW </Text>
          <Text style={styles.subtitle}>Office Total Consumption</Text>

          {/* Chart */}
          <View style={styles.chartContainer}>
            
            <LineChart
              data={sampledChartData}
              width={Dimensions.get('window').width - 80}
              height={220}
              chartConfig={{
                backgroundColor:colors.homePageSmallCardsBackground,
                backgroundGradientFrom: colors.homePageSmallCardsBackground,
                backgroundGradientTo: colors.homePageSmallCardsBackground,
                decimalPlaces: 1,
                color: (opacity = 1) => `rgba(134, 176, 70, ${opacity})`,
                labelColor: (opacity = 1) => `rgba(156, 163, 175, ${opacity})`,
                propsForDots: { r: '0' },
                propsForBackgroundLines: {
                  stroke: '#F3F4F6',
                  strokeWidth: 1,
                },
              }}
              bezier
              style={styles.chart}
              withVerticalLines={false}
              segments={4}
            />
          </View>
        </View>

        {/* Room-wise Consumption */}
        <View style={[styles.card,{backgroundColor:colors.homePageSmallCardsBackground}]}>
          <Text style={[styles.cardTitle,{color:colors.homePageSmallCardsText}]}>Room-wise Consumption</Text>

          <View style={styles.floorList}>
            {roomWiseConsumption?.map((room, index) => (

              <View key={index} style={styles.floorItem}>
                <View style={styles.floorLeft}>
                  <Text style={[styles.floorName,{color:colors.homePageSmallCardsText}]}>{room.name}</Text>
                  <View style={styles.statusRow}>
                    <View
                      style={[
                        styles.statusDot,
                        { backgroundColor: getStatusColor(room.status) }
                      ]}
                    />
                    <Text style={styles.statusText}>{room.status}</Text>
                  </View>
                </View>
                <Text style={[styles.floorConsumption,{color:colors.homePageSmallCardsText}]}>
                  {room.usageKW} kW
                </Text>
              </View>
            ))}
          </View>
        </View>

        {/* Peak Hours Card */}
        <View style={styles.peakCard}>
          <Text style={styles.peakTitle}>High-Usage Hours</Text>

          <Text style={styles.peakTime}>
             {formattedPeakHour && (
                           <Text >
                             {formattedPeakHour.start} - {formattedPeakHour.end}
                           </Text>
                         )}
            {'\n'}
            (Est. 200 kW)
          </Text>

          {data.peakHoursToday.keyPoints.map((point, index) => (
            <Text key={index} style={styles.peakAdvice}>
              • {point}
            </Text>
          ))}
        </View>

      </ScrollView>
    </SafeAreaView>
  );
};


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  scrollView: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  card: {
    // backgroundColor: '#FFFFFF',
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
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  pulseIcon: {
    fontSize: 20,
    marginRight: 8,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#111827',
  },
  liveBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FEE2E2',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  liveDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#EF4444',
    marginRight: 6,
  },
  liveText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#DC2626',
    letterSpacing: 0.5,
  },
  mainValue: {
    fontSize: 48,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    color: '#9CA3AF',
    marginBottom: 24,
  },
  chartContainer: {
    marginHorizontal: -10,
    marginTop: 10,
  },
  chart: {
    marginVertical: 8,
    borderRadius: 16,
  },
  floorList: {
    marginTop: 20,
  },
  floorItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  floorLeft: {
    flex: 1,
  },
  floorName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 6,
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 6,
  },
  statusText: {
    fontSize: 13,
    color: '#6B7280',
  },
  floorConsumption: {
    fontSize: 20,
    fontWeight: '700',
    color: '#111827',
  },
  peakCard: {
    backgroundColor: '#F0F9E8',
    borderRadius: 16,
    padding: 20,
    marginBottom: 24,
  },
  peakTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#65A30D',
    marginBottom: 16,
  },
  peakTime: {
    fontSize: 15,
    color: '#84CC16',
    fontWeight: '500',
    marginBottom: 12,
  },
  peakAdvice: {
    fontSize: 14,
    color: '#84A342',
    lineHeight: 20,
  },
});

export default EnergyMonitoringScreen;