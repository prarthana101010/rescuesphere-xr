import type { AppLang } from './i18n';

// Comprehensive exact-phrase dictionary covering every card, button, badge, disclaimer,
// modal, label, table header, placeholder, and demo description across all 12 pages + 6 games.
// Format: [English exact phrase]: { hi, mr, es }
type Entry = { hi: string; mr: string; es: string };

export const PHRASE_DICT: Record<string, Entry> = {
  // Common actions & statuses
  'Sign In': { hi: 'लॉग इन करें', mr: 'लॉग इन करा', es: 'Iniciar sesión' },
  'Dashboard': { hi: 'डैशबोर्ड', mr: 'डॅशबोर्ड', es: 'Panel' },
  'Features': { hi: 'विशेषताएँ', mr: 'वैशिष्ट्ये', es: 'Características' },
  'How It Works': { hi: 'यह कैसे काम करता है', mr: 'हे कसे कार्य करते', es: 'Cómo funciona' },
  'XR Training': { hi: 'XR प्रशिक्षण', mr: 'XR प्रशिक्षण', es: 'Entrenamiento XR' },
  'Save': { hi: 'सहेजें', mr: 'जतन करा', es: 'Guardar' },
  'Cancel': { hi: 'रद्द करें', mr: 'रद्द करा', es: 'Cancelar' },
  'Reset': { hi: 'रीसेट करें', mr: 'रीसेट करा', es: 'Restablecer' },
  'Close': { hi: 'बंद करें', mr: 'बंद करा', es: 'Cerrar' },
  'Delete': { hi: 'हटाएँ', mr: 'काढून टाका', es: 'Eliminar' },
  'Retry': { hi: 'पुनः प्रयास करें', mr: 'पुन्हा प्रयत्न करा', es: 'Reintentar' },
  'Search': { hi: 'खोजें', mr: 'शोधा', es: 'Buscar' },
  'Available': { hi: 'उपलब्ध', mr: 'उपलब्ध', es: 'Disponible' },
  'Deployed': { hi: 'तैनात', mr: 'तैनात', es: 'Desplegado' },
  'Standby': { hi: 'तैयार अवस्था', mr: 'तयार स्थिती', es: 'En espera' },
  'Active': { hi: 'सक्रिय', mr: 'सक्रिय', es: 'Activo' },
  'Acknowledged': { hi: 'स्वीकृत', mr: 'स्वीकृत', es: 'Reconocido' },
  'Dispatched': { hi: 'रवाना किया गया', mr: 'पाठवले', es: 'Despachado' },
  'Resolved': { hi: 'सुलझाया गया', mr: 'निराकरण झाले', es: 'Resuelto' },
  'Operational': { hi: 'चालू', mr: 'कार्यरत', es: 'Operativo' },
  'Limited': { hi: 'सीमित', mr: 'मर्यादित', es: 'Limitado' },
  'Awaiting': { hi: 'प्रतीक्षारत', mr: 'प्रतीक्षेत', es: 'En espera' },
  'In Treatment': { hi: 'उपचार जारी', mr: 'उपचार सुरू', es: 'En tratamiento' },
  'Transported': { hi: 'स्थानांतरित', mr: 'हलवले', es: 'Transportado' },
  'Stabilized': { hi: 'स्थिर', mr: 'स्थिर', es: 'Estabilizado' },
  'Deceased': { hi: 'मृत', mr: 'मृत', es: 'Fallecido' },
  'Critical': { hi: 'गंभीर', mr: 'गंभीर', es: 'Crítico' },
  'High': { hi: 'उच्च', mr: 'उच्च', es: 'Alto' },
  'Moderate': { hi: 'मध्यम', mr: 'मध्यम', es: 'Moderado' },
  'Low': { hi: 'निम्न', mr: 'कमी', es: 'Bajo' },
  'Medium': { hi: 'मध्यम', mr: 'मध्यम', es: 'Medio' },
  'Info': { hi: 'जानकारी', mr: 'माहिती', es: 'Info' },
  'Normal': { hi: 'सामान्य', mr: 'सामान्य', es: 'Normal' },
  'Urgent': { hi: 'तत्काल', mr: 'तातडीचे', es: 'Urgente' },
  'Completed': { hi: 'पूर्ण', mr: 'पूर्ण', es: 'Completado' },
  'Assigned': { hi: 'सौंपा गया', mr: 'नेमले', es: 'Asignado' },
  'En Route': { hi: 'रास्ते में', mr: 'मार्गावर', es: 'En camino' },
  'In Progress': { hi: 'प्रगति पर', mr: 'सुरू आहे', es: 'En progreso' },
  'Play Again': { hi: 'फिर से खेलें', mr: 'पुन्हा खेळा', es: 'Jugar de nuevo' },
  'Restart': { hi: 'पुनः शुरू करें', mr: 'पुन्हा सुरू करा', es: 'Reiniciar' },
  'Shuffle': { hi: 'फेंटें', mr: 'मिसळा', es: 'Mezclar' },
  'Next →': { hi: 'आगे →', mr: 'पुढे →', es: 'Siguiente →' },
  'Back to Home': { hi: 'होम पर वापस जाएँ', mr: 'मुख्य पानावर जा', es: 'Volver al inicio' },
  'SIMULATED': { hi: 'सिमुलेटेड', mr: 'सराव', es: 'SIMULADO' },
  'SIMULATED ALERT': { hi: 'सिमुलेटेड अलर्ट', mr: 'सराव इशारा', es: 'ALERTA SIMULADA' },
  'VERIFIED LIVE': { hi: 'सत्यापित लाइव', mr: 'सत्यापित थेट', es: 'EN VIVO VERIFICADO' },
  'OPEN': { hi: 'खुला', mr: 'उघडे', es: 'ABIERTO' },
  'Full Platform Control': { hi: 'पूर्ण प्लेटफ़ॉर्म नियंत्रण', mr: 'पूर्ण प्लॅटफॉर्म नियंत्रण', es: 'Control total de la plataforma' },
  'Manage Facilities & Shelters': { hi: 'सुविधाएँ और आश्रय प्रबंधित करें', mr: 'रुग्णालये व निवारे व्यवस्थापित करा', es: 'Gestionar hospitales y refugios' },
  'Manage Incidents & Teams': { hi: 'घटनाएँ और टीमें प्रबंधित करें', mr: 'घटना व पथके व्यवस्थापित करा', es: 'Gestionar incidentes y equipos' },
  'Triage Override & Records': { hi: 'ट्राइएज रिकॉर्ड प्रबंधन', mr: 'ट्रायएज नोंदी व्यवस्थापन', es: 'Gestión y registros de triaje' },
  'Export Reports': { hi: 'रिपोर्ट एक्सपोर्ट करें', mr: 'अहवाल निर्यात करा', es: 'Exportar informes' },
  'Manage Incidents': { hi: 'घटनाएँ प्रबंधित करें', mr: 'घटना व्यवस्थापित करा', es: 'Gestionar incidentes' },
  'Assign Rescue Missions': { hi: 'बचाव मिशन सौंपें', mr: 'बचाव मोहिमा नेमा', es: 'Asignar misiones de rescate' },
  'Dispatch Teams & Alerts': { hi: 'टीम और अलर्ट भेजें', mr: 'पथके व इशारे पाठवा', es: 'Despachar equipos y alertas' },
  'View Triage Dashboard': { hi: 'ट्राइएज डैशबोर्ड देखें', mr: 'ट्रायएज डॅशबोर्ड पहा', es: 'Ver panel de triaje' },
  'Register & Update Triage': { hi: 'ट्राइएज दर्ज व अपडेट करें', mr: 'ट्रायएज नोंद व अद्ययावत करा', es: 'Registrar y actualizar triaje' },
  'Modify Triage Categories': { hi: 'ट्राइएज श्रेणी बदलें', mr: 'ट्रायएज वर्ग बदला', es: 'Modificar categorías de triaje' },
  'View Map & Facilities': { hi: 'मानचित्र और सुविधाएँ देखें', mr: 'नकाशा व सुविधा पहा', es: 'Ver mapa y centros' },
  'XR Training & Comms': { hi: 'XR प्रशिक्षण व संचार', mr: 'XR प्रशिक्षण व संवाद', es: 'Entrenamiento XR y radio' },
  'Update Mission Progress': { hi: 'मिशन प्रगति अपडेट करें', mr: 'मोहिमेची प्रगती अद्ययावत करा', es: 'Actualizar progreso de misión' },
  'Register Field Victims': { hi: 'फील्ड पीड़ित दर्ज करें', mr: 'पीडित व्यक्ती नोंदवा', es: 'Registrar víctimas en campo' },
  'Post Team Updates': { hi: 'टीम अपडेट भेजें', mr: 'पथकाचे अद्यतन पाठवा', es: 'Publicar actualizaciones' },
  'Trigger SOS & Alerts': { hi: 'SOS और अलर्ट भेजें', mr: 'SOS व इशारे पाठवा', es: 'Activar SOS y alertas' },
  'Launch XR Simulations': { hi: 'XR सिमुलेशन शुरू करें', mr: 'XR सिम्युलेशन सुरू करा', es: 'Iniciar simulaciones XR' },
  'View Command Dashboard': { hi: 'कमांड डैशबोर्ड देखें', mr: 'कमांड डॅशबोर्ड पहा', es: 'Ver panel de comando' },
  'View Map & Triage (Read-Only)': { hi: 'मानचित्र व ट्राइएज देखें', mr: 'नकाशा व ट्रायएज पहा', es: 'Ver mapa y triaje' },
  'Send Simulated SOS': { hi: 'सिमुलेटेड SOS भेजें', mr: 'सराव SOS पाठवा', es: 'Enviar SOS simulado' },
  'Comms Participation': { hi: 'संचार में भागीदारी', mr: 'संवादात सहभाग', es: 'Participación en comunicaciones' },

  // Roles
  'Administrator': { hi: 'प्रशासक', mr: 'प्रशासक', es: 'Administrador' },
  'Disaster Response Coordinator': { hi: 'आपदा प्रतिक्रिया समन्वयक', mr: 'आपत्ती प्रतिसाद समन्वयक', es: 'Coordinador de Desastres' },
  'Coordinator': { hi: 'समन्वयक', mr: 'समन्वयक', es: 'Coordinador' },
  'Medical Officer': { hi: 'चिकित्सा अधिकारी', mr: 'वैद्यकीय अधिकारी', es: 'Oficial Médico' },
  'Rescue Team Member': { hi: 'बचाव दल सदस्य', mr: 'बचाव पथक सदस्य', es: 'Miembro de Rescate' },
  'Rescue Member': { hi: 'बचाव सदस्य', mr: 'बचाव सदस्य', es: 'Rescatista' },
  'Training Participant': { hi: 'प्रशिक्षण प्रतिभागी', mr: 'प्रशिक्षण सहभागी', es: 'Participante' },
  'Trainee': { hi: 'प्रशिक्षु', mr: 'प्रशिक्षार्थी', es: 'Aprendiz' },

  // Landing page
  'Interactive 3D Command Sphere': { hi: 'इंटरैक्टिव 3D कमांड गोला', mr: 'इंटरअ‍ॅक्टिव 3D कमांड गोल', es: 'Esfera de comando 3D interactiva' },
  'WebXR + Desktop 3D': { hi: 'WebXR + डेस्कटॉप 3D', mr: 'WebXR + डेस्कटॉप 3D', es: 'WebXR + Escritorio 3D' },
  'PostgreSQL + FastAPI': { hi: 'PostgreSQL + FastAPI', mr: 'PostgreSQL + FastAPI', es: 'PostgreSQL + FastAPI' },
  'Live WebSockets': { hi: 'लाइव WebSockets', mr: 'थेट WebSockets', es: 'WebSockets en vivo' },
  '3D XR Disaster Scenarios': { hi: '3D XR आपदा परिदृश्य', mr: '3D XR आपत्ती प्रसंग', es: 'Escenarios 3D XR' },
  'RBAC Responder Roles': { hi: 'RBAC उत्तरदाता भूमिकाएँ', mr: 'RBAC प्रतिसाद भूमिका', es: 'Roles RBAC' },
  'Color-Coded Triage Protocol': { hi: 'रंग-आधारित ट्राइएज प्रोटोकॉल', mr: 'रंग-आधारित ट्रायएज प्रणाली', es: 'Protocolo de triaje por colores' },
  'One-Click Operational Exports': { hi: 'एक-क्लिक रिपोर्ट निर्यात', mr: 'एक-क्लिक अहवाल निर्यात', es: 'Exportaciones en un clic' },
  'Mission-Ready Response Capabilities': { hi: 'मिशन-तैयार प्रतिक्रिया क्षमताएँ', mr: 'मोहिमेसाठी सज्ज प्रतिसाद क्षमता', es: 'Capacidades listas para misión' },
  'Designed like a modern emergency operations center — with transparent simulated training indicators and strict human-in-the-loop medical triage accountability.': {
    hi: 'आधुनिक आपातकालीन संचालन केंद्र की तरह डिज़ाइन किया गया — पारदर्शी सिमुलेशन संकेतक और प्रशिक्षित कर्मी जवाबदेही के साथ।',
    mr: 'आधुनिक आणीबाणी संचालन केंद्राप्रमाणे डिझाइन केलेले — पारदर्शक सराव निर्देशक आणि प्रशिक्षित कर्मचाऱ्यांच्या जबाबदारीसह.',
    es: 'Diseñado como un centro moderno de operaciones de emergencia, con indicadores claros de simulación y responsabilidad médica humana.',
  },
  'Interactive 3D XR Training': { hi: 'इंटरैक्टिव 3D XR प्रशिक्षण', mr: 'इंटरअ‍ॅक्टिव 3D XR प्रशिक्षण', es: 'Entrenamiento 3D XR interactivo' },
  'Four multi-hazard 3D simulations (Flood, Earthquake, Fire, Mass-Casualty) with WebXR VR support and desktop 3D walk mode.': {
    hi: 'चार आपदा 3D सिमुलेशन (बाढ़, भूकंप, आग, सामूहिक हताहत) WebXR VR और डेस्कटॉप 3D मोड के साथ।',
    mr: 'चार आपत्ती 3D सिम्युलेशन (पूर, भूकंप, आग, मोठी दुर्घटना) WebXR VR व डेस्कटॉप मोडसह.',
    es: 'Cuatro simulaciones 3D (inundación, sismo, incendio, víctimas múltiples) con soporte WebXR VR y escritorio.',
  },
  'Color-Coded START Triage': { hi: 'रंग-आधारित START ट्राइएज', mr: 'रंग-आधारित START ट्रायएज', es: 'Triaje START por colores' },
  'Standard RED / YELLOW / GREEN / BLACK categorization with vitals logging and explicit personnel-responsibility governance.': {
    hi: 'वाइटल साइन रिकॉर्ड और प्रशिक्षित कर्मी जिम्मेदारी के साथ मानक RED / YELLOW / GREEN / BLACK वर्गीकरण।',
    mr: 'महत्वाच्या लक्षणांसह व तज्ञांच्या जबाबदारीसह RED / YELLOW / GREEN / BLACK वर्गीकरण.',
    es: 'Clasificación estándar RED / YELLOW / GREEN / BLACK con registro de signos vitales y control humano.',
  },
  'Live Geospatial Disaster Map': { hi: 'लाइव भौगोलिक आपदा मानचित्र', mr: 'थेट भौगोलिक आपत्ती नकाशा', es: 'Mapa geoespacial en vivo' },
  'Leaflet + OpenStreetMap layers for flood zones, fires, hospitals, shelters, ambulances, rescue teams, and evacuation corridors.': {
    hi: 'बाढ़ क्षेत्र, आग, अस्पताल, आश्रय, एम्बुलेंस, बचाव टीम और निकासी मार्गों के लिए Leaflet + OpenStreetMap।',
    mr: 'पूर क्षेत्रे, आग, रुग्णालये, निवारे, रुग्णवाहिका आणि सुरक्षित मार्गांसाठी Leaflet + OpenStreetMap.',
    es: 'Capas Leaflet + OpenStreetMap para zonas de riesgo, hospitales, refugios, ambulancias y rutas.',
  },
  'Collaborative Command Hub': { hi: 'सहयोगात्मक कमांड हब', mr: 'सहकारी कमांड केंद्र', es: 'Centro de comando colaborativo' },
  'Role-based coordination across 5 responder roles with WebSocket live updates, mission assignment, and emergency radio comms.': {
    hi: '5 भूमिकाओं में लाइव अपडेट, मिशन आवंटन और आपातकालीन रेडियो संचार।',
    mr: '5 भूमिकांमध्ये थेट समन्वय, मोहिमा वाटप आणि आणीबाणी रेडिओ संवाद.',
    es: 'Coordinación entre 5 roles con actualizaciones WebSocket, misiones y comunicaciones por radio.',
  },
  'SOS & Alert Management': { hi: 'SOS और अलर्ट प्रबंधन', mr: 'SOS व इशारा व्यवस्थापन', es: 'Gestión de SOS y alertas' },
  'Rapid incident reporting, browser location sharing with consent, severity tracking, and clearly labeled simulated drill alerts.': {
    hi: 'तेज़ घटना रिपोर्टिंग, अनुमति-आधारित लोकेशन और स्पष्ट रूप से चिह्नित सिमुलेटेड अलर्ट।',
    mr: 'त्वरित घटना नोंद, परवानगीसह लोकेशन शेअरिंग आणि स्पष्ट सराव इशारे.',
    es: 'Reporte rápido, ubicación con permiso, seguimiento de severidad y alertas simuladas claramente etiquetadas.',
  },
  'Analytics & Report Exports': { hi: 'विश्लेषण और रिपोर्ट निर्यात', mr: 'विश्लेषण व अहवाल निर्यात', es: 'Análisis y exportación de informes' },
  'Interactive Recharts insights covering triage loads, mission completion, training scores, and one-click PDF/CSV report export.': {
    hi: 'ट्राइएज, मिशन पूर्णता, प्रशिक्षण स्कोर और एक-क्लिक PDF/CSV रिपोर्ट डाउनलोड।',
    mr: 'ट्रायएज, मोहिमेची प्रगती, प्रशिक्षण गुण आणि एक-क्लिक PDF/CSV डाउनलोड.',
    es: 'Gráficos interactivos de triaje, misiones, puntajes XR y descarga PDF/CSV en un clic.',
  },
  'Select Role & Scenario': { hi: 'भूमिका व परिदृश्य चुनें', mr: 'भूमिका व प्रसंग निवडा', es: 'Elige rol y escenario' },
  'Assess & Triage Victims': { hi: 'पीड़ितों का आकलन व ट्राइएज', mr: 'रुग्णांची तपासणी व ट्रायएज', es: 'Evalúa y clasifica víctimas' },
  'Coordinate Response': { hi: 'बचाव समन्वय करें', mr: 'बचाव समन्वय साधा', es: 'Coordina la respuesta' },
  'Review & Export Reports': { hi: 'समीक्षा व रिपोर्ट निर्यात', mr: 'पुनरावलोकन व अहवाल निर्यात', es: 'Revisa y exporta informes' },
  'Standout Module': { hi: 'प्रमुख मॉड्यूल', mr: 'विशेष विभाग', es: 'Módulo destacado' },
  'Immersive XR Training Center': { hi: 'इमर्सिव XR प्रशिक्षण केंद्र', mr: 'आभासी XR प्रशिक्षण केंद्र', es: 'Centro de entrenamiento XR inmersivo' },
  'Enter XR Training Center': { hi: 'XR प्रशिक्षण केंद्र में प्रवेश करें', mr: 'XR प्रशिक्षण केंद्रात प्रवेश करा', es: 'Entrar al Centro XR' },
  'Real-Time Alerts': { hi: 'रियल-टाइम अलर्ट', mr: 'तात्काळ इशारे', es: 'Alertas en tiempo real' },
  'SOS Button': { hi: 'SOS बटन', mr: 'SOS बटण', es: 'Botón SOS' },
  'GPS Navigation & Safe Routes': { hi: 'GPS नेविगेशन और सुरक्षित मार्ग', mr: 'GPS नेव्हिगेशन व सुरक्षित मार्ग', es: 'Navegación GPS y rutas seguras' },
  'Offline First-Aid Guides': { hi: 'ऑफ़लाइन प्राथमिक उपचार गाइड', mr: 'ऑफलाइन प्रथमोपचार मार्गदर्शक', es: 'Guías de auxilios sin conexión' },
  'Safety Tips & Guidelines': { hi: 'सुरक्षा सुझाव व दिशानिर्देश', mr: 'सुरक्षा सूचना व मार्गदर्शक', es: 'Consejos y guías de seguridad' },
  'Multilingual Support (EN/हि/ES)': { hi: 'बहुभाषी समर्थन (EN/हिं/मरा/ES)', mr: 'बहुभाषिक समर्थन (EN/हिं/मरा/ES)', es: 'Soporte multilingüe (EN/HI/MR/ES)' },
  'XR Triage Training': { hi: 'XR ट्राइएज प्रशिक्षण', mr: 'XR ट्रायएज प्रशिक्षण', es: 'Entrenamiento de triaje XR' },
  'Shelter & Hospital Locator': { hi: 'आश्रय और अस्पताल खोजक', mr: 'निवारा व रुग्णालय शोधक', es: 'Localizador de refugios y hospitales' },
  'Emergency Contacts': { hi: 'आपातकालीन संपर्क', mr: 'आणीबाणी संपर्क', es: 'Contactos de emergencia' },
  'Disaster History & Analytics': { hi: 'आपदा इतिहास और विश्लेषण', mr: 'आपत्ती इतिहास व विश्लेषण', es: 'Historial y análisis' },
  'Flood Rescue': { hi: 'बाढ़ बचाव', mr: 'पूर बचाव', es: 'Rescate en inundación' },
  'Earthquake Collapse': { hi: 'भूकंप मलबा बचाव', mr: 'भूकंप कोसळलेली इमारत', es: 'Colapso por sismo' },
  'Fire Evacuation': { hi: 'अग्नि निकासी', mr: 'अग्नी सुटका', es: 'Evacuación de incendio' },
  'Mass-Casualty (MCI)': { hi: 'सामूहिक हताहत (MCI)', mr: 'मोठी दुर्घटना (MCI)', es: 'Víctimas múltiples (MCI)' },
  'Personnel-verified decision': { hi: 'प्रशिक्षित कर्मी द्वारा सत्यापित निर्णय', mr: 'तज्ञ कर्मचाऱ्याने सत्यापित निर्णय', es: 'Decisión verificada por personal' },

  // Triage categories & disclaimer
  'RED — Immediate': { hi: 'लाल (RED) — तत्काल', mr: 'लाल (RED) — तात्काळ', es: 'ROJO — Inmediato' },
  'YELLOW — Delayed': { hi: 'पीला (YELLOW) — विलंबित', mr: 'पिवळा (YELLOW) — विलंबित', es: 'AMARILLO — Diferido' },
  'GREEN — Minor': { hi: 'हरा (GREEN) — मामूली', mr: 'हिरवा (GREEN) — किरकोळ', es: 'VERDE — Leve' },
  'BLACK — Expectant / Deceased': { hi: 'काला (BLACK) — मृत / अपेक्षित', mr: 'काळा (BLACK) — मृत / अपेक्षित', es: 'NEGRO — Expectante / Fallecido' },
  'BLACK — Expectant': { hi: 'काला (BLACK) — अपेक्षित', mr: 'काळा (BLACK) — अपेक्षित', es: 'NEGRO — Expectante' },
  'Life-threatening condition requiring immediate medical intervention.': {
    hi: 'जानलेवा स्थिति जिसे तत्काल चिकित्सा उपचार चाहिए।',
    mr: 'जीवघेणी स्थिती ज्यास तात्काळ उपचाराची गरज आहे.',
    es: 'Condición potencialmente mortal que requiere atención inmediata.',
  },
  'Serious injuries requiring care, stable enough for short delay.': {
    hi: 'गंभीर चोट जिन्हें उपचार चाहिए पर थोड़ी प्रतीक्षा संभव है।',
    mr: 'गंभीर दुखापत पण थोड्या वेळासाठी स्थिर स्थिती.',
    es: 'Lesiones graves que admiten una breve espera.',
  },
  'Ambulatory patients with minor injuries (walking wounded).': {
    hi: 'चल-फिर सकने वाले मामूली घायल मरीज़।',
    mr: 'चालू शकणारे किरकोळ जखमी रुग्ण.',
    es: 'Pacientes ambulatorios con lesiones leves.',
  },
  'Deceased or expectant per applicable mass-casualty protocol (personnel-verified).': {
    hi: 'प्रोटोकॉल के अनुसार मृत या अपेक्षित (प्रशिक्षित कर्मी द्वारा सत्यापित)।',
    mr: 'प्रोटोकॉलनुसार मृत किंवा अपेक्षित (तज्ञांकडून सत्यापित).',
    es: 'Fallecido o expectante según protocolo (verificado por personal).',
  },
  'Clinical Responsibility Notice:': { hi: 'चिकित्सा जिम्मेदारी सूचना:', mr: 'वैद्यकीय जबाबदारी सूचना:', es: 'Aviso de responsabilidad clínica:' },
  'Triage categories (RED / YELLOW / GREEN / BLACK) must always be assigned and verified by trained medical or emergency personnel. This platform assists documentation, coordination, and XR training — it does not issue automated medical diagnoses.': {
    hi: 'ट्राइएज श्रेणियाँ हमेशा प्रशिक्षित चिकित्सा या आपातकालीन कर्मियों द्वारा ही तय और सत्यापित होनी चाहिए। यह प्लेटफ़ॉर्म केवल दस्तावेज़ीकरण, समन्वय और XR प्रशिक्षण में सहायता करता है — स्वचालित चिकित्सा निदान नहीं करता।',
    mr: 'ट्रायएज वर्गीकरण नेहमी प्रशिक्षित वैद्यकीय कर्मचाऱ्यांनीच केले पाहिजे. हे प्लॅटफॉर्म फक्त नोंदणी, समन्वय आणि प्रशिक्षणासाठी आहे — स्वयंचलित निदान देत नाही.',
    es: 'Las categorías de triaje deben ser asignadas y verificadas siempre por personal capacitado. Esta plataforma apoya la coordinación y el entrenamiento XR, no emite diagnósticos médicos.',
  },

  // Map layers & UI
  'Hazards & Zones': { hi: 'खतरे व क्षेत्र', mr: 'धोके व क्षेत्रे', es: 'Peligros y zonas' },
  'Rescue Teams (T)': { hi: 'बचाव दल (T)', mr: 'बचाव पथके (T)', es: 'Equipos (T)' },
  'Ambulances (A)': { hi: 'एम्बुलेंस (A)', mr: 'रुग्णवाहिका (A)', es: 'Ambulancias (A)' },
  'Hospitals (H)': { hi: 'अस्पताल (H)', mr: 'रुग्णालये (H)', es: 'Hospitales (H)' },
  'Shelters (S)': { hi: 'आश्रय स्थल (S)', mr: 'निवारा केंद्रे (S)', es: 'Refugios (S)' },
  'Evacuation Routes': { hi: 'निकासी मार्ग', mr: 'सुरक्षित मार्ग', es: 'Rutas de evacuación' },
  'Click hazard zones, rescue teams, ambulances, hospitals, or shelters to inspect operational details.': {
    hi: 'विवरण देखने के लिए किसी भी खतरा क्षेत्र, टीम, एम्बुलेंस, अस्पताल या आश्रय पर क्लिक करें।',
    mr: 'तपशील पाहण्यासाठी नकाशावरील कोणत्याही क्षेत्र, पथक, रुग्णालय किंवा निवाऱ्यावर क्लिक करा.',
    es: 'Haz clic en zonas de peligro, equipos, ambulancias, hospitales o refugios para ver detalles.',
  },
  'Flood': { hi: 'बाढ़', mr: 'पूर', es: 'Inundación' },
  'Earthquake': { hi: 'भूकंप', mr: 'भूकंप', es: 'Sismo' },
  'Fire': { hi: 'आग', mr: 'आग', es: 'Incendio' },
  'Hospital': { hi: 'अस्पताल', mr: 'रुग्णालय', es: 'Hospital' },
  'Shelter': { hi: 'आश्रय', mr: 'निवारा', es: 'Refugio' },

  // Auth page
  'Unified Disaster Command Access': { hi: 'एकीकृत आपदा कमांड लॉग इन', mr: 'एकत्रित आपत्ती कमांड लॉग इन', es: 'Acceso unificado de comando' },
  'One-Click Demo Sign In (All 5 Roles)': { hi: 'एक-क्लिक लॉग इन (सभी 5 भूमिकाएँ)', mr: 'एक-क्लिक लॉग इन (सर्व 5 भूमिका)', es: 'Inicio rápido (5 roles)' },
  'Continue Instantly as Guest Trainee': { hi: 'अतिथि प्रशिक्षु के रूप में तुरंत जारी रखें', mr: 'अतिथी प्रशिक्षार्थी म्हणून सुरू ठेवा', es: 'Continuar como invitado' },
  'Create Account': { hi: 'नया खाता बनाएँ', mr: 'नवीन खाते तयार करा', es: 'Crear cuenta' },
  'Full Name': { hi: 'पूरा नाम', mr: 'पूर्ण नाव', es: 'Nombre completo' },
  'Email Address': { hi: 'ईमेल पता', mr: 'ईमेल पत्ता', es: 'Correo electrónico' },
  'Password': { hi: 'पासवर्ड', mr: 'पासवर्ड', es: 'Contraseña' },
  'Operational Role': { hi: 'भूमिका चुनें', mr: 'भूमिका निवडा', es: 'Rol operativo' },
  'Badge / ID': { hi: 'बैज / आईडी', mr: 'बॅज / आयडी', es: 'Placa / ID' },
  'Organization': { hi: 'संस्था / विभाग', mr: 'संस्था / विभाग', es: 'Organización' },
  'Sign In to Command': { hi: 'कमांड में लॉग इन करें', mr: 'कमांडमध्ये लॉग इन करा', es: 'Entrar al comando' },
  'Register & Enter Command': { hi: 'पंजीकरण करें व प्रवेश करें', mr: 'नोंदणी करा व प्रवेश करा', es: 'Registrarse y entrar' },

  // Alerts page
  'National Emergency Hotline': { hi: 'राष्ट्रीय आपातकालीन नंबर', mr: 'राष्ट्रीय आणीबाणी क्रमांक', es: 'Línea nacional de emergencia' },
  'Live Emergency Only': { hi: 'केवल वास्तविक आपातकाल के लिए', mr: 'फक्त खऱ्या आणीबाणीसाठी', es: 'Solo emergencias reales' },
  'Demo Command Desk (Sim)': { hi: 'डेमो कमांड डेस्क (सराव)', mr: 'डेमो कमांड डेस्क (सराव)', es: 'Mesa de comando (sim)' },
  'Trauma Surge Desk (Sim)': { hi: 'ट्रॉमा डेस्क (सराव)', mr: 'ट्रॉमा डेस्क (सराव)', es: 'Mesa de trauma (sim)' },
  'Share GPS': { hi: 'GPS साझा करें', mr: 'GPS शेअर करा', es: 'Compartir GPS' },

  // Facilities & Profile & Analytics
  'ICU Beds': { hi: 'ICU बेड', mr: 'ICU खाटा', es: 'Camas UCI' },
  'Contact': { hi: 'संपर्क', mr: 'संपर्क', es: 'Contacto' },
  'Mission Completion Rate': { hi: 'मिशन पूर्णता दर', mr: 'मोहिमेचा पूर्णता दर', es: 'Tasa de misiones completadas' },
  'Average XR Score': { hi: 'औसत XR स्कोर', mr: 'सरासरी XR गुण', es: 'Puntaje XR promedio' },
  'Facility Utilization': { hi: 'सुविधा उपयोग दर', mr: 'सुविधा वापर दर', es: 'Uso de centros' },
  'Ambulance Utilization': { hi: 'एम्बुलेंस उपयोग दर', mr: 'रुग्णवाहिका वापर दर', es: 'Uso de ambulancias' },
  'Triage Category Distribution': { hi: 'ट्राइएज श्रेणी वितरण', mr: 'ट्रायएज वर्ग वितरण', es: 'Distribución por categoría' },
  'Rescue Team Missions Completed': { hi: 'बचाव टीमों के पूर्ण मिशन', mr: 'पूर्ण झालेल्या बचाव मोहिमा', es: 'Misiones completadas por equipo' },
  'XR Training Scores by Scenario': { hi: 'परिदृश्य अनुसार XR स्कोर', mr: 'प्रसंगानुसार XR गुण', es: 'Puntajes XR por escenario' },
  'Resource Utilization Snapshot': { hi: 'संसाधन उपयोग सारांश', mr: 'साधनसामुग्री वापर आढावा', es: 'Uso de recursos' },
  'Badge / ID Number': { hi: 'बैज / आईडी नंबर', mr: 'बॅज / आयडी क्रमांक', es: 'Número de placa / ID' },
  'Contact Phone': { hi: 'संपर्क फ़ोन', mr: 'संपर्क फोन', es: 'Teléfono' },
  'Preferred Units': { hi: 'पसंदीदा इकाइयाँ', mr: 'पसंतीची एकके', es: 'Unidades preferidas' },
  'Receive Emergency Alert Notifications': { hi: 'आपातकालीन अलर्ट सूचनाएँ प्राप्त करें', mr: 'आणीबाणी इशारा सूचना प्राप्त करा', es: 'Recibir notificaciones de alerta' },
  'Mark En Route': { hi: 'रास्ते में चिह्नित करें', mr: 'मार्गावर नोंदवा', es: 'Marcar en camino' },
  '70% In Progress': { hi: '70% प्रगति पर', mr: '70% सुरू', es: '70% en progreso' },
  'Complete Mission': { hi: 'मिशन पूर्ण करें', mr: 'मोहीम पूर्ण करा', es: 'Completar misión' },
  'Recent Training Performance Logs': { hi: 'हालिया प्रशिक्षण स्कोर लॉग', mr: 'ताज्या प्रशिक्षण नोंदी', es: 'Registros recientes de entrenamiento' },
  'Mode': { hi: 'मोड', mr: 'मोड', es: 'Modo' },
  'Score': { hi: 'स्कोर', mr: 'गुण', es: 'Puntaje' },
  'Triage Accuracy': { hi: 'ट्राइएज सटीकता', mr: 'ट्रायएज अचूकता', es: 'Precisión de triaje' },
  'Elapsed': { hi: 'समय', mr: 'वेळ', es: 'Tiempo' },

  // Safety Guide modal
  'Flash Flood': { hi: 'अचानक बाढ़', mr: 'अचानक पूर', es: 'Inundación repentina' },
  'Fire & Smoke': { hi: 'आग और धुआँ', mr: 'आग व धूर', es: 'Incendio y humo' },
  'First-Aid Basics': { hi: 'प्राथमिक उपचार मूल बातें', mr: 'प्रथमोपचार मूलतत्वे', es: 'Primeros auxilios básicos' },
  'Drop, Cover, and Hold On beneath sturdy furniture away from windows.': {
    hi: 'खिड़कियों से दूर मजबूत मेज़ के नीचे झुकें, ढकें और पकड़ कर रखें।',
    mr: 'खिडक्यांपासून दूर मजबूत फर्निचरखाली झुका, झाका आणि घट्ट पकडून रहा.',
    es: 'Agáchate, cúbrete y sujétate bajo un mueble resistente lejos de ventanas.',
  },
  'Stay inside until shaking stops; do not use elevators.': {
    hi: 'कंपन रुकने तक अंदर रहें; लिफ्ट का उपयोग बिल्कुल न करें।',
    mr: 'कंपन थांबेपर्यंत आत रहा; लिफ्ट वापरू नका.',
    es: 'Permanece dentro hasta que pare el sismo; no uses ascensores.',
  },
  'Move immediately to higher ground; avoid basements and riverbanks.': {
    hi: 'तुरंत ऊँचे स्थान पर जाएँ; बेसमेंट और नदी किनारों से बचें।',
    mr: 'तातडीने उंच ठिकाणी जा; तळघर व नदीकिनारा टाळा.',
    es: 'Ve inmediatamente a terreno alto; evita sótanos y riberas.',
  },
  'Stay low under rising smoke to breathe cleaner air.': {
    hi: 'साफ़ हवा के लिए धुएँ के नीचे झुक कर चलें।',
    mr: 'स्वच्छ हवेसाठी धुराखाली वाकून चाला.',
    es: 'Mantente bajo el humo para respirar aire más limpio.',
  },
  'Scene safety first — confirm hazards are clear before approaching.': {
    hi: 'पहले घटनास्थल की सुरक्षा जाँचें — खतरा हटने पर ही आगे बढ़ें।',
    mr: 'प्रथम घटनास्थळाची सुरक्षितता तपासा — धोका नसल्याची खात्री करा.',
    es: 'Seguridad primero: confirma que no haya peligros antes de acercarte.',
  },
  'Burns: Cool under clean running water for 10–20 minutes; do not apply ice or butter.': {
    hi: 'जलने पर 10–20 मिनट साफ बहते पानी से ठंडा करें; बर्फ या मक्खन न लगाएँ।',
    mr: 'भाजल्यास 10–20 मिनिटे स्वच्छ वाहत्या पाण्याने थंड करा; बर्फ किंवा लोणी लावू नका.',
    es: 'Quemaduras: enfría con agua limpia 10–20 min; no pongas hielo ni mantequilla.',
  },

  // Weather & dashboard strings
  'Severe Thunderstorm & Squalls': { hi: 'तेज़ आँधी और गरज-चमक', mr: 'मुसळधार वादळ व विजा', es: 'Tormenta severa y ráfagas' },
  'Steady Rain & Wet Roads': { hi: 'लगातार बारिश और गीली सड़कें', mr: 'सतत पाऊस व ओले रस्ते', es: 'Lluvia constante y vías mojadas' },
  'Clear Sky & High UV Heat': { hi: 'साफ़ आसमान और तेज़ गर्मी', mr: 'स्वच्छ आकाश व तीव्र उष्णता', es: 'Cielo despejado y calor UV' },
  'Freezing Snowfall & Frost': { hi: 'बर्फबारी और कड़ाके की ठंड', mr: 'हिमवर्षाव व तीव्र थंडी', es: 'Nevada helada y escarcha' },
  'Low-Visibility Mist & Haze': { hi: 'घना कोहरा और कम दृश्यता', mr: 'दाट धुके व कमी दृश्यमानता', es: 'Niebla densa y baja visibilidad' },
  'Flash Flood & Lightning Watch': { hi: 'अचानक बाढ़ व बिजली चेतावनी', mr: 'अचानक पूर व वीज इशारा', es: 'Alerta de inundación y rayos' },
  'ELEVATED RESPONSE — SIMULATION EXERCISE': { hi: 'उच्च सतर्कता — सिमुलेशन अभ्यास', mr: 'उच्च सतर्कता — सराव मोहीम', es: 'RESPUESTA ELEVADA — EJERCICIO' },

  // All uppercase badges & types (exact match)
  'CRITICAL': { hi: 'गंभीर', mr: 'गंभीर', es: 'CRÍTICO' },
  'HIGH': { hi: 'उच्च', mr: 'उच्च', es: 'ALTO' },
  'MODERATE': { hi: 'मध्यम', mr: 'मध्यम', es: 'MODERADO' },
  'LOW': { hi: 'निम्न', mr: 'कमी', es: 'BAJO' },
  'FLOOD': { hi: 'बाढ़', mr: 'पूर', es: 'INUNDACIÓN' },
  'EARTHQUAKE': { hi: 'भूकंप', mr: 'भूकंप', es: 'SISMO' },
  'FIRE': { hi: 'आग', mr: 'आग', es: 'INCENDIO' },
  'MASS CASUALTY': { hi: 'सामूहिक हताहत', mr: 'मोठी दुर्घटना', es: 'VÍCTIMAS MÚLTIPLES' },
  'IN PROGRESS': { hi: 'प्रगति पर', mr: 'सुरू आहे', es: 'EN PROGRESO' },
  'EN ROUTE': { hi: 'रास्ते में', mr: 'मार्गावर', es: 'EN CAMINO' },
  'ASSIGNED': { hi: 'सौंपा गया', mr: 'नेमले', es: 'ASIGNADO' },
  'COMPLETED': { hi: 'पूर्ण', mr: 'पूर्ण', es: 'COMPLETADO' },
  'AVAILABLE': { hi: 'उपलब्ध', mr: 'उपलब्ध', es: 'DISPONIBLE' },
  'DEPLOYED': { hi: 'तैनात', mr: 'तैनात', es: 'DESPLEGADO' },
  'OPERATIONAL': { hi: 'चालू', mr: 'कार्यरत', es: 'OPERATIVO' },
  'LIMITED': { hi: 'सीमित', mr: 'मर्यादित', es: 'LIMITADO' },
  'XR Readiness:': { hi: 'XR तैयारी:', mr: 'XR तयारी:', es: 'Preparación XR:' },

  // Seeded Incidents (A–Z)
  'Lower Basin Flash Flood & Submersion': {
    hi: 'निचले बेसिन में अचानक बाढ़ और जलभराव',
    mr: 'सखल भागात अचानक पूर व पाणी साचणे',
    es: 'Inundación repentina y sumersión en cuenca baja',
  },
  'Partial Structural Collapse — Old Trade Annex': {
    hi: 'आंशिक इमारत ढहना — पुराना ट्रेड एनेक्स',
    mr: 'इमारतीचा भाग कोसळला — जुना ट्रेड अ‍ॅनेक्स',
    es: 'Colapso estructural parcial — Anexo Comercial',
  },
  'Industrial Warehouse Thermal Fire': {
    hi: 'औद्योगिक गोदाम में भीषण आग',
    mr: 'औद्योगिक गोदामात भीषण आग',
    es: 'Incendio térmico en almacén industrial',
  },
  'Expressway Multi-Vehicle Pileup (MCI)': {
    hi: 'एक्सप्रेसवे बहु-वाहन दुर्घटना (MCI)',
    mr: 'एक्सप्रेसवेवर अनेक वाहनांचा अपघात (MCI)',
    es: 'Colisión múltiple en autopista (MCI)',
  },
  'Simulated monsoon surge causing rapid water rise across residential blocks near the river bend.': {
    hi: 'सिमुलेटेड मानसूनी तेज़ी से नदी मोड़ के पास आवासीय इलाकों में जलस्तर तेज़ी से बढ़ा।',
    mr: 'सराव मुसळधार पावसामुळे नदीकाठच्या निवासी भागात पाणी वेगाने वाढले.',
    es: 'Aumento rápido del agua en bloques residenciales por tormenta simulada.',
  },
  'Simulated M6.4 aftershock event with compromised facade and trapped occupants requiring USAR extraction.': {
    hi: 'सिमुलेटेड M6.4 झटके से बाहरी दीवार क्षतिग्रस्त, फंसे लोगों को USAR बचाव आवश्यक।',
    mr: 'सराव M6.4 धक्क्याने इमारत धोकादायक; अडकलेल्यांना USAR बचाव आवश्यक.',
    es: 'Réplica simulada M6.4 con fachada dañada y ocupantes atrapados.',
  },
  'Simulated electrical fault igniting storage bays. Heavy smoke drifting east.': {
    hi: 'सिमुलेटेड शॉर्ट सर्किट से गोदाम में आग। घना धुआँ पूर्व की ओर बढ़ रहा है।',
    mr: 'सराव शॉर्ट सर्किटमुळे गोदामात आग. दाट धूर पूर्वेकडे पसरत आहे.',
    es: 'Falla eléctrica simulada incendia bodegas; humo denso hacia el este.',
  },
  'Simulated low-visibility rain collision involving transit shuttle and passenger vehicles.': {
    hi: 'कम दृश्यता वाली बारिश में बस और कई कारों की सिमुलेटेड टक्कर।',
    mr: 'कमी दृश्यमानतेमुळे पावसात बस व गाड्यांचा सराव अपघात.',
    es: 'Colisión simulada bajo lluvia con baja visibilidad entre autobuses y autos.',
  },

  // Seeded Alerts (A–Z)
  'Simulated Flash Flood Crest Warning': {
    hi: 'सिमुलेटेड अचानक बाढ़ उच्च जलस्तर चेतावनी',
    mr: 'सराव अचानक पूर पाणी पातळी इशारा',
    es: 'Alerta simulada de crecida por inundación',
  },
  'Water level rising 14 cm/hr in Riverbend Basin. Shift evacuation traffic to Northside Elevated Corridor.': {
    hi: 'रिवरबेंड बेसिन में जलस्तर 14 सेमी/घंटा बढ़ रहा है। निकासी ट्रैफिक को नॉर्थसाइड ऊँचे मार्ग पर मोड़ें।',
    mr: 'रिव्हरबेंड भागात पाणी 14 सेमी/तास वाढत आहे. नागरिकांना नॉर्थसाइड उंच मार्गाकडे वळवा.',
    es: 'Nivel del agua sube 14 cm/h en Riverbend. Desvía la evacuación al corredor elevado norte.',
  },
  'Simulated Aftershock Advisory (M4.2)': {
    hi: 'सिमुलेटेड भूकंप आफ्टरशॉक चेतावनी (M4.2)',
    mr: 'सराव भूकंप आफ्टरशॉक इशारा (M4.2)',
    es: 'Aviso simulado de réplica sísmica (M4.2)',
  },
  'Secondary tremor simulated near Harbor Annex. Re-verify structural shoring.': {
    hi: 'हार्बर एनेक्स के पास दूसरा झटका दर्ज। कृपया संरचनात्मक सपोर्ट दोबारा जाँचें।',
    mr: 'हार्बर अ‍ॅनेक्सजवळ दुसरा सौम्य धक्का. कृपया इमारतीचे आधार पुन्हा तपासा.',
    es: 'Temblor secundario simulado cerca de Harbor Annex. Verifica apuntalamientos.',
  },
  'Simulated Smoke Plume Evacuation Notice': {
    hi: 'सिमुलेटेड धुआँ फैलाव निकासी सूचना',
    mr: 'सराव धूर पसरणे व सुरक्षित सुटका सूचना',
    es: 'Aviso simulado de evacuación por humo',
  },
  'Eastbound ventilation corridor closed near Dockyard Bay 4.': {
    hi: 'डॉकयार्ड बे 4 के पास पूर्वी वेंटिलेशन कॉरिडोर बंद कर दिया गया है।',
    mr: 'डॉकयार्ड बे 4 जवळचा पूर्व मार्ग बंद करण्यात आला आहे.',
    es: 'Corredor este cerrado cerca de Dockyard Bay 4.',
  },
  'Simulated Trauma Surge Notification': {
    hi: 'सिमुलेटेड ट्रॉमा आपात सूचना',
    mr: 'सराव ट्रॉमा विभाग सज्जता सूचना',
    es: 'Notificación simulada de aumento de trauma',
  },
  'Metro Bay Trauma Center preparing 3 additional resuscitation bays.': {
    hi: 'मेट्रो बे ट्रॉमा सेंटर 3 अतिरिक्त आपातकालीन बेड तैयार कर रहा है।',
    mr: 'मेट्रो बे ट्रॉमा सेंटर 3 अतिरिक्त आपत्कालीन बेड तयार करत आहे.',
    es: 'Metro Bay Trauma Center prepara 3 bahías adicionales de reanimación.',
  },

  // Seeded Locations & Facilities & Weather Locations
  'Metro Bay Training Sector (Sim)': { hi: 'मेट्रो बे प्रशिक्षण क्षेत्र (सराव)', mr: 'मेट्रो बे प्रशिक्षण विभाग (सराव)', es: 'Sector Metro Bay (Sim)' },
  'Riverbend Coastal Sector (Sim)': { hi: 'रिवरबेंड तटीय क्षेत्र (सराव)', mr: 'रिव्हरबेंड किनारपट्टी (सराव)', es: 'Sector Costero Riverbend (Sim)' },
  'West Plains Sector (Sim)': { hi: 'वेस्ट प्लेन्स क्षेत्र (सराव)', mr: 'वेस्ट प्लेन्स विभाग (सराव)', es: 'Sector West Plains (Sim)' },
  'Highland Ridge Sector (Sim)': { hi: 'हाईलैंड रिज क्षेत्र (सराव)', mr: 'हायलँड रिज विभाग (सराव)', es: 'Sector Highland Ridge (Sim)' },
  'Harbor Corridor Sector (Sim)': { hi: 'हार्बर कॉरिडोर क्षेत्र (सराव)', mr: 'हार्बर कॉरिडॉर विभाग (सराव)', es: 'Sector Harbor Corridor (Sim)' },
  'Metro Bay Trauma Center': { hi: 'मेट्रो बे ट्रॉमा सेंटर', mr: 'मेट्रो बे ट्रॉमा सेंटर', es: 'Centro de Trauma Metro Bay' },
  'Coastal General Hospital': { hi: 'कोस्टल जनरल अस्पताल', mr: 'कोस्टल जनरल रुग्णालय', es: 'Hospital General Costero' },
  'Northside Field Medical Hub': { hi: 'नॉर्थसाइड फील्ड मेडिकल हब', mr: 'नॉर्थसाइड फील्ड वैद्यकीय केंद्र', es: 'Centro Médico de Campo Norte' },
  'Central High-Ground Pavilion Shelter': { hi: 'सेंट्रल ऊँचाई आश्रय स्थल', mr: 'सेंट्रल उंच निवारा केंद्र', es: 'Refugio Central en Terreno Alto' },
  'Eastbridge Relief & Supply Center': { hi: 'ईस्टब्रिज राहत एवं आपूर्ति केंद्र', mr: 'ईस्टब्रिज मदत व पुरवठा केंद्र', es: 'Centro de Ayuda Eastbridge' },

  // Seeded Teams & Missions & Messages
  'Alpha Swift-Water': { hi: 'अल्फा जल-बचाव दल', mr: 'अल्फा जल-बचाव पथक', es: 'Alfa Rescate Acuático' },
  'Bravo USAR Collapse': { hi: 'ब्रावो USAR मलबा दल', mr: 'ब्राव्हो USAR इमारत बचाव', es: 'Bravo USAR Colapso' },
  'Charlie Fire & Hazmat': { hi: 'चार्ली अग्नि व हज़मत दल', mr: 'चार्ली अग्नी व हॅझमॅट पथक', es: 'Charlie Fuego y Hazmat' },
  'Delta Field Medical': { hi: 'डेल्टा फील्ड मेडिकल दल', mr: 'डेल्टा वैद्यकीय पथक', es: 'Delta Médico de Campo' },
  'Echo Evacuation Support': { hi: 'इको निकासी सहायता दल', mr: 'इको बचाव व वाहतूक पथक', es: 'Eco Apoyo de Evacuación' },
  'Rooftop Extraction — Riverbend Block C': { hi: 'छत से बचाव — रिवरबेंड ब्लॉक C', mr: 'छतावरून सुटका — रिव्हरबेंड ब्लॉक C', es: 'Extracción en azotea — Bloque C' },
  'Void-Space Search & Shoring — Annex East': { hi: 'मलबे में खोज व सपोर्ट — एनेक्स ईस्ट', mr: 'ढिगाऱ्यात शोध व आधार — अ‍ॅनेक्स पूर्व', es: 'Búsqueda y apuntalamiento — Ala Este' },
  'Dockyard Smoke Corridor Containment': { hi: 'डॉकयार्ड धुआँ कॉरिडोर नियंत्रण', mr: 'डॉकयार्ड धूर मार्ग नियंत्रण', es: 'Contención de humo en Dockyard' },
  'Overpass Red-Tag Medical Transfer': { hi: 'ओवरपास लाल-श्रेणी मरीज़ स्थानांतरण', mr: 'ओव्हरपास गंभीर रुग्ण स्थलांतर', es: 'Traslado médico etiqueta roja' },
  'Shelter Perimeter Lighting Setup': { hi: 'आश्रय स्थल प्रकाश व्यवस्था पूर्ण', mr: 'निवारा केंद्र प्रकाश व्यवस्था पूर्ण', es: 'Iluminación perimetral del refugio' },
  'All units: Multi-hazard XR training exercise active. Confirm radio check on assigned channels.': {
    hi: 'सभी इकाइयाँ: बहु-आपदा XR प्रशिक्षण अभ्यास सक्रिय है। अपने रेडियो चैनल पर पुष्टि करें।',
    mr: 'सर्व पथके: बहु-आपत्ती XR सराव मोहीम सुरू आहे. आपल्या रेडिओ चॅनेलवर खात्री करा.',
    es: 'Todas las unidades: ejercicio XR activo. Confirmen radio en sus canales.',
  },
  'Alpha Swift-Water on scene at Riverbend Block C. First boat wave launched.': {
    hi: 'अल्फा जल-बचाव दल रिवरबेंड ब्लॉक C पर पहुँच गया है। पहली नाव रवाना की गई।',
    mr: 'अल्फा जल-बचाव पथक रिव्हरबेंड ब्लॉक C वर पोहोचले. पहिली बोट रवाना झाली.',
    es: 'Alfa en escena en Riverbend Bloque C. Primera lancha en camino.',
  },
  'Baylink MCI triage complete. 1 Red ready for immediate ALS transport.': {
    hi: 'बेलिंक MCI ट्राइएज पूरा। 1 लाल-श्रेणी मरीज़ तत्काल ALS एम्बुलेंस के लिए तैयार।',
    mr: 'बेलिंक MCI ट्रायएज पूर्ण. 1 गंभीर रुग्ण तात्काळ ALS रुग्णवाहिकेसाठी तयार.',
    es: 'Triaje MCI completo. 1 caso rojo listo para traslado ALS inmediato.',
  },
  'Reminder: Triage tags must always be verified by trained personnel.': {
    hi: 'स्मरणपत्र: ट्राइएज टैग हमेशा प्रशिक्षित कर्मियों द्वारा सत्यापित किए जाने चाहिए।',
    mr: 'स्मरणपत्र: ट्रायएज टॅग नेहमी प्रशिक्षित कर्मचाऱ्यांनीच सत्यापित करावेत.',
    es: 'Recordatorio: las etiquetas de triaje deben ser verificadas por personal capacitado.',
  },

  // Resources
  'Level-1 Trauma': { hi: 'लेवल-1 ट्रॉमा', mr: 'लेव्हल-1 ट्रॉमा', es: 'Trauma Nivel 1' },
  'Burn Unit': { hi: 'बर्न यूनिट', mr: 'भाजलेले विभाग', es: 'Unidad de Quemados' },
  'Helipad': { hi: 'हेलीपैड', mr: 'हेलीपॅड', es: 'Helipuerto' },
  'Blood Bank': { hi: 'ब्लड बैंक', mr: 'रक्तपेढी', es: 'Banco de Sangre' },
  'ER Surge Ward': { hi: 'आपातकालीन वार्ड', mr: 'आणीबाणी कक्ष', es: 'Sala de Urgencias' },
  'Orthopedics': { hi: 'हड्डी विभाग', mr: 'अस्थिरोग विभाग', es: 'Ortopedia' },
  'Oxygen Plant': { hi: 'ऑक्सीजन प्लांट', mr: 'ऑक्सिजन प्रकल्प', es: 'Planta de Oxígeno' },
  'Triage Tent': { hi: 'ट्राइएज टेंट', mr: 'ट्रायएज तंबू', es: 'Carpa de Triaje' },
  'Stabilization Bay': { hi: 'स्थिरीकरण कक्ष', mr: 'स्थिरीकरण विभाग', es: 'Bahía de Estabilización' },
  'Portable X-Ray': { hi: 'पोर्टेबल एक्स-रे', mr: 'पोर्टेबल एक्स-रे', es: 'Rayos X Portátil' },
  'Potable Water': { hi: 'पीने का पानी', mr: 'पिण्याचे पाणी', es: 'Agua Potable' },
  'Backup Generators': { hi: 'बैकअप जनरेटर', mr: 'बॅकअप जनरेटर', es: 'Generadores' },
  'Cots & Blankets': { hi: 'बिस्तर व कंबल', mr: 'खाटा व ब्लँकेट्स', es: 'Camas y Mantas' },
  'First Aid Desk': { hi: 'प्राथमिक उपचार डेस्क', mr: 'प्रथमोपचार कक्ष', es: 'Mesa de Auxilios' },
  'Food Rations': { hi: 'भोजन राशन', mr: 'अन्नधान्य', es: 'Raciones' },
  'Charging Stations': { hi: 'चार्जिंग स्टेशन', mr: 'चार्जिंग सुविधा', es: 'Puntos de Carga' },
  'Family Reunification': { hi: 'परिवार पुनर्मिलन', mr: 'कुटुंब पुनर्मिलन', es: 'Reunificación Familiar' },
};

