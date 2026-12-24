import React, { createContext, useContext, useEffect, useState } from 'react';
import { applyDomTranslation } from './autoTranslate';

export type AppLang = 'en' | 'hi' | 'mr' | 'es';

export interface TranslationSet {
  code: AppLang;
  nativeName: string;
  nav: Record<string, string>;
  sos: string;
  safetyGuide: string;
  firstAid: string;
  offlineReady: string;
  simulatedEnv: string;
  standaloneMode: string;
  collabLive: string;
  rainOn: string;
  rainOff: string;
  installApp: string;
  signIn: string;
  signOut: string;
  heroBadge: string;
  heroTitleA: string;
  heroTitleB: string;
  heroSubtitle: string;
  startSimulation: string;
  exploreDashboard: string;
  earlyWarnings: string;
  weatherTitle: string;
  activeSituations: string;
  dashboard: {
    title: string;
    subtitle: string;
    trainingGames: string;
    launchXR: string;
    refresh: string;
    activeIncidents: string;
    registeredVictims: string;
    rescueTeams: string;
    ambulancesReady: string;
    triageDist: string;
    severityOverview: string;
    recentAlerts: string;
    openMap: string;
    viewAll: string;
    manage: string;
    liveReading: string;
    weatherAdvisory: string;
    useGps: string;
    wind: string;
    humidity: string;
    visibility: string;
  };
  map: {
    title: string;
    subtitle: string;
    registerIncident: string;
    recent: string;
    critical: string;
    activeZones: string;
    selectMarker: string;
    markerLegend: string;
  };
  triage: {
    title: string;
    subtitle: string;
    registerVictim: string;
    showAll: string;
    searchPlaceholder: string;
  };
  xr: {
    title: string;
    subtitle: string;
  };
  games: {
    title: string;
    subtitle: string;
    totalBest: string;
    best: string;
    items: Record<string, { title: string; tag: string; desc: string }>;
  };
  teams: {
    title: string;
    subtitle: string;
    registerTeam: string;
    assignMission: string;
    activeMissions: string;
    comms: string;
  };
  alerts: {
    title: string;
    subtitle: string;
    triggerSos: string;
  };
  facilities: {
    title: string;
    subtitle: string;
    addFacility: string;
    all: string;
    hospitals: string;
    medicalCenters: string;
    shelters: string;
    reliefCenters: string;
    openDirections: string;
  };
  analytics: {
    title: string;
    subtitle: string;
    exportCsv: string;
    exportPdf: string;
  };
  profile: {
    title: string;
    subtitle: string;
    saveChanges: string;
    assignedPermissions: string;
  };
}

