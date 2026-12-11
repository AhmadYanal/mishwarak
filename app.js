// =========================================================
// 1. قاموس اللغتين (عربي / إنكليزي)
// =========================================================
const i18n = {
  ar: {
    brandName: 'مشوارك',
    brandSub: 'المشوار عليك والسيارة علينا',
    online: 'متصل بالشبكة',
    offline: 'منقطع (Offline)',
    dark: 'ليلي',
    light: 'نهاري',
    noOfficeLogged: 'لم يتم تسجيل دخول مكتب بعد',
    noOfficeSub: 'سجّل دخول مكتبك لعزل طلباتك وسجلاتك عن المكاتب الأخرى',
    officeLoginBtn: '🔑 تسجيل / تبديل حساب المكتب',
    officeLoginTitle: 'بوابة دخول مكاتب التأجير (مساحة عمل مستقلة لكل مكتب)',
    lblLoginOfficeName: 'اسم مكتب التأجير',
    lblLoginOfficeCode: 'رمز المكتب / رقم السجل (PIN)',
    officeIsolationHint: 'يُنشئ النظام مساحة تخزين مستقلة تماماً لهذا المكتب.',
    confirmOfficeLoginBtn: '✓ دخول إلى مساحة المكتب',
    roleLabel: 'وضع العرض (الدور الحالي):',
    roleRenter: '👤 المستأجر',
    roleOffice: '🏢 مكتب التأجير',
    roleReviewer: '⚖️ المراجع البشري',
    offlineBanner: '<strong>وضع العمل دون اتصال (Offline-First):</strong> يتم حفظ الصور والمحاضر محلياً في قاعدة البيانات المدمجة (IndexedDB) مع بصمتها الرقمية، وستُزامَن تلقائياً فور عودة الاتصال.',
    step1Nav: 'إثبات الاتفاق',
    step2Nav: 'محضر التسليم',
    step3Nav: 'الإرجاع وكشف التلاعب',
    step4Nav: 'تسوية الوديعة',
    step1Badge: 'الخطوة 1 من 4 • إثبات الاتفاق',
    refLabel: 'الرقم المرجعي:',
    step1Title: 'العقد الرقمي والتحقق من الأهلية',
    step1Sub: 'أدخل بيانات طلب التأجير الجديد يدوياً لاعتماد العقد وتوليد الرقم المرجعي.',
    newOrderBtn: '+ طلب تأجير جديد',
    viewContractBtn: '📄 مسودة العقد',
    newOrderTitle: 'إدخال بيانات طلب تأجير جديد (واجهة مكتب التأجير)',
    lblOfficeName: 'اسم مكتب التأجير',
    lblOfficeAddress: 'عنوان المكتب',
    lblRenterName: 'اسم المستأجر الثلاثي',
    lblRenterNationalId: 'الرقم الوطني للمستأجر',
    lblRenterPhone: 'رقم هاتف المستأجر',
    lblNewOrderLicense: 'تصوير شهادة السواقة للمستأجر (كاميرا الموبايل)',
    lblCarModel: 'موديل المركبة وسنة التصنيع',
    lblCarPlate: 'رقم لوحة المركبة',
    lblCurrency: 'العملة المعتمدة',
    lblDays: 'مدة الاستئجار (أيام)',
    lblDailyRent: 'الأجرة اليومية',
    lblDeposit: 'قيمة الوديعة (الضمان)',
    witnessFormTitle: '👥 بيانات الشهود على كتابة العقد (شاهدين)',
    lblW1Name: 'الاسم الثلاثي للشاهد الأول',
    lblW1Id: 'الرقم الوطني للشاهد الأول',
    lblW2Name: 'الاسم الثلاثي للشاهد الثاني',
    lblW2Id: 'الرقم الوطني للشاهد الثاني',
    createOrderBtn: '✓ اعتماد الطلب وتوليد رقم مرجعي جديد',
    govTitle: 'السجل المدني والمرور (محاكاة)',
    govSub: 'هوية المستأجر وشهادة القيادة صالحة',
    insTitle: 'شركة التأمين الوطنية (محاكاة)',
    insSub: 'تغطية شاملة للمركبة سارية المفعول',
    verified: 'موثّق ✓',
    active: 'ساري ✓',
    currencySwitchLabel: 'عملة العقد والتسوية:',
    infoRenter: 'المستأجر',
    infoOffice: 'مكتب التأجير',
    infoCar: 'موديل المركبة وسنة التصنيع',
    infoPlate: 'رقم لوحة المركبة',
    plateVerifiedSub: 'مطابقة لبيانات العقد',
    infoPrice: 'قيمة استئجار السيارة (الإجمالي)',
    licenseBoxTitle: '🪪 صورة شهادة القيادة للمستأجر (التقاط مباشر من الموبايل)',
    uploadLicenseBtn: '📸 التقاط شهادة السواقة بالكاميرا',
    noLicensePhoto: 'لم تُلتقط صورة شهادة القيادة بعد',
    licenseMaskedText: '🪪 صورة شهادة القيادة (محجوبة للخصوصية)',
    witnessBoxTitle: '👥 الشهود على كتابة العقد',
    privacyNotice: '🔒 <strong>وضع الخصوصية للمراجع البشري:</strong> تم إخفاء بيانات المستأجر والشهود الشخصية تلقائياً؛ يمكنك فحص الأدلة والبصمة الرقمية دون كشف البيانات الشخصية.',
    consentTitle: 'سجل الموافقات والنسخة المعتمدة',
    renterConsent: '1. موافقة المستأجر',
    officeConsent: '2. موافقة مكتب التأجير',
    notSigned: 'لم يتم التوثيق بعد',
    signRenterBtn: 'توقيع المستأجر',
    signOfficeBtn: 'توقيع المكتب',
    tamperContractBtn: '⚠️ اختبار تلاعب ببند في العقد',
    restoreContractBtn: '↺ استعادة النسخة الأصلية',
    origHashLbl: 'البصمة الأصلية المعتمدة (SHA-256):',
    currHashLbl: 'البصمة الحالية للتحقق الفوري:',
    contractTamperMsg: '🚨 <strong>تم كشف تعديل غير مصرّح به!</strong> تم تغيير قيمة الأجرة في العقد بعد التوقيع، مما أدى إلى اختلاف البصمة الرقمية فوراً.',
    nextStep2: 'الانتقال إلى الخطوة 2: محضر التسليم ←',
    step2Badge: 'المسار الرئيسي • الخطوة 2 من 4',
    step2Title: 'محضر التسليم وتوثيق حالة المركبة',
    step2Sub: 'التقط صور السيارة مباشرة بكاميرا الموبايل، سجّل العداد والوقود باللتر، واختبر الحفظ دون اتصال (IndexedDB).',
    fillSamplesBtn: '⚡ تعبئة صور تجريبية سريعة',
    lblDelOdo: 'قراءة العدّاد عند التسليم (كم)',
    lblDelFuel: 'كمية الوقود عند التسليم (باللتر)',
    lblDelScratch: 'توثيق الخدوش أو الملاحظات الموجودة مسبقاً',
    photosTitle: 'التقاط صور حالة المركبة مباشرة (مع بصمة SHA-256 لكل صورة)',
    photosSub: 'على الموبايل يفتح التصوير المباشر فوراً لمنع رفع صور معدّلة من المعرض',
    phFront: '🚗 الواجهة الأمامية', phRear: '🚙 الواجهة الخلفية', phSide: '🚘 الجانب الأيمن', phScratch: '🔍 صورة مقربة للخدش المسبق',
    lblFront: 'الواجهة الأمامية', lblRear: 'الواجهة الخلفية', lblSide: 'الجانب الأيمن', lblScratch: 'الخدش المسبق (دليل رئيسي)',
    choosePhoto: '📸 التقاط مباشر',
    saveHandoverBtn: '💾 حفظ وتوثيق محضر التسليم في قاعدة البيانات',
    nextStep3: 'الانتقال إلى الخطوة 3: الإرجاع وكشف التلاعب ←',
    step3Badge: 'المسار الرئيسي • الخطوة 3 من 4',
    step3Title: 'محضر الإرجاع ومقارنة الأدلة وكشف التلاعب',
    step3Sub: 'مقارنة حالة المركبة عند التسليم والإرجاع، وكشف أي تعديل على ملفات الصور.',
    fillReturnSampleBtn: '⚡ تعبئة صورة إرجاع تجريبية',
    lblRetOdo: 'قراءة العدّاد عند الإرجاع (كم)',
    lblRetFuel: 'كمية الوقود عند الإرجاع (باللتر)',
    lblRetDelay: 'ساعات التأخير عن موعد الإرجاع',
    diffDist: 'المسافة المقطوعة', diffFuel: 'نقص الوقود الموثّق', diffDelay: 'التأخير عن الموعد', diffClaim: 'المبلغ المتنازع عليه (الخدش)',
    compareTitle: 'مقارنة دليل الخدش (قبل الرحلة مقابل بعد الرحلة)',
    compareSub: 'دليل التسليم مقفل تلقائياً من الخطوة 2 لمنع أي تعديل بعد الرحلة',
    tamperPhotoBtn: '⚠️ اختبار تلاعب بصورة التسليم',
    restorePhotoBtn: '↺ استعادة الصورة الأصلية',
    photoTamperMsg: '🚨 <strong>تم كشف تلاعب بملف الصورة!</strong> تغيّرت البصمة الرقمية (SHA-256) لصورة التسليم عن البصمة المسجّلة أصلاً.',
    delEvidence: '1. دليل التسليم (مقفل من الخطوة 2)',
    retEvidence: '2. دليل الإرجاع (بعد الرحلة)',
    noDelPhoto: 'لم تُلتقط صورة الخدش في الخطوة 2 بعد',
    noRetPhoto: '📸 التقط صورة الخدش مباشرة عند الإرجاع',
    uploadRetPhoto: '📸 التقاط صورة الإرجاع',
    disputeTitle: 'سجل الاعتراض والرد (يُحال للمراجعة البشرية)',
    lblRenterObj: 'اعتراض المستأجر',
    lblOfficeReply: 'رد مكتب التأجير',
    saveReturnBtn: '💾 حفظ محضر الإرجاع وإحالة النزاع للتسوية',
    nextStep4: 'الانتقال إلى الخطوة 4: تسوية الوديعة ←',
    step4Badge: 'الخطوة 4 من 4 • التسوية النهائية',
    step4Title: 'تسوية النزاع على الوديعة والمراجعة البشرية',
    step4Sub: 'حساب الرسوم المؤكدة آلياً، إعادة الجزء غير المتنازع عليه فوراً، وتجميد مبلغ الخدش فقط لحين قرار المراجع البشري.',
    settleDeposit: 'إجمالي الوديعة المودعة',
    settleConfirmed: 'الرسوم المؤكدة (تأخير + وقود)',
    settleFrozen: 'المبلغ المجمّد مؤقتاً (نزاع الخدش فقط)',
    settleRefund: 'المُعاد فوراً للمستأجر (غير متنازع عليه)',
    reviewPanelTitle: '⚖️ لوحة قرار المراجعة البشرية',
    reviewPending: 'بانتظار قرار المراجع البشري',
    decideRenterBtn: '✓ اعتماد دليل التسليم (إعادة المبلغ المجمّد للمستأجر)',
    decideOfficeBtn: '⚖️ اعتماد مطالبة المكتب (خصم المبلغ المجمّد)',
    caseClosed: 'تم إغلاق الملف وتوثيقه ✓',
    settleHashLbl: 'بصمة قرار التسوية النهائية (SHA-256):',
    footerText: 'منصة <strong>مشوارك</strong> — المشوار عليك والسيارة علينا | قطاع النقل • سورية',
    resetBtn: '🗑️ مسح بيانات هذا المكتب (Reset)',
    modalTitle: 'مسودة عقد تأجير مركبة ركوب'
  },
  en: {
    brandName: 'Mishwarak',
    brandSub: 'The Trip is On You, The Car is On Us',
    online: 'Online',
    offline: 'Offline Mode',
    dark: 'Dark',
    light: 'Light',
    noOfficeLogged: 'No Office Signed In Yet',
    noOfficeSub: 'Sign in with your office ID to isolate your requests and records',
    officeLoginBtn: '🔑 Office Sign In / Switch',
    officeLoginTitle: 'Rental Office Portal (Isolated Workspace per Office)',
    lblLoginOfficeName: 'Rental Office Name',
    lblLoginOfficeCode: 'Office Code / License ID (PIN)',
    officeIsolationHint: 'Creates an isolated local database namespace for this office.',
    confirmOfficeLoginBtn: '✓ Enter Office Workspace',
    roleLabel: 'Demo View (Current Role):',
    roleRenter: '👤 Renter',
    roleOffice: '🏢 Rental Office',
    roleReviewer: '⚖️ Human Reviewer',
    offlineBanner: '<strong>Offline-First Mode:</strong> Photos and inspection reports are saved locally in IndexedDB with SHA-256 hashes and auto-sync when reconnected.',
    step1Nav: 'Agreement Proof',
    step2Nav: 'Handover Report',
    step3Nav: 'Return & Tamper Check',
    step4Nav: 'Deposit Settlement',
    step1Badge: 'Step 1 of 4 • Agreement Proof',
    refLabel: 'Reference No:',
    step1Title: 'Digital Contract & Eligibility Verification',
    step1Sub: 'Enter new rental request details manually to approve the contract and generate a reference number.',
    newOrderBtn: '+ New Rental Request',
    viewContractBtn: '📄 Contract Draft',
    newOrderTitle: 'Create New Rental Request (Office Portal)',
    lblOfficeName: 'Rental Office Name',
    lblOfficeAddress: 'Office Address',
    lblRenterName: 'Renter Full Triple Name',
    lblRenterNationalId: 'Renter National ID',
    lblRenterPhone: 'Renter Phone Number',
    lblNewOrderLicense: 'Renter Driver License Capture (Mobile Camera)',
    lblCarModel: 'Vehicle Model & Year',
    lblCarPlate: 'License Plate Number',
    lblCurrency: 'Currency',
    lblDays: 'Duration (Days)',
    lblDailyRent: 'Daily Rate',
    lblDeposit: 'Security Deposit',
    witnessFormTitle: '👥 Contract Witnesses (Two Witnesses)',
    lblW1Name: 'First Witness Full Name',
    lblW1Id: 'First Witness National ID',
    lblW2Name: 'Second Witness Full Name',
    lblW2Id: 'Second Witness National ID',
    createOrderBtn: '✓ Create Request & Generate Reference No.',
    govTitle: 'Civil Registry & Traffic (Simulated)',
    govSub: 'Renter ID and driving license are valid',
    insTitle: 'National Insurance (Simulated)',
    insSub: 'Comprehensive vehicle coverage active',
    verified: 'Verified ✓',
    active: 'Active ✓',
    currencySwitchLabel: 'Contract & Settlement Currency:',
    infoRenter: 'Renter',
    infoOffice: 'Rental Office',
    infoCar: 'Vehicle Model & Year',
    infoPlate: 'License Plate Number',
    plateVerifiedSub: 'Matched to contract record',
    infoPrice: 'Total Rental Price',
    licenseBoxTitle: '🪪 Renter Driver License Photo (Live Mobile Capture)',
    uploadLicenseBtn: '📸 Capture License with Camera',
    noLicensePhoto: 'No driver license photo captured yet',
    licenseMaskedText: '🪪 Driver License Photo (Masked PII)',
    witnessBoxTitle: '👥 Contract Witnesses',
    privacyNotice: '🔒 <strong>Human Reviewer Privacy Mode:</strong> Renter and witnesses PII are masked automatically; you can inspect evidence and hashes without exposing personal data.',
    consentTitle: 'Consent Log & Approved Version',
    renterConsent: '1. Renter Consent',
    officeConsent: '2. Rental Office Consent',
    notSigned: 'Not signed yet',
    signRenterBtn: 'Sign as Renter',
    signOfficeBtn: 'Sign as Office',
    tamperContractBtn: '⚠️ Test Contract Tampering',
    restoreContractBtn: '↺ Restore Original',
    origHashLbl: 'Approved Original Hash (SHA-256):',
    currHashLbl: 'Current Live Verification Hash:',
    contractTamperMsg: '🚨 <strong>Unauthorized Edit Detected!</strong> Daily rent was altered after signing, causing an immediate SHA-256 hash mismatch.',
    nextStep2: 'Next Step 2: Handover Report →',
    step2Badge: 'Primary Track • Step 2 of 4',
    step2Title: 'Handover Report & Vehicle Condition',
    step2Sub: 'Capture vehicle photos directly with mobile camera, record odometer & fuel in liters, and test offline saving (IndexedDB).',
    fillSamplesBtn: '⚡ Fill Quick Sample Photos',
    lblDelOdo: 'Odometer at Handover (km)',
    lblDelFuel: 'Fuel Level at Handover (Liters)',
    lblDelScratch: 'Pre-existing Scratches / Notes',
    photosTitle: 'Live Vehicle Condition Photos (SHA-256 per file)',
    photosSub: 'On mobile, live camera opens immediately to prevent uploading edited gallery files',
    phFront: '🚗 Front View', phRear: '🚙 Rear View', phSide: '🚘 Right Side', phScratch: '🔍 Pre-existing Scratch Close-up',
    lblFront: 'Front View', lblRear: 'Rear View', lblSide: 'Right Side', lblScratch: 'Pre-existing Scratch (Key Evidence)',
    choosePhoto: '📸 Live Capture',
    saveHandoverBtn: '💾 Save & Seal Handover Report in DB',
    nextStep3: 'Next Step 3: Return & Tamper Check →',
    step3Badge: 'Primary Track • Step 3 of 4',
    step3Title: 'Return Report, Evidence Comparison & Tamper Detection',
    step3Sub: 'Compare vehicle condition before & after the trip and detect any image file tampering.',
    fillReturnSampleBtn: '⚡ Fill Sample Return Photo',
    lblRetOdo: 'Odometer at Return (km)',
    lblRetFuel: 'Fuel Level at Return (Liters)',
    lblRetDelay: 'Delay Hours Past Due',
    diffDist: 'Distance Driven', diffFuel: 'Fuel Shortage', diffDelay: 'Return Delay', diffClaim: 'Disputed Amount (Scratch)',
    compareTitle: 'Scratch Evidence Comparison (Before vs After)',
    compareSub: 'Handover evidence is locked from Step 2 to prevent post-trip edits',
    tamperPhotoBtn: '⚠️ Test Handover Photo Tampering',
    restorePhotoBtn: '↺ Restore Original Photo',
    photoTamperMsg: '🚨 <strong>Image File Tampering Detected!</strong> The SHA-256 hash no longer matches the sealed handover record.',
    delEvidence: '1. Handover Evidence (Locked from Step 2)',
    retEvidence: '2. Return Evidence (Post-Trip)',
    noDelPhoto: 'No scratch photo captured in Step 2 yet',
    noRetPhoto: '📸 Capture return scratch photo directly',
    uploadRetPhoto: '📸 Capture Return Photo',
    disputeTitle: 'Objection & Response Log (Sent to Human Review)',
    lblRenterObj: 'Renter Objection',
    lblOfficeReply: 'Rental Office Response',
    saveReturnBtn: '💾 Save Return Report & Escalate Dispute',
    nextStep4: 'Next Step 4: Deposit Settlement →',
    step4Badge: 'Step 4 of 4 • Final Settlement',
    step4Title: 'Deposit Dispute Settlement & Human Review',
    step4Sub: 'Auto-calculate confirmed fees, refund undisputed deposit immediately, and freeze only the disputed scratch amount.',
    settleDeposit: 'Total Security Deposit',
    settleConfirmed: 'Confirmed Fees (Delay + Fuel)',
    settleFrozen: 'Frozen Amount (Scratch Dispute Only)',
    settleRefund: 'Immediate Refund to Renter',
    reviewPanelTitle: '⚖️ Human Reviewer Decision Panel',
    reviewPending: 'Awaiting Human Reviewer Decision',
    decideRenterBtn: '✓ Uphold Handover Evidence (Release Frozen Amount to Renter)',
    decideOfficeBtn: '⚖️ Uphold Office Claim (Deduct Frozen Amount)',
    caseClosed: 'Case Closed & Sealed ✓',
    settleHashLbl: 'Final Settlement Receipt Hash (SHA-256):',
    footerText: '<strong>Mishwarak</strong> — The Trip is On You, The Car is On Us | Transport Sector • Syria',
    resetBtn: '🗑️ Reset Office Data',
    modalTitle: 'Vehicle Rental Agreement Draft'
  }
};

