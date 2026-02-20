import React, { useState } from 'react';
import { 
  StyleSheet, 
  View, 
  Text, 
  TouchableOpacity, 
  ScrollView, 
  SafeAreaView 
} from 'react-native';
import { 
  AlertTriangle, 
  Clock, 
  CheckCircle2, 
  Info, 
  TrendingUp 
} from 'lucide-react-native';
import Header from './Header';

import {Light,Dark} from "../styles/colors"
import {useTheme } from "../components/theme/ThemeContext"

const AlertsScreen = ({onBack,goHome}) => {
  const [activeTab, setActiveTab] = useState('All'); // 'All' or 'Scheduled'

 const { theme, toggleTheme } = useTheme(); // 'light' | 'dark'
     const colors = theme === 'dark' ? Dark : Light;

  const allAlerts = [
    {
      id: 1,
      title: 'High Usage Alert',
      desc: 'Meeting Room 3B is consuming 40% more energy than usual',
      time: '10 min ago',
      type: 'critical',
      icon: <AlertTriangle color="#d93025" size={20} />,
      bgColor: '#fff1f0',
    },
    {
      id: 2,
      title: 'Peak Hours Approaching',
      desc: 'Peak pricing starts at 2:00 PM. Consider reducing non-essential loads.',
      time: '25 min ago',
      type: 'warning',
      icon: <AlertTriangle color="#e67e22" size={20} />,
      bgColor: '#fff7ed',
    },
    {
      id: 3,
      title: 'Daily Target Achieved',
      desc: 'Great job! You stayed 15% below your daily energy target.',
      time: '2 hours ago',
      type: 'success',
      icon: <CheckCircle2 color="#2e7d32" size={20} />,
      bgColor: '#fff',
    },
  ];

  const scheduledAlerts = [
    {
      id: 1,
      title: 'Auto-dimming Lights',
      desc: 'All floor lights will dim to 50%',
      time: '6:00 PM Today',
      icon: <Clock color="#2563eb" size={20} />,
    },
    {
      id: 2,
      title: 'HVAC Night Mode',
      desc: 'Temperature set to 20°C',
      time: '8:00 PM Today',
      icon: <Clock color="#2563eb" size={20} />,
    },
  ];

  const renderCard = (item, isScheduled = false) => (
    <View key={item.id} style={[styles.card, !isScheduled && { backgroundColor: item.bgColor }]}>
      <View style={styles.cardHeader}>
        <View style={styles.iconTitleRow}>
          {item.icon}
          <Text style={styles.cardTitle}>{item.title}</Text>
        </View>
        {!isScheduled && <View style={[styles.dot, { backgroundColor: item.type === 'success' ? '#4caf50' : '#e67e22' }]} />}
      </View>
      <Text style={styles.cardDesc}>{item.desc}</Text>
      <Text style={[styles.cardTime, isScheduled && styles.scheduledTimeText]}>{item.time}</Text>
    </View>
  );

  return (
    <SafeAreaView style={[styles.container,{backgroundColor:colors.background}]}>
       <Header 
        title="Notification" 
        subtitle=""
        showBack
        onBack={onBack}
         goHome={goHome} 
      />
      {/* Tab Switcher */}
      <View style={styles.tabContainer}>
        <TouchableOpacity 
          style={[styles.tab, activeTab === 'All' && styles.activeTab]} 
          onPress={() => setActiveTab('All')}
        >
          <Text style={[styles.tabText, activeTab === 'All' && styles.activeTabText]}>All Alerts</Text>
          <View style={styles.badge}><Text style={styles.badgeText}>2</Text></View>
        </TouchableOpacity>

        <TouchableOpacity 
          style={[styles.tab, activeTab === 'Scheduled' && styles.activeTab]} 
          onPress={() => setActiveTab('Scheduled')}
        >
          <Text style={[styles.tabText, activeTab === 'Scheduled' && styles.activeTabText]}>Scheduled</Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {activeTab === 'All' 
          ? allAlerts.map(item => renderCard(item))
          : scheduledAlerts.map(item => renderCard(item, true))
        }
        
        {/* Footer Info Box */}
        <TouchableOpacity style={styles.infoBox}>
           <Info color="#1e3a8a" size={18} />
           <Text style={styles.infoText}>
             {activeTab === 'All' ? "Manage notification settings" : "Manage your automated schedules in Settings"}
           </Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8f9fa' },
  tabContainer: {
    flexDirection: 'row',
    // backgroundColor: '#e9ecef',
    margin: 16,
    borderRadius: 12,
    padding: 4,
  },
  tab: {
    flex: 1,
    flexDirection: 'row',
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 8,
  },
  activeTab: { backgroundColor: '#fff', elevation: 2, shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 4 },
  tabText: { fontSize: 14, color: '#495057', fontWeight: '500' },
  activeTabText: { color: '#000', fontWeight: 'bold' },
  badge: {
    backgroundColor: '#ef4444',
    borderRadius: 10,
    paddingHorizontal: 6,
    marginLeft: 8,
  },
  badgeText: { color: '#fff', fontSize: 12, fontWeight: 'bold' },
  scrollContent: { padding: 16 },
  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#f1f3f5',
  },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  iconTitleRow: { flexDirection: 'row', alignItems: 'center' },
  cardTitle: { fontSize: 16, fontWeight: 'bold', marginLeft: 10, color: '#212529' },
  dot: { width: 8, height: 8, borderRadius: 4 },
  cardDesc: { fontSize: 14, color: '#495057', lineHeight: 20, marginBottom: 8, marginLeft: 30 },
  cardTime: { fontSize: 12, color: '#adb5bd', marginLeft: 30 },
  scheduledTimeText: { color: '#2563eb', fontWeight: '600' },
  infoBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#eff6ff',
    padding: 16,
    borderRadius: 12,
    marginTop: 8,
    borderWidth: 1,
    borderColor: '#dbeafe',
  },
  infoText: { color: '#1e3a8a', marginLeft: 10, fontSize: 14, fontWeight: '500' },
});

export default AlertsScreen;