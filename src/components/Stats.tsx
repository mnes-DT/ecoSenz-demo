import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  Dimensions,Alert,Platform ,ToastAndroid ,PermissionsAndroid
} from 'react-native';
import { LineChart } from 'react-native-chart-kit';
import Header from './Header';
// import RNHTMLtoPDF from 'react-native-html-to-pdf';
// import { convert } from 'react-native-html-to-pdf';
// import Share from 'react-native-share';
import Share from 'react-native-share';
import { PieChart } from 'react-native-chart-kit';
import RNFS from 'react-native-fs';
import {Light,Dark} from "../styles/colors"
import {useTheme } from "../components/theme/ThemeContext"

const EnergyDashboard = ({openAlert, goHome}) => {
  const [selectedTab, setSelectedTab] = useState('Week');
const { theme, toggleTheme } = useTheme(); // 'light' | 'dark'
     const colors = theme === 'dark' ? Dark : Light;
  // Stats cards data
  const statsCards = [
    {
      icon: '📅',
      title: 'This Month',
      value: '4,093 kWh',
      change: '8% vs last month',
      changePositive: false,
      bgColor: '#2563EB',

    },
    {
      icon: '💰',
      title: 'Saved (Month)',
      value: ' ₹ 310',
      change: '+12% vs last month',
      changePositive: true,
      bgColor: '#059669',
    },
    {
      icon: '🌱',
      title: 'CO₂ Reduced',
      value: '250 kg',
      change: 'This month',
      changePositive: null,
      bgColor: '#10B981',
    },
    {
      icon: '⚡',
      title: 'Off-Peak Usage',
      value: '      65 %',
      change: `✨ You saved 20% by 
      using off-peak hours!`,
      changePositive: null,
      bgColor: '#9333EA',
    },
  ];

// ✅ Weekly dataset
  const weeklyData = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    datasets: [
      {
        data: [176, 198, 188, 205, 202, 66, 56],
        color: (opacity = 1) => `rgba(132, 204, 22, ${opacity})`,
        strokeWidth: 3,
      },
      {
        data: [150, 200, 200, 200, 200, 100, 100],
        color: (opacity = 1) => `rgba(59, 130, 246, ${opacity})`,
        strokeWidth: 2,
        withDots: false,
        strokeDashArray: [8, 4],
      },
    ],
  };

  // ✅ 6-month dataset (24 weeks × 7 days)
  const sixMonthData = {
   labels: ['Jan', 'Feb','Mar'],
    datasets: [
      {
        data: [4132,3875,2335],
        color: (opacity = 1) => `rgba(132, 204, 22, ${opacity})`,
        strokeWidth: 3,
      },
      {
        data: [4500,4000,4000],
        color: (opacity = 1) => `rgba(59, 130, 246, ${opacity})`,
        strokeWidth: 2,
        withDots: false,
        strokeDashArray: [8, 4],
      },
    ],
  };

  // ✅ Pick chart data based on selected tab
  const chartData = selectedTab === 'Week' ? weeklyData : sixMonthData;

  // AI Insights data
 const insights = [
  {
    icon: '📈',
    title: 'Outstanding Performance!',
    description: "Yesterday, you saved {saved_power} kWh compared to the day before, reducing CO₂ emissions by {saved_carbon_footprint} kg — that's like planting {tree_equivalent_for_saved_power} trees!",
    bgColor: '#ECFDF5',
    iconBg: '#A7F3D0',
    iconColor: '#059669',
  },
  {
    icon: '💰',
    title: 'Cost Saving Opportunity',
    description: "Using {extra_power_consumption} kWh more yesterday means you’d need to plant {tree_equivalent_for_extra_power_consumption} trees per year to offset it — watch your peak hours to save money!",
    bgColor: '#FFF7ED',
    iconBg: '#FED7AA',
    iconColor: '#EA580C',
  },
  {
    icon: '🌿',
    title: 'Environmental Impact',
    description: "Turning off your AC for just one hour daily is equivalent to planting {tree_equivalent_to_ac} trees annually — small actions, big impact!",
    bgColor: '#FAF5FF',
    iconBg: '#E9D5FF',
    iconColor: '#9333EA',
  },
  {
    icon: '⚡',
    title: 'Peak Hours Today',
    description: "Peak usage yesterday was from {peak_start} to {peak_end} with an average of {peak_avg} kWh. Try shifting heavy loads to off-peak hours to save energy and money.",
    bgColor: '#EFF6FF',
    iconBg: '#DBEAFE',
    iconColor: '#2563EB',
  },
  {
    icon: '📅',
    title: 'Weekend Optimization',
    description: "Weekend consumption is {weekend_vs_weekday_diff_pct}% {weekend_higher_or_lower} than weekdays. Apply similar savings strategies for weekday evenings.",
    bgColor: '#FEF3C7',
    iconBg: '#FDE68A',
    iconColor: '#B45309',
  },
  {
    icon: '💡',
    title: 'Silent Climate Victory',
    description: "Each kWh saved is a victory! Yesterday you saved {saved_power} kWh — enough to power {number_of_led_equivalent_for_saved_power} LEDs and cut {saved_carbon_footprint} kg of CO₂.",
    bgColor: '#ECFDF5',
    iconBg: '#BBF7D0',
    iconColor: '#059669',
  },
  {
    icon: '📊',
    title: 'Weekly Average Consumption',
    description: "Your average weekly consumption is {weekly_avg} kWh. Maintain this trend to optimize both cost and environmental impact.",
    bgColor: '#EFF6FF',
    iconBg: '#DBEAFE',
    iconColor: '#2563EB',
  },
  {
    icon: '📉',
    title: 'Reduction Opportunity',
    description: "Reducing your energy use by 2% (from {yesterday_power_consumption} kWh) lets you charge your mobile phone for {mobile_charging_equivalent_to_power_savings_by_two_percent} days.",
    bgColor: '#FFF7ED',
    iconBg: '#FED7AA',
    iconColor: '#EA580C',
  },
  {
    icon: '🕒',
    title: 'Time-Sensitive Tip',
    description: "Your on-peak usage is {on_peak_percentage}% of total power. Shift heavy loads like AC or washing machine to off-peak hours for maximum savings.",
    bgColor: '#FAF5FF',
    iconBg: '#E9D5FF',
    iconColor: '#9333EA',
  },
  {
    icon: '🌟',
    title: 'Consistent Energy Saver!',
    description: "Compared to the previous day, you saved {saved_power} kWh — a big win for your bill and the planet.",
    bgColor: '#ECFDF5',
    iconBg: '#A7F3D0',
    iconColor: '#059669',
  },
  {
    icon: '💡',
    title: 'LED Equivalent Savings',
    description: "Your energy savings yesterday ({saved_power} kWh) is equivalent to glowing {number_of_led_equivalent_for_saved_power} LED bulbs — small changes make a difference!",
    bgColor: '#EFF6FF',
    iconBg: '#DBEAFE',
    iconColor: '#2563EB',
  },
  
  {
    icon: '🌳',
    title: 'Trees Planted Virtually',
    description: "Your energy savings this month prevented {saved_carbon_footprint} kg of CO₂ — equivalent to planting {tree_equivalent_for_saved_power} trees!",
    bgColor: '#FAF5FF',
    iconBg: '#E9D5FF',
    iconColor: '#9333EA',
  },
  {
    icon: '⚡',
    title: 'Efficient Peak Usage',
    description: "Peak hours are {peak_start}-{peak_end} with average {peak_avg} kWh. Try pre-cooling or pre-heating rooms and delay device charging during off-peak hours.",
    bgColor: '#ECFDF5',
    iconBg: '#A7F3D0',
    iconColor: '#059669',
  },
  {
    icon: '💰',
    title: 'Money-Saving Tip',
    description: "Shifting {shifted_kwh} kWh from on-peak to off-peak hours saved you {weekly_saving} cents this week — maintain this for more savings!",
    bgColor: '#FFF7ED',
    iconBg: '#FED7AA',
    iconColor: '#EA580C',
  },
  {
    icon: '🌿',
    title: 'Eco-Friendly Action',
    description: "Turning off AC for an hour each day = {tree_equivalent_to_ac} trees planted/year or glowing {led_equivalent_to_ac} LEDs.",
    bgColor: '#FAF5FF',
    iconBg: '#E9D5FF',
    iconColor: '#9333EA',
  },
  {
    icon: '📊',
    title: 'Weekly Peak Comparison',
    description: "Your weekend on-peak consumption is {weekend_on_peak_percentage}% — consider shifting heavy loads to off-peak hours to reduce your bill.",
    bgColor: '#EFF6FF',
    iconBg: '#DBEAFE',
    iconColor: '#2563EB',
  },
  {
    icon: '🕒',
    title: 'Energy Usage Behavior',
    description: "Your on-peak usage increased by {percent_increase}% — try using only necessary devices during peak hours to save more.",
    bgColor: '#ECFDF5',
    iconBg: '#A7F3D0',
    iconColor: '#059669',
  },
  {
    icon: '🌟',
    title: 'Efficient Usage',
    description: "On-peak usage decreased by {percent_decrease}% — excellent energy behavior! Keep it up for more savings.",
    bgColor: '#FFF7ED',
    iconBg: '#FED7AA',
    iconColor: '#EA580C',
  },
  {
    icon: '💡',
    title: 'Energy Saving Insights',
    description: "Your data shows most electricity use occurs between {peak_start_time} and {peak_end_time}. Try pre-cooling/pre-heating or delay device use during off-peak hours.",
    bgColor: '#FAF5FF',
    iconBg: '#E9D5FF',
    iconColor: '#9333EA',
  },
];
const dynamicData = {
  yesterday_power_consumption: 45, // kWh
  day_before_yesterday_power_consumption: 50, // kWh
  extra_power_consumption: 5, // kWh
  saved_power: 10, // kWh
  saved_carbon_footprint: 4, // kg CO2
  tree_equivalent_for_saved_power: 3,
  tree_equivalent_for_extra_power_consumption: 2,
  number_of_led_equivalent_for_saved_power: 20,
  tree_equivalent_to_ac: 1,
  led_equivalent_to_ac: 5,
  mobile_charging_equivalent_to_power_savings_by_two_percent: 3, // days
  router_charging_equivalent_to_power_savings: 2, // days
  peak_start: "14:00",
  peak_end: "18:00",
  peak_avg: 8, // kWh
  weekend_vs_weekday_diff_pct: 12,
  weekend_higher_or_lower: "higher",
  weekly_avg: 42, // kWh
  shifted_kwh: 15,
  weekly_saving: 50, // cents
  percent_increase: 5,
  percent_decrease: 4,
  peak_start_time: "13:00",
  peak_end_time: "17:00",
  on_peak_percentage: 60,
  off_peak_percentage: 40,
  weekend_on_peak_percentage: 55,
};
const renderDescription = (description: string) => {
  let text = description;
  Object.keys(dynamicData).forEach((key) => {
    const regex = new RegExp(`{${key}}`, 'g');
    text = text.replace(regex, dynamicData[key]);
  });
  return text;
};

  // Achievements data
