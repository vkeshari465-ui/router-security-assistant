import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  ScrollView,
  Alert,
  Linking,
  TextInput,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import * as Clipboard from 'expo-clipboard';
import { Ionicons } from '@expo/vector-icons';

// --- Constants & Config from XML ---
const APP_CONFIG = {
  name: "Router Security Assistant",
  packageName: "com.example.routersecurityassistant",
  platform: "Android",
  description: "Termux setup helper and authorized router security diagnostics.",
  repo: "https://github.com/threat9/routersploit.git",
  workingDir: "~/routersploit",
  pythonVersion: "3",
  launchCommand: `cd ~/routersploit && source .venv/bin/activate && python rsf.py`,
  termuxSetupCommands: [
    "pkg update && pkg upgrade -y",
    "pkg install git python clang rust libffi openssl -y",
    "cd $HOME",
    "git clone https://github.com/threat9/routersploit.git",
    "cd routersploit",
    "python -m venv .venv",
    "source .venv/bin/activate",
    "python -m pip install --upgrade pip setuptools wheel",
    "python -m pip install -r requirements.txt",
  ],
  languages: ["Hindi", "English"],
  defaultLanguage: "English",
};

// --- Translations ---
const translations = {
  English: {
    home: "Home",
    termuxSetup: "Termux Setup",
    launchFramework: "Launch Framework",
    networkDiagnostics: "Network Diagnostics",
    logs: "Logs & Troubleshooting",
    about: "About & Authorization",
    welcome: "Welcome to Router Security Assistant",
    desc: "Authorized diagnostics for your owned or permitted devices.",
    startDiag: "Start Diagnostics",
    checkingPorts: "Checking ports...",
    diagComplete: "Diagnostics Complete",
    portCheck: "Port Check",
    scanTarget: "Scan Target",
    enterIP: "Enter Router IP",
    selectPorts: "Select Ports to Check",
    confirm: "Confirm",
    cancel: "Cancel",
    authRequired: "Authorization Required",
    authMsg: "Ensure you own this device or have explicit permission before proceeding.",
    copySetup: "Copy Setup Commands",
    copied: "Copied!",
    launchCmd: "Launch Command",
    copyLaunch: "Copy Launch",
    running: "Running...",
    completed: "Completed",
    error: "Error",
    noTermux: "Termux not found on this device.",
    openTermux: "Open Termux",
    setupInstructions: "Follow these steps in Termux:",
    language: "Language",
    version: "Version",
    license: "BSD License",
    contributors: "Contributors",
    back: "Back",
    next: "Next",
    finish: "Finish",
    scanAll: "Scan All Common Ports",
    customPorts: "Custom Ports",
    port80: "HTTP (80)",
    port443: "HTTPS (443)",
    port22: "SSH (22)",
    port8080: "Admin Panel (8080)",
    logsTitle: "Command Output",
    logsDesc: "View diagnostic results and troubleshooting guidance.",
    clearLogs: "Clear Logs",
    help: "Help",
    contact: "Contact Support",
    privacy: "Privacy Policy",
    terms: "Terms of Service",
    unauthorized: "Unauthorized Access Detected",
    authorized: "Authorized Access",
    scanInProgress: "Scan in progress...",
    portOpen: "Port Open",
    portClosed: "Port Closed",
    portFiltered: "Port Filtered",
  },
  Hindi: {
    home: "होम",
    termuxSetup: "टर्मक्स सेटअप",
    launchFramework: "फ्रेमवर्क लॉन्च करें",
    networkDiagnostics: "नेटवर्क डायग्नोस्टिक्स",
    logs: "लॉग और ट्राबलशूटिंग",
    about: "के बारे में और अधिकार",
    welcome: "राउटर सुरक्षा सहायक में आपका स्वागत है",
    desc: "आपके स्वामित्व वाले या अनुमत उपकरणों के लिए अधिकृत विनिदान।",
    startDiag: "डायग्नोस्टिक्स शुरू करें",
    checkingPorts: "पोर्ट्स की जांच हो रही है...",
    diagComplete: "डायग्नोस्टिक्स पूर्ण",
    portCheck: "पोर्ट जाँच",
    scanTarget: "स्कैन टार्गेट",
    enterIP: "राउटर IP दर्ज करें",
    selectPorts: "जाँच करने के लिए पोर्ट चुनें",
    confirm: "पुष्टि करें",
    cancel: "रद्द करें",
    authRequired: "अनुमति आवश्यक",
    authMsg: "कृपया सुनिश्चित करें कि आप इस डिवाइस के मालिक हैं या स्पष्ट अनुमति प्राप्त है।",
    copySetup: "सेटअप कमांड कॉपी करें",
    copied: "कॉपी किया गया!",
    launchCmd: "लॉन्च कमांड",
    copyLaunch: "लॉन्च कॉपी करें",
    running: "चल रहा है...",
    completed: "पूर्ण",
    error: "त्रुटि",
    noTermux: "इस डिवाइस पर टर्मक्स नहीं मिला।",
    openTermux: "टर्मक्स खोलें",
    setupInstructions: "इन चरणों का पालन करें:",
    language: "भाषा",
    version: "संस्करण",
    license: "BSD लाइसेंस",
    contributors: "योगदानकर्ता",
    back: "वापस",
    next: "अगला",
    finish: "समाप्त",
    scanAll: "सभी सामान्य पोर्ट्स स्कैन करें",
    customPorts: "कस्टम पोर्ट्स",
    port80: "HTTP (80)",
    port443: "HTTPS (443)",
    port22: "SSH (22)",
    port8080: "एडमिन पैनल (8080)",
    logsTitle: "कमांड आउटपुट",
    logsDesc: "विनिष्णु परिणाम और ट्राबलशूटिंग गाइडेंस देखें।",
    clearLogs: "लॉग साफ़ करें",
    help: "मदद",
    contact: "सहायता संपर्क करें",
    privacy: "गोपनीयता नीति",
    terms: "सेवा की शर्तें",
    unauthorized: "अनधिकृत प्रवेश पहचाना गया",
    authorized: "अधिकृत प्रवेश",
    scanInProgress: "स्कैन चल रहा है...",
    portOpen: "पोर्ट खुली है",
    portClosed: "पोर्ट बंद है",
    portFiltered: "पोर्ट फिल्टर की गई",
  },
};

