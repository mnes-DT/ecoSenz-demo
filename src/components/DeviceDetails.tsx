import React,{useState,useEffect} from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { LineChart, BarChart } from 'react-native-chart-kit';
import Icon from 'react-native-vector-icons/Feather';
import BackArrow from "../assets/svg/back_arrow.svg"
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

import { rooms } from "../components/data/roomsData/rooms"

import {Light,Dark} from "../styles/colors"
import {useTheme } from "../components/theme/ThemeContext"
const { width } = Dimensions.get('window');

const graphDataMap: Record<string, any> = {
  ac_jb_main: ac_jb_main,
  Ac_outdoor_1: Ac_outdoor_1,
  Ac_outdoor_2: Ac_outdoor_2,
  conference_room:conference_room,
      controls_people_bay:controls_people_bay,
      lights_jb:lights_jb,
      mep_people_bay:mep_people_bay,
      reception_ac:reception_ac,
      pantry_2:pantry_2,
      sales_people_bay:sales_people_bay,
      server_room_ac_1:server_room_ac_1,
      server_room_ac_2:server_room_ac_2,
      scm_people_bay:scm_people_bay,
      under_stairs:under_stairs,
      ups_jb:ups_jb
};

// Treat all timestamps as TODAY
const normalizeToToday = (data: any[]) => {
  const today = new Date();

  return data.map((item) => {
    const original = new Date(item.timeStamp); // use timeStamp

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
      value: Number(item.activeEnergy),
    };
  });
};


// Filter only till current time
const filterTillNow = (data: any[]) => {
  const now = new Date();
  return data.filter((item) => new Date(item.time) <= now);
};