// Substring rules for dynamic counts/labels that contain numbers (e.g., "4 total tracked", "6 awaiting care")
const WORD_RULES: Array<[RegExp, string, string, string]> = [
  [/\btotal tracked\b/gi, 'कुल दर्ज', 'एकूण नोंदी', 'registrados en total'],
  [/\bawaiting care\b/gi, 'उपचार की प्रतीक्षा में', 'उपचाराच्या प्रतीक्षेत', 'esperando atención'],
  [/\bdeployed\b/gi, 'तैनात', 'तैनात', 'desplegados'],
  [/\bactive missions\b/gi, 'सक्रिय मिशन', 'सक्रिय मोहिमा', 'misiones activas'],
  [/\bhospitals\b/gi, 'अस्पताल', 'रुग्णालये', 'hospitales'],
  [/\bshelters\b/gi, 'आश्रय', 'निवारे', 'refugios'],
  [/\bPatients\b/g, 'मरीज़', 'रुग्ण', 'Pacientes'],
  [/\bPatient\b/g, 'मरीज़', 'रुग्ण', 'Paciente'],
  [/\baffected\b/gi, 'प्रभावित', 'प्रभावित', 'afectados'],
  [/\bAvailable\b/g, 'उपलब्ध', 'उपलब्ध', 'Disponible'],
  [/\bAge (\d+)\b/g, 'उम्र $1', 'वय $1', 'Edad $1'],
  [/\bLead:/g, 'प्रमुख:', 'नेतृत्व:', 'Líder:'],
  [/\bCrew:/g, 'दल:', 'पथक:', 'Equipo:'],
  [/\bDone:/g, 'पूर्ण:', 'पूर्ण:', 'Hecho:'],
  [/\bMembers:/g, 'सदस्य:', 'सदस्य:', 'Miembros:'],
  [/\bLocation:/g, 'स्थान:', 'ठिकाण:', 'Ubicación:'],
  [/\bReported by:/g, 'रिपोर्टकर्ता:', 'नोंदवणारे:', 'Reportado por:'],
  [/\bAssigned by:/g, 'आवंटनकर्ता:', 'नेमणूक:', 'Asignado por:'],
  [/\bStatus:/g, 'स्थिति:', 'स्थिती:', 'Estado:'],
  [/\bRadius\b/g, 'त्रिज्या', 'त्रिज्या', 'Radio'],
  [/\bSeverity\b/g, 'गंभीरता', 'गंभीरता', 'Severidad'],
  [/\bAffected\b/g, 'प्रभावित', 'प्रभावित', 'Afectados'],
  [/\bvictims\b/gi, 'पीड़ित', 'पीडित', 'víctimas'],
  [/\bcompleted drills\b/gi, 'पूर्ण अभ्यास', 'पूर्ण सराव', 'ejercicios completados'],
  [/\bAvg Score\b/g, 'औसत स्कोर', 'सरासरी गुण', 'Puntaje prom.'],
  [/\bXR Readiness:\b/g, 'XR तैयारी:', 'XR तयारी:', 'Preparación XR:'],
  [/\bSector (\d+)\b/g, 'सेक्टर $1', 'विभाग $1', 'Sector $1'],
  [/\bRiverbend District\b/g, 'रिवरबेंड क्षेत्र', 'रिव्हरबेंड भाग', 'Distrito Riverbend'],
  [/\bHarbor Annex\b/g, 'हार्बर एनेक्स', 'हार्बर अ‍ॅनेक्स', 'Harbor Annex'],
  [/\bDockyard Industrial Park\b/g, 'डॉकयार्ड औद्योगिक क्षेत्र', 'डॉकयार्ड औद्योगिक पार्क', 'Parque Industrial Dockyard'],
  [/\bBaylink Overpass Km (\d+)\b/g, 'बेलिंक ओवरपास कि.मी. $1', 'बेलिंक ओव्हरपास कि.मी. $1', 'Paso Baylink Km $1'],
  [/\bCentral Pavilion Shelter\b/g, 'सेंट्रल पैविलियन आश्रय', 'सेंट्रल पॅव्हेलियन निवारा', 'Refugio Central'],
  [/\(Simulated\)/g, '(सिमुलेटेड)', '(सराव)', '(Simulado)'],
  [/\bFLOOD\b/g, 'बाढ़', 'पूर', 'INUNDACIÓN'],
  [/\bEARTHQUAKE\b/g, 'भूकंप', 'भूकंप', 'SISMO'],
  [/\bFIRE\b/g, 'आग', 'आग', 'INCENDIO'],
  [/\bMASS CASUALTY\b/g, 'सामूहिक हताहत', 'मोठी दुर्घटना', 'VÍCTIMAS MÚLTIPLES'],
  [/\bCRITICAL\b/g, 'गंभीर', 'गंभीर', 'CRÍTICO'],
  [/\bHIGH\b/g, 'उच्च', 'उच्च', 'ALTO'],
  [/\bMODERATE\b/g, 'मध्यम', 'मध्यम', 'MODERADO'],
  [/\bRadio\b/g, 'रेडियो', 'रेडिओ', 'Radio'],
  [/\bMoves\b/gi, 'चालें', 'चाली', 'Movimientos'],
  [/\bSCORE\b/g, 'स्कोर', 'गुण', 'PUNTOS'],
  [/\bSTREAK\b/g, 'लगातार', 'सलग', 'RACHA'],
  [/\bLIVES\b/g, 'जीवन', 'जीव', 'VIDAS'],
  [/\bSAVED\b/g, 'बचाए', 'वाचवले', 'SALVADOS'],
  [/\bPACKED\b/g, 'पैक', 'पॅक', 'EMPACADOS'],
  [/\bMATCHED\b/g, 'मिलाए', 'जोडले', 'EMPAREJADOS'],
  [/\bFlood Rescue Simulation\b/g, 'बाढ़ बचाव सिमुलेशन', 'पूर बचाव सिम्युलेशन', 'Simulación de inundación'],
  [/\bEarthquake & Collapse Rescue\b/g, 'भूकंप व मलबा बचाव', 'भूकंप व इमारत बचाव', 'Rescate en sismo y colapso'],
  [/\bFire Emergency Evacuation\b/g, 'अग्नि आपातकालीन निकासी', 'अग्नी आणीबाणी सुटका', 'Evacuación de incendio'],
  [/\bMass-Casualty Incident \(MCI\)\b/g, 'सामूहिक हताहत घटना (MCI)', 'मोठी दुर्घटना (MCI)', 'Incidente de víctimas múltiples'],
  [/\bIntermediate\b/g, 'मध्यम', 'मध्यम', 'Intermedio'],
  [/\bAdvanced\b/g, 'उच्च', 'प्रगत', 'Avanzado'],
  [/\bExpert\b/g, 'विशेषज्ञ', 'तज्ञ', 'Experto'],
  [/\bOpen Map Directions\b/g, 'मानचित्र दिशा खोलें', 'नकाशा दिशा उघडा', 'Abrir direcciones'],
  [/\bBriefing\b/g, 'विवरण', 'माहिती', 'Resumen'],
  [/\bMission Checklist\b/g, 'मिशन चेकलिस्ट', 'मोहीम यादी', 'Lista de misión'],
  [/\bFinish & Save Performance Report\b/g, 'समाप्त करें व रिपोर्ट सहेजें', 'पूर्ण करा व अहवाल जतन करा', 'Finalizar y guardar reporte'],
  [/\bSelect a Victim in 3D\b/g, '3D में पीड़ित चुनें', '3D मध्ये रुग्ण निवडा', 'Selecciona una víctima en 3D'],
  [/\bPlay Again\b/g, 'फिर से खेलें', 'पुन्हा खेळा', 'Jugar de nuevo'],
  [/\bStart Reflex Drill\b/g, 'रिफ्लेक्स अभ्यास शुरू करें', 'रिफ्लेक्स सराव सुरू करा', 'Iniciar práctica'],
  [/\bGame Over\b/g, 'खेल समाप्त', 'खेळ संपला', 'Juego terminado'],
];

