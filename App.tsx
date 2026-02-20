import React from 'react';
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import Header from './src/components/Header';
import BottomNav from './src/components/BottomNav';
import LinearGradient from 'react-native-linear-gradient';
import {ThemeProvider} from "./src/components/theme/ThemeContext"
import Fire from "./src/assets/svg/Fire.svg"

import {Light,Dark} from "./src/styles/colors"
import {useTheme } from "./src/components/theme/ThemeContext"
import OutStanding from "./src/assets/svg/Outstanding.svg"
import Cost from './src/assets/svg/Cost.svg'
import CO2 from "./src/assets/svg/Co2.svg"
import Efficiency from "./src/assets/svg/Efficiency.svg"
import HighAlert from "./src/assets/svg/HighAlert.svg"
import Peak from "./src/assets/svg/Peak.svg"
import Home from "./src/components/Home"
import AppLayout from './AppLayout';
const App = () => {
   const { theme } = useTheme(); // 'light' | 'dark'
     const colors = theme === 'dark' ? Dark : Light;
    console.log("theme",theme)
  return (
    <ThemeProvider>
    <StatusBar barStyle="dark-content" backgroundColor="#F5F7FA" />
     
        <AppLayout />
    
    
    </ThemeProvider>
  );
};



export default App;