function isMobileCameraDevice() {
  const uaMobile = /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent || '');
  const touchDevice = (navigator.maxTouchPoints && navigator.maxTouchPoints > 0) || ('ontouchstart' in window);
  const narrowScreen = window.innerWidth <= 820;
  return uaMobile || (touchDevice && narrowScreen);
}

const RATES = {
  SYP: { symbol: 'ل.س', delayPerHour: 25000, fuelPerLiter: 15000 },
  USD: { symbol: '$',   delayPerHour: 2,     fuelPerLiter: 1.2 }
};

function createEmptyState(officeName = '') {
  return {
    contract: {
      isLoaded: false,
      refNumber: '—',
      currency: 'SYP',
      officeName,
      officeAddress: '',
      renterName: '',
      renterNationalId: '',
      renterPhone: '',
      driverLicense: null,
      carModel: '',
      carPlate: '',
      days: 0,
      dailyRent: 0,
      deposit: 0,
      witness1Name: '',
      witness1Id: '',
      witness2Name: '',
      witness2Id: '',
      renterSignedAt: null,
      officeSignedAt: null,
      originalHash: null,
      isTampered: false
    },
    handover: {
      odometer: 0,
      fuelLiters: 0,
      scratchNote: '',
      photos: { front: null, rear: null, side: null, scratch: null },
      savedAt: null,
      syncStatus: null
    },
    returnReport: {
      odometer: 0,
      fuelLiters: 0,
      delayHours: 0,
      officeClaimAmount: 0,
      scratchPhoto: null,
      renterObjection: '',
      officeReply: '',
      isDeliveryPhotoTampered: false,
      savedAt: null,
      syncStatus: null
    },
    settlement: { decision: null, decidedAt: null, hash: null }
  };
}