const ACUnitsScreen = ({onBack,deviceName, goHome}) => {
 const { theme, toggleTheme } = useTheme(); // 'light' | 'dark'
     const colors = theme === 'dark' ? Dark : Light;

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



  // 🔍 Find room object using deviceName
  const selectedRoom = rooms.find(room => room.name === deviceName);

  // 🎯 Get key
  const deviceKey = selectedRoom?.key;

// get actual JSON array
const deviceGraphArray =
  deviceKey ? deviceDataSources[deviceKey]?.[deviceKey] || [] : [];



const getLimitTime = () => {
  const deviceState = rooms.find(r => r.key === deviceKey);

  if (deviceState && deviceState.enabled === false && deviceState.offTime) {
    return new Date(deviceState.offTime);
  }

  return new Date(); // current time
};

const calculateTotalEnergy = () => {
  if (!deviceGraphArray.length) return 0;

  const limitTime = getLimitTime();

  const normalized = normalizeToToday(deviceGraphArray);

  const filtered = normalized.filter(item =>
    item.time <= limitTime && isFinite(Number(item.activeEnergy))
  );

  const total = filtered.reduce(
    (sum, item) => sum + Number(item.activeEnergy),
    0
  );

  return total;
};

const [totalEnergy, setTotalEnergy] = useState(calculateTotalEnergy());


const filterTillLimit = (data: any[]) => {
  const deviceState = rooms.find(r => r.key === deviceKey);

  let limitTime = new Date();

  if (deviceState && deviceState.enabled === false && deviceState.offTime) {
    limitTime = new Date(deviceState.offTime);
  }

  return data.filter(item => item.time <= limitTime);
};


const buildChartData = () => {
  if (!deviceGraphArray.length) {
    return {
      labels: ["00:00"],
      datasets: [{ data: [0] }],
    };
  }

  // 1️⃣ Normalize to today
  const normalized = normalizeToToday(deviceGraphArray);

  // 2️⃣ Filter till current time
  const filtered = filterTillLimit(normalized)
    .filter(item => isFinite(item.value))
    .sort((a, b) => a.time.getTime() - b.time.getTime());

  if (!filtered.length) {
    return {
      labels: ["00:00"],
      datasets: [{ data: [0] }],
    };
  }

  const values = filtered.map(item => item.value);

  // 3️⃣ Show only 5 labels (start + 3 mid + end)
  const totalPoints = filtered.length;

  const labelIndexes =
    totalPoints <= 5
      ? filtered.map((_, i) => i)
      : [
          0,
          Math.floor(totalPoints * 0.25),
          Math.floor(totalPoints * 0.5),
          Math.floor(totalPoints * 0.75),
          totalPoints - 1,
        ];

  const labels = filtered.map((item, index) => {
    if (labelIndexes.includes(index)) {
      return `${item.time
        .getHours()
        .toString()
        .padStart(2, "0")}:${item.time
        .getMinutes()
        .toString()
        .padStart(2, "0")}`;
    }
    return "";
  });

  return {
    labels,
    datasets: [{ data: values }],
  };
};

const calculatePeakHours = () => {
  if (!deviceGraphArray.length) return [];

  // 1️⃣ Normalize
  const normalized = normalizeToToday(deviceGraphArray);

  // 2️⃣ Filter till limit time
  const filtered = filterTillLimit(normalized)
    .filter(item => isFinite(item.value));

  if (!filtered.length) return [];

  // 3️⃣ Group by hour
  const hourlyMap: Record<string, number> = {};

  filtered.forEach(item => {
    const hour = item.time.getHours();
    const key = `${hour.toString().padStart(2, "0")}:00`;

    if (!hourlyMap[key]) {
      hourlyMap[key] = 0;
    }

    hourlyMap[key] += item.value;
  });

  // 4️⃣ Convert to array
  const hourlyArray = Object.entries(hourlyMap).map(([hour, total]) => ({
    hour,
    total,
  }));

  // 5️⃣ Sort descending (highest first)
  hourlyArray.sort((a, b) => b.total - a.total);

  // 6️⃣ Take top 3
  const top3 = hourlyArray.slice(0, 3);

  // 7️⃣ Format for UI
  return top3.map((item, index) => {
    const hourStart = item.hour;
    const hourEnd = `${(parseInt(item.hour) + 1)
      .toString()
      .padStart(2, "0")}:00`;

    return {
      time: `${hourStart} - ${hourEnd}`,
      power: `${item.total.toFixed(1)} kWh`,
      level:
        index === 0 ? "Peak" :
        index === 1 ? "High" :
        "Moderate",
      color:
        index === 0 ? "#FECACA" :
        index === 1 ? "#FED7AA" :
        "#FEF3C7",
    };
  });
};

const generateDynamicSuggestions = () => {
  if (!deviceGraphArray.length) return [];

  const normalized = normalizeToToday(deviceGraphArray);

  const filtered = filterTillLimit(normalized)
    .filter(item => isFinite(item.value))
    .sort((a, b) => a.time.getTime() - b.time.getTime());

  if (filtered.length < 2) return [];

  const suggestions: string[] = [];

  // ----------------------------------------------------
  // 🔹 Convert cumulative readings to interval deltas
  // ----------------------------------------------------
  const deltas: { time: Date; value: number }[] = [];

  for (let i = 1; i < filtered.length; i++) {
    const diff = filtered[i].value - filtered[i - 1].value;

    if (diff >= 0 && isFinite(diff)) {
      deltas.push({
        time: filtered[i].time,
        value: diff,
      });
    }
  }

  if (!deltas.length) return [];

  const values = deltas.map(item => item.value);

  // ----------------------------------------------------
  // 1️⃣ Peak Window Suggestion
  // ----------------------------------------------------
  const maxValue = Math.max(...values);
  const peakIndex = values.indexOf(maxValue);
  const peakItem = deltas[peakIndex];

  const peakHour = peakItem.time.getHours();
  const peakMinute = peakItem.time.getMinutes();

  const peakTimeLabel = `${peakHour
    .toString()
    .padStart(2, "0")}:${peakMinute
    .toString()
    .padStart(2, "0")}`;

  suggestions.push(
    `Peak consumption detected around ${peakTimeLabel}. Consider reducing load during this period to improve efficiency.`
  );

  // ----------------------------------------------------
  // 2️⃣ Spike Detection (Using Median - Stable Method)
  // ----------------------------------------------------
  const sorted = [...values].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);

  const median =
    sorted.length % 2 !== 0
      ? sorted[mid]
      : (sorted[mid - 1] + sorted[mid]) / 2;

  if (median > 0) {
    let percentAbove = ((maxValue - median) / median) * 100;

    // Only consider real spike if >20%
    if (percentAbove > 20) {
      // Cap for UX safety (no scary 150%, 200%)
      percentAbove = Math.min(percentAbove, 75);

      suggestions.push(
        `Consumption rises ${percentAbove.toFixed(
          1
        )}% above typical usage during peak time. Reviewing load scheduling may improve efficiency.`
      );
    } else {
      suggestions.push(
        `Energy usage remains consistent with normal operating levels. No unusual spikes detected.`
      );
    }
  }

  // ----------------------------------------------------
  // 3️⃣ Dynamic On-Peak vs Off-Peak Analysis
  // ----------------------------------------------------
  const onPeakStart = peakHour - 1;
  const onPeakEnd = peakHour + 1;

  let onPeakTotal = 0;
  let offPeakTotal = 0;

  deltas.forEach(item => {
    const hour = item.time.getHours();

    if (hour >= onPeakStart && hour <= onPeakEnd) {
      onPeakTotal += item.value;
    } else {
      offPeakTotal += item.value;
    }
  });

  const total = onPeakTotal + offPeakTotal;

  if (total > 0) {
    let onPeakPercent = (onPeakTotal / total) * 100;

    // clamp between 0–100
    onPeakPercent = Math.min(100, Math.max(0, onPeakPercent));

    const formattedPercent = onPeakPercent.toFixed(1);

    if (onPeakPercent > 60) {
      suggestions.push(
        `Approximately ${formattedPercent}% of energy is concentrated around peak window. Shifting loads slightly can improve cost efficiency.`
      );
    } else if (onPeakPercent < 40) {
      suggestions.push(
        `Only ${formattedPercent}% of energy usage occurs near peak window. Good load balancing observed.`
      );
    } else {
      suggestions.push(
        `About ${formattedPercent}% of energy is used during peak window. Minor scheduling adjustments may enhance savings.`
      );
    }
  }

  return suggestions.slice(0, 3);
};




