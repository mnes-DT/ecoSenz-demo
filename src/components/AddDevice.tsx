import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  TextInput,
  Switch,
  ActivityIndicator,
} from 'react-native';
import Header from './Header';

const AddDeviceFlow = ({onBack,  goHome}) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [deviceData, setDeviceData] = useState({
    name: '',
    type: '',
    manufacturer: '',
    modelNumber: '',
    serialNumber: '',
    location: '',
    zone: '',
    ratedCapacity: '',
    protocol: '',
    broker: '',
    topic: '',
  });

  const [parameters, setParameters] = useState([
    { id: 1, enabled: true, parameter: 'Voltage', register: '40001', unit: 'V' },
    { id: 2, enabled: true, parameter: 'Current', register: '40002', unit: 'A' },
    { id: 3, enabled: true, parameter: 'Power', register: '40003', unit: 'kW' },
    { id: 4, enabled: true, parameter: 'Energy', register: '40004', unit: 'kWh' },
    { id: 5, enabled: false, parameter: 'Power Factor', register: '40005', unit: '' },
    { id: 6, enabled: false, parameter: 'Frequency', register: '40006', unit: 'Hz' },
  ]);

  const [connectionStatus, setConnectionStatus] = useState(null);
  const [isConnecting, setIsConnecting] = useState(false);

  const steps = [
    { id: 1, name: 'Device Details', icon: '🔌' },
    { id: 2, name: 'Protocol Setup', icon: '🔧' },
    { id: 3, name: 'Connection Test', icon: '⚡' },
    { id: 4, name: 'Parameter Map', icon: '📍' },
    { id: 5, name: 'Review & Save', icon: '✓' },
  ];

  const deviceTypes = [
    { id: 'energy_meter', name: 'Energy Meter', icon: '⚡' },
    { id: 'inverter', name: 'Inverter', icon: '🔄' },
    { id: 'hvac', name: 'HVAC System', icon: '❄️' },
    { id: 'lighting', name: 'Lighting', icon: '💡' },
    { id: 'iot_sensor', name: 'IoT Sensor', icon: '📡' },
    { id: 'appliance', name: 'Appliance', icon: '☕' },
  ];

  const protocols = [
    { id: 'modbus_tcp', name: 'Modbus TCP', description: 'Industrial standard for meters and PLCs' },
    { id: 'modbus_rtu', name: 'Modbus RTU', description: 'Serial communication via RS485' },
    { id: 'mqtt', name: 'MQTT', description: 'Lightweight IoT messaging protocol' },
    { id: 'rest_api', name: 'REST API', description: 'HTTP-based cloud integration' },
    { id: 'gateway', name: 'Gateway-based', description: 'Connected via IoT gateway' },
  ];

  const toggleParameter = (id) => {
    setParameters(parameters.map(param =>
      param.id === id ? { ...param, enabled: !param.enabled } : param
    ));
  };

  const testConnection = () => {
    setIsConnecting(true);
    setConnectionStatus(null);
    
    setTimeout(() => {
      setIsConnecting(false);
      setConnectionStatus('success');
    }, 2000);
  };

  const renderProgressBar = () => {
    return (
        
      <View style={styles.progressContainer}>
        {steps.map((step, index) => (
          <View key={step.id} style={styles.stepWrapper}>
            <View style={styles.stepItem}>
              <View style={[
                styles.stepCircle,
                currentStep > step.id && styles.stepCircleComplete,
                currentStep === step.id && styles.stepCircleActive,
              ]}>
                {currentStep > step.id ? (
                  <Text style={styles.stepCheckmark}>✓</Text>
                ) : (
                  <Text style={[
                    styles.stepIcon,
                    currentStep === step.id && styles.stepIconActive,
                  ]}>
                    {step.icon}
                  </Text>
                )}
              </View>
              <Text style={[
                styles.stepLabel,
                currentStep === step.id && styles.stepLabelActive,
              ]}>
                {step.name}
              </Text>
            </View>
            {index < steps.length - 1 && (
              <View style={[
                styles.stepConnector,
                currentStep > step.id && styles.stepConnectorComplete,
              ]} />
            )}
          </View>
        ))}
      </View>
  
    );
  };

  const renderStep1 = () => (
    <View style={styles.contentCard}>
      <View style={styles.infoBox}>
        <Text style={styles.infoIcon}>ℹ️</Text>
        <View style={styles.infoContent}>
          <Text style={styles.infoTitle}>Device Registration</Text>
          <Text style={styles.infoText}>
            Enter basic device information. Serial number is required for device identification.
          </Text>
        </View>
      </View>

      <Text style={styles.label}>Device Name <Text style={styles.required}>*</Text></Text>
      <TextInput
        style={styles.input}
        placeholder="e.g., Main Floor Energy Meter"
        placeholderTextColor="#9CA3AF"
        value={deviceData.name}
        onChangeText={(text) => setDeviceData({ ...deviceData, name: text })}
      />

      <Text style={styles.label}>Device Type <Text style={styles.required}>*</Text></Text>
      <View style={styles.deviceTypeGrid}>
        {deviceTypes.map((type) => (
          <TouchableOpacity
            key={type.id}
            style={[
              styles.deviceTypeCard,
              deviceData.type === type.id && styles.deviceTypeCardActive,
            ]}
            onPress={() => setDeviceData({ ...deviceData, type: type.id })}
          >
            <Text style={styles.deviceTypeIcon}>{type.icon}</Text>
            <Text style={[
              styles.deviceTypeName,
              deviceData.type === type.id && styles.deviceTypeNameActive,
            ]}>
              {type.name}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.rowInputs}>
        <View style={styles.halfWidth}>
          <Text style={styles.label}>Manufacturer <Text style={styles.required}>*</Text></Text>
          <TextInput
            style={styles.input}
            placeholder="e.g., PM5560"
            placeholderTextColor="#9CA3AF"
            value={deviceData.manufacturer}
            onChangeText={(text) => setDeviceData({ ...deviceData, manufacturer: text })}
          />
        </View>
        <View style={styles.halfWidth}>
          <Text style={styles.label}>Model Number</Text>
          <TextInput
            style={styles.input}
            placeholder="e.g., PM5560"
            placeholderTextColor="#9CA3AF"
            value={deviceData.modelNumber}
            onChangeText={(text) => setDeviceData({ ...deviceData, modelNumber: text })}
          />
        </View>
      </View>

      <Text style={styles.label}>Serial / Device ID <Text style={styles.required}>*</Text></Text>
      <TextInput
        style={styles.input}
        placeholder="e.g., SN2024-ABC-12345"
        placeholderTextColor="#9CA3AF"
        value={deviceData.serialNumber}
        onChangeText={(text) => setDeviceData({ ...deviceData, serialNumber: text })}
      />

      <View style={styles.rowInputs}>
        <View style={styles.halfWidth}>
          <Text style={styles.label}>Location / Floor <Text style={styles.required}>*</Text></Text>
          <TextInput
            style={styles.input}
            placeholder=""
            placeholderTextColor="#9CA3AF"
            value={deviceData.location}
            onChangeText={(text) => setDeviceData({ ...deviceData, location: text })}
          />
        </View>
        <View style={styles.halfWidth}>
          <Text style={styles.label}>Zone / Tag</Text>
          <TextInput
            style={styles.input}
            placeholder=""
            placeholderTextColor="#9CA3AF"
            value={deviceData.zone}
            onChangeText={(text) => setDeviceData({ ...deviceData, zone: text })}
          />
        </View>
      </View>

      <Text style={styles.label}>Rated Capacity / Power (kW)</Text>
      <TextInput
        style={styles.input}
        placeholder="e.g., 15.5"
        placeholderTextColor="#9CA3AF"
        keyboardType="decimal-pad"
        value={deviceData.ratedCapacity}
        onChangeText={(text) => setDeviceData({ ...deviceData, ratedCapacity: text })}
      />

      <TouchableOpacity
        style={styles.nextButton}
        onPress={() => setCurrentStep(2)}
      >
        <Text style={styles.nextButtonText}>Next Step</Text>
      </TouchableOpacity>
    </View>
  );

  const renderStep2 = () => (
    <View style={styles.contentCard}>
      <Text style={styles.sectionTitle}>Communication Protocol</Text>

      {protocols.map((protocol) => (
        <TouchableOpacity
          key={protocol.id}
          style={[
            styles.protocolCard,
            deviceData.protocol === protocol.id && styles.protocolCardActive,
          ]}
          onPress={() => setDeviceData({ ...deviceData, protocol: protocol.id })}
        >
          <Text style={styles.protocolIcon}>🔧</Text>
          <View style={styles.protocolContent}>
            <Text style={styles.protocolName}>{protocol.name}</Text>
            <Text style={styles.protocolDescription}>{protocol.description}</Text>
          </View>
        </TouchableOpacity>
      ))}

      <View style={styles.buttonRow}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => setCurrentStep(1)}
        >
          <Text style={styles.backButtonText}>Back</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.nextButton}
          onPress={() => setCurrentStep(3)}
        >
          <Text style={styles.nextButtonText}>Next Step</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  const renderStep3 = () => (
    <View style={styles.contentCard}>
      <Text style={styles.sectionTitle}>Connection Validation</Text>

      <View style={styles.connectionInfo}>
        <View style={styles.connectionRow}>
          <Text style={styles.connectionLabel}>Protocol:</Text>
          <Text style={styles.connectionValue}>MQTT</Text>
        </View>
        <View style={styles.connectionRow}>
          <Text style={styles.connectionLabel}>Broker:</Text>
          <Text style={styles.connectionValue}>mqtt://broker.example.com</Text>
        </View>
        <View style={styles.connectionRow}>
          <Text style={styles.connectionLabel}>Topic:</Text>
          <Text style={styles.connectionValue}>meter 1</Text>
        </View>
      </View>

      <TouchableOpacity
        style={styles.testButton}
        onPress={testConnection}
        disabled={isConnecting}
      >
        {isConnecting ? (
          <>
            <ActivityIndicator color="#FFFFFF" style={{ marginRight: 8 }} />
            <Text style={styles.testButtonText}>Testing...</Text>
          </>
        ) : (
          <>
            <Text style={styles.testButtonIcon}>⚡</Text>
            <Text style={styles.testButtonText}>Test Connection</Text>
          </>
        )}
      </TouchableOpacity>

      {connectionStatus === null && !isConnecting && (
        <View style={styles.statusBox}>
          <Text style={styles.statusIcon}>ℹ️</Text>
          <View style={styles.statusContent}>
            <Text style={styles.statusTitle}>Ready to Test</Text>
            <Text style={styles.statusText}>
              Click "Test Connection" to verify device connectivity before proceeding
            </Text>
          </View>
        </View>
      )}

      {connectionStatus === 'success' && (
        <View style={[styles.statusBox, styles.statusBoxSuccess]}>
          <Text style={styles.statusIconSuccess}>✓</Text>
          <View style={styles.statusContent}>
            <Text style={styles.statusTitleSuccess}>Connection Successful!</Text>
            <Text style={styles.statusTextSuccess}>
              Device is responding and ready to send data
            </Text>
            <View style={styles.statusDetails}>
              <View style={styles.statusRow}>
                <Text style={styles.statusDetailLabel}>Response Time:</Text>
                <Text style={styles.statusDetailValue}>81 ms</Text>
              </View>
              <View style={styles.statusRow}>
                <Text style={styles.statusDetailLabel}>Status:</Text>
                <Text style={styles.statusDetailValueGreen}>✓ Online</Text>
              </View>
            </View>
          </View>
        </View>
      )}

      <View style={styles.buttonRow}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => setCurrentStep(2)}
        >
          <Text style={styles.backButtonText}>Back</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.nextButton, !connectionStatus && styles.nextButtonDisabled]}
          onPress={() => connectionStatus && setCurrentStep(4)}
          disabled={!connectionStatus}
        >
          <Text style={styles.nextButtonText}>Next Step</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  const renderStep4 = () => {
    const enabledCount = parameters.filter(p => p.enabled).length;
    
    return (
      <View style={styles.contentCard}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Data Parameter Mapping</Text>
          <View style={styles.enabledBadge}>
            <Text style={styles.enabledText}>{enabledCount} enabled</Text>
          </View>
        </View>

        {parameters.map((param) => (
          <View
            key={param.id}
            style={[
              styles.parameterCard,
              param.enabled && styles.parameterCardEnabled,
            ]}
          >
            <Switch
              value={param.enabled}
              onValueChange={() => toggleParameter(param.id)}
              trackColor={{ false: '#E5E7EB', true: '#86EFAC' }}
              thumbColor={param.enabled ? '#16A34A' : '#F3F4F6'}
              ios_backgroundColor="#E5E7EB"
            />
            <View style={styles.parameterContent}>
              <Text style={styles.parameterLabel}>Parameter</Text>
              <Text style={styles.parameterValue}>{param.parameter}</Text>
            </View>
            <View style={styles.parameterContent}>
              <Text style={styles.parameterLabel}>Register/Key</Text>
              <Text style={styles.parameterValue}>{param.register}</Text>
            </View>
            <View style={styles.parameterContent}>
              <Text style={styles.parameterLabel}>Unit</Text>
              <Text style={styles.parameterValue}>{param.unit || '-'}</Text>
            </View>
          </View>
        ))}

        <View style={styles.infoBox}>
          <Text style={styles.infoIcon}>ℹ️</Text>
          <Text style={styles.infoText}>
            Enable only the parameters you want to monitor. You can modify these settings later from device settings.
          </Text>
        </View>

        <View style={styles.buttonRow}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => setCurrentStep(3)}
          >
            <Text style={styles.backButtonText}>Back</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.nextButton}
            onPress={() => setCurrentStep(5)}
          >
            <Text style={styles.nextButtonText}>Next Step</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  const renderStep5 = () => {
    const enabledParams = parameters.filter(p => p.enabled);
    
    return (
      <View style={styles.contentCard}>
        <Text style={styles.sectionTitle}>Review Configuration</Text>

        <View style={styles.reviewSection}>
          <Text style={styles.reviewSectionTitle}>Device Information</Text>
          <View style={styles.reviewRow}>
            <Text style={styles.reviewLabel}>Name:</Text>
            <Text style={styles.reviewValue}>main floor</Text>
          </View>
          <View style={styles.reviewRow}>
            <Text style={styles.reviewLabel}>Type:</Text>
            <Text style={styles.reviewValue}>Energy Meter</Text>
          </View>
          <View style={styles.reviewRow}>
            <Text style={styles.reviewLabel}>Manufacturer:</Text>
            <Text style={styles.reviewValue}>Johnson Controls</Text>
          </View>
          <View style={styles.reviewRow}>
            <Text style={styles.reviewLabel}>Serial Number:</Text>
            <Text style={styles.reviewValue}>SN-27377-hhhs</Text>
          </View>
          <View style={styles.reviewRow}>
            <Text style={styles.reviewLabel}>Location:</Text>
            <Text style={styles.reviewValue}>Server Room</Text>
          </View>
          <View style={styles.reviewRow}>
            <Text style={styles.reviewLabel}>Zone:</Text>
            <Text style={styles.reviewValue}>Meeting Rooms</Text>
          </View>
        </View>

        <View style={styles.reviewSection}>
          <Text style={styles.reviewSectionTitle}>Communication Setup</Text>
          <View style={styles.reviewRow}>
            <Text style={styles.reviewLabel}>Protocol:</Text>
            <Text style={styles.reviewValue}>MQTT</Text>
          </View>
          <View style={styles.reviewRow}>
            <Text style={styles.reviewLabel}>Topic:</Text>
            <Text style={styles.reviewValue}>meter 1</Text>
          </View>
          <View style={styles.reviewRow}>
            <Text style={styles.reviewLabel}>Connection:</Text>
            <View style={styles.verifiedBadge}>
              <Text style={styles.verifiedIcon}>✓</Text>
              <Text style={styles.verifiedText}>Verified</Text>
            </View>
          </View>
        </View>

        <View style={styles.reviewSection}>
          <Text style={styles.reviewSectionTitle}>Monitored Parameters</Text>
          <View style={styles.parameterChips}>
            {enabledParams.map((param) => (
              <View key={param.id} style={styles.paramChip}>
                <Text style={styles.paramChipText}>{param.parameter} ({param.unit})</Text>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.readyBox}>
          <Text style={styles.readyIcon}>✓</Text>
          <View style={styles.readyContent}>
            <Text style={styles.readyTitle}>Ready to Activate</Text>
            <Text style={styles.readyText}>
              Device configuration is complete. Click "Activate Device" to start monitoring. Data will appear within 2 minutes.
            </Text>
          </View>
        </View>

        <View style={styles.buttonRow}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => setCurrentStep(4)}
          >
            <Text style={styles.backButtonText}>Back</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.activateButton}
            onPress={() => setCurrentStep(6)}
          >
            <Text style={styles.activateButtonText}>Activate Device</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  const renderStep6 = () => (
    <View style={styles.successContainer}>
      <View style={styles.successCard}>
        <View style={styles.successIcon}>
          <Text style={styles.successCheckmark}>✓</Text>
        </View>

        <Text style={styles.successTitle}>Device Connected Successfully!</Text>
        <Text style={styles.successMessage}>
          main floor is now being monitored. Data will appear within 2 minutes.
        </Text>

        {/* <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#65A30D" />
          <Text style={styles.loadingText}>Initializing data stream...</Text>
        </View> */}
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
        <Header
            title="Add Devices"
            showBack
              goHome={goHome} 
        // subtitle='Manual device registration & configuration'
            onBack={onBack}
       />
      <View style={styles.header}>
        {/* <TouchableOpacity style={styles.backIcon}>
          <Text style={styles.backIconText}>←</Text>
        </TouchableOpacity> */}
        <View>
          {/* <Text style={styles.headerTitle}>Add New Device</Text> */}
          <Text style={styles.headerTitle}>Manual device registration & configuration</Text>
        </View>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {currentStep < 6 && renderProgressBar()}
        
        {currentStep === 1 && renderStep1()}
        {currentStep === 2 && renderStep2()}
        {currentStep === 3 && renderStep3()}
        {currentStep === 4 && renderStep4()}
        {currentStep === 5 && renderStep5()}
        {currentStep === 6 && renderStep6()}

        <View style={{ height: 30 }} />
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
    paddingHorizontal: 16,
    paddingVertical: 16,
    // backgroundColor: '#FFFFFF',
    // borderBottomWidth: 1,
    // borderBottomColor: '#E5E7EB',
  },
  backIcon: {
    marginRight: 12,
  },
  backIconText: {
    fontSize: 24,
    color: '#111827',
  },
  headerTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#111827',
  },
  headerSubtitle: {
    fontSize: 13,
    color: '#6B7280',
    marginTop: 2,
  },
  scrollView: {
    flex: 1,
    paddingHorizontal: 16,
  },
  progressContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    marginTop: 16,
    marginBottom: 16,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  stepWrapper: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  stepItem: {
    alignItems: 'center',
    flex: 1,
  },
  stepCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#E5E7EB',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  stepCircleActive: {
    backgroundColor: '#65A30D',
  },
  stepCircleComplete: {
    backgroundColor: '#65A30D',
  },
  stepIcon: {
    fontSize: 20,
  },
  stepIconActive: {
    fontSize: 20,
  },
  stepCheckmark: {
    fontSize: 24,
    color: '#FFFFFF',
    fontWeight: '700',
  },
  stepLabel: {
    fontSize: 11,
    color: '#6B7280',
    textAlign: 'center',
    fontWeight: '500',
  },
  stepLabelActive: {
    color: '#65A30D',
    fontWeight: '600',
  },
  stepConnector: {
    height: 2,
    flex: 0.3,
    backgroundColor: '#E5E7EB',
    marginTop: -28,
  },
  stepConnectorComplete: {
    backgroundColor: '#65A30D',
  },
  contentCard: {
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
  infoBox: {
    flexDirection: 'row',
    backgroundColor: '#EFF6FF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 24,
  },
  infoIcon: {
    fontSize: 20,
    marginRight: 12,
  },
  infoContent: {
    flex: 1,
  },
  infoTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1E40AF',
    marginBottom: 4,
  },
  infoText: {
    fontSize: 13,
    color: '#1E40AF',
    lineHeight: 18,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 8,
    marginTop: 12,
  },
  required: {
    color: '#DC2626',
  },
  input: {
    backgroundColor: '#F9FAFB',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 15,
    color: '#111827',
  },
  deviceTypeGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginBottom: 12,
  },
  deviceTypeCard: {
    width: '31%',
    aspectRatio: 1,
    backgroundColor: '#F9FAFB',
    borderWidth: 1.5,
    borderColor: '#E5E7EB',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 12,
  },
  deviceTypeCardActive: {
    backgroundColor: '#F0F9E8',
    borderColor: '#65A30D',
  },
  deviceTypeIcon: {
    fontSize: 28,
    marginBottom: 8,
  },
  deviceTypeName: {
    fontSize: 12,
    fontWeight: '500',
    color: '#6B7280',
    textAlign: 'center',
  },
  deviceTypeNameActive: {
    color: '#65A30D',
    fontWeight: '600',
  },
  rowInputs: {
    flexDirection: 'row',
    gap: 12,
  },
  halfWidth: {
    flex: 1,
  },
  nextButton: {
    backgroundColor: '#65A30D',
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 24,
    flex: 1,
  },
  nextButtonDisabled: {
    backgroundColor: '#D1D5DB',
  },
  nextButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 20,
  },
  protocolCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F9FAFB',
    borderWidth: 1.5,
    borderColor: '#E5E7EB',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
  },
  protocolCardActive: {
    backgroundColor: '#F0F9E8',
    borderColor: '#65A30D',
  },
  protocolIcon: {
    fontSize: 24,
    marginRight: 12,
  },
  protocolContent: {
    flex: 1,
  },
  protocolName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 4,
  },
  protocolDescription: {
    fontSize: 13,
    color: '#6B7280',
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 24,
  },
  backButton: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderWidth: 1.5,
    borderColor: '#E5E7EB',
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
  },
  backButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#6B7280',
  },
  connectionInfo: {
    backgroundColor: '#F9FAFB',
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
  },
  connectionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
  },
  connectionLabel: {
    fontSize: 14,
    color: '#6B7280',
  },
  connectionValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#111827',
  },
  testButton: {
    backgroundColor: '#65A30D',
    borderRadius: 12,
    paddingVertical: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  testButtonIcon: {
    fontSize: 18,
    marginRight: 8,
  },
  testButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  statusBox: {
    flexDirection: 'row',
    backgroundColor: '#F3F4F6',
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
  },
  statusBoxSuccess: {
    backgroundColor: '#ECFDF5',
  },
  statusIcon: {
    fontSize: 20,
    marginRight: 12,
  },
  statusIconSuccess: {
    fontSize: 24,
    color: '#16A34A',
    marginRight: 12,
  },
  statusContent: {
    flex: 1,
  },
  statusTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#6B7280',
    marginBottom: 4,
  },
  statusTitleSuccess: {
    fontSize: 16,
    fontWeight: '700',
    color: '#16A34A',
    marginBottom: 6,
  },
  statusText: {
    fontSize: 13,
    color: '#6B7280',
    lineHeight: 18,
  },
  statusTextSuccess: {
    fontSize: 14,
    color: '#16A34A',
    lineHeight: 20,
    marginBottom: 12,
  },
  statusDetails: {
    gap: 8,
  },
  statusRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  statusDetailLabel: {
    fontSize: 13,
    color: '#16A34A',
  },
  statusDetailValue: {
    fontSize: 13,
    fontWeight: '600',
    color: '#16A34A',
  },
  statusDetailValueGreen: {
    fontSize: 13,
    fontWeight: '600',
    color: '#16A34A',
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  enabledBadge: {
    backgroundColor: '#F3F4F6',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  enabledText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#6B7280',
  },
  parameterCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F9FAFB',
    borderWidth: 1.5,
    borderColor: '#E5E7EB',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    gap: 12,
  },
  parameterCardEnabled: {
    backgroundColor: '#F0F9E8',
    borderColor: '#84CC16',
  },
  parameterContent: {
    flex: 1,
  },
  parameterLabel: {
    fontSize: 11,
    color: '#6B7280',
    marginBottom: 4,
  },
  parameterValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#111827',
  },
  reviewSection: {
    marginBottom: 24,
  },
  reviewSectionTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#6B7280',
    marginBottom: 12,
  },
  reviewRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
  },
  reviewLabel: {
    fontSize: 14,
    color: '#6B7280',
  },
  reviewValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#111827',
    textAlign: 'right',
    flex: 1,
    marginLeft: 16,
  },
  verifiedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ECFDF5',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  verifiedIcon: {
    fontSize: 12,
    color: '#16A34A',
    marginRight: 4,
  },
  verifiedText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#16A34A',
  },
  parameterChips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  paramChip: {
    backgroundColor: '#F3F4F6',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  paramChipText: {
    fontSize: 12,
    color: '#6B7280',
    fontWeight: '500',
  },
  readyBox: {
    flexDirection: 'row',
    backgroundColor: '#F0F9E8',
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
    borderWidth: 1.5,
    borderColor: '#84CC16',
  },
  readyIcon: {
    fontSize: 24,
    color: '#65A30D',
    marginRight: 12,
  },
  readyContent: {
    flex: 1,
  },
  readyTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#65A30D',
    marginBottom: 6,
  },
  readyText: {
    fontSize: 13,
    color: '#65A30D',
    lineHeight: 18,
  },
  activateButton: {
    backgroundColor: '#65A30D',
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
    flex: 1,
  },
  activateButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  successContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 60,
  },
  successCard: {
    backgroundColor: '#F0F9E8',
    borderRadius: 16,
    padding: 40,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#84CC16',
    width: '100%',
  },
  successIcon: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#65A30D',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
  },
  successCheckmark: {
    fontSize: 40,
    color: '#FFFFFF',
    fontWeight: '700',
  },
  successTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#65A30D',
    textAlign: 'center',
    marginBottom: 12,
  },
  successMessage: {
    fontSize: 15,
    color: '#65A30D',
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 32,
  },
  loadingContainer: {
    alignItems: 'center',
  },
  loadingText: {
    fontSize: 14,
    color: '#65A30D',
    marginTop: 12,
  },
});

export default AddDeviceFlow;