export function translateText(original: string, lang: AppLang): string {
  if (lang === 'en') return original;
  const trimmed = original.trim();
  if (!trimmed || trimmed.length < 2) return original;
  // Skip bare numbers, timestamps, emails, codes, URLs
  if (/^[\d\s:.,/%+\-°()×✓✕•→←#]+$/.test(trimmed)) return original;
  if (trimmed.includes('@') || trimmed.startsWith('http')) return original;

  const exact = PHRASE_DICT[trimmed];
  if (exact) {
    return original.replace(trimmed, exact[lang]);
  }

  let out = original;
  const col = lang === 'hi' ? 1 : lang === 'mr' ? 2 : 3;
  for (const rule of WORD_RULES) {
    out = out.replace(rule[0], rule[col]);
  }
  return out;
}

const SKIP_TAGS = new Set(['SCRIPT', 'STYLE', 'NOSCRIPT', 'CODE', 'KBD', 'OPTION']);
const textOriginals = new WeakMap<Text, string>();
const attrOriginals = new WeakMap<Element, Record<string, string>>();

export function applyDomTranslation(root: HTMLElement, lang: AppLang): void {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode: (node) => {
      const parent = node.parentElement;
      if (!parent || SKIP_TAGS.has(parent.tagName)) return NodeFilter.FILTER_REJECT;
      return node.nodeValue && node.nodeValue.trim().length > 1
        ? NodeFilter.FILTER_ACCEPT
        : NodeFilter.FILTER_REJECT;
    },
  });

  let current = walker.nextNode() as Text | null;
  while (current) {
    const curVal = current.nodeValue || '';
    if (!textOriginals.has(current)) {
      textOriginals.set(current, curVal);
    }
    const base = textOriginals.get(current) || curVal;
    const translated = lang === 'en' ? base : translateText(base, lang);
    if (current.nodeValue !== translated) {
      current.nodeValue = translated;
    }
    current = walker.nextNode() as Text | null;
  }

  // Also translate placeholders & titles
  const els = root.querySelectorAll('input[placeholder], textarea[placeholder], [title]');
  els.forEach((el) => {
    let saved = attrOriginals.get(el);
    if (!saved) {
      saved = {};
      attrOriginals.set(el, saved);
    }
    for (const attr of ['placeholder', 'title'] as const) {
      if (!el.hasAttribute(attr)) continue;
      if (!(attr in saved)) saved[attr] = el.getAttribute(attr) || '';
      const next = lang === 'en' ? saved[attr] : translateText(saved[attr], lang);
      if (el.getAttribute(attr) !== next) el.setAttribute(attr, next);
    }
  });
}
