import React ,{useState,useEffect,useMemo,useCallback} from 'react';
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  StatusBar,RefreshControl
} from 'react-native';
import Header from './Header';
import BottomNav from './BottomNav';
import LinearGradient from 'react-native-linear-gradient';
import {ThemeProvider} from "./theme/ThemeContext"
import Fire from "../assets/svg/Fire.svg"

import {Light,Dark} from "../styles/colors"
import {useTheme } from "./theme/ThemeContext"
import OutStanding from "../assets/svg/Outstanding.svg"
import Cost from '../assets/svg/Cost.svg'
import CO2 from "../assets/svg/Co2.svg"
import Efficiency from "../assets/svg/Efficiency.svg"
import HighAlert from "../assets/svg/HighAlert.svg"
import Peak from "../assets/svg/Peak.svg"
import ViewDetails from "../components/ViewDetails"
// import { useNavigation } from '@react-navigation/native';
import energyDataJson from './data/energyData.json';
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
import {energyTipTemplates} from "../components/data/roomsData/tips"
import { insights, Insight } from "../components/data/roomsData/insights"
import Grid from "../assets/svg/grid.svg"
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

const randomFrom = <T,>(array: T[]): T | undefined => {
  if (!array || array.length === 0) return undefined;
  return array[Math.floor(Math.random() * array.length)];
};



const App = ({openDetails,goToControl,goToControlPage,openAlert,goHome }) => {
   const { theme } = useTheme(); // 'light' | 'dark'
  const [energyData, setEnergyData] = useState(null); // ✅ Always called
  const colors = theme === 'dark' ? Dark : Light;
const [tipsList, setTipsList] = useState<string[]>([]);
const [tipIndex, setTipIndex] = useState(0);


  useEffect(() => {
    setEnergyData(energyDataJson.home);
  }, []);

  const [refreshing, setRefreshing] = useState(false);

    const [refreshTick, setRefreshTick] = useState(0);

  const onRefresh = useCallback(() => {
  setRefreshing(true);

  // ✅ Here you can re-fetch your data or trigger a state update
  setTimeout(() => {


    setRefreshTick(prev => prev + 1); // trigger memo updates if needed
    setRefreshing(false);
  }, 1000); // 1 second delay for demo
}, []);

   const [currentIndex, setCurrentIndex] = useState(0);

  // Timer to rotate insights
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % insights.length);
    },  5 * 60 * 1000); 

    return () => clearInterval(timer);
  }, []);

  
  // Your dynamic data for placeholders
  const InsightsData: Record<string, string | number> = {
    yesterday_power_consumption: 25,
    day_before_yesterday_power_consumption: 30,
    difference: -5,
    saved_power: 5,
    saved_carbon_footprint: 4.1,
    extra_power_consumption: 0,
    extra_carbon_footprint: 0,
    tree_equivalent_for_saved_power: 2,
    number_of_led_equivalent_for_saved_power: 10,
    tree_equivalent_to_ac: 3,
    mobile_charging_equivalent: 7,
    router_charging_equivalent: 4,
    daily_avg: 24,
    monthly_avg: 720,
    yearly_avg: 8640,
    max_year: 2025,
    max_consumption: 9000,
    min_year: 2024,
    max_month: "June",
    min_month: "January",
    weekly_avg: 168,
    peak_start: "18:00",
    peak_end: "21:00",
    peak_avg: 6,
    low_start: "02:00",
    low_end: "05:00",
    weekend_vs_weekday_diff_pct: 10,
    higher_or_lower: "higher",
    morning_rise_hour: 7,
    peak_start_hour: 18,
    peak_end_hour: 21,
    night_base_kw: 2,
    on_peak_percentage: 60,
    off_peak_percentage: 40,
    rate_ratio: 2.5,
    estimated_saving_percent: 20,
    shifted_kwh: 15,
    weekly_saving: 50,
  };

  // Replace placeholders in template
  const renderInsight = (template: string) => {
    return template.replace(/\{(\w+)\}/g, (_, key) => String(InsightsData[key] ?? `{${key}}`));
  };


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



 const target = energyData?.dailyTargetProgress?.target;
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

  if (!entries.length || !target) return [];

  const sorted = entries.sort((a, b) => b[1] - a[1]);

  return sorted.map(([name, usageKW]) => {
    // ✅ contribution as % of target
    const contribution = ((usageKW / target) * 100).toFixed(0);

    const targetWidth = Math.min((usageKW / target) * 100, 100); // optional cap for chart

    return {
      name,
      usageKW: Number(usageKW.toFixed(2)),
      contribution,
      targetWidth,
    };
  });
}, [roomTotals, target, refreshTick]);