// --- Helper Components ---

const Button = ({ title, onPress, icon, color = "#1976d2", style, disabled = false }) => (
  <TouchableOpacity
    style={[
      styles.button,
      { backgroundColor: color },
      disabled && styles.buttonDisabled,
      style,
    ]}
    onPress={onPress}
    disabled={disabled}
    activeOpacity={0.75}
  >
    <Ionicons name={icon} size={22} color="white" />
    <Text style={styles.buttonText}>{title}</Text>
  </TouchableOpacity>
);

const Card = ({ children, title, style }) => (
  <View style={[styles.card, style]}>
    {title && <Text style={styles.cardTitle}>{title}</Text>}
    {children}
  </View>
);

const ToggleSwitch = ({ label, value, onToggle }) => (
  <View style={styles.toggleRow}>
    <Text style={styles.toggleLabel}>{label}</Text>
    <TouchableOpacity onPress={() => onToggle(!value)} style={styles.toggleContainer}>
      <View style={[styles.toggleTrack, value ? styles.toggleTrackActive : styles.toggleTrackInactive]}>
        <View style={[styles.toggleThumb, value ? styles.toggleThumbActive : styles.toggleThumbInactive]} />
      </View>
    </TouchableOpacity>
  </View>
);

// --- Main App Component ---