const [chartData, setChartData] = useState(buildChartData());
const [peakHours, setPeakHours] = useState(calculatePeakHours());
const [suggestions, setSuggestions] = useState(generateDynamicSuggestions());



useEffect(() => {
  const updateChart = () => {
    setChartData(buildChartData());
     setTotalEnergy(calculateTotalEnergy());
       setPeakHours(calculatePeakHours());
        setSuggestions(generateDynamicSuggestions())
  };

  updateChart(); // immediate

  const interval = setInterval(updateChart, 15 * 60 * 1000);

  return () => clearInterval(interval);
}, [deviceName]);
console.log("suggestions",suggestions)

 const chartConfig = {
    backgroundGradientFrom: colors.homePageSmallCardsBackground,
    backgroundGradientTo: colors.homePageSmallCardsBackground,
    color: (opacity = 1) => `#5F9D08`,
    strokeWidth: 2,
    decimalPlaces: 0,
    propsForLabels: {
      fontSize: 10,
      fontFamily: "System",
    },
      propsForBackgroundLines: {
    stroke: "#E5E7EB", // Tailwind gray-200 color for lighter gray
    strokeDasharray: "2", // solid line
     },
  };

   


  
// Original data
const consumptionData = [89, 50, 90, 60, 80, 120, 10]; // kWh
const costData = [22, 24, 21, 26, 24, 23, 21]; // $

const maxConsumption = Math.max(...consumptionData);
const maxCost = Math.max(...costData);

// Scale cost to match consumption
const scaledCost = costData.map((val) => (val / maxCost) * maxConsumption);

