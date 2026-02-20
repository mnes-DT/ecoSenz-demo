import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  Switch,Platform ,ToastAndroid ,PermissionsAndroid
} from 'react-native';
import Header from './Header';

import {Light,Dark} from "../styles/colors"
import {useTheme } from "../components/theme/ThemeContext"
import RNFS from 'react-native-fs';
const ProfileSettingsScreen = ({openAlert, goHome}) => {
  
    const [selectedTab, setSelectedTab] = useState('Week');
 const { theme, toggleTheme } = useTheme(); // 'light' | 'dark'
     const colors = theme === 'dark' ? Dark : Light;

  const [pushNotifications, setPushNotifications] = useState(true);
  const [highUsageAlerts, setHighUsageAlerts] = useState(true);
  const [autoSchedule, setAutoSchedule] = useState(true);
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
  
  return (
    <SafeAreaView style={[styles.container,{backgroundColor:colors.background}]}>
        <Header 
        title="Profile Settings" 
        subtitle=""
         openAlert={openAlert}
          goHome={goHome} 
      />
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Profile Header */}
        <View style={styles.profileHeader}>
          <View style={styles.avatarContainer}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>MG</Text>
            </View>
          </View>
          <View style={styles.profileInfo}>
            <Text style={[styles.profileName,{color:colors.homePageSmallCardsText}]}>Mandeep Gupta</Text>
            <Text style={styles.profileRole}>Facility Manager</Text>
            <Text style={styles.profileEmail}>mandeepgupta@ecosenz.com</Text>
          </View>
        </View>

        {/* Edit Profile Button */}
        <TouchableOpacity style={[styles.editButton,{backgroundColor:colors.homePageSmallCardsBackground}]}>
          <Text style={styles.editIcon}>👤</Text>
          <Text style={[styles.editButtonText,{color:colors.homePageSmallCardsText}]}>Edit Profile</Text>
        </TouchableOpacity>

        {/* Appearance Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>APPEARANCE</Text>
          
          <View style={[styles.card,{backgroundColor:colors.homePageSmallCardsBackground}]}>
            <Text style={[styles.cardTitle,{color:colors.homePageSmallCardsText}]}>Theme Mode</Text>
            <View style={styles.themeContainer}>
              <TouchableOpacity style={[styles.themeOption,{backgroundColor:colors.homePageSmallCardsBackground}]} 
              onPress={toggleTheme}
              >
                <Text style={styles.themeIcon}>☀️</Text>
                <Text style={styles.themeText}>Light</Text>
              </TouchableOpacity>
              
              <TouchableOpacity style={[styles.themeOption,{backgroundColor:colors.homePageSmallCardsBackground}]}
                onPress={toggleTheme}
              >
                <Text style={styles.themeIcon}>🌙</Text>
                <Text style={styles.themeText}>Dark</Text>
              </TouchableOpacity>
              
              <TouchableOpacity style={[styles.themeOption, {backgroundColor:colors.homePageSmallCardsBackground}]}
                onPress={toggleTheme}
              >
                <Text style={styles.themeIcon}>💻</Text>
                <Text style={[styles.themeText, styles.themeTextActive]}>System</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* Preferences Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>PREFERENCES</Text>
          
          <View style={[styles.card,{backgroundColor:colors.homePageSmallCardsBackground}]}>
            <View style={styles.preferenceItem}>
              <View style={styles.preferenceLeft}>
                <Text style={styles.preferenceIcon}>🔔</Text>
                <View style={styles.preferenceInfo}>
                  <Text style={[styles.preferenceTitle,{color:colors.homePageSmallCardsText}]}>Push Notifications</Text>
                  <Text style={styles.preferenceSubtitle}>Receive alerts and updates</Text>
                </View>
              </View>
              <Switch
                value={pushNotifications}
                onValueChange={setPushNotifications}
                trackColor={{ false: '#E5E7EB', true: '#86EFAC' }}
                thumbColor={pushNotifications ? '#16A34A' : '#F3F4F6'}
                ios_backgroundColor="#E5E7EB"
              />
            </View>

            <View style={[styles.preferenceItem, styles.preferenceItemBorder]}>
              <View style={styles.preferenceLeft}>
                <Text style={styles.preferenceIcon}>🔔</Text>
                <View style={styles.preferenceInfo}>
                  <Text style={[styles.preferenceTitle,{color:colors.homePageSmallCardsText}]}>High Usage Alerts</Text>
                  <Text style={styles.preferenceSubtitle}>Alert when exceeding thresholds</Text>
                </View>
              </View>
              <Switch
                value={highUsageAlerts}
                onValueChange={setHighUsageAlerts}
                trackColor={{ false: '#E5E7EB', true: '#86EFAC' }}
                thumbColor={highUsageAlerts ? '#16A34A' : '#F3F4F6'}
                ios_backgroundColor="#E5E7EB"
              />
            </View>

            <View style={styles.preferenceItem}>
              <View style={styles.preferenceLeft}>
                <Text style={styles.preferenceIcon}>📅</Text>
                <View style={styles.preferenceInfo}>
                  <Text style={[styles.preferenceTitle,{color:colors.homePageSmallCardsText}]}>Auto-Schedule</Text>
                  <Text style={styles.preferenceSubtitle}>Automatic energy optimization</Text>
                </View>
              </View>
              <Switch
                value={autoSchedule}
                onValueChange={setAutoSchedule}
                trackColor={{ false: '#E5E7EB', true: '#86EFAC' }}
                thumbColor={autoSchedule ? '#16A34A' : '#F3F4F6'}
                ios_backgroundColor="#E5E7EB"
              />
            </View>
          </View>
        </View>

        {/* Energy Goals Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>ENERGY GOALS</Text>
          
          <View style={[styles.card,{backgroundColor:colors.homePageSmallCardsBackground}]}>
            <View style={styles.goalItem}>
              <View style={styles.goalLeft}>
                <View style={styles.goalIconContainer}>
                  <Text style={styles.goalIcon}>🎯</Text>
                </View>
                <Text style={[styles.goalTitle,{color:colors.homePageSmallCardsText}]}>Daily Target</Text>
              </View>
              <Text style={[styles.goalValue,{color:colors.homePageSmallCardsText}]}>200 kW</Text>
            </View>
            <TouchableOpacity style={styles.adjustButton}>
              <Text style={styles.adjustButtonText}>Adjust Target</Text>
            </TouchableOpacity>

            <View style={[styles.goalItem, styles.goalItemTop]}>
              <View style={styles.goalLeft}>
                <View style={styles.goalIconContainer}>
                  <Text style={styles.goalIcon}>🎯</Text>
                </View>
                <Text style={[styles.goalTitle,{color:colors.homePageSmallCardsText}]}>Monthly Savings Goal</Text>
              </View>
              <Text style={[styles.goalValue,{color:colors.homePageSmallCardsText}]}>15%</Text>
            </View>
            <TouchableOpacity style={styles.adjustButton}>
              <Text style={styles.adjustButtonText}>Adjust Goal</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Reports & Data Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>REPORTS & DATA</Text>
          
          <View style={[styles.card,{backgroundColor:colors.homePageSmallCardsBackground}]}>
            <TouchableOpacity style={styles.menuItem} onPress={downloadPDF} >
              <View style={styles.menuLeft}>
                <Text style={styles.menuIcon}>⬇️</Text>
                <View style={styles.menuInfo}>
                  <Text style={[styles.menuTitle,{color:colors.homePageSmallCardsText}]}>Download Reports</Text>
                  <Text style={styles.menuSubtitle}>Export energy data as PDF/CSV</Text>
                </View>
              </View>
              <Text style={styles.menuArrow}>›</Text>
            </TouchableOpacity>

            <View style={styles.menuDivider} />

            <TouchableOpacity style={styles.menuItem}  onPress={downloadPDF}>
              <View style={styles.menuLeft}>
                <Text style={styles.menuIcon}>📅</Text>
                <View style={styles.menuInfo}>
                  <Text style={[styles.menuTitle,{color:colors.homePageSmallCardsText}]}>Scheduled Reports</Text>
                  <Text style={styles.menuSubtitle}>Weekly, Monthly, Quarterly</Text>
                </View>
              </View>
              <Text style={styles.menuArrow}>›</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Support Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>SUPPORT</Text>
          
          <View style={[styles.card,{backgroundColor:colors.homePageSmallCardsBackground}]}>
            <TouchableOpacity style={styles.menuItem}>
              <View style={styles.menuLeft}>
                <Text style={styles.menuIcon}>❓</Text>
                <View style={styles.menuInfo}>
                  <Text style={[styles.menuTitle,{color:colors.homePageSmallCardsText}]}>Help & FAQ</Text>
                  <Text style={styles.menuSubtitle}>Get help using the system</Text>
                </View>
              </View>
              <Text style={styles.menuArrow}>›</Text>
            </TouchableOpacity>

            <View style={styles.menuDivider} />

            <TouchableOpacity style={styles.menuItem}>
              <View style={styles.menuLeft}>
                <Text style={styles.menuIcon}>🔒</Text>
                <View style={styles.menuInfo}>
                   <Text style={[styles.menuTitle,{color:colors.homePageSmallCardsText}]}>Privacy & Security</Text>
                  <Text style={styles.menuSubtitle}>Manage your data</Text>
                </View>
              </View>
              <Text style={styles.menuArrow}>›</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Version Info */}
        <View style={styles.versionContainer}>
          <Text style={styles.versionText}>Energy Monitor System</Text>
          <Text style={styles.versionNumber}>Version 2.1.0</Text>
        </View>

        {/* Logout Button */}
        <TouchableOpacity style={[styles.logoutButton,{backgroundColor:colors.homePageSmallCardsBackground}]}>
          <Text style={styles.logoutIcon}>🚪</Text>
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>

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
  },
  profileHeader: {
    alignItems: 'center',
    paddingTop: 24,
    paddingBottom: 16,
  },
  avatarContainer: {
    marginBottom: 12,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#65A30D',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontSize: 32,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  profileInfo: {
    alignItems: 'center',
  },
  profileName: {
    fontSize: 20,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 4,
  },
  profileRole: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 2,
  },
  profileEmail: {
    fontSize: 13,
    color: '#9CA3AF',
  },
  editButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    // backgroundColor: '#FFFFFF',
    borderRadius: 12,
    paddingVertical: 12,
    marginTop: 16,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  editIcon: {
    fontSize: 16,
    marginRight: 8,
  },
  editButtonText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#111827',
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: '700',
    color: '#6B7280',
    letterSpacing: 0.5,
    marginBottom: 12,
    marginLeft: 4,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  cardTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 16,
  },
  themeContainer: {
    flexDirection: 'row',
    gap: 12,
  },
  themeOption: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 16,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: '#E5E7EB',
    backgroundColor: '#FFFFFF',
  },
  themeOptionActive: {
    borderColor: '#65A30D',
    backgroundColor: '#F0F9E8',
  },
  themeIcon: {
    fontSize: 24,
    marginBottom: 8,
  },
  themeText: {
    fontSize: 13,
    fontWeight: '500',
    color: '#6B7280',
  },
  themeTextActive: {
    color: '#65A30D',
    fontWeight: '600',
  },
  preferenceItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 16,
  },
  preferenceItemBorder: {
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: '#F3F4F6',
  },
  preferenceLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  preferenceIcon: {
    fontSize: 20,
    marginRight: 12,
  },
  preferenceInfo: {
    flex: 1,
  },
  preferenceTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 2,
  },
  preferenceSubtitle: {
    fontSize: 13,
    color: '#6B7280',
  },
  goalItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  goalItemTop: {
    marginTop: 24,
  },
  goalLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  goalIconContainer: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#F0F9E8',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  goalIcon: {
    fontSize: 18,
  },
  goalTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#111827',
  },
  goalValue: {
    fontSize: 16,
    fontWeight: '700',
    color: '#111827',
  },
  adjustButton: {
    alignItems: 'center',
    paddingVertical: 10,
    marginBottom: 8,
  },
  adjustButtonText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#6B7280',
  },
  menuItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
  },
  menuLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  menuIcon: {
    fontSize: 20,
    marginRight: 12,
  },
  menuInfo: {
    flex: 1,
  },
  menuTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 2,
  },
  menuSubtitle: {
    fontSize: 13,
    color: '#6B7280',
  },
  menuArrow: {
    fontSize: 24,
    color: '#D1D5DB',
    fontWeight: '300',
  },
  menuDivider: {
    height: 1,
    backgroundColor: '#F3F4F6',
    marginVertical: 4,
  },
  versionContainer: {
    alignItems: 'center',
    marginTop: 8,
    marginBottom: 16,
  },
  versionText: {
    fontSize: 13,
    color: '#9CA3AF',
    marginBottom: 2,
  },
  versionNumber: {
    fontSize: 12,
    color: '#D1D5DB',
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    paddingVertical: 14,
    borderWidth: 1,
    borderColor: '#FEE2E2',
  },
  logoutIcon: {
    fontSize: 16,
    marginRight: 8,
  },
  logoutText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#DC2626',
  },
});

export default ProfileSettingsScreen;