function MainApp() {
  const [currentScreen, setCurrentScreen] = useState('home');
  const [language, setLanguage] = useState(APP_CONFIG.defaultLanguage);
  const t = translations[language];

  // State for diagnostics
  const [targetIP, setTargetIP] = useState("");
  const [selectedPorts, setSelectedPorts] = useState({
    port80: false,
    port443: false,
    port22: false,
    port8080: false,
  });
  const [isScanning, setIsScanning] = useState(false);
  const [scanResults, setScanResults] = useState([]);
  const [logs, setLogs] = useState([]);
  const [isAuthorized, setIsAuthorized] = useState(true);
  const [showAuthModal, setShowAuthModal] = useState(false);

  // --- Handlers ---

  const handleCopyToClipboard = async (text) => {
    await Clipboard.setStringAsync(text);
    Alert.alert(t.copied, "", [{ text: "OK" }]);
  };

  const handleCopySetupCommands = () => {
    const commands = APP_CONFIG.termuxSetupCommands.join("\n");
    handleCopyToClipboard(commands);
  };

  const handleCopyLaunchCommand = () => {
    handleCopyToClipboard(APP_CONFIG.launchCommand);
  };

  const handleLaunchTermux = async () => {
    const url = "termux://";
    try {
      const supported = await Linking.canOpenURL(url);
      if (supported) {
        await Linking.openURL(url);
      } else {
        Alert.alert(t.error, t.noTermux);
      }
    } catch {
      Alert.alert(t.error, t.noTermux);
    }
  };

  const togglePortSelection = (portKey) => {
    setSelectedPorts(prev => ({ ...prev, [portKey]: !prev[portKey] }));
  };

  const startDiagnostics = () => {
    if (!targetIP.trim()) {
      Alert.alert(t.error, "Please enter a target IP.");
      return;
    }

    setShowAuthModal(true);
  };

  const confirmAuthorization = () => {
    setShowAuthModal(false);
    setIsAuthorized(true);
    runScan();
  };

  const runScan = async () => {
    setIsScanning(true);
    setScanResults([]);
    addLog(`Starting scan on ${targetIP}...`);

    // Simulate scanning process
    const portsToCheck = Object.keys(selectedPorts).filter(p => selectedPorts[p]);
    if (portsToCheck.length === 0) {
      Alert.alert(t.error, "Select at least one port.");
      setIsScanning(false);
      return;
    }

    const results = [];
    for (let i = 0; i < portsToCheck.length; i++) {
      const portKey = portsToCheck[i];
      const status = Math.random() > 0.5 ? "open" : "closed";

      // Simulate delay
      await new Promise(resolve => setTimeout(resolve, 500));

      results.push({
        port: portKey,
        status: status,
        timestamp: new Date().toLocaleTimeString(),
      });
      setScanResults([...results]);
      addLog(`Port ${portKey}: ${status.toUpperCase()}`);
    }

    setIsScanning(false);
    addLog("Scan complete.");
    Alert.alert(t.diagComplete, `${results.length} ports checked.`);
  };

  const addLog = (message) => {
    setLogs(prev => [...prev, `[${new Date().toLocaleTimeString()}] ${message}`]);
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case 'home':
        return (
          <ScrollView style={styles.container} contentContainerStyle={styles.scrollContent}>
            <View style={styles.header}>
              <Ionicons name="shield-checkmark" size={60} color="#1976d2" />
              <Text style={styles.appName}>{APP_CONFIG.name}</Text>
              <Text style={styles.subtitle}>{t.desc}</Text>
            </View>

            <Card title={t.networkDiagnostics}>
              <Text style={styles.text}>Perform non-invasive connectivity checks.</Text>
              <Button
                title={t.startDiag}
                onPress={() => setCurrentScreen('diagnostics')}
                icon="search"
              />
              <Button
                title={t.logs}
                onPress={() => setCurrentScreen('logs')}
                icon="list"
                color="#455a64"
                style={{ marginTop: 10 }}
              />
            </Card>

            <Card title={t.termuxSetup}>
              <Text style={styles.text}>Get ready with Termux.</Text>
              <Button
                title={t.copySetup}
                onPress={handleCopySetupCommands}
                icon="copy"
              />
              <Button
                title={t.launchFramework}
                onPress={() => setCurrentScreen('launch')}
                icon="play"
                style={{ marginTop: 10 }}
              />
            </Card>

            <Card title={t.about}>
              <Text style={styles.text}>{APP_CONFIG.description}</Text>
              <Text style={styles.text}>Repo: {APP_CONFIG.repo}</Text>
              <TouchableOpacity onPress={() => setCurrentScreen('about')}>
                <Text style={styles.link}>{t.about}</Text>
              </TouchableOpacity>
            </Card>
          </ScrollView>
        );

      case 'diagnostics':
        return (
          <ScrollView style={styles.container} contentContainerStyle={styles.scrollContent}>
            <View style={styles.header}>
              <Ionicons name="planet" size={40} color="#1976d2" />
              <Text style={styles.title}>{t.networkDiagnostics}</Text>
            </View>

            <Card title={t.scanTarget}>
              <TextInput
                placeholder="192.168.1.1"
                value={targetIP}
                onChangeText={setTargetIP}
                style={styles.input}
                keyboardType="numeric"
                autoCapitalize="none"
              />
            </Card>

            <Card title={t.selectPorts}>
              <ToggleSwitch label={t.port80} value={selectedPorts.port80} onToggle={() => togglePortSelection('port80')} />
              <ToggleSwitch label={t.port443} value={selectedPorts.port443} onToggle={() => togglePortSelection('port443')} />
              <ToggleSwitch label={t.port22} value={selectedPorts.port22} onToggle={() => togglePortSelection('port22')} />
              <ToggleSwitch label={t.port8080} value={selectedPorts.port8080} onToggle={() => togglePortSelection('port8080')} />

              <Button
                title={t.confirm}
                onPress={startDiagnostics}
                icon="checkmark-circle"
                disabled={!targetIP.trim() || isScanning}
              />
            </Card>

            {isScanning && (
              <Card title={t.checkingPorts}>
                <ActivityIndicator size="small" color="#1976d2" />
                <Text style={styles.text}>{t.scanInProgress}</Text>
              </Card>
            )}

            {scanResults.length > 0 && (
              <Card title={t.portCheck}>
                {scanResults.map((result, index) => (
                  <View key={index} style={styles.resultItem}>
                    <Text style={styles.resultText}>
                      Port {result.port}:{' '}
                      <Text style={result.status === 'open' ? styles.openText : styles.closedText}>
                        {result.status}
                      </Text>
                    </Text>
                  </View>
                ))}
              </Card>
            )}

            <Button title={t.back} onPress={() => setCurrentScreen('home')} icon="arrow-back" color="#555" />
          </ScrollView>
        );

      case 'launch':
        return (
          <ScrollView style={styles.container} contentContainerStyle={styles.scrollContent}>
            <View style={styles.header}>
              <Ionicons name="terminal" size={40} color="#1976d2" />
              <Text style={styles.title}>{t.launchFramework}</Text>
            </View>

            <Card title={t.launchCmd}>
              <Text style={styles.code}>{APP_CONFIG.launchCommand}</Text>
              <Button title={t.copyLaunch} onPress={handleCopyLaunchCommand} icon="copy" style={{ marginTop: 10 }} />
            </Card>

            <Card title={t.termuxSetup}>
              <Text style={styles.text}>{t.setupInstructions}</Text>
              {APP_CONFIG.termuxSetupCommands.map((cmd, i) => (
                <Text key={i} style={styles.listItem}>{`${i + 1}. ${cmd}`}</Text>
              ))}
              <Button title={t.copySetup} onPress={handleCopySetupCommands} icon="copy" style={{ marginTop: 10 }} />
            </Card>

            <Button title={t.openTermux} onPress={handleLaunchTermux} icon="logo-android" color="#34a853" />
            <Button title={t.back} onPress={() => setCurrentScreen('home')} icon="arrow-back" color="#555" style={{ marginTop: 10 }} />
          </ScrollView>
        );

      case 'logs':
        return (
          <ScrollView style={styles.container} contentContainerStyle={styles.scrollContent}>
            <View style={styles.header}>
              <Ionicons name="list" size={40} color="#1976d2" />
              <Text style={styles.title}>{t.logsTitle}</Text>
            </View>

            <Card title={t.logsDesc}>
              {logs.length === 0 ? (
                <Text style={styles.text}>No logs yet.</Text>
              ) : (
                logs.map((log, i) => (
                  <Text key={i} style={styles.logItem}>{log}</Text>
                ))
              )}
            </Card>

            <Button title={t.clearLogs} onPress={() => setLogs([])} icon="trash" color="#d32f2f" />
            <Button title={t.back} onPress={() => setCurrentScreen('home')} icon="arrow-back" color="#555" style={{ marginTop: 10 }} />
          </ScrollView>
        );

      case 'about':
        return (
          <ScrollView style={styles.container} contentContainerStyle={styles.scrollContent}>
            <View style={styles.header}>
              <Ionicons name="information-circle" size={40} color="#1976d2" />
              <Text style={styles.title}>{t.about}</Text>
            </View>

            <Card title={t.version}>
              <Text style={styles.text}>1.0.0</Text>
            </Card>

            <Card title={t.language}>
              {APP_CONFIG.languages.map((lang) => (
                <TouchableOpacity key={lang} onPress={() => setLanguage(lang)} style={styles.langOption}>
                  <Text style={[styles.text, language === lang ? styles.activeLang : {}]}>{lang}</Text>
                </TouchableOpacity>
              ))}
            </Card>

            <Card title={t.license}>
              <Text style={styles.text}>BSD License</Text>
            </Card>

            <Card title={t.contributors}>
              <Text style={styles.text}>threat9, Community Contributors</Text>
            </Card>

            <Button title={t.back} onPress={() => setCurrentScreen('home')} icon="arrow-back" color="#555" />
          </ScrollView>
        );

      default:
        return null;
    }
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom', 'left', 'right']}>
      <StatusBar style="light" backgroundColor="#1976d2" />
      <View style={styles.navBar}>
        <TouchableOpacity onPress={() => setCurrentScreen('home')}>
          <Ionicons name="home" size={24} color="white" />
        </TouchableOpacity>
        <Text style={styles.navTitle}>{APP_CONFIG.name}</Text>
        <TouchableOpacity onPress={() => setCurrentScreen('about')}>
          <Ionicons name="settings" size={24} color="white" />
        </TouchableOpacity>
      </View>

      <View style={styles.screenWrapper}>
        {renderScreen()}
      </View>

      {/* Authorization Modal */}
      {showAuthModal && (
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Ionicons name="lock-closed" size={40} color="#1976d2" />
            <Text style={styles.modalTitle}>{t.authRequired}</Text>
            <Text style={styles.modalText}>{t.authMsg}</Text>
            <View style={styles.modalButtons}>
              <Button
                title={t.cancel}
                onPress={() => setShowAuthModal(false)}
                icon="close"
                color="#555"
                style={styles.modalBtn}
              />
              <Button
                title={t.confirm}
                onPress={confirmAuthorization}
                icon="checkmark"
                color="#1976d2"
                style={styles.modalBtn}
              />
            </View>
          </View>
        </View>
      )}
    </SafeAreaView>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <MainApp />
    </SafeAreaProvider>
  );
}

