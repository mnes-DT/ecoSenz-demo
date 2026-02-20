import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Platform,
  
} from 'react-native';
import { ComponentType } from 'react';
import { SvgProps } from 'react-native-svg';

import Home from "../assets/svg/Home.svg"
import Live from "../assets/svg/Bottom_Live.svg"
import Control from "../assets/svg/Bottom_Control.svg"
import Status from "../assets/svg/Bottom_Status.svg"
import Setting from "../assets/svg/Bottom_Setting.svg"
import HomeScreen from "./Home"
import LiveMonitorScreen from "./LiveMonitor"
import {Light,Dark} from "../styles/colors"
import {useTheme } from "../components/theme/ThemeContext"

interface BottomNavProps {
  activeTab: 'home' | 'live' | 'control' | 'stats' | 'settings';
  onTabPress?: (tab: string) => void;
}

interface NavItem {
  id: 'home' | 'live' | 'control' | 'stats' | 'settings';
    icon: ComponentType<SvgProps> | string;
  activeIcon?: ComponentType<SvgProps> | string;
  label: string;
}

const navItems: NavItem[] = [
  { id: 'home', icon: Home, label: 'Home' },
  { id: 'live', icon: Live, label: 'Live' },
  { id: 'control', icon:Control, label: 'Control' },
  { id: 'stats', icon: Status, label: 'Stats' },
  { id: 'settings', icon: Setting, label: 'Settings' },
];

const BottomNav: React.FC<BottomNavProps> = ({ 
  activeTab, 
  onTabPress 
}) => {
  const handlePress = (tabId: string) => {
    if (onTabPress) {
      onTabPress(tabId);
    }
  };
 const { theme, toggleTheme } = useTheme(); // 'light' | 'dark'
    const colors = theme === 'dark' ? Dark : Light;
     
 
  return (
    <View style={[styles.container,{backgroundColor:colors.background,borderTopColor:colors.progressBackground}]}>
      <View style={styles.navBar}>
        {navItems.map((item) => {
          const isActive = item.id === activeTab;
          
          return (
            <TouchableOpacity
              key={item.id}
              style={styles.navItem}
              onPress={() => handlePress(item.id)}
              activeOpacity={0.7}
            >
             <View
                  style={[
                    styles.iconContainer,
                    isActive && styles.iconContainerActive,
                  ]}
                >
                  {typeof item.icon === 'string' ? (
                    <Text
                      style={[
                        styles.navIcon,
                        isActive && styles.navIconActive,
                      ]}
                    >
                      {item.icon}
                    </Text>
                  ) : (
                    <item.icon
                      width={isActive ? 50 : 60}
                      height={isActive ? 50 : 60}
                      style={styles.activeIcon}
                      fill={isActive ? '#6BBF59' : '#FFFFFF'}
                      opacity={isActive ? 1 : 0.5}
                    />
                  )}
                </View>

              <Text style={[
                styles.navLabel,
                isActive && styles.navLabelActive
              ]}>
                {item.label}
              </Text>
              {isActive && <View style={styles.activeIndicator} />}
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    // backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    // borderTopColor: '#E2E8F0',
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: -2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
      },
      android: {
        elevation: 8,
      },
    }),
  },
  navBar: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingVertical: 8,
    paddingBottom: Platform.OS === 'ios' ? 20 : 8,
  },
  navItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 6,
    position: 'relative',
  },
  iconContainer: {
    width: 30,
    height: 30,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 4,
    backgroundColor: 'transparent',
  },
  iconContainerActive: {
    backgroundColor: '#F0FDF4',
  },
  navIcon: {
    fontSize: 22,
    opacity: 0.5,
  },
  activeIcon:{
    marginTop:12
  },
  navIconActive: {
    opacity: 1,
    transform: [{ scale: 1.1 }],
    
  },
  navLabel: {
    fontSize: 11,
    fontWeight: '500',
    color: '#94A3B8',
    marginTop: 2,
  },
  navLabelActive: {
    color: '#6BBF59',
    fontWeight: '700',
  },
  activeIndicator: {
    position: 'absolute',
    top: 0,
    width: 32,
    height: 3,
    backgroundColor: '#6BBF59',
    borderRadius: 2,
  },
});

export default BottomNav;