const achievements = [
  { icon: '🔥', title: '7-Day Energy Saver Streak', status: 'Complete', progress: null },
  { icon: '💧', title: 'Saved 10 kWh Yesterday', status: 'Complete', progress: null },
  { icon: '🌳', title: 'Planted Virtually 3 Trees', status: 'Complete', progress: null },
  { icon: '💰', title: 'Saved $50 This Week', status: null, progress: '50/100' },
  { icon: '⚡', title: 'Reduced Peak Usage by 15%', status: null, progress: '15/20' },
];


    const rooms = [
    { key: 'ac_jb_main', name: 'AC Junction Box Main', room:"HAVAC System", type: 'Climate', enabled: true, temperature: 70, icon: "❄️" },
    { key: 'Ac_outdoor_1', name: 'AC Outdoor 1', type: 'Climate', room:"HAVAC System", enabled: true, temperature: 70, icon: "❄️"},
    { key: 'Ac_outdoor_2', name: 'AC Outdoor 2', type: 'Climate', room:"HAVAC System", enabled: true, temperature: 70, icon: "❄️" },
    { key: 'conference_room', name: 'Conference', type: 'Equipment', room:"Conference ", enabled: true, icon: "☕"},
    { key: 'controls_people_bay', name: 'Controls People Bay', type: 'Climate', room:"HAVAC System", enabled: true, temperature: 70, icon: "❄️"},
    { key: 'lights_jb', name: 'Lights JB', type: 'Lighting', room:"Lightning", brightness: 75, enabled: true, icon: "💡" },
    { key: 'mep_people_bay', name: 'MEP People Bay', type: 'Climate', room:"HAVAC System", temperature: 70, enabled: true, icon: "❄️" },
    { key: 'reception_ac', name: 'Reception AC', type: 'Climate', room:"HAVAC System", temperature: 70, enabled: true, icon: "❄️" },
    { key: 'pantry_2', name: 'Pantry 2', type: 'Equipment', room:"Cafeteria", enabled: true, icon: "☕"},
    { key: 'sales_people_bay', name: 'Sales People Bay', type: 'Climate', room:"HAVAC System", temperature: 70, enabled: true, icon: "❄️" },
    { key: 'server_room_ac_1', name: 'Server Room AC 1', type: 'Climate', room:"Data Center", temperature: 70, enabled: true, icon: "❄️" },
    { key: 'server_room_ac_2', name: 'Server Room AC 2', type: 'Climate', room:"Data Center", temperature: 70, enabled: true, icon: "❄️"},
    { key: 'scm_people_bay', name: 'SCM People Bay', type: 'Climate', room:"HAVAC System", temperature: 70, enabled: true, icon: "❄️"},
    { key: 'under_stairs', name: 'Under Stairs', type: 'Climate', room:"Utility", temperature: 70, enabled: true, icon: "❄️" },
    { key: 'ups_jb', name: 'UPS JB', type: 'Climate', room:"Utility", temperature: 70, enabled: true, icon: "❄️"},
  ];