let draftNewOrderLicense = null;
const initialEmpty = createEmptyState('');

const appState = {
  lang: 'ar',
  theme: 'light',
  role: 'renter',
  isOffline: false,
  currentStep: 1,
  officeAccount: { id: 'default', name: '', code: '' },
  contract: initialEmpty.contract,
  handover: initialEmpty.handover,
  returnReport: initialEmpty.returnReport,
  settlement: initialEmpty.settlement
};

function generateRefNumber() {
  const prefix = appState.officeAccount.code ? appState.officeAccount.code.replace(/[^A-Za-z0-9]/g, '').toUpperCase() : 'MSH';
  return `${prefix}-2026-${Math.floor(1000 + Math.random() * 9000)}`;
}

const DB_NAME = 'MishwarakDB_MultiOffice';
const DB_VERSION = 1;
const STORE_NAME = 'records';

function scopedKey(key) {
  return `office_${appState.officeAccount.id}_${key}`;
}

function openDB() {
  return new Promise((resolve, reject) => {
    if (!window.indexedDB) { reject(new Error('No IndexedDB')); return; }
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = (e) => {
      const db = e.target.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) db.createObjectStore(STORE_NAME);
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

async function dbSet(key, value) {
  try {
    const db = await openDB();
    return new Promise((resolve) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).put(value, scopedKey(key));
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
    });
  } catch (_) { return null; }
}

async function dbGet(key) {
  try {
    const db = await openDB();
    return new Promise((resolve) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const req = tx.objectStore(STORE_NAME).get(scopedKey(key));
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(null);
    });
  } catch (_) { return null; }
}

async function dbClearCurrentOffice() {
  try {
    const db = await openDB();
    return new Promise((resolve) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      const store = tx.objectStore(STORE_NAME);
      ['contract', 'handover', 'returnReport', 'settlement'].forEach((k) => store.delete(scopedKey(k)));
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
    });
  } catch (_) { return null; }
}

function sha256(ascii) {
  function rightRotate(value, amount) { return (value >>> amount) | (value << (32 - amount)); }
  const mathPow = Math.pow, maxWord = mathPow(2, 32);
  let result = '';
  const words = [], hash = [], k = [], isComposite = {};
  const asciiBitLength = ascii.length * 8;
  let primeCounter = 0;
  for (let candidate = 2; primeCounter < 64; candidate++) {
    if (!isComposite[candidate]) {
      for (let i = 0; i < 313; i += candidate) isComposite[i] = candidate;
      hash[primeCounter] = (mathPow(candidate, 0.5) * maxWord) | 0;
      k[primeCounter++] = (mathPow(candidate, 1 / 3) * maxWord) | 0;
    }
  }
  ascii += '\x80';
  while ((ascii.length % 64) - 56) ascii += '\x00';
  for (let i = 0; i < ascii.length; i++) words[i >> 2] |= ascii.charCodeAt(i) << (((3 - i) % 4) * 8);
  words[words.length] = (asciiBitLength / maxWord) | 0;
  words[words.length] = asciiBitLength;
  for (let j = 0; j < words.length; ) {
    const w = words.slice(j, (j += 16)), oldHash = hash.slice(0);
    for (let i = 0; i < 64; i++) {
      const w15 = w[i - 15], w2 = w[i - 2], a = hash[0], e = hash[4];
      const temp1 = hash[7] + (rightRotate(e, 6) ^ rightRotate(e, 11) ^ rightRotate(e, 25)) + ((e & hash[5]) ^ (~e & hash[6])) + k[i] +
        (w[i] = i < 16 ? w[i] : (w[i - 16] + (rightRotate(w15, 7) ^ rightRotate(w15, 18) ^ (w15 >>> 3)) + w[i - 7] + (rightRotate(w2, 17) ^ rightRotate(w2, 19) ^ (w2 >>> 10))) | 0);
      const temp2 = (rightRotate(a, 2) ^ rightRotate(a, 13) ^ rightRotate(a, 22)) + ((a & hash[1]) ^ (a & hash[2]) ^ (hash[1] & hash[2]));
      hash[7] = hash[6]; hash[6] = hash[5]; hash[5] = hash[4]; hash[4] = (hash[3] + temp1) | 0;
      hash[3] = hash[2]; hash[2] = hash[1]; hash[1] = hash[0]; hash[0] = (temp1 + temp2) | 0;
    }
    for (let i = 0; i < 8; i++) hash[i] = (hash[i] + oldHash[i]) | 0;
  }
  for (let i = 0; i < 8; i++) {
    for (let j = 3; j + 1; j--) {
      const b = (hash[i] >> (j * 8)) & 255;
      result += (b < 16 ? '0' : '') + b.toString(16);
    }
  }
  return result;
}

function formatMoney(amount) {
  const c = appState.contract.currency;
  const num = Number(amount || 0).toLocaleString(appState.lang === 'ar' ? 'ar-SY' : 'en-US', { maximumFractionDigits: 2 });
  return c === 'USD' ? `$${num}` : `${num} ${appState.lang === 'ar' ? 'ل.س' : 'SYP'}`;
}

let toastTimer;
function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.remove('hidden');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.add('hidden'), 3200);
}

function guardMobileCameraClick(e, inputEl) {
  if (!isMobileCameraDevice()) {
    e.preventDefault();
    showToast(
      appState.lang === 'ar'
        ? '📱 الالتقاط المباشر متاح من الموبايل فقط لمنع رفع صور جاهزة أو معدّلة من اللابتوب!'
        : '📱 Live capture is restricted to mobile devices to prevent uploading pre-edited laptop files!'
    );
    return false;
  }
  inputEl.setAttribute('capture', 'environment');
  return true;
}

function bindMobileCameraGuards() {
  document.querySelectorAll('input[type="file"]').forEach((input) => {
    input.setAttribute('capture', 'environment');
    const parentLabel = input.closest('label');
    if (parentLabel && !parentLabel.dataset.cameraGuarded) {
      parentLabel.dataset.cameraGuarded = '1';
      parentLabel.addEventListener('click', (e) => {
        guardMobileCameraClick(e, input);
      });
    }
  });
}

function focusMissingField(el, message, stepNum = null) {
  if (stepNum && appState.currentStep !== Number(stepNum)) {
    goToStep(Number(stepNum));
  }
  if (Number(stepNum) === 1 && newOrderPanel && newOrderPanel.classList.contains('hidden')) {
    newOrderPanel.classList.remove('hidden');
  }
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    if (typeof el.focus === 'function') {
      setTimeout(() => el.focus(), 200);
    }
    const prevOutline = el.style.outline;
    const prevBorder = el.style.borderColor;
    el.style.outline = '2px solid #6b1f2a';
    el.style.borderColor = '#6b1f2a';
    setTimeout(() => {
      el.style.outline = prevOutline;
      el.style.borderColor = prevBorder;
    }, 2500);
  }
  showToast(message);
}

function validateOrderForm() {
  const isAr = appState.lang === 'ar';
  const requiredTextFields = [
    {
      id: 'inOfficeName',
      arMsg: '⚠️ نسيت إدخال اسم مكتب التأجير! تم توجيهك إلى الحقل.',
      enMsg: '⚠️ Rental office name is missing! Focused the field.'
    },
    {
      id: 'inOfficeAddress',
      arMsg: '⚠️ نسيت إدخال عنوان المكتب! تم توجيهك إلى الحقل.',
      enMsg: '⚠️ Office address is missing! Focused the field.'
    },
    {
      id: 'inRenterName',
      arMsg: '⚠️ نسيت إدخال اسم المستأجر الثلاثي! تم توجيهك إلى الحقل.',
      enMsg: '⚠️ Renter full name is missing! Focused the field.'
    },
    {
      id: 'inRenterNationalId',
      arMsg: '⚠️ نسيت إدخال الرقم الوطني للمستأجر! تم توجيهك إلى الحقل.',
      enMsg: '⚠️ Renter National ID is missing! Focused the field.'
    },
    {
      id: 'inRenterPhone',
      arMsg: '⚠️ نسيت إدخال رقم هاتف المستأجر! تم توجيهك إلى الحقل.',
      enMsg: '⚠️ Renter phone number is missing! Focused the field.'
    },
    {
      id: 'inCarModel',
      arMsg: '⚠️ نسيت إدخال موديل المركبة وسنة التصنيع! تم توجيهك إلى الحقل.',
      enMsg: '⚠️ Vehicle model & year is missing! Focused the field.'
    },
    {
      id: 'inCarPlate',
      arMsg: '⚠️ نسيت إدخال رقم لوحة المركبة! تم توجيهك إلى الحقل.',
      enMsg: '⚠️ License plate number is missing! Focused the field.'
    },
    {
      id: 'inDays',
      arMsg: '⚠️ نسيت إدخال مدة الاستئجار (أيام)! تم توجيهك إلى الحقل.',
      enMsg: '⚠️ Rental duration (days) is missing! Focused the field.'
    },
    {
      id: 'inDailyRent',
      arMsg: '⚠️ نسيت إدخال الأجرة اليومية! تم توجيهك إلى الحقل.',
      enMsg: '⚠️ Daily rental rate is missing! Focused the field.'
    },
    {
      id: 'inDeposit',
      arMsg: '⚠️ نسيت إدخال قيمة الوديعة (الضمان)! تم توجيهك إلى الحقل.',
      enMsg: '⚠️ Security deposit is missing! Focused the field.'
    },
    {
      id: 'inWitness1Name',
      arMsg: '⚠️ نسيت إدخال الاسم الثلاثي للشاهد الأول! تم توجيهك إلى الحقل.',
      enMsg: '⚠️ First witness name is missing! Focused the field.'
    },
    {
      id: 'inWitness1Id',
      arMsg: '⚠️ نسيت إدخال الرقم الوطني للشاهد الأول! تم توجيهك إلى الحقل.',
      enMsg: '⚠️ First witness National ID is missing! Focused the field.'
    },
    {
      id: 'inWitness2Name',
      arMsg: '⚠️ نسيت إدخال الاسم الثلاثي للشاهد الثاني! تم توجيهك إلى الحقل.',
      enMsg: '⚠️ Second witness name is missing! Focused the field.'
    },
    {
      id: 'inWitness2Id',
      arMsg: '⚠️ نسيت إدخال الرقم الوطني للشاهد الثاني! تم توجيهك إلى الحقل.',
      enMsg: '⚠️ Second witness National ID is missing! Focused the field.'
    }
  ];

  for (const item of requiredTextFields) {
    const el = document.getElementById(item.id);
    if (el && el.value.trim() === '') {
      focusMissingField(el, isAr ? item.arMsg : item.enMsg, 1);
      return false;
    }
  }

  const licenseInputEl = document.getElementById('newOrderLicenseInput');
  const licenseLabelEl = licenseInputEl?.closest('label') || licenseInputEl;
  if (!draftNewOrderLicense) {
    focusMissingField(
      licenseLabelEl,
      isAr ? '⚠️ نسيت التقاط صورة شهادة القيادة! تم توجيهك إلى زر التصوير.' : '⚠️ Driver license photo is missing! Focused the capture button.',
      1
    );
    return false;
  }

  return true;
}