useEffect(() => {
  if (!tipsList.length) return;

  const interval = setInterval(() => {
    setTipIndex(prev => (prev + 1) % tipsList.length);
  }, 10000); // 10 seconds

  return () => clearInterval(interval);
}, [tipsList]);

const compareToYesterday = useMemo(() => {
  const target = 200;
  const today = Number(grandTotalEnergy) || 0;   // keep as number
  const yesterday = 120; // dynamic value

  const percentageChange =
    yesterday > 0
      ? ((today - yesterday) / yesterday) * 100
      : 0;

  const targetPercentage = (today / target) * 100;

  let status = "";

  if (today <= target * 0.6) {
    status = "Excellent";
  } else if (today <= target * 0.8) {
    status = "Better";
  } else if (today <= target) {
    status = "Good";
  } else {
    status = "Over Limit";
  }

  return {
    today: today.toFixed(2),
    percentageChange: percentageChange.toFixed(2),
    targetPercentage: targetPercentage.toFixed(2),
    status,
  };

}, [grandTotalEnergy]);

const compareCost = useMemo(() => {
  const rate = 12;
  const target = 200;

  const deviceData = totalGraphData || [];

  // Today's total energy
  const totalEnergy = deviceData.reduce((sum, item) => {
    return sum + Number(item.totalEnergy || 0);
  }, 0);

  const yesterdayEnergy = 135.8; // assume for now

  const todayCost = totalEnergy * rate;
  const yesterdayCost = yesterdayEnergy * rate;

  // Percentage change vs yesterday
  const percentageChange =
    yesterdayCost > 0
      ? ((todayCost - yesterdayCost) / yesterdayCost) * 100
      : 0;

  // Estimate full-day bill
  const now = new Date();
  const hoursPassed = now.getHours() + 1;

  const estimatedEnergy =
    hoursPassed > 0
      ? (totalEnergy / hoursPassed) * 24
      : totalEnergy;

  const estimatedBillToday = estimatedEnergy * rate;

  // Savings vs target
  const savingsToday =
    totalEnergy < target
      ? (target - totalEnergy) * rate
      : 0;

  // Status logic
  let status = "";
  if (percentageChange < -5) {
    status = "Excellent";
  } else if (percentageChange < 0) {
    status = "Better";
  } else if (percentageChange <= 5) {
    status = "Good";
  } else {
    status = "Higher Usage";
  }

  return {
    todayCost: todayCost.toFixed(0),
    estimatedBillToday: estimatedBillToday.toFixed(0),
    savingsToday: savingsToday.toFixed(0),
    percentageChange: percentageChange.toFixed(1),
    status,
  };

}, [totalGraphData]);

const co2Data = useMemo(() => {
  const emissionFactor = 0.75; // kg per kWh
  const hvacPerHour = 3.5;     // kWh per hour
  const tvPerHour = 0.1;       // kWh per hour
  const target = 200;

  const deviceData = totalGraphData || [];

  // 1️⃣ Total Energy Used Today
  const totalEnergy = deviceData.reduce((sum, item) => {
    return sum + Number(item.totalEnergy || 0);
  }, 0);

  // 2️⃣ CO2 Emitted
  const co2Emitted = totalEnergy * emissionFactor;

  // 3️⃣ Energy Saved vs Target
  const energySaved =
    totalEnergy < target
      ? target - totalEnergy
      : 0;

  // 4️⃣ Real-world equivalents
  const hvacHours = energySaved / hvacPerHour;
  const tvHours = energySaved / tvPerHour;

  return {
    emitted: co2Emitted.toFixed(0),
    hvacHours: Math.round(hvacHours),
    tvHours: Math.round(tvHours),
  };

}, [totalGraphData]);