// 1️⃣ Count rooms by room
const typeCounts = rooms.reduce((acc, room) => {
  acc[room.room] = (acc[room.room] || 0) + 1;
  return acc;
}, {});

// 2️⃣ Prepare PieChart data
// 1️⃣ Calculate total
const totalPopulation = Object.values(typeCounts).reduce((sum, val) => sum + val, 0);

// 2️⃣ Prepare PieChart data with percentages
const pieData = Object.keys(typeCounts).map((key, index) => {
  const percent = ((typeCounts[key] / totalPopulation) * 100).toFixed(1); // one decimal
  return {
    name: key,
    population: typeCounts[key], // still needed for PieChart
    percentage: percent,         // new property for legend
    color:
      key === 'HAVAC System' ? '#84CC16' :
      key === 'Lightning' ? '#F59E0B' :
      key === 'Data Center' ? '#3B82F6' :
      key === 'Cafeteria' ? '#A52A2A' :
      key === 'Conference Room' ? 'pink' : '#E6E6FA',
    legendFontColor: '#000',
    legendFontSize: 14,
  };
});

 const chartWidth = Dimensions.get('window').width - 32;
  const chartHeight = 220;
  const donutSize = 100;

 const downloadPDF = async () => {
  if (Platform.OS !== 'android') return;

  try {
    // Request storage permission for Android < 10
    if (Platform.Version < 30) {
      const granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE
      );
      if (granted !== PermissionsAndroid.RESULTS.GRANTED) {
        ToastAndroid.show('Storage permission denied', ToastAndroid.LONG);
        return;
      }
    }

    const sourceFile = 'EnergyDashboardSample.pdf'; // Must be in android/app/src/main/assets/
    const destPath = `${RNFS.DownloadDirectoryPath}/EnergyDashboardReport.pdf`;

    // Check if file exists in assets
    const fileExists = await RNFS.existsAssets(sourceFile);
    if (!fileExists) {
      ToastAndroid.show('PDF file not found in assets ❌', ToastAndroid.LONG);
      return;
    }

    // Copy file from assets to Downloads
    await RNFS.copyFileAssets(sourceFile, destPath);

    ToastAndroid.show('PDF downloaded ✅ Check Downloads folder', ToastAndroid.LONG);
    console.log('PDF saved at:', destPath);

  } catch (err) {
    console.log('Error downloading PDF:', err);
    ToastAndroid.show('Error downloading PDF ❌', ToastAndroid.LONG);
  }
};