function validateHandoverForm() {
  const isAr = appState.lang === 'ar';
  const odoEl = document.getElementById('deliveryOdometer');
  const fuelEl = document.getElementById('deliveryFuelLiters');

  if (odoEl && odoEl.value.trim() === '') {
    focusMissingField(
      odoEl,
      isAr ? '⚠️ نسيت إدخال قراءة العداد عند التسليم! تم توجيهك إلى الخانة.' : '⚠️ Handover odometer is missing! Focused the field.',
      2
    );
    return false;
  }

  if (fuelEl && fuelEl.value.trim() === '') {
    focusMissingField(
      fuelEl,
      isAr ? '⚠️ نسيت إدخال كمية الوقود عند التسليم! تم توجيهك إلى الخانة.' : '⚠️ Handover fuel liters is missing! Focused the field.',
      2
    );
    return false;
  }

  const slotLabels = {
    front: isAr ? 'الواجهة الأمامية' : 'Front View',
    rear: isAr ? 'الواجهة الخلفية' : 'Rear View',
    side: isAr ? 'الجانب الأيمن' : 'Right Side',
    scratch: isAr ? 'الخدش المسبق' : 'Pre-existing Scratch'
  };

  const photoSlots = ['front', 'rear', 'side', 'scratch'];
  for (const slot of photoSlots) {
    if (!appState.handover.photos[slot]) {
      const slotInput = document.querySelector(`.photo-input[data-slot="${slot}"]`);
      const targetEl = slotInput?.closest('.photo-card, label') || document.getElementById(`preview-${slot}`);
      focusMissingField(
        targetEl,
        isAr
          ? `⚠️ نسيت التقاط صورة (${slotLabels[slot]})! تم توجيهك إلى مكانها.`
          : `⚠️ Missing photo (${slotLabels[slot]})! Focused its card.`,
        2
      );
      return false;
    }
  }

  return true;
}

function validateReturnForm() {
  const isAr = appState.lang === 'ar';
  const retOdoEl = document.getElementById('returnOdometer');
  const retFuelEl = document.getElementById('returnFuelLiters');
  const retPhotoInput = document.getElementById('returnScratchInput');
  const retPhotoTarget = retPhotoInput?.closest('.photo-card, label') || document.getElementById('compare-preview-return');

  if (retOdoEl && retOdoEl.value.trim() === '') {
    focusMissingField(
      retOdoEl,
      isAr ? '⚠️ نسيت إدخال قراءة العداد عند الإرجاع! تم توجيهك إلى الخانة.' : '⚠️ Return odometer is missing! Focused the field.',
      3
    );
    return false;
  }

  if (retFuelEl && retFuelEl.value.trim() === '') {
    focusMissingField(
      retFuelEl,
      isAr ? '⚠️ نسيت إدخال كمية الوقود عند الإرجاع! تم توجيهك إلى الخانة.' : '⚠️ Return fuel liters is missing! Focused the field.',
      3
    );
    return false;
  }

  if (!appState.returnReport.scratchPhoto) {
    focusMissingField(
      retPhotoTarget,
      isAr ? '⚠️ نسيت التقاط صورة الخدش عند الإرجاع! تم توجيهك إلى مكانها.' : '⚠️ Return scratch photo is missing! Focused its capture box.',
      3
    );
    return false;
  }

  return true;
}

function observeReveals() {
  document.querySelectorAll('.reveal').forEach((el) => el.classList.add('visible'));
}

const deliveryOdometer = document.getElementById('deliveryOdometer');
const deliveryFuelLiters = document.getElementById('deliveryFuelLiters');
const deliveryScratchNote = document.getElementById('deliveryScratchNote');
const returnOdometer = document.getElementById('returnOdometer');
const returnFuelLiters = document.getElementById('returnFuelLiters');
const returnDelayHours = document.getElementById('returnDelayHours');
const officeClaimAmount = document.getElementById('officeClaimAmount');
const newOrderPanel = document.getElementById('newOrderPanel');
const officeLoginPanel = document.getElementById('officeLoginPanel');
const contractModal = document.getElementById('contractModal');

function renderOfficeBar() {
  const labelEl = document.getElementById('activeOfficeLabel');
  const subEl = document.getElementById('activeOfficeSub');
  if (!labelEl || !subEl) return;
  if (appState.officeAccount.name) {
    labelEl.textContent = appState.lang === 'ar'
      ? `المكتب النشط: ${appState.officeAccount.name} (${appState.officeAccount.code})`
      : `Active Office: ${appState.officeAccount.name} (${appState.officeAccount.code})`;
    subEl.textContent = appState.lang === 'ar'
      ? 'جميع العقود والمحاضر والصور معزولة في مساحة هذا المكتب فقط'
      : 'All contracts, reports and photos are isolated to this office workspace';
    if (document.getElementById('inOfficeName')) {
      document.getElementById('inOfficeName').value = appState.officeAccount.name;
    }
  } else {
    labelEl.textContent = i18n[appState.lang].noOfficeLogged;
    subEl.textContent = i18n[appState.lang].noOfficeSub;
  }
}

function renderPhotoSlot(slot, photoObj) {
  const preview = document.getElementById(`preview-${slot}`);
  const hashEl = document.getElementById(`hash-${slot}`);
  if (!preview || !hashEl || !photoObj) return;
  preview.innerHTML = `<img src="${photoObj.dataUrl}" alt="${slot}" />`;
  hashEl.textContent = `SHA-256: ${photoObj.hash.slice(0, 22)}...`;
}

function renderHandoverSyncBar() {
  const bar = document.getElementById('handoverSyncBar');
  if (!bar) return;
  if (!appState.handover.savedAt) { bar.classList.add('hidden'); return; }
  bar.classList.remove('hidden');
  const isPending = appState.handover.syncStatus === 'pending';
  bar.classList.toggle('pending', isPending);
  document.getElementById('handoverSyncTitle').textContent = isPending
    ? (appState.lang === 'ar' ? 'محفوظ محلياً في IndexedDB (دون اتصال)' : 'Saved Locally in IndexedDB (Offline)')
    : (appState.lang === 'ar' ? 'محضر التسليم محفوظ ومُزامَن بنجاح' : 'Handover Report Saved & Synced');
  document.getElementById('handoverSyncMeta').textContent = `${appState.handover.savedAt} • ${appState.handover.odometer} km • ${appState.handover.fuelLiters} L`;
  const pill = document.getElementById('handoverSyncPill');
  pill.textContent = isPending ? (appState.lang === 'ar' ? 'بانتظار المزامنة ⏳' : 'Pending Sync ⏳') : (appState.lang === 'ar' ? 'تمت المزامنة ✓' : 'Synced ✓');
  pill.className = isPending ? 'pill pill-warn' : 'pill pill-ok';
}

function renderReturnSyncBar() {
  const bar = document.getElementById('returnSyncBar');
  if (!bar) return;
  if (!appState.returnReport.savedAt) { bar.classList.add('hidden'); return; }
  bar.classList.remove('hidden');
  const isPending = appState.returnReport.syncStatus === 'pending';
  bar.classList.toggle('pending', isPending);
  document.getElementById('returnSyncTitle').textContent = isPending
    ? (appState.lang === 'ar' ? 'محضر الإرجاع محفوظ محلياً (دون اتصال)' : 'Return Report Saved Locally (Offline)')
    : (appState.lang === 'ar' ? 'محضر الإرجاع محفوظ ومُزامَن بنجاح' : 'Return Report Saved & Synced');
  document.getElementById('returnSyncMeta').textContent = `${appState.returnReport.savedAt} • ${appState.returnReport.odometer} km • ${appState.returnReport.fuelLiters} L`;
  const pill = document.getElementById('returnSyncPill');
  pill.textContent = isPending ? (appState.lang === 'ar' ? 'بانتظار المزامنة ⏳' : 'Pending Sync ⏳') : (appState.lang === 'ar' ? 'تمت المزامنة ✓' : 'Synced ✓');
  pill.className = isPending ? 'pill pill-warn' : 'pill pill-ok';
}

function getCalculatedDiffs() {
  const startOdo = Number(deliveryOdometer?.value) || appState.handover.odometer || 0;
  const endOdo = Number(returnOdometer?.value) || 0;
  const startFuel = Number(deliveryFuelLiters?.value) || appState.handover.fuelLiters || 0;
  const endFuel = Number(returnFuelLiters?.value) || 0;
  return {
    distance: Math.max(0, endOdo - startOdo),
    fuelShortage: Math.max(0, Number((startFuel - endFuel).toFixed(1))),
    delayHours: Math.max(0, Number(returnDelayHours?.value) || 0),
    claimAmount: Math.max(0, Number(officeClaimAmount?.value) || 0)
  };
}