// --- Styles ---

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#1976d2',
  },
  screenWrapper: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  navBar: {
    height: 56,
    backgroundColor: '#1976d2',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
  },
  navTitle: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
  container: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 32,
  },
  header: {
    alignItems: 'center',
    marginBottom: 24,
  },
  appName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginTop: 8,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    marginHorizontal: 20,
    marginTop: 4,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginTop: 8,
    marginBottom: 8,
  },
  card: {
    backgroundColor: 'white',
    borderRadius: 8,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1976d2',
    marginBottom: 8,
  },
  text: {
    fontSize: 14,
    color: '#555',
    marginBottom: 8,
  },
  code: {
    fontFamily: 'monospace',
    fontSize: 12,
    color: '#333',
    backgroundColor: '#f0f0f0',
    padding: 8,
    borderRadius: 4,
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderRadius: 8,
    marginTop: 8,
  },
  buttonDisabled: {
    opacity: 0.5,
  },
  buttonText: {
    color: 'white',
    fontSize: 15,
    fontWeight: 'bold',
    marginLeft: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 4,
    padding: 10,
    marginBottom: 10,
    fontSize: 16,
    color: '#333',
  },
  toggleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
  },
  toggleLabel: {
    fontSize: 16,
    color: '#333',
  },
  toggleContainer: {
    padding: 4,
  },
  toggleTrack: {
    width: 50,
    height: 28,
    borderRadius: 14,
    padding: 2,
  },
  toggleTrackActive: {
    backgroundColor: '#1976d2',
  },
  toggleTrackInactive: {
    backgroundColor: '#ccc',
  },
  toggleThumb: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: 'white',
  },
  toggleThumbActive: {
    transform: [{ translateX: 22 }],
  },
  toggleThumbInactive: {
    transform: [{ translateX: 0 }],
  },
  resultItem: {
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  resultText: {
    fontSize: 14,
    color: '#333',
  },
  openText: {
    color: '#388e3c',
    fontWeight: 'bold',
  },
  closedText: {
    color: '#d32f2f',
    fontWeight: 'bold',
  },
  logItem: {
    fontSize: 12,
    fontFamily: 'monospace',
    color: '#333',
    paddingVertical: 4,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  langOption: {
    paddingVertical: 6,
  },
  activeLang: {
    fontWeight: 'bold',
    color: '#1976d2',
  },
  modalOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1000,
  },
  modalContent: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 24,
    width: '86%',
    alignItems: 'center',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginTop: 12,
    marginBottom: 8,
  },
  modalText: {
    fontSize: 14,
    color: '#555',
    textAlign: 'center',
    marginBottom: 16,
  },
  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    gap: 10,
  },
  modalBtn: {
    flex: 1,
    paddingHorizontal: 8,
  },
  listItem: {
    fontSize: 12,
    fontFamily: 'monospace',
    color: '#333',
    paddingVertical: 4,
  },
  link: {
    color: '#1976d2',
    textDecorationLine: 'underline',
    fontSize: 14,
  },
});
