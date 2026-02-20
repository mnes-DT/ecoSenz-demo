import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image ,
  useColorScheme
} from 'react-native';
import {Light,Dark} from "../styles/colors"
import {useTheme } from "../components/theme/ThemeContext"
import Home from "../assets/svg/Home.svg"
import Alert from "../assets/svg/alert.svg"
import BackArrow from "../assets/svg/back_arrow.svg"
interface HeaderProps {
  title: string;
  subtitle?: string;
  onNotificationPress?: () => void;
  onMenuPress?: () => void;
  showBack?:()=>void;
  onBack?:()=>void
    goHome?: () => void;

  openAlert?:()=>void
}

const Header: React.FC<HeaderProps> = ({
  title,
  subtitle,
  onNotificationPress,
  onMenuPress,
  showBack,
  onBack,
  openAlert,
  goHome
}) => {
  const { theme, toggleTheme } = useTheme(); // 'light' | 'dark'
   const colors = theme === 'dark' ? Dark : Light;
    
  return (
    <View style={[styles.header,{backgroundColor:colors.background,borderBottomColor:colors.background}]}>
      <View style={styles.headerLeft}>
          {/* Row: Back arrow + Title */}
          <View style={styles.titleRow}>
            {showBack && (
              <TouchableOpacity onPress={onBack} style={styles.backBtn}>
                <BackArrow width={20} height={20} />
              </TouchableOpacity>
            )}

            <Text style={[styles.title, { color: colors.headerTitleColor }]}>
              {title}
            </Text>
          </View>

          {/* Subtitle below */}
          {subtitle && (
            <Text style={[styles.subtitle, { color: colors.headerSubTitleColor }]}>
              {subtitle}
            </Text>
          )}
        </View>


      <View style={styles.headerRight}>
        <TouchableOpacity 
          style={styles.iconButton}
          onPress={toggleTheme}
        >
          <View style={[styles.iconContainer,{backgroundColor:colors.background}]}>
            <Image
              source={require('../assets/images/ThemeToggle.png')}
              style={styles.icon}
            />
          </View>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.iconButton}
          onPress={openAlert}
        >
          <View style={[styles.iconContainer,{backgroundColor:colors.background}]}>
          
              <Alert
              width={36}
              height={36}
              style={styles.icon}
              // fill={colors.headerHomeIcon}
            />
            {/* <View style={styles.notificationBadge} /> */}
          </View>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.iconButton}
         onPress={goHome} 
        >
          <View style={[styles.iconContainer,{backgroundColor:colors.background} ]}>
            <Home
              width={54}
              height={54}
              style={styles.homeIcon}
              // fill={colors.headerHomeIcon}
            />
          </View>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 16,
    backgroundColor: '#F5F7FA',
    borderBottomWidth: 1,
    // borderBottomColor: '#E2E8F0',
  },
 headerLeft: {
  flex: 1,
},

titleRow: {
  flexDirection: 'row',
  alignItems: 'center',
},

backBtn: {
  marginRight: 10,
  padding: 4,
},

title: {
  fontSize: 18,
  fontWeight: '700',
  letterSpacing: -0.3,
},

subtitle: {
  fontSize: 13,
  marginTop: 2,
},

  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  iconButton: {
    padding: 4,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
    position: 'relative',
  },
  homeIcon: {
    marginTop:20
    // backgroundColor: '#6BBF59',
  },
  icon: {
    fontSize: 18,
  },
  notificationBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#EF4444',
    borderWidth: 1.5,
    borderColor: '#FFFFFF',
  },
    backBtn: {
    marginRight: 10,
    padding: 4,
  },
});

export default Header;