function updateReturnComparisonUI() {
  const d = getCalculatedDiffs();
  document.getElementById('diffDistanceVal').textContent = `${d.distance} ${appState.lang === 'ar' ? 'كم' : 'km'}`;
  document.getElementById('diffFuelVal').textContent = `${d.fuelShortage} ${appState.lang === 'ar' ? 'لتر' : 'L'}`;
  document.getElementById('diffDelayVal').textContent = `${d.delayHours} ${appState.lang === 'ar' ? 'ساعات' : 'hrs'}`;
  document.getElementById('diffClaimVal').textContent = formatMoney(d.claimAmount);

  const delPhoto = appState.handover.photos.scratch;
  const delPreview = document.getElementById('compare-preview-delivery');
  const delHashEl = document.getElementById('compare-delivery-hash');
  const delCard = document.getElementById('compareDeliveryCard');
  const delPill = document.getElementById('deliveryPhotoStatusPill');
  const tamperAlert = document.getElementById('photoTamperAlert');

  document.getElementById('compare-delivery-note').textContent = deliveryScratchNote?.value.trim() || appState.handover.scratchNote || '—';

  if (delPhoto) {
    delPreview.innerHTML = `<img src="${delPhoto.dataUrl}" alt="Handover Scratch" />`;
    if (appState.returnReport.isDeliveryPhotoTampered) {
      const fakeHash = sha256(delPhoto.hash + '|MODIFIED');
      delHashEl.textContent = `SHA-256 (Modified): ${fakeHash.slice(0, 22)}...`;
      delCard.classList.add('tampered-card');
      delPill.textContent = appState.lang === 'ar' ? 'تلاعب مكتشف ✕' : 'Tampered ✕';
      delPill.className = 'pill pill-danger';
      tamperAlert.classList.remove('hidden');
      document.getElementById('tamperPhotoBtn').classList.add('hidden');
      document.getElementById('restorePhotoBtn').classList.remove('hidden');
    } else {
      delHashEl.textContent = `SHA-256: ${delPhoto.hash.slice(0, 22)}...`;
      delCard.classList.remove('tampered-card');
      delPill.textContent = appState.lang === 'ar' ? 'البصمة سليمة ✓' : 'Hash Verified ✓';
      delPill.className = 'pill pill-ok';
      tamperAlert.classList.add('hidden');
      document.getElementById('tamperPhotoBtn').classList.remove('hidden');
      document.getElementById('restorePhotoBtn').classList.add('hidden');
    }
  } else {
    delPreview.innerHTML = `<span class="photo-placeholder">${i18n[appState.lang].noDelPhoto}</span>`;
    delHashEl.textContent = 'SHA-256: —';
    delCard.classList.remove('tampered-card');
    delPill.textContent = appState.lang === 'ar' ? 'بانتظار الصورة' : 'Pending Photo';
    delPill.className = 'pill pill-warn';
    tamperAlert.classList.add('hidden');
  }

  const retPhoto = appState.returnReport.scratchPhoto;
  const retPreview = document.getElementById('compare-preview-return');
  const retHashEl = document.getElementById('compare-return-hash');
  const retPill = document.getElementById('returnPhotoStatusPill');
  if (retPhoto) {
    retPreview.innerHTML = `<img src="${retPhoto.dataUrl}" alt="Return Scratch" />`;
    retHashEl.textContent = `SHA-256: ${retPhoto.hash.slice(0, 22)}...`;
    retPill.textContent = appState.lang === 'ar' ? 'موثّقة بالبصمة ✓' : 'Hashed ✓';
    retPill.className = 'pill pill-ok';
  }
}

function renderSettlementUI() {
  const c = appState.contract;
  const r = RATES[c.currency];
  const d = getCalculatedDiffs();

  const delayFee = d.delayHours * r.delayPerHour;
  const fuelFee = Number((d.fuelShortage * r.fuelPerLiter).toFixed(2));
  const confirmedFees = delayFee + fuelFee;
  const frozenAmount = d.claimAmount;
  const immediateRefund = Math.max(0, c.deposit - confirmedFees - frozenAmount);

  document.getElementById('privacyNoticeStep4').classList.toggle('hidden', appState.role !== 'reviewer');
  document.getElementById('settleDepositVal').textContent = formatMoney(c.deposit);
  document.getElementById('settleConfirmedVal').textContent = formatMoney(confirmedFees);
  document.getElementById('settleConfirmedDetail').textContent = appState.lang === 'ar'
    ? `تأخير: ${formatMoney(delayFee)} + وقود: ${formatMoney(fuelFee)}`
    : `Delay: ${formatMoney(delayFee)} + Fuel: ${formatMoney(fuelFee)}`;
  document.getElementById('settleFrozenVal').textContent = formatMoney(frozenAmount);
  document.getElementById('settleRefundVal').textContent = formatMoney(immediateRefund);

  document.getElementById('reviewObjDisplay').textContent = document.getElementById('renterObjectionText')?.value || '—';
  document.getElementById('reviewReplyDisplay').textContent = document.getElementById('officeReplyText')?.value || '—';

  const receiptBox = document.getElementById('finalReceiptBox');
  const statusPill = document.getElementById('reviewStatusPill');

  if (appState.settlement.decision) {
    receiptBox.classList.remove('hidden');
    statusPill.textContent = appState.lang === 'ar' ? 'تم إصدار القرار النهائي ✓' : 'Final Decision Issued ✓';
    statusPill.className = 'pill pill-ok';

    const isRenterWin = appState.settlement.decision === 'renter';
    const finalRenterTotal = isRenterWin ? (immediateRefund + frozenAmount) : immediateRefund;

    document.getElementById('finalDecisionTitle').textContent = isRenterWin
      ? (appState.lang === 'ar' ? 'قرار المراجع: براءة المستأجر (الخدش موثّق مسبقاً في الخطوة 2)' : 'Decision: Renter Cleared (Pre-existing Scratch Proven)')
      : (appState.lang === 'ar' ? 'قرار المراجع: اعتماد مطالبة مكتب التأجير' : 'Decision: Rental Office Claim Upheld');

    document.getElementById('finalDecisionSummary').textContent = appState.lang === 'ar'
      ? `المرجع: ${c.refNumber} • إجمالي المُعاد للمستأجر: ${formatMoney(finalRenterTotal)} • إجمالي المستحق للمكتب من الوديعة: ${formatMoney(Math.max(0, c.deposit - finalRenterTotal))} • وقت القرار: ${appState.settlement.decidedAt}`
      : `Ref: ${c.refNumber} • Total Refunded to Renter: ${formatMoney(finalRenterTotal)} • Total Deducted for Office: ${formatMoney(Math.max(0, c.deposit - finalRenterTotal))} • Time: ${appState.settlement.decidedAt}`;

    document.getElementById('finalSettlementHash').textContent = appState.settlement.hash;
  } else {
    receiptBox.classList.add('hidden');
    statusPill.textContent = i18n[appState.lang].reviewPending;
    statusPill.className = 'pill pill-warn';
  }
}

function renderDriverLicenseUI() {
  const lic = appState.contract.driverLicense;
  const preview = document.getElementById('licensePreviewBox');
  const hashEl = document.getElementById('licenseHashDisplay');
  const isReviewer = appState.role === 'reviewer';
  if (!preview || !hashEl) return;

  if (!lic) {
    preview.innerHTML = `<span class="photo-placeholder">${i18n[appState.lang].noLicensePhoto}</span>`;
    hashEl.textContent = 'SHA-256: —';
    return;
  }

  hashEl.textContent = `SHA-256: ${lic.hash.slice(0, 22)}...`;
  preview.innerHTML = isReviewer
    ? `<span class="photo-placeholder">${i18n[appState.lang].licenseMaskedText}</span>`
    : `<img src="${lic.dataUrl}" alt="Driver License" />`;
}

function buildContractString() {
  const c = appState.contract;
  const rent = c.isTampered ? c.dailyRent * 1.5 + 100 : c.dailyRent;
  const licHash = c.driverLicense ? c.driverLicense.hash : 'NO_LICENSE';
  return `${c.refNumber}|${c.officeName}|${c.renterNationalId}|${c.renterPhone}|LIC:${licHash}|${c.carModel}|${c.carPlate}|${c.currency}|RENT:${rent}|DAYS:${c.days}|DEP:${c.deposit}|W1:${c.witness1Id}|W2:${c.witness2Id}`;
}

function updateContractHashUI() {
  if (!appState.contract.renterSignedAt || !appState.contract.officeSignedAt) return;
  const currentHash = sha256(buildContractString());
  if (!appState.contract.originalHash) appState.contract.originalHash = currentHash;

  const box = document.getElementById('contractHashBox');
  box.classList.remove('hidden');
  document.getElementById('originalHashCode').textContent = appState.contract.originalHash;
  document.getElementById('currentHashCode').textContent = currentHash;

  const isMatch = currentHash === appState.contract.originalHash;
  box.classList.toggle('tampered', !isMatch);
  document.getElementById('tamperAlertMsg').classList.toggle('hidden', isMatch);
  document.getElementById('restoreContractBtn').classList.toggle('hidden', isMatch);
  document.getElementById('tamperContractBtn').classList.toggle('hidden', !isMatch);

  const badge = document.getElementById('contractIntegrityBadge');
  badge.textContent = isMatch
    ? (appState.lang === 'ar' ? 'بصمة العقد سليمة ومطابقة ✓' : 'Contract Hash Verified ✓')
    : (appState.lang === 'ar' ? 'تلاعب مكتشف: البصمة غير مطابقة ✕' : 'Tampering Detected: Hash Mismatch ✕');
  badge.className = isMatch ? 'pill pill-ok' : 'pill pill-danger';
}

