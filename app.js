/* ═══════════════════════════════════════════════
   SHADOW SHIELD – App Logic (app.js)
   Pure Vanilla JS – No dependencies required
   ═══════════════════════════════════════════════ */

'use strict';

/* ────────────────────────────────────────
   STATE
   ──────────────────────────────────────── */
const state = {
  lang: 'en',
  userType: null,
  isProtected: false,
  seniorMode: false,
  blockedLinks: 0,
  blockedEmails: 0,
  blockedCalls: 0,
  reportType: 'link',
  pendingThreat: null,
  userName: 'User',
  bgMonitorTimer: null,     // background monitor interval ref
  activityLog: [],          // log of all scanned items
  modalQueue: [],           // queued fraud alerts
  modalOpen: false,         // is a fraud modal currently shown
};

/* ────────────────────────────────────────
   TRANSLATIONS
   ──────────────────────────────────────── */
const T = {
  en: {
    continue: 'Continue',
    loginTitle: '🔐 Create Your Profile',
    loginSubtitle: 'Select your user type to personalize protection',
    loginDivider: 'Login With',
    googleBtn: 'Sign in with Google',
    activateBtn: 'Activate Shadow Shield',
    studentLabel: 'Student', adultLabel: 'Adult', seniorLabel: 'Senior Citizen',
    studentDesc: 'Smart protection for learners',
    adultDesc: 'Professional-grade security',
    seniorDesc: 'Extra care & voice alerts',
    shieldInactive: 'Protection Inactive',
    shieldSubInactive: 'Tap to activate your shield',
    shieldActive: 'Shield Activated ✓',
    shieldSubActive: 'Your device is now protected',
    startBtn: '▶ Start Shadow Shield Protection',
    stopBtn: '⏹ Deactivate Protection',
    scanLink: 'Check Link',
    scanLinkSub: 'Paste or tap to scan a URL',
    scanEmail: 'Scan Email',
    scanEmailSub: 'Sample phishing email incoming...',
    scanCall: 'Incoming Call',
    scanCallSub: '+91 98765 43210 – Unknown',
    statsTitle: '📊 Protection Stats',
    blockedLinks: 'Links Blocked',
    blockedEmails: 'Emails Blocked',
    blockedCalls: 'Calls Blocked',
    reportTitle: '🚨 Report a Scam',
    reportSubtitle: 'Help us protect others – report scams to the Cyber Security Department',
    reportBtnText: 'Send Report to Cyber Security Dept.',
    navHome: 'Home', navScan: 'Scan', navStats: 'Stats', navReport: 'Report',
    modalProceed: 'Proceed Anyway',
    modalBlock: 'Block & Stay Safe',
    safeConfirm: 'You are protected by Shadow Shield',
    protectedTitle: 'You Are Protected!',
    protectedMsg: 'Shadow Shield blocked the threat. Your device is safe.',
    reportModalMsg: 'Your scam report has been sent to the Government Cyber Security Department. Thank you for helping protect others!',
  },
  hi: {
    continue: 'जारी रखें',
    loginTitle: '🔐 अपनी प्रोफ़ाइल बनाएं',
    loginSubtitle: 'सुरक्षा को व्यक्तिगत बनाने के लिए उपयोगकर्ता प्रकार चुनें',
    loginDivider: 'लॉगिन करें',
    googleBtn: 'Google से साइन इन करें',
    activateBtn: 'Shadow Shield सक्रिय करें',
    studentLabel: 'छात्र', adultLabel: 'वयस्क', seniorLabel: 'वरिष्ठ नागरिक',
    studentDesc: 'छात्रों के लिए स्मार्ट सुरक्षा',
    adultDesc: 'पेशेवर-स्तर की सुरक्षा',
    seniorDesc: 'अतिरिक्त देखभाल और आवाज़ अलर्ट',
    shieldInactive: 'सुरक्षा निष्क्रिय',
    shieldSubInactive: 'अपना शील्ड सक्रिय करने के लिए टैप करें',
    shieldActive: 'शील्ड सक्रिय ✓',
    shieldSubActive: 'आपका डिवाइस अब सुरक्षित है',
    startBtn: '▶ Shadow Shield सुरक्षा शुरू करें',
    stopBtn: '⏹ सुरक्षा बंद करें',
    scanLink: 'लिंक जाँचें',
    scanLinkSub: 'URL स्कैन करने के लिए टैप करें',
    scanEmail: 'ईमेल स्कैन करें',
    scanEmailSub: 'फ़िशिंग ईमेल आ रही है...',
    scanCall: 'आने वाली कॉल',
    scanCallSub: '+91 98765 43210 – अज्ञात',
    statsTitle: '📊 सुरक्षा आँकड़े',
    blockedLinks: 'ब्लॉक किए गए लिंक',
    blockedEmails: 'ब्लॉक किए गए ईमेल',
    blockedCalls: 'ब्लॉक की गई कॉल',
    reportTitle: '🚨 धोखाधड़ी रिपोर्ट करें',
    reportSubtitle: 'दूसरों को सुरक्षित करने में मदद करें – साइबर सुरक्षा विभाग को रिपोर्ट करें',
    reportBtnText: 'साइबर सुरक्षा विभाग को रिपोर्ट भेजें',
    navHome: 'होम', navScan: 'स्कैन', navStats: 'आँकड़े', navReport: 'रिपोर्ट',
    modalProceed: 'फिर भी खोलें',
    modalBlock: 'ब्लॉक करें और सुरक्षित रहें',
    safeConfirm: 'आप Shadow Shield द्वारा सुरक्षित हैं',
    protectedTitle: 'आप सुरक्षित हैं!',
    protectedMsg: 'Shadow Shield ने खतरे को रोक दिया। आपका डिवाइस सुरक्षित है।',
    reportModalMsg: 'आपकी स्कैम रिपोर्ट सरकारी साइबर सुरक्षा विभाग को भेज दी गई है। धन्यवाद!',
  },
  mr: {
    continue: 'पुढे जा',
    loginTitle: '🔐 आपली प्रोफाईल तयार करा',
    loginSubtitle: 'संरक्षण वैयक्तिकृत करण्यासाठी वापरकर्ता प्रकार निवडा',
    loginDivider: 'लॉगिन करा',
    googleBtn: 'Google सह साइन इन करा',
    activateBtn: 'Shadow Shield सक्रिय करा',
    studentLabel: 'विद्यार्थी', adultLabel: 'प्रौढ', seniorLabel: 'ज्येष्ठ नागरिक',
    studentDesc: 'विद्यार्थ्यांसाठी स्मार्ट संरक्षण',
    adultDesc: 'व्यावसायिक दर्जाची सुरक्षा',
    seniorDesc: 'अतिरिक्त काळजी आणि व्हॉइस अलर्ट',
    shieldInactive: 'संरक्षण निष्क्रिय',
    shieldSubInactive: 'शील्ड सक्रिय करण्यासाठी टॅप करा',
    shieldActive: 'शील्ड सक्रिय ✓',
    shieldSubActive: 'आपले डिव्हाइस आता सुरक्षित आहे',
    startBtn: '▶ Shadow Shield संरक्षण सुरू करा',
    stopBtn: '⏹ संरक्षण बंद करा',
    scanLink: 'लिंक तपासा', scanLinkSub: 'URL स्कॅन करण्यासाठी टॅप करा',
    scanEmail: 'ईमेल स्कॅन करा', scanEmailSub: 'फिशिंग ईमेल येत आहे...',
    scanCall: 'येणारी कॉल', scanCallSub: '+91 98765 43210 – अज्ञात',
    statsTitle: '📊 संरक्षण आकडेवारी',
    blockedLinks: 'ब्लॉक केलेले लिंक',
    blockedEmails: 'ब्लॉक केलेले ईमेल',
    blockedCalls: 'ब्लॉक केलेल्या कॉल',
    reportTitle: '🚨 फसवणूक नोंदवा',
    reportSubtitle: 'इतरांना सुरक्षित ठेवण्यास मदत करा – सायबर सुरक्षा विभागाला नोंदवा',
    reportBtnText: 'सायबर सुरक्षा विभागाला अहवाल पाठवा',
    navHome: 'होम', navScan: 'स्कॅन', navStats: 'आकडे', navReport: 'नोंदव',
    modalProceed: 'तरीही उघडा',
    modalBlock: 'ब्लॉक करा आणि सुरक्षित राहा',
    safeConfirm: 'तुम्ही Shadow Shield द्वारे संरक्षित आहात',
    protectedTitle: 'तुम्ही सुरक्षित आहात!',
    protectedMsg: 'Shadow Shield ने धोका रोखला. तुमचे डिव्हाइस सुरक्षित आहे.',
    reportModalMsg: 'तुमचा स्कॅम अहवाल सरकारी सायबर सुरक्षा विभागाला पाठवला गेला आहे. धन्यवाद!',
  },
  ta: {
    continue: 'தொடரவும்',
    loginTitle: '🔐 உங்கள் சுயவிவரத்தை உருவாக்கவும்',
    loginSubtitle: 'பயனர் வகையை தேர்ந்தெடுக்கவும்',
    loginDivider: 'உள்நுழைக',
    googleBtn: 'Google மூலம் உள்நுழைக',
    activateBtn: 'Shadow Shield இயக்கவும்',
    studentLabel: 'மாணவர்', adultLabel: 'பெரியவர்', seniorLabel: 'மூத்த குடிமக்கள்',
    studentDesc: 'மாணவர்களுக்கான பாதுகாப்பு',
    adultDesc: 'தொழில்முறை பாதுகாப்பு',
    seniorDesc: 'கூடுதல் கவனிப்பு',
    shieldInactive: 'பாதுகாப்பு செயலற்றது',
    shieldSubInactive: 'கேடயத்தை இயக்க தட்டவும்',
    shieldActive: 'கேடயம் இயக்கப்பட்டது ✓',
    shieldSubActive: 'உங்கள் சாதனம் இப்போது பாதுகாப்பாக உள்ளது',
    startBtn: '▶ பாதுகாப்பை தொடங்கவும்',
    stopBtn: '⏹ பாதுகாப்பை நிறுத்தவும்',
    scanLink: 'இணைப்பை சரிபார்', scanLinkSub: 'URL ஐ ஸ்கேன் செய்யவும்',
    scanEmail: 'மின்னஞ்சல் ஸ்கேன்', scanEmailSub: 'வருகிறது...',
    scanCall: 'அழைப்பு வருகிறது', scanCallSub: '+91 98765 43210',
    statsTitle: '📊 பாதுகாப்பு புள்ளிவிவரங்கள்',
    blockedLinks: 'தடுக்கப்பட்ட இணைப்புகள்',
    blockedEmails: 'தடுக்கப்பட்ட மின்னஞ்சல்கள்',
    blockedCalls: 'தடுக்கப்பட்ட அழைப்புகள்',
    reportTitle: '🚨 மோசடியை புகாரளிக்கவும்',
    reportSubtitle: 'மற்றவர்களை பாதுகாக்க உதவுங்கள்',
    reportBtnText: 'சைபர் பாதுகாப்பு துறைக்கு அனுப்பவும்',
    navHome: 'முகப்பு', navScan: 'ஸ்கேன்', navStats: 'புள்ளிகள்', navReport: 'புகார்',
    modalProceed: 'எப்படியும் திற',
    modalBlock: 'தடு & பாதுகாப்பாக இரு',
    safeConfirm: 'நீங்கள் Shadow Shield ஆல் பாதுகாக்கப்படுகிறீர்கள்',
    protectedTitle: 'நீங்கள் பாதுகாப்பாக உள்ளீர்கள்!',
    protectedMsg: 'Shadow Shield அச்சுறுத்தலை தடுத்தது.',
    reportModalMsg: 'உங்கள் புகார் சைபர் பாதுகாப்பு துறைக்கு அனுப்பப்பட்டது. நன்றி!',
  },
  te: {
    continue: 'కొనసాగించు',
    loginTitle: '🔐 మీ ప్రొఫైల్ సృష్టించండి',
    loginSubtitle: 'వినియోగదారు రకాన్ని ఎంచుకోండి',
    loginDivider: 'లాగిన్ చేయండి',
    googleBtn: 'Google తో సైన్ ఇన్ చేయండి',
    activateBtn: 'Shadow Shield ప్రారంభించండి',
    studentLabel: 'విద్యార్థి', adultLabel: 'పెద్దవారు', seniorLabel: 'వృద్ధ పౌరుడు',
    studentDesc: 'విద్యార్థులకు స్మార్ట్ రక్షణ',
    adultDesc: 'వృత్తిపరమైన రక్షణ',
    seniorDesc: 'అదనపు శ్రద్ధ',
    shieldInactive: 'రక్షణ నిష్క్రియంగా ఉంది',
    shieldSubInactive: 'షీల్డ్ సక్రియం చేయడానికి నొక్కండి',
    shieldActive: 'షీల్డ్ సక్రియమైంది ✓',
    shieldSubActive: 'మీ పరికరం ఇప్పుడు సురక్షితంగా ఉంది',
    startBtn: '▶ Shadow Shield రక్షణ ప్రారంభించండి',
    stopBtn: '⏹ రక్షణ ఆపండి',
    scanLink: 'లింక్ తనిఖీ చేయండి', scanLinkSub: 'URL స్కాన్ చేయడానికి నొక్కండి',
    scanEmail: 'ఇమెయిల్ స్కాన్', scanEmailSub: 'ఫిషింగ్ ఇమెయిల్ వస్తున్నది...',
    scanCall: 'ఇన్కమింగ్ కాల్', scanCallSub: '+91 98765 43210',
    statsTitle: '📊 రక్షణ గణాంకాలు',
    blockedLinks: 'బ్లాక్ చేసిన లింక్‌లు',
    blockedEmails: 'బ్లాక్ చేసిన ఇమెయిల్‌లు',
    blockedCalls: 'బ్లాక్ చేసిన కాల్‌లు',
    reportTitle: '🚨 స్కామ్ నివేదించండి',
    reportSubtitle: 'ఇతరులను రక్షించడంలో సహాయపడండి',
    reportBtnText: 'సైబర్ భద్రతా విభాగానికి పంపండి',
    navHome: 'హోమ్', navScan: 'స్కాన్', navStats: 'గణాంకాలు', navReport: 'నివేదిక',
    modalProceed: 'ఏమైనా తెరవండి',
    modalBlock: 'బ్లాక్ చేయండి & సురక్షితంగా ఉండండి',
    safeConfirm: 'మీరు Shadow Shield ద్వారా సురక్షితంగా ఉన్నారు',
    protectedTitle: 'మీరు సురక్షితంగా ఉన్నారు!',
    protectedMsg: 'Shadow Shield బెదిరింపును నిరోధించింది.',
    reportModalMsg: 'మీ స్కామ్ నివేదిక సైబర్ భద్రత విభాగానికి పంపబడింది. ధన్యవాదాలు!',
  },
  bn: {
    continue: 'চালিয়ে যান',
    loginTitle: '🔐 আপনার প্রোফাইল তৈরি করুন',
    loginSubtitle: 'ব্যবহারকারী ধরন নির্বাচন করুন',
    loginDivider: 'লগইন করুন',
    googleBtn: 'Google দিয়ে সাইন ইন করুন',
    activateBtn: 'Shadow Shield সক্রিয় করুন',
    studentLabel: 'ছাত্র', adultLabel: 'প্রাপ্তবয়স্ক', seniorLabel: 'বয়স্ক নাগরিক',
    studentDesc: 'শিক্ষার্থীদের জন্য স্মার্ট সুরক্ষা',
    adultDesc: 'পেশাদার সুরক্ষা',
    seniorDesc: 'অতিরিক্ত যত্ন',
    shieldInactive: 'সুরক্ষা নিষ্ক্রিয়',
    shieldSubInactive: 'সিল্ড সক্রিয় করতে ট্যাপ করুন',
    shieldActive: 'শিল্ড সক্রিয় ✓',
    shieldSubActive: 'আপনার ডিভাইস এখন সুরক্ষিত',
    startBtn: '▶ Shadow Shield সুরক্ষা শুরু করুন',
    stopBtn: '⏹ সুরক্ষা বন্ধ করুন',
    scanLink: 'লিঙ্ক পরীক্ষা করুন', scanLinkSub: 'URL স্ক্যান করতে ট্যাপ করুন',
    scanEmail: 'ইমেইল স্ক্যান', scanEmailSub: 'ফিশিং ইমেইল আসছে...',
    scanCall: 'আসছে কল', scanCallSub: '+91 98765 43210',
    statsTitle: '📊 সুরক্ষা পরিসংখ্যান',
    blockedLinks: 'ব্লক করা লিঙ্ক',
    blockedEmails: 'ব্লক করা ইমেইল',
    blockedCalls: 'ব্লক করা কল',
    reportTitle: '🚨 স্ক্যাম রিপোর্ট করুন',
    reportSubtitle: 'অন্যদের সুরক্ষিত রাখতে সাহায্য করুন',
    reportBtnText: 'সাইবার নিরাপত্তা বিভাগে পাঠান',
    navHome: 'হোম', navScan: 'স্ক্যান', navStats: 'পরিসংখ্যান', navReport: 'রিপোর্ট',
    modalProceed: 'যেভাবেই হোক খুলুন',
    modalBlock: 'ব্লক করুন ও নিরাপদ থাকুন',
    safeConfirm: 'আপনি Shadow Shield দ্বারা সুরক্ষিত',
    protectedTitle: 'আপনি সুরক্ষিত!',
    protectedMsg: 'Shadow Shield হুমকি রোধ করেছে।',
    reportModalMsg: 'আপনার স্ক্যাম রিপোর্ট সাইবার নিরাপত্তা বিভাগে পাঠানো হয়েছে। ধন্যবাদ!',
  }
};

