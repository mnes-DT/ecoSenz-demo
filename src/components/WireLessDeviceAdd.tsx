import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Modal,
  SafeAreaView,
} from 'react-native';
import Header from './Header';
import QR from "../assets/svg/qr.svg"
import Bluethooth from "../assets/svg/bluethooth.svg"
const STEPS = [
  { id: 1, label: 'Method' },
  { id: 2, label: 'Scan' },
  { id: 3, label: 'Select' },
  { id: 4, label: 'Connect' },
  { id: 5, label: 'Configure' },
  { id: 6, label: 'Done' },
];

export default function AddNewDevice({onBack,goHome}) {
  const [currentStep] = useState(1);
  const [showModal, setShowModal] = useState(false);

  const handleCardPress = () => {
    setShowModal(true);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
        <Header
        title="Add New Device"
        subtitle='Connect via WiFi or Bluethooth'
        showBack
        // subtitle='Climate Control • Detailed Consumption Analysis'
        onBack={onBack}
         goHome={goHome} 
      
      />
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        {/* Step Progress Bar */}
        <View style={styles.stepsCard}>
          {STEPS.map((step) => (
            <View key={step.id} style={styles.stepItem}>
              <View
                style={[
                  styles.stepCircle,
                  step.id === currentStep && styles.stepCircleActive,
                  step.id < currentStep && styles.stepCircleCompleted,
                ]}
              >
                <Text
                  style={[
                    styles.stepNumber,
                    (step.id === currentStep || step.id < currentStep) &&
                      styles.stepNumberActive,
                  ]}
                >
                  {step.id}
                </Text>
              </View>
              <Text
                style={[
                  styles.stepLabel,
                  step.id === currentStep && styles.stepLabelActive,
                ]}
              >
                {step.label}
              </Text>
            </View>
          ))}
        </View>

        {/* Title */}
        <Text style={styles.sectionTitle}>Choose Connection Method</Text>

        {/* WiFi Card */}
        <TouchableOpacity
          style={styles.methodCard}
          onPress={handleCardPress}
          activeOpacity={0.85}
        >
          <View style={styles.cardContent}>
            <View style={[styles.iconBox, styles.iconBoxWifi]}>
              {/* WiFi Icon */}
              <View style={styles.wifiIcon}>
                <View style={[styles.wifiArc, styles.wifiArc1]} />
                <View style={[styles.wifiArc, styles.wifiArc2]} />
                <View style={[styles.wifiArc, styles.wifiArc3]} />
                <View style={styles.wifiDot} />
              </View>
            </View>
            <View style={styles.cardText}>
              <Text style={styles.cardTitle}>WiFi Connection</Text>
              <Text style={styles.cardDescription}>
                Connect devices over your local network. Best for permanent
                installations and high-bandwidth devices.
              </Text>
              <View style={styles.tagsRow}>
                <View style={styles.tag}>
                  <Text style={styles.tagText}>Recommended</Text>
                </View>
                <View style={styles.tag}>
                  <Text style={styles.tagText}>Range: 50m</Text>
                </View>
              </View>
            </View>
          </View>
        </TouchableOpacity>

        {/* Bluetooth Card */}
        <TouchableOpacity
          style={styles.methodCard}
          onPress={handleCardPress}
          activeOpacity={0.85}
        >
          <View style={styles.cardContent}>
            <View style={[styles.iconBox, styles.iconBoxBluetooth]}>
              {/* Bluetooth Icon */}
              <Text style={styles.btSymbol}><Bluethooth /></Text>
            </View>
            <View style={styles.cardText}>
              <Text style={styles.cardTitle}>Bluetooth Connection</Text>
              <Text style={styles.cardDescription}>
                Connect nearby devices wirelessly. Ideal for portable devices
                and quick setup.
              </Text>
              <View style={styles.tagsRow}>
                <View style={styles.tag}>
                  <Text style={styles.tagText}>Range: 10m</Text>
                </View>
                <View style={styles.tag}>
                  <Text style={styles.tagText}>Low Power</Text>
                </View>
              </View>
            </View>
          </View>
        </TouchableOpacity>
        {/* Manual Connection */}
             <TouchableOpacity
          style={styles.methodCard}
          onPress={handleCardPress}
          activeOpacity={0.85}
        >
          <View style={styles.cardContent}>
            <View style={[styles.iconBox, styles.iconBoxManual]}>
              {/* manual  Icon */}
              <Text style={styles.btSymbol}><QR /></Text>
            </View>
            <View style={styles.cardText}>
              <Text style={styles.cardTitle}>Manual / QR Code</Text>
              <Text style={styles.cardDescription}>
                Scan device QR code for instant setup.Quick and secure pairing with registered devices.
              </Text>
              <View style={styles.tagsRow}>
                <View style={styles.tag}>
                  <Text style={styles.tagText}>Instant Setup</Text>
                </View>
                <View style={styles.tag}>
                  <Text style={styles.tagText}>Enterprise Grade</Text>
                </View>
              </View>
            </View>
          </View>
        </TouchableOpacity>
        {/* Info Box */}
        <View style={styles.infoBox}>
          <View style={styles.infoHeader}>
            <View style={styles.infoIconCircle}>
              <Text style={styles.infoIconText}>i</Text>
            </View>
            <Text style={styles.infoTitle}>Before you start:</Text>
          </View>
          <Text style={styles.infoItem}>
               • Ensure your device is powered on and in pairing mode
          </Text>
          <Text style={styles.infoItem}>
          • Check that your phone's WiFi/Bluetooth is enabled
          </Text>
          <Text style={styles.infoItem}>
            • Keep your device close to your phone during setup
          </Text>
        </View>
      </ScrollView>

      {/* Access Denied Modal */}
      <Modal
        visible={showModal}
        transparent
        animationType="fade"
        onRequestClose={() => setShowModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalBox}>
            <TouchableOpacity
              style={styles.modalClose}
              onPress={() => setShowModal(false)}
            >
              <Text style={styles.modalCloseText}>✕</Text>
            </TouchableOpacity>
            <View style={styles.modalBody}>
              <View style={styles.modalAlertIconCircle}>
                <Text style={styles.modalAlertIconText}>!</Text>
              </View>
              <Text style={styles.modalMessage}>
                You Don't have access Need to contact the Administrator
              </Text>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#f2f2f7',
  },
  container: {
    flex: 1,
  },
  contentContainer: {
    padding: 16,
    paddingBottom: 32,
  },

  // Steps
  stepsCard: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 14,
    paddingVertical: 14,
    paddingHorizontal: 6,
    marginBottom: 24,
    alignItems: 'center',
    justifyContent: 'space-between',
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  stepItem: {
    alignItems: 'center',
    flex: 1,
  },
  stepCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#e4e4e4',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 5,
  },
  stepCircleActive: {
    backgroundColor: '#4a7c59',
  },
  stepCircleCompleted: {
    backgroundColor: '#4a7c59',
  },
  stepNumber: {
    fontSize: 13,
    fontWeight: '600',
    color: '#999',
  },
  stepNumberActive: {
    color: '#fff',
  },
  stepLabel: {
    fontSize: 10,
    color: '#aaa',
    fontWeight: '400',
  },
  stepLabelActive: {
    color: '#333',
    fontWeight: '600',
  },

  // Section Title
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1a1a1a',
    marginBottom: 16,
  },

  // Method Cards
  methodCard: {
    backgroundColor: '#fff',
    borderRadius: 14,
    padding: 16,
    marginBottom: 14,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  cardContent: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  iconBox: {
    width: 52,
    height: 52,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
    flexShrink: 0,
  },
  iconBoxWifi: {
    backgroundColor: '#ddeef8',
  },
  iconBoxBluetooth: {
    backgroundColor: '#ede8f8',
  },
iconBoxManual:{
  backgroundColor:"#FFEDD4",
  borderColor:"#9E6600",
},
  // WiFi icon using nested Views
  wifiIcon: {
    alignItems: 'center',
    justifyContent: 'flex-end',
    height: 28,
    width: 28,
  },
  wifiArc: {
    borderWidth: 2,
    borderColor: '#3a8fc7',
    borderRadius: 50,
    position: 'absolute',
    borderBottomColor: 'transparent',
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
  },
  wifiArc1: {
    width: 28,
    height: 28,
    top: 0,
  },
  wifiArc2: {
    width: 20,
    height: 20,
    top: 4,
  },
  wifiArc3: {
    width: 12,
    height: 12,
    top: 8,
  },
  wifiDot: {
    width: 5,
    height: 5,
    borderRadius: 3,
    backgroundColor: '#3a8fc7',
    position: 'absolute',
    bottom: 0,
  },

  // Bluetooth icon
  btSymbol: {
    fontSize: 24,
    color: '#7b3fc4',
    fontWeight: '700',
  },
  manualSymbol: {
    fontSize: 24,
    color: '#FFEDD4',
    fontWeight: '700',
  },

  cardText: {
    flex: 1,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1a1a1a',
    marginBottom: 5,
  },
  cardDescription: {
    fontSize: 13,
    color: '#666',
    lineHeight: 19,
    marginBottom: 10,
  },
  tagsRow: {
    flexDirection: 'row',
    gap: 8,
  },
  tag: {
    borderWidth: 1,
    borderColor: '#d0d0d0',
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 4,
    backgroundColor: '#fff',
  },
  tagText: {
    fontSize: 12,
    color: '#444',
    fontWeight: '500',
  },

  // Info Box
  infoBox: {
    backgroundColor: '#eef3fb',
    borderRadius: 14,
    padding: 16,
    marginTop: 4,
    borderColor: '#BEDBFF',
    borderWidth:0.5,   
  },
  infoHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  infoIconCircle: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 1.5,
    borderColor: '#3b5bdb',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
  },
  infoIconText: {
    fontSize: 11,
    color: '#3b5bdb',
    fontWeight: '700',
  },
  infoTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#3b5bdb',
  },
  infoItem: {
    fontSize: 13,
    color: '#3b5bdb',
    lineHeight: 22,
    paddingLeft: 4,
  },

  // Modal
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.35)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 28,
  },
  modalBox: {
    backgroundColor: '#fffbea',
    borderRadius: 16,
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 20,
    width: '100%',
    maxWidth: 360,
    shadowColor: '#000',
    shadowOpacity: 0.18,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: 8 },
    elevation: 12,
    borderColor:"#9E6600",
    borderWidth:1
  },
  modalClose: {
    alignSelf: 'flex-end',
    padding: 2,
    marginBottom: 4,
  },
  modalCloseText: {
    fontSize: 16,
    color: '#9E6600',
    fontWeight: '600',
  },
  modalBody: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingBottom: 4,
  },
  modalAlertIconCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#e07000',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
    flexShrink: 0,
  },
  modalAlertIconText: {
    fontSize: 13,
    color: '#e07000',
    fontWeight: '700',
  },
  modalMessage: {
    flex: 1,
    fontSize: 14,
    color: '#7a4f00',
    fontWeight: '500',
    lineHeight: 21,
  },
});