const TRANSLATIONS: Record<AppLang, TranslationSet> = {
  en: {
    code: 'en',
    nativeName: 'English',
    nav: {
      '/dashboard': 'Command Dashboard',
      '/map': 'Live Disaster Map',
      '/triage': 'Emergency Triage',
      '/xr-training': 'XR Training Center',
      '/games': 'Training Games',
      '/teams': 'Rescue Teams',
      '/alerts': 'Alerts & SOS',
      '/facilities': 'Hospitals & Shelters',
      '/analytics': 'Analytics & Reports',
      '/profile': 'Profile & Settings',
    },
    sos: 'SOS',
    safetyGuide: 'Safety & First Aid',
    firstAid: 'First-Aid & Safety Guidelines',
    offlineReady: 'Guides Cached Offline',
    simulatedEnv: 'Training Drill',
    standaloneMode: 'Offline Ready',
    collabLive: 'Live Sync',
    rainOn: 'Rain: ON',
    rainOff: 'Rain: OFF',
    installApp: 'Get App',
    signIn: 'Log In',
    signOut: 'Log out',
    heroBadge: 'Rescue Training & Response',
    heroTitleA: 'Stay Ready.',
    heroTitleB: 'Help Fast.',
    heroSubtitle:
      'Practice handling floods, earthquakes, fires, and injuries in 3D before a real emergency happens — and coordinate your team on one shared map.',
    startSimulation: 'Try 3D Practice',
    exploreDashboard: 'Open Home',
    earlyWarnings: 'Recent Alerts',
    weatherTitle: 'Local Weather',
    activeSituations: 'Ongoing Incidents',
    dashboard: {
      title: 'Today’s Situation',
      subtitle: 'See active emergencies, injured people, rescue teams, and nearby shelters at a glance.',
      trainingGames: 'Practice Games',
      launchXR: 'Start 3D Drill',
      refresh: 'Refresh',
      activeIncidents: 'Active Incidents',
      registeredVictims: 'People Logged',
      rescueTeams: 'Rescue Teams',
      ambulancesReady: 'Ambulances Ready',
      triageDist: 'Injury Priority',
      severityOverview: 'How Serious',
      recentAlerts: 'Latest Alerts',
      openMap: 'See Map →',
      viewAll: 'View All →',
      manage: 'Open List →',
      liveReading: 'LOCAL WEATHER',
      weatherAdvisory: 'LOCAL WEATHER',
      useGps: 'Use My Location',
      wind: 'Wind',
      humidity: 'Humidity',
      visibility: 'Visibility',
    },
    map: {
      title: 'Disaster Map',
      subtitle: 'Check hazard areas, safe routes, rescue teams, hospitals, and open shelters.',
      registerIncident: 'Report Incident',
      recent: 'All',
      critical: 'Urgent',
      activeZones: 'Active',
      selectMarker: 'Tap any pin on the map',
      markerLegend: 'Map Key',
    },
    triage: {
      title: 'Patient Triage',
      subtitle: 'Log injured people, check their vitals, and let trained staff mark who needs help first.',
      registerVictim: 'Add Patient',
      showAll: 'Show All',
      searchPlaceholder: 'Search name, ID, or injury…',
    },
    xr: {
      title: '3D Rescue Practice',
      subtitle: 'Pick a scene, walk around in 3D, check injured people, find the safe exit, and call your team.',
    },
    games: {
      title: 'Practice Games',
      subtitle: 'Six short games you can play on phone or laptop to build quick emergency habits.',
      totalBest: 'Total Score',
      best: 'Best',
      items: {
        triage_rush: { title: 'Rapid START Triage Rush', tag: '60s Drill', desc: 'Sort simulated casualties into RED / YELLOW / GREEN / BLACK fast with combo streaks.' },
        evac_maze: { title: 'Storm Evacuation Maze', tag: '3 Sectors', desc: 'Rescue stranded civilians, dodge hazards, and reach the safe EXIT.' },
        first_aid_quiz: { title: 'First-Aid & Safety Quiz', tag: '8 Scenarios', desc: 'Fast lifesaving quiz covering burns, bleeds, earthquakes, heatstroke, and hypothermia.' },
        go_bag: { title: 'Go-Bag Emergency Packer', tag: '30s Rush', desc: 'Grab essential survival supplies before disaster hits while dodging unsafe decoys.' },
        hazard_match: { title: 'Hazard Response Match', tag: 'Memory', desc: 'Match 6 emergency hazards with their exact lifesaving response tool or action.' },
        weather_reflex: { title: 'Weather Hazard Reflex', tag: 'Arcade', desc: 'Catch aid crates and dodge falling hazards with touch or keyboard!' },
      },
    },
    teams: {
      title: 'Rescue Teams & Missions',
      subtitle: 'Add teams, give them tasks, follow their progress, and talk over team radio.',
      registerTeam: 'Add Team',
      assignMission: 'New Task',
      activeMissions: 'Active Tasks',
      comms: 'Team Chat & Radio',
    },
    alerts: {
      title: 'Alerts & SOS',
      subtitle: 'Send an SOS, report an emergency, share your location with permission, and track updates.',
      triggerSos: 'Send Test SOS',
    },
    facilities: {
      title: 'Hospitals & Shelters',
      subtitle: 'Find nearby hospitals, clinics, and open shelters with bed counts, phone numbers, and directions.',
      addFacility: 'Add Place',
      all: 'All Places',
      hospitals: 'Hospitals',
      medicalCenters: 'Clinics',
      shelters: 'Shelters',
      reliefCenters: 'Relief Centers',
      openDirections: 'Get Directions',
    },
    analytics: {
      title: 'Summary & Reports',
      subtitle: 'Key numbers, injury counts, team progress, practice scores, and easy PDF/CSV downloads.',
      exportCsv: 'Download CSV',
      exportPdf: 'Download PDF',
    },
    profile: {
      title: 'Your Profile',
      subtitle: 'Update your details, notification choices, and see what your role can do.',
      saveChanges: 'Save',
      assignedPermissions: 'What You Can Do',
    },
  },

  hi: {
    code: 'hi',
    nativeName: 'हिन्दी',
    nav: {
      '/dashboard': 'कमांड डैशबोर्ड',
      '/map': 'लाइव आपदा मानचित्र',
      '/triage': 'आपातकालीन ट्राइएज',
      '/xr-training': 'XR प्रशिक्षण केंद्र',
      '/games': 'प्रशिक्षण गेम्स',
      '/teams': 'बचाव दल',
      '/alerts': 'अलर्ट और SOS',
      '/facilities': 'अस्पताल और आश्रय',
      '/analytics': 'विश्लेषण और रिपोर्ट',
      '/profile': 'प्रोफ़ाइल और सेटिंग्स',
    },
    sos: 'SOS आपात',
    safetyGuide: 'सुरक्षा व प्राथमिक उपचार',
    firstAid: 'प्राथमिक उपचार और सुरक्षा दिशानिर्देश',
    offlineReady: 'गाइड ऑफ़लाइन उपलब्ध',
    simulatedEnv: 'सिमुलेशन वातावरण',
    standaloneMode: 'स्टैंडअलोन मोड',
    collabLive: 'लाइव समन्वय',
    rainOn: 'बारिश FX: चालू',
    rainOff: 'बारिश FX: बंद',
    installApp: 'ऐप इंस्टॉल करें',
    signIn: 'लॉग इन / रजिस्टर',
    signOut: 'लॉग आउट',
    heroBadge: '3MED 03 · XR आपदा प्रतिक्रिया प्लेटफ़ॉर्म',
    heroTitleA: 'तैयारी करें। कार्रवाई करें।',
    heroTitleB: 'जीवन बचाएँ।',
    heroSubtitle:
      'RescueSphere XR एक्सटेंडेड रियलिटी आपदा प्रशिक्षण, प्रशिक्षित-कर्मी-सत्यापित ट्राइएज, इंटरैक्टिव मैप और बहु-टीम बचाव समन्वय को एक साथ जोड़ता है।',
    startSimulation: 'सिमुलेशन शुरू करें',
    exploreDashboard: 'डैशबोर्ड देखें',
    earlyWarnings: 'प्रारंभिक चेतावनियाँ',
    weatherTitle: 'मौसम की स्थिति',
    activeSituations: 'सक्रिय आपदा स्थितियाँ',
    dashboard: {
      title: 'आपातकालीन कमांड अवलोकन',
      subtitle: 'घटनाओं, ट्राइएज सेक्टर, बचाव टीमों, सुविधाओं और XR तैयारी का समन्वित सारांश।',
      trainingGames: 'प्रशिक्षण गेम्स',
      launchXR: 'XR सिमुलेशन चलाएँ',
      refresh: 'रिफ्रेश करें',
      activeIncidents: 'सक्रिय घटनाएँ',
      registeredVictims: 'पंजीकृत पीड़ित',
      rescueTeams: 'बचाव दल',
      ambulancesReady: 'तैयार एम्बुलेंस',
      triageDist: 'ट्राइएज वितरण',
      severityOverview: 'घटना गंभीरता सारांश',
      recentAlerts: 'हालिया आपातकालीन सूचनाएँ',
      openMap: 'मानचित्र खोलें →',
      viewAll: 'सभी देखें →',
      manage: 'प्रबंधन →',
      liveReading: 'लाइव मौसम रीडिंग',
      weatherAdvisory: 'मौसम चेतावनी',
      useGps: 'GPS उपयोग करें',
      wind: 'हवा',
      humidity: 'नमी',
      visibility: 'दृश्यता',
    },
    map: {
      title: 'लाइव आपदा मानचित्र',
      subtitle: 'खतरों, निकासी मार्गों, बचाव टीमों, अस्पतालों और आश्रयों का इंटरैक्टिव OpenStreetMap दृश्य।',
      registerIncident: 'घटना दर्ज करें',
      recent: 'हालिया',
      critical: 'गंभीर',
      activeZones: 'सक्रिय क्षेत्र',
      selectMarker: 'कोई भी मैप मार्कर चुनें',
      markerLegend: 'मार्कर संकेतक',
    },
    triage: {
      title: 'स्मार्ट आपातकालीन ट्राइएज',
      subtitle: 'पीड़ित पंजीकरण, वाइटल साइन रिकॉर्ड और प्रशिक्षित कर्मी द्वारा सत्यापित रंग-आधारित ट्राइएज।',
      registerVictim: 'पीड़ित दर्ज करें',
      showAll: 'सभी दिखाएँ',
      searchPlaceholder: 'पीड़ित का नाम, कोड (VIC-1001) या चोट खोजें…',
    },
    xr: {
      title: 'XR आपदा सिमुलेशन और प्रशिक्षण केंद्र',
      subtitle: 'आपदा परिदृश्य चुनें, 3D वातावरण में घूमें, घायलों का ट्राइएज करें और सुरक्षित निकास पुष्टि करें।',
    },
    games: {
      title: 'आपदा प्रशिक्षण गेम्स',
      subtitle: 'ट्राइएज, निकासी, प्राथमिक उपचार, गो-बैग तैयारी और रिफ्लेक्स के लिए 6 इंटरैक्टिव गेम्स।',
      totalBest: 'कुल सर्वश्रेष्ठ',
      best: 'सर्वश्रेष्ठ',
      items: {
        triage_rush: { title: 'रैपिड START ट्राइएज रश', tag: '60s ड्रिल', desc: 'घायलों को तेज़ी से RED / YELLOW / GREEN / BLACK में वर्गीकृत करें।' },
        evac_maze: { title: 'तूफ़ान निकासी भूलभुलैया', tag: '3 सेक्टर', desc: 'नागरिकों को बचाएँ, खतरों से बचें और सुरक्षित निकास तक पहुँचें।' },
        first_aid_quiz: { title: 'प्राथमिक उपचार क्विज़', tag: '8 प्रश्न', desc: 'जलने, रक्तस्राव, भूकंप, हीटस्ट्रोक और हाइपोथर्मिया पर जीवनरक्षक प्रश्नोत्तरी।' },
        go_bag: { title: 'इमरजेंसी गो-बैग पैकर', tag: '30s रश', desc: 'आपदा से पहले जरूरी सामान पैक करें और गलत चीज़ों से बचें।' },
        hazard_match: { title: 'खतरा-उपाय मिलान', tag: 'मेमोरी', desc: '6 आपदाओं को उनके सही जीवनरक्षक उपाय से मिलाएँ।' },
        weather_reflex: { title: 'मौसम खतरा रिफ्लेक्स', tag: 'आर्केड', desc: 'सहायता बॉक्स पकड़ें और गिरते खतरों से बचें!' },
      },
    },
    teams: {
      title: 'सहयोगात्मक बचाव अभियान',
      subtitle: 'बचाव टीमें पंजीकृत करें, मिशन सौंपें, प्रगति ट्रैक करें और रेडियो चैनल पर संवाद करें।',
      registerTeam: 'टीम जोड़ें',
      assignMission: 'मिशन सौंपें',
      activeMissions: 'सक्रिय बचाव मिशन',
      comms: 'आपातकालीन संचार',
    },
    alerts: {
      title: 'आपातकालीन अलर्ट और SOS',
      subtitle: 'SOS ट्रिगर, घटना रिपोर्टिंग, अनुमति-आधारित लोकेशन साझाकरण और अलर्ट ट्रैकिंग।',
      triggerSos: 'सिमुलेटेड SOS भेजें',
    },
    facilities: {
      title: 'अस्पताल और आश्रय खोजक',
      subtitle: 'चिकित्सा केंद्र, आपातकालीन आश्रय, उपलब्ध बेड, संसाधन और मैप दिशा-निर्देश देखें।',
      addFacility: 'सुविधा जोड़ें',
      all: 'सभी सुविधाएँ',
      hospitals: 'अस्पताल',
      medicalCenters: 'चिकित्सा केंद्र',
      shelters: 'आश्रय स्थल',
      reliefCenters: 'राहत केंद्र',
      openDirections: 'दिशा-निर्देश खोलें',
    },
    analytics: {
      title: 'आपदा विश्लेषण और रिपोर्ट',
      subtitle: 'प्रदर्शन संकेतक, ट्राइएज वितरण, टीम स्कोर, XR प्रशिक्षण परिणाम और PDF/CSV एक्सपोर्ट।',
      exportCsv: 'CSV डाउनलोड',
      exportPdf: 'PDF डाउनलोड',
    },
    profile: {
      title: 'उपयोगकर्ता प्रोफ़ाइल और सेटिंग्स',
      subtitle: 'अपनी पहचान, सूचना विकल्प और भूमिका अनुमतियाँ प्रबंधित करें।',
      saveChanges: 'परिवर्तन सहेजें',
      assignedPermissions: 'भूमिका अनुमतियाँ',
    },
  },

  mr: {
    code: 'mr',
    nativeName: 'मराठी',
    nav: {
      '/dashboard': 'कमांड डॅशबोर्ड',
      '/map': 'थेट आपत्ती नकाशा',
      '/triage': 'आणीबाणी ट्रायएज',
      '/xr-training': 'XR प्रशिक्षण केंद्र',
      '/games': 'प्रशिक्षण गेम्स',
      '/teams': 'बचाव पथके',
      '/alerts': 'इशारे आणि SOS',
      '/facilities': 'रुग्णालये व निवारे',
      '/analytics': 'विश्लेषण व अहवाल',
      '/profile': 'प्रोफाइल व सेटिंग्ज',
    },
    sos: 'SOS आणीबाणी',
    safetyGuide: 'सुरक्षा व प्रथमोपचार',
    firstAid: 'प्रथमोपचार आणि सुरक्षा मार्गदर्शक',
    offlineReady: 'मार्गदर्शक ऑफलाइन उपलब्ध',
    simulatedEnv: 'सराव वातावरण',
    standaloneMode: 'स्वतंत्र मोड',
    collabLive: 'थेट समन्वय',
    rainOn: 'पाऊस FX: सुरू',
    rainOff: 'पाऊस FX: बंद',
    installApp: 'अ‍ॅप इन्स्टॉल करा',
    signIn: 'लॉग इन / नोंदणी',
    signOut: 'लॉग आउट',
    heroBadge: '3MED 03 · XR आपत्ती प्रतिसाद प्लॅटफॉर्म',
    heroTitleA: 'तयारी करा. प्रतिसाद द्या.',
    heroTitleB: 'जीव वाचवा.',
    heroSubtitle:
      'RescueSphere XR मध्ये एक्सटेंडेड रिअ‍ॅलिटी आपत्ती प्रशिक्षण, तज्ञ-सत्यापित ट्रायएज, परस्परसंवादी नकाशा आणि बचाव पथक समन्वय एकत्र आहे.',
    startSimulation: 'सिम्युलेशन सुरू करा',
    exploreDashboard: 'डॅशबोर्ड पहा',
    earlyWarnings: 'प्राथमिक इशारे',
    weatherTitle: 'हवामानाची स्थिती',
    activeSituations: 'सक्रिय आपत्ती स्थिती',
    dashboard: {
      title: 'आणीबाणी कमांड आढावा',
      subtitle: 'घटना, ट्रायएज विभाग, बचाव पथके, रुग्णालये आणि XR तयारीचा एकत्रित आढावा.',
      trainingGames: 'प्रशिक्षण गेम्स',
      launchXR: 'XR सिम्युलेशन सुरू करा',
      refresh: 'ताजे करा',
      activeIncidents: 'सक्रिय घटना',
      registeredVictims: 'नोंदवलेले रुग्ण',
      rescueTeams: 'बचाव पथके',
      ambulancesReady: 'तयार रुग्णवाहिका',
      triageDist: 'ट्रायएज वर्गीकरण',
      severityOverview: 'गंभीरतेचा आढावा',
      recentAlerts: 'ताज्या आणीबाणी सूचना',
      openMap: 'नकाशा उघडा →',
      viewAll: 'सर्व पहा →',
      manage: 'व्यवस्थापन →',
      liveReading: 'थेट हवामान नोंद',
      weatherAdvisory: 'हवामान इशारा',
      useGps: 'GPS वापरा',
      wind: 'वारा',
      humidity: 'आर्द्रता',
      visibility: 'दृश्यमानता',
    },
    map: {
      title: 'थेट आपत्ती नकाशा',
      subtitle: 'धोकादायक क्षेत्रे, सुरक्षित मार्ग, बचाव पथके, रुग्णालये आणि निवारा केंद्रांचा नकाशा.',
      registerIncident: 'घटना नोंदवा',
      recent: 'ताज्या',
      critical: 'गंभीर',
      activeZones: 'सक्रिय क्षेत्रे',
      selectMarker: 'कोणतेही नकाशा चिन्ह निवडा',
      markerLegend: 'चिन्ह सूची',
    },
    triage: {
      title: 'स्मार्ट आणीबाणी ट्रायएज',
      subtitle: 'रुग्ण नोंदणी, महत्वाची लक्षणे आणि प्रशिक्षित कर्मचाऱ्यांनी सत्यापित केलेले रंग-आधारित वर्गीकरण.',
      registerVictim: 'रुग्ण नोंदवा',
      showAll: 'सर्व दाखवा',
      searchPlaceholder: 'नाव, कोड (VIC-1001) किंवा दुखापत शोधा…',
    },
    xr: {
      title: 'XR आपत्ती सिम्युलेशन व प्रशिक्षण केंद्र',
      subtitle: 'आपत्ती प्रसंग निवडा, 3D वातावरणात फिरा, रुग्णांचे ट्रायएज करा आणि सुरक्षित बाहेर पडण्याचा मार्ग निश्चित करा.',
    },
    games: {
      title: 'आपत्ती प्रशिक्षण गेम्स',
      subtitle: 'ट्रायएज, बचाव, प्रथमोपचार, गो-बॅग तयारी आणि रिफ्लेक्ससाठी 6 मजेशीर प्रशिक्षण गेम्स.',
      totalBest: 'एकूण सर्वोत्तम',
      best: 'सर्वोत्तम',
      items: {
        triage_rush: { title: 'वेगवान START ट्रायएज रश', tag: '60s सराव', desc: 'रुग्णांचे RED / YELLOW / GREEN / BLACK मध्ये झटपट वर्गीकरण करा.' },
        evac_maze: { title: 'वादळ बचाव मार्ग', tag: '3 विभाग', desc: 'नागरिकांना वाचवा, धोके टाळा आणि सुरक्षित बाहेर पडा.' },
        first_aid_quiz: { title: 'प्रथमोपचार प्रश्नमंजुषा', tag: '8 प्रश्न', desc: 'भाजणे, रक्तस्त्राव, भूकंप, उष्माघात आणि थंडीवरील महत्वाचे प्रश्न.' },
        go_bag: { title: 'आपत्कालीन गो-बॅग पॅकर', tag: '30s सराव', desc: 'आपत्तीपूर्वी अत्यावश्यक वस्तू निवडा आणि अनावश्यक वस्तू टाळा.' },
        hazard_match: { title: 'धोका व उपाय जोडी', tag: 'स्मरणशक्ती', desc: '6 आपत्तींच्या त्यांच्या योग्य उपायांशी जोड्या लावा.' },
        weather_reflex: { title: 'हवामान धोका रिफ्लेक्स', tag: 'आर्केड', desc: 'मदतीची पेट्या पकडा आणि पडणाऱ्या धोक्यांपासून वाचा!' },
      },
    },
    teams: {
      title: 'सहकारी बचाव मोहीम',
      subtitle: 'बचाव पथकांची नोंदणी करा, मोहिमा नेमा, प्रगती पहा आणि रेडिओवर संवाद साधा.',
      registerTeam: 'पथक नोंदवा',
      assignMission: 'मोहीम नेमा',
      activeMissions: 'सक्रिय बचाव मोहिमा',
      comms: 'आणीबाणी संवाद',
    },
    alerts: {
      title: 'आणीबाणी इशारे आणि SOS',
      subtitle: 'SOS संदेश, घटना नोंदणी, परवानगी-आधारित लोकेशन शेअरिंग आणि इशारा मागोवा.',
      triggerSos: 'सराव SOS पाठवा',
    },
    facilities: {
      title: 'रुग्णालय व निवारा शोधक',
      subtitle: 'रुग्णालये, आपत्कालीन निवारे, उपलब्ध खाटा, साधने आणि नकाशा दिशा पहा.',
      addFacility: 'सुविधा जोडा',
      all: 'सर्व सुविधा',
      hospitals: 'रुग्णालये',
      medicalCenters: 'वैद्यकीय केंद्रे',
      shelters: 'निवारा केंद्रे',
      reliefCenters: 'मदत केंद्रे',
      openDirections: 'नकाशा दिशा उघडा',
    },
    analytics: {
      title: 'आपत्ती विश्लेषण आणि अहवाल',
      subtitle: 'कामगिरी निर्देशक, ट्रायएज वितरण, पथक कामगिरी, XR गुण आणि PDF/CSV निर्यात.',
      exportCsv: 'CSV डाउनलोड',
      exportPdf: 'PDF डाउनलोड',
    },
    profile: {
      title: 'वापरकर्ता प्रोफाइल व सेटिंग्ज',
      subtitle: 'आपली माहिती, सूचना पर्याय आणि भूमिकेचे अधिकार व्यवस्थापित करा.',
      saveChanges: 'बदल जतन करा',
      assignedPermissions: 'भूमिकेचे अधिकार',
    },
  },

  es: {
    code: 'es',
    nativeName: 'Español',
    nav: {
      '/dashboard': 'Panel de Comando',
      '/map': 'Mapa de Desastres',
      '/triage': 'Triaje de Emergencia',
      '/xr-training': 'Centro XR',
      '/games': 'Juegos de Rescate',
      '/teams': 'Equipos de Rescate',
      '/alerts': 'Alertas y SOS',
      '/facilities': 'Hospitales y Refugios',
      '/analytics': 'Análisis y Reportes',
      '/profile': 'Perfil y Ajustes',
    },
    sos: 'SOS',
    safetyGuide: 'Seguridad y Auxilios',
    firstAid: 'Primeros Auxilios y Guías de Seguridad',
    offlineReady: 'Guías Sin Conexión',
    simulatedEnv: 'Entorno Simulado',
    standaloneMode: 'Modo Independiente',
    collabLive: 'En Vivo',
    rainOn: 'Lluvia FX: SÍ',
    rainOff: 'Lluvia FX: NO',
    installApp: 'Instalar App',
    signIn: 'Iniciar Sesión / Registro',
    signOut: 'Cerrar sesión',
    heroBadge: '3MED 03 · Plataforma XR de Respuesta',
    heroTitleA: 'Prepárate. Responde.',
    heroTitleB: 'Salva Vidas.',
    heroSubtitle:
      'RescueSphere XR integra entrenamiento XR ante desastres, triaje verificado por personal, mapas interactivos y coordinación entre equipos.',
    startSimulation: 'Iniciar Simulación',
    exploreDashboard: 'Explorar Panel',
    earlyWarnings: 'Alertas Tempranas',
    weatherTitle: 'Condiciones Meteorológicas',
    activeSituations: 'Situaciones de Desastre Activas',
    dashboard: {
      title: 'Resumen de Comando de Emergencia',
      subtitle: 'Vista coordinada de incidentes, triaje, equipos, hospitales y preparación XR.',
      trainingGames: 'Juegos de Rescate',
      launchXR: 'Iniciar Simulación XR',
      refresh: 'Actualizar',
      activeIncidents: 'Incidentes Activos',
      registeredVictims: 'Víctimas Registradas',
      rescueTeams: 'Equipos de Rescate',
      ambulancesReady: 'Ambulancias Listas',
      triageDist: 'Distribución de Triaje',
      severityOverview: 'Severidad de Incidentes',
      recentAlerts: 'Notificaciones Recientes',
      openMap: 'Abrir Mapa →',
      viewAll: 'Ver Todo →',
      manage: 'Gestionar →',
      liveReading: 'LECTURA EN VIVO',
      weatherAdvisory: 'AVISO METEOROLÓGICO',
      useGps: 'Usar GPS',
      wind: 'VIENTO',
      humidity: 'HUMEDAD',
      visibility: 'VISIB.',
    },
    map: {
      title: 'Mapa de Desastres en Vivo',
      subtitle: 'Vista interactiva OpenStreetMap de zonas de riesgo, rutas seguras, equipos, hospitales y refugios.',
      registerIncident: 'Registrar Incidente',
      recent: 'Reciente',
      critical: 'Crítico',
      activeZones: 'Zonas Activas',
      selectMarker: 'Selecciona cualquier marcador',
      markerLegend: 'Leyenda del Mapa',
    },
    triage: {
      title: 'Triaje Inteligente de Emergencia',
      subtitle: 'Registro de víctimas, signos vitales y clasificación por colores verificada por personal.',
      registerVictim: 'Registrar Víctima',
      showAll: 'Mostrar Todo',
      searchPlaceholder: 'Buscar nombre, código (VIC-1001) o lesión…',
    },
    xr: {
      title: 'Centro de Simulación XR',
      subtitle: 'Elige un escenario, recorre el entorno 3D, realiza triaje y confirma salidas seguras.',
    },
    games: {
      title: 'Juegos de Entrenamiento',
      subtitle: 'Seis minijuegos para escritorio y móvil sobre triaje, evacuación, primeros auxilios y mochila de emergencia.',
      totalBest: 'MEJOR TOTAL',
      best: 'Mejor',
      items: {
        triage_rush: { title: 'Triaje START Rápido', tag: '60s', desc: 'Clasifica casos en RED / YELLOW / GREEN / BLACK con rachas.' },
        evac_maze: { title: 'Laberinto de Evacuación', tag: '3 Sectores', desc: 'Rescata civiles, esquiva peligros y llega a la salida.' },
        first_aid_quiz: { title: 'Cuestionario de Auxilios', tag: '8 Preguntas', desc: 'Quemaduras, hemorragias, sismos, golpes de calor e hipotermia.' },
        go_bag: { title: 'Mochila de Emergencia', tag: '30s', desc: 'Elige suministros esenciales antes del desastre.' },
        hazard_match: { title: 'Empareja el Peligro', tag: 'Memoria', desc: 'Une 6 peligros con su herramienta o acción correcta.' },
        weather_reflex: { title: 'Reflejos de Tormenta', tag: 'Arcade', desc: 'Atrapa cajas de ayuda y esquiva peligros que caen.' },
      },
    },
    teams: {
      title: 'Operaciones Colaborativas',
      subtitle: 'Registra equipos, asigna misiones, sigue el progreso y coordina por radio.',
      registerTeam: 'Registrar Equipo',
      assignMission: 'Asignar Misión',
      activeMissions: 'Misiones Activas',
      comms: 'Comunicación de Emergencia',
    },
    alerts: {
      title: 'Alertas y SOS',
      subtitle: 'Disparo SOS, reporte de incidentes, ubicación con permiso y seguimiento.',
      triggerSos: 'Enviar SOS Simulado',
    },
    facilities: {
      title: 'Hospitales y Refugios',
      subtitle: 'Consulta centros médicos, refugios, camas disponibles, recursos y rutas.',
      addFacility: 'Agregar Centro',
      all: 'Todos',
      hospitals: 'Hospitales',
      medicalCenters: 'Centros Médicos',
      shelters: 'Refugios',
      reliefCenters: 'Centros de Ayuda',
      openDirections: 'Abrir Direcciones',
    },
    analytics: {
      title: 'Análisis y Reportes',
      subtitle: 'KPIs, triaje, rendimiento de equipos, puntajes XR y descargas PDF/CSV.',
      exportCsv: 'Exportar CSV',
      exportPdf: 'Exportar PDF',
    },
    profile: {
      title: 'Perfil y Configuración',
      subtitle: 'Administra credenciales, notificaciones y permisos de rol.',
      saveChanges: 'Guardar Cambios',
      assignedPermissions: 'Permisos Asignados',
    },
  },
};