const weeklyDataNormalized = {
  labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
  datasets: [
    {
      data: consumptionData,
      color: (opacity = 1) => `rgba(95, 157, 8, ${opacity})`, // #5F9D08
    },
    {
      data: scaledCost,
      color: (opacity = 1) => `rgba(245, 158, 11, ${opacity})`, // #F59E0B
    },
  ],
  legend: ['Consumption (kWh)', 'Cost ($)'],
};


  const trendData = {
    labels: ['Jan', 'Feb', 'Mar'],
    datasets: [
      {
        data: [42000, 41500,42500],
        color: (opacity = 1) => `rgba(134, 239, 172, ${opacity})`,
        strokeWidth: 2,
      },
    ],
  };

  // const peakHours = [
  //   { time: '09:00 - 10:00', power: '18.5 kW', level: 'High', color: '#FED7AA' },
  //   { time: '14:00 - 15:00', power: '19.2 kW', level: 'Peak', color: '#FECACA' },
  //   { time: '16:00 - 17:00', power: '17.8 kW', level: 'High', color: '#FED7AA' },
  // ];


  return (
    <SafeAreaView style={[styles.container,{backgroundColor:colors.background}]}>
         <Header
        title={deviceName}
        showBack
        // subtitle='Climate Control • Detailed Consumption Analysis'
        onBack={onBack}
         goHome={goHome} 
      
      />
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
    
        {/* Stats Grid */}
        <View style={styles.statsGrid}>
          <View style={[styles.statCard,{backgroundColor:colors.homePageSmallCardsBackground}]}>
            <View style={[styles.statIcon, { backgroundColor: '#DCFCE7' }]}>
              <Icon name="zap" size={20} color="#22C55E" />
            </View>
            {/* <View style={styles.statBadge}>
              <Icon name="trending-down" size={12} color="#EF4444" />
              <Text style={styles.statBadgeText}>-8.6%</Text>
            </View> */}
          
            <Text style={[styles.statValue,{color:colors.homePageSmallCardsText}]}>  {totalEnergy.toFixed(2)} kWh</Text>
            <Text style={styles.statLabel}>Today's Consumption</Text>
          </View>

          <View style={[styles.statCard,{backgroundColor:colors.homePageSmallCardsBackground}]}>
            <View style={[styles.statIcon, { backgroundColor: '#DBEAFE' }]}>
              <Icon name="activity" size={20} color="#3B82F6" />
            </View>
            <Text style={[styles.statValue,{color:colors.homePageSmallCardsText}]}>12.6 kW</Text>
            <Text style={styles.statLabel}>Average Power</Text>
          </View>

          <View style={[styles.statCard,{backgroundColor:colors.homePageSmallCardsBackground}]}>
            <View style={[styles.statIcon, { backgroundColor: '#FEF3C7' }]}>
              <Text style={styles.dollarIcon}>₹ </Text>
            </View>
           <Text style={[styles.statValue,{color:colors.homePageSmallCardsText}]}>₹ 24.19</Text>
            <Text style={styles.statLabel}>Today's Cost</Text>
          </View>

           <View style={[styles.statCard,{backgroundColor:colors.homePageSmallCardsBackground}]}>
            <View style={[styles.statIcon, { backgroundColor: '#F3E8FF' }]}>
              <Icon name="clock" size={20} color="#A855F7" />
            </View>
          <Text style={[styles.statValue,{color:colors.homePageSmallCardsText}]}>16 hrs</Text>
            <Text style={styles.statLabel}>Active Today</Text>
          </View>
        </View>

        {/* Today's Consumption Pattern */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle,{color:colors.homePageSmallCardsText}]}>Today's Consumption Pattern</Text>
            <LineChart
              // data={todayData.chartData}
              data={chartData}
              width={width - 48}
              height={200}
              chartConfig={chartConfig}
              bezier
              style={{ borderRadius: 16 }}
              withInnerLines={true}
              withOuterLines={true}
              withVerticalLines={false}
              withHorizontalLines={true}
              fromZero  
            />
        </View>

        {/* Weekly Consumption & Cost */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle,{color:colors.homePageSmallCardsText}]}>Weekly Consumption & Cost</Text>
          <View style={[styles.chartContainer,{backgroundColor:colors.homePageSmallCardsBackground}]}>
           <BarChart
    data={{
      labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
      datasets: [
        { data: consumptionData, color: (o) => `rgba(95,157,8,${o})` },
      ],
      legend: ['Consumption (kWh)'],
    }}
    width={width - 48}
    height={220}
    chartConfig={chartConfig}
    showBarTops={false}
    fromZero
    withInnerLines
  />
            <View style={styles.legend}>
              <View style={styles.legendItem}>
                <View style={[styles.legendDot, { backgroundColor: '#86EFAC' }]} />
                <Text style={styles.legendText}>Consumption (kWh)</Text>
              </View>
              <View style={styles.legendItem}>
                {/* <View style={[styles.legendDot, { backgroundColor: '#FBBF24' }]} />
                <Text style={styles.legendText}>Cost ($)</Text> */}
              </View>
            </View>
          </View>
        </View>

        {/* Peak Consumption Hours */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle,{color:colors.homePageSmallCardsText}]}>Peak Consumption Hours</Text>
          {peakHours.map((item, index) => (
            <View key={index} style={[styles.peakCard,{backgroundColor:colors.homePageSmallCardsBackground}]}>
              <View style={styles.peakLeft}>
                <View style={[styles.peakIcon, { backgroundColor: '#FEE2E2' }]}>
                  <Icon name="zap" size={20} color="#EF4444" />
                </View>
                <View>
                  <Text style={[styles.peakTime,{color:colors.homePageSmallCardsText}]}>{item.time}</Text>
                  <Text style={styles.peakPower}>{item.power}</Text>
                </View>
              </View>
              <View style={[styles.peakBadge, { backgroundColor: item.color }]}>
                <Text style={styles.peakBadgeText}>{item.level}</Text>
              </View>
            </View>
          ))}
        </View>

        {/* 6-Month Trend */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle,{color:colors.homePageSmallCardsText}]}>6-Month Trend</Text>
            <LineChart
         data={trendData}
          width={width - 48}
          height={200}
          chartConfig={chartConfig}
          bezier
          style={{ borderRadius: 16 }}
         withInnerLines={true}
  withOuterLines={true}
  withVerticalLines={false}
  withHorizontalLines={true}
         
          fromZero
          
        />
          {/* <LineChart
            data={trendData}
            width={width - 48}
            height={200}
            chartConfig={{
              ...chartConfig,
              propsForDots: {
                r: '5',
                strokeWidth: '2',
                stroke: '#86EFAC',
                fill: '#22C55E',
              },
            }}
            style={styles.chart}
            withInnerLines={true}
            withOuterLines={true}
            withVerticalLines={false}
            withHorizontalLines={true}
            fromZero={false}
          /> */}
          <View style={[styles.trendStats,{backgroundColor:colors.homePageSmallCardsBackground}]}>
            <View>
              <Text style={[styles.trendLabel,{color:colors.homePageSmallCardsText}]}>Total (6 months)</Text>
              <Text style={[styles.trendValue,{color:colors.homePageSmallCardsText}]}>42,500 kWh</Text>
            </View>
            <View>
              <Text style={[styles.trendLabel,{color:colors.homePageSmallCardsText}]}>Total Cost</Text>
              <Text style={[styles.trendValue,{color:colors.homePageSmallCardsText}]}>$4,450</Text>
            </View>
          </View>
        </View>

        {/* Optimization Suggestions */}
        <View style={styles.optimizationCard}>
          <Text style={styles.optimizationTitle}>Optimization Suggestions</Text>
            {suggestions.map((text, index) => (
              <View key={index} style={styles.suggestion}>
                <Text style={styles.bullet}>•</Text>
                <Text style={styles.suggestionText}>{text}</Text>
              </View>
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
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#fff',
  },
  backButton: {
    marginRight: 16,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#000',
  },
  headerSubtitle: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 2,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    padding: 16,
    gap: 12,
  },
  statCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    width: (width - 44) / 2,
    position: 'relative',
  },
  statIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  dollarIcon: {
    fontSize: 20,
    fontWeight: '600',
    color: '#EAB308',
  },
  statBadge: {
    position: 'absolute',
    top: 16,
    right: 16,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FEE2E2',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    gap: 4,
  },
  statBadgeText: {
    fontSize: 10,
    fontWeight: '600',
    color: '#EF4444',
  },
  statValue: {
    fontSize: 24,
    fontWeight: '700',
    color: '#000',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: '#6B7280',
  },
  section: {
    padding: 16,
    
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000',
    marginBottom: 16,
  },
  chart: {
    borderRadius: 16,
    paddingRight: 0,
  },
  chartContainer: {
    backgroundColor: '#fff',
    borderRadius: 16,
    // padding: 16,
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
    gap: 8,
  },
  legendDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  legendText: {
    fontSize: 12,
    color: '#6B7280',
  },
  peakCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
  },
  peakLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  peakIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  peakTime: {
    fontSize: 14,
    fontWeight: '600',
    color: '#000',
  },
  peakPower: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 2,
  },
  peakBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  peakBadgeText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#DC2626',
  },
  trendStats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginTop: 16,
  },
  trendLabel: {
    fontSize: 12,
    color: '#6B7280',
    marginBottom: 4,
  },
  trendValue: {
    fontSize: 18,
    fontWeight: '700',
    color: '#000',
  },
  optimizationCard: {
    backgroundColor: '#EFF6FF',
    borderRadius: 16,
    padding: 16,
    margin: 16,
    marginBottom: 32,
  },
  optimizationTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1E40AF',
    marginBottom: 12,
  },
  suggestion: {
    flexDirection: 'row',
    marginBottom: 8,
  },
  bullet: {
    fontSize: 14,
    color: '#3B82F6',
    marginRight: 8,
  },
  suggestionText: {
    flex: 1,
    fontSize: 13,
    color: '#1E40AF',
    lineHeight: 20,
  },
});

export default ACUnitsScreen;