/* ── Threat data for simulations ── */
const THREATS = {
  link: {
    danger: [
      { title: '⚠️ Fraud Link Detected!', msg: 'This URL is a known phishing website attempting to steal your banking credentials.', risk: 'HIGH', type: 'Phishing Link', source: 'bank-secure-fake.xyz' },
      { title: '⚠️ Malicious URL!', msg: 'This link leads to a fake lottery scam page. Do NOT open it.', risk: 'HIGH', type: 'Lottery Scam', source: 'win-prize-now.tk' },
      { title: '⚠️ Dangerous Link!', msg: 'This site installs malware on your device automatically.', risk: 'CRITICAL', type: 'Malware Download', source: 'free-offer123.ru' },
    ],
    safe: [
      { msg: 'This URL has been verified and is safe to open.', source: 'google.com' },
      { msg: 'This website is secured and trusted.', source: 'wikipedia.org' },
    ]
  },
  email: {
    danger: [
      { title: '⚠️ Phishing Email!', msg: 'This email is pretending to be from your bank, asking for OTP and personal details.', risk: 'HIGH', type: 'Bank Phishing', source: 'noreply@fake-sbi.com' },
      { title: '⚠️ Fraud Email!', msg: 'This email offers fake rewards and captures your financial info.', risk: 'HIGH', type: 'Fake Offer', source: 'winner@prizedrop.xyz' },
    ],
    safe: [
      { msg: 'This email is legitimate and from a verified sender.', source: 'notifications@amazon.in' },
    ]
  },
  call: {
    danger: [
      { title: '⚠️ Fraud Call Alert!', msg: 'This number is associated with KYC fraud. The caller may pretend to be a bank official.', risk: 'HIGH', type: 'KYC Fraud Call', source: '+91 80000 12345' },
      { title: '⚠️ Spam Call!', msg: 'This is an automated scam call attempting to collect personal information.', risk: 'MEDIUM', type: 'Robocall Scam', source: '+91 99999 11111' },
    ],
    safe: [
      { msg: 'This number is verified and safe.', source: '+91 18002334567' },
    ]
  }
};