function renderContractUI() {
  const c = appState.contract;
  const r = RATES[c.currency];
  const isReviewer = appState.role === 'reviewer';

  document.getElementById('contractRefDisplay').textContent = c.refNumber || '—';
  document.getElementById('approvedOrderDetails').classList.toggle('hidden', !c.isLoaded);

  if (!c.isLoaded) return;

  document.getElementById('renterNameField').textContent = isReviewer
    ? (appState.lang === 'ar' ? 'م*** م*** (محجوب للخصوصية)' : 'M*** M*** (Masked PII)')
    : c.renterName;
  document.getElementById('renterIdField').textContent = isReviewer
    ? (appState.lang === 'ar' ? 'الرقم الوطني: ***********' : 'National ID: ***********')
    : `${appState.lang === 'ar' ? 'الرقم الوطني:' : 'National ID:'} ${c.renterNationalId}`;
  document.getElementById('renterPhoneField').textContent = isReviewer
    ? (appState.lang === 'ar' ? 'الهاتف: 09**-***-***' : 'Phone: 09**-***-***')
    : `${appState.lang === 'ar' ? 'الهاتف:' : 'Phone:'} ${c.renterPhone}`;

  document.getElementById('officeNameDisplay').textContent = c.officeName;
  document.getElementById('officeAddressDisplay').textContent = c.officeAddress;
  document.getElementById('carModelDisplay').textContent = c.carModel;
  document.getElementById('daysDisplay').textContent = appState.lang === 'ar' ? `المدة: ${c.days} أيام` : `Duration: ${c.days} days`;
  document.getElementById('carPlateDisplay').textContent = c.carPlate;

  const totalRent = c.dailyRent * c.days;
  document.getElementById('contractRentDisplay').textContent = formatMoney(totalRent);
  document.getElementById('contractDailyDisplay').textContent = appState.lang === 'ar'
    ? `الأجرة اليومية: ${formatMoney(c.dailyRent)} × ${c.days} أيام`
    : `Daily Rate: ${formatMoney(c.dailyRent)} × ${c.days} days`;
  document.getElementById('contractTermsDisplay').textContent = appState.lang === 'ar'
    ? `الوديعة: ${formatMoney(c.deposit)} • تأخير: ${formatMoney(r.delayPerHour)}/ساعة • وقود: ${formatMoney(r.fuelPerLiter)}/لتر`
    : `Deposit: ${formatMoney(c.deposit)} • Delay: ${formatMoney(r.delayPerHour)}/hr • Fuel: ${formatMoney(r.fuelPerLiter)}/L`;

  document.getElementById('w1NameDisplay').textContent = isReviewer
    ? (appState.lang === 'ar' ? 'الشاهد الأول: ش*** (محجوب للخصوصية)' : 'Witness 1: Masked PII')
    : `${appState.lang === 'ar' ? 'الشاهد الأول:' : 'Witness 1:'} ${c.witness1Name || '—'}`;
  document.getElementById('w1IdDisplay').textContent = isReviewer
    ? (appState.lang === 'ar' ? 'الرقم الوطني: ***********' : 'National ID: ***********')
    : `${appState.lang === 'ar' ? 'الرقم الوطني:' : 'National ID:'} ${c.witness1Id || '—'}`;

  document.getElementById('w2NameDisplay').textContent = isReviewer
    ? (appState.lang === 'ar' ? 'الشاهد الثاني: ش*** (محجوب للخصوصية)' : 'Witness 2: Masked PII')
    : `${appState.lang === 'ar' ? 'الشاهد الثاني:' : 'Witness 2:'} ${c.witness2Name || '—'}`;
  document.getElementById('w2IdDisplay').textContent = isReviewer
    ? (appState.lang === 'ar' ? 'الرقم الوطني: ***********' : 'National ID: ***********')
    : `${appState.lang === 'ar' ? 'الرقم الوطني:' : 'National ID:'} ${c.witness2Id || '—'}`;

  renderDriverLicenseUI();

  document.getElementById('privacyNoticeStep1').classList.toggle('hidden', !isReviewer);
  document.getElementById('currSypBtn').classList.toggle('active', c.currency === 'SYP');
  document.getElementById('currUsdBtn').classList.toggle('active', c.currency === 'USD');

  document.getElementById('officeClaimLabel').textContent = appState.lang === 'ar'
    ? `قيمة مطالبة المكتب عن الخدش (${r.symbol})`
    : `Office Scratch Claim (${r.symbol})`;

  if (c.renterSignedAt) {
    document.getElementById('renterSignTime').textContent = `✓ ${c.renterSignedAt}`;
    document.getElementById('signRenterBtn').disabled = true;
  }
  if (c.officeSignedAt) {
    document.getElementById('officeSignTime').textContent = `✓ ${c.officeSignedAt}`;
    document.getElementById('signOfficeBtn').disabled = true;
  }

  updateContractHashUI();
}

function renderContractModalBody() {
  const c = appState.contract, r = RATES[c.currency];
  const body = document.getElementById('contractModalBody');
  if (!body) return;
  if (!c.isLoaded) {
    body.innerHTML = `<p>${appState.lang === 'ar' ? 'يرجى تعبئة واعتماد طلب تأجير جديد أولاً لعرض مسودة العقد.' : 'Please fill and approve a new rental request first.'}</p>`;
    return;
  }
  const licStatusAr = c.driverLicense ? `مرفقة بكاميرا الموبايل (بصمة: ${c.driverLicense.hash.slice(0, 12)}...)` : 'غير مرفقة بعد';
  const licStatusEn = c.driverLicense ? `Captured on Mobile (Hash: ${c.driverLicense.hash.slice(0, 12)}...)` : 'Not attached yet';

  body.innerHTML = appState.lang === 'ar'
    ? `
      <p><strong>الرقم المرجعي:</strong> ${c.refNumber}</p>
      <p><strong>البند 1 (الأطراف والمركبة):</strong> يؤجّر (${c.officeName} — ${c.officeAddress}) للمستأجر (${c.renterName} • الرقم الوطني: ${c.renterNationalId} • هاتف: ${c.renterPhone} • شهادة القيادة: ${licStatusAr}) مركبة (${c.carModel}) رقم اللوحة (${c.carPlate}) لمدة ${c.days} أيام.</p>
      <p><strong>البند 2 (الأجرة والوديعة):</strong> الأجرة اليومية ${formatMoney(c.dailyRent)} (الإجمالي ${formatMoney(c.dailyRent * c.days)})، والوديعة ${formatMoney(c.deposit)}.</p>
      <p><strong>البند 3 (الوقود والتأخير):</strong> يُحسب نقص الوقود بـ ${formatMoney(r.fuelPerLiter)} لكل لتر، والتأخير بـ ${formatMoney(r.delayPerHour)} لكل ساعة.</p>
      <p><strong>البند 4 (الشهود على العقد):</strong> الشاهد الأول: ${c.witness1Name} (الرقم الوطني: ${c.witness1Id}) | الشاهد الثاني: ${c.witness2Name} (الرقم الوطني: ${c.witness2Id}).</p>
      <p><strong>البند 5 (النزاع والخصوصية):</strong> عند النزاع على ضرر، يُجمّد المبلغ المختلف عليه فقط وتُعاد بقية الوديعة فوراً لحين المراجعة البشرية مع حجب البيانات الشخصية.</p>`
    : `
      <p><strong>Reference No:</strong> ${c.refNumber}</p>
      <p><strong>Clause 1 (Parties & Vehicle):</strong> (${c.officeName} — ${c.officeAddress}) rents (${c.carModel}, Plate: ${c.carPlate}) to (${c.renterName} • ID: ${c.renterNationalId} • Phone: ${c.renterPhone} • License: ${licStatusEn}) for ${c.days} days.</p>
      <p><strong>Clause 2 (Rent & Deposit):</strong> Daily rate ${formatMoney(c.dailyRent)} (Total ${formatMoney(c.dailyRent * c.days)}), Security Deposit ${formatMoney(c.deposit)}.</p>
      <p><strong>Clause 3 (Fuel & Delay):</strong> Fuel shortage: ${formatMoney(r.fuelPerLiter)}/L, Late return: ${formatMoney(r.delayPerHour)}/hr.</p>
      <p><strong>Clause 4 (Witnesses):</strong> Witness 1: ${c.witness1Name} (ID: ${c.witness1Id}) | Witness 2: ${c.witness2Name} (ID: ${c.witness2Id}).</p>
      <p><strong>Clause 5 (Dispute & Privacy):</strong> Only the disputed damage amount is frozen pending human review; undisputed deposit is refunded immediately with PII masked.</p>`;
}

function applyLanguage() {
  const dict = i18n[appState.lang];
  document.documentElement.lang = appState.lang;
  document.documentElement.dir = appState.lang === 'ar' ? 'rtl' : 'ltr';
  document.getElementById('langText').textContent = appState.lang === 'ar' ? 'EN' : 'عربي';

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (dict[key]) el.innerHTML = dict[key];
  });

  document.getElementById('networkStatusText').textContent = appState.isOffline ? dict.offline : dict.online;
  document.getElementById('themeText').textContent = appState.theme === 'light' ? dict.dark : dict.light;

  bindMobileCameraGuards();
  renderOfficeBar();
  renderContractUI();
  renderContractModalBody();
  updateReturnComparisonUI();
  renderSettlementUI();
}

function goToStep(stepNumber) {
  appState.currentStep = Number(stepNumber);
  document.querySelectorAll('.step-item').forEach((b) => b.classList.toggle('active', b.dataset.step == stepNumber));
  document.querySelectorAll('.step-panel').forEach((p) => p.classList.toggle('active', p.id === `step-${stepNumber}`));
  if (Number(stepNumber) === 3) updateReturnComparisonUI();
  if (Number(stepNumber) === 4) renderSettlementUI();
  window.scrollTo({ top: 0, behavior: 'smooth' });
  observeReveals();
}

function switchCurrency(newCurr) {
  if (appState.contract.currency === newCurr) return;
  appState.contract.currency = newCurr;
  document.getElementById('inCurrency').value = newCurr;
  renderContractUI();
  updateReturnComparisonUI();
  renderSettlementUI();
  if (appState.contract.isLoaded) dbSet('contract', appState.contract);
}

function resetSignButtonsUI() {
  const sR = document.getElementById('signRenterBtn'), sO = document.getElementById('signOfficeBtn');
  sR.disabled = false; sO.disabled = false;
  sR.textContent = i18n[appState.lang].signRenterBtn;
  sO.textContent = i18n[appState.lang].signOfficeBtn;
  document.getElementById('renterSignTime').textContent = i18n[appState.lang].notSigned;
  document.getElementById('officeSignTime').textContent = i18n[appState.lang].notSigned;
  document.getElementById('contractHashBox').classList.add('hidden');
}