const gridStatus = useMemo(() => {
  const now = new Date();
  const hour = now.getHours();

  let status = "";
  let message = "";
  let hoursLeft = 0;
  let type = ""; // peak | offpeak | mid

  if (hour >= 14 && hour < 20) {
    // 2 PM – 8 PM
    status = "Peak Hrs";
    type = "peak";
    hoursLeft = 20 - hour;
 message =
  `High tariff period.
 Minimise non - 
 essential energy 
 usage.`

  } 
  else if (hour >= 20 && hour < 23) {
    status = "Mid-Peak";
    type = "mid";
    hoursLeft = 23 - hour;
  message =  `Moderate tariff period.
 Monitor energy usage.`;

  } 
  else {
    status = "Off-Peak ";
    type = "offpeak";

    if (hour < 6) {
      hoursLeft = 6 - hour;
    } else {
      hoursLeft = 14 - hour;
    }

  message =  `Electricity rates are 
 lower. Consider 
 scheduling heavy 
 loads now.`;

  }

  return {
    status,
    message,
    hoursLeft,
    type,
  };

}, []);





  if (!energyData) {
    return (
      <SafeAreaView>
        <Text>Loading...</Text>
      </SafeAreaView>
    );
  }
    //  const navigation = useNavigation();
  return (
    
    <SafeAreaView style={[styles.container,{backgroundColor:colors.background}]}>
      {/* <StatusBar barStyle="dark-content" backgroundColor="#F5F7FA" /> */}
      <Header 
        title="Energy Monitor" 
        subtitle="Main Office - Downtown"
         openAlert={openAlert}
         goHome={goHome}
      />
      
      <ScrollView 
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ backgroundColor: colors.background }}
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
        {/* Current Usage Card */}
        <View
          style={[styles.currentUsageCard,{backgroundColor:colors.cardBackground}]}
        >
          <View style={styles.cardHeader}>
            <Text style={styles.cardLabel}>Current Usage </Text>
            <View style={styles.iconButton}>
              <Text style={styles.iconButtonText}><Fire width={24} height={24}/></Text>
            </View>
          </View>
          
          <Text style={styles.mainValue}> {grandTotalEnergy.toFixed(2)} kW</Text>
          <Text style={styles.subLabel}>Real-time consumption</Text>
          
          <TouchableOpacity style={[styles.liveButton,{backgroundColor:colors.cardBanner}]}  onPress={goToControl}>
            <Text style={styles.liveButtonText}>View Live Monitor</Text>
            <Text style={styles.liveButtonText}>→</Text>
          </TouchableOpacity>
        </View>

        {/* Metrics Grid */}
        <View style={[styles.metricsGrid,{backgroundColor:colors.background}]}>
          <View style={[styles.metricCard,{backgroundColor:colors.homePageSmallCardsBackground}]}>
            <View style={styles.metricHeader}>
              <Text style={styles.metricIcon}><OutStanding /></Text>
              <Text style={[styles.metricLabel,{color:colors.spanTextColor}]}>vs Yesterday</Text>
            </View>
            <Text style={[styles.metricValue,{color:colors.homePageSmallCardsText}]}> 
                {Math.abs(compareToYesterday.percentageChange)}%</Text>
            <Text style={[styles.metricStatus,{color:colors.positiveTextColor}]}>{compareToYesterday.status}</Text>
          </View>

          <View style={[styles.metricCard,{backgroundColor:colors.homePageSmallCardsBackground}]}>
            <View style={styles.metricHeader}>
              <Text style={styles.metricIcon}>  ₹ </Text>
              <Text style={styles.metricLabel}>Cost Today</Text>
            </View>
            <Text style={[styles.metricValue,{color:colors.homePageSmallCardsText}]}>₹ {compareCost.todayCost}</Text>
            <Text style={[styles.metricSubtext,{color:'red'}]}>Est. Bill:  ₹ {compareCost.estimatedBillToday}</Text>
             <Text style={[styles.metricSubtext,{color:colors.positiveTextColor}]}>Est. Savings:  ₹ {compareCost.savingsToday}</Text>
          </View>

          <View style={[styles.metricCard,{backgroundColor:colors.homePageSmallCardsBackground}]}>
            <View style={styles.metricHeader}>
              <Text style={styles.metricIcon}><CO2 /></Text>
              <Text style={styles.metricLabel}>CO₂ Today</Text>
            </View>
            <Text style={[styles.metricValue,{color:colors.homePageSmallCardsText}]}>  {co2Data.emitted} kg</Text>
            <Text style={[styles.metricStatus,{color:colors.positiveTextColor}]}>  
              Equivalent to running 
              your HVAC for {co2Data.hvacHours} hours</Text>
          </View>

          <View style={[styles.metricCard,{backgroundColor:colors.homePageSmallCardsBackground}]}>
            <View style={styles.metricHeader}>
              <Text style={styles.metricIcon}><Grid /></Text>
              <Text style={styles.metricLabel}>Grid Status</Text>
            </View>
            <Text style={[styles.metricValue,{color:colors.homePageSmallCardsText}]}> {gridStatus.status}</Text>
            <Text style={[styles.metricHighlight,{color:colors.positiveTextColor}]}> {gridStatus.message}</Text>
          </View>
        </View>

        {/* Daily Target Progress */}
        <View style={[styles.progressCard,{backgroundColor:colors.homePageSmallCardsBackground}]}>
          <View style={styles.progressHeader}>
            <Text style={[styles.progressTitle,{color:colors.homePageSmallCardsText}]}>Daily Target Progress</Text>
            <Text style={styles.progressSubtitle}>{grandTotalEnergy.toFixed(2)}/{energyData.dailyTargetProgress.target} kW</Text>
          </View>
          
          <View style={[styles.progressBarContainer,{backgroundColor:colors.progressBackground}]}>
            <View style={[styles.progressBar,{backgroundColor:colors.homePageSmallCardsText}, { width: '85%' }]} />
          </View>
          
          <View style={styles.progressFooter}>
            <Text style={styles.progressLabel}>{belowPercentage}% below target</Text>
            <Text style={[styles.progressRemaining,{color:colors.remainingTextColor}]}>{energyData.dailyTargetProgress.target - grandTotalEnergy.toFixed(0)} kW remaining</Text>
          </View>
        </View>

        {/* High Usage Alert */}
        <View style={[styles.alertCard,{backgroundColor:colors.alertCardBackground,borderColor:colors.alertCardBorder}]}>
          <View style={styles.alertHeader}>
            <View style={styles.alertTitleRow}>
              <Text style={styles.alertIcon}><HighAlert /></Text>
              <Text style={[styles.alertTitle,{color:colors.alertTitleColor}]}>High Usage Alert</Text>
            </View>
            <View style={[styles.liveBadge,{backgroundColor:colors.alertLiveBackground}]}>
              <Text style={styles.liveBadgeText}>Live</Text>
            </View>
          </View>
          
          <Text style={[styles.alertMessage,{color:colors.alertDescriptionColor}]}>
           {highUsageAlert && (
            <Text>
              {highUsageAlert.roomName} consuming {highUsageAlert.contribution}% of total energy
            </Text>
          )}

          </Text>
          
          <View style={styles.alertActions}>
            <TouchableOpacity   onPress={openDetails}>
              <Text style={[styles.alertLink,{color:colors.alertNavigationColor}]}>View Details →</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={goToControlPage}>
              <Text style={[styles.alertLink,{color:colors.alertNavigationColor}]}>Control Device →</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Peak Hours Warning */}
        <View style={styles.warningCard}>
          <Text style={styles.warningIcon}><Peak /></Text>
          <View style={styles.warningContent}>
            {/* <Text style={styles.warningTitle}>Peak hours </Text> */}
            <Text style={styles.warningTitle}> Highest Usage Time </Text>
             {formattedPeakHour && (
                <Text style={styles.warningText}>
                  {formattedPeakHour.start} - {formattedPeakHour.end}
                </Text>
              )}
          </View>
        </View>

        {/* Top Consumers */}
        <View style={[styles.consumersCard,{backgroundColor:colors.homePageSmallCardsBackground}]}>
          <View style={styles.consumersHeader}>
            <Text style={[styles.consumersTitle,{color:colors.homePageSmallCardsText}]}>Top Consumers Today</Text>
            <TouchableOpacity  onPress={openDetails}>
              <Text style={[styles.viewAllLink,{color:colors.viewTextColor}]}>View All</Text>
            </TouchableOpacity>
          </View>
         
        {topConsumers.map((consumer, idx) => (
            <View key={idx} style={styles.consumerItem}>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                <Text style={styles.consumerName}>
                  {consumer.name}
                </Text>

                <Text style={styles.consumerValue}>
                  {consumer.usageKW} kW ({consumer.contribution}%)
                </Text>
              </View>

              <View style={[styles.consumerBar,{backgroundColor:colors.progressBackground}]}>
                <View
                  style={[
                    styles.consumerBarFill,
                    {
                      width: `${consumer.targetWidth}%`,
                      backgroundColor: colors.progressBarColor,
                    },
                  ]}
                />
              </View>
            </View>
          ))}



        </View>

        {/* Energy Tip */}
        <View style={[styles.tipCard,{backgroundColor:colors.energyCardBackground,borderColor:colors.energyCardBorder}]}>
          <Text style={styles.tipIcon}>💡</Text>
          <View style={styles.tipContent}>
            <Text style={[styles.tipTitle,{color:colors.energyTitleColor}]}>Energy Tip of the Day</Text>
            <Text style={[styles.tipText,{color:colors.energyDescriptionColor}]}>
               {
                // energyData.energyTips
              //  tipsList[tipIndex]
                renderInsight(insights[currentIndex].template)
               }
            </Text>
            <TouchableOpacity onPress={goToControlPage}>
              <Text style={[styles.tipLink,{color:colors.energyNavigationColor}]}>Adjust Settings →</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.bottomPadding} />
      </ScrollView>

      {/* <BottomNav activeTab="home" /> */}
    </SafeAreaView>
  
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    // backgroundColor: '#F5F7FA',
  },
  scrollView: {
    flex: 1,
    paddingHorizontal: 16,
  },
  currentUsageCard: {
    borderRadius: 20,
    padding: 24,
    marginTop: 16,
    marginBottom: 20,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  cardLabel: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.9)',
    fontWeight: '500',
    letterSpacing: 0.3,
  },
  iconButton: {
    width: 32,
    height: 32,
    borderRadius: 8,
    // backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconButtonText: {
    fontSize: 16,
  },
  mainValue: {
    fontSize: 40,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 4,
    letterSpacing: -1,
  },
  subLabel: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.8)',
    marginBottom: 20,
  },
  liveButton: {
    // backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 12,
    paddingVertical: 10,
    paddingHorizontal: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  liveButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
  metricsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  metricCard: {
    width: '48%',
    // backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 3,
  },
  metricHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  metricIcon: {
    fontSize: 16,
    marginRight: 6,
    color:"green"
  },
  metricLabel: {
    fontSize: 12,
    color: '#64748B',
    fontWeight: '500',
  },
  metricValue: {
    fontSize: 32,
    fontWeight: '700',
    color: '#1E293B',
    marginBottom: 6,
    letterSpacing: -0.5,
  },
  metricStatus: {

    fontSize: 13,
    color: '#10B981',
    fontWeight: '600',
  },
  metricSubtext: {
    fontSize: 13,
    color: '#64748B',
  },
  metricHighlight: {
    fontSize: 13,
    color: '#8B5CF6',
    fontWeight: '600',
  },
  progressCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 3,
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  progressTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1E293B',
  },
  progressSubtitle: {
    fontSize: 14,
    color: '#64748B',
    fontWeight: '500',
  },
  progressBarContainer: {
    height: 8,
    // backgroundColor: '#E2E8F0',
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: 12,
  },
  progressBar: {
    height: '100%',
    // backgroundColor: '#1E293B',
    borderRadius: 4,
  },
  progressFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  progressLabel: {
    fontSize: 13,
    color: '#64748B',
  },
  progressRemaining: {
    fontSize: 13,
    color: '#6BBF59',
    fontWeight: '600',
  },
  alertCard: {
    // backgroundColor: '#FEF2F2',
    borderRadius: 16,
    padding: 18,
    marginBottom: 16,
    borderWidth: 1,
    // borderColor: '#FEE2E2',
  },
  alertHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  alertTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  alertIcon: {
    fontSize: 18,
    marginRight: 8,
  },
  alertTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#991B1B',
  },
  liveBadge: {
    backgroundColor: '#DC2626',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  liveBadgeText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '700',
    textTransform: 'uppercase',
  },
  alertMessage: {
    fontSize: 14,
    color: '#7F1D1D',
    lineHeight: 20,
    marginBottom: 12,
  },
  alertActions: {
    flexDirection: 'row',
    gap: 16,
  },
  alertLink: {
    fontSize: 13,
    color: '#DC2626',
    fontWeight: '600',
  },
  warningCard: {
    backgroundColor: '#FFFBEB',
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#FEF3C7',
  },
  warningIcon: {
    fontSize: 20,
    marginRight: 12,
  },
  warningContent: {
    flex: 1,
  },
  warningTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#92400E',
    marginBottom: 2,
  },
  warningText: {
    fontSize: 13,
    color: '#78350F',
  },
  consumersCard: {
    // backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 3,
  },
  consumersHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  consumersTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1E293B',
  },
  viewAllLink: {
    fontSize: 14,
    color: '#6BBF59',
    fontWeight: '600',
  },
  consumerItem: {
    marginBottom: 16,
  },
  consumerName: {
    fontSize: 14,
    fontWeight: '500',
    color: '#475569',
    marginBottom: 6,
  },
  consumerValue: {
    position: 'absolute',
    right: 0,
    top: 0,
    fontSize: 14,
    fontWeight: '600',
    color: '#1E293B',
  },
  consumerBar: {
    height: 6,
    backgroundColor: '#E2E8F0',
    borderRadius: 3,
    overflow: 'hidden',
  },
  consumerBarFill: {
    height: '100%',
    // backgroundColor: '#1E293B',
    borderRadius: 3,
  },
  tipCard: {
    // backgroundColor: '#F0FDF4',
    borderRadius: 16,
    padding: 18,
    marginBottom: 16,
    flexDirection: 'row',
    borderWidth: 1,
    // borderColor: '#DCFCE7',
  },
  tipIcon: {
    fontSize: 24,
    marginRight: 12,
    marginTop: 2,
  },
  tipContent: {
    flex: 1,
  },
  tipTitle: {
    fontSize: 15,
    fontWeight: '600',
    // color: '#166534',
    marginBottom: 12,
  },
  tipText: {
    fontSize: 13,
    // color: '#15803D',
    lineHeight: 19,
    marginBottom: 16,
  },
  tipLink: {
    fontSize: 13,
    // color: '#16A34A',
    fontWeight: '600',
    textAlign:"center"
  },
  bottomPadding: {
    height: 20,
  },
});

export default App;