/* ────────────────────────────────────────
   HELPERS
   ──────────────────────────────────────── */
function t(key) {
  return (T[state.lang] && T[state.lang][key]) || T['en'][key] || key;
}

function $id(id) { return document.getElementById(id); }

function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  const screen = $id(id);
  if (screen) screen.classList.add('active');
}

function showModal(id) {
  const m = $id(id);
  if (m) { m.style.display = 'flex'; setTimeout(() => m.classList.add('active'), 10); }
}
function closeModal(id) {
  const m = $id(id);
  if (m) { m.classList.remove('active'); setTimeout(() => m.style.display = 'none', 300); }
}

function toast(text, type = 'info') {
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
  }
  const t = document.createElement('div');
  t.className = `toast ${type}`;
  t.innerHTML = `<span>${type === 'success' ? '✅' : type === 'danger' ? '🚨' : 'ℹ️'}</span><span>${text}</span>`;
  container.appendChild(t);
  setTimeout(() => { t.classList.add('removing'); setTimeout(() => t.remove(), 300); }, 3500);
}

function speak(text) {
  if (!state.seniorMode) return;
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = state.lang === 'hi' ? 'hi-IN' : state.lang === 'mr' ? 'mr-IN' : 'en-IN';
    u.rate = 0.9;
    u.volume = 1;
    window.speechSynthesis.speak(u);
  }
}