interface LangContextValue {
  lang: AppLang;
  setLang: (lang: AppLang) => void;
  t: TranslationSet;
}

const LangContext = createContext<LangContextValue | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<AppLang>(() => {
    try {
      const saved = localStorage.getItem('rescuesphere_lang') as AppLang | null;
      return saved && saved in TRANSLATIONS ? saved : 'en';
    } catch {
      return 'en';
    }
  });

  useEffect(() => {
    document.documentElement.lang = lang;
    const root = document.getElementById('root');
    if (!root) return;

    let timer: number | null = null;
    const run = () => {
      if (timer) window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        applyDomTranslation(root, lang);
      }, 25);
    };

    run();
    const observer = new MutationObserver(() => {
      if (lang !== 'en') run();
    });
    observer.observe(root, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      if (timer) window.clearTimeout(timer);
    };
  }, [lang]);

  const setLang = (next: AppLang) => {
    setLangState(next);
    try {
      localStorage.setItem('rescuesphere_lang', next);
    } catch {
      // ignore storage errors
    }
  };

  return (
    <LangContext.Provider value={{ lang, setLang, t: TRANSLATIONS[lang] }}>
      {children}
    </LangContext.Provider>
  );
};

export function useLanguage(): LangContextValue {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider');
  return ctx;
}