// const downloadPDF = async () => {
//   if (Platform.OS !== 'android') return;

//   try {
//     if (Platform.Version < 30) {
//       const granted = await PermissionsAndroid.request(
//         PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE
//       );
//       if (granted !== PermissionsAndroid.RESULTS.GRANTED) {
//         ToastAndroid.show('Storage permission denied', ToastAndroid.LONG);
//         return;
//       }
//     }

//     const sourceFile = 'EnergyDashboardSample.pdf';
//     const destPath = `${RNFS.DownloadDirectoryPath}/EnergyDashboardReport.pdf`;

//     const fileExists = await RNFS.existsAssets(sourceFile);
//     if (!fileExists) {
//       ToastAndroid.show('PDF file not found in assets ❌', ToastAndroid.LONG);
//       return;
//     }

//     await RNFS.copyFileAssets(sourceFile, destPath);

//     ToastAndroid.show('PDF downloaded ✅', ToastAndroid.LONG);
//     console.log('Saved at:', destPath);
//   } catch (err) {
//     console.log('Error downloading PDF:', err);
//     ToastAndroid.show('Error downloading PDF ❌', ToastAndroid.LONG);
//   }
// };

  return (
    <SafeAreaView style={[styles.container,{backgroundColor:colors.background}]}>
         <Header 
        title="Statistics" 
        subtitle=""
         openAlert={openAlert}
          goHome={goHome} 
      />
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Stats Cards Grid */}
        <View style={styles.statsGrid}>
          {statsCards.map((card, index) => (
            <View key={index} style={[styles.statCard, { backgroundColor: card.bgColor }]}>
              <View style={styles.statHeader}>
                <Text style={styles.statIcon}>{card.icon}</Text>
                <Text style={styles.statTitle}>{card.title}</Text>
              </View>
              <Text style={styles.statValue}>{card.value}</Text>
              <View style={styles.statChange}>
                {card.changePositive !== null && (
                  <Text style={styles.statArrow}>{card.changePositive ? '↗' : '↘'}</Text>
                )}
                <Text style={styles.statChangeText}>{card.change}</Text>
              </View>
            </View>
          ))}
        </View>

        {/* Weekly Usage Trend Section */}
        <View style={[styles.chartCard,{backgroundColor:colors.homePageSmallCardsBackground}]}>
          {/* Tab Selector */}
          <View style={[styles.tabContainer,{backgroundColor:colors.background}]}>
            {['Week', '6 Months', 'Breakdown'].map((tab) => (
              <TouchableOpacity
                key={tab}
                style={[styles.tab, selectedTab === tab && styles.tabActive]}
                onPress={() => setSelectedTab(tab)}
              >
                <Text style={[styles.tabText, selectedTab === tab && styles.tabTextActive]}>
                  {tab}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* Chart Title */}
          <Text style={[styles.chartTitle,{color:colors.homePageSmallCardsText}]}>{selectedTab==='Week'?"Weekly Usage Trend":selectedTab === 'Breakdown'?"Energy Distribution":"6 Month Trend"}</Text>
          <Text style={styles.chartSubtitle}>{selectedTab==='Week'? "Consumption vs Target":selectedTab === 'Breakdown'?"Current month breakdown":"Historical consumption"}</Text>

          {/* Chart */}
         {(selectedTab === "Week" || selectedTab === '6 Months') &&(

           
              <LineChart
        data={selectedTab==='Week'?weeklyData:sixMonthData}
        width={Dimensions.get('window').width - 32}
        height={220}
        chartConfig={{
          backgroundColor: colors.homePageSmallCardsBackground,
          backgroundGradientFrom:  colors.homePageSmallCardsBackground,
          backgroundGradientTo: colors.homePageSmallCardsBackground,
          decimalPlaces: 0,
          color: (opacity = 1) => `rgba(132, 204, 22, ${opacity})`,
          labelColor: (opacity = 1) => `rgba(107, 114, 128, ${opacity})`,
          style: {
            borderRadius: 16,
          },
          propsForDots: {
            r: '4',
            strokeWidth: '2',
            stroke: '#84CC16',
          },
          propsForBackgroundLines: {
            strokeDasharray: '',
            stroke: '#F3F4F6',
            strokeWidth: 1,
          },
          fillShadowGradient: '#84CC16',
          fillShadowGradientOpacity: 0.2,
        }}
        bezier
        style={styles.chart}
        withInnerLines={true}
        withOuterLines={false}
        withVerticalLines={false}
        withHorizontalLines={true}
        segments={4}
        withShadow={false}
      />
       )}
       {
        selectedTab === 'Breakdown' &&(
       <View style={{ alignItems: 'center', justifyContent: 'center' }}>
      <PieChart
        data={pieData}
        width={chartWidth}
        height={chartHeight}
        chartConfig={{
          color: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
        }}
        accessor="population"
        backgroundColor="transparent"
        paddingLeft="75"
        absolute
        hasLegend={false}
      />
      {/* Hole overlay */}
      <View
        style={{
          position: 'absolute',
          left:100,
          width: donutSize,
          height: donutSize,
          borderRadius: donutSize / 2,
          backgroundColor: '#fff',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Text style={{ fontSize: 16, fontWeight: 'bold' }}></Text>
      </View>
    </View>
      )}

          {/* Legend */}
        {(selectedTab === "Week" || selectedTab === '6 Months') &&(
          <View style={styles.legend}>
            <View style={styles.legendItem}>
              <View style={[styles.legendDot, { backgroundColor: '#84CC16' }]} />
              <Text style={styles.legendText}>Actual Usage</Text>
            </View>
            <View style={styles.legendItem}>
              <View style={[styles.legendDot, { backgroundColor: 'rgba(59, 130, 246)' }]} />
              <Text style={styles.legendText}>Target</Text>
            </View>
          </View>
        )}
        <View
  style={{
    marginTop: 16,
    width: chartWidth,
    flexDirection: 'row',
    flexWrap: 'wrap',
  }}
>
  {
        selectedTab === 'Breakdown' &&(
  pieData.map((item, index) => (
    <View
      key={index}
      style={{
        width: '50%', // two columns
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 8,
      }}
    >
      <View
        style={{
          width: 16,
          height: 16,
          backgroundColor: item.color,
          borderRadius: 8,
          marginRight: 8,
        }}
      />
      <Text style={{ fontSize: 14 }}>{item.name} ({item.percentage}%)</Text>
    </View>
  )))}
</View>

        </View>

        {/* Download Report Button */}
        <TouchableOpacity style={[styles.downloadButton,{backgroundColor: colors.homePageSmallCardsBackground}]}   onPress={downloadPDF} >
          <Text style={styles.downloadIcon}>⬇️</Text>
          <Text style={[styles.downloadText,{color:colors.homePageSmallCardsText}]}>Download Monthly Report</Text>
        </TouchableOpacity>

        {/* AI-Powered Insights Section */}
        <View style={[styles.insightsCard,{backgroundColor:colors.homePageSmallCardsBackground}]}>
          <View style={styles.insightsHeader}>
            <Text style={styles.insightsIcon}>💡</Text>
            <Text style={[styles.insightsTitle,{color:colors.homePageSmallCardsText}]}>AI-Powered Insights</Text>
          </View>

          {insights.map((insight, index) => (
            <View key={index} style={[styles.insightItem, { backgroundColor: insight.bgColor }]}>
              <View style={[styles.insightIconContainer, { backgroundColor: insight.iconBg }]}>
                <Text style={styles.insightIcon}>{insight.icon}</Text>
              </View>
              <View style={styles.insightContent}>
                <Text style={styles.insightItemTitle}>{insight.title}</Text>
                <Text style={styles.insightDescription}>{renderDescription(insight.description)}</Text>
              </View>
            </View>
          ))}
        </View>

        {/* Achievements Section */}
        <View style={styles.achievementsCard}>
          <View style={styles.achievementsHeader}>
            <Text style={styles.achievementsIcon}>🏆</Text>
            <Text style={styles.achievementsTitle}>Achievements Unlocked</Text>
          </View>

          {achievements.map((achievement, index) => (
            <View key={index} style={styles.achievementItem}>
              <View style={styles.achievementLeft}>
                <Text style={styles.achievementIcon}>{achievement.icon}</Text>
                <Text style={styles.achievementTitle}>{achievement.title}</Text>
              </View>
              {achievement.status ? (
                <View style={styles.completeBadge}>
                  <Text style={styles.completeText}>{achievement.status}</Text>
                </View>
              ) : (
                <Text style={styles.progressText}>{achievement.progress}</Text>
              )}
            </View>
          ))}
        </View>

        <View style={{ height: 20 }} />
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
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginBottom: 16,
  },
  statCard: {
    width: (Dimensions.get('window').width - 44) / 2,
    borderRadius: 16,
    padding: 16,
    minHeight: 140,
  },
  statHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  statIcon: {
    fontSize: 16,
    marginRight: 6,
  },
  statTitle: {
    fontSize: 13,
    color: '#FFFFFF',
    opacity: 0.9,
  },
  statValue: {
    fontSize: 28,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 8,
  },
  statChange: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statArrow: {
    fontSize: 12,
    color: '#FFFFFF',
    marginRight: 4,
  },
  statChangeText: {
    fontSize: 12,
    color: '#FFFFFF',
    opacity: 0.9,
  },
  chartCard: {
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
  tabContainer: {
    flexDirection: 'row',
    // backgroundColor: '#F3F4F6',
    borderRadius: 12,
    padding: 4,
    marginBottom: 20,
  },
  tab: {
    flex: 1,
    paddingVertical: 8,
    alignItems: 'center',
    borderRadius: 8,
  },
  tabActive: {
    backgroundColor: '#FFFFFF',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  tabText: {
    fontSize: 14,
    color: '#6B7280',
    fontWeight: '500',
  },
  tabTextActive: {
    color: '#111827',
    fontWeight: '600',
  },
  chartTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 4,
  },
  chartSubtitle: {
    fontSize: 13,
    color: '#9CA3AF',
    marginBottom: 16,
  },
  chart: {
    marginVertical: 8,
    borderRadius: 16,
    marginLeft: -16,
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
  downloadButton: {
    // backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
    borderWidth: 1,
    // borderColor: '#E5E7EB',
  },
  downloadIcon: {
    fontSize: 16,
    marginRight: 8,
  },
  downloadText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#111827',
  },
  insightsCard: {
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
  insightsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  insightsIcon: {
    fontSize: 20,
    marginRight: 8,
  },
  insightsTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#111827',
  },
  insightItem: {
    flexDirection: 'row',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
  },
  insightIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  insightIcon: {
    fontSize: 20,
  },
  insightContent: {
    flex: 1,
  },
  insightItemTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 4,
  },
  insightDescription: {
    fontSize: 13,
    color: '#4B5563',
    lineHeight: 18,
  },
  achievementsCard: {
    backgroundColor: '#FFFBEB',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
  },
  achievementsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  achievementsIcon: {
    fontSize: 20,
    marginRight: 8,
  },
  achievementsTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#92400E',
  },
  achievementItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#FEF3C7',
  },
  achievementLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  achievementIcon: {
    fontSize: 20,
    marginRight: 12,
  },
  achievementTitle: {
    fontSize: 15,
    fontWeight: '500',
    color: '#78350F',
  },
  completeBadge: {
    backgroundColor: '#F59E0B',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  completeText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  progressText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#92400E',
  },
});

export default EnergyDashboard;