function animateCounter(elementId, target, duration = 800) {
  const el = $id(elementId);
  if (!el) return;
  const start = parseInt(el.textContent) || 0;
  const range = target - start;
  const startTime = performance.now();
  function step(now) {
    const elapsed = now - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.round(start + range * eased);
    if (progress < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

/* ────────────────────────────────────────
   SCREEN 1: LANGUAGE
   ──────────────────────────────────────── */
function selectLanguage(lang, btn) {
  state.lang = lang;
  document.querySelectorAll('.lang-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  // Update continue button text
  $id('lang-btn-text').textContent = t('continue');
}

function goToLogin() {
  applyTranslations();
  showScreen('screen-login');
}

/* ────────────────────────────────────────
   SCREEN 2: LOGIN
   ──────────────────────────────────────── */
function selectUserType(type, btn) {
  state.userType = type;
  document.querySelectorAll('.user-type-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');

  // Apply senior mode automatically
  if (type === 'senior') {
    state.seniorMode = true;
    document.body.classList.add('senior-mode');
  } else {
    state.seniorMode = false;
    document.body.classList.remove('senior-mode');
  }

  // Update avatar letter
  const avatarMap = { student: 'S', adult: 'A', senior: 'G' };
  $id('user-avatar').textContent = avatarMap[type] || 'U';
}

function validatePhone(input) {
  input.value = input.value.replace(/\D/g, '').slice(0, 10);
}

function googleSignIn() {
  toast('Google Sign-In simulated ✓', 'success');
  state.userName = 'Google User';
  $id('user-avatar').textContent = 'G';
  setTimeout(doLogin, 500);
}

function doLogin() {
  if (!state.userType) {
    toast('Please select a user type first', 'danger');
    return;
  }
  const phone = $id('input-phone').value.trim();
  const email = $id('input-email').value.trim();
  if (!phone && !email && state.userName !== 'Google User') {
    toast('Please enter your phone or email', 'danger');
    return;
  }
  // Start loading animation on button
  const btn = $id('btn-login');
  btn.innerHTML = '<span class="btn-icon">⏳</span><span>Activating...</span>';
  btn.disabled = true;

  setTimeout(() => {
    showScreen('screen-dashboard');
    applyDashboardTranslations();
    showSeniorBanner();
    toast(`Welcome! ${state.userType === 'senior' ? '👴 Senior Mode ON' : 'Shadow Shield is ready'}`, 'success');
    if (state.seniorMode) speak('Welcome to Shadow Shield. Senior citizen mode is now active.');
    // Reset button
    btn.innerHTML = `<span class="btn-icon">🛡️</span><span>${t('activateBtn')}</span>`;
    btn.disabled = false;
  }, 1200);
}

function showSeniorBanner() {
  $id('senior-banner').style.display = state.seniorMode ? 'flex' : 'none';
}

/* ────────────────────────────────────────
   TRANSLATIONS
   ──────────────────────────────────────── */
function applyTranslations() {
  $id('login-title').textContent = t('loginTitle');
  $id('login-subtitle').textContent = t('loginSubtitle');
  $id('login-divider-text').textContent = t('loginDivider');
  $id('google-btn-text').textContent = t('googleBtn');
  $id('login-btn-text').textContent = t('activateBtn');
  $id('lbl-student').textContent = t('studentLabel');
  $id('lbl-adult').textContent = t('adultLabel');
  $id('lbl-senior').textContent = t('seniorLabel');
  $id('desc-student').textContent = t('studentDesc');
  $id('desc-adult').textContent = t('adultDesc');
  $id('desc-senior').textContent = t('seniorDesc');
}

function applyDashboardTranslations() {
  $id('shield-status-text').textContent = t('shieldInactive');
  $id('shield-subtext').textContent = t('shieldSubInactive');
  $id('activate-btn-text').textContent = t('startBtn');
  $id('link-label').textContent = t('scanLink');
  $id('link-url-text').textContent = t('scanLinkSub');
  $id('email-label').textContent = t('scanEmail');
  $id('email-sample-text').textContent = t('scanEmailSub');
  $id('call-label').textContent = t('scanCall');
  $id('call-number-text').textContent = t('scanCallSub');
  $id('stats-title').textContent = t('statsTitle');
  $id('lbl-blocked-links').textContent = t('blockedLinks');
  $id('lbl-blocked-emails').textContent = t('blockedEmails');
  $id('lbl-blocked-calls').textContent = t('blockedCalls');
  $id('report-title').textContent = t('reportTitle');
  $id('report-subtitle').textContent = t('reportSubtitle');
  $id('report-btn-text').textContent = t('reportBtnText');
  $id('nav-lbl-home').textContent = t('navHome');
  $id('nav-lbl-scan').textContent = t('navScan');
  $id('nav-lbl-stats').textContent = t('navStats');
  $id('nav-lbl-report').textContent = t('navReport');
  $id('safe-confirm-text').textContent = t('safeConfirm');
  $id('protected-title').textContent = t('protectedTitle');
  $id('protected-msg').textContent = t('protectedMsg');
  $id('report-modal-msg').textContent = t('reportModalMsg');
  $id('modal-proceed-text').textContent = t('modalProceed');
  $id('modal-block-text').textContent = t('modalBlock');
}

/* ────────────────────────────────────────
   SCREEN 3: DASHBOARD
   ──────────────────────────────────────── */
function toggleProtection() {
  state.isProtected = !state.isProtected;

  const shield = $id('main-shield');
  const statusTxt = $id('shield-status-text');
  const subTxt = $id('shield-subtext');
  const btn = $id('btn-activate');
  const aura = $id('shield-aura');
  const card = $id('protection-card');
  const scanSec = $id('scan-section');

  if (state.isProtected) {
    shield.classList.add('protected');
    aura.classList.add('active');
    statusTxt.textContent = t('shieldActive');
    statusTxt.classList.add('active');
    subTxt.textContent = t('shieldSubActive');
    btn.classList.add('deactivate');
    $id('activate-btn-text').textContent = t('stopBtn');

    // Show live feed section
    if (scanSec) { scanSec.style.display = 'block'; scanSec.style.animation = 'fadeInScreen 0.5s ease'; }

    // Pulse effect on card
    card.classList.add('activated-pulse');
    setTimeout(() => card.classList.remove('activated-pulse'), 2000);

    toast('🛡️ Shadow Shield is now active – monitoring in background', 'success');
    speak('Shadow Shield protection is now active. Your device is protected.');

    // Start silent background monitor
    startBackgroundMonitor();
  } else {
    shield.classList.remove('protected');
    aura.classList.remove('active');
    statusTxt.textContent = t('shieldInactive');
    statusTxt.classList.remove('active');
    subTxt.textContent = t('shieldSubInactive');
    btn.classList.remove('deactivate');
    $id('activate-btn-text').textContent = t('startBtn');
    if (scanSec) scanSec.style.display = 'none';
    toast('Shadow Shield deactivated', 'info');
    stopBackgroundMonitor();
  }
}

/* ════════════════════════════════════════════
   BACKGROUND MONITOR ENGINE
   Simulates device events: new links opened,
   emails received, calls incoming.
   Only raises an alert when fraud is detected.
   Safe items are silently passed through.
   ════════════════════════════════════════════ */

// Pool of simulated incoming events (what the OS would intercept)
const INCOMING_EVENTS = [
  // Links – mostly safe, some fraud
  { type: 'link', outcome: 'safe', detail: 'flipkart.com/sale/offers', label: 'New link opened' },
  { type: 'link', outcome: 'safe', detail: 'youtube.com/watch?v=abc123', label: 'New link opened' },
  { type: 'link', outcome: 'danger', detail: 'sbi-kyc-verify.xyz/login', label: 'New link opened' },
  { type: 'link', outcome: 'safe', detail: 'irctc.co.in/nget/train-search', label: 'New link opened' },
  { type: 'link', outcome: 'danger', detail: 'free-recharge-trick.tk/now', label: 'New link opened' },
  { type: 'link', outcome: 'safe', detail: 'google.com/maps', label: 'New link opened' },
  { type: 'link', outcome: 'danger', detail: 'prize-winner-2025.ru/claim', label: 'New link opened' },
  // Emails – some phishing
  { type: 'email', outcome: 'safe', detail: 'noreply@zomato.com', label: 'New email received' },
  { type: 'email', outcome: 'danger', detail: 'support@hdfc-verify.net', label: 'New email received' },
  { type: 'email', outcome: 'safe', detail: 'alerts@paytm.com', label: 'New email received' },
  { type: 'email', outcome: 'danger', detail: 'winner@lottery-india.xyz', label: 'New email received' },
  { type: 'email', outcome: 'safe', detail: 'updates@amazon.in', label: 'New email received' },
  // Calls – some spam
  { type: 'call', outcome: 'safe', detail: '+91 98100 00000 (Saved contact)', label: 'Incoming call' },
  { type: 'call', outcome: 'danger', detail: '+91 80090 11111 (Unknown)', label: 'Incoming call' },
  { type: 'call', outcome: 'safe', detail: '+91 1800 209 6060 (Aadhaar Help)', label: 'Incoming call' },
  { type: 'call', outcome: 'danger', detail: '+91 70050 22222 (Spam-reported)', label: 'Incoming call' },
  { type: 'call', outcome: 'safe', detail: '+91 98765 11111 (Known)', label: 'Incoming call' },
];

let _eventIndex = 0;

function startBackgroundMonitor() {
  stopBackgroundMonitor(); // clear any existing
  _eventIndex = Math.floor(Math.random() * INCOMING_EVENTS.length);
  scheduleNextEvent();
}

function stopBackgroundMonitor() {
  if (state.bgMonitorTimer) {
    clearTimeout(state.bgMonitorTimer);
    state.bgMonitorTimer = null;
  }
}

function scheduleNextEvent() {
  if (!state.isProtected) return;
  // Random interval 6–14 seconds between events (simulates real device activity)
  const delay = 6000 + Math.random() * 8000;
  state.bgMonitorTimer = setTimeout(() => {
    if (!state.isProtected) return;
    const event = INCOMING_EVENTS[_eventIndex % INCOMING_EVENTS.length];
    _eventIndex++;
    processIncomingEvent(event);
    scheduleNextEvent(); // schedule the next one after processing
  }, delay);
}

function processIncomingEvent(event) {
  const { type, outcome, detail, label } = event;

  // Log all activity
  logActivity(type, outcome, detail);

  // Update the live feed UI row (the scan-item in the Scan tab)
  updateLiveFeedRow(type, detail);

  if (outcome === 'danger') {
    // FRAUD detected — raise an alert (only action taken)
    raiseFraudAlert(type, detail);
  }
  // SAFE — do nothing, silently pass through
  // (No popup, no modal, no noise)
}

function updateLiveFeedRow(type, detail) {
  // Update the matching row in the Live Feed section to show latest item
  if (type === 'link') {
    const el = $id('link-url-text');
    if (el) el.textContent = detail;
    updateRowTimestamp('link-row-time');
  } else if (type === 'email') {
    const el = $id('email-sample-text');
    if (el) el.textContent = detail;
    updateRowTimestamp('email-row-time');
  } else if (type === 'call') {
    const el = $id('call-number-text');
    if (el) el.textContent = detail;
    updateRowTimestamp('call-row-time');
  }
}

function updateRowTimestamp(id) {
  const el = $id(id);
  if (el) {
    const now = new Date();
    el.textContent = `Scanned at ${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}:${now.getSeconds().toString().padStart(2, '0')}`;
  }
}

function logActivity(type, outcome, detail) {
  state.activityLog.unshift({ type, outcome, detail, time: new Date() });
  if (state.activityLog.length > 50) state.activityLog.pop();
}

function raiseFraudAlert(type, detail) {
  const pool = THREATS[type].danger;
  const threat = pool[Math.floor(Math.random() * pool.length)];
  // Override source with the actual simulated detail
  const alertData = { ...threat, source: detail, pendingType: type };

  // Queue the alert — don't interrupt if modal already open
  state.modalQueue.push(alertData);
  if (!state.modalOpen) flushAlertQueue();
}

function flushAlertQueue() {
  if (state.modalQueue.length === 0) { state.modalOpen = false; return; }
  state.modalOpen = true;
  const alertData = state.modalQueue.shift();
  state.pendingThreat = { type: alertData.pendingType, threat: alertData };

  const typeIcon = { link: '🔗', email: '📧', call: '📞' };
  $id('modal-icon').textContent = typeIcon[alertData.pendingType] || '⚠️';
  $id('modal-title').textContent = alertData.title;
  $id('modal-msg').textContent = alertData.msg;
  $id('threat-risk').textContent = alertData.risk;
  $id('threat-type').textContent = alertData.type;
  $id('threat-source').textContent = alertData.source;

  showModal('warning-modal');
  speak(`Warning! ${alertData.title}. ${alertData.msg}`);
}

/* ────────────────────────────────────────
   MANUAL SIMULATION (Demo buttons in UI)
   Simulates a new incoming item of that type
   for demonstration purposes.
   ──────────────────────────────────────── */
function simulateScan(type, outcome) {
  if (!state.isProtected) {
    toast('⚠️ Please activate Shadow Shield first', 'danger');
    return;
  }
  // Build a realistic event and run it through the background processor
  const demoDetails = {
    link: { danger: 'kyc-update-sbi.xyz/verify', safe: 'amazon.in/orders' },
    email: { danger: 'helpdesk@paytm-fraud.net', safe: 'no-reply@uidai.gov.in' },
    call: { danger: '+91 80012 99999 (Fraud-reported)', safe: '+91 1800 180 1111 (Govt Helpline)' },
  };
  const detail = demoDetails[type][outcome];
  processIncomingEvent({ type, outcome, detail, label: 'Manual demo' });

  // Brief visual feedback on the row
  flashScanRow(type, outcome);
}

/* Visual flash on the live feed row after manual demo */
function flashScanRow(type, outcome) {
  const rowMap = { link: 'scan-row-link', email: 'scan-row-email', call: 'scan-row-call' };
  const row = $id(rowMap[type]);
  if (!row) return;
  const cls = outcome === 'danger' ? 'row-flash-danger' : 'row-flash-safe';
  row.classList.add(cls);
  setTimeout(() => row.classList.remove(cls), 1200);
}

function proceedAnyway() {
  closeModal('warning-modal');
  // After closing, drain the queue
  setTimeout(flushAlertQueue, 400);
  toast('⚠️ Opened despite warning – stay cautious!', 'danger');
  speak('Warning! You opened a dangerous link. Please be careful.');
}

function blockThreat() {
  const threat = state.pendingThreat;
  closeModal('warning-modal');

  // Increment counter immediately
  if (threat) {
    if (threat.type === 'link') { state.blockedLinks++; animateCounter('blocked-links', state.blockedLinks); updateBar('bar-links', state.blockedLinks); }
    if (threat.type === 'email') { state.blockedEmails++; animateCounter('blocked-emails', state.blockedEmails); updateBar('bar-emails', state.blockedEmails); }
    if (threat.type === 'call') { state.blockedCalls++; animateCounter('blocked-calls', state.blockedCalls); updateBar('bar-calls', state.blockedCalls); }
  }

  setTimeout(() => {
    $id('protected-title').textContent = t('protectedTitle');
    $id('protected-msg').textContent = t('protectedMsg');
    showModal('protected-modal');
    speak('Threat blocked! You are protected by Shadow Shield.');
  }, 300);
}

function closeProtectedModal() {
  closeModal('protected-modal');
  // After user acknowledges, drain any queued alerts
  setTimeout(flushAlertQueue, 400);
}

function closeSafeModal() { closeModal('safe-modal'); }

function updateBar(barId, count) {
  const el = $id(barId);
  if (el) el.style.width = Math.min(count * 4, 100) + '%';
}

/* ────────────────────────────────────────
   SENIOR MODE TOGGLE
   ──────────────────────────────────────── */
function toggleSeniorMode() {
  state.seniorMode = !state.seniorMode;
  document.body.classList.toggle('senior-mode', state.seniorMode);
  $id('senior-banner').style.display = state.seniorMode ? 'flex' : 'none';

  if (state.seniorMode) {
    toast('👴 Senior Mode ON – Voice alerts enabled', 'success');
    speak('Senior citizen mode is now active. Voice alerts are enabled.');
  } else {
    toast('Senior Mode OFF', 'info');
    window.speechSynthesis && window.speechSynthesis.cancel();
  }
}

/* ────────────────────────────────────────
   REPORT SCAM
   ──────────────────────────────────────── */
function switchReportTab(type, btn) {
  state.reportType = type;
  document.querySelectorAll('.report-tab').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  const placeholders = {
    link: 'Enter the suspicious URL / link...',
    email: 'Enter the sender email address...',
    call: 'Enter the scam phone number...',
  };
  $id('report-input').placeholder = placeholders[type];
}

function submitReport() {
  const input = $id('report-input').value.trim();
  if (!input) {
    toast('Please enter the suspicious detail', 'danger');
    return;
  }
  const btn = $id('btn-report');
  btn.innerHTML = '<span>⏳</span><span>Sending...</span>';
  btn.disabled = true;

  setTimeout(() => {
    closeModal('report-modal'); // just in case
    $id('report-input').value = '';
    $id('report-desc').value = '';
    $id('report-modal-msg').textContent = t('reportModalMsg');
    showModal('report-modal');
    btn.innerHTML = `<span>📤</span><span>${t('reportBtnText')}</span>`;
    btn.disabled = false;
    speak('Your report has been sent to the cyber security department. Thank you for helping protect others.');
  }, 1800);
}

/* ────────────────────────────────────────
   BOTTOM NAV / TAB SWITCHING
   ──────────────────────────────────────── */
function switchTab(tab, btn) {
  document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');

  const protCard = $id('protection-card');
  const scanSec = $id('scan-section');
  const statsSec = document.querySelector('.stats-section');
  const reportSec = document.querySelector('.report-section');

  // Hide all
  [protCard, scanSec, statsSec, reportSec].forEach(el => { if (el) el.style.display = 'none'; });

  if (tab === 'home') {
    protCard.style.display = 'block';
    if (state.isProtected && scanSec) scanSec.style.display = 'block';
  } else if (tab === 'scan') {
    if (state.isProtected) {
      if (scanSec) scanSec.style.display = 'block';
    } else {
      protCard.style.display = 'block';
      toast('Activate Shield first to scan threats', 'info');
    }
  } else if (tab === 'stats') {
    if (statsSec) statsSec.style.display = 'block';
  } else if (tab === 'report') {
    if (reportSec) reportSec.style.display = 'block';
  }
}

/* ────────────────────────────────────────
   CLOSE MODALS ON OVERLAY CLICK
   ──────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  // Show language screen
  showScreen('screen-language');

  // Allow clicking outside modal to close safe/protected modals
  ['safe-modal', 'protected-modal', 'report-modal'].forEach(id => {
    const el = $id(id);
    if (el) el.addEventListener('click', (e) => {
      if (e.target === el) closeModal(id);
    });
  });

  // Initialize all sections visible for home tab
  const statsSec = document.querySelector('.stats-section');
  const reportSec = document.querySelector('.report-section');
  if (statsSec) statsSec.style.display = 'block';
  if (reportSec) reportSec.style.display = 'block';

  console.log('%c🛡️ Shadow Shield Loaded', 'color: #00ff88; font-size: 18px; font-weight: bold;');
});