function createSampleImage(title, subtitle, highlightScratch = false) {
  const canvas = document.createElement('canvas');
  canvas.width = 600; canvas.height = 360;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#054239'; ctx.fillRect(0, 0, 600, 360);
  ctx.strokeStyle = '#b9a779'; ctx.lineWidth = 6; ctx.strokeRect(16, 16, 568, 328);
  ctx.fillStyle = '#edebe0';
  ctx.fillRect(140, 155, 320, 75);
  ctx.fillRect(205, 110, 190, 48);
  ctx.fillStyle = '#161616';
  ctx.beginPath(); ctx.arc(215, 232, 26, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(385, 232, 26, 0, Math.PI * 2); ctx.fill();
  if (highlightScratch) {
    ctx.strokeStyle = '#6b1f2a'; ctx.lineWidth = 6;
    ctx.beginPath(); ctx.moveTo(268, 185); ctx.lineTo(338, 198); ctx.stroke();
    ctx.strokeStyle = '#b9a779'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(303, 192, 42, 0, Math.PI * 2); ctx.stroke();
  }
  ctx.fillStyle = '#ffffff'; ctx.font = 'bold 24px Tahoma'; ctx.textAlign = 'center';
  ctx.fillText(title, 300, 62);
  ctx.fillStyle = '#edebe0'; ctx.font = '17px Tahoma';
  ctx.fillText(subtitle, 300, 310);
  return canvas.toDataURL('image/png');
}

async function issueDecision(winner) {
  appState.settlement.decision = winner;
  appState.settlement.decidedAt = new Date().toLocaleTimeString();
  appState.settlement.hash = sha256(`${appState.contract.refNumber}|DECISION:${winner}|${appState.settlement.decidedAt}`);
  await dbSet('settlement', appState.settlement);
  renderSettlementUI();
  showToast(appState.lang === 'ar' ? '⚖️ تم توثيق قرار المراجعة البشرية بنجاح!' : '⚖️ Human review decision sealed!');
}

async function loadOfficeWorkspace() {
  const fresh = createEmptyState(appState.officeAccount.name || '');
  appState.contract = fresh.contract;
  appState.handover = fresh.handover;
  appState.returnReport = fresh.returnReport;
  appState.settlement = fresh.settlement;

  const savedContract = await dbGet('contract');
  if (savedContract && savedContract.isLoaded) {
    appState.contract = savedContract;
    newOrderPanel.classList.add('hidden');
  } else {
    newOrderPanel.classList.remove('hidden');
  }

  ['front', 'rear', 'side', 'scratch'].forEach((slot) => {
    const prev = document.getElementById(`preview-${slot}`);
    const hashEl = document.getElementById(`hash-${slot}`);
    const phMap = { front: 'phFront', rear: 'phRear', side: 'phSide', scratch: 'phScratch' };
    if (prev) prev.innerHTML = `<span class="photo-placeholder">${i18n[appState.lang][phMap[slot]]}</span>`;
    if (hashEl) hashEl.textContent = '—';
  });

  const savedHandover = await dbGet('handover');
  if (savedHandover) {
    appState.handover = savedHandover;
    deliveryOdometer.value = savedHandover.odometer || '';
    deliveryFuelLiters.value = savedHandover.fuelLiters || '';
    deliveryScratchNote.value = savedHandover.scratchNote || '';
    if (savedHandover.photos) {
      Object.keys(savedHandover.photos).forEach((slot) => renderPhotoSlot(slot, savedHandover.photos[slot]));
    }
  } else {
    deliveryOdometer.value = '';
    deliveryFuelLiters.value = '';
    deliveryScratchNote.value = '';
  }
  renderHandoverSyncBar();

  const savedReturn = await dbGet('returnReport');
  if (savedReturn) {
    appState.returnReport = savedReturn;
    returnOdometer.value = savedReturn.odometer || '';
    returnFuelLiters.value = savedReturn.fuelLiters || '';
    returnDelayHours.value = savedReturn.delayHours || 0;
    officeClaimAmount.value = savedReturn.officeClaimAmount || 0;
    document.getElementById('renterObjectionText').value = savedReturn.renterObjection || '';
    document.getElementById('officeReplyText').value = savedReturn.officeReply || '';
  } else {
    returnOdometer.value = '';
    returnFuelLiters.value = '';
    returnDelayHours.value = 0;
    officeClaimAmount.value = 0;
    document.getElementById('renterObjectionText').value = '';
    document.getElementById('officeReplyText').value = '';
    document.getElementById('compare-preview-return').innerHTML = `<span class="photo-placeholder">${i18n[appState.lang].noRetPhoto}</span>`;
    document.getElementById('compare-return-hash').textContent = 'SHA-256: —';
  }
  renderReturnSyncBar();

  const savedSettlement = await dbGet('settlement');
  if (savedSettlement) appState.settlement = savedSettlement;

  renderOfficeBar();
  renderContractUI();
  updateReturnComparisonUI();
  renderSettlementUI();
}

function bindAllEvents() {
  document.getElementById('toggleOfficeLoginBtn')?.addEventListener('click', () => officeLoginPanel.classList.toggle('hidden'));
  document.getElementById('closeOfficeLoginBtn')?.addEventListener('click', () => officeLoginPanel.classList.add('hidden'));

  document.getElementById('confirmOfficeLoginBtn')?.addEventListener('click', async () => {
    const name = document.getElementById('loginOfficeName').value.trim();
    const code = document.getElementById('loginOfficeCode').value.trim().toUpperCase();
    if (!name || !code) {
      showToast(appState.lang === 'ar' ? '⚠️ أدخل اسم المكتب ورمزه أولاً' : '⚠️ Enter office name and code first');
      return;
    }
    appState.officeAccount = { id: code.replace(/[^A-Za-z0-9_-]/g, '_'), name, code };
    localStorage.setItem('mishwarak_active_office', JSON.stringify(appState.officeAccount));
    officeLoginPanel.classList.add('hidden');
    await loadOfficeWorkspace();
    showToast(appState.lang === 'ar' ? `🏢 تم الدخول إلى حساب: ${name}` : `🏢 Signed in to: ${name}`);
  });

  document.getElementById('langToggleBtn')?.addEventListener('click', () => {
    appState.lang = appState.lang === 'ar' ? 'en' : 'ar';
    applyLanguage();
  });

  document.getElementById('themeToggleBtn')?.addEventListener('click', () => {
    appState.theme = appState.theme === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', appState.theme);
    document.getElementById('themeIcon').textContent = appState.theme === 'light' ? '🌙' : '☀️';
    document.getElementById('themeText').textContent = appState.theme === 'light' ? i18n[appState.lang].dark : i18n[appState.lang].light;
  });

  const networkToggleBtn = document.getElementById('networkToggleBtn');
  networkToggleBtn?.addEventListener('click', async () => {
    appState.isOffline = !appState.isOffline;
    networkToggleBtn.classList.toggle('status-online', !appState.isOffline);
    networkToggleBtn.classList.toggle('status-offline', appState.isOffline);
    document.getElementById('networkStatusText').textContent = appState.isOffline ? i18n[appState.lang].offline : i18n[appState.lang].online;
    document.getElementById('offlineBanner').classList.toggle('hidden', !appState.isOffline);

    if (!appState.isOffline) {
      let synced = false;
      if (appState.handover.syncStatus === 'pending') {
        appState.handover.syncStatus = 'synced';
        await dbSet('handover', appState.handover);
        renderHandoverSyncBar();
        synced = true;
      }
      if (appState.returnReport.syncStatus === 'pending') {
        appState.returnReport.syncStatus = 'synced';
        await dbSet('returnReport', appState.returnReport);
        renderReturnSyncBar();
        synced = true;
      }
      if (synced) showToast(appState.lang === 'ar' ? '✅ عاد الاتصال! تمت المزامنة تلقائياً.' : '✅ Reconnected! Auto-synced.');
    }
  });

  document.querySelectorAll('.role-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.role-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      appState.role = btn.dataset.role;
      renderContractUI();
      renderSettlementUI();
    });
  });

  document.querySelectorAll('.step-item').forEach((btn) => btn.addEventListener('click', () => goToStep(btn.dataset.step)));
  document.getElementById('goToStep2Btn')?.addEventListener('click', () => goToStep(2));
  document.getElementById('goToStep3Btn')?.addEventListener('click', () => goToStep(3));
  document.getElementById('goToStep4Btn')?.addEventListener('click', () => goToStep(4));

  document.getElementById('newOrderLicenseInput')?.addEventListener('change', (e) => {
    if (!isMobileCameraDevice()) return;
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = reader.result;
      const hash = sha256(dataUrl.slice(0, 4000) + '|' + file.size + '|driver-license');
      draftNewOrderLicense = { dataUrl, hash, fileName: file.name, capturedAt: new Date().toLocaleTimeString(), source: 'mobile-camera' };
      document.getElementById('newOrderLicenseFileName').textContent = `✓ ${file.name} (${draftNewOrderLicense.capturedAt})`;
      showToast(appState.lang === 'ar' ? '📸 تم التقاط صورة شهادة السواقة مباشرة ✓' : '📸 Driver license captured live ✓');
    };
    reader.readAsDataURL(file);
  });

  document.getElementById('driverLicenseInput')?.addEventListener('change', async (e) => {
    if (!isMobileCameraDevice()) return;
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async () => {
      const dataUrl = reader.result;
      const hash = sha256(dataUrl.slice(0, 4000) + '|' + file.size + '|driver-license');
      appState.contract.driverLicense = { dataUrl, hash, fileName: file.name, capturedAt: new Date().toLocaleTimeString(), source: 'mobile-camera' };
      renderDriverLicenseUI();
      await dbSet('contract', appState.contract);
      showToast(appState.lang === 'ar' ? '📸 تم التقاط شهادة القيادة وتوثيق بصمتها ✓' : '📸 Driver license captured & hashed ✓');
    };
    reader.readAsDataURL(file);
  });

  document.getElementById('currSypBtn')?.addEventListener('click', () => switchCurrency('SYP'));
  document.getElementById('currUsdBtn')?.addEventListener('click', () => switchCurrency('USD'));
  document.getElementById('toggleNewOrderBtn')?.addEventListener('click', () => newOrderPanel.classList.toggle('hidden'));
  document.getElementById('closeNewOrderBtn')?.addEventListener('click', () => newOrderPanel.classList.add('hidden'));

  document.getElementById('createOrderSubmitBtn')?.addEventListener('click', async () => {
    if (!validateOrderForm()) return;

    const curr = document.getElementById('inCurrency').value;
    const officeNameInput = document.getElementById('inOfficeName').value.trim() || appState.officeAccount.name || '—';
    appState.contract = {
      isLoaded: true,
      refNumber: generateRefNumber(),
      currency: curr,
      officeName: officeNameInput,
      officeAddress: document.getElementById('inOfficeAddress').value.trim() || '—',
      renterName: document.getElementById('inRenterName').value.trim() || '—',
      renterNationalId: document.getElementById('inRenterNationalId').value.trim() || '—',
      renterPhone: document.getElementById('inRenterPhone').value.trim() || '—',
      driverLicense: draftNewOrderLicense || null,
      carModel: document.getElementById('inCarModel').value.trim() || '—',
      carPlate: document.getElementById('inCarPlate').value.trim() || '—',
      days: Number(document.getElementById('inDays').value) || 1,
      dailyRent: Number(document.getElementById('inDailyRent').value) || 0,
      deposit: Number(document.getElementById('inDeposit').value) || 0,
      witness1Name: document.getElementById('inWitness1Name').value.trim() || '—',
      witness1Id: document.getElementById('inWitness1Id').value.trim() || '—',
      witness2Name: document.getElementById('inWitness2Name').value.trim() || '—',
      witness2Id: document.getElementById('inWitness2Id').value.trim() || '—',
      renterSignedAt: null,
      officeSignedAt: null,
      originalHash: null,
      isTampered: false
    };
    draftNewOrderLicense = null;
    document.getElementById('newOrderLicenseFileName').textContent = '';
    document.getElementById('newOrderLicenseInput').value = '';
    resetSignButtonsUI();
    newOrderPanel.classList.add('hidden');
    await dbSet('contract', appState.contract);
    renderContractUI();
    renderSettlementUI();
    showToast(appState.lang === 'ar' ? `✓ تم اعتماد الطلب الجديد: ${appState.contract.refNumber}` : `✓ New Request Created: ${appState.contract.refNumber}`);
  });

  document.getElementById('openContractModalBtn')?.addEventListener('click', () => { renderContractModalBody(); contractModal.classList.remove('hidden'); });
  document.getElementById('closeContractModalBtn')?.addEventListener('click', () => contractModal.classList.add('hidden'));
  contractModal?.addEventListener('click', (e) => { if (e.target === contractModal) contractModal.classList.add('hidden'); });

  document.getElementById('signRenterBtn')?.addEventListener('click', () => {
    if (!appState.contract.isLoaded) return;
    appState.contract.renterSignedAt = new Date().toLocaleTimeString();
    document.getElementById('renterSignTime').textContent = `✓ ${appState.contract.renterSignedAt}`;
    document.getElementById('signRenterBtn').disabled = true;
    updateContractHashUI();
    dbSet('contract', appState.contract);
  });

  document.getElementById('signOfficeBtn')?.addEventListener('click', () => {
    if (!appState.contract.isLoaded) return;
    appState.contract.officeSignedAt = new Date().toLocaleTimeString();
    document.getElementById('officeSignTime').textContent = `✓ ${appState.contract.officeSignedAt}`;
    document.getElementById('signOfficeBtn').disabled = true;
    updateContractHashUI();
    dbSet('contract', appState.contract);
  });

  document.getElementById('tamperContractBtn')?.addEventListener('click', () => { appState.contract.isTampered = true; updateContractHashUI(); });
  document.getElementById('restoreContractBtn')?.addEventListener('click', () => { appState.contract.isTampered = false; updateContractHashUI(); });

  document.querySelectorAll('.photo-input').forEach((input) => {
    input.setAttribute('capture', 'environment');
    input.addEventListener('change', (e) => {
      if (!isMobileCameraDevice()) return;
      const file = e.target.files[0];
      if (!file) return;
      const slot = input.dataset.slot;
      const reader = new FileReader();
      reader.onload = () => {
        const dataUrl = reader.result;
        const hash = sha256(dataUrl.slice(0, 4000) + '|' + file.size + '|' + slot);
        appState.handover.photos[slot] = { dataUrl, hash, capturedAt: new Date().toLocaleTimeString(), source: 'mobile-camera' };
        renderPhotoSlot(slot, appState.handover.photos[slot]);
        updateReturnComparisonUI();
        showToast(appState.lang === 'ar' ? '📸 تم التقاط الصورة مباشرة وتوليد بصمتها ✓' : '📸 Live photo captured & hashed ✓');
      };
      reader.readAsDataURL(file);
    });
  });

  document.getElementById('fillSamplePhotosBtn')?.addEventListener('click', () => {
    const samples = [
      { slot: 'front', title: 'الواجهة الأمامية — تسليم', sub: appState.contract.refNumber, scratch: false },
      { slot: 'rear', title: 'الواجهة الخلفية — تسليم', sub: 'حالة سليمة • موثّق بالوقت', scratch: false },
      { slot: 'side', title: 'الجانب الأيمن — تسليم', sub: 'الباب الأمامي الأيمن والهيكل', scratch: false },
      { slot: 'scratch', title: 'خدش مسبق موثّق', sub: 'صورة مقربة • قبل الرحلة', scratch: true }
    ];
    samples.forEach((s) => {
      const dataUrl = createSampleImage(s.title, s.sub, s.scratch);
      const hash = sha256(dataUrl.slice(0, 4000) + '|' + s.slot);
      appState.handover.photos[s.slot] = { dataUrl, hash, capturedAt: new Date().toLocaleTimeString() };
      renderPhotoSlot(s.slot, appState.handover.photos[s.slot]);
    });
    updateReturnComparisonUI();
    showToast(appState.lang === 'ar' ? '⚡ تم تجهيز 4 صور تجريبية مع بصماتها الرقمية ✓' : '⚡ 4 Sample photos generated & hashed ✓');
  });

  document.getElementById('saveHandoverBtn')?.addEventListener('click', async () => {
    if (!validateHandoverForm()) return;

    appState.handover.odometer = Number(deliveryOdometer.value) || 0;
    appState.handover.fuelLiters = Number(deliveryFuelLiters.value) || 0;
    appState.handover.scratchNote = deliveryScratchNote.value.trim();
    appState.handover.savedAt = new Date().toLocaleTimeString();
    appState.handover.syncStatus = appState.isOffline ? 'pending' : 'synced';
    await dbSet('handover', appState.handover);
    renderHandoverSyncBar();
    updateReturnComparisonUI();
    showToast(appState.isOffline
      ? (appState.lang === 'ar' ? '💾 تم الحفظ محلياً (Offline)!' : '💾 Saved Offline!')
      : (appState.lang === 'ar' ? '✅ تم حفظ محضر التسليم والصور في قاعدة البيانات!' : '✅ Handover report & photos saved!'));
  });

  [returnOdometer, returnFuelLiters, returnDelayHours, officeClaimAmount].forEach((el) => {
    el?.addEventListener('input', () => { updateReturnComparisonUI(); renderSettlementUI(); });
  });

  document.getElementById('returnScratchInput')?.addEventListener('change', (e) => {
    if (!isMobileCameraDevice()) return;
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = reader.result;
      const hash = sha256(dataUrl.slice(0, 4000) + '|' + file.size + '|ret');
      appState.returnReport.scratchPhoto = { dataUrl, hash, capturedAt: new Date().toLocaleTimeString(), source: 'mobile-camera' };
      updateReturnComparisonUI();
      showToast(appState.lang === 'ar' ? '📸 تم التقاط صورة الإرجاع مباشرة وتوليد بصمتها ✓' : '📸 Live return photo captured & hashed ✓');
    };
    reader.readAsDataURL(file);
  });

  document.getElementById('fillReturnSampleBtn')?.addEventListener('click', () => {
    const dataUrl = createSampleImage('صورة الإرجاع — بعد الرحلة', 'مقارنة حالة المركبة عند الإرجاع', true);
    const hash = sha256(dataUrl.slice(0, 4000) + '|ret');
    appState.returnReport.scratchPhoto = { dataUrl, hash, capturedAt: new Date().toLocaleTimeString() };
    updateReturnComparisonUI();
    showToast(appState.lang === 'ar' ? '⚡ تم تجهيز صورة الإرجاع التجريبية ✓' : '⚡ Sample return photo generated ✓');
  });

  document.getElementById('tamperPhotoBtn')?.addEventListener('click', () => {
    if (!appState.handover.photos.scratch) {
      showToast(appState.lang === 'ar' ? '⚠️ التقط صورة الخدش في الخطوة 2 أولاً!' : '⚠️ Capture scratch photo in Step 2 first!');
      return;
    }
    appState.returnReport.isDeliveryPhotoTampered = true;
    updateReturnComparisonUI();
  });

  document.getElementById('restorePhotoBtn')?.addEventListener('click', () => {
    appState.returnReport.isDeliveryPhotoTampered = false;
    updateReturnComparisonUI();
  });

  document.getElementById('saveReturnBtn')?.addEventListener('click', async () => {
    if (!validateReturnForm()) return;

    appState.returnReport.odometer = Number(returnOdometer.value) || 0;
    appState.returnReport.fuelLiters = Number(returnFuelLiters.value) || 0;
    appState.returnReport.delayHours = Number(returnDelayHours.value) || 0;
    appState.returnReport.officeClaimAmount = Number(officeClaimAmount.value) || 0;
    appState.returnReport.renterObjection = document.getElementById('renterObjectionText').value.trim();
    appState.returnReport.officeReply = document.getElementById('officeReplyText').value.trim();
    appState.returnReport.savedAt = new Date().toLocaleTimeString();
    appState.returnReport.syncStatus = appState.isOffline ? 'pending' : 'synced';
    await dbSet('returnReport', appState.returnReport);
    renderReturnSyncBar();
    renderSettlementUI();
    showToast(appState.lang === 'ar' ? '✅ تم حفظ محضر الإرجاع وإحالة النزاع للتسوية!' : '✅ Return report saved & escalated!');
  });

  document.getElementById('decideRenterBtn')?.addEventListener('click', () => issueDecision('renter'));
  document.getElementById('decideOfficeBtn')?.addEventListener('click', () => issueDecision('office'));

  document.getElementById('resetDbBtn')?.addEventListener('click', async () => {
    await dbClearCurrentOffice();
    await loadOfficeWorkspace();
    showToast(appState.lang === 'ar' ? '🗑️ تم مسح بيانات المكتب الحالي فقط' : '🗑️ Current office data cleared');
  });
}

async function initApp() {
  observeReveals();
  bindAllEvents();
  bindMobileCameraGuards();
  try {
    const savedOffice = localStorage.getItem('mishwarak_active_office');
    if (savedOffice) {
      appState.officeAccount = JSON.parse(savedOffice);
      document.getElementById('loginOfficeName').value = appState.officeAccount.name || '';
      document.getElementById('loginOfficeCode').value = appState.officeAccount.code || '';
      officeLoginPanel.classList.add('hidden');
    }
  } catch (_) {}
  applyLanguage();
  await loadOfficeWorkspace();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initApp);
} else {
  initApp();
}
