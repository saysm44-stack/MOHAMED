const STORAGE_KEY = "constructo-ai-erp-state-v1";
const CLOUD_MIGRATION_MARKER_PREFIX = "constructo-cloud-migration-v1";
const DESKTOP_STATE_URL = "/__constructo/state";
const BACKUP_VERSION = 1;

const translations = {
  ar: {
    dir: "rtl",
    langName: "العربية",
    loginTitle: "منصة ERP ذكية لشركات المقاولات",
    loginSubtitle: "إدارة المشاريع، العمالة، الرواتب، العهد، المخزون، المعدات، الموردين، المحاسبة، التقارير والذكاء الاصطناعي في منصة واحدة.",
    email: "البريد الإلكتروني",
    password: "كلمة المرور",
    role: "الدور",
    language: "اللغة",
    login: "دخول",
    register: "تسجيل شركة جديدة",
    loginTab: "تسجيل الدخول",
    registerTab: "طلب انضمام",
    companyName: "اسم الشركة",
    adminName: "اسم المسؤول",
    mobile: "رقم الجوال",
    activityType: "نوع النشاط",
    cityCountry: "المدينة / الدولة",
    joinRequestSent: "تم إرسال طلب الانضمام، سيتم تفعيل حسابك بعد موافقة الإدارة.",
    accountPending: "الحساب في انتظار موافقة الإدارة.",
    accountSuspended: "الحساب موقوف، يرجى التواصل مع الإدارة.",
    accountRejected: "تم رفض طلب الحساب.",
    rejected: "مرفوض",
    invalidCredentials: "بيانات الدخول غير صحيحة.",
    joinRequests: "طلبات الانضمام",
    companyUsersManagement: "إدارة الشركات والمستخدمين",
    privateMessages: "الرسائل الخاصة",
    inbox: "رسائل الإدارة",
    accept: "قبول",
    reject: "رفض",
    sendMessage: "إرسال رسالة",
    newRequests: "الطلبات الجديدة",
    enabledCompanies: "الشركات المفعلة",
    suspendedCompanies: "الشركات الموقوفة",
    totalCompanies: "إجمالي الشركات",
    totalUsers: "إجمالي المستخدمين",
    features: "الميزات",
    plan: "الباقة",
    messageType: "نوع الرسالة",
    messageBody: "نص الرسالة",
    warning: "تحذير",
    welcome: "رسالة ترحيب",
    paymentNotice: "إشعار دفع",
    adminNote: "ملاحظة إدارية",
    alert: "تنبيه",
    markRead: "تعليم كمقروء",
    unread: "غير مقروء",
    read: "مقروء",
    cloudNotConfigured: "Firebase غير مهيأ بعد؛ يعمل التطبيق مؤقتاً بوضع الحفظ المحلي.",
    googleLogin: "دخول Google",
    resetPassword: "استعادة كلمة المرور",
    forgotPassword: "نسيت كلمة المرور؟",
    sendResetLink: "إرسال رابط تغيير كلمة المرور",
    resetEmailSent: "تم إرسال كود أو رابط تغيير كلمة المرور إلى بريدك الإلكتروني",
    newPassword: "كلمة المرور الجديدة",
    confirmPassword: "تأكيد كلمة المرور",
    passwordResetSuccess: "تم تغيير كلمة المرور بنجاح. يمكنك تسجيل الدخول الآن.",
    googleAccount: "التسجيل أو الدخول بحساب Google",
    linkGoogleAccount: "ربط حساب Google بالحساب الحالي",
    backToLogin: "العودة إلى تسجيل الدخول",
    twoFactor: "رمز 2FA",
    demoHint: "استخدم أي بريد وكلمة مرور للتجربة.",
    company: "الشركة",
    logout: "خروج",
    add: "إضافة",
    edit: "تعديل",
    delete: "حذف",
    save: "حفظ",
    cancel: "إلغاء",
    export: "تصدير",
    print: "طباعة",
    printPdf: "PDF",
    shareWhatsApp: "WhatsApp",
    search: "بحث",
    actions: "إجراءات",
    status: "الحالة",
    active: "نشط",
    suspended: "معلق",
    delayed: "متأخر",
    completed: "مكتمل",
    pending: "قيد المراجعة",
    approved: "معتمد",
    open: "مفتوح",
    closed: "مغلق",
    dashboard: "لوحة الإدارة",
    companies: "الشركات SaaS",
    users: "المستخدمون والصلاحيات",
    projects: "المشاريع",
    employees: "الموظفون والحضور",
    fixedAssets: "الأصول الثابتة",
    residencyStartDate: "تاريخ بداية الإقامة",
    residencyEndDate: "تاريخ انتهاء الإقامة",
    residencyNotes: "ملاحظات الإقامة",
    residencyData: "بيانات الإقامة",
    editResidency: "تعديل بيانات الإقامة",
    clearResidency: "حذف بيانات الإقامة",
    importantAlerts: "تنبيهات مهمة",
    expired: "منتهية",
    expiringSoon: "قرب الانتهاء",
    daysRemaining: "الأيام المتبقية",
    expiresToday: "تنتهي اليوم",
    expiredSince: "منتهية منذ",
    employeeResidency: "إقامة موظف",
    vehicleLicense: "رخصة سيارة",
    assetType: "نوع الأصل",
    assetName: "اسم الأصل",
    assetCode: "رقم الأصل أو الكود",
    purchaseDate: "تاريخ الشراء",
    purchaseValue: "قيمة الشراء",
    assetAttachment: "صور أو ملفات",
    assetDetails: "تفاصيل الأصل",
    plateNumber: "رقم اللوحة",
    vehicleType: "نوع السيارة",
    vehicleModel: "موديل السيارة",
    licenseExpiryDate: "تاريخ انتهاء الرخصة",
    insuranceDate: "تاريخ التأمين",
    inspectionDate: "تاريخ الفحص الدوري",
    car: "سيارة",
    realEstate: "عقار",
    equipmentAsset: "معدة",
    device: "جهاز",
    otherAsset: "أخرى",
    stopped: "متوقف",
    sold: "مباع",
    underMaintenance: "تحت الصيانة",
    dailyAttendance: "الحضور اليومي",
    payroll: "الرواتب",
    advances: "السلف والعهد",
    custody: "العهدة",
    fromCustody: "السحب من عهدة موظف",
    custodyOwner: "صاحب العهدة",
    custodyBalance: "رصيد العهدة",
    insufficientCustody: "رصيد العهدة غير كافٍ",
    expenseFromCustody: "مصروف من العهدة",
    balanceBefore: "الرصيد قبل العملية",
    balanceAfter: "الرصيد بعد العملية",
    expenseReference: "مرجع المصروف",
    totalCustodyReceived: "إجمالي العهدة المستلمة",
    totalCustodyExpenses: "إجمالي المصروفات المسحوبة من العهدة",
    remainingBalance: "الرصيد المتبقي",
    transactionType: "نوع العملية",
    expenses: "المصروفات",
    inventory: "المخزون",
    quotationAnalysis: "تحليل عروض الأسعار",
    quantitySurvey: "الحصر",
    approvalCenter: "مركز الموافقات والصلاحيات",
    marketplace: "سوق المقاولات",
    marketSuppliers: "بوابة الموردين",
    marketRfq: "طلبات عروض الأسعار RFQ",
    marketScrap: "سوق السكراب",
    workerRequests: "طلب مقاول أو عامل",
    platformWorkers: "قائمة العمال والمقاولين",
    platformSubscriptions: "اشتراكات وأرباح المنصة",
    supplierRequests: "طلبات الموردين",
    contractorRequests: "طلبات المقاولين",
    workerApplications: "طلبات العمال",
    suppliersMarketplace: "الموردون",
    contractorsMarketplace: "المقاولون",
    workersMarketplace: "العمال",
    marketplaceRequests: "طلبات السوق",
    marketplaceReviews: "تقييمات السوق",
    equipment: "المعدات",
    partners: "الموردون والمقاولون",
    contractorProfile: "صفحة المقاول",
    contractorData: "بيانات المقاول",
    contractorName: "اسم المقاول",
    contractorPhone: "رقم الهاتف",
    specialty: "التخصص",
    relationshipStart: "تاريخ بداية التعامل",
    contractSection: "العقد",
    contractNumber: "رقم العقد",
    contractDate: "تاريخ العقد",
    contractDescription: "وصف العقد",
    contractValue: "قيمة العقد",
    contractFile: "ملف أو صورة العقد",
    completedWorks: "الأعمال المنفذة",
    workDescription: "وصف العمل",
    billingType: "نوع الحساب",
    meter: "متر",
    lumpSum: "مقطوعية",
    quantity: "الكمية",
    unitPrice: "سعر الوحدة",
    total: "الإجمالي",
    paymentsAndDeductions: "الدفعات والخصومات",
    contractorPayments: "دفعات المقاول",
    contractorDeductions: "خصومات المقاول",
    paymentDate: "تاريخ الدفعة",
    paymentMethod: "طريقة الدفع",
    receiptNumber: "رقم الإيصال",
    deductionDate: "تاريخ الخصم",
    deductionReason: "سبب الخصم",
    totalWorks: "إجمالي قيمة الأعمال",
    totalPayments: "إجمالي الدفعات",
    totalDeductions: "إجمالي الخصومات",
    netContractorDue: "صافي المستحق للمقاول",
    addContract: "إضافة عقد",
    addWork: "إضافة عمل",
    addPayment: "إضافة دفعة",
    addContractorDeduction: "إضافة خصم",
    contractorPayment: "دفعة مقاول",
    filterFrom: "من تاريخ",
    filterTo: "إلى تاريخ",
    allProjects: "كل المشاريع",
    allWorkTypes: "كل أنواع العمل",
    confirmDelete: "هل أنت متأكد من حذف هذا السجل؟",
    paymentExpenseLinked: "تم ربط الدفعة بالمصروفات",
    extracts: "المستخلصات",
    extractNumber: "رقم المستخلص",
    extractDate: "تاريخ المستخلص",
    extractValue: "قيمة المستخلص",
    extractStatus: "حالة المستخلص",
    due: "مستحق",
    partial: "جزئي",
    paidAmount: "المبلغ المدفوع",
    moneyReceived: "دخل المال إلى الشركة",
    transactionNumber: "رقم العملية أو التحويل",
    clientName: "اسم العميل",
    revenuesList: "قائمة الإيرادات",
    revenueValue: "قيمة الإيراد",
    entryDate: "تاريخ الدخول",
    allPaymentMethods: "كل طرق الدفع",
    projectProfile: "ملف المشروع",
    projectExpenses: "مصروفات المشروع",
    projectExpenseReport: "تقرير مصروفات المشروع",
    totalProjectExpenses: "إجمالي المصروفات",
    totalProjectRevenue: "إجمالي الإيرادات",
    totalCertificates: "إجمالي المستخلصات",
    totalContractorPayments: "إجمالي دفعات المقاولين",
    netProfitLoss: "صافي الربح أو الخسارة",
    mostSpendingProjects: "أكثر المشاريع إنفاقاً",
    expensesByProject: "مصروفات كل مشروع",
    expenseType: "نوع المصروف",
    supplierName: "اسم المورد",
    invoiceNumber: "رقم الفاتورة",
    reportPeriod: "الفترة الزمنية",
    projectRequired: "يجب اختيار مشروع نشط",
    employeeSalary: "راتب موظف",
    salaryPaymentDate: "تاريخ دفع الراتب",
    salaryExpenseLinked: "تم ربط الراتب بالمصروفات",
    employeeActiveProjectRequired: "يجب ربط الموظف بمشروع نشط قبل دفع الراتب",
    dailyPhotoReports: "التقارير اليومية المصورة",
    reportTitle: "عنوان التقرير",
    reportDescription: "وصف التقرير",
    reportImages: "صور التقرير",
    imageCount: "عدد الصور",
    viewReport: "عرض التقرير",
    createdAt: "تاريخ ووقت الإنشاء",
    addImages: "إضافة صور",
    removeImageConfirm: "هل أنت متأكد من حذف هذه الصورة؟",
    reportDeleteConfirm: "هل أنت متأكد من حذف هذا التقرير؟",
    imageCompressionFailed: "تعذر ضغط إحدى الصور",
    date: "التاريخ",
    project: "المشروع",
    "Bank transfer": "تحويل بنكي",
    "Cash": "كاش",
    "Cheque": "شيك",
    "Card": "بطاقة",
    "Other": "أخرى",
    "Contractor Payment": "دفعة مقاول",
    "Employee Salary": "راتب موظف",
    bankTransfer: "تحويل بنكي",
    cash: "كاش",
    cheque: "شيك",
    other: "أخرى",
    accounting: "المحاسبة",
    documents: "المستندات",
    siteReports: "التقارير اليومية المصورة",
    aiReports: "AI والتقارير",
    smartAnalytics: "تحليل البيانات والتقارير الذكية",
    audit: "سجل العمليات",
    settings: "الإعدادات",
    personalPage: "الصفحة الشخصية",
    annualAttendance: "ملف الحضور السنوي",
    monthlySummary: "ملخص الشهور",
    salarySummary: "ملخص الراتب",
    presentDays: "أيام الحضور",
    absentDays: "أيام الغياب",
    leaveDays: "أيام الإجازات",
    lateDays: "أيام التأخير",
    overtimeDays: "أيام الإضافي",
    overtime: "ساعات العمل الإضافية",
    addOvertime: "إضافة ساعات إضافية",
    hoursCount: "عدد الساعات",
    hourlyRate: "سعر الساعة",
    overtimeTotal: "إجمالي العمل الإضافي",
    advancesTotal: "إجمالي السلف",
    deductionsTotal: "إجمالي الخصومات",
    netSalary: "صافي الراتب",
    day: "يوم",
    month: "شهر",
    view: "عرض",
    employeeNumber: "رقم الموظف",
    hireDate: "تاريخ التعيين",
    employeeImage: "صورة الموظف",
    present: "حاضر",
    absent: "غائب",
    leave: "إجازة",
    registeredAt: "وقت التسجيل",
    attendanceDate: "تاريخ الحضور",
    absenceDeduction: "خصم الغياب",
    automaticAbsenceDeduction: "خصم الغياب تلقائياً",
    administrativeDeductions: "الخصومات الإدارية",
    bonuses: "الحوافز والمكافآت",
    pay: "دفع",
    paid: "مدفوع",
    approve: "اعتماد",
    archive: "أرشفة",
    archived: "مؤرشف",
    resigned: "مستقيل",
    addAdvance: "إضافة سلفة",
    addCustody: "إضافة عهدة",
    custodyReason: "سبب العهدة",
    addDeduction: "إضافة خصم",
    addBonus: "إضافة مكافأة",
    amount: "المبلغ",
    reason: "السبب",
    notes: "ملاحظات",
    baseSalary: "الراتب الأساسي",
    todayPresent: "الحاضرون اليوم",
    todayAbsent: "الغائبون اليوم",
    todayLeave: "المجازون اليوم",
    totalPayroll: "إجمالي الرواتب",
    deductionEnabled: "مفعل",
    deductionDisabled: "غير مفعل",
    executivePanel: "لوحة تنفيذية لحظية لأداء شركة المقاولات.",
    totalRecords: "إجمالي السجلات",
    activeProjects: "مشاريع نشطة",
    employeesCount: "الموظفون",
    monthlyRevenue: "إيراد الشهر",
    dailyExpenses: "مصروفات اليوم",
    profitLoss: "الربح والخسارة",
    lowStock: "مخزون منخفض",
    overdueCustody: "عهد متأخرة",
    attendance: "الحضور",
    alerts: "التنبيهات",
    revenue: "الإيرادات",
    expenses: "المصروفات",
    profit: "الربح",
    workforce: "القوى العاملة",
    aiQuestion: "اسأل مساعد CONSTRUCTO AI",
    aiPlaceholder: "مثال: ما أكثر مشروع متأخر؟ أو ما السلف غير المسددة؟",
    ask: "اسأل",
    aiAnswerDefault: "سيحلل المساعد بيانات الشركة الحالية فقط حسب صلاحياتك.",
    history: "تاريخ التغييرات",
    created: "تمت الإضافة",
    updated: "تم التعديل",
    deleted: "تم الحذف",
    restored: "تمت الاستعادة",
    noData: "لا توجد بيانات",
    page: "صفحة",
    previous: "السابق",
    next: "التالي",
    restore: "استعادة",
    softDeleted: "محذوف مؤقتاً",
    masterAdmin: "مدير النظام العام",
    master_admin: "مدير النظام العام",
    admin: "مدير الشركة",
    companyOwner: "مالك الشركة",
    company_owner: "مالك الشركة",
    generalManager: "مدير عام",
    accountant: "محاسب",
    hrManager: "مدير الموارد البشرية",
    projectManager: "مدير مشروع",
    siteEngineer: "مهندس موقع",
    supervisor: "مشرف",
    employee: "موظف"
    ,
    backupSecurity: "النسخ الاحتياطي وإدارة الأمان",
    downloadBackup: "تحميل نسخة احتياطية",
    importBackup: "استيراد نسخة احتياطية",
    factoryReset: "إعادة ضبط المصنع",
    changeDeletePassword: "تغيير باسورد الحذف",
    changeLoginPassword: "تغيير باسورد الدخول",
    sensitiveLog: "سجل العمليات الحساسة",
    operationType: "نوع العملية",
    success: "نجاح",
    failed: "فشل",
    oldPassword: "الباسورد القديم",
    currentPassword: "باسورد الدخول الحالي",
    newPassword: "الباسورد الجديد",
    confirmPassword: "تأكيد الباسورد الجديد",
    incorrectPassword: "كلمة المرور غير صحيحة",
    passwordMismatch: "تأكيد كلمة المرور غير مطابق",
    passwordDigits: "يجب أن يكون الباسورد الجديد 8 أرقام أو أكثر",
    backupDownloaded: "تم تحميل النسخة الاحتياطية بنجاح",
    backupImported: "تم استيراد النسخة الاحتياطية بنجاح",
    invalidBackup: "ملف النسخة الاحتياطية غير صالح",
    resetCompleted: "تمت إعادة ضبط بيانات التطبيق",
    processing: "جارٍ تنفيذ العملية...",
    unauthorized: "ليست لديك صلاحية لتنفيذ هذه العملية"
  },
  en: {
    dir: "ltr",
    langName: "English",
    loginTitle: "AI ERP for construction companies",
    loginSubtitle: "Manage projects, workforce, payroll, custody, inventory, equipment, suppliers, accounting, reporting, and AI insights in one platform.",
    email: "Email",
    password: "Password",
    role: "Role",
    language: "Language",
    login: "Login",
    register: "Register a new company",
    loginTab: "Login",
    registerTab: "Join request",
    companyName: "Company name",
    adminName: "Administrator name",
    mobile: "Mobile number",
    activityType: "Activity type",
    cityCountry: "City / Country",
    joinRequestSent: "Your join request was sent. Your account will be activated after administration approval.",
    accountPending: "The account is awaiting administration approval.",
    accountSuspended: "The account is suspended. Please contact administration.",
    accountRejected: "The account request was rejected.",
    rejected: "Rejected",
    invalidCredentials: "Invalid login credentials.",
    joinRequests: "Join requests",
    companyUsersManagement: "Companies and users",
    privateMessages: "Private messages",
    inbox: "Administration messages",
    accept: "Accept",
    reject: "Reject",
    sendMessage: "Send message",
    newRequests: "New requests",
    enabledCompanies: "Active companies",
    suspendedCompanies: "Suspended companies",
    totalCompanies: "Total companies",
    totalUsers: "Total users",
    features: "Features",
    plan: "Plan",
    messageType: "Message type",
    messageBody: "Message",
    warning: "Warning",
    welcome: "Welcome message",
    paymentNotice: "Payment notice",
    adminNote: "Administrative note",
    alert: "Alert",
    markRead: "Mark as read",
    unread: "Unread",
    read: "Read",
    cloudNotConfigured: "Firebase is not configured yet; the app is temporarily using local storage.",
    googleLogin: "Google login",
    resetPassword: "Reset password",
    forgotPassword: "Forgot password?",
    sendResetLink: "Send password reset link",
    resetEmailSent: "A password reset code or link was sent to your email.",
    newPassword: "New password",
    confirmPassword: "Confirm password",
    passwordResetSuccess: "Password changed successfully. You can sign in now.",
    googleAccount: "Sign up or sign in with Google",
    linkGoogleAccount: "Link Google to the existing account",
    backToLogin: "Back to sign in",
    twoFactor: "2FA code",
    demoHint: "Use any email and password for the demo.",
    company: "Company",
    logout: "Logout",
    add: "Add",
    edit: "Edit",
    delete: "Delete",
    save: "Save",
    cancel: "Cancel",
    export: "Export",
    print: "Print",
    printPdf: "PDF",
    shareWhatsApp: "WhatsApp",
    search: "Search",
    actions: "Actions",
    status: "Status",
    active: "Active",
    suspended: "Suspended",
    delayed: "Delayed",
    completed: "Completed",
    pending: "Pending",
    approved: "Approved",
    open: "Open",
    closed: "Closed",
    dashboard: "Executive dashboard",
    companies: "SaaS companies",
    users: "Users and permissions",
    projects: "Projects",
    employees: "Employees and attendance",
    fixedAssets: "Fixed assets",
    residencyStartDate: "Residency start date",
    residencyEndDate: "Residency expiry date",
    residencyNotes: "Residency notes",
    residencyData: "Residency details",
    editResidency: "Edit residency details",
    clearResidency: "Delete residency details",
    importantAlerts: "Important alerts",
    expired: "Expired",
    expiringSoon: "Expiring soon",
    daysRemaining: "Days remaining",
    expiresToday: "Expires today",
    expiredSince: "Expired for",
    employeeResidency: "Employee residency",
    vehicleLicense: "Vehicle license",
    assetType: "Asset type",
    assetName: "Asset name",
    assetCode: "Asset number or code",
    purchaseDate: "Purchase date",
    purchaseValue: "Purchase value",
    assetAttachment: "Images or files",
    assetDetails: "Asset details",
    plateNumber: "Plate number",
    vehicleType: "Vehicle type",
    vehicleModel: "Vehicle model",
    licenseExpiryDate: "License expiry date",
    insuranceDate: "Insurance date",
    inspectionDate: "Periodic inspection date",
    car: "Car",
    realEstate: "Real estate",
    equipmentAsset: "Equipment",
    device: "Device",
    otherAsset: "Other",
    stopped: "Stopped",
    sold: "Sold",
    underMaintenance: "Under maintenance",
    dailyAttendance: "Daily attendance",
    payroll: "Payroll",
    advances: "Advances and custody",
    custody: "Custody",
    fromCustody: "Withdraw from employee custody",
    custodyOwner: "Custody owner",
    custodyBalance: "Custody balance",
    insufficientCustody: "Insufficient custody balance",
    expenseFromCustody: "Expense from custody",
    balanceBefore: "Balance before",
    balanceAfter: "Balance after",
    expenseReference: "Expense reference",
    totalCustodyReceived: "Total custody received",
    totalCustodyExpenses: "Total custody expenses",
    remainingBalance: "Remaining balance",
    transactionType: "Transaction type",
    expenses: "Expenses",
    inventory: "Inventory",
    quotationAnalysis: "Quotation analysis",
    quantitySurvey: "Quantity surveying",
    approvalCenter: "Approval and permissions center",
    marketplace: "Construction marketplace",
    marketSuppliers: "Supplier portal",
    marketRfq: "RFQ requests",
    marketScrap: "Scrap marketplace",
    workerRequests: "Request contractor or worker",
    platformWorkers: "Workers and contractors",
    platformSubscriptions: "Platform subscriptions and profit",
    supplierRequests: "Supplier requests",
    contractorRequests: "Contractor requests",
    workerApplications: "Worker applications",
    suppliersMarketplace: "Suppliers",
    contractorsMarketplace: "Contractors",
    workersMarketplace: "Workers",
    marketplaceRequests: "Marketplace requests",
    marketplaceReviews: "Marketplace reviews",
    equipment: "Equipment",
    partners: "Suppliers and subcontractors",
    contractorProfile: "Contractor profile",
    contractorData: "Contractor details",
    contractorName: "Contractor name",
    contractorPhone: "Phone number",
    specialty: "Specialty",
    relationshipStart: "Relationship start date",
    contractSection: "Contract",
    contractNumber: "Contract number",
    contractDate: "Contract date",
    contractDescription: "Contract description",
    contractValue: "Contract value",
    contractFile: "Contract file or image",
    completedWorks: "Completed works",
    workDescription: "Work description",
    billingType: "Billing type",
    meter: "Meter",
    lumpSum: "Lump sum",
    quantity: "Quantity",
    unitPrice: "Unit price",
    total: "Total",
    paymentsAndDeductions: "Payments and deductions",
    contractorPayments: "Contractor payments",
    contractorDeductions: "Contractor deductions",
    paymentDate: "Payment date",
    paymentMethod: "Payment method",
    receiptNumber: "Receipt number",
    deductionDate: "Deduction date",
    deductionReason: "Deduction reason",
    totalWorks: "Total work value",
    totalPayments: "Total payments",
    totalDeductions: "Total deductions",
    netContractorDue: "Net contractor due",
    addContract: "Add contract",
    addWork: "Add work",
    addPayment: "Add payment",
    addContractorDeduction: "Add deduction",
    contractorPayment: "Contractor payment",
    filterFrom: "From date",
    filterTo: "To date",
    allProjects: "All projects",
    allWorkTypes: "All work types",
    confirmDelete: "Are you sure you want to delete this record?",
    paymentExpenseLinked: "Payment linked to expenses",
    extracts: "Extracts",
    extractNumber: "Extract number",
    extractDate: "Extract date",
    extractValue: "Extract value",
    extractStatus: "Extract status",
    due: "Due",
    partial: "Partial",
    paidAmount: "Paid amount",
    moneyReceived: "Money entered the company",
    transactionNumber: "Transaction or transfer number",
    clientName: "Client name",
    revenuesList: "Revenue list",
    revenueValue: "Revenue value",
    entryDate: "Entry date",
    allPaymentMethods: "All payment methods",
    projectProfile: "Project profile",
    projectExpenses: "Project expenses",
    projectExpenseReport: "Project expense report",
    totalProjectExpenses: "Total expenses",
    totalProjectRevenue: "Total revenue",
    totalCertificates: "Total extracts",
    totalContractorPayments: "Total contractor payments",
    netProfitLoss: "Net profit or loss",
    mostSpendingProjects: "Highest-spending projects",
    expensesByProject: "Expenses by project",
    expenseType: "Expense type",
    supplierName: "Supplier name",
    invoiceNumber: "Invoice number",
    reportPeriod: "Report period",
    projectRequired: "Select an active project",
    employeeSalary: "Employee salary",
    salaryPaymentDate: "Salary payment date",
    salaryExpenseLinked: "Salary linked to expenses",
    employeeActiveProjectRequired: "Link the employee to an active project before paying the salary",
    dailyPhotoReports: "Daily photo reports",
    reportTitle: "Report title",
    reportDescription: "Report description",
    reportImages: "Report images",
    imageCount: "Image count",
    viewReport: "View report",
    createdAt: "Created at",
    addImages: "Add images",
    removeImageConfirm: "Delete this image?",
    reportDeleteConfirm: "Delete this report?",
    imageCompressionFailed: "One image could not be compressed",
    date: "Date",
    project: "Project",
    "Bank transfer": "Bank transfer",
    "Cash": "Cash",
    "Cheque": "Cheque",
    "Card": "Card",
    "Other": "Other",
    "Contractor Payment": "Contractor payment",
    "Employee Salary": "Employee salary",
    bankTransfer: "Bank transfer",
    cash: "Cash",
    cheque: "Cheque",
    other: "Other",
    accounting: "Accounting",
    documents: "Documents",
    siteReports: "Daily photo reports",
    aiReports: "AI and reports",
    smartAnalytics: "Smart analytics and reports",
    audit: "Audit log",
    settings: "Settings",
    personalPage: "Personal page",
    annualAttendance: "Annual attendance file",
    monthlySummary: "Monthly summary",
    salarySummary: "Salary summary",
    presentDays: "Present days",
    absentDays: "Absent days",
    leaveDays: "Leave days",
    lateDays: "Late days",
    overtimeDays: "Overtime days",
    overtime: "Overtime hours",
    addOvertime: "Add overtime",
    hoursCount: "Hours count",
    hourlyRate: "Hourly rate",
    overtimeTotal: "Overtime total",
    advancesTotal: "Total advances",
    deductionsTotal: "Total deductions",
    netSalary: "Net salary",
    day: "Day",
    month: "Month",
    view: "View",
    employeeNumber: "Employee number",
    hireDate: "Hire date",
    employeeImage: "Employee image",
    present: "Present",
    absent: "Absent",
    leave: "Leave",
    registeredAt: "Registered at",
    attendanceDate: "Attendance date",
    absenceDeduction: "Absence deduction",
    automaticAbsenceDeduction: "Automatic absence deduction",
    administrativeDeductions: "Administrative deductions",
    bonuses: "Bonuses and incentives",
    pay: "Pay",
    paid: "Paid",
    approve: "Approve",
    archive: "Archive",
    archived: "Archived",
    resigned: "Resigned",
    addAdvance: "Add advance",
    addCustody: "Add custody",
    custodyReason: "Custody reason",
    addDeduction: "Add deduction",
    addBonus: "Add bonus",
    amount: "Amount",
    reason: "Reason",
    notes: "Notes",
    baseSalary: "Base salary",
    todayPresent: "Present today",
    todayAbsent: "Absent today",
    todayLeave: "On leave today",
    totalPayroll: "Total payroll",
    deductionEnabled: "Enabled",
    deductionDisabled: "Disabled",
    executivePanel: "Real-time executive control panel for construction operations.",
    totalRecords: "Total records",
    activeProjects: "Active projects",
    employeesCount: "Employees",
    monthlyRevenue: "Monthly revenue",
    dailyExpenses: "Daily expenses",
    profitLoss: "Profit and loss",
    lowStock: "Low stock",
    overdueCustody: "Overdue custody",
    attendance: "Attendance",
    alerts: "Alerts",
    revenue: "Revenue",
    expenses: "Expenses",
    profit: "Profit",
    workforce: "Workforce",
    aiQuestion: "Ask CONSTRUCTO AI",
    aiPlaceholder: "Example: Which project is most delayed? or show unpaid advances.",
    ask: "Ask",
    aiAnswerDefault: "The assistant analyzes only the current company's data within your permissions.",
    history: "Change history",
    created: "Created",
    updated: "Updated",
    deleted: "Deleted",
    restored: "Restored",
    noData: "No data",
    page: "Page",
    previous: "Previous",
    next: "Next",
    restore: "Restore",
    softDeleted: "Soft deleted",
    masterAdmin: "Master Admin",
    master_admin: "Master Admin",
    admin: "Admin",
    companyOwner: "Company Owner",
    company_owner: "Company Owner",
    generalManager: "General Manager",
    accountant: "Accountant",
    hrManager: "HR Manager",
    projectManager: "Project Manager",
    siteEngineer: "Site Engineer",
    supervisor: "Supervisor",
    employee: "Employee",
    backupSecurity: "Backup and security management",
    downloadBackup: "Download backup",
    importBackup: "Import backup",
    factoryReset: "Factory reset",
    changeDeletePassword: "Change deletion password",
    changeLoginPassword: "Change login password",
    sensitiveLog: "Sensitive operations log",
    operationType: "Operation",
    success: "Success",
    failed: "Failed",
    oldPassword: "Old password",
    currentPassword: "Current login password",
    newPassword: "New password",
    confirmPassword: "Confirm new password",
    incorrectPassword: "Incorrect password",
    passwordMismatch: "Password confirmation does not match",
    passwordDigits: "The new password must contain at least 8 digits",
    backupDownloaded: "Backup downloaded successfully",
    backupImported: "Backup imported successfully",
    invalidBackup: "Invalid backup file",
    resetCompleted: "Application data was reset",
    processing: "Processing...",
    unauthorized: "You are not authorized to perform this operation"
  }
};

const roles = [
  "masterAdmin",
  "admin",
  "companyOwner",
  "generalManager",
  "accountant",
  "hrManager",
  "projectManager",
  "siteEngineer",
  "supervisor",
  "employee",
  "supplier",
  "scrapDealer",
  "workerContractor"
];

const MASTER_ADMIN_EMAIL = "saysm44@gmail.com";

const moduleDefs = [
  { id: "dashboard", icon: "▦", titleKey: "dashboard" },
  { id: "joinRequests", icon: "⌛", titleKey: "joinRequests", masterOnly: true },
  { id: "masterManagement", icon: "◆", titleKey: "companyUsersManagement", masterOnly: true },
  { id: "masterMessages", icon: "✉", titleKey: "privateMessages", masterOnly: true },
  { id: "supplierRequests", icon: "🏪", titleKey: "supplierRequests", masterOnly: true },
  { id: "contractorRequests", icon: "👷", titleKey: "contractorRequests", masterOnly: true },
  { id: "workerApplications", icon: "🧑‍🔧", titleKey: "workerApplications", masterOnly: true },
  { id: "companies", icon: "🏢", titleKey: "companies", collection: "companies", masterOnly: true },
  { id: "users", icon: "👥", titleKey: "users", collection: "users", masterOnly: true },
  { id: "projects", icon: "🏗", titleKey: "projects", collection: "projects" },
  { id: "extracts", icon: "▤", titleKey: "extracts", collection: "extracts" },
  { id: "employees", icon: "🪪", titleKey: "employees", collection: "employees" },
  { id: "dailyAttendance", icon: "✓", titleKey: "dailyAttendance" },
  { id: "payroll", icon: "💳", titleKey: "payroll", collection: "payroll" },
  { id: "advances", icon: "🧰", titleKey: "advances", collection: "advances" },
  { id: "expenses", icon: "🧾", titleKey: "expenses", collection: "expenses" },
  { id: "inventory", icon: "📦", titleKey: "inventory", collection: "inventory" },
  { id: "quotationAnalysis", icon: "▧", titleKey: "quotationAnalysis" },
  { id: "quantitySurvey", icon: "▥", titleKey: "quantitySurvey" },
  { id: "approvalCenter", icon: "✓", titleKey: "approvalCenter" },
  { id: "marketplace", icon: "🛒", titleKey: "marketplace" },
  { id: "marketScrap", icon: "♻", titleKey: "marketScrap", collection: "marketScrap" },
  { id: "platformSubscriptions", icon: "💼", titleKey: "platformSubscriptions", collection: "platformSubscriptions", masterOnly: true },
  { id: "suppliers", icon: "🏪", titleKey: "suppliersMarketplace", collection: "suppliers" },
  { id: "contractorsMarketplace", icon: "👷", titleKey: "contractorsMarketplace", collection: "contractors" },
  { id: "workersMarketplace", icon: "🧑‍🔧", titleKey: "workersMarketplace", collection: "workers" },
  { id: "marketplaceRequests", icon: "📣", titleKey: "marketplaceRequests", collection: "marketplace_requests" },
  { id: "marketplaceReviews", icon: "★", titleKey: "marketplaceReviews", collection: "marketplace_reviews" },
  { id: "equipment", icon: "🚜", titleKey: "equipment", collection: "equipment" },
  { id: "fixedAssets", icon: "▣", titleKey: "fixedAssets", collection: "fixedAssets" },
  { id: "partners", icon: "🤝", titleKey: "partners", collection: "partners" },
  { id: "accounting", icon: "📒", titleKey: "accounting", collection: "accounting" },
  { id: "documents", icon: "📁", titleKey: "documents", collection: "documents" },
  { id: "siteReports", icon: "📝", titleKey: "siteReports", collection: "siteReports" },
  { id: "smartAnalytics", icon: "▥", titleKey: "smartAnalytics" },
  { id: "aiReports", icon: "✦", titleKey: "aiReports" },
  { id: "audit", icon: "◷", titleKey: "operationLog" },
  { id: "deletedItems", icon: "T", titleKey: "deletedItems" },
  { id: "settings", icon: "⚙", titleKey: "settings" },
  { id: "inbox", icon: "●", titleKey: "inbox" }
  , { id: "teamUsers", icon: "U", titleKey: "users" },
  { id: "messages", icon: "M", titleKey: "privateMessages" }
];

const permissionActions = ["view", "add", "edit", "delete", "approve", "compare", "exportPdf", "exportExcel", "send", "sendFiles", "sendToUsers"];

function normalizeAppRole(role) {
  const aliases = {
    master_admin: "masterAdmin",
    super_admin: "masterAdmin",
    company_owner: "companyOwner",
    company_admin: "admin",
    manager: "generalManager",
    project_manager: "projectManager",
    engineer: "siteEngineer",
    site_engineer: "siteEngineer",
    hr: "hrManager",
    supplier_user: "supplier",
    scrap_dealer: "scrapDealer",
    worker_contractor: "workerContractor"
  };
  return aliases[role] || role || "employee";
}

function permissionModuleIds() {
  return moduleDefs
    .filter((definition) => !definition.masterOnly)
    .map((definition) => definition.id);
}

function blankPermissions() {
  return Object.fromEntries(permissionModuleIds().map((moduleId) => [
    moduleId,
    Object.fromEntries(permissionActions.map((action) => [action, false]))
  ]));
}

function defaultPermissionsForRole(roleValue) {
  const role = normalizeAppRole(roleValue);
  const permissions = blankPermissions();
  const roleModules = {
    admin: permissionModuleIds(),
    companyOwner: permissionModuleIds(),
    generalManager: permissionModuleIds().filter((id) => !["teamUsers", "audit", "settings"].includes(id)),
    accountant: ["dashboard", "approvalCenter", "projects", "extracts", "employees", "dailyAttendance", "payroll", "advances", "expenses", "fixedAssets", "accounting", "documents", "quotationAnalysis", "smartAnalytics", "aiReports", "messages", "inbox"],
    hrManager: ["dashboard", "approvalCenter", "employees", "dailyAttendance", "payroll", "advances", "documents", "messages", "inbox"],
    projectManager: ["dashboard", "approvalCenter", "projects", "extracts", "employees", "dailyAttendance", "expenses", "inventory", "quotationAnalysis", "quantitySurvey", "equipment", "fixedAssets", "partners", "documents", "siteReports", "smartAnalytics", "messages", "inbox"],
    siteEngineer: ["dashboard", "approvalCenter", "projects", "dailyAttendance", "inventory", "quantitySurvey", "equipment", "partners", "siteReports", "messages", "inbox"],
    supervisor: ["dashboard", "approvalCenter", "employees", "dailyAttendance", "siteReports", "messages", "inbox"],
    supplier: ["dashboard", "marketplace", "marketplaceRequests", "messages", "inbox"],
    scrapDealer: ["dashboard", "marketplace", "marketScrap", "messages", "inbox"],
    workerContractor: ["dashboard", "marketplace", "marketplaceRequests", "messages", "inbox"],
    employee: ["dashboard", "approvalCenter", "messages", "inbox"]
  };
  const editable = {
    generalManager: roleModules.generalManager,
    accountant: ["extracts", "payroll", "advances", "expenses", "fixedAssets", "accounting", "quotationAnalysis", "aiReports"],
    hrManager: ["employees", "dailyAttendance", "payroll", "advances"],
    projectManager: ["projects", "extracts", "dailyAttendance", "expenses", "inventory", "quotationAnalysis", "quantitySurvey", "equipment", "partners", "documents", "siteReports"],
    siteEngineer: ["projects", "dailyAttendance", "inventory", "quantitySurvey", "equipment", "partners", "siteReports"],
    supervisor: ["dailyAttendance", "siteReports"],
    supplier: ["marketplaceRequests"],
    scrapDealer: ["marketScrap"],
    workerContractor: ["marketplaceRequests"]
  };
  (roleModules[role] || []).forEach((moduleId) => {
    if (!permissions[moduleId]) return;
    permissions[moduleId].view = true;
    permissions[moduleId].exportPdf = true;
    permissions[moduleId].exportExcel = true;
  });
  (editable[role] || []).forEach((moduleId) => {
    if (!permissions[moduleId]) return;
    permissions[moduleId].add = true;
    permissions[moduleId].edit = true;
    permissions[moduleId].delete = role !== "supervisor";
  });
  if (permissions.quantitySurvey?.view) permissions.quantitySurvey.compare = true;
  if (permissions.quantitySurvey?.edit) permissions.quantitySurvey.approve = true;
  if (["generalManager", "admin", "companyOwner"].includes(role) && permissions.approvalCenter) {
    permissions.approvalCenter.view = true;
    permissions.approvalCenter.approve = true;
    permissions.approvalCenter.edit = true;
    permissions.approvalCenter.delete = true;
  }
  if (permissions.messages?.view) {
    permissions.messages.send = true;
    permissions.messages.sendFiles = role !== "employee";
  }
  if (["admin", "companyOwner"].includes(role)) {
    Object.values(permissions).forEach((modulePermissions) => {
      permissionActions.forEach((action) => { modulePermissions[action] = true; });
    });
  }
  return permissions;
}

function normalizePermissions(value, role) {
  const defaults = defaultPermissionsForRole(role);
  if (!value || typeof value !== "object" || Array.isArray(value)) return defaults;
  const normalized = blankPermissions();
  permissionModuleIds().forEach((moduleId) => {
    const moduleValue = value[moduleId];
    if (moduleValue === undefined) {
      normalized[moduleId] = { ...defaults[moduleId] };
      return;
    }
    if (moduleValue === true) {
      normalized[moduleId].view = true;
      return;
    }
    if (!moduleValue || typeof moduleValue !== "object") return;
    permissionActions.forEach((action) => {
      normalized[moduleId][action] = moduleValue[action] === true;
    });
  });
  return normalized;
}

const featureCatalog = [
  ["expenses", "المصروفات", "Expenses"],
  ["employees", "العمال", "Workers"],
  ["payroll", "الرواتب", "Payroll"],
  ["advances", "العهدة", "Custody"],
  ["fixedAssets", "الأصول الثابتة", "Fixed assets"],
  ["partners", "المقاولين", "Subcontractors"],
  ["projects", "المشاريع", "Projects"],
  ["aiReports", "التقارير", "Reports"],
  ["pdfExport", "التصدير PDF", "PDF export"],
  ["excelExport", "التصدير Excel", "Excel export"],
  ["whatsapp", "واتساب", "WhatsApp"],
  ["chatbot", "الشات بوت", "Chatbot"],
  ["geminiAI", "Gemini AI", "Gemini AI"],
  ["notifications", "الإشعارات", "Notifications"],
  ["extracts", "المستخلصات", "Extracts"]
  , ["messages", "Internal messages", "Internal messages"]
];

const schemas = {
  companies: [
    ["name", "Company name", "text"],
    ["adminName", "Admin name", "text"],
    ["phone", "Phone", "text"],
    ["email", "Email", "email"],
    ["activityType", "Activity type", "text"],
    ["location", "City / Country", "text"],
    ["plan", "Plan", "select", ["Starter", "Business", "Enterprise"]],
    ["status", "Status", "select", ["active", "suspended"]],
    ["monthlyRevenue", "Monthly revenue", "number"]
  ],
  users: [
    ["name", "User name", "text"],
    ["email", "Email", "email"],
    ["role", "Role", "select", roles],
    ["permissions", "Permissions", "text"],
    ["status", "Status", "select", ["active", "suspended"]]
  ],
  projects: [
    ["name", "Project name", "text"],
    ["client", "Client", "text"],
    ["location", "Location", "text"],
    ["contractValue", "Contract value", "number"],
    ["cost", "Total cost", "number"],
    ["progress", "Progress %", "number"],
    ["startDate", "Start date", "date"],
    ["endDate", "End date", "date"],
    ["status", "Status", "select", ["active", "delayed", "completed"]],
    ["description", "Description", "textarea"]
  ],
  employees: [
    ["employeeNumber", "Employee number", "readonly"],
    ["name", "Full name", "text"],
    ["phone", "Phone", "text"],
    ["email", "Email", "email"],
    ["jobTitle", "Job title", "text"],
    ["department", "Department", "text"],
    ["nationality", "Nationality", "text"],
    ["salary", "Base salary", "number"],
    ["hireDate", "Hire date", "date"],
    ["imageUrl", "Employee image", "image"],
    ["status", "Status", "select", ["active", "suspended", "resigned"]],
    ["projectId", "Current project", "projectSelect"],
    ["residencyStartDate", "Residency start date", "date"],
    ["residencyEndDate", "Residency expiry date", "date"],
    ["residencyNotes", "Residency notes", "textarea"]
  ],
  warehouses: [
    ["name", "Warehouse name", "text"],
    ["code", "Warehouse code", "text"],
    ["location", "Location", "text"],
    ["managerId", "Warehouse manager", "employeeSelect"],
    ["notes", "Notes", "textarea"]
  ],
  payroll: [
    ["employeeId", "Employee ID", "employeeSelect"],
    ["month", "Month", "month"],
    ["baseSalary", "Base salary", "number"],
    ["bonuses", "Bonuses", "number"],
    ["paymentDate", "Salary payment date", "date"],
    ["paymentMethod", "Payment method", "select", ["Bank transfer", "Cash", "Cheque", "Other"]],
    ["notes", "Notes", "textarea"],
    ["status", "Status", "select", ["pending", "approved", "paid"]]
  ],
  advances: [
    ["employeeId", "Employee ID", "employeeSelect"],
    ["date", "Date", "date"],
    ["amount", "Amount", "number"],
    ["reason", "Reason", "text"],
    ["notes", "Notes", "textarea"]
  ],
  custodyAccounts: [
    ["employeeId", "Employee ID", "employeeSelect"],
    ["amount", "Amount", "number"],
    ["date", "Date", "date"],
    ["reason", "Reason", "text"],
    ["notes", "Notes", "textarea"]
  ],
  deductions: [
    ["employeeId", "Employee ID", "employeeSelect"],
    ["date", "Date", "date"],
    ["amount", "Amount", "number"],
    ["reason", "Reason", "select", ["Late", "Absence", "Violation", "Equipment damage", "Other"]],
    ["notes", "Notes", "textarea"]
  ],
  bonuses: [
    ["employeeId", "Employee ID", "employeeSelect"],
    ["date", "Date", "date"],
    ["amount", "Amount", "number"],
    ["reason", "Reason", "text"],
    ["notes", "Notes", "textarea"]
  ],
  overtime: [
    ["employeeId", "Employee ID", "employeeSelect"],
    ["date", "Date", "date"],
    ["hours", "Hours count", "number"],
    ["hourlyRate", "Hourly rate", "number"],
    ["amount", "Overtime total", "readonly"],
    ["notes", "Notes", "textarea"]
  ],
  expenses: [
    ["date", "Date", "date"],
    ["projectId", "Project", "projectSelect"],
    ["category", "Category", "select", ["Materials", "Transportation", "Fuel", "Employee Salary", "Contractor Payment", "Maintenance", "Tools", "Other"]],
    ["description", "Expense description", "text"],
    ["amount", "Amount", "number"],
    ["paymentMethod", "Payment method", "select", ["Cash", "Bank transfer", "Cheque", "Card", "Other"]],
    ["supplierName", "Supplier name", "text"],
    ["invoiceNumber", "Invoice number", "text"],
    ["invoiceImage", "Invoice image", "invoiceImage"],
    ["notes", "Notes", "textarea"],
    ["useCustody", "Withdraw from employee custody", "checkbox"],
    ["custodyId", "Custody account", "custodySelect"],
    ["attachment", "Attachment", "text"],
    ["status", "Status", "select", ["pending", "approved"]]
  ],
  extracts: [
    ["extractNumber", "Extract number", "text"],
    ["projectId", "Project", "projectSelect"],
    ["clientName", "Client name", "text"],
    ["extractDate", "Extract date", "date"],
    ["extractValue", "Extract value", "number"],
    ["status", "Extract status", "select", ["due", "paid", "partial"]],
    ["paidAmount", "Paid amount", "number"],
    ["moneyReceived", "Money entered the company", "checkbox"],
    ["paymentMethod", "Payment method", "select", ["Bank transfer", "Cash", "Cheque", "Other"]],
    ["transactionNumber", "Transaction number", "text"],
    ["notes", "Notes", "textarea"]
  ],
  inventory: [
    ["code", "Item code", "text"],
    ["name", "Material name", "text"],
    ["category", "Category", "text"],
    ["unit", "Unit", "text"],
    ["supplier", "Supplier", "text"],
    ["imageUrl", "Item image", "image"],
    ["purchasePrice", "Purchase price", "number"],
    ["reorderLevel", "Reorder level", "number"],
    ["quantity", "Quantity", "number"],
    ["warehouseId", "Warehouse", "warehouseSelect"],
    ["notes", "Notes", "textarea"]
  ],
  inventoryReceipts: [
    ["voucherNumber", "Receipt number", "text"],
    ["date", "Date", "date"],
    ["supplier", "Supplier", "text"],
    ["warehouseId", "Warehouse", "warehouseSelect"],
    ["projectId", "Project", "projectSelect"],
    ["itemId", "Item", "inventorySelect"],
    ["quantity", "Quantity", "number"],
    ["unitPrice", "Unit price", "number"],
    ["notes", "Notes", "textarea"]
  ],
  inventoryIssues: [
    ["voucherNumber", "Issue number", "text"],
    ["date", "Date", "date"],
    ["projectId", "Project", "projectSelect"],
    ["receiver", "Receiver", "text"],
    ["warehouseId", "Warehouse", "warehouseSelect"],
    ["itemId", "Item", "inventorySelect"],
    ["quantity", "Quantity", "number"],
    ["notes", "Notes", "textarea"]
  ],
  inventoryCounts: [
    ["countNumber", "Count number", "text"],
    ["date", "Date", "date"],
    ["warehouseId", "Warehouse", "warehouseSelect"],
    ["itemId", "Item", "inventorySelect"],
    ["systemQuantity", "System quantity", "readonly"],
    ["actualQuantity", "Actual quantity", "number"],
    ["notes", "Notes", "textarea"],
    ["status", "Status", "select", ["draft", "approved"]]
  ],
  employeeDocuments: [
    ["employeeId", "Employee ID", "employeeSelect"],
    ["documentType", "Document type", "select", ["Residency", "Passport", "Contract", "Certificate", "License", "Other"]],
    ["title", "Document name", "text"],
    ["issueDate", "Issue date", "date"],
    ["expiryDate", "Expiry date", "date"],
    ["attachment", "Attachment", "file"],
    ["notes", "Notes", "textarea"]
  ],
  employeePerformance: [
    ["employeeId", "Employee ID", "employeeSelect"],
    ["month", "Month", "month"],
    ["attendanceScore", "Attendance", "number"],
    ["commitmentScore", "Commitment", "number"],
    ["productivityScore", "Productivity", "number"],
    ["qualityScore", "Quality", "number"],
    ["teamworkScore", "Teamwork", "number"],
    ["notes", "Notes", "textarea"]
  ],
  employeeViolations: [
    ["employeeId", "Employee ID", "employeeSelect"],
    ["date", "Date", "date"],
    ["violationType", "Violation type", "select", ["Late", "Absence", "Safety", "Negligence", "Equipment damage", "Other"]],
    ["description", "Description", "textarea"],
    ["penalty", "Penalty", "text"],
    ["warningLevel", "Warning level", "select", ["First warning", "Second warning", "Final warning"]],
    ["attachment", "Attachment", "file"]
  ],
  supplierQuotations: [
    ["projectId", "Project", "projectSelect"],
    ["purchaseRequest", "Purchase request", "text"],
    ["supplierName", "Supplier name", "text"],
    ["quotationNumber", "Quotation number", "text"],
    ["quotationDate", "Quotation date", "date"],
    ["validUntil", "Valid until", "date"],
    ["deliveryDays", "Delivery days", "number"],
    ["paymentTerms", "Payment terms", "text"],
    ["warranty", "Warranty", "text"],
    ["supplierQuality", "Supplier quality", "number"],
    ["supplierRating", "Supplier rating", "number"],
    ["availabilityScore", "Availability", "number"],
    ["tax", "Tax", "number"],
    ["discount", "Discount", "number"],
    ["deliveryCost", "Delivery cost", "number"],
    ["notes", "Notes", "textarea"]
  ],
  quotationItems: [
    ["quotationId", "Quotation", "hidden"],
    ["description", "Item description", "text"],
    ["quantity", "Quantity", "number"],
    ["unit", "Unit", "text"],
    ["unitPrice", "Unit price", "number"],
    ["total", "Total", "readonly"]
  ],
  purchaseOrders: [
    ["orderNumber", "Purchase order number", "text"],
    ["quotationId", "Quotation", "hidden"],
    ["projectId", "Project", "projectSelect"],
    ["warehouseId", "Warehouse", "warehouseSelect"],
    ["supplierName", "Supplier name", "text"],
    ["amount", "Amount", "number"],
    ["date", "Date", "date"],
    ["status", "Status", "select", ["pending", "approved"]],
    ["notes", "Notes", "textarea"]
  ],
  companySurveys: [
    ["surveyNumber", "Survey number", "readonly"],
    ["projectId", "Project", "projectSelect"],
    ["workType", "Work type", "text"],
    ["itemName", "Item", "text"],
    ["description", "Description", "textarea"],
    ["unit", "Unit", "select", ["squareMeter", "linearMeter", "cubicMeter", "count", "lumpSum"]],
    ["length", "Length", "number"],
    ["width", "Width", "number"],
    ["height", "Height", "number"],
    ["count", "Count", "number"],
    ["manualQuantity", "Manual quantity", "number"],
    ["quantity", "Quantity", "readonly"],
    ["unitPrice", "Unit price", "number"],
    ["total", "Total", "readonly"],
    ["surveyDate", "Survey date", "date"],
    ["notes", "Notes", "textarea"],
    ["attachment", "Attachment", "file"],
    ["approvalStatus", "Approval status", "select", ["draft", "pending", "approved"]]
  ],
  contractorSurveys: [
    ["surveyNumber", "Survey number", "readonly"],
    ["projectId", "Project", "projectSelect"],
    ["contractorId", "Subcontractor", "contractorSelect"],
    ["workType", "Work type", "text"],
    ["itemName", "Item", "text"],
    ["description", "Description", "textarea"],
    ["unit", "Unit", "select", ["squareMeter", "linearMeter", "cubicMeter", "count", "lumpSum"]],
    ["length", "Length", "number"],
    ["width", "Width", "number"],
    ["height", "Height", "number"],
    ["count", "Count", "number"],
    ["manualQuantity", "Manual quantity", "number"],
    ["quantity", "Quantity", "readonly"],
    ["unitPrice", "Unit price", "number"],
    ["total", "Total", "readonly"],
    ["surveyDate", "Survey date", "date"],
    ["notes", "Notes", "textarea"],
    ["attachment", "Attachment", "file"],
    ["includeInWorks", "Include in contractor works", "checkbox"],
    ["approvalStatus", "Approval status", "select", ["draft", "pending", "approved"]]
  ],
  marketSuppliers: [
    ["companyName", "Supplier company", "text"],
    ["phone", "Phone", "text"],
    ["email", "Email", "email"],
    ["city", "City", "text"],
    ["address", "Address", "text"],
    ["activityType", "Activity type", "select", ["Gypsum", "Paints", "Electrical", "Plumbing", "Concrete", "Tools", "Equipment", "Labor", "Transport", "Wood", "Aluminum", "Glass", "Other"]],
    ["products", "Products and services", "textarea"],
    ["approxPrices", "Approximate prices", "textarea"],
    ["rating", "Rating", "number"],
    ["accountStatus", "Account status", "select", ["pending", "active", "suspended"]],
    ["notes", "Notes", "textarea"]
  ],
  suppliers: [
    ["companyName", "Company name", "text"],
    ["contactName", "Contact name", "text"],
    ["phone", "Phone", "text"],
    ["email", "Email", "email"],
    ["city", "City", "text"],
    ["specialty", "Specialty", "text"],
    ["commercialRegister", "Commercial register", "text"],
    ["taxNumber", "Tax number", "text"],
    ["activityDescription", "Activity description", "textarea"],
    ["logo", "Company logo", "image"],
    ["catalog", "Catalog", "file"],
    ["documents", "Documents", "file"],
    ["rating", "Rating", "number"],
    ["status", "Status", "select", ["pending", "active", "suspended"]]
  ],
  contractors: [
    ["name", "Contractor name", "text"],
    ["phone", "Phone", "text"],
    ["email", "Email", "email"],
    ["city", "City", "text"],
    ["activityType", "Activity type", "text"],
    ["workersCount", "Workers count", "number"],
    ["experienceYears", "Experience years", "number"],
    ["previousProjects", "Previous projects", "textarea"],
    ["portfolioImages", "Previous work images", "file"],
    ["commercialRegister", "Commercial register", "file"],
    ["rating", "Rating", "number"],
    ["status", "Status", "select", ["pending", "active", "suspended"]]
  ],
  workers: [
    ["name", "Name", "text"],
    ["phone", "Phone", "text"],
    ["nationality", "Nationality", "text"],
    ["profession", "Profession", "text"],
    ["experience", "Experience", "text"],
    ["city", "City", "text"],
    ["expectedSalary", "Expected salary", "number"],
    ["photo", "Personal photo", "image"],
    ["identityFile", "ID / residency", "file"],
    ["certificates", "Certificates", "file"],
    ["rating", "Rating", "number"],
    ["status", "Status", "select", ["pending", "active", "suspended"]]
  ],
  marketplace_requests: [
    ["requestNumber", "Request number", "readonly"],
    ["requestType", "Request type", "select", ["Supplier", "Contractor", "Workers"]],
    ["category", "Category / activity", "text"],
    ["city", "City", "text"],
    ["projectId", "Project", "projectSelect"],
    ["quantity", "Quantity / count", "number"],
    ["description", "Description", "textarea"],
    ["status", "Status", "select", ["open", "offerReceived", "accepted", "closed"]]
  ],
  marketplace_reviews: [
    ["targetType", "Target type", "select", ["Supplier", "Contractor", "Worker"]],
    ["targetId", "Target ID", "text"],
    ["targetName", "Target name", "text"],
    ["rating", "Rating", "number"],
    ["review", "Review", "textarea"],
    ["projectId", "Project", "projectSelect"],
    ["status", "Status", "select", ["active", "hidden"]]
  ],
  marketRfq: [
    ["requestNumber", "RFQ number", "readonly"],
    ["requestType", "Request type", "select", ["Supply", "Service", "Sell scrap", "Buy scrap"]],
    ["category", "Category", "select", ["Gypsum", "Paints", "Electrical", "Plumbing", "Concrete", "Tools", "Equipment", "Labor", "Transport", "Wood", "Aluminum", "Glass", "Scrap", "Other"]],
    ["quantity", "Quantity", "number"],
    ["unit", "Unit", "text"],
    ["projectId", "Project", "projectSelect"],
    ["city", "City", "text"],
    ["siteLocation", "Site location", "text"],
    ["deliveryDate", "Delivery date", "date"],
    ["description", "Description", "textarea"],
    ["status", "Status", "select", ["open", "underReview", "offerReceived", "accepted", "rejected", "closed"]]
  ],
  marketplaceOffers: [
    ["rfqId", "RFQ", "hidden"],
    ["supplierId", "Supplier", "hidden"],
    ["supplierName", "Supplier name", "text"],
    ["price", "Price", "number"],
    ["deliveryDays", "Delivery days", "number"],
    ["paymentTerms", "Payment terms", "text"],
    ["notes", "Notes", "textarea"],
    ["status", "Status", "select", ["pending", "accepted", "rejected"]]
  ],
  marketScrap: [
    ["title", "Ad title", "text"],
    ["dealerName", "Scrap dealer", "text"],
    ["phone", "Phone", "text"],
    ["category", "Category", "select", ["Iron", "Copper", "Aluminum", "Wood", "Cables", "Gypsum waste", "Construction waste", "Used equipment", "Other"]],
    ["dealType", "Deal type", "select", ["Sell", "Buy"]],
    ["quantity", "Quantity", "number"],
    ["unit", "Unit", "select", ["Kg", "Ton", "Piece", "Agreement"]],
    ["price", "Price", "number"],
    ["city", "City", "text"],
    ["location", "Location", "text"],
    ["status", "Status", "select", ["available", "sold", "negotiating", "pending"]],
    ["notes", "Notes", "textarea"]
  ],
  workerRequests: [
    ["requestNumber", "Request number", "readonly"],
    ["requestType", "Request type", "select", ["Subcontractor", "Daily worker", "Electrician", "Plumber", "Carpenter", "Blacksmith", "Gypsum worker", "Painter", "Cleaner", "Site supervisor", "Driver", "Other"]],
    ["projectId", "Project", "projectSelect"],
    ["city", "City", "text"],
    ["workLocation", "Work location", "text"],
    ["workersCount", "Workers count", "number"],
    ["startDate", "Start date", "date"],
    ["duration", "Work duration", "text"],
    ["expectedBudget", "Expected budget", "number"],
    ["description", "Work description", "textarea"],
    ["urgency", "Urgency", "select", ["normal", "urgent", "immediate"]],
    ["adminOffer", "Admin offer", "textarea"],
    ["platformCommission", "Platform commission", "number"],
    ["finalPrice", "Final price", "number"],
    ["status", "Status", "select", ["new", "underReview", "offerSent", "acceptedByCompany", "rejectedByCompany", "inProgress", "completed", "cancelled"]]
  ],
  platformWorkers: [
    ["name", "Name", "text"],
    ["phone", "Phone", "text"],
    ["specialty", "Specialty", "text"],
    ["city", "City", "text"],
    ["nationality", "Nationality", "text"],
    ["dailyRate", "Daily rate", "number"],
    ["experience", "Experience", "text"],
    ["rating", "Rating", "number"],
    ["status", "Status", "select", ["available", "busy", "suspended"]],
    ["previousWorks", "Previous works", "textarea"],
    ["adminNotes", "Admin notes", "textarea"]
  ],
  platformSubscriptions: [
    ["accountType", "Account type", "select", ["Company", "Supplier", "Scrap dealer", "Worker/Contractor"]],
    ["accountName", "Account name", "text"],
    ["plan", "Plan", "select", ["trial", "starter", "business", "enterprise"]],
    ["monthlyFee", "Monthly fee", "number"],
    ["commissionRate", "Commission rate %", "number"],
    ["dealsValue", "Deals value", "number"],
    ["platformProfit", "Platform profit", "number"],
    ["status", "Status", "select", ["pending", "active", "suspended"]]
  ],
  equipment: [
    ["name", "Equipment name", "text"],
    ["type", "Type", "select", ["Excavator", "Crane", "Truck", "Loader", "Generator"]],
    ["serial", "Serial number", "text"],
    ["location", "Location", "text"],
    ["usageHours", "Usage hours", "number"],
    ["maintenanceDate", "Maintenance date", "date"],
    ["status", "Status", "select", ["active", "pending", "suspended"]]
  ],
  fixedAssets: [
    ["assetType", "Asset type", "select", ["car", "realEstate", "equipmentAsset", "device", "otherAsset"]],
    ["assetName", "Asset name", "text"],
    ["assetCode", "Asset number or code", "text"],
    ["purchaseDate", "Purchase date", "date"],
    ["purchaseValue", "Purchase value", "number"],
    ["status", "Status", "select", ["active", "stopped", "sold", "underMaintenance"]],
    ["notes", "Notes", "textarea"],
    ["attachment", "Images or files", "file"],
    ["plateNumber", "Plate number", "text"],
    ["vehicleType", "Vehicle type", "text"],
    ["vehicleModel", "Vehicle model", "text"],
    ["licenseExpiryDate", "License expiry date", "date"],
    ["insuranceDate", "Insurance date", "date"],
    ["inspectionDate", "Periodic inspection date", "date"]
  ],
  partners: [
    ["name", "Name", "text"],
    ["kind", "Kind", "select", ["Supplier", "Subcontractor"]],
    ["phone", "Phone", "text"],
    ["specialty", "Specialty", "text"],
    ["projectId", "Project", "projectSelect"],
    ["relationshipStart", "Relationship start", "date"],
    ["notes", "Notes", "textarea"],
    ["status", "Status", "select", ["active", "pending", "suspended"]]
  ],
  contractorContracts: [
    ["contractorId", "Contractor ID", "hidden"],
    ["contractNumber", "Contract number", "text"],
    ["date", "Contract date", "date"],
    ["description", "Contract description", "textarea"],
    ["value", "Contract value", "number"],
    ["file", "Contract file", "file"],
    ["notes", "Notes", "textarea"]
  ],
  contractorWorks: [
    ["contractorId", "Contractor ID", "hidden"],
    ["date", "Date", "date"],
    ["projectId", "Project", "projectSelect"],
    ["description", "Work description", "textarea"],
    ["billingType", "Billing type", "select", ["meter", "lumpSum"]],
    ["quantity", "Quantity", "number"],
    ["unitPrice", "Unit price", "number"],
    ["total", "Total", "readonly"],
    ["notes", "Notes", "textarea"]
  ],
  contractorPayments: [
    ["contractorId", "Contractor ID", "hidden"],
    ["date", "Payment date", "date"],
    ["amount", "Amount", "number"],
    ["paymentMethod", "Payment method", "select", ["Cash", "Bank transfer", "Cheque", "Other"]],
    ["receiptNumber", "Receipt number", "text"],
    ["notes", "Notes", "textarea"]
  ],
  contractorDeductions: [
    ["contractorId", "Contractor ID", "hidden"],
    ["date", "Deduction date", "date"],
    ["reason", "Deduction reason", "text"],
    ["amount", "Amount", "number"],
    ["notes", "Notes", "textarea"]
  ],
  accounting: [
    ["entry", "Entry description", "text"],
    ["account", "Account", "select", ["Cash", "Bank", "Expenses", "Salaries", "Custody", "Revenue"]],
    ["debit", "Debit", "number"],
    ["credit", "Credit", "number"],
    ["project", "Project / Cost center", "text"],
    ["status", "Status", "select", ["pending", "approved"]]
  ],
  documents: [
    ["title", "Document name", "text"],
    ["type", "Document type", "select", ["PDF", "Image", "Word", "Excel", "Contract", "Invoice", "Extract", "License", "Residency", "Other"]],
    ["uploadDate", "Upload date", "date"],
    ["notes", "Notes", "textarea"],
    ["documentFile", "Choose file", "documentFile"]
  ],
  projectPlans: [
    ["projectId", "Project ID", "hidden"],
    ["title", "Plan name", "text"],
    ["type", "Plan type", "select", ["PDF", "Image", "Word", "Excel", "AutoCAD", "Other"]],
    ["uploadDate", "Upload date", "date"],
    ["notes", "Notes", "textarea"],
    ["planFile", "Choose plan file", "projectPlanFile"]
  ],
  siteReports: [
    ["date", "Date", "date"],
    ["projectId", "Project", "projectSelect"],
    ["title", "Report title", "text"],
    ["description", "Report description", "textarea"],
    ["notes", "Notes", "textarea"],
    ["images", "Report images", "multiImage"]
  ]
};

const seedState = {
  lang: "ar",
  currentTenantId: "c1",
  session: null,
  authView: "login",
  authNotice: "",
  activeModule: "dashboard",
  pages: {},
  audit: [],
  aiChat: {},
  securityLog: [],
  securityBusy: false,
  settings: {
    absenceDeductionEnabled: true,
    animationsEnabled: true,
    analyticsAlertsEnabled: true,
    analyticsAlertThreshold: 20,
    analyticsDarkMode: false,
    deletionPasswordHash: null,
    soundSettings: {
      volume: 0.7,
      login: { enabled: true, source: "default", dataUrl: "", fileName: "" },
      logout: { enabled: true, source: "bell", dataUrl: "", fileName: "" },
      reminder: { enabled: false, source: "istighfar", dataUrl: "", fileName: "", interval: 30, customMinutes: 20 },
      events: {
        message: true,
        expense: false,
        revenue: false,
        residency: false,
        vehicle: false,
        joinRequest: false
      },
      userOverrides: {}
    }
  },
  data: {
    companies: [
      { id: "c1", tenantId: "master", name: "Al Nokhba Contracting", plan: "Enterprise", status: "active", city: "Riyadh", monthlyRevenue: 1320000 },
      { id: "c2", tenantId: "master", name: "Delta Build", plan: "Business", status: "active", city: "Dubai", monthlyRevenue: 760000 },
      { id: "c3", tenantId: "master", name: "Urban Line", plan: "Starter", status: "suspended", city: "Cairo", monthlyRevenue: 180000 }
    ],
    users: [
      { id: "u1", tenantId: "c1", name: "Omar Admin", email: "admin@constructo.ai", role: "masterAdmin", permissions: "View, Create, Edit, Delete, Export, Approve", status: "active" },
      { id: "u2", tenantId: "c1", name: "Mona Finance", email: "finance@constructo.ai", role: "accountant", permissions: "View, Create, Edit, Export, Approve", status: "active" },
      { id: "u3", tenantId: "c1", name: "Salem Site", email: "site@constructo.ai", role: "supervisor", permissions: "View, Create, Edit", status: "active" }
    ],
    joinRequests: [],
    companyMessages: [],
    chats: [],
    chatMessages: [],
    projects: [
      { id: "p1", tenantId: "c1", name: "Capital Tower", client: "Afaq Holding", location: "Riyadh", contractValue: 6800000, cost: 5240000, progress: 72, startDate: "2026-01-15", endDate: "2026-11-30", status: "active", description: "High-rise concrete and finishing package." },
      { id: "p2", tenantId: "c1", name: "East Warehouse", client: "Rawafed", location: "Dammam", contractValue: 2100000, cost: 2360000, progress: 48, startDate: "2026-02-01", endDate: "2026-06-20", status: "delayed", description: "Steel structure warehouse with loading docks." },
      { id: "p3", tenantId: "c1", name: "Office Fitout", client: "Nokhba HQ", location: "Jeddah", contractValue: 780000, cost: 610000, progress: 100, startDate: "2026-03-01", endDate: "2026-05-28", status: "completed", description: "Interior works and MEP coordination." }
    ],
    employees: [
      { id: "e1", employeeNumber: "EMP-0001", tenantId: "c1", name: "Ahmed Salem", jobTitle: "Site Engineer", salary: 18500, phone: "055100200", hireDate: "2025-01-12", imageUrl: "", status: "active", projectId: "p1", project: "Capital Tower" },
      { id: "e2", employeeNumber: "EMP-0002", tenantId: "c1", name: "Khaled Nasser", jobTitle: "Storekeeper", salary: 9800, phone: "055300400", hireDate: "2025-03-20", imageUrl: "", status: "active", projectId: "p2", project: "East Warehouse" },
      { id: "e3", employeeNumber: "EMP-0003", tenantId: "c1", name: "Mona Ali", jobTitle: "HR Manager", salary: 16200, phone: "055700800", hireDate: "2024-09-01", imageUrl: "", status: "active", project: "HQ" }
    ],
    payroll: [
      { id: "pay1", tenantId: "c1", employeeId: "e1", month: "2026-06", baseSalary: 18500, bonuses: 700, status: "approved" },
      { id: "pay2", tenantId: "c1", employeeId: "e2", month: "2026-06", baseSalary: 9800, bonuses: 0, status: "pending" }
    ],
    advances: [
      { id: "a1", tenantId: "c1", employeeId: "e2", date: "2026-06-02", amount: 1000, reason: "Personal advance", notes: "Deduct from June payroll" },
      { id: "a2", tenantId: "c1", employeeId: "e1", date: "2026-06-04", amount: 500, reason: "Emergency advance", notes: "" }
    ],
    deductions: [
      { id: "ded1", tenantId: "c1", employeeId: "e2", date: "2026-06-03", amount: 200, reason: "Late", notes: "Repeated late arrival" }
    ],
    bonuses: [
      { id: "bon1", tenantId: "c1", employeeId: "e1", date: "2026-06-05", amount: 700, reason: "Site milestone", notes: "" }
    ],
    overtime: [],
    attendance: [
      { id: "att1", tenantId: "c1", employeeId: "e1", date: "2026-06-07", status: "Present", registeredAt: "2026-06-07T07:55:00" },
      { id: "att2", tenantId: "c1", employeeId: "e2", date: "2026-06-07", status: "Absent", registeredAt: "2026-06-07T08:10:00" },
      { id: "att3", tenantId: "c1", employeeId: "e3", date: "2026-06-07", status: "Leave", registeredAt: "2026-06-07T08:00:00" }
    ],
    custodyAccounts: [
      { id: "cust1", tenantId: "c1", employeeId: "e1", totalReceived: 500, balance: 500, status: "active", createdAt: "2026-06-01T09:00:00" },
      { id: "cust2", tenantId: "c1", employeeId: "e2", totalReceived: 200, balance: 200, status: "active", createdAt: "2026-06-02T09:00:00" }
    ],
    custodyTransactions: [
      { id: "ctx1", tenantId: "c1", companyId: "c1", employeeId: "e1", custodyId: "cust1", type: "custody_received", description: "Opening custody", amount: 500, date: "2026-06-01", balanceBefore: 0, balanceAfter: 500, createdBy: "admin@constructo.ai", createdAt: "2026-06-01T09:00:00" },
      { id: "ctx2", tenantId: "c1", companyId: "c1", employeeId: "e2", custodyId: "cust2", type: "custody_received", description: "Opening custody", amount: 200, date: "2026-06-02", balanceBefore: 0, balanceAfter: 200, createdBy: "admin@constructo.ai", createdAt: "2026-06-02T09:00:00" }
    ],
    expenses: [
      { id: "x1", tenantId: "c1", projectId: "p1", category: "Materials", description: "Construction materials", amount: 88000, date: "2026-06-04", project: "Capital Tower", paymentMethod: "Bank transfer", attachment: "invoice-104.pdf", status: "approved" },
      { id: "x2", tenantId: "c1", projectId: "p2", category: "Fuel", description: "Site fuel", amount: 9200, date: "2026-06-05", project: "East Warehouse", paymentMethod: "Cash", attachment: "fuel-june.pdf", status: "pending" }
    ],
    extracts: [],
    revenues: [],
    inventory: [
      { id: "i1", tenantId: "c1", name: "Cement", quantity: 380, unit: "Bag", purchasePrice: 18, supplier: "Build Supply", reorderLevel: 500, warehouse: "Main" },
      { id: "i2", tenantId: "c1", name: "Steel Rebar", quantity: 42, unit: "Ton", purchasePrice: 2600, supplier: "Metal Works", reorderLevel: 30, warehouse: "East" }
    ],
    warehouses: [],
    inventoryReceipts: [],
    inventoryIssues: [],
    inventoryCounts: [],
    employeeDocuments: [],
    employeePerformance: [],
    employeeViolations: [],
    supplierQuotations: [],
    quotationItems: [],
    purchaseOrders: [],
    companySurveys: [],
    contractorSurveys: [],
    approvalRequests: [],
    marketSuppliers: [],
    suppliers: [],
    contractors: [],
    workers: [],
    marketplace_requests: [],
    marketplace_reviews: [],
    marketRfq: [],
    marketplaceOffers: [],
    marketScrap: [],
    workerRequests: [],
    platformWorkers: [],
    platformSubscriptions: [],
    projectPlans: [],
    equipment: [
      { id: "q1", tenantId: "c1", name: "CAT Excavator 320", type: "Excavator", serial: "EX-320-991", location: "Capital Tower", usageHours: 1280, maintenanceDate: "2026-06-18", status: "active" },
      { id: "q2", tenantId: "c1", name: "Tower Crane A7", type: "Crane", serial: "CR-A7-220", location: "East Warehouse", usageHours: 780, maintenanceDate: "2026-06-10", status: "pending" }
    ],
    fixedAssets: [],
    partners: [
      { id: "s1", tenantId: "c1", name: "Build Supply", kind: "Supplier", contract: "Materials 2026", payments: 210000, debt: 62000, progress: 85, status: "active" },
      { id: "s2", tenantId: "c1", name: "MEP Pro", kind: "Subcontractor", contract: "MEP package", payments: 480000, debt: 140000, progress: 57, status: "active" }
    ],
    contractorContracts: [],
    contractorWorks: [],
    contractorPayments: [],
    contractorDeductions: [],
    accounting: [
      { id: "j1", tenantId: "c1", entry: "June payroll accrual", account: "Salaries", debit: 412000, credit: 412000, project: "HQ", status: "approved" },
      { id: "j2", tenantId: "c1", entry: "Materials purchase", account: "Expenses", debit: 88000, credit: 88000, project: "Capital Tower", status: "pending" }
    ],
    documents: [
      { id: "d1", tenantId: "c1", title: "Capital Tower Contract", type: "Contract", linkedTo: "Capital Tower", owner: "Legal", fileName: "capital-contract.pdf", status: "active" },
      { id: "d2", tenantId: "c1", title: "Employee IDs", type: "PDF", linkedTo: "Employees", owner: "HR", fileName: "ids.xlsx", status: "pending" }
    ],
    siteReports: [],
    siteReportImages: []
  }
};

Object.keys(seedState.data).forEach((collection) => {
  seedState.data[collection] = [];
});

let state = loadState();
let firebaseDiagnostics = window.constructoCloud?.initializationStatus?.() || {
  configured: false,
  initialized: false,
  auth: "disconnected",
  firestore: "disconnected",
  realtimeDatabase: "disconnected",
  storage: "disconnected",
  functions: "disconnected",
  localOnly: true,
  reason: "Firebase service is unavailable.",
  details: [],
  checkedAt: null
};
const initialAuthParams = new URLSearchParams(location.search);
let passwordResetCode = initialAuthParams.get("oobCode") || "";
let googleLinkEmail = "";
let googleRedirectChecked = false;
if (initialAuthParams.get("mode") === "resetPassword" && passwordResetCode) {
  state.authView = "confirmReset";
}
let searchText = "";
let inventoryView = "items";
let inventoryFilters = { search: "", warehouseId: "", category: "" };
let quotationFilters = { projectId: "", purchaseRequest: "" };
let quotationAnalysisBusy = false;
let surveyView = "company";
let surveyFilters = { search: "", projectId: "", contractorId: "", itemName: "", workType: "", from: "", to: "", approvalStatus: "", unit: "", threshold: 15 };
let marketplaceFilters = { search: "", category: "", city: "", status: "" };
let approvalExecutionActive = false;
let approvalFilters = { status: "pending", action: "", user: "", search: "" };
let documentFilters = { search: "", type: "", sort: "newest" };
let analyticsFilters = {
  companyId: "",
  projectId: "",
  department: "all",
  period: "month",
  from: "",
  to: ""
};
let analyticsAiResult = "";
let analyticsAiBusy = false;
let assistantWidgetOpen = false;
let authJoinType = "company";
let assistantAttachment = null;
let modal = null;
let toastTimer = null;
let loginIntroCompleted =
  !new URLSearchParams(location.search).has("intro") &&
  !(initialAuthParams.get("mode") === "resetPassword" && passwordResetCode) &&
  sessionStorage.getItem("constructo-login-intro-seen") === "1";
let contractorFilters = {
  search: "",
  from: "",
  to: "",
  project: "",
  billingType: ""
};
let projectExpenseFilters = { search: "", from: "", to: "", category: "", paymentMethod: "" };
let projectPlanFilters = { search: "", type: "" };
let revenuePaymentFilter = "";
let auditFilters = { user: "", action: "", page: "", from: "", to: "" };
let deletedFilters = { search: "", type: "" };
let activeChatId = "";
let stopChatSubscription = null;
let stopCompanySubscriptions = [];
let realtimeRenderTimer = null;
let firebaseSyncState = { status: "idle", fromCache: false, error: "" };
let previousUnreadMessages = 0;
let knownIncomingMessageIds = new Set();
let messageNotificationQueue = [];
let activeMessageNotification = null;
let messageNotificationTimer = null;
let messageNotificationAudioContext = null;
let loginSuccessAudio = null;
let loginSuccessSoundPending = false;
let customSoundAudio = null;
let reminderSoundTimer = null;
let audioInteractionUnlocked = false;
let playedExpiryAlertForSession = false;

const soundLibrary = {
  default: { ar: "الصوت الافتراضي", en: "Default sound", type: "default" },
  istighfar: { ar: "استغفار", en: "Istighfar", type: "speech", arText: "أستغفر الله العظيم وأتوب إليه", enText: "I seek forgiveness from God" },
  salawat: { ar: "الصلاة على النبي ﷺ", en: "Blessings upon the Prophet", type: "speech", arText: "اللهم صل وسلم على نبينا محمد", enText: "Peace and blessings be upon Prophet Muhammad" },
  adhkar: { ar: "أذكار قصيرة", en: "Short remembrance", type: "speech", arText: "سبحان الله والحمد لله ولا إله إلا الله والله أكبر", enText: "Glory be to God, and praise be to God" },
  administrative: { ar: "تنبيه إداري", en: "Administrative alert", type: "tone", frequencies: [520, 660, 520] },
  bell: { ar: "جرس تنبيه", en: "Alert bell", type: "tone", frequencies: [784, 1046] }
};

function soundSettings() {
  state.settings.soundSettings ||= structuredClone(seedState.settings.soundSettings);
  return state.settings.soundSettings;
}

function soundUserKey() {
  return String(state.session?.uid || state.session?.id || state.session?.email || "anonymous");
}

function effectiveSoundSettings() {
  const settings = soundSettings();
  const override = settings.userOverrides?.[soundUserKey()] || {};
  return {
    ...settings,
    volume: Number(override.volume ?? settings.volume ?? 0.7),
    login: { ...settings.login, enabled: override.loginEnabled ?? settings.login.enabled },
    logout: { ...settings.logout, enabled: override.logoutEnabled ?? settings.logout.enabled },
    reminder: { ...settings.reminder, enabled: override.reminderEnabled ?? settings.reminder.enabled },
    events: { ...settings.events, ...(override.events || {}) }
  };
}

function canManageGeneralSounds() {
  return ["masterAdmin", "companyOwner"].includes(currentRole());
}

function playTone(frequencies = [784], volume = 0.7) {
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) return Promise.resolve(false);
  messageNotificationAudioContext ||= new AudioContextClass();
  const context = messageNotificationAudioContext;
  if (context.state === "suspended") context.resume().catch(() => {});
  const start = context.currentTime;
  const gain = context.createGain();
  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.exponentialRampToValueAtTime(Math.max(0.001, Number(volume) * 0.12), start + 0.025);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.65);
  gain.connect(context.destination);
  frequencies.forEach((frequency, index) => {
    const oscillator = context.createOscillator();
    oscillator.type = "sine";
    oscillator.frequency.value = frequency;
    oscillator.connect(gain);
    oscillator.start(start + index * 0.14);
    oscillator.stop(start + 0.62);
  });
  return Promise.resolve(true);
}

function speakLibrarySound(item, volume) {
  if (!window.speechSynthesis || !window.SpeechSynthesisUtterance) return playTone([660, 880], volume);
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(state.lang === "ar" ? item.arText : item.enText);
  utterance.lang = state.lang === "ar" ? "ar-SA" : "en-US";
  utterance.volume = Math.max(0, Math.min(1, volume));
  utterance.rate = 0.9;
  window.speechSynthesis.speak(utterance);
  return Promise.resolve(true);
}

async function playConfiguredSound(kind, { test = false } = {}) {
  const settings = effectiveSoundSettings();
  const config = settings[kind] || { enabled: true, source: "bell" };
  if (!test && !config.enabled) return false;
  if (!audioInteractionUnlocked && !test) return false;
  const volume = Math.max(0, Math.min(1, Number(settings.volume || 0.7)));
  try {
    if (config.source === "custom" && config.dataUrl) {
      customSoundAudio?.pause();
      customSoundAudio = new Audio(config.dataUrl);
      customSoundAudio.volume = volume;
      await customSoundAudio.play();
      return true;
    }
    if (kind === "login" && config.source === "default") {
      const audio = getLoginSuccessAudio();
      audio.volume = volume;
      audio.currentTime = 0;
      await audio.play();
      return true;
    }
    const item = soundLibrary[config.source] || soundLibrary.bell;
    return item.type === "speech"
      ? speakLibrarySound(item, volume)
      : playTone(item.frequencies || [784], volume);
  } catch (error) {
    console.debug(`[Sound] ${kind} playback was blocked.`, error);
    return false;
  }
}

function playEventSound(eventName) {
  const settings = effectiveSoundSettings();
  if (!settings.events?.[eventName]) return;
  const source = eventName === "message" ? "bell" : "administrative";
  const config = { ...settings.reminder, enabled: true, source, dataUrl: "" };
  const original = settings.reminder;
  settings.reminder = config;
  const item = soundLibrary[source];
  if (audioInteractionUnlocked) {
    if (item.type === "tone") playTone(item.frequencies, settings.volume);
  }
  settings.reminder = original;
}

function scheduleSoundReminder() {
  window.clearTimeout(reminderSoundTimer);
  reminderSoundTimer = null;
  if (!state.session) return;
  const reminder = effectiveSoundSettings().reminder;
  if (!reminder.enabled) return;
  const minutes = Number(reminder.interval === "custom" ? reminder.customMinutes : reminder.interval);
  if (!Number.isFinite(minutes) || minutes <= 0) return;
  reminderSoundTimer = window.setTimeout(async () => {
    await playConfiguredSound("reminder");
    showToast(state.lang === "ar" ? "حان موعد التذكير الصوتي" : "Audio reminder");
    scheduleSoundReminder();
  }, minutes * 60 * 1000);
}

function unlockApplicationAudio() {
  audioInteractionUnlocked = true;
  retryPendingLoginSound();
  scheduleSoundReminder();
}

function updateSoundPreference(path, value) {
  const settings = soundSettings();
  if (canManageGeneralSounds()) {
    if (path[0] === "events") settings.events[path[1]] = value;
    else if (path.length === 1) settings[path[0]] = value;
    else settings[path[0]][path[1]] = value;
  } else {
    settings.userOverrides ||= {};
    const override = settings.userOverrides[soundUserKey()] ||= { events: {} };
    if (path[0] === "events") override.events[path[1]] = value;
    else if (path[1] === "enabled") override[`${path[0]}Enabled`] = value;
    else if (path[0] === "volume") override.volume = value;
  }
  persist();
  scheduleSoundReminder();
}

async function saveCustomSound(kind, file) {
  if (!canManageGeneralSounds() || !file) return;
  const extension = String(file.name || "").split(".").pop()?.toLowerCase() || "";
  const supportedExtensions = new Set(["mp3", "wav", "mpeg", "m4a", "aac", "ogg", "oga", "opus", "webm", "flac"]);
  const isAudioMime = String(file.type || "").toLowerCase().startsWith("audio/");
  if (!isAudioMime && !supportedExtensions.has(extension)) {
    showToast(state.lang === "ar"
      ? "اختر ملفًا صوتيًا بصيغة MP3 أو WAV أو MPEG أو M4A أو AAC أو OGG."
      : "Choose an MP3, WAV, MPEG, M4A, AAC, or OGG audio file.");
    return;
  }
  if (file.size > 1024 * 1024) {
    showToast(state.lang === "ar" ? "حجم الصوت يجب ألا يتجاوز 1 ميجابايت لضمان حفظ النسخة الاحتياطية." : "The audio file must not exceed 1 MB so backups remain reliable.");
    return;
  }
  try {
    const dataUrl = await new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result || ""));
      reader.onerror = () => reject(reader.error || new Error("AUDIO_READ_FAILED"));
      reader.readAsDataURL(file);
    });
    Object.assign(soundSettings()[kind], {
      source: "custom",
      dataUrl,
      fileName: file.name
    });
    persist();
    showToast(state.lang === "ar" ? "تم حفظ الصوت المخصص" : "Custom sound saved");
    render();
  } catch (error) {
    console.error("[Sound] Could not save custom audio.", error);
    showToast(error.message || (state.lang === "ar" ? "تعذر حفظ ملف الصوت." : "Could not save the audio file."));
  }
}

function resetCustomSound(kind) {
  if (!canManageGeneralSounds()) return;
  const defaults = seedState.settings.soundSettings[kind];
  soundSettings()[kind] = structuredClone(defaults);
  persist();
  scheduleSoundReminder();
  showToast(state.lang === "ar" ? "تمت استعادة الصوت الافتراضي" : "Default sound restored");
  render();
}

function getLoginSuccessAudio() {
  if (!loginSuccessAudio) {
    loginSuccessAudio = new Audio("assets/login-success.mpeg?v=20260609-1040");
    loginSuccessAudio.preload = "auto";
  }
  return loginSuccessAudio;
}

function primeLoginSuccessSound() {
  const audio = getLoginSuccessAudio();
  audio.pause();
  audio.currentTime = 0;
  audio.muted = true;
  audio.loop = true;
  audio.play().catch((error) => console.debug("[Login audio] Waiting for a trusted user interaction.", error));
}

function stopLoginSuccessSound() {
  loginSuccessSoundPending = false;
  if (!loginSuccessAudio) return;
  loginSuccessAudio.pause();
  loginSuccessAudio.currentTime = 0;
  loginSuccessAudio.muted = false;
  loginSuccessAudio.loop = false;
}

function playLoginSuccessSound() {
  scheduleSoundReminder();
  playConfiguredSound("login")
    .then((played) => {
      if (!played) loginSuccessSoundPending = true;
      else {
        loginSuccessSoundPending = false;
      }
    })
    .catch((error) => {
      loginSuccessSoundPending = true;
      console.debug("[Login audio] Playback is pending until the next user interaction.", error);
    });
}

function retryPendingLoginSound() {
  if (!loginSuccessSoundPending || !state.session) return;
  playLoginSuccessSound();
}

function loadState() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return structuredClone(seedState);
  try {
    return normalizeState(JSON.parse(raw));
  } catch {
    return structuredClone(seedState);
  }
}

function normalizeState(saved) {
  const base = structuredClone(seedState);
  const merged = {
    ...base,
    ...saved,
    settings: { ...base.settings, ...(saved.settings || {}) },
    data: { ...base.data, ...(saved.data || {}) }
  };
  merged.settings.soundSettings = {
    ...base.settings.soundSettings,
    ...(saved.settings?.soundSettings || {}),
    login: { ...base.settings.soundSettings.login, ...(saved.settings?.soundSettings?.login || {}) },
    logout: { ...base.settings.soundSettings.logout, ...(saved.settings?.soundSettings?.logout || {}) },
    reminder: { ...base.settings.soundSettings.reminder, ...(saved.settings?.soundSettings?.reminder || {}) },
    events: { ...base.settings.soundSettings.events, ...(saved.settings?.soundSettings?.events || {}) },
    userOverrides: { ...(saved.settings?.soundSettings?.userOverrides || {}) }
  };
  if (!Array.isArray(merged.securityLog)) merged.securityLog = [];
  if (!merged.aiChat || typeof merged.aiChat !== "object") merged.aiChat = {};
  merged.securityBusy = false;

  ["attendance", "deductions", "bonuses", "overtime"].forEach((collection) => {
    if (!Array.isArray(merged.data[collection])) merged.data[collection] = [];
  });
  ["custodyAccounts", "custodyTransactions"].forEach((collection) => {
    if (!Array.isArray(merged.data[collection])) merged.data[collection] = [];
  });
  ["contractorContracts", "contractorWorks", "contractorPayments", "contractorDeductions"].forEach((collection) => {
    if (!Array.isArray(merged.data[collection])) merged.data[collection] = [];
  });
  ["extracts", "revenues", "siteReportImages", "fixedAssets", "warehouses", "inventoryReceipts", "inventoryIssues", "inventoryCounts", "employeeDocuments", "employeePerformance", "employeeViolations", "supplierQuotations", "quotationItems", "purchaseOrders", "companySurveys", "contractorSurveys", "approvalRequests", "projectPlans"].forEach((collection) => {
    if (!Array.isArray(merged.data[collection])) merged.data[collection] = [];
  });

  const employees = merged.data.employees || [];
  if (!Array.isArray(merged.data.joinRequests)) merged.data.joinRequests = [];
  if (!Array.isArray(merged.data.companyMessages)) merged.data.companyMessages = [];
  if (!Array.isArray(merged.data.chats)) merged.data.chats = [];
  if (!Array.isArray(merged.data.chatMessages)) merged.data.chatMessages = [];
  const defaultFeatures = Object.fromEntries(featureCatalog.map(([id]) => [id, true]));
  (merged.data.companies || []).forEach((company) => {
    company.companyId ||= company.id;
    company.status ||= "active";
    company.features = { ...defaultFeatures, ...(company.features || {}) };
    company.plan ||= "Starter";
  });
  (merged.data.users || []).forEach((user) => {
    user.companyId ||= user.tenantId;
    user.status ||= "active";
    user.role = normalizeAppRole(user.role);
    user.permissions = normalizePermissions(user.permissions, user.role);
    user.approvalSettings = normalizeApprovalSettings(user.approvalSettings, user.role);
  });
  const globalCollections = new Set(["companies", "users", "joinRequests", "companyMessages"]);
  Object.entries(merged.data).forEach(([collection, records]) => {
    if (!Array.isArray(records)) return;
    records.forEach((record) => {
      if (!globalCollections.has(collection)) {
        record.companyId ||= record.tenantId;
        record.tenantId ||= record.companyId;
      }
      record.isDeleted = record.isDeleted === true || Boolean(record.deletedAt);
    });
  });
  employees.forEach((employee, index) => {
    employee.employeeNumber ||= `EMP-${String(index + 1).padStart(4, "0")}`;
    employee.hireDate ||= "2026-01-01";
    employee.imageUrl ||= "";
    employee.status ||= recordIsDeleted(employee) ? "resigned" : "active";
    employee.residencyStartDate ||= "";
    employee.residencyEndDate ||= "";
    employee.residencyNotes ||= "";
  });

  const employeeIdByName = new Map(employees.map((employee) => [employee.name, employee.id]));
  (merged.data.payroll || []).forEach((item) => {
    item.employeeId ||= employeeIdByName.get(item.employee);
    item.month ||= currentMonthKey();
    item.baseSalary ||= employees.find((employee) => employee.id === item.employeeId)?.salary || 0;
    item.bonuses = Number(item.bonuses || 0) + Number(item.overtime || 0);
    if (Number(item.deductions || 0) > 0 && !merged.data.deductions.some((record) => record.id === `migrated-ded-${item.id}`)) {
      merged.data.deductions.push({
        id: `migrated-ded-${item.id}`,
        tenantId: item.tenantId,
        employeeId: item.employeeId,
        date: `${item.month}-01`,
        amount: Number(item.deductions),
        reason: "Other",
        notes: "Migrated from previous payroll data"
      });
    }
    if (Number(item.advances || 0) > 0 && !merged.data.advances.some((record) => record.id === `migrated-adv-${item.id}`)) {
      merged.data.advances.push({
        id: `migrated-adv-${item.id}`,
        tenantId: item.tenantId,
        employeeId: item.employeeId,
        date: `${item.month}-01`,
        amount: Number(item.advances),
        reason: "Advance",
        notes: "Migrated from previous payroll data"
      });
    }
  });
  (merged.data.advances || []).forEach((item) => {
    item.employeeId ||= employeeIdByName.get(item.employee);
    item.date ||= item.dateIssued || todayKey();
    item.amount = Number(item.amount ?? item.value ?? 0);
    item.reason ||= item.type || "Advance";
  });
  const projectIdByName = new Map((merged.data.projects || []).map((project) => [project.name, project.id]));
  employees.forEach((employee) => {
    employee.projectId ||= projectIdByName.get(employee.project) || "";
    employee.project ||= (merged.data.projects || []).find((project) => project.id === employee.projectId)?.name || employee.project || "";
  });
  (merged.data.expenses || []).forEach((item) => {
    item.projectId ||= projectIdByName.get(item.project) || "";
    item.project ||= (merged.data.projects || []).find((project) => project.id === item.projectId)?.name || item.project || "";
    item.paymentMethod ||= "Cash";
  });
  (merged.data.partners || []).forEach((item) => {
    item.projectId ||= projectIdByName.get(item.project) || "";
    item.project ||= (merged.data.projects || []).find((project) => project.id === item.projectId)?.name || item.project || "";
  });
  (merged.data.contractorWorks || []).forEach((item) => {
    item.projectId ||= projectIdByName.get(item.project) || "";
    item.project ||= (merged.data.projects || []).find((project) => project.id === item.projectId)?.name || item.project || "";
  });
  hydrateSiteReportImages(merged.data);
  return merged;
}

function hydrateSiteReportImages(data) {
  const cloudImages = data.siteReportImages || [];
  if (!cloudImages.length) return;
  (data.siteReports || []).forEach((report) => {
    const images = cloudImages.filter((image) => image.reportId === report.id && !recordIsDeleted(image))
      .sort((a, b) => Number(a.sortOrder || 0) - Number(b.sortOrder || 0));
    if (images.length) report.images = images;
  });
  data.siteReportImages = [];
}

function allActiveSiteReportImages() {
  return tenantRecords("siteReports")
    .flatMap((report) => (report.images || []).map((image, index) => ({
      ...image,
      id: image.id || crypto.randomUUID(),
      reportId: report.id,
      sortOrder: index,
      tenantId: tenantId(),
      companyId: tenantId()
    })));
}

function persist() {
  const serialized = serializePersistentState();
  storeCompactBrowserState(serialized);
  queueIndexedDbStateSave(serialized);
  queueDesktopStateSave(serialized);
}

let desktopSaveQueue = Promise.resolve();
let indexedDbSaveQueue = Promise.resolve();
const INDEXED_DB_NAME = "constructo-ai-erp";
const INDEXED_DB_STORE = "application-state";

function storeCompactBrowserState(serialized) {
  try {
    if (serialized.length > 3.5 * 1024 * 1024) {
      localStorage.removeItem(STORAGE_KEY);
      return false;
    }
    localStorage.setItem(STORAGE_KEY, serialized);
    return true;
  } catch (error) {
    localStorage.removeItem(STORAGE_KEY);
    console.warn("[Storage] Local Storage capacity reached; IndexedDB storage remains active.", error);
    return false;
  }
}

function openStateDatabase() {
  return new Promise((resolve, reject) => {
    if (!window.indexedDB) {
      reject(new Error("IndexedDB is unavailable."));
      return;
    }
    const request = indexedDB.open(INDEXED_DB_NAME, 1);
    request.onupgradeneeded = () => {
      const database = request.result;
      if (!database.objectStoreNames.contains(INDEXED_DB_STORE)) database.createObjectStore(INDEXED_DB_STORE);
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error || new Error("IndexedDB could not be opened."));
  });
}

async function putIndexedDbValue(key, value) {
  const database = await openStateDatabase();
  try {
    await new Promise((resolve, reject) => {
      const transaction = database.transaction(INDEXED_DB_STORE, "readwrite");
      transaction.objectStore(INDEXED_DB_STORE).put(value, key);
      transaction.oncomplete = resolve;
      transaction.onerror = () => reject(transaction.error || new Error("IndexedDB save failed."));
    });
  } finally {
    database.close();
  }
}

function queueIndexedDbStateSave(serialized = serializePersistentState()) {
  indexedDbSaveQueue = indexedDbSaveQueue
    .catch(() => {})
    .then(async () => {
      await putIndexedDbValue(STORAGE_KEY, serialized);
    })
    .catch((error) => console.error("[Storage] Could not save application data to IndexedDB.", error));
}

async function restoreIndexedDbState() {
  try {
    const database = await openStateDatabase();
    const serialized = await new Promise((resolve, reject) => {
      const transaction = database.transaction(INDEXED_DB_STORE, "readonly");
      const request = transaction.objectStore(INDEXED_DB_STORE).get(STORAGE_KEY);
      request.onsuccess = () => resolve(request.result || "");
      request.onerror = () => reject(request.error || new Error("IndexedDB read failed."));
    });
    database.close();
    if (!serialized) return;
    const saved = JSON.parse(serialized);
    if (stateDataScore(saved) >= stateDataScore(state)) state = normalizeState(saved);
  } catch (error) {
    console.warn("[Storage] IndexedDB restore was unavailable.", error);
  }
}

function isDesktopStorageAvailable() {
  return location.protocol === "http:" && ["127.0.0.1", "localhost"].includes(location.hostname);
}

function isCloudDataMode() {
  return Boolean(window.constructoCloud?.enabled && state.session?.cloud);
}

function cloudPreferenceSnapshot() {
  return {
    ...structuredClone(seedState),
    lang: state.lang,
    currentTenantId: state.currentTenantId,
    activeModule: state.activeModule,
    pages: structuredClone(state.pages || {}),
    settings: structuredClone(state.settings || {}),
    data: emptyDataShape(),
    audit: [],
    aiChat: {},
    securityLog: [],
    session: null,
    authNotice: "",
    authView: "login",
    securityBusy: false,
    cloudDataMode: true,
    lastCloudUser: state.session?.email || "",
    lastCloudCompanyId: state.session?.companyId || ""
  };
}

function serializePersistentState() {
  const snapshot = isCloudDataMode() ? cloudPreferenceSnapshot() : structuredClone(state);
  snapshot.session = null;
  snapshot.authNotice = "";
  snapshot.authView = "login";
  snapshot.securityBusy = false;
  return JSON.stringify(snapshot);
}

function queueDesktopStateSave(serialized = serializePersistentState()) {
  if (!isDesktopStorageAvailable() || window.constructoCloud?.enabled) return;
  desktopSaveQueue = desktopSaveQueue
    .catch(() => {})
    .then(async () => {
      const response = await fetch(DESKTOP_STATE_URL, {
        method: "PUT",
        headers: { "Content-Type": "application/json; charset=utf-8" },
        body: serialized,
        cache: "no-store"
      });
      if (!response.ok) throw new Error(`Desktop storage failed: ${response.status}`);
    })
    .catch((error) => console.error("[Storage] Could not save the desktop data file.", error));
}

async function restoreDesktopState() {
  if (!isDesktopStorageAvailable() || window.constructoCloud?.enabled) return;
  try {
    const response = await fetch(DESKTOP_STATE_URL, { cache: "no-store" });
    if (response.status === 404) {
      const alternateState = await loadAlternateOriginState();
      if (alternateState && stateDataScore(alternateState) > stateDataScore(state)) {
        state = normalizeState(alternateState);
        state.session = null;
        state.authView = "login";
        state.authNotice = "";
        storeCompactBrowserState(JSON.stringify(state));
      }
      queueDesktopStateSave();
      return;
    }
    if (!response.ok) throw new Error(`Desktop storage failed: ${response.status}`);
    const saved = await response.json();
    if (!saved?.data || typeof saved.data !== "object") throw new Error("Desktop data file is invalid.");
    const requestedAuthView = state.authView;
    state = normalizeState(saved);
    state.session = null;
    state.authView = requestedAuthView === "confirmReset" ? requestedAuthView : "login";
    state.authNotice = "";
    storeCompactBrowserState(JSON.stringify(state));
  } catch (error) {
    console.error("[Storage] Could not restore the desktop data file.", error);
  }
}

function stateDataScore(candidate) {
  if (!candidate?.data || typeof candidate.data !== "object") return 0;
  return Object.values(candidate.data).reduce((total, records) => {
    return total + (Array.isArray(records) ? records.length : 0);
  }, 0);
}

function loadAlternateOriginState() {
  const alternateHost = location.hostname === "127.0.0.1" ? "localhost" : "127.0.0.1";
  const alternateOrigin = `${location.protocol}//${alternateHost}${location.port ? `:${location.port}` : ""}`;
  if (alternateOrigin === location.origin) return Promise.resolve(null);
  return new Promise((resolve) => {
    const iframe = document.createElement("iframe");
    iframe.hidden = true;
    const timeout = window.setTimeout(() => {
      window.removeEventListener("message", handleMessage);
      iframe.remove();
      resolve(null);
    }, 1800);
    const handleMessage = (event) => {
      if (event.origin !== alternateOrigin || event.data?.type !== "constructo-state-bridge") return;
      window.clearTimeout(timeout);
      window.removeEventListener("message", handleMessage);
      iframe.remove();
      try {
        resolve(event.data.payload ? JSON.parse(event.data.payload) : null);
      } catch {
        resolve(null);
      }
    };
    window.addEventListener("message", handleMessage);
    iframe.src = `${alternateOrigin}/?constructoStateBridge=${encodeURIComponent(location.origin)}`;
    document.body.appendChild(iframe);
  });
}

function flushDesktopState() {
  if (!isDesktopStorageAvailable() || window.constructoCloud?.enabled || !navigator.sendBeacon) return;
  const payload = new Blob([serializePersistentState()], { type: "application/json; charset=utf-8" });
  navigator.sendBeacon(DESKTOP_STATE_URL, payload);
}

function t(key) {
  const runtimeTranslations = {
    ar: {
      deletedItems: "\u0627\u0644\u0645\u062d\u0630\u0648\u0641\u0627\u062a",
      operationLog: "\u0633\u062c\u0644 \u0627\u0644\u0639\u0645\u0644\u064a\u0627\u062a",
      permanentDelete: "\u062d\u0630\u0641 \u0646\u0647\u0627\u0626\u064a",
      entityType: "\u0646\u0648\u0639 \u0627\u0644\u0639\u0646\u0635\u0631",
      deletedBy: "\u062d\u0630\u0641 \u0628\u0648\u0627\u0633\u0637\u0629",
      deletedDate: "\u062a\u0627\u0631\u064a\u062e \u0627\u0644\u062d\u0630\u0641",
      filterUser: "\u062d\u0633\u0628 \u0627\u0644\u0645\u0633\u062a\u062e\u062f\u0645",
      filterAction: "\u062d\u0633\u0628 \u0627\u0644\u0639\u0645\u0644\u064a\u0629",
      filterPage: "\u062d\u0633\u0628 \u0627\u0644\u0635\u0641\u062d\u0629",
      dateFrom: "\u0645\u0646 \u062a\u0627\u0631\u064a\u062e",
      dateTo: "\u0625\u0644\u0649 \u062a\u0627\u0631\u064a\u062e",
      all: "\u0627\u0644\u0643\u0644",
      permanentlyDeleted: "\u062d\u0630\u0641 \u0646\u0647\u0627\u0626\u064a",
      logout: "\u062a\u0633\u062c\u064a\u0644 \u062e\u0631\u0648\u062c"
    },
    en: {
      deletedItems: "Deleted items",
      operationLog: "Operation log",
      permanentDelete: "Delete permanently",
      entityType: "Entity type",
      deletedBy: "Deleted by",
      deletedDate: "Deleted date",
      filterUser: "Filter by user",
      filterAction: "Filter by action",
      filterPage: "Filter by page",
      dateFrom: "From date",
      dateTo: "To date",
      all: "All",
      permanentlyDeleted: "Permanently deleted",
      logout: "Logout"
    }
  };
  return translations[state.lang][key] || runtimeTranslations[state.lang]?.[key] || key;
}

function firebaseConnectionMessage() {
  const diagnostic = window.constructoCloud?.initializationStatus?.() || firebaseDiagnostics;
  if (diagnostic.initialized) return "";
  return state.lang === "ar"
    ? "كل مشروع عظيم يبدأ بخطوة، ابدأ اليوم وابنِ نجاحك."
    : "Every great project starts with one step. Start today and build your success.";
}

function tenantId() {
  return state.currentTenantId;
}

function recordIsDeleted(record) {
  return Boolean(record && (record.isDeleted === true || record.deletedAt));
}

function tenantRecords(collection, includeDeleted = false) {
  const items = state.data[collection] || [];
  if (collection === "companies") return includeDeleted ? items : items.filter((item) => !recordIsDeleted(item));
  return items.filter((item) => (item.companyId || item.tenantId) === tenantId() && (includeDeleted || !recordIsDeleted(item)));
}

function marketplaceDirectoryRecords(collection, includeDeleted = false) {
  return (state.data[collection] || []).filter((item) => includeDeleted || !recordIsDeleted(item));
}

function money(value) {
  return Number(value || 0).toLocaleString(state.lang === "ar" ? "ar-EG" : "en-US");
}

function nowText() {
  return new Date().toLocaleString(state.lang === "ar" ? "ar-EG" : "en-US");
}

function todayKey() {
  const date = new Date();
  const offset = date.getTimezoneOffset();
  return new Date(date.getTime() - offset * 60000).toISOString().slice(0, 10);
}

function currentMonthKey() {
  return todayKey().slice(0, 7);
}

function nextEmployeeNumber() {
  const numbers = tenantRecords("employees", true)
    .map((employee) => Number(String(employee.employeeNumber || "").replace(/\D/g, "")))
    .filter(Number.isFinite);
  return `EMP-${String(Math.max(0, ...numbers) + 1).padStart(4, "0")}`;
}

function stampRecord(record, action) {
  if (!record || typeof record !== "object") return record;
  const actor = currentActor();
  const timestamp = new Date().toISOString();
  if (action === "created") {
    record.isDeleted = false;
    record.createdByUserId ||= actor.id;
    record.createdByUserName ||= actor.name;
    record.createdByRole ||= actor.role;
    record.createdBy = actor.id;
    record.createdAt ||= timestamp;
  }
  if (["updated", "deleted", "restored"].includes(action)) {
    record.updatedByUserId = actor.id;
    record.updatedByUserName = actor.name;
    record.updatedBy = actor.id;
    record.updatedAt = timestamp;
  }
  return record;
}

function auditSnapshot(record) {
  if (!record || typeof record !== "object") return record ?? null;
  try {
    return JSON.parse(JSON.stringify(record, (key, value) => {
      if (["passwordHash", "temporaryPassword", "dataUrl", "images", "fileData"].includes(key)) return undefined;
      if (typeof value === "string" && value.length > 3000) return `${value.slice(0, 3000)}...`;
      return value;
    }));
  } catch {
    return { id: record.id, name: record.name || record.title || record.email || "" };
  }
}

function audit(action, collection, record, options = {}) {
  const actor = currentActor();
  const timestamp = new Date().toISOString();
  stampRecord(record, action);
  const entityName = record?.name || record?.title || record?.employeeName || record?.employee || record?.email || record?.entry || collection;
  const entry = {
    id: crypto.randomUUID(),
    tenantId: record?.companyId || record?.tenantId || tenantId(),
    companyId: record?.companyId || record?.tenantId || tenantId(),
    action,
    collection,
    page: collection,
    recordId: record?.id,
    recordName: entityName,
    entityType: collection,
    entityId: record?.id || null,
    entityName,
    details: record?.description || record?.notes || record?.email || record?.name || "",
    userId: actor.id,
    userName: actor.name,
    userRole: actor.role,
    user: actor.email,
    device: navigator.userAgent,
    at: timestamp,
    timestamp,
    createdAt: timestamp,
    oldData: options.oldData === undefined ? null : auditSnapshot(options.oldData),
    newData: options.newData === undefined ? auditSnapshot(record) : auditSnapshot(options.newData)
  };
  state.audit.unshift(entry);
  if (!options.skipCloud && window.constructoCloud?.enabled && entry.companyId) {
    constructoCloud.saveAuditLog(entry.companyId, entry)
      .catch((error) => console.error("Audit sync failed", error));
  }
  if (!["auth", "users", "messages", "companies", "joinRequests", "companyMessages"].includes(collection) && !["exported", "login", "logout", "permanentlyDeleted"].includes(action)) {
    syncCompanyRecord(collection, record);
  }
}

function syncCompanyRecord(collection, record) {
  const companyId = record?.companyId || record?.tenantId || tenantId();
  if (!window.constructoCloud?.enabled || !companyId || companyId === "master" || !record?.id) return;
  const deletionMetadata = {
    deletedBy: record.deletedBy || "",
    deletedByUserId: record.deletedByUserId || "",
    deletedByUserName: record.deletedByUserName || "",
    deletedByRole: record.deletedByRole || "",
    deleteSourcePage: record.deleteSourcePage || moduleIdForCollection(collection),
    statusBeforeDelete: record.statusBeforeDelete || ""
  };
  const operation = recordIsDeleted(record)
    ? constructoCloud.archiveCompanyRecord(companyId, collection, record.id, record.deletedAt, deletionMetadata)
    : constructoCloud.saveCompanyRecord(companyId, collection, record);
  operation.catch((error) => console.error("Cloud sync failed", collection, record.id, error));
}

function showToast(message) {
  clearTimeout(toastTimer);
  const existing = document.querySelector(".toast");
  if (existing) existing.remove();
  const node = document.createElement("div");
  const errorLike = /(تعذر|فشل|خطأ|غير صالح|غير صحيح|غير كاف|يجب|لا يمكن|اختر|unauthorized|failed|error|invalid|insufficient|must|cannot|could not|choose)/i.test(String(message));
  const showSuccessAnimation = animationsAllowed() && !errorLike;
  node.className = `toast ${showSuccessAnimation ? "has-success-animation" : ""}`;
  if (showSuccessAnimation) {
    node.innerHTML = `<img src="assets/animations/success-helmet.svg" alt="" /><span>${escapeHtml(message)}</span>`;
  } else {
    node.textContent = message;
  }
  document.body.appendChild(node);
  toastTimer = setTimeout(() => node.remove(), 2400);
}

function animationsAllowed() {
  if (state.settings.animationsEnabled === false) return false;
  if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return false;
  const memory = Number(navigator.deviceMemory || 8);
  const processors = Number(navigator.hardwareConcurrency || 8);
  return memory > 2 && processors > 2;
}

function emptyState(message = t("noData")) {
  return `
    <div class="construction-empty-state">
      <img class="construction-animation" src="assets/animations/empty-excavator.svg" alt="" />
      <p>${escapeHtml(message)}</p>
    </div>
  `;
}

async function hashPassword(value) {
  if (!window.crypto?.subtle) return btoa(unescape(encodeURIComponent(value)));
  const bytes = new TextEncoder().encode(value);
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(digest)).map((byte) => byte.toString(16).padStart(2, "0")).join("");
}

function bytesToHex(bytes) {
  return Array.from(bytes).map((byte) => byte.toString(16).padStart(2, "0")).join("");
}

async function createDeletionPasswordVerifier(password) {
  if (!window.crypto?.subtle) return `sha256$${await hashPassword(password)}`;
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(password),
    "PBKDF2",
    false,
    ["deriveBits"]
  );
  const iterations = 150000;
  const bits = await crypto.subtle.deriveBits(
    { name: "PBKDF2", hash: "SHA-256", salt, iterations },
    key,
    256
  );
  return `pbkdf2$${iterations}$${bytesToHex(salt)}$${bytesToHex(new Uint8Array(bits))}`;
}

async function matchesDeletionPassword(password, verifier) {
  if (!verifier) return false;
  if (verifier.startsWith("sha256$")) return await hashPassword(password) === verifier.slice(7);
  if (!verifier.startsWith("pbkdf2$") || !window.crypto?.subtle) {
    return await hashPassword(password) === verifier;
  }
  const [, iterationsText, saltHex, expected] = verifier.split("$");
  const salt = new Uint8Array(saltHex.match(/.{1,2}/g).map((value) => parseInt(value, 16)));
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(password),
    "PBKDF2",
    false,
    ["deriveBits"]
  );
  const bits = await crypto.subtle.deriveBits(
    { name: "PBKDF2", hash: "SHA-256", salt, iterations: Number(iterationsText) },
    key,
    256
  );
  return bytesToHex(new Uint8Array(bits)) === expected;
}

function hasSecurityAccess() {
  return ["masterAdmin", "companyOwner"].includes(currentRole());
}

function requireSecurityAccess(operation) {
  if (state.session && hasSecurityAccess() && state.session.status !== "suspended") return true;
  logSensitiveOperation(operation, "failed");
  showToast(t("unauthorized"));
  return false;
}

function logSensitiveOperation(operation, status) {
  state.securityLog ||= [];
  const entry = {
    id: crypto.randomUUID(),
    companyId: tenantId(),
    operation,
    user: state.session?.email || "-",
    at: new Date().toISOString(),
    status
  };
  state.securityLog.unshift(entry);
  state.securityLog = state.securityLog.slice(0, 250);
  if (window.constructoCloud?.enabled && entry.companyId) {
    constructoCloud.saveCompanyRecord(entry.companyId, "securityLog", entry)
      .catch((error) => console.error("Security log sync failed", error));
  }
  persist();
}

function setSecurityBusy(value) {
  state.securityBusy = value;
  render();
}

function backupFileName() {
  const stamp = new Date().toISOString().replace(/[-:]/g, "").replace("T", "_").slice(0, 15);
  return `backup_erp_${stamp}.json`;
}

function sanitizeBackupValue(value) {
  const clean = structuredClone(value);
  delete clean.session;
  delete clean.authNotice;
  delete clean.securityBusy;
  if (clean.settings) delete clean.settings.deletionPasswordHash;
  (clean.data?.users || []).forEach((user) => delete user.passwordHash);
  (clean.data?.joinRequests || []).forEach((request) => delete request.passwordHash);
  return clean;
}

function createBackupPayload() {
  const role = currentRole();
  const companyId = tenantId();
  if (role === "masterAdmin") {
    return {
      product: "CONSTRUCTO AI ERP",
      version: BACKUP_VERSION,
      scope: "master",
      exportedAt: new Date().toISOString(),
      credentialsExcluded: true,
      state: sanitizeBackupValue(state)
    };
  }

  const companyData = {};
  Object.entries(state.data).forEach(([collection, records]) => {
    if (!Array.isArray(records)) return;
    if (collection === "companies") companyData[collection] = records.filter((record) => record.id === companyId);
    else if (collection === "users") companyData[collection] = records.filter((record) => (record.companyId || record.tenantId) === companyId);
    else if (collection === "joinRequests") companyData[collection] = [];
    else if (collection === "companyMessages") companyData[collection] = records.filter((record) => record.companyId === companyId);
    else companyData[collection] = records.filter((record) => (record.companyId || record.tenantId) === companyId);
  });
  return {
    product: "CONSTRUCTO AI ERP",
    version: BACKUP_VERSION,
    scope: "company",
    companyId,
    exportedAt: new Date().toISOString(),
    credentialsExcluded: true,
    state: sanitizeBackupValue({
      lang: state.lang,
      settings: state.settings,
      data: companyData,
      audit: state.audit.filter((record) => record.tenantId === companyId),
      securityLog: state.securityLog.filter((record) => record.companyId === companyId)
    })
  };
}

async function downloadBackup() {
  if (!requireSecurityAccess("backup_export")) return;
  setSecurityBusy(true);
  try {
    const payload = createBackupPayload();
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = backupFileName();
    link.click();
    URL.revokeObjectURL(url);
    logSensitiveOperation("backup_export", "success");
    showToast(t("backupDownloaded"));
  } catch (error) {
    logSensitiveOperation("backup_export", "failed");
    showToast(error.message || t("invalidBackup"));
  } finally {
    state.securityBusy = false;
    render();
  }
}

function extractBackupState(payload, force = false) {
  if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
    throw new Error(state.lang === "ar" ? "ملف النسخة الاحتياطية يجب أن يحتوي على JSON صالح." : "The backup must contain valid JSON.");
  }
  let imported = payload.state && typeof payload.state === "object"
    ? payload.state
    : payload.data && typeof payload.data === "object"
      ? { data: payload.data }
      : payload;
  if (!imported.data || typeof imported.data !== "object" || Array.isArray(imported.data)) {
    const knownCollections = new Set(Object.keys(emptyDataShape()));
    const flatCollections = Object.fromEntries(
      Object.entries(imported).filter(([key]) => knownCollections.has(key))
    );
    if (Object.keys(flatCollections).length) {
      imported = {
        settings: imported.settings,
        audit: imported.audit,
        securityLog: imported.securityLog,
        data: flatCollections
      };
    }
  }
  if (!imported.data || typeof imported.data !== "object" || Array.isArray(imported.data)) {
    if (!force) {
      throw new Error(state.lang === "ar" ? "الملف لا يحتوي على قسم البيانات المطلوب." : "The backup does not contain a data section.");
    }
    imported.data = {};
  }
  return imported;
}

function backupCollectionRecords(value, force, report, collection) {
  const schemaDefaults = Object.fromEntries((schemas[collection] || []).map(([field, , type, options]) => {
    if (type === "number") return [field, 0];
    if (type === "checkbox") return [field, false];
    if (type === "multiImage") return [field, []];
    if (type === "select") return [field, options?.[0] || ""];
    return [field, ""];
  }));
  const collectionDefaults = {
    employees: { name: "", phone: "", jobTitle: "", salary: 0, hireDate: "", imageUrl: "", status: "active" },
    projects: { name: "", client: "", location: "", value: 0, status: "active" },
    expenses: { date: "", projectId: "", project: "", category: "", description: "", amount: 0, paymentMethod: "", notes: "" },
    partners: { name: "", phone: "", specialty: "", projectId: "", project: "", kind: "", status: "active", notes: "" },
    payroll: { employeeId: "", month: "", baseSalary: 0, bonuses: 0, status: "unpaid", notes: "" },
    projectPlans: { projectId: "", title: "", type: "PDF", uploadDate: "", notes: "", fileName: "", fileUrl: "", fileData: "" }
  };
  let records = value;
  if (!Array.isArray(records)) {
    if (force && records && typeof records === "object") records = Object.values(records);
    else if (records == null) records = [];
    else {
      report.skipped += 1;
      report.warnings.push(`${collection}: ${state.lang === "ar" ? "تم تخطي بنية غير صالحة" : "invalid structure skipped"}`);
      return [];
    }
  }
  return records.flatMap((record) => {
    if (!record || typeof record !== "object" || Array.isArray(record)) {
      report.skipped += 1;
      return [];
    }
    const normalized = {
      ...schemaDefaults,
      ...(collectionDefaults[collection] || {}),
      ...structuredClone(record)
    };
    normalized.id = String(normalized.id || normalized.uid || crypto.randomUUID());
    normalized.isDeleted = normalized.isDeleted === true || Boolean(normalized.deletedAt);
    normalized.createdAt ||= normalized.date || new Date().toISOString();
    normalized.updatedAt ||= new Date().toISOString();
    return [normalized];
  });
}

async function readBackupFileText(file) {
  if (typeof file?.text === "function") return file.text();
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ""));
    reader.onerror = () => reject(reader.error || new Error("FILE_READ_FAILED"));
    reader.readAsText(file, "utf-8");
  });
}

function prepareImportedData(imported, options, report) {
  const knownCollections = Object.keys(emptyDataShape());
  const prepared = emptyDataShape();
  Object.entries(imported.data || {}).forEach(([collection, value]) => {
    if (!knownCollections.includes(collection)) {
      report.skipped += Array.isArray(value) ? value.length : value && typeof value === "object" ? Object.keys(value).length : 1;
      report.warnings.push(`${collection}: ${state.lang === "ar" ? "قسم غير معروف" : "unknown collection"}`);
      return;
    }
    prepared[collection] = backupCollectionRecords(value, options.force, report, collection);
  });
  return prepared;
}

function mergeImportedRecords(existing, incoming) {
  const merged = new Map((existing || []).map((record) => [String(record.id), record]));
  incoming.forEach((record) => {
    const key = String(record.id);
    merged.set(key, merged.has(key) ? { ...merged.get(key), ...record } : record);
  });
  return Array.from(merged.values());
}

function migrationMarkerKey(uid, companyId) {
  return `${CLOUD_MIGRATION_MARKER_PREFIX}:${uid || "anonymous"}:${companyId || "master"}`;
}

function seedRecordIdsByCollection() {
  return Object.fromEntries(
    Object.entries(seedState.data || {}).map(([collection, records]) => [
      collection,
      new Set((records || []).map((record) => String(record.id || "")))
    ])
  );
}

function shouldSkipSeedMigrationRecord(collection, record, companyId) {
  if (companyId !== "c1") return false;
  const seedIds = seedRecordIdsByCollection()[collection];
  if (!seedIds?.has(String(record?.id || ""))) return false;
  return !record.updatedAt && !record.createdBy && !record.syncedAt;
}

function migrationCompanyData(snapshot, companyId, userId = "") {
  const globalCollections = new Set(["companies", "users", "joinRequests", "companyMessages", "chats", "chatMessages"]);
  const data = emptyDataShape();
  Object.keys(data).forEach((collection) => {
    if (globalCollections.has(collection)) return;
    data[collection] = (snapshot?.data?.[collection] || [])
      .filter((record) => {
        const recordCompanyId = record?.companyId || record?.tenantId;
        return recordCompanyId === companyId && !shouldSkipSeedMigrationRecord(collection, record, companyId);
      })
      .map((record) => ({
        ...structuredClone(record),
        companyId,
        tenantId: companyId,
        isDeleted: record.isDeleted === true,
        createdBy: userId || record.createdBy || record.createdByUserId || "",
        updatedBy: userId || record.updatedBy || record.updatedByUserId || "",
        createdAt: record.createdAt || new Date().toISOString(),
        updatedAt: record.updatedAt || new Date().toISOString()
      }));
  });
  return data;
}

function migrationRecordCount(data) {
  return Object.values(data || {}).reduce((total, records) => total + (Array.isArray(records) ? records.length : 0), 0);
}

async function saveCloudMigrationBackup(snapshot, cloudSession) {
  const key = `${migrationMarkerKey(cloudSession.uid, cloudSession.companyId)}:backup:${Date.now()}`;
  const backup = JSON.stringify({
    version: BACKUP_VERSION,
    reason: "pre-cloud-migration",
    createdAt: new Date().toISOString(),
    userEmail: cloudSession.email,
    companyId: cloudSession.companyId,
    state: snapshot
  });
  await putIndexedDbValue(key, backup);
  try {
    if (backup.length < 1024 * 1024) localStorage.setItem(key, backup);
  } catch {
    // IndexedDB keeps the complete backup when localStorage is full.
  }
  return key;
}

async function mergeLocalCompanyDataIntoCloud(companyId, localData, report) {
  const globalCollections = new Set(["companies", "users", "joinRequests", "companyMessages", "chats", "chatMessages"]);
  const collections = Object.keys(localData || {}).filter((name) => !globalCollections.has(name));
  for (const collection of collections) {
    const incoming = localData[collection] || [];
    if (!incoming.length) continue;
    try {
      const existing = await constructoCloud.loadCompanyModule(companyId, collection);
      const merged = mergeImportedRecords(existing, incoming);
      await constructoCloud.replaceCompanyModule(companyId, collection, merged);
      report.imported[collection] = incoming.length;
    } catch (error) {
      report.skipped += incoming.length;
      report.errors.push(`${collection}: ${error.message || error}`);
      console.error(`[Cloud migration] ${collection} migration failed`, error);
    }
  }
}

async function migrateLocalStateToCloudIfNeeded(localSnapshot, cloudSession) {
  if (!window.constructoCloud?.enabled || !cloudSession?.cloud || !cloudSession.companyId || currentRole() === "masterAdmin") {
    return null;
  }
  const markerKey = migrationMarkerKey(cloudSession.uid, cloudSession.companyId);
  if (localStorage.getItem(markerKey) === "done") return null;
  const localData = migrationCompanyData(localSnapshot, cloudSession.companyId, cloudSession.uid);
  const total = migrationRecordCount(localData);
  if (!total) {
    localStorage.setItem(markerKey, "done");
    return { importedTotal: 0, skipped: 0, errors: [] };
  }
  const report = {
    companyId: cloudSession.companyId,
    imported: {},
    importedTotal: total,
    skipped: 0,
    errors: [],
    backupKey: ""
  };
  report.backupKey = await saveCloudMigrationBackup(localSnapshot, cloudSession);
  await mergeLocalCompanyDataIntoCloud(cloudSession.companyId, localData, report);
  localStorage.setItem(markerKey, "done");
  localStorage.setItem(`${markerKey}:summary`, JSON.stringify({
    ...report,
    completedAt: new Date().toISOString()
  }));
  return report;
}

function retargetCompanyRecords(data, targetCompanyId) {
  const globalCollections = new Set(["companies", "users", "joinRequests", "companyMessages"]);
  Object.entries(data).forEach(([collection, records]) => {
    if (globalCollections.has(collection) || !Array.isArray(records)) return;
    records.forEach((record) => {
      record.companyId = targetCompanyId;
      record.tenantId = targetCompanyId;
    });
  });
}

function mergeImportedAppSettings(currentSettings, importedSettings, mode) {
  if (!importedSettings || typeof importedSettings !== "object" || Array.isArray(importedSettings)) {
    return currentSettings;
  }
  const current = structuredClone(currentSettings || {});
  const incoming = structuredClone(importedSettings);
  delete incoming.deletionPasswordHash;
  const base = mode === "replace" ? structuredClone(seedState.settings) : current;
  const incomingSounds = incoming.soundSettings || {};
  return {
    ...base,
    ...incoming,
    deletionPasswordHash: current.deletionPasswordHash,
    soundSettings: {
      ...(base.soundSettings || {}),
      ...incomingSounds,
      login: { ...(base.soundSettings?.login || {}), ...(incomingSounds.login || {}) },
      logout: { ...(base.soundSettings?.logout || {}), ...(incomingSounds.logout || {}) },
      reminder: { ...(base.soundSettings?.reminder || {}), ...(incomingSounds.reminder || {}) },
      events: { ...(base.soundSettings?.events || {}), ...(incomingSounds.events || {}) },
      userOverrides: {
        ...(mode === "merge" ? base.soundSettings?.userOverrides || {} : {}),
        ...(incomingSounds.userOverrides || {})
      }
    }
  };
}

function importedRecordCounts(data) {
  return {
    employees: data.employees?.length || 0,
    projects: data.projects?.length || 0,
    expenses: data.expenses?.length || 0,
    contractors: (data.partners || []).filter((record) =>
      ["Subcontractor", "subcontractor", "مقاول باطن"].includes(record.kind)
    ).length
  };
}

function preserveCredentialHashes(importedUsers, existingUsers) {
  const existingById = new Map(existingUsers.map((user) => [user.id, user]));
  return importedUsers.map((user) => {
    const existing = existingById.get(user.id) || existingUsers.find((item) => item.email === user.email);
    return existing?.passwordHash ? { ...user, passwordHash: existing.passwordHash } : user;
  });
}

function emptyDataShape() {
  return Object.fromEntries(Object.keys(seedState.data).map((collection) => [collection, []]));
}

async function syncImportedCompanyData(companyId, data) {
  if (!window.constructoCloud?.enabled || !companyId) return;
  const globalCollections = new Set(["companies", "users", "joinRequests", "companyMessages"]);
  const collections = Object.keys(emptyDataShape()).filter((name) => !globalCollections.has(name));
  for (const collection of collections) {
    const records = (data[collection] || []).filter((record) => (record.companyId || record.tenantId) === companyId);
    await constructoCloud.replaceCompanyModule(companyId, collection, records);
  }
}

async function importBackupFileLegacy(file) {
  if (!requireSecurityAccess("backup_import")) return;
  if (!file || file.type && file.type !== "application/json" || !file.name.toLowerCase().endsWith(".json")) {
    logSensitiveOperation("backup_import", "failed");
    showToast(t("invalidBackup"));
    return;
  }
  if (!window.confirm(state.lang === "ar"
    ? "هل أنت متأكد من استيراد النسخة الاحتياطية؟ سيتم استبدال البيانات الحالية."
    : "Are you sure you want to import this backup? Current data will be replaced.")) return;

  setSecurityBusy(true);
  try {
    const payload = JSON.parse(await file.text());
    extractBackupState(payload);
    const role = currentRole();
    const companyId = tenantId();
    const imported = payload.state;
    const existingUsers = state.data.users || [];

    if (role === "masterAdmin") {
      const importedData = { ...emptyDataShape(), ...imported.data };
      importedData.users = preserveCredentialHashes(importedData.users || [], existingUsers);
      const session = state.session;
      const deletionPasswordHash = state.settings.deletionPasswordHash;
      state = normalizeState({
        ...imported,
        data: importedData,
        session,
        currentTenantId: imported.currentTenantId || state.currentTenantId,
        settings: { ...(imported.settings || {}), deletionPasswordHash }
      });
      if (window.constructoCloud?.enabled) {
        await constructoCloud.replaceMasterCollection("companies", state.data.companies);
        await constructoCloud.replaceMasterCollection("users", state.data.users);
        await constructoCloud.replaceMasterCollection("joinRequests", state.data.joinRequests);
        await constructoCloud.replaceMasterCollection("companyMessages", state.data.companyMessages);
        for (const company of state.data.companies) {
          await constructoCloud.updateCompanyAccess(company.id, {
            status: company.status,
            plan: company.plan,
            features: company.features
          });
        }
        for (const user of state.data.users.filter((item) => item.role !== "masterAdmin")) {
          await constructoCloud.updateManagedUser(user.id, {
            name: user.name,
            email: user.email,
            phone: user.phone,
            role: user.role,
            status: user.status,
            permissions: user.permissions,
            features: user.features,
            deletedAt: user.deletedAt
          });
        }
      }
      const companyIds = state.data.companies.map((company) => company.id);
      for (const id of companyIds) await syncImportedCompanyData(id, state.data);
    } else {
      Object.keys(emptyDataShape()).forEach((collection) => {
        if (["companies", "users", "joinRequests", "companyMessages"].includes(collection)) return;
        const current = state.data[collection] || [];
        const untouched = current.filter((record) => {
          if (collection === "companies") return record.id !== companyId;
          return (record.companyId || record.tenantId) !== companyId;
        });
        let incoming = imported.data[collection] || [];
        if (collection === "users") incoming = preserveCredentialHashes(incoming, existingUsers);
        state.data[collection] = [...incoming, ...untouched];
      });
      state.audit = [
        ...(imported.audit || []),
        ...state.audit.filter((record) => record.tenantId !== companyId)
      ];
      await syncImportedCompanyData(companyId, state.data);
    }
    logSensitiveOperation("backup_import", "success");
    persist();
    showToast(t("backupImported"));
  } catch (error) {
    logSensitiveOperation("backup_import", "failed");
    showToast(error.message || t("invalidBackup"));
  } finally {
    state.securityBusy = false;
    modal = null;
    render();
  }
}

async function syncMasterImportedData(report) {
  if (!window.constructoCloud?.enabled) return;
  const attempts = [
    ["companies", () => constructoCloud.replaceMasterCollection("companies", state.data.companies)],
    ["users", () => constructoCloud.replaceMasterCollection("users", state.data.users)],
    ["joinRequests", () => constructoCloud.replaceMasterCollection("joinRequests", state.data.joinRequests)],
    ["companyMessages", () => constructoCloud.replaceMasterCollection("companyMessages", state.data.companyMessages)]
  ];
  for (const [label, operation] of attempts) {
    try {
      await operation();
    } catch (error) {
      report.skipped += 1;
      report.warnings.push(`${label}: ${error.message || error}`);
      console.error(`[Backup import] ${label} sync failed`, error);
    }
  }
  for (const company of state.data.companies) {
    try {
      await syncImportedCompanyData(company.id, state.data);
    } catch (error) {
      report.skipped += 1;
      report.warnings.push(`${company.name || company.id}: ${error.message || error}`);
      console.error("[Backup import] Company sync failed", error);
    }
  }
}

async function importBackupFile(file, options = {}) {
  if (!requireSecurityAccess("backup_import")) return;
  const importOptions = {
    mode: options.mode === "merge" ? "merge" : "replace",
    force: options.force === true
  };
  if (!file || !file.name?.toLowerCase().endsWith(".json")) {
    logSensitiveOperation("backup_import", "failed");
    showToast(state.lang === "ar" ? "اختر ملف JSON صالحًا." : "Choose a valid JSON file.");
    return;
  }

  setSecurityBusy(true);
  const report = {
    employees: 0,
    projects: 0,
    expenses: 0,
    contractors: 0,
    skipped: 0,
    warnings: [],
    mode: importOptions.mode,
    force: importOptions.force
  };
  try {
    let payload;
    try {
      payload = JSON.parse(await readBackupFileText(file));
    } catch (error) {
      throw new Error(state.lang === "ar"
        ? `تعذر قراءة JSON: ${error.message || "تنسيق الملف غير صالح"}`
        : `Could not parse JSON: ${error.message || "invalid file format"}`);
    }

    const imported = extractBackupState(payload, importOptions.force);
    const preparedData = prepareImportedData(imported, importOptions, report);
    const role = currentRole();
    const companyId = tenantId();
    const isFullMasterImport = role === "masterAdmin" && payload.scope === "master";

    if (isFullMasterImport) {
      preparedData.users = preserveCredentialHashes(preparedData.users || [], state.data.users || []);
      const session = state.session;
      const deletionPasswordHash = state.settings.deletionPasswordHash;
      const nextData = {};
      Object.keys(emptyDataShape()).forEach((collection) => {
        nextData[collection] = importOptions.mode === "merge"
          ? mergeImportedRecords(state.data[collection], preparedData[collection])
          : preparedData[collection];
      });
      state = normalizeState({
        ...(importOptions.mode === "merge" ? state : imported),
        data: nextData,
        session,
        currentTenantId: state.currentTenantId || imported.currentTenantId,
        settings: mergeImportedAppSettings(
          { ...state.settings, deletionPasswordHash },
          imported.settings,
          importOptions.mode
        )
      });
      await syncMasterImportedData(report);
    } else {
      if (!companyId) {
        throw new Error(state.lang === "ar" ? "اختر الشركة المستهدفة قبل الاستيراد." : "Select the target company before importing.");
      }
      retargetCompanyRecords(preparedData, companyId);
      const protectedCollections = new Set(["companies", "users", "joinRequests", "companyMessages"]);
      protectedCollections.forEach((collection) => {
        const count = preparedData[collection]?.length || 0;
        if (!count) return;
        report.skipped += count;
        report.warnings.push(`${collection}: ${state.lang === "ar" ? "تم الاحتفاظ بحسابات وصلاحيات الشركة الحالية" : "current company accounts and permissions were preserved"}`);
      });
      Object.keys(emptyDataShape()).forEach((collection) => {
        if (protectedCollections.has(collection)) return;
        const current = state.data[collection] || [];
        const untouched = current.filter((record) => (record.companyId || record.tenantId) !== companyId);
        const currentCompanyRecords = current.filter((record) => (record.companyId || record.tenantId) === companyId);
        const incoming = preparedData[collection] || [];
        const importedCompanyRecords = importOptions.mode === "merge"
          ? mergeImportedRecords(currentCompanyRecords, incoming)
          : incoming;
        state.data[collection] = [...importedCompanyRecords, ...untouched];
      });
      state.settings = mergeImportedAppSettings(state.settings, imported.settings, importOptions.mode);
      state = normalizeState(state);

      if (Array.isArray(imported.audit)) {
        const incomingAudit = imported.audit.map((entry) => ({
          ...entry,
          id: entry.id || crypto.randomUUID(),
          companyId,
          tenantId: companyId
        }));
        const otherAudit = state.audit.filter((entry) => (entry.companyId || entry.tenantId) !== companyId);
        const currentAudit = state.audit.filter((entry) => (entry.companyId || entry.tenantId) === companyId);
        state.audit = [
          ...(importOptions.mode === "merge" ? mergeImportedRecords(currentAudit, incomingAudit) : incomingAudit),
          ...otherAudit
        ];
      }
      try {
        await syncImportedCompanyData(companyId, state.data);
      } catch (error) {
        report.skipped += 1;
        report.warnings.push(error.message || String(error));
        console.error("[Backup import] Firebase sync failed", error);
      }
    }

    Object.assign(report, importedRecordCounts(preparedData));
    logSensitiveOperation("backup_import", "success");
    persist();
    startCompanyDataSubscriptions();
    showToast(t("backupImported"));
    modal = { type: "backupImportReport", report };
  } catch (error) {
    console.error("[Backup import] Import failed", error);
    logSensitiveOperation("backup_import", "failed");
    showToast(error.message || (state.lang === "ar" ? "تعذر استيراد النسخة الاحتياطية." : "The backup could not be imported."));
    modal = {
      type: "backupImportReport",
      report: {
        ...report,
        failed: true,
        error: error.message || String(error)
      }
    };
  } finally {
    state.securityBusy = false;
    render();
  }
}

async function verifyDeletionPassword(password) {
  return matchesDeletionPassword(password, state.settings.deletionPasswordHash);
}

async function factoryReset(password) {
  if (!requireSecurityAccess("factory_reset")) return;
  if (!await verifyDeletionPassword(password)) {
    logSensitiveOperation("factory_reset", "failed");
    showToast(t("incorrectPassword"));
    return;
  }
  if (!window.confirm(state.lang === "ar"
    ? "سيتم حذف كل بيانات التطبيق نهائياً وجعل كل الصفحات فارغة. هل أنت متأكد؟"
    : "All application data will be removed and every page will become empty. Are you sure?")) return;

  setSecurityBusy(true);
  try {
    const companyId = tenantId();
    const currentSession = state.session;
    const currentUser = state.data.users.find((user) => user.id === currentSession?.uid || user.email === currentSession?.email);
    const currentCompanyRecord = state.data.companies.find((company) => company.id === companyId);
    const companyIdsBeforeReset = state.data.companies.map((company) => company.id);
    const preservedSettings = structuredClone(state.settings);
    const preservedLang = state.lang;
    const previousLog = structuredClone(state.securityLog || []);
    const clearedData = emptyDataShape();

    if (currentCompanyRecord) clearedData.companies = [structuredClone(currentCompanyRecord)];
    if (currentUser) clearedData.users = [structuredClone(currentUser)];

    if (window.constructoCloud?.enabled && companyId) {
      const globalCollections = new Set(["companies", "users", "joinRequests", "companyMessages"]);
      const modules = Object.keys(clearedData).filter((name) => !globalCollections.has(name));
      const resetTargets = currentRole() === "masterAdmin" ? companyIdsBeforeReset : [companyId];
      for (const targetCompanyId of resetTargets) {
        await constructoCloud.secureResetCompanyData(targetCompanyId, modules);
      }
      if (currentRole() === "masterAdmin") {
        await constructoCloud.replaceMasterCollection("companies", currentCompanyRecord ? [currentCompanyRecord] : []);
        await constructoCloud.replaceMasterCollection("users", currentUser ? [currentUser] : []);
        await constructoCloud.replaceMasterCollection("joinRequests", []);
        await constructoCloud.replaceMasterCollection("companyMessages", []);
      }
    }

    state = normalizeState({
      lang: preservedLang,
      currentTenantId: companyId,
      session: currentSession,
      authView: "login",
      authNotice: "",
      activeModule: "dashboard",
      pages: {},
      audit: [],
      securityLog: previousLog,
      settings: preservedSettings,
      data: clearedData
    });
    logSensitiveOperation("factory_reset", "success");
    persist();
    showToast(t("resetCompleted"));
  } catch (error) {
    logSensitiveOperation("factory_reset", "failed");
    showToast(error.message || t("failed"));
  } finally {
    state.securityBusy = false;
    modal = null;
    render();
  }
}

async function changeDeletionPassword(form) {
  if (!requireSecurityAccess("change_deletion_password")) return;
  const values = Object.fromEntries(form.entries());
  if (!await verifyDeletionPassword(values.oldPassword)) {
    logSensitiveOperation("change_deletion_password", "failed");
    showToast(t("incorrectPassword"));
    return;
  }
  if (!/^\d{8,}$/.test(values.newPassword || "")) {
    logSensitiveOperation("change_deletion_password", "failed");
    showToast(t("passwordDigits"));
    return;
  }
  if (values.newPassword !== values.confirmPassword) {
    logSensitiveOperation("change_deletion_password", "failed");
    showToast(t("passwordMismatch"));
    return;
  }
  state.settings.deletionPasswordHash = await createDeletionPasswordVerifier(values.newPassword);
  logSensitiveOperation("change_deletion_password", "success");
  modal = null;
  persist();
  showToast(t("updated"));
  render();
}

async function changeLoginPassword(form) {
  if (!requireSecurityAccess("change_login_password")) return;
  const values = Object.fromEntries(form.entries());
  if ((values.newPassword || "").length < 8) {
    logSensitiveOperation("change_login_password", "failed");
    showToast(state.lang === "ar" ? "يجب أن تكون كلمة المرور 8 أحرف على الأقل" : "Password must be at least 8 characters");
    return;
  }
  if (values.newPassword !== values.confirmPassword) {
    logSensitiveOperation("change_login_password", "failed");
    showToast(t("passwordMismatch"));
    return;
  }

  setSecurityBusy(true);
  try {
    const cloudResult = await constructoCloud?.changePassword(values.currentPassword, values.newPassword);
    if (!cloudResult?.cloud) {
      const user = state.data.users.find((item) => item.id === state.session?.uid || item.email === state.session?.email);
      if (!user) throw new Error(t("invalidCredentials"));
      const validCurrent = user.passwordHash === await hashPassword(values.currentPassword);
      if (!validCurrent) throw new Error(t("incorrectPassword"));
      user.passwordHash = await hashPassword(values.newPassword);
    }
    logSensitiveOperation("change_login_password", "success");
    modal = null;
    persist();
    showToast(t("updated"));
  } catch (error) {
    logSensitiveOperation("change_login_password", "failed");
    showToast(error.code === "auth/wrong-password" || error.code === "auth/invalid-credential" ? t("incorrectPassword") : error.message);
  } finally {
    state.securityBusy = false;
    render();
  }
}

function accountStatusMessage(status) {
  if (status === "pending") return state.lang === "ar"
    ? "تم إرسال طلبك للإدارة وجاري المراجعة"
    : "Your request was sent to administration and is under review.";
  if (status === "suspended") return t("accountSuspended");
  if (status === "rejected") return t("accountRejected");
  return t("invalidCredentials");
}

function firebaseAuthErrorMessage(error) {
  const code = error?.code || "";
  const message = error?.message || "";
  if (code === "auth/configuration-not-found" || /CONFIGURATION_NOT_FOUND/i.test(message)) {
    return state.lang === "ar"
      ? `Firebase Auth error: ${code || "CONFIGURATION_NOT_FOUND"}. تحقق أن هذا الـ API Key تابع فعلاً لمشروع saasmo1 وأن Identity Platform/Firebase Authentication مفعّل لنفس المشروع. افتح Console لمشاهدة التفاصيل الأصلية.`
      : `Firebase Auth error: ${code || "CONFIGURATION_NOT_FOUND"}. Make sure this API key belongs to saasmo1 and Firebase Authentication/Identity Platform is enabled for the same project. Check the browser console for the original details.`;
  }
  if (code === "auth/operation-not-allowed") {
    return state.lang === "ar"
      ? `Firebase Auth error: ${code}. طريقة تسجيل الدخول غير مفعّلة في Firebase. فعّل Email/Password أو Google من Authentication > Sign-in method.`
      : `Firebase Auth error: ${code}. This sign-in method is not enabled in Firebase. Enable Email/Password or Google from Authentication > Sign-in method.`;
  }
  if (code === "auth/unauthorized-domain") {
    return state.lang === "ar"
      ? `Firebase Auth error: ${code}. افتح التطبيق من http://localhost:8138 بدل 127.0.0.1. وإذا استمر الخطأ أضف localhost داخل Authentication > Settings > Authorized domains.`
      : `Firebase Auth error: ${code}. Open the app from http://localhost:8138 instead of 127.0.0.1. If it continues, add localhost under Authentication > Settings > Authorized domains.`;
  }
  if (code === "auth/invalid-api-key") {
    return state.lang === "ar"
      ? `Firebase Auth error: ${code}. Firebase API Key غير صحيح. انسخ إعدادات تطبيق الويب من Firebase Project settings مرة أخرى.`
      : `Firebase Auth error: ${code}. The Firebase API Key is invalid. Copy the web app configuration again from Firebase Project settings.`;
  }
  if (["auth/user-not-found", "auth/invalid-credential", "auth/wrong-password", "auth/invalid-login-credentials"].includes(code)) {
    return t("invalidCredentials");
  }
  return message || t("invalidCredentials");
}

async function completeCloudLogin(cloudSession, playSound = false) {
  if (!cloudSession) return;
  const localSnapshotBeforeCloudLogin = structuredClone(state);
  if (cloudSession.redirecting) {
    state.authNotice = state.lang === "ar" ? "جاري فتح حساب Google..." : "Opening Google sign-in...";
    render();
    return;
  }
  if (cloudSession.requiresLink) {
    stopLoginSuccessSound();
    googleLinkEmail = cloudSession.email || "";
    state.authView = "googleLink";
    state.authNotice = state.lang === "ar"
      ? "هذا البريد مسجل مسبقاً. أدخل كلمة المرور الحالية لربط حساب Google دون إنشاء شركة جديدة."
      : "This email already exists. Enter the current password to link Google without creating another company.";
    render();
    return;
  }
  if (cloudSession.status !== "active") {
    stopLoginSuccessSound();
    await window.constructoCloud.logout();
    state.authNotice = [accountStatusMessage(cloudSession.status), cloudSession.adminMessage].filter(Boolean).join(" ");
    state.authView = "login";
    render();
    return;
  }
  state.session = cloudSession;
  state.currentTenantId = cloudSession.companyId || state.currentTenantId;
  let migrationReport = null;
  try {
    migrationReport = await migrateLocalStateToCloudIfNeeded(localSnapshotBeforeCloudLogin, cloudSession);
  } catch (error) {
    console.error("[Cloud migration] Automatic migration failed", error);
    state.authNotice = state.lang === "ar"
      ? `تم تسجيل الدخول، لكن تعذر نقل البيانات المحلية تلقائياً: ${error.message || error}`
      : `Signed in, but automatic local data migration failed: ${error.message || error}`;
  }
  await syncCloudAdministrationData();
  startCompanyDataSubscriptions();
  startInternalMessageSubscription();
  audit("login", "auth", {
    id: cloudSession.uid,
    companyId: state.currentTenantId,
    name: cloudSession.name || cloudSession.email,
    email: cloudSession.email
  });
  persist();
  if (migrationReport?.importedTotal) {
    state.authNotice = state.lang === "ar"
      ? `تم نقل ${migrationReport.importedTotal - migrationReport.skipped} سجل من هذا الجهاز إلى Firebase.`
      : `${migrationReport.importedTotal - migrationReport.skipped} local records were moved to Firebase.`;
  }
  render();
  playedExpiryAlertForSession = false;
  scheduleSoundReminder();
  if (playSound) playLoginSuccessSound();
}

async function googleLoginAccount() {
  state.authNotice = "";
  primeLoginSuccessSound();
  if (!window.constructoCloud?.enabled) {
    stopLoginSuccessSound();
    state.authNotice = firebaseConnectionMessage();
    render();
    return;
  }
  try {
    await completeCloudLogin(await window.constructoCloud.googleLogin(), true);
  } catch (error) {
    stopLoginSuccessSound();
    state.authNotice = error.code === "auth/popup-closed-by-user"
      ? (state.lang === "ar" ? "تم إغلاق نافذة Google قبل إكمال الدخول." : "Google sign-in was closed before completion.")
      : firebaseAuthErrorMessage(error);
    render();
  }
}

async function resumeGoogleRedirectLogin() {
  if (googleRedirectChecked || !window.constructoCloud?.enabled || state.session) return;
  googleRedirectChecked = true;
  try {
    const redirectResult = await window.constructoCloud.consumeGoogleRedirectResult();
    const result = redirectResult || await window.constructoCloud.restoreSession();
    if (result) await completeCloudLogin(result, Boolean(redirectResult));
  } catch (error) {
    console.error("[Firebase] Session restoration failed.", error);
    state.authNotice = firebaseAuthErrorMessage(error);
    render();
  }
}

async function linkExistingGoogleAccount(form) {
  const values = Object.fromEntries(form.entries());
  primeLoginSuccessSound();
  try {
    const session = await window.constructoCloud?.linkGoogleAccount(values.email, values.password);
    await completeCloudLogin(session, true);
  } catch (error) {
    stopLoginSuccessSound();
    state.authNotice = error.message === "GOOGLE_LINK_EXPIRED"
      ? (state.lang === "ar" ? "انتهت محاولة الربط. اضغط تسجيل الدخول بحساب Google مرة أخرى." : "The link attempt expired. Start Google sign-in again.")
      : firebaseAuthErrorMessage(error);
    render();
  }
}

async function sendPasswordReset(form) {
  const email = String(new FormData(form).get("email") || "").trim();
  if (!window.constructoCloud?.enabled) {
    state.authNotice = firebaseConnectionMessage();
    render();
    return;
  }
  try {
    const result = await window.constructoCloud.requestPasswordReset(email);
    state.authNotice = result.googleOnly
      ? (state.lang === "ar" ? "هذا البريد يستخدم Google. يمكنك الدخول مباشرة بزر Google." : "This email uses Google. Sign in with the Google button.")
      : t("resetEmailSent");
    render();
  } catch (error) {
    state.authNotice = error.code === "auth/user-not-found"
      ? (state.lang === "ar" ? "البريد غير مسجل." : "This email is not registered.")
      : firebaseAuthErrorMessage(error);
    render();
  }
}

async function applyPasswordReset(form) {
  const values = Object.fromEntries(form.entries());
  if (!window.constructoCloud?.enabled) {
    state.authNotice = firebaseConnectionMessage();
    render();
    return;
  }
  if (String(values.password || "").length < 8) {
    state.authNotice = state.lang === "ar" ? "يجب ألا تقل كلمة المرور عن 8 أحرف." : "Password must be at least 8 characters.";
    render();
    return;
  }
  if (values.password !== values.confirmPassword) {
    state.authNotice = t("passwordMismatch");
    render();
    return;
  }
  try {
    await window.constructoCloud.confirmPasswordReset(passwordResetCode, values.password);
    passwordResetCode = "";
    history.replaceState({}, "", location.pathname);
    state.authView = "login";
    state.authNotice = t("passwordResetSuccess");
    render();
  } catch (error) {
    state.authNotice = ["auth/expired-action-code", "auth/invalid-action-code"].includes(error.code)
      ? (state.lang === "ar" ? "رابط تغيير كلمة المرور منتهي أو غير صالح." : "The password reset link is expired or invalid.")
      : firebaseAuthErrorMessage(error);
    render();
  }
}

async function registerCompanyRequest(form) {
  const payload = Object.fromEntries(form.entries());
  state.lang = payload.lang || state.lang;
  if (String(payload.email || "").trim().toLowerCase() === MASTER_ADMIN_EMAIL) {
    state.authView = "login";
    state.authNotice = state.lang === "ar"
      ? "هذا البريد مخصص لحساب المدير الرئيسي ولا يمكن تسجيل شركة جديدة به."
      : "This email is reserved for the Master Admin and cannot register a company.";
    render();
    return;
  }
  try {
    const cloudResult = await window.constructoCloud?.registerCompany(payload);
    if (!cloudResult?.cloud) {
      if (state.data.joinRequests.some((request) => !recordIsDeleted(request) && request.email.toLowerCase() === payload.email.toLowerCase())) {
        throw new Error(state.lang === "ar" ? "يوجد طلب مسجل بهذا البريد" : "A request already exists for this email");
      }
      state.data.joinRequests.unshift({
        id: crypto.randomUUID(),
        companyName: payload.companyName,
        adminName: payload.adminName,
        phone: payload.phone,
        email: payload.email,
        passwordHash: await hashPassword(payload.password),
        activityType: payload.activityType,
        location: payload.location,
        status: "pending",
        createdAt: new Date().toISOString()
      });
      playEventSound("joinRequest");
    }
    state.authView = "login";
    state.authNotice = t("joinRequestSent");
    persist();
    render();
  } catch (error) {
    state.authNotice = firebaseAuthErrorMessage(error);
    render();
  }
}

async function registerJoinRequest(form) {
  const type = new FormData(form).get("requestType") || authJoinType || "company";
  if (type === "company") return registerCompanyRequest(new FormData(form));
  return registerPublicAccountRequest(form);
}

function publicRegistrationType() {
  const path = location.pathname.replace(/\/+$/, "").toLowerCase();
  if (path.endsWith("/register/supplier")) return "supplier";
  if (path.endsWith("/register/scrap")) return "scrapDealer";
  if (path.endsWith("/register/contractor")) return "contractor";
  if (path.endsWith("/register/worker")) return "worker";
  if (path.endsWith("/register/company")) return "company";
  const queryType = new URLSearchParams(location.search).get("register");
  return ["company", "supplier", "scrapDealer", "contractor", "worker"].includes(queryType) ? queryType : "";
}

async function registerPublicAccountRequest(form) {
  const formData = new FormData(form);
  const payload = {};
  formData.forEach((value, key) => {
    if (value instanceof File) {
      if (!value.name) return;
      payload[key] = {
        fileName: value.name,
        fileSize: value.size,
        fileType: value.type,
        note: state.lang === "ar" ? "تم اختيار الملف وسيتم رفعه بعد تفعيل Firebase Storage." : "File selected; upload is finalized after Firebase Storage is enabled."
      };
      return;
    }
    payload[key] = value;
  });
  const requestType = payload.requestType || publicRegistrationType() || "company";
  const email = String(payload.email || "").trim().toLowerCase();
  if (!email || !payload.phone) {
    state.authNotice = state.lang === "ar" ? "أدخل البريد ورقم الجوال" : "Enter email and phone";
    render();
    return;
  }
  if (email === MASTER_ADMIN_EMAIL) {
    state.authNotice = state.lang === "ar" ? "هذا البريد مخصص للمدير الرئيسي." : "This email is reserved for Master Admin.";
    render();
    return;
  }
  if (state.data.joinRequests.some((request) => !recordIsDeleted(request) && String(request.email || "").toLowerCase() === email && request.status === "pending")) {
    state.authNotice = state.lang === "ar" ? "يوجد طلب قيد المراجعة بهذا البريد." : "There is already a pending request for this email.";
    render();
    return;
  }
  const displayName = payload.companyName || payload.supplierName || payload.dealerName || payload.workerName || payload.name || email;
  const request = {
    id: crypto.randomUUID(),
    requestType,
    companyName: requestType === "company" ? payload.companyName : displayName,
    adminName: payload.adminName || payload.contactName || payload.workerName || displayName,
    phone: payload.phone,
    email,
    passwordHash: payload.password ? await hashPassword(payload.password) : "",
    activityType: payload.activityType || payload.specialties || payload.category || payload.specialty || "",
    location: payload.city || payload.location || payload.address || "",
    status: "pending",
    source: "publicRegistration",
    details: payload,
    createdAt: new Date().toISOString()
  };
  state.data.joinRequests.unshift(request);
  audit("created", "joinRequests", request, { oldData: null, newData: request });
  if (window.constructoCloud?.enabled) {
    try {
      await constructoCloud.replaceMasterCollection("joinRequests", state.data.joinRequests);
    } catch (error) {
      console.warn("[Public registration] Cloud save failed; kept locally.", error);
    }
  }
  playEventSound("joinRequest");
  state.authNotice = state.lang === "ar"
    ? "تم إرسال طلب التسجيل للإدارة. لن يتم تفعيل الدخول إلا بعد موافقة Super Admin."
    : "Registration request sent to administration. Access will be enabled after Super Admin approval.";
  persist();
  render();
}

function saveFirebaseConfiguration(form) {
  const values = Object.fromEntries(new FormData(form).entries());
  const config = {
    apiKey: String(values.apiKey || "").trim(),
    projectId: String(values.projectId || "").trim(),
    authDomain: String(values.authDomain || "").trim(),
    appId: String(values.appId || "").trim(),
    storageBucket: String(values.storageBucket || "").trim(),
    messagingSenderId: String(values.messagingSenderId || "").trim(),
    databaseURL: String(values.databaseURL || "").trim()
  };
  if (!config.apiKey || !config.projectId || !config.authDomain) {
    state.authNotice = state.lang === "ar"
      ? "أدخل API Key وProject ID وAuth Domain من إعدادات تطبيق الويب في Firebase."
      : "Enter the API Key, Project ID, and Auth Domain from your Firebase web app settings.";
    render();
    return;
  }
  localStorage.setItem("constructo-firebase-config", JSON.stringify(config));
  location.reload();
}

async function loginAccount(form) {
  const payload = Object.fromEntries(form.entries());
  state.lang = payload.lang || state.lang;
  state.authNotice = "";
  primeLoginSuccessSound();
  const normalizedEmail = String(payload.email || "").trim().toLowerCase();
  const localMaster = state.data.users.find((item) =>
    !recordIsDeleted(item) &&
    (String(item.email || "").trim().toLowerCase() === MASTER_ADMIN_EMAIL || normalizeAppRole(item.role) === "masterAdmin")
  );
  try {
    const cloudSession = await window.constructoCloud?.login(payload.email, payload.password, payload.rememberMe === "on");
    if (cloudSession?.cloud) {
      await completeCloudLogin(cloudSession, true);
      return;
    }

    if (normalizedEmail === MASTER_ADMIN_EMAIL && !localMaster?.passwordHash) {
      stopLoginSuccessSound();
      state.authView = "masterSetup";
      state.authNotice = state.lang === "ar"
        ? "أنشئ كلمة مرور المدير الرئيسي لهذا الجهاز لإكمال الدخول."
        : "Create the Master Admin password for this device to continue.";
      render();
      return;
    }

    const pendingRequest = state.data.joinRequests.find((item) => !recordIsDeleted(item) && item.email.toLowerCase() === payload.email.toLowerCase());
    if (pendingRequest && pendingRequest.passwordHash === await hashPassword(payload.password) && pendingRequest.status !== "active") {
      stopLoginSuccessSound();
      state.authNotice = [accountStatusMessage(pendingRequest.status), pendingRequest.adminMessage].filter(Boolean).join(" ");
      render();
      return;
    }
    const user = state.data.users.find((item) => !recordIsDeleted(item) && item.email.toLowerCase() === normalizedEmail);
    const passwordMatches = user?.passwordHash && user.passwordHash === await hashPassword(payload.password);
    if (!user || !passwordMatches) throw new Error(t("invalidCredentials"));
    if (user.status !== "active") {
      stopLoginSuccessSound();
      state.authNotice = accountStatusMessage(user.status);
      render();
      return;
    }
    const companyId = user.companyId || user.tenantId;
    const company = user.role === "masterAdmin" ? null : state.data.companies.find((item) => item.id === companyId);
    if (company && company.status !== "active") {
      stopLoginSuccessSound();
      state.authNotice = accountStatusMessage(company.status);
      render();
      return;
    }
    user.lastLogin = new Date().toISOString();
    state.session = {
      uid: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      permissions: normalizePermissions(user.permissions, user.role),
      companyId,
      status: user.status,
      loggedInAt: user.lastLogin
    };
    state.currentTenantId = companyId || state.currentTenantId;
    audit("login", "auth", { id: user.id, companyId, name: user.name, email: user.email });
    persist();
    render();
    playLoginSuccessSound();
  } catch (error) {
    stopLoginSuccessSound();
    if (normalizedEmail === MASTER_ADMIN_EMAIL && localMaster?.passwordHash) {
      try {
        const passwordMatches = localMaster.passwordHash === await hashPassword(payload.password);
        if (passwordMatches) {
          localMaster.lastLogin = new Date().toISOString();
          state.session = {
            uid: localMaster.id,
            name: localMaster.name,
            email: localMaster.email,
            role: localMaster.role,
            permissions: normalizePermissions(localMaster.permissions, localMaster.role),
            companyId: localMaster.companyId || "",
            status: localMaster.status || "active",
            loggedInAt: localMaster.lastLogin
          };
          state.currentTenantId = localMaster.companyId || state.currentTenantId;
          audit("login", "auth", { id: localMaster.id, name: localMaster.name, email: localMaster.email });
          persist();
          render();
          playLoginSuccessSound();
          return;
        }
      } catch (fallbackError) {
        console.error("[Auth] Local master fallback failed.", fallbackError);
      }
    }
    if (normalizedEmail === MASTER_ADMIN_EMAIL && (!window.constructoCloud?.enabled || ["auth/user-not-found", "auth/invalid-credential", "auth/wrong-password", "auth/invalid-login-credentials"].includes(error.code))) {
      state.authView = "masterSetup";
      state.authNotice = state.lang === "ar"
        ? "حساب المدير الرئيسي غير مهيأ بعد. أنشئ كلمة المرور أو أكمل ربطه من هذه الشاشة."
        : "The Master Admin account is not configured yet. Create the password or finish linking it here.";
      render();
      return;
    }
    state.authNotice = error.code === "auth/user-disabled"
      ? accountStatusMessage("suspended")
      : firebaseAuthErrorMessage(error);
    render();
  }
}

async function setupLocalMasterAccount(form) {
  const formData = form instanceof FormData ? form : new FormData(form);
  const values = Object.fromEntries(formData.entries());
  const password = String(values.password || "");
  const confirmPassword = String(values.confirmPassword || "");
  if (password.length < 8) {
    state.authNotice = state.lang === "ar"
      ? "يجب ألا تقل كلمة المرور عن 8 أحرف."
      : "Password must be at least 8 characters.";
      render();
      return;
  }
  if (password !== confirmPassword) {
    state.authNotice = t("passwordMismatch");
    render();
    return;
  }

  let master = state.data.users.find((item) =>
    !recordIsDeleted(item) &&
    (String(item.email || "").trim().toLowerCase() === MASTER_ADMIN_EMAIL || normalizeAppRole(item.role) === "masterAdmin")
  );
  if (master?.passwordHash) {
    state.authView = "login";
    state.authNotice = state.lang === "ar"
      ? "حساب المدير الرئيسي مهيأ بالفعل. سجّل الدخول بكلمة المرور الحالية."
      : "The Master Admin account is already configured. Sign in with its current password.";
    render();
    return;
  }

  if (!master) {
    master = {
      id: crypto.randomUUID(),
      tenantId: "master",
      companyId: "",
      name: state.lang === "ar" ? "المدير الرئيسي" : "Master Admin",
      email: MASTER_ADMIN_EMAIL,
      role: "masterAdmin",
      permissions: defaultPermissionsForRole("masterAdmin"),
      status: "active",
      createdAt: new Date().toISOString()
    };
    state.data.users.unshift(master);
  }
  if (window.constructoCloud?.enabled) {
    try {
      const cloudSession = await window.constructoCloud.setupMasterAccount(MASTER_ADMIN_EMAIL, password);
      await completeCloudLogin(cloudSession, true);
      return;
    } catch (error) {
      console.error("[Auth] Firebase master setup failed, falling back to local master.", error);
      state.authNotice = state.lang === "ar"
        ? `تعذر إنشاء حساب الماستر على Firebase: ${firebaseAuthErrorMessage(error)}`
        : `Could not create the Master Admin account in Firebase: ${firebaseAuthErrorMessage(error)}`;
    }
  }
  master.email = MASTER_ADMIN_EMAIL;
  master.role = "masterAdmin";
  master.status = "active";
  master.tenantId = "master";
  master.companyId = "";
  master.passwordHash = await hashPassword(password);
  master.updatedAt = new Date().toISOString();

  state.session = {
    uid: master.id,
    name: master.name,
    email: master.email,
    role: "masterAdmin",
    permissions: normalizePermissions(master.permissions, "masterAdmin"),
    companyId: "",
    status: "active",
    loggedInAt: new Date().toISOString()
  };
  state.authView = "login";
  state.authNotice = "";
  state.activeModule = "dashboard";
  audit("login", "auth", { id: master.id, name: master.name, email: master.email });
  persist();
  render();
  playLoginSuccessSound();
}

async function syncCloudAdministrationData() {
  if (!window.constructoCloud?.enabled) return;
  firebaseSyncState = { status: "loading", fromCache: false, error: "" };
  if (state.session) render();
  try {
  if (currentRole() === "masterAdmin") {
    const [requests, companies, users, messages, auditLogs] = await Promise.all([
      constructoCloud.loadCollection("joinRequests"),
      constructoCloud.loadCollection("companies"),
      constructoCloud.loadCollection("users"),
      constructoCloud.loadCollection("companyMessages"),
      constructoCloud.loadCompanyAuditLogs("*")
    ]);
    state.data.joinRequests = requests;
    state.data.companies = companies;
    state.data.users = users;
    state.data.companyMessages = messages;
    state.audit = auditLogs;
    const securityLogs = await Promise.all(
      companies.map((company) => constructoCloud.loadCompanyModule(company.id, "securityLog"))
    );
    state.securityLog = securityLogs.flat().sort((a, b) => String(b.at).localeCompare(String(a.at)));
  } else {
    const [company, messages, securityLog, users, auditLogs, chats, chatMessages] = await Promise.all([
      constructoCloud.getCompany(tenantId()),
      constructoCloud.loadCompanyMessages(tenantId()),
      constructoCloud.loadCompanyModule(tenantId(), "securityLog"),
      canViewModule("teamUsers") || canViewModule("messages")
        ? constructoCloud.loadCompanyUsers(tenantId())
        : Promise.resolve([{ id: state.session.uid, ...state.session }]),
      canPerform("audit", "view") ? constructoCloud.loadCompanyAuditLogs(tenantId()) : Promise.resolve([]),
      canViewModule("messages") ? constructoCloud.loadCompanyChats(tenantId()) : Promise.resolve([]),
      canViewModule("messages") ? constructoCloud.loadCompanyChatMessages(tenantId()) : Promise.resolve([])
    ]);
    if (company) {
      const index = state.data.companies.findIndex((item) => item.id === company.id);
      if (index >= 0) state.data.companies[index] = company;
      else state.data.companies.push(company);
    }
    state.data.companyMessages = messages;
    state.securityLog = securityLog;
    state.audit = auditLogs;
    state.data.users = users.map((user) => ({
      ...user,
      role: normalizeAppRole(user.role),
      permissions: normalizePermissions(user.permissions, user.role)
    }));
    state.data.chats = chats;
    state.data.chatMessages = chatMessages;
    const operationalCollections = Object.keys(state.data).filter((name) =>
      !["companies", "users", "joinRequests", "companyMessages", "chats", "chatMessages"].includes(name)
      && Array.isArray(state.data[name])
      && canPerform(moduleIdForCollection(name), "view")
    );
    const cloudCollections = await Promise.all(
      operationalCollections.map((name) => constructoCloud.loadCompanyModule(tenantId(), name))
    );
    operationalCollections.forEach((name, index) => {
      state.data[name] = cloudCollections[index];
    });
    hydrateSiteReportImages(state.data);
  }
    firebaseSyncState = { status: "connected", fromCache: false, error: "" };
    persist();
  } catch (error) {
    firebaseSyncState = {
      status: "error",
      fromCache: true,
      error: error.message || String(error)
    };
    persist();
    throw error;
  }
}

function stopCompanyDataSubscriptions() {
  stopCompanySubscriptions.forEach((unsubscribe) => {
    try {
      unsubscribe?.();
    } catch {
      // Subscription may already be closed.
    }
  });
  stopCompanySubscriptions = [];
}

function scheduleRealtimeRender(metadata = {}) {
  firebaseSyncState = {
    status: metadata.fromCache ? "offline" : "connected",
    fromCache: Boolean(metadata.fromCache),
    error: ""
  };
  window.clearTimeout(realtimeRenderTimer);
  realtimeRenderTimer = window.setTimeout(() => {
    persist();
    render();
  }, 90);
}

function handleRealtimeError(error) {
  firebaseSyncState = {
    status: "error",
    fromCache: true,
    error: error?.message || String(error)
  };
  window.clearTimeout(realtimeRenderTimer);
  realtimeRenderTimer = window.setTimeout(render, 90);
}

function startCompanyDataSubscriptions() {
  stopCompanyDataSubscriptions();
  if (!window.constructoCloud?.enabled || !state.session) return;

  if (currentRole() === "masterAdmin") {
    const masterCollections = ["companies", "users", "joinRequests", "companyMessages"];
    masterCollections.forEach((collection) => {
      stopCompanySubscriptions.push(constructoCloud.subscribeCollection(
        collection,
        (records, metadata) => {
          state.data[collection] = records;
          scheduleRealtimeRender(metadata);
        },
        handleRealtimeError
      ));
    });
    stopCompanySubscriptions.push(constructoCloud.subscribeCompanyAuditLogs(
      "*",
      (entries, metadata) => {
        state.audit = entries;
        scheduleRealtimeRender(metadata);
      },
      handleRealtimeError
    ));
    return;
  }

  const companyId = tenantId();
  stopCompanySubscriptions.push(constructoCloud.subscribeCompany(
    companyId,
    (company, metadata) => {
      if (company) {
        const index = state.data.companies.findIndex((item) => item.id === company.id);
        if (index >= 0) state.data.companies[index] = company;
        else state.data.companies.push(company);
      }
      scheduleRealtimeRender(metadata);
    },
    handleRealtimeError
  ));

  if (canViewModule("teamUsers") || canViewModule("messages")) {
    stopCompanySubscriptions.push(constructoCloud.subscribeCompanyUsers(
      companyId,
      (users, metadata) => {
        state.data.users = users.map((user) => ({
          ...user,
          role: normalizeAppRole(user.role),
          permissions: normalizePermissions(user.permissions, user.role)
        }));
        scheduleRealtimeRender(metadata);
      },
      handleRealtimeError
    ));
  }

  if (canPerform("audit", "view")) {
    stopCompanySubscriptions.push(constructoCloud.subscribeCompanyAuditLogs(
      companyId,
      (entries, metadata) => {
        state.audit = entries;
        scheduleRealtimeRender(metadata);
      },
      handleRealtimeError
    ));
  }

  stopCompanySubscriptions.push(constructoCloud.subscribeCompanyMessages(
    companyId,
    (messages, metadata) => {
      state.data.companyMessages = messages;
      scheduleRealtimeRender(metadata);
    },
    handleRealtimeError
  ));

  const operationalCollections = Object.keys(state.data).filter((name) =>
    !["companies", "users", "joinRequests", "companyMessages", "chats", "chatMessages"].includes(name)
    && Array.isArray(state.data[name])
    && canPerform(moduleIdForCollection(name), "view")
  );
  operationalCollections.forEach((collection) => {
    stopCompanySubscriptions.push(constructoCloud.subscribeCompanyModule(
      companyId,
      collection,
      (records, metadata) => {
        state.data[collection] = records;
        if (["siteReports", "siteReportImages"].includes(collection)) hydrateSiteReportImages(state.data);
        scheduleRealtimeRender(metadata);
      },
      handleRealtimeError
    ));
  });
}

function labelFor(field) {
  const map = {
    name: state.lang === "ar" ? "الاسم" : "Name",
    status: t("status"),
    role: t("role"),
    employee: state.lang === "ar" ? "الموظف" : "Employee",
    project: state.lang === "ar" ? "المشروع" : "Project",
    projectId: state.lang === "ar" ? "المشروع" : "Project",
    amount: state.lang === "ar" ? "المبلغ" : "Amount",
    value: state.lang === "ar" ? "القيمة" : "Value",
    date: state.lang === "ar" ? "التاريخ" : "Date",
    employeeNumber: t("employeeNumber"),
    employeeId: state.lang === "ar" ? "الموظف" : "Employee",
    phone: state.lang === "ar" ? "الهاتف" : "Phone",
    jobTitle: state.lang === "ar" ? "المسمى الوظيفي" : "Job title",
    salary: t("baseSalary"),
    hireDate: t("hireDate"),
    imageUrl: t("employeeImage"),
    reason: t("reason"),
    notes: t("notes"),
    month: t("month"),
    hours: t("hoursCount"),
    hourlyRate: t("hourlyRate"),
    description: state.lang === "ar" ? "الوصف" : "Description",
    custodyInfo: t("fromCustody"),
    contractorId: state.lang === "ar" ? "المقاول" : "Contractor",
    specialty: t("specialty"),
    relationshipStart: t("relationshipStart"),
    contractNumber: t("contractNumber"),
    billingType: t("billingType"),
    quantity: t("quantity"),
    unitPrice: t("unitPrice"),
    total: t("total"),
    paymentMethod: t("paymentMethod"),
    receiptNumber: t("receiptNumber"),
    contractDescription: t("contractDescription"),
    contractValue: t("contractValue"),
    file: t("contractFile"),
    extractNumber: t("extractNumber"),
    extractDate: t("extractDate"),
    extractValue: t("extractValue"),
    clientName: t("clientName"),
    paidAmount: t("paidAmount"),
    moneyReceived: t("moneyReceived"),
    transactionNumber: t("transactionNumber"),
    supplierName: t("supplierName"),
    invoiceNumber: t("invoiceNumber"),
    invoiceImage: state.lang === "ar" ? "صورة الفاتورة" : "Invoice image",
    employeeName: state.lang === "ar" ? "اسم الموظف" : "Employee name",
    imageCount: t("imageCount"),
    category: t("expenseType"),
    title: t("reportTitle"),
    images: t("reportImages"),
    residencyStartDate: t("residencyStartDate"),
    residencyEndDate: t("residencyEndDate"),
    residencyNotes: t("residencyNotes"),
    assetType: t("assetType"),
    assetName: t("assetName"),
    assetCode: t("assetCode"),
    purchaseDate: t("purchaseDate"),
    purchaseValue: t("purchaseValue"),
    attachment: t("assetAttachment"),
    plateNumber: t("plateNumber"),
    vehicleType: t("vehicleType"),
    vehicleModel: t("vehicleModel"),
    licenseExpiryDate: t("licenseExpiryDate"),
    insuranceDate: t("insuranceDate"),
    inspectionDate: t("inspectionDate")
  };
  return map[field] || field.replace(/([A-Z])/g, " $1").replace(/^./, (char) => char.toUpperCase());
}

function currentRole() {
  return normalizeAppRole(state.session?.role || "masterAdmin");
}

function currentUserRecord() {
  const uid = state.session?.uid || state.session?.id;
  const email = String(state.session?.email || "").trim().toLowerCase();
  return state.data.users.find((user) =>
    (uid && user.id === uid) ||
    (email && String(user.email || "").trim().toLowerCase() === email)
  ) || null;
}

function currentActor() {
  const user = currentUserRecord();
  return {
    id: state.session?.uid || state.session?.id || user?.id || "local-user",
    name: state.session?.name || user?.name || state.session?.email || "User",
    email: state.session?.email || user?.email || "",
    role: currentRole()
  };
}

function activePermissions() {
  if (["masterAdmin", "companyOwner", "admin"].includes(currentRole())) {
    return defaultPermissionsForRole(currentRole());
  }
  const user = currentUserRecord();
  return normalizePermissions(state.session?.permissions || user?.permissions, currentRole());
}

function canPerform(moduleId, action = "view") {
  const role = currentRole();
  if (role === "masterAdmin") return true;
  const definition = moduleDefs.find((module) => module.id === moduleId);
  if (definition?.masterOnly || !featureEnabled(moduleId)) return false;
  if (["companyOwner", "admin"].includes(role)) return true;
  return activePermissions()?.[moduleId]?.[action] === true;
}

function currentCompany() {
  return state.data.companies.find((company) => company.id === tenantId());
}

function featureEnabled(featureId) {
  if (currentRole() === "masterAdmin") return true;
  const company = currentCompany();
  return company?.features?.[featureId] !== false;
}

function canViewModule(moduleId) {
  if (moduleId === "deletedItems") {
    if (["masterAdmin", "companyOwner", "admin"].includes(currentRole())) return true;
    return Object.values(activePermissions() || {}).some((permissions) => permissions?.delete === true);
  }
  return canPerform(moduleId, "view");
}

function canEditModule(moduleId) {
  return canPerform(moduleId, "edit") || canPerform(moduleId, "add");
}

function canDeleteModule(moduleId) {
  return canPerform(moduleId, "delete");
}

function canExportModule(moduleId, format) {
  return canPerform(moduleId, format === "pdf" ? "exportPdf" : "exportExcel");
}

function finishLoginIntro() {
  loginIntroCompleted = true;
  sessionStorage.setItem("constructo-login-intro-seen", "1");
  const screen = document.querySelector(".login-screen");
  const video = document.querySelector("#login-intro-video");
  const cinematic = document.querySelector(".login-cinematic");
  const card = document.querySelector(".login-card");
  video?.pause();
  cinematic?.setAttribute("aria-hidden", "true");
  card?.removeAttribute("inert");
  card?.removeAttribute("aria-hidden");
  screen?.classList.remove("intro-playing");
  screen?.classList.add("intro-complete");
  window.setTimeout(() => {
    document.querySelector('#login-form input[name="email"], #register-form input[name="companyName"]')?.focus();
  }, 950);
}

function setupLoginIntro() {
  if (loginIntroCompleted) return;
  const video = document.querySelector("#login-intro-video");
  const skip = document.querySelector("[data-skip-login-intro]");
  if (!video) return;

  if (!animationsAllowed()) {
    finishLoginIntro();
    return;
  }

  let fallbackTimer;
  const scheduleFallback = () => {
    window.clearTimeout(fallbackTimer);
    const duration = Number.isFinite(video.duration) ? video.duration * 1000 + 500 : 8000;
    fallbackTimer = window.setTimeout(finishLoginIntro, Math.min(Math.max(duration, 1400), 4500));
  };
  video.addEventListener("loadedmetadata", scheduleFallback, { once: true });
  video.addEventListener("ended", finishLoginIntro, { once: true });
  video.addEventListener("error", finishLoginIntro, { once: true });
  skip?.addEventListener("click", finishLoginIntro, { once: true });
  scheduleFallback();
  video.play().catch(() => window.setTimeout(finishLoginIntro, 320));
}

function renderGoogleButton() {
  return `
    <button class="google-auth-button" type="button" data-action="google">
      <span aria-hidden="true">G</span>
      ${t("googleAccount")}
    </button>
  `;
}

function publicRegistrationMeta(type = publicRegistrationType()) {
  const meta = {
    company: {
      title: state.lang === "ar" ? "تسجيل شركة مقاولات" : "Register construction company",
      subtitle: state.lang === "ar" ? "أرسل طلب انضمام شركتك وسيتم تفعيل الحساب بعد موافقة الإدارة." : "Submit your company request. Access is enabled after admin approval.",
      fields: [
        ["companyName", t("companyName"), "text", true],
        ["adminName", t("adminName"), "text", true],
        ["phone", t("mobile"), "tel", true],
        ["email", t("email"), "email", true],
        ["password", t("password"), "password", true],
        ["activityType", t("activityType"), "text", true],
        ["city", t("cityCountry"), "text", true]
      ]
    },
    supplier: {
      title: state.lang === "ar" ? "تسجيل مورد" : "Register supplier",
      subtitle: state.lang === "ar" ? "سجل شركتك كمورد ليتم عرضك على شركات المقاولات بعد الموافقة." : "Register as a supplier for approval and marketplace visibility.",
      fields: [
        ["supplierName", state.lang === "ar" ? "اسم شركة المورد" : "Supplier company", "text", true],
        ["contactName", state.lang === "ar" ? "اسم المسؤول" : "Contact person", "text", true],
        ["phone", t("mobile"), "tel", true],
        ["email", t("email"), "email", true],
        ["city", state.lang === "ar" ? "المدينة" : "City", "text", true],
        ["specialty", state.lang === "ar" ? "التخصص" : "Specialty", "text", true],
        ["commercialRegister", state.lang === "ar" ? "السجل التجاري" : "Commercial register", "text", true],
        ["taxNumber", state.lang === "ar" ? "رقم الضريبة" : "Tax number", "text", false],
        ["activityDescription", state.lang === "ar" ? "وصف النشاط" : "Activity description", "textarea", false],
        ["logoNote", state.lang === "ar" ? "رفع شعار الشركة" : "Company logo", "file", false],
        ["catalogNote", state.lang === "ar" ? "رفع الكتالوج" : "Catalog file", "file", false],
        ["documentsNote", state.lang === "ar" ? "رفع المستندات" : "Documents", "file", false]
      ]
    },
    scrapDealer: {
      title: state.lang === "ar" ? "تسجيل تاجر سكراب" : "Register scrap dealer",
      subtitle: state.lang === "ar" ? "سجل بياناتك وتصنيفات المواد والأسعار التقريبية ليتم اعتمادك." : "Submit categories and indicative prices for approval.",
      fields: [
        ["dealerName", state.lang === "ar" ? "اسم التاجر/الجهة" : "Dealer name", "text", true],
        ["phone", t("mobile"), "tel", true],
        ["email", t("email"), "email", true],
        ["city", state.lang === "ar" ? "المدينة" : "City", "text", true],
        ["category", state.lang === "ar" ? "التصنيفات" : "Categories", "text", true],
        ["approxPrices", state.lang === "ar" ? "الأسعار التقريبية" : "Approximate prices", "textarea", false],
        ["imageNotes", state.lang === "ar" ? "وصف الصور أو المواد" : "Images/material notes", "textarea", false]
      ]
    },
    contractor: {
      title: state.lang === "ar" ? "تسجيل مقاول" : "Register contractor",
      subtitle: state.lang === "ar" ? "أرسل ملف المقاول ليتم اعتماده وإظهاره داخل سوق المقاولات." : "Submit the contractor profile for marketplace approval.",
      fields: [
        ["contractorName", state.lang === "ar" ? "اسم المقاول" : "Contractor name", "text", true],
        ["phone", t("mobile"), "tel", true],
        ["email", t("email"), "email", true],
        ["city", state.lang === "ar" ? "المدينة" : "City", "text", true],
        ["activityType", state.lang === "ar" ? "نوع النشاط" : "Activity type", "text", true],
        ["workersCount", state.lang === "ar" ? "عدد العمال" : "Workers count", "number", false],
        ["experienceYears", state.lang === "ar" ? "سنوات الخبرة" : "Experience years", "number", false],
        ["previousProjects", state.lang === "ar" ? "المشاريع السابقة" : "Previous projects", "textarea", false],
        ["portfolioNote", state.lang === "ar" ? "صور الأعمال السابقة" : "Previous work images", "file", false],
        ["commercialRegister", state.lang === "ar" ? "رفع السجل التجاري" : "Commercial register file", "file", false]
      ]
    },
    worker: {
      title: state.lang === "ar" ? "تسجيل عامل" : "Register worker",
      subtitle: state.lang === "ar" ? "أرسل بيانات العامل ليتم اعتمادها وإتاحتها للشركات." : "Submit worker profile for admin approval.",
      fields: [
        ["workerName", state.lang === "ar" ? "الاسم" : "Name", "text", true],
        ["phone", t("mobile"), "tel", true],
        ["nationality", state.lang === "ar" ? "الجنسية" : "Nationality", "text", true],
        ["profession", state.lang === "ar" ? "المهنة" : "Profession", "text", true],
        ["experience", state.lang === "ar" ? "الخبرة" : "Experience", "text", false],
        ["city", state.lang === "ar" ? "المدينة" : "City", "text", true],
        ["expectedSalary", state.lang === "ar" ? "الراتب المتوقع" : "Expected salary", "number", false],
        ["photoNote", state.lang === "ar" ? "صورة شخصية" : "Personal photo", "file", false],
        ["identityNote", state.lang === "ar" ? "رفع الهوية أو الإقامة" : "ID/residency file", "file", false],
        ["certificatesNote", state.lang === "ar" ? "الشهادات" : "Certificates", "file", false]
      ]
    }
  };
  return meta[type] || meta.company;
}

function renderPublicRegistration() {
  const type = publicRegistrationType() || "company";
  const meta = publicRegistrationMeta(type);
  const links = [
    ["company", "/register/company", state.lang === "ar" ? "شركة" : "Company"],
    ["supplier", "/register/supplier", state.lang === "ar" ? "مورد" : "Supplier"],
    ["scrapDealer", "/register/scrap", state.lang === "ar" ? "سكراب" : "Scrap"],
    ["contractor", "/register/contractor", state.lang === "ar" ? "مقاول" : "Contractor"],
    ["worker", "/register/worker", state.lang === "ar" ? "عامل" : "Worker"]
  ];
  return `
    <main class="public-register-screen" dir="${state.lang === "ar" ? "rtl" : "ltr"}">
      <section class="public-register-card">
        <div class="public-register-brand">
          <span class="brand-mark">CA</span>
          <div>
            <strong>CONSTRUCTO AI ERP</strong>
            <small>${state.lang === "ar" ? "تسجيل خارجي آمن بدون دخول للنظام" : "Secure public registration without system access"}</small>
          </div>
        </div>
        <div class="public-register-tabs">
          ${links.map(([id, href, label]) => `<a class="${id === type ? "active" : ""}" href="${href}">${label}</a>`).join("")}
        </div>
        ${state.authNotice ? `<div class="auth-notice">${escapeHtml(state.authNotice)}</div>` : ""}
        <h1>${escapeHtml(meta.title)}</h1>
        <p class="muted">${escapeHtml(meta.subtitle)}</p>
        <form id="public-register-form">
          <input type="hidden" name="requestType" value="${escapeHtml(type)}" />
          <div class="form-grid">
            ${meta.fields.map(([name, label, fieldType, required]) => `
              <div class="field ${fieldType === "textarea" || fieldType === "file" ? "field-full" : ""}">
                <label>${escapeHtml(label)}</label>
                ${fieldType === "textarea"
                  ? `<textarea name="${name}" ${required ? "required" : ""}></textarea>`
                  : `<input name="${name}" type="${fieldType}" ${fieldType === "file" ? 'accept=".pdf,.jpg,.jpeg,.png,.webp,.doc,.docx,.xls,.xlsx"' : ""} ${required ? "required" : ""} ${name === "password" ? 'minlength="8" autocomplete="new-password"' : ""} />`}
              </div>
            `).join("")}
          </div>
          <button class="primary auth-submit" type="submit">${state.lang === "ar" ? "إرسال الطلب للإدارة" : "Send request to admin"}</button>
          <a class="auth-back-button public-login-link" href="/">${state.lang === "ar" ? "العودة إلى تسجيل الدخول" : "Back to login"}</a>
        </form>
      </section>
    </main>
  `;
}

function hasConfiguredLocalMaster() {
  return state.data.users.some((item) =>
    !recordIsDeleted(item) &&
    (String(item.email || "").trim().toLowerCase() === MASTER_ADMIN_EMAIL || normalizeAppRole(item.role) === "masterAdmin") &&
    Boolean(item.passwordHash)
  );
}

function renderAuthForm() {
  if (state.authView === "firebaseSetup") {
    const config = window.CONSTRUCTO_FIREBASE_CONFIG || {};
    return `
      <form id="firebase-config-form">
        <div class="field"><label>Firebase API Key</label><input name="apiKey" value="${escapeHtml(config.apiKey || "")}" required dir="ltr" /></div>
        <div class="field"><label>Project ID</label><input name="projectId" value="${escapeHtml(config.projectId || "saasmo1")}" required dir="ltr" /></div>
        <div class="field"><label>Auth Domain</label><input name="authDomain" value="${escapeHtml(config.authDomain || "saasmo1.firebaseapp.com")}" required dir="ltr" /></div>
        <div class="field"><label>App ID</label><input name="appId" value="${escapeHtml(config.appId || "")}" dir="ltr" /></div>
        <div class="field"><label>Storage Bucket</label><input name="storageBucket" value="${escapeHtml(config.storageBucket || "")}" dir="ltr" /></div>
        <div class="field"><label>Messaging Sender ID</label><input name="messagingSenderId" value="${escapeHtml(config.messagingSenderId || "")}" dir="ltr" /></div>
        <input name="databaseURL" type="hidden" value="${escapeHtml(config.databaseURL || "")}" />
        <button class="primary auth-submit" type="submit">${state.lang === "ar" ? "حفظ وربط Firebase" : "Save and connect Firebase"}</button>
        <button class="auth-back-button" type="button" data-auth-view="login">${state.lang === "ar" ? "العودة لتسجيل الدخول" : "Back to login"}</button>
      </form>
    `;
  }
  if (state.authView === "reset") {
    return `
      <form id="reset-password-form">
        <div class="field"><label>${t("email")}</label><input name="email" type="email" autocomplete="email" required /></div>
        <button class="primary auth-submit" type="submit">${t("sendResetLink")}</button>
        ${renderGoogleButton()}
        <button class="auth-back-button" type="button" data-auth-view="login">${t("backToLogin")}</button>
      </form>
    `;
  }
  if (state.authView === "confirmReset") {
    return `
      <form id="confirm-password-reset-form">
        <div class="field"><label>${t("newPassword")}</label><input name="password" type="password" minlength="8" autocomplete="new-password" required /></div>
        <div class="field"><label>${t("confirmPassword")}</label><input name="confirmPassword" type="password" minlength="8" autocomplete="new-password" required /></div>
        <button class="primary auth-submit" type="submit">${t("resetPassword")}</button>
        <button class="auth-back-button" type="button" data-auth-view="login">${t("backToLogin")}</button>
      </form>
    `;
  }
  if (state.authView === "masterSetup") {
    return `
      <form id="master-setup-form">
        <div class="auth-setup-note">
          <strong>${state.lang === "ar" ? "تهيئة حساب المدير الرئيسي" : "Set up Master Admin"}</strong>
          <p>${state.lang === "ar" ? "هذا الإعداد يتم مرة واحدة على هذا الجهاز. احتفظ بكلمة المرور في مكان آمن." : "This is a one-time setup for this device. Keep the password in a safe place."}</p>
        </div>
        <div class="field"><label>${t("email")}</label><input name="email" type="email" value="${MASTER_ADMIN_EMAIL}" readonly dir="ltr" /></div>
        <div class="field"><label>${t("newPassword")}</label><input name="password" type="password" minlength="8" autocomplete="new-password" required /></div>
        <div class="field"><label>${t("confirmPassword")}</label><input name="confirmPassword" type="password" minlength="8" autocomplete="new-password" required /></div>
        <button class="primary auth-submit" type="button" data-master-setup-submit>${state.lang === "ar" ? "إنشاء الحساب والدخول" : "Create account and sign in"}</button>
        <button class="auth-back-button" type="button" data-auth-view="login">${t("backToLogin")}</button>
      </form>
    `;
  }
  if (state.authView === "googleLink") {
    return `
      <form id="google-link-form">
        <div class="field"><label>${t("email")}</label><input name="email" type="email" value="${escapeHtml(googleLinkEmail)}" readonly /></div>
        <div class="field"><label>${t("password")}</label><input name="password" type="password" autocomplete="current-password" required /></div>
        <button class="primary auth-submit" type="submit">${t("linkGoogleAccount")}</button>
        <button class="auth-back-button" type="button" data-auth-view="login">${t("backToLogin")}</button>
      </form>
    `;
  }
  if (state.authView === "register") {
    const joinLinks = [
      ["company", state.lang === "ar" ? "شركة" : "Company"],
      ["supplier", state.lang === "ar" ? "مورد" : "Supplier"],
      ["scrapDealer", state.lang === "ar" ? "سكراب" : "Scrap"],
      ["contractor", state.lang === "ar" ? "مقاول" : "Contractor"],
      ["worker", state.lang === "ar" ? "عامل" : "Worker"]
    ];
    const meta = publicRegistrationMeta(authJoinType);
    const companyFields = [
      ["companyName", t("companyName"), "text", true],
      ["adminName", t("adminName"), "text", true],
      ["phone", t("mobile"), "tel", true],
      ["email", t("email"), "email", true],
      ["password", t("password"), "password", true],
      ["activityType", t("activityType"), "text", true],
      ["location", t("cityCountry"), "text", true]
    ];
    const fields = authJoinType === "company" ? companyFields : meta.fields;
    return `
      <form id="register-form">
        <div class="join-type-tabs">
          ${joinLinks.map(([id, label]) => `<button type="button" class="${authJoinType === id ? "active" : ""}" data-auth-join-type="${id}">${label}</button>`).join("")}
        </div>
        <input type="hidden" name="requestType" value="${escapeHtml(authJoinType)}" />
        <div class="form-grid">
          ${fields.map(([name, label, fieldType, required]) => `
            <div class="field ${fieldType === "textarea" || fieldType === "file" ? "field-full" : ""}">
              <label>${escapeHtml(label)}</label>
              ${fieldType === "textarea"
                ? `<textarea name="${name}" ${required ? "required" : ""}></textarea>`
                : `<input name="${name}" type="${fieldType}" ${fieldType === "file" ? 'accept=".pdf,.jpg,.jpeg,.png,.webp,.doc,.docx,.xls,.xlsx"' : ""} ${required ? "required" : ""} ${name === "password" ? 'minlength="8" autocomplete="new-password"' : ""} />`}
            </div>
          `).join("")}
          <div class="field"><label>${t("language")}</label><select name="lang" id="login-lang"><option value="ar">العربية</option><option value="en">English</option></select></div>
        </div>
        <button class="primary auth-submit" type="submit">${authJoinType === "company" ? t("register") : (state.lang === "ar" ? "إرسال الطلب للإدارة" : "Send request to admin")}</button>
        ${renderGoogleButton()}
      </form>
    `;
  }
  return `
    <form id="login-form">
      <div class="field"><label>${t("email")}</label><input name="email" type="email" autocomplete="email" required /></div>
      <div class="field"><label>${t("password")}</label><input name="password" type="password" autocomplete="current-password" required /></div>
      <label class="remember-login"><input name="rememberMe" type="checkbox" checked /> ${state.lang === "ar" ? "تذكرني على هذا الجهاز" : "Remember me on this device"}</label>
      <button class="forgot-password-button" type="button" data-action="reset">${t("forgotPassword")}</button>
      <div class="field"><label>${t("language")}</label><select name="lang" id="login-lang"><option value="ar">العربية</option><option value="en">English</option></select></div>
      <button class="primary auth-submit" type="submit">${t("login")}</button>
      <button class="master-login-button" type="button" data-action="master-login">${state.lang === "ar" ? "دخول المدير الرئيسي" : "Master Admin sign in"}</button>
      ${renderGoogleButton()}
    </form>
  `;
}

function renderLogin() {
  const isRegister = state.authView === "register";
  const showTabs = ["login", "register"].includes(state.authView);
  return `
    <main class="login-screen ${loginIntroCompleted ? "intro-complete" : "intro-playing"}">
      <section class="login-cinematic" aria-label="${state.lang === "ar" ? "مقدمة CONSTRUCTO AI ERP" : "CONSTRUCTO AI ERP introduction"}">
        <video class="login-intro-video" id="login-intro-video" autoplay muted playsinline preload="auto">
          <source src="assets/login-intro.mp4" type="video/mp4" />
        </video>
        <div class="login-video-shade"></div>
        <div class="login-video-brand">
          <span class="brand-mark">CA</span>
          <div>
            <strong>CONSTRUCTO AI ERP</strong>
            <small>${state.lang === "ar" ? "إدارة المقاولات بوضوح وسرعة" : "Construction management with clarity"}</small>
          </div>
        </div>
        <button class="login-skip" type="button" data-skip-login-intro>${state.lang === "ar" ? "تخطي المقدمة" : "Skip intro"}</button>
      </section>
      <section class="login-card" ${loginIntroCompleted ? "" : 'inert aria-hidden="true"'}>
        <div class="login-hero">
          <div class="brand">
            <span class="brand-mark">CA</span>
            <div><strong>CONSTRUCTO AI ERP</strong><small>Enterprise Construction Cloud</small></div>
          </div>
          <h1>${t("loginTitle")}</h1>
          <p>${t("loginSubtitle")}</p>
          <img class="login-worker-animation construction-animation" src="assets/animations/login-worker.svg" alt="" />
          <div class="chart" aria-hidden="true">
            <span class="bar" style="height:42%"></span>
            <span class="bar" style="height:68%"></span>
            <span class="bar" style="height:54%"></span>
            <span class="bar" style="height:88%"></span>
            <span class="bar" style="height:73%"></span>
            <span class="bar" style="height:95%"></span>
          </div>
        </div>
        <div class="login-form">
          <h2>CONSTRUCTO AI ERP</h2>
          <div class="auth-tabs" ${showTabs ? "" : "hidden"}>
            <button type="button" class="${!isRegister ? "active" : ""}" data-auth-view="login">${t("loginTab")}</button>
            <button type="button" class="${isRegister ? "active" : ""}" data-auth-view="register">${t("registerTab")}</button>
          </div>
          ${state.authNotice ? `<div class="auth-notice">${escapeHtml(state.authNotice)}</div>` : ""}
          ${firebaseConnectionMessage() ? `<p class="login-motivation">${escapeHtml(firebaseConnectionMessage())}</p>` : ""}
          ${!window.constructoCloud?.enabled ? `<button class="firebase-setup-button" type="button" data-auth-view="firebaseSetup">${state.lang === "ar" ? "إعداد اتصال Firebase" : "Configure Firebase connection"}</button>` : ""}
          ${renderAuthForm()}
        </div>
      </section>
    </main>
  `;
}

function renderApp() {
  if (!canViewModule(state.activeModule)) {
    state.activeModule = moduleDefs.find((definition) => canViewModule(definition.id))?.id || "dashboard";
  }
  const currentCompany = state.data.companies.find((company) => company.id === state.currentTenantId) || state.data.companies[0];
  const tenantOptions = state.data.companies
    .filter((company) => !recordIsDeleted(company))
    .map((company) => `<option value="${company.id}" ${company.id === state.currentTenantId ? "selected" : ""}>${company.name}</option>`)
    .join("");

  return `
    <div class="app">
      <aside class="sidebar">
        <button class="mobile-menu-close" type="button" data-close-mobile-nav aria-label="${state.lang === "ar" ? "إغلاق القائمة" : "Close menu"}">×</button>
        <div class="brand">
          <span class="brand-mark">CA</span>
          <div><strong>CONSTRUCTO AI ERP</strong><small>${t(state.session?.role || "masterAdmin")}</small></div>
        </div>
        ${currentRole() === "masterAdmin" ? `<div class="tenant-switcher"><label>${t("company")}</label><select id="tenant-select">${tenantOptions}</select></div>` : ""}
        <nav class="nav">${moduleDefs.filter((module) => canViewModule(module.id)).map(renderNavButton).join("")}</nav>
      </aside>
      <button class="mobile-nav-backdrop" type="button" data-close-mobile-nav aria-label="${state.lang === "ar" ? "إغلاق القائمة" : "Close menu"}"></button>
      <main class="main">
        <header class="topbar">
          <div class="topbar-heading">
            <button class="mobile-menu-toggle" type="button" data-mobile-nav-toggle aria-label="${state.lang === "ar" ? "فتح القائمة" : "Open menu"}">☰</button>
            <div>
              <h1>${activeDef().titleKey ? t(activeDef().titleKey) : ""}</h1>
            <p class="muted">${state.activeModule === "dashboard" ? t("executivePanel") : (currentCompany?.name || "")}</p>
            </div>
          </div>
          <div class="actions">
            <select class="language" id="lang-select"><option value="ar">العربية</option><option value="en">English</option></select>
            ${featureEnabled("excelExport") && canExportModule(state.activeModule, "excel") ? `<button id="export-btn">${t("export")} Excel</button>` : ""}
            ${featureEnabled("pdfExport") && canExportModule(state.activeModule, "pdf") ? `<button id="pdf-btn">${t("printPdf")}</button>` : ""}
            ${canExportModule(state.activeModule, "pdf") ? `<button id="print-btn">${t("print")}</button>` : ""}
            ${featureEnabled("whatsapp") ? `<button id="whatsapp-btn">${t("shareWhatsApp")}</button>` : ""}
            <button id="logout-btn">${t("logout")}</button>
          </div>
        </header>
        ${renderFirebaseSyncBanner()}
        ${renderActiveModule()}
      </main>
    </div>
    ${renderAssistantWidget()}
    ${modal ? renderModal() : ""}
  `;
}

function renderFirebaseSyncBanner() {
  if (!window.constructoCloud?.enabled || firebaseSyncState.status === "connected") return "";
  if (firebaseSyncState.status === "loading") {
    return `<div class="firebase-sync-banner is-loading" role="status"><span class="sync-dot"></span>${state.lang === "ar" ? "جارٍ تحميل بيانات الشركة من Firebase..." : "Loading company data from Firebase..."}</div>`;
  }
  if (firebaseSyncState.status === "offline") {
    return `<div class="firebase-sync-banner is-offline" role="status"><span class="sync-dot"></span>${state.lang === "ar" ? "أنت تعمل من النسخة المحلية مؤقتاً حتى يعود الاتصال." : "Working from the local cache until the connection returns."}</div>`;
  }
  if (firebaseSyncState.status === "error") {
    return `<div class="firebase-sync-banner is-error" role="alert"><span class="sync-dot"></span><span>${state.lang === "ar" ? "تعذر تحديث Firebase:" : "Firebase update failed:"} ${escapeHtml(firebaseSyncState.error)}</span></div>`;
  }
  return "";
}

function renderNavButton(def) {
  const unread = def.id === "messages"
    ? unreadMessageCount()
    : def.id === "approvalCenter"
      ? tenantRecords("approvalRequests").filter((request) => request.status === "pending" && (isApprovalReviewer() || request.requestedBy === sessionUserId())).length
      : 0;
  return `<button type="button" class="nav-button ${state.activeModule === def.id ? "active" : ""}" data-module="${def.id}"><span>${def.icon}</span><span>${t(def.titleKey)}</span>${unread ? `<b class="nav-badge">${unread}</b>` : ""}</button>`;
}

function activeDef() {
  return moduleDefs.find((def) => def.id === state.activeModule) || moduleDefs[0];
}

function renderActiveModule() {
  if (state.activeModule === "dashboard") return currentRole() === "masterAdmin" ? renderMasterDashboard() : renderDashboard();
  if (state.activeModule === "joinRequests") return renderJoinRequests();
  if (state.activeModule === "supplierRequests") return renderPublicRequestQueue("supplier");
  if (state.activeModule === "contractorRequests") return renderPublicRequestQueue("contractor");
  if (state.activeModule === "workerApplications") return renderPublicRequestQueue("worker");
  if (state.activeModule === "masterManagement") return renderMasterManagement();
  if (state.activeModule === "masterMessages") return renderMasterMessages();
  if (state.activeModule === "teamUsers") return renderTeamUsers();
  if (state.activeModule === "messages") return renderInternalMessages();
  if (state.activeModule === "inbox") return renderInbox();
  if (state.activeModule === "dailyAttendance") return renderDailyAttendance();
  if (state.activeModule === "payroll") return renderPayroll();
  if (state.activeModule === "advances") return renderCustodyPage();
  if (state.activeModule === "smartAnalytics") return renderSmartAnalytics();
  if (state.activeModule === "aiReports") return renderAiReports();
  if (state.activeModule === "audit") return renderAudit();
  if (state.activeModule === "deletedItems") return renderDeletedItems();
  if (state.activeModule === "settings") return renderSettings();
  if (state.activeModule === "documents") return renderDocumentsPage();
  if (state.activeModule === "inventory") return renderInventoryManagement();
  if (state.activeModule === "quotationAnalysis") return renderQuotationAnalysis();
  if (state.activeModule === "quantitySurvey") return renderQuantitySurvey();
  if (state.activeModule === "approvalCenter") return renderApprovalCenter();
  if (state.activeModule === "marketplace") return renderMarketplace();
  if (state.activeModule === "suppliers") return renderMarketplaceDirectory("suppliers");
  if (state.activeModule === "contractorsMarketplace") return renderMarketplaceDirectory("contractors");
  if (state.activeModule === "workersMarketplace") return renderMarketplaceDirectory("workers");
  return renderCrudModule(activeDef());
}

function renderMetrics(items) {
  return `<section class="metrics">${items.map(([label, value]) => `<article class="metric"><span>${label}</span><strong>${value}</strong></article>`).join("")}</section>`;
}

function pendingRequests() {
  return state.data.joinRequests.filter((request) => !recordIsDeleted(request) && request.status === "pending");
}

function daysUntil(dateValue) {
  if (!dateValue) return null;
  const parts = String(dateValue).split("-").map(Number);
  if (parts.length !== 3 || parts.some((part) => !Number.isFinite(part))) return null;
  const target = new Date(parts[0], parts[1] - 1, parts[2]);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  if (Number.isNaN(target.getTime())) return null;
  return Math.round((target.getTime() - today.getTime()) / 86400000);
}

function importantAlerts() {
  const alerts = [];
  if (isApprovalReviewer()) {
    tenantRecords("approvalRequests")
      .filter((request) => request.status === "pending")
      .slice(0, 5)
      .forEach((request) => alerts.push({
        kind: "approval",
        id: request.id,
        title: request.entityName,
        reference: request.requestedByName,
        date: formatDateTime(request.requestedAt),
        days: 0,
        category: state.lang === "ar" ? `طلب ${approvalActionText(request.action)}` : `${approvalActionText(request.action)} request`
      }));
  }
  tenantRecords("employees")
    .filter((employee) => employee.status !== "resigned" && employee.residencyEndDate)
    .forEach((employee) => {
      const days = daysUntil(employee.residencyEndDate);
      if (days === null || days > 30) return;
      alerts.push({
        kind: "employee",
        id: employee.id,
        title: employee.name,
        reference: employee.employeeNumber,
        date: employee.residencyEndDate,
        days,
        category: t("employeeResidency")
      });
    });
  tenantRecords("fixedAssets")
    .filter((asset) => asset.assetType === "car" && asset.status !== "sold" && asset.licenseExpiryDate)
    .forEach((asset) => {
      const days = daysUntil(asset.licenseExpiryDate);
      if (days === null || days > 30) return;
      alerts.push({
        kind: "asset",
        id: asset.id,
        title: asset.assetName,
        reference: asset.plateNumber || asset.assetCode,
        date: asset.licenseExpiryDate,
        days,
        category: t("vehicleLicense")
      });
    });
  tenantRecords("employeeDocuments")
    .filter((document) => document.expiryDate)
    .forEach((document) => {
      const days = daysUntil(document.expiryDate);
      if (days === null || days > 90) return;
      const employee = employeeById(document.employeeId);
      alerts.push({
        kind: "employee",
        id: document.employeeId,
        title: employee?.name || document.title,
        reference: document.documentType || document.title,
        date: document.expiryDate,
        days,
        category: state.lang === "ar" ? "مستند موظف" : "Employee document"
      });
    });
  inventoryAlerts().forEach((alert) => {
    alerts.push({
      kind: "inventory",
      id: alert.item.id,
      title: alert.item.name,
      reference: inventoryItemCode(alert.item),
      date: `${Number(alert.item.quantity || 0)} ${alert.item.unit || ""}`,
      days: 0,
      category: alert.text
    });
  });
  if (canViewModule("quantitySurvey")) {
    surveyComparisonRows(tenantRecords("companySurveys"), tenantRecords("contractorSurveys"))
      .filter((row) => row.differencePercent > Number(surveyFilters.threshold || 15))
      .slice(0, 4)
      .forEach((row) => {
        alerts.push({
          kind: "survey",
          id: row.projectId,
          title: row.itemName,
          reference: projectById(row.projectId)?.name || "-",
          date: `${row.differencePercent.toFixed(1)}%`,
          days: 0,
          category: state.lang === "ar" ? "انحراف في الحصر" : "Survey deviation"
        });
      });
  }
  if (state.settings.analyticsAlertsEnabled !== false && currentRole() !== "masterAdmin") {
    const analysis = analyticsSnapshot();
    analysis.alerts.slice(0, 2).forEach((message, index) => {
      alerts.push({
        kind: "analytics",
        id: `analytics-${index}`,
        title: message,
        reference: state.lang === "ar" ? "تحليل مالي" : "Financial analysis",
        date: `${analysis.expenseChange > 0 ? "+" : ""}${analysis.expenseChange.toFixed(1)}%`,
        days: 0,
        category: t("smartAnalytics")
      });
    });
  }
  return alerts.sort((left, right) => left.days - right.days);
}

function alertRemainingText(days) {
  if (days < 0) return `${t("expiredSince")} ${Math.abs(days)} ${t("day")}`;
  if (days === 0) return t("expiresToday");
  return `${t("daysRemaining")}: ${days}`;
}

function renderImportantAlerts() {
  const alerts = importantAlerts();
  return `
    <section class="panel important-alerts-panel">
      <div class="panel-head">
        <h2>${t("importantAlerts")}</h2>
        <span class="badge ${alerts.some((alert) => alert.days < 0) ? "danger" : alerts.length ? "warning" : ""}">${alerts.length}</span>
      </div>
      <div class="important-alerts-list">
        ${alerts.map((alert) => `
          <button class="important-alert ${alert.days < 0 ? "is-expired" : "is-warning"}" ${alert.kind === "employee" ? `data-alert-employee="${alert.id}"` : alert.kind === "analytics" ? `data-alert-analytics="${alert.id}"` : alert.kind === "inventory" ? `data-alert-inventory="${alert.id}"` : alert.kind === "survey" ? `data-alert-survey="${alert.id}"` : alert.kind === "approval" ? `data-alert-approval="${alert.id}"` : `data-alert-asset="${alert.id}"`}>
            <span class="alert-status">${alert.kind === "analytics" ? (state.lang === "ar" ? "تنبيه مالي" : "Financial alert") : alert.days < 0 ? t("expired") : t("expiringSoon")}</span>
            <span class="alert-main">
              <strong>${escapeHtml(alert.title)}</strong>
              <small>${escapeHtml(alert.category)} · ${escapeHtml(alert.reference || "-")}</small>
            </span>
            <span class="alert-date">${escapeHtml(alert.date)}</span>
            <span class="alert-days">${alert.kind === "analytics" ? (state.lang === "ar" ? "فتح التحليل" : "Open analysis") : alert.kind === "survey" ? (state.lang === "ar" ? "فتح المقارنة" : "Open comparison") : alert.kind === "approval" ? (state.lang === "ar" ? "مراجعة الطلب" : "Review request") : escapeHtml(alertRemainingText(alert.days))}</span>
          </button>
        `).join("") || `<p class="muted">${state.lang === "ar" ? "لا توجد إقامات أو رخص سيارات قريبة من الانتهاء." : "No residency permits or vehicle licenses are nearing expiry."}</p>`}
      </div>
    </section>
  `;
}

function renderMasterDashboard() {
  const companies = state.data.companies.filter((company) => !recordIsDeleted(company));
  const users = state.data.users.filter((user) => !recordIsDeleted(user));
  const requests = pendingRequests();
  const messages = state.data.companyMessages.filter((message) => !recordIsDeleted(message));
  return `
    ${renderMetrics([
      [t("totalCompanies"), companies.length],
      [t("totalUsers"), users.length],
      [t("newRequests"), requests.length],
      [t("suspendedCompanies"), companies.filter((company) => company.status === "suspended").length]
    ])}
    <section class="workspace">
      <div class="panel">
        <div class="panel-head"><h2>${t("joinRequests")}</h2><button data-module="joinRequests">${t("view")}</button></div>
        ${renderJoinRequestTable(requests.slice(0, 5), true)}
      </div>
      <aside class="panel">
        <div class="panel-head"><h2>${t("privateMessages")}</h2></div>
        <div class="side-grid">${messages.slice(0, 6).map((message) => `<div class="insight"><strong>${escapeHtml(message.title || t(message.type))}</strong><p>${escapeHtml(message.body)}</p><p class="muted">${escapeHtml(state.data.companies.find((company) => company.id === message.companyId)?.name || "-")}</p></div>`).join("") || `<p class="muted">${t("noData")}</p>`}</div>
      </aside>
    </section>
    ${renderRecentDashboardMessages()}
    ${renderImportantAlerts()}
  `;
}

function renderJoinRequestTable(requests, compact = false) {
  if (!requests.length) return `<p class="muted">${t("noData")}</p>`;
  const detailValue = (value) => value && typeof value === "object"
    ? [value.fileName, value.fileSize ? formatFileSize(value.fileSize) : ""].filter(Boolean).join(" · ")
    : value;
  const typeText = (type) => ({
    company: state.lang === "ar" ? "شركة مقاولات" : "Company",
    supplier: state.lang === "ar" ? "مورد" : "Supplier",
    contractor: state.lang === "ar" ? "مقاول" : "Contractor",
    worker: state.lang === "ar" ? "عامل" : "Worker",
    scrapDealer: state.lang === "ar" ? "تاجر سكراب" : "Scrap dealer",
    workerContractor: state.lang === "ar" ? "مقاول/عامل" : "Worker/Contractor"
  })[type || "company"] || (type || "-");
  return `<div class="table-wrap"><table><thead><tr><th>${state.lang === "ar" ? "نوع الطلب" : "Type"}</th><th>${state.lang === "ar" ? "الاسم" : "Name"}</th><th>${t("adminName")}</th><th>${t("mobile")}</th><th>${t("email")}</th><th>${state.lang === "ar" ? "التفاصيل" : "Details"}</th><th>${state.lang === "ar" ? "تاريخ التسجيل" : "Registration date"}</th><th>${t("status")}</th>${compact ? "" : `<th>${t("actions")}</th>`}</tr></thead><tbody>${requests.map((request) => {
    const details = request.details || {};
    const detailText = [
      details.city || request.location,
      details.specialties || details.specialty || request.activityType,
      details.products || details.category || details.experience,
      detailValue(details.logoNote || details.portfolioNote || details.photoNote)
    ].filter(Boolean).join(" · ");
    return `<tr><td><span class="badge">${escapeHtml(typeText(request.requestType))}</span></td><td>${escapeHtml(request.companyName || details.supplierName || details.contractorName || details.workerName || details.dealerName || "-")}</td><td>${escapeHtml(request.adminName || details.contactName || "-")}</td><td>${escapeHtml(request.phone)}</td><td>${escapeHtml(request.email)}</td><td>${escapeHtml(detailText || "-")}${request.rejectionReason ? `<small class="table-subtitle negative">${escapeHtml(request.rejectionReason)}</small>` : ""}</td><td>${formatDateTime(request.createdAt)}</td><td>${formatCell(request.status)}</td>${compact ? "" : `<td><div class="row-actions"><button data-view-join-request="${request.id}">${t("view")}</button>${request.status === "pending" ? `<button class="primary" data-request-action="accept" data-id="${request.id}">${t("accept")}</button><button data-request-action="reject" data-id="${request.id}">${t("reject")}</button>` : ""}<button data-request-action="suspend" data-id="${request.id}">${t("suspended")}</button><button data-message-company="${request.companyId || ""}" data-request-id="${request.id}">${t("sendMessage")}</button><button class="danger" data-request-action="delete" data-id="${request.id}">${t("delete")}</button></div></td>`}</tr>`;
  }).join("")}</tbody></table></div>`;
}

function renderJoinRequests() {
  const requests = state.data.joinRequests.filter((request) => !recordIsDeleted(request));
  return `${renderMetrics([
    [t("newRequests"), requests.filter((request) => request.status === "pending").length],
    [t("approved"), requests.filter((request) => request.status === "active").length],
    [t("rejected"), requests.filter((request) => request.status === "rejected").length],
    [t("totalRecords"), requests.length]
  ])}<section class="panel"><div class="panel-head"><h2>${t("joinRequests")}</h2></div>${renderJoinRequestTable(requests)}</section>`;
}

function showJoinRequestDetails(requestId) {
  const request = state.data.joinRequests.find((item) => item.id === requestId);
  if (!request) return;
  const lines = [];
  const push = (label, value) => {
    if (value === undefined || value === null || value === "") return;
    const text = value && typeof value === "object"
      ? [value.fileName, value.fileType, value.fileSize ? formatFileSize(value.fileSize) : ""].filter(Boolean).join(" · ")
      : value;
    lines.push(`${label}: ${text}`);
  };
  push(state.lang === "ar" ? "نوع الطلب" : "Type", request.requestType || "company");
  push(state.lang === "ar" ? "الاسم" : "Name", request.companyName || request.details?.supplierName || request.details?.contractorName || request.details?.workerName);
  push(state.lang === "ar" ? "الجوال" : "Phone", request.phone);
  push(state.lang === "ar" ? "البريد" : "Email", request.email);
  Object.entries(request.details || {}).forEach(([key, value]) => push(key, value));
  window.alert(lines.join("\n"));
}

function renderPublicRequestQueue(type) {
  const labels = {
    supplier: state.lang === "ar" ? "طلبات الموردين" : "Supplier requests",
    contractor: state.lang === "ar" ? "طلبات المقاولين" : "Contractor requests",
    worker: state.lang === "ar" ? "طلبات العمال" : "Worker applications"
  };
  const requests = state.data.joinRequests.filter((request) => !recordIsDeleted(request) && request.requestType === type);
  return `${renderMetrics([
    [t("pending"), requests.filter((request) => request.status === "pending").length],
    [t("approved"), requests.filter((request) => request.status === "active").length],
    [t("rejected"), requests.filter((request) => request.status === "rejected").length],
    [t("totalRecords"), requests.length]
  ])}<section class="panel"><div class="panel-head"><h2>${labels[type]}</h2></div>${renderJoinRequestTable(requests)}</section>`;
}

function suspendApprovedMarketplaceAccount(request) {
  const details = request.details || {};
  const email = String(request.email || "").trim().toLowerCase();
  const matchByEmail = (record) => String(record.email || "").trim().toLowerCase() === email;
  const matchByName = (record, names) => names.some((name) => name && String(record.companyName || record.name || record.sellerName || "").trim() === String(name).trim());
  const names = [request.companyName, details.supplierName, details.contractorName, details.workerName, details.dealerName];
  const collections = {
    supplier: "suppliers",
    contractor: "contractors",
    worker: "workers",
    scrapDealer: "marketScrap"
  };
  const collection = collections[request.requestType];
  if (!collection) return null;
  const record = (state.data[collection] || []).find((item) => matchByEmail(item) || matchByName(item, names));
  if (!record) return null;
  record.status = collection === "marketScrap" ? "suspended" : "suspended";
  record.updatedAt = new Date().toISOString();
  audit("updated", collection, record);
  return { collection, record };
}

function renderMasterManagement() {
  const companies = state.data.companies.filter((company) => !recordIsDeleted(company));
  return `
    ${renderMetrics([
      [t("totalCompanies"), companies.length],
      [t("enabledCompanies"), companies.filter((company) => company.status === "active").length],
      [t("suspendedCompanies"), companies.filter((company) => company.status === "suspended").length],
      [t("newRequests"), pendingRequests().length]
    ])}
    <section class="panel">
      <div class="panel-head"><h2>${t("companyUsersManagement")}</h2></div>
      <div class="company-management-list">${companies.map(renderManagedCompany).join("") || `<p class="muted">${t("noData")}</p>`}</div>
    </section>
  `;
}

function renderManagedCompany(company) {
  const users = state.data.users.filter((user) => !recordIsDeleted(user) && (user.companyId === company.id || user.tenantId === company.id));
  return `<article class="managed-company">
    <div class="managed-company-head">
      <div><h3>${escapeHtml(company.name)}</h3><p class="muted">${t("plan")}: ${escapeHtml(company.plan || "Starter")} · ${t("totalUsers")}: ${users.length}</p></div>
      <div class="actions">
        <select data-company-plan="${company.id}">${["Starter", "Business", "Enterprise", "Custom"].map((plan) => `<option ${company.plan === plan ? "selected" : ""}>${plan}</option>`).join("")}</select>
        <button data-company-status="${company.id}" data-status="${company.status === "active" ? "suspended" : "active"}">${company.status === "active" ? t("suspended") : t("active")}</button>
        <button data-message-company="${company.id}">${t("sendMessage")}</button>
        <button data-edit="companies" data-id="${company.id}">${t("edit")}</button>
        <button class="danger" data-delete-company="${company.id}">${t("delete")}</button>
      </div>
    </div>
    <div class="feature-grid">${featureCatalog.map(([id, ar, en]) => `<label class="feature-toggle"><input type="checkbox" data-company-feature="${company.id}" data-feature="${id}" ${company.features?.[id] !== false ? "checked" : ""} /><span>${state.lang === "ar" ? ar : en}</span></label>`).join("")}</div>
    <div class="managed-users">${users.map((user) => `<div><strong>${escapeHtml(user.name)}</strong><span>${escapeHtml(user.email)}</span><span>${t(user.role)}</span><span>${formatCell(user.status)}</span><button data-user-status="${user.id}" data-status="${user.status === "active" ? "suspended" : "active"}">${user.status === "active" ? t("suspended") : t("active")}</button><button data-edit="users" data-id="${user.id}">${t("edit")}</button><button class="danger" data-delete="users" data-id="${user.id}">${t("delete")}</button></div>`).join("")}</div>
  </article>`;
}

function renderMasterMessages() {
  const companies = state.data.companies.filter((company) => !recordIsDeleted(company) && company.status !== "rejected");
  const requests = state.data.joinRequests.filter((request) => !recordIsDeleted(request) && request.status === "pending");
  const messages = state.data.companyMessages.filter((message) => !recordIsDeleted(message));
  return `<section class="workspace">
    <form class="panel" id="company-message-form">
      <div class="panel-head"><h2>${t("sendMessage")}</h2></div>
      <div class="field"><label>${t("company")}</label><select name="target">${companies.map((company) => `<option value="company:${company.id}" ${state.messageTargetCompanyId === company.id ? "selected" : ""}>${escapeHtml(company.name)}</option>`).join("")}${requests.map((request) => `<option value="request:${request.id}" ${state.messageTargetRequestId === request.id ? "selected" : ""}>${escapeHtml(request.companyName)} (${t("pending")})</option>`).join("")}</select></div>
      <div class="field"><label>${t("messageType")}</label><select name="type"><option value="alert">${t("alert")}</option><option value="warning">${t("warning")}</option><option value="welcome">${t("welcome")}</option><option value="paymentNotice">${t("paymentNotice")}</option><option value="adminNote">${t("adminNote")}</option></select></div>
      <div class="field"><label>${state.lang === "ar" ? "العنوان" : "Title"}</label><input name="title" required /></div>
      <div class="field"><label>${t("messageBody")}</label><textarea name="body" required></textarea></div>
      <button class="primary" type="submit">${t("sendMessage")}</button>
    </form>
    <aside class="panel"><div class="panel-head"><h2>${t("privateMessages")}</h2></div><div class="side-grid">${messages.map((message) => `<div class="insight"><strong>${escapeHtml(message.title)}</strong><p>${escapeHtml(message.body)}</p><p class="muted">${escapeHtml(state.data.companies.find((company) => company.id === message.companyId)?.name || "-")} · ${formatDateTime(message.createdAt)}</p></div>`).join("") || `<p class="muted">${t("noData")}</p>`}</div></aside>
  </section>`;
}

function renderInbox() {
  const messages = state.data.companyMessages.filter((message) => !recordIsDeleted(message) && message.companyId === tenantId());
  return `<section class="panel"><div class="panel-head"><h2>${t("inbox")}</h2></div><div class="message-list">${messages.map((message) => `<article class="message-item ${message.readAt ? "" : "unread"}"><div><strong>${escapeHtml(message.title)}</strong><span class="badge">${t(message.type)}</span></div><p>${escapeHtml(message.body)}</p><p class="muted">${formatDateTime(message.createdAt)}</p>${message.readAt ? `<span class="badge">${t("read")}</span>` : `<button data-read-message="${message.id}">${t("markRead")}</button>`}</article>`).join("") || `<p class="muted">${t("noData")}</p>`}</div></section>`;
}

function formatDateTime(value) {
  if (!value) return "-";
  const date = value?.toDate ? value.toDate() : new Date(value);
  return Number.isNaN(date.getTime()) ? "-" : date.toLocaleString(state.lang === "ar" ? "ar-EG" : "en-US");
}

function defaultCompanyFeatures() {
  return Object.fromEntries(featureCatalog.map(([id]) => [id, true]));
}

async function handleJoinRequestAction(action, requestId) {
  const request = state.data.joinRequests.find((item) => item.id === requestId);
  if (!request) return;
  try {
    if (action === "accept") {
      if (window.constructoCloud?.enabled) {
        await constructoCloud.approveJoinRequest(requestId, "Starter", defaultCompanyFeatures());
        await syncCloudAdministrationData();
        startCompanyDataSubscriptions();
      } else {
        const companyId = request.companyId || crypto.randomUUID();
        const details = request.details || {};
        request.companyId = companyId;
        request.status = "active";
        request.reviewedAt = new Date().toISOString();
        if ((request.requestType || "company") === "company") {
          state.data.companies.unshift({
            id: companyId,
            companyId,
            tenantId: "master",
            name: request.companyName,
            adminName: request.adminName,
            phone: request.phone,
            email: request.email,
            activityType: request.activityType,
            city: request.location,
            plan: "Starter",
            status: "active",
            features: defaultCompanyFeatures(),
            createdAt: request.createdAt,
            activatedAt: new Date().toISOString()
          });
          state.data.users.unshift({
            id: request.authUid || crypto.randomUUID(),
            companyId,
            tenantId: companyId,
            name: request.adminName,
            email: request.email,
            phone: request.phone,
            passwordHash: request.passwordHash,
            role: "companyOwner",
            status: "active",
            createdAt: new Date().toISOString()
          });
        } else if (request.requestType === "supplier") {
          const supplier = {
            id: companyId,
            tenantId: tenantId(),
            companyId: tenantId(),
            supplierOwnerId: request.authUid || "",
            companyName: details.supplierName || request.companyName,
            contactName: details.contactName || request.adminName,
            phone: request.phone,
            email: request.email,
            city: details.city || request.location,
            specialty: details.specialty || request.activityType,
            commercialRegister: details.commercialRegister || "",
            taxNumber: details.taxNumber || "",
            activityDescription: details.activityDescription || "",
            logo: details.logoNote || "",
            catalog: details.catalogNote || "",
            documents: details.documentsNote || "",
            status: "active",
            rating: 0,
            createdAt: new Date().toISOString()
          };
          state.data.suppliers.unshift(supplier);
          audit("created", "suppliers", supplier);
        } else if (request.requestType === "scrapDealer") {
          const scrapDealer = {
            id: companyId,
            tenantId: tenantId(),
            companyId: tenantId(),
            sellerName: details.dealerName || request.companyName,
            phone: request.phone,
            email: request.email,
            city: details.city || request.location,
            category: details.categories || details.category || request.activityType,
            itemName: details.products || details.category || "",
            expectedPrice: Number(details.approxPrice || details.expectedPrice || 0),
            images: details.imagesNote || "",
            status: "available",
            createdAt: new Date().toISOString()
          };
          state.data.marketScrap.unshift(scrapDealer);
          audit("created", "marketScrap", scrapDealer);
        } else if (request.requestType === "contractor") {
          const contractor = {
            id: companyId,
            tenantId: tenantId(),
            companyId: tenantId(),
            name: details.contractorName || request.companyName,
            phone: request.phone,
            email: request.email,
            city: details.city || request.location,
            activityType: details.activityType || request.activityType,
            workersCount: Number(details.workersCount || 0),
            experienceYears: Number(details.experienceYears || 0),
            previousProjects: details.previousProjects || "",
            portfolioImages: details.portfolioNote || "",
            commercialRegister: details.commercialRegister || "",
            rating: 0,
            status: "active",
            createdAt: new Date().toISOString()
          };
          state.data.contractors.unshift(contractor);
          audit("created", "contractors", contractor);
        } else if (request.requestType === "worker") {
          const worker = {
            id: companyId,
            tenantId: tenantId(),
            companyId: tenantId(),
            name: details.workerName || request.adminName || request.companyName,
            phone: request.phone,
            email: request.email,
            nationality: details.nationality || "",
            profession: details.profession || request.activityType,
            city: details.city || request.location,
            experience: details.experience || "",
            expectedSalary: Number(details.expectedSalary || 0),
            photo: details.photoNote || "",
            identityFile: details.identityNote || "",
            certificates: details.certificatesNote || "",
            rating: 0,
            status: "active",
            createdAt: new Date().toISOString()
          };
          state.data.workers.unshift(worker);
          audit("created", "workers", worker);
        }
      }
      showToast(t("approved"));
    } else if (action === "reject") {
      const reason = window.prompt(state.lang === "ar" ? "اكتب سبب الرفض" : "Enter rejection reason") || "";
      if (window.constructoCloud?.enabled) {
        await constructoCloud.rejectJoinRequest(requestId);
        await syncCloudAdministrationData();
        startCompanyDataSubscriptions();
      } else {
        request.status = "rejected";
        request.rejectionReason = reason.trim();
        request.reviewedAt = new Date().toISOString();
      }
      showToast(t("rejected"));
    } else if (action === "suspend") {
      if (!window.confirm(state.lang === "ar" ? "إيقاف هذا الحساب؟" : "Suspend this account?")) return;
      request.status = "suspended";
      request.reviewedAt = new Date().toISOString();
      suspendApprovedMarketplaceAccount(request);
      if (window.constructoCloud?.enabled) {
        await constructoCloud.restoreGlobalRecord("joinRequests", {
          ...request,
          updatedAt: new Date().toISOString()
        });
      }
      showToast(t("suspended"));
    } else if (action === "delete") {
      if (!window.confirm(t("confirmDelete"))) return;
      const oldData = structuredClone(request);
      if (window.constructoCloud?.enabled) await constructoCloud.deleteJoinRequest(requestId);
      markRecordDeleted(request, "joinRequests");
      audit("deleted", "joinRequests", request, { oldData, newData: request });
      showToast(t("deleted"));
    }
    persist();
    render();
  } catch (error) {
    showToast(error.message);
  }
}

async function updateCompanyStatus(companyId, status) {
  const company = state.data.companies.find((item) => item.id === companyId);
  if (!company) return;
  try {
    if (window.constructoCloud?.enabled) await constructoCloud.updateCompanyAccess(companyId, { status });
    company.status = status;
    state.data.users.filter((user) => user.companyId === companyId || user.tenantId === companyId).forEach((user) => {
      user.status = status === "active" ? "active" : "suspended";
    });
    persist();
    render();
  } catch (error) {
    showToast(error.message);
  }
}

async function updateCompanyFeature(companyId, feature, enabled) {
  const company = state.data.companies.find((item) => item.id === companyId);
  if (!company) return;
  company.features ||= defaultCompanyFeatures();
  company.features[feature] = enabled;
  try {
    if (window.constructoCloud?.enabled) await constructoCloud.updateCompanyAccess(companyId, { features: company.features });
    persist();
    showToast(t("updated"));
  } catch (error) {
    company.features[feature] = !enabled;
    showToast(error.message);
    render();
  }
}

async function sendCompanyMessage(formData) {
  const payload = Object.fromEntries(formData.entries());
  const [targetType, targetId] = String(payload.target).split(":");
  const request = targetType === "request" ? state.data.joinRequests.find((item) => item.id === targetId) : null;
  const message = {
    id: crypto.randomUUID(),
    companyId: targetType === "company" ? targetId : request?.companyId || null,
    requestId: targetType === "request" ? targetId : null,
    recipientEmail: request?.email || null,
    type: payload.type,
    title: payload.title,
    body: payload.body,
    createdBy: state.session?.uid || state.session?.email,
    createdAt: new Date().toISOString(),
    readAt: null
  };
  try {
    if (window.constructoCloud?.enabled) await constructoCloud.sendCompanyMessage(message);
    if (request) {
      request.adminMessage = message.body;
      request.adminMessageAt = message.createdAt;
    }
    state.data.companyMessages.unshift(message);
    state.messageTargetCompanyId = null;
    state.messageTargetRequestId = null;
    persist();
    showToast(t("created"));
    render();
  } catch (error) {
    showToast(error.message);
  }
}

function employeeById(employeeId) {
  return state.data.employees.find((employee) => employee.id === employeeId);
}

function custodyById(custodyId) {
  return state.data.custodyAccounts.find((custody) => custody.id === custodyId);
}

function outstandingCustodyForEmployee(employeeId) {
  const accounts = tenantRecords("custodyAccounts").filter((custody) =>
    custody.employeeId === employeeId &&
    custody.status === "active" &&
    !recordIsDeleted(custody) &&
    Number(custody.balance || 0) > 0
  );
  return {
    accounts,
    total: accounts.reduce((sum, custody) => sum + Number(custody.balance || 0), 0)
  };
}

function payrollCustodyDeduction(payrollRecord, employeeId) {
  if (payrollRecord?.custodySettledAt) return Number(payrollRecord.custodyDeduction || 0);
  return outstandingCustodyForEmployee(employeeId).total;
}

function activeCustodies(includeCustodyId = null) {
  return tenantRecords("custodyAccounts").filter((custody) =>
    custody.status === "active" &&
    (Number(custody.balance) > 0 || custody.id === includeCustodyId)
  );
}

function custodyExpenseTotal(transactions) {
  return transactions.reduce((sum, item) => {
    if (item.type === "expense" || item.type === "salary_settlement") return sum + Number(item.amount || 0);
    if (item.type === "expense_reversal") return sum - Number(item.amount || 0);
    return sum;
  }, 0);
}

function renderCustodyPage() {
  const accounts = tenantRecords("custodyAccounts");
  const transactions = tenantRecords("custodyTransactions")
    .filter((transaction) => !recordIsDeleted(transaction))
    .sort((a, b) => String(b.createdAt).localeCompare(String(a.createdAt)));
  const totalReceived = accounts.reduce((sum, item) => sum + Number(item.totalReceived || 0), 0);
  const totalExpenses = custodyExpenseTotal(transactions);
  const remaining = accounts.reduce((sum, item) => sum + Number(item.balance || 0), 0);
  return `
    ${renderMetrics([
      [t("totalCustodyReceived"), money(totalReceived)],
      [t("totalCustodyExpenses"), money(totalExpenses)],
      [t("remainingBalance"), money(remaining)],
      [t("employeesCount"), accounts.filter((item) => !recordIsDeleted(item) && item.status === "active").length]
    ])}
    <section class="workspace">
      <div class="panel">
        <div class="panel-head">
          <h2>${t("custody")}</h2>
          ${canPerform("advances", "add") ? `<button class="primary" data-open-create="custodyAccounts">${t("addCustody")}</button>` : ""}
        </div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>${state.lang === "ar" ? "الموظف" : "Employee"}</th><th>${t("totalCustodyReceived")}</th><th>${t("totalCustodyExpenses")}</th><th>${t("remainingBalance")}</th><th>${t("status")}</th><th>${t("actions")}</th></tr></thead>
            <tbody>${accounts.map((account) => {
              const spent = custodyExpenseTotal(transactions.filter((item) => item.custodyId === account.id));
              return `<tr><td>${escapeHtml(employeeById(account.employeeId)?.name || account.employeeId)}</td><td>${money(account.totalReceived)}</td><td>${money(spent)}</td><td><strong>${money(account.balance)}</strong></td><td>${recordIsDeleted(account) ? t("archived") : formatCell(account.status)}</td><td><div class="row-actions"><button class="icon-action" data-export-custody="${account.id}" title="${state.lang === "ar" ? "تصدير سجل العهدة" : "Export custody record"}" aria-label="${state.lang === "ar" ? "تصدير سجل العهدة" : "Export custody record"}">⇩</button>${!recordIsDeleted(account) && canDeleteModule("advances") ? `<button data-archive-custody="${account.id}">${t("archive")}</button>` : ""}</div></td></tr>`;
            }).join("")}</tbody>
          </table>
        </div>
      </div>
      <aside class="panel">
        <div class="panel-head"><h2>${t("history")}</h2></div>
        <div class="side-grid custody-history">${transactions.map((item) => `
          <article class="insight">
            <strong>${item.type === "expense" ? t("expenseFromCustody") : item.type === "expense_reversal" ? (state.lang === "ar" ? "عكس مصروف عهدة" : "Custody expense reversal") : item.type === "salary_settlement" ? (state.lang === "ar" ? "تسوية عهدة من الراتب" : "Custody settled from salary") : (state.lang === "ar" ? "استلام عهدة" : "Custody received")}</strong>
            <p>${escapeHtml(employeeById(item.employeeId)?.name || item.employeeId)} · ${escapeHtml(item.description || "-")}</p>
            <p class="muted">${money(item.amount)} · ${escapeHtml(item.date)} · ${item.expenseId ? `${t("expenseReference")}: ${escapeHtml(item.expenseId)}` : ""}</p>
            <p class="muted">${t("balanceBefore")}: ${money(item.balanceBefore)} → ${t("balanceAfter")}: ${money(item.balanceAfter)}</p>
          </article>
        `).join("") || `<p class="muted">${t("noData")}</p>`}</div>
      </aside>
    </section>
  `;
}

function recordsForEmployee(collection, employeeId, month = null) {
  return tenantRecords(collection).filter((record) => {
    if (record.employeeId !== employeeId) return false;
    const recordDate = record.date || record.month || "";
    return !month || recordDate.startsWith(month);
  });
}

function attendanceFor(employeeId, date) {
  return tenantRecords("attendance").find((record) => record.employeeId === employeeId && record.date === date);
}

function attendanceStats(employeeId, month = currentMonthKey()) {
  const records = recordsForEmployee("attendance", employeeId, month);
  return {
    present: records.filter((record) => record.status === "Present").length,
    absent: records.filter((record) => record.status === "Absent").length,
    leave: records.filter((record) => record.status === "Leave").length,
    halfDay: records.filter((record) => record.status === "HalfDay").length,
    late: records.filter((record) => record.status === "Late").length,
    records
  };
}

function payrollForEmployee(employee, month = currentMonthKey()) {
  const attendance = attendanceStats(employee.id, month);
  const advances = recordsForEmployee("advances", employee.id, month).reduce((sum, record) => sum + Number(record.amount || 0), 0);
  const administrativeDeductions = recordsForEmployee("deductions", employee.id, month).reduce((sum, record) => sum + Number(record.amount || 0), 0);
  const bonuses = recordsForEmployee("bonuses", employee.id, month).reduce((sum, record) => sum + Number(record.amount || 0), 0);
  const overtime = recordsForEmployee("overtime", employee.id, month).reduce((sum, record) => sum + Number(record.amount || 0), 0);
  const payrollRecord = tenantRecords("payroll").find((record) => record.employeeId === employee.id && record.month === month);
  const baseSalary = Number(payrollRecord?.baseSalary ?? employee.salary ?? 0);
  const salaryDays = 30;
  const paidAttendanceDays = attendance.present + attendance.late + (attendance.halfDay * 0.5);
  const dayRate = baseSalary / salaryDays;
  const earnedSalary = dayRate * paidAttendanceDays;
  const absenceDeduction = Math.max(0, baseSalary - earnedSalary);
  const custodyOutstandingBalance = payrollCustodyDeduction(payrollRecord, employee.id);
  const recordBonuses = bonuses ? 0 : Number(payrollRecord?.bonuses || 0);
  const totalBonuses = bonuses + recordBonuses;
  const salaryBeforeCustody = Math.max(0, earnedSalary - advances - administrativeDeductions + totalBonuses + overtime);
  const unsettledCustody = Math.min(custodyOutstandingBalance, salaryBeforeCustody);
  return {
    employee,
    month,
    baseSalary,
    ...attendance,
    advances,
    administrativeDeductions,
    salaryDays,
    paidAttendanceDays,
    dayRate,
    earnedSalary,
    absenceDeduction,
    custodyOutstandingBalance,
    unsettledCustody,
    bonuses: totalBonuses,
    overtime,
    netSalary: Math.max(0, salaryBeforeCustody - unsettledCustody),
    status: payrollRecord?.status || "pending",
    payrollRecord
  };
}

function renderDailyAttendance() {
  const date = state.attendanceDate || todayKey();
  const employees = tenantRecords("employees").filter((employee) => employee.status === "active");
  const todayRecords = employees.map((employee) => ({ employee, record: attendanceFor(employee.id, date) }));
  const present = todayRecords.filter((item) => item.record?.status === "Present").length;
  const absent = todayRecords.filter((item) => item.record?.status === "Absent").length;
  const leave = todayRecords.filter((item) => item.record?.status === "Leave").length;
  const halfDay = todayRecords.filter((item) => item.record?.status === "HalfDay").length;
  const late = todayRecords.filter((item) => item.record?.status === "Late").length;
  return `
    ${renderMetrics([
      [t("employeesCount"), employees.length],
      [t("todayPresent"), present],
      [t("todayAbsent"), absent],
      [t("todayLeave"), leave],
      [state.lang === "ar" ? "نصف يوم" : "Half day", halfDay],
      [state.lang === "ar" ? "تأخير" : "Late", late]
    ])}
    <section class="panel">
      <div class="panel-head">
        <div><h2>${t("dailyAttendance")}</h2><p class="muted">${state.lang === "ar" ? "اختر الحالة بضغطة واحدة، ويمكن تغييرها في أي وقت." : "Select a status with one click. It can be changed at any time."}</p></div>
        <input class="attendance-date-input" id="attendance-date" type="date" value="${date}" />
      </div>
      <div class="attendance-list">
        ${todayRecords.map(({ employee, record }) => `
          <article class="attendance-row">
            <div class="employee-identity">
              <span class="employee-avatar">${employee.imageUrl ? `<img src="${escapeHtml(employee.imageUrl)}" alt="" />` : escapeHtml(employee.name.slice(0, 1))}</span>
              <div><strong>${escapeHtml(employee.name)}</strong><small>${escapeHtml(employee.employeeNumber)} · ${escapeHtml(employee.jobTitle)}</small></div>
            </div>
            <div class="attendance-options" role="group" aria-label="${escapeHtml(employee.name)}">
              <button class="${record?.status === "Present" ? "selected present" : ""}" data-attendance="${employee.id}" data-status="Present">${t("present")}</button>
              <button class="${record?.status === "Absent" ? "selected absent" : ""}" data-attendance="${employee.id}" data-status="Absent">${t("absent")}</button>
              <button class="${record?.status === "Leave" ? "selected leave" : ""}" data-attendance="${employee.id}" data-status="Leave">${t("leave")}</button>
              <button class="${record?.status === "HalfDay" ? "selected halfday" : ""}" data-attendance="${employee.id}" data-status="HalfDay">${state.lang === "ar" ? "نصف يوم" : "Half day"}</button>
              <button class="${record?.status === "Late" ? "selected late" : ""}" data-attendance="${employee.id}" data-status="Late">${state.lang === "ar" ? "تأخير" : "Late"}</button>
              ${record ? `<button class="clear-attendance" data-attendance="${employee.id}" data-status="Unrecorded">${state.lang === "ar" ? "مسح" : "Clear"}</button>` : ""}
            </div>
            <span class="muted registration-time">${record ? new Date(record.registeredAt).toLocaleTimeString(state.lang === "ar" ? "ar-EG" : "en-US", { hour: "2-digit", minute: "2-digit" }) : "-"}</span>
          </article>
        `).join("")}
      </div>
    </section>
  `;
}

function renderPayroll() {
  const month = state.payrollMonth || currentMonthKey();
  const summaries = tenantRecords("employees")
    .filter((employee) => employee.status !== "resigned")
    .map((employee) => payrollForEmployee(employee, month));
  const totalPayroll = summaries.reduce((sum, item) => sum + item.netSalary, 0);
  const totalAdvances = summaries.reduce((sum, item) => sum + item.advances, 0);
  const totalDeductions = summaries.reduce((sum, item) => sum + item.administrativeDeductions + item.absenceDeduction + item.unsettledCustody, 0);
  return `
    ${renderMetrics([
      [t("employeesCount"), summaries.length],
      [t("totalPayroll"), money(totalPayroll)],
      [t("advancesTotal"), money(totalAdvances)],
      [t("deductionsTotal"), money(totalDeductions)]
    ])}
    <section class="panel">
      <div class="panel-head">
        <div><h2>${t("payroll")}</h2><p class="muted">${t("automaticAbsenceDeduction")}: ${state.settings.absenceDeductionEnabled ? t("deductionEnabled") : t("deductionDisabled")}</p></div>
        <div class="actions">
          <input class="month-input" id="payroll-month" type="month" value="${month}" />
          ${canExportModule("payroll", "excel") ? `<button data-export-payroll>${t("export")}</button>` : ""}
        </div>
      </div>
      <div class="table-wrap">
        <table class="payroll-table">
          <thead><tr>
            <th>${state.lang === "ar" ? "الموظف" : "Employee"}</th>
            <th>${t("baseSalary")}</th><th>${t("presentDays")}</th><th>${t("absentDays")}</th>
            <th>${t("absenceDeduction")}</th><th>${t("advancesTotal")}</th><th>${t("administrativeDeductions")}</th><th>${state.lang === "ar" ? "عهدة لم يتم تصفيتها" : "Unsettled custody"}</th>
            <th>${t("bonuses")}</th><th>${t("overtimeTotal")}</th><th>${t("netSalary")}</th><th>${t("status")}</th><th>${t("actions")}</th>
          </tr></thead>
          <tbody>${summaries.map((item) => `
            <tr>
              <td><strong>${escapeHtml(item.employee.name)}</strong><small class="table-subtitle">${escapeHtml(item.employee.employeeNumber)}</small></td>
              <td>${money(item.baseSalary)}</td><td>${item.present}</td><td>${item.absent}</td>
              <td>${money(item.absenceDeduction)}</td><td>${money(item.advances)}</td><td>${money(item.administrativeDeductions)}</td><td><strong class="${item.unsettledCustody ? "negative" : ""}">${money(item.unsettledCustody)}</strong></td>
              <td>${money(item.bonuses)}</td><td>${money(item.overtime)}</td><td><strong>${money(item.netSalary)}</strong></td>
              <td>${formatCell(item.status)}</td>
              <td><div class="row-actions">
                ${canEditModule("payroll") ? `<button data-payroll-action="approved" data-employee-id="${item.employee.id}">${t("approve")}</button><button class="primary" data-payroll-action="paid" data-employee-id="${item.employee.id}">${t("pay")}</button>` : ""}
                ${canEditModule("payroll") && item.payrollRecord ? `<button data-edit="payroll" data-id="${item.payrollRecord.id}">${t("edit")}</button>` : ""}
                <button class="icon-action" data-export-payroll-employee="${item.employee.id}" title="${state.lang === "ar" ? "تصدير راتب الموظف" : "Export employee payroll"}" aria-label="${state.lang === "ar" ? "تصدير راتب الموظف" : "Export employee payroll"}">⇩</button>
                <button data-slip="${item.employee.id}">${t("printPdf")}</button>
                <button data-slip-whatsapp="${item.employee.id}">${t("shareWhatsApp")}</button>
              </div></td>
            </tr>
          `).join("")}</tbody>
        </table>
      </div>
    </section>
  `;
}

function renderRecentDashboardMessages() {
  if (!canViewModule("messages")) return "";
  const messages = incomingMessages()
    .sort((left, right) => String(right.createdAt || "").localeCompare(String(left.createdAt || "")))
    .slice(0, 5);
  return `
    <section class="panel recent-messages-panel">
      <div class="panel-head">
        <div>
          <h2>${state.lang === "ar" ? "آخر الرسائل" : "Latest messages"}</h2>
          <p class="muted">${unreadMessageCount()} ${state.lang === "ar" ? "رسائل غير مقروءة" : "unread messages"}</p>
        </div>
        <button type="button" data-module="messages">${state.lang === "ar" ? "عرض الكل" : "View all"}</button>
      </div>
      <div class="recent-message-list">
        ${messages.map((message) => {
          const senderName = message.senderName || companyUsers().find((user) => user.id === message.senderId)?.name || "-";
          const preview = String(message.text || message.fileName || (state.lang === "ar" ? "مرفق" : "Attachment")).slice(0, 90);
          return `
            <article class="recent-message-item ${message.isRead ? "" : "is-unread"}">
              <span class="conversation-avatar">${escapeHtml(senderName.slice(0, 1).toUpperCase())}</span>
              <div>
                <strong>${escapeHtml(senderName)}</strong>
                <p>${escapeHtml(preview)}</p>
                <time>${formatDateTime(message.createdAt)}</time>
              </div>
              <button type="button" data-open-chat="${message.chatId}">${state.lang === "ar" ? "فتح" : "Open"}</button>
            </article>
          `;
        }).join("") || `<p class="muted">${state.lang === "ar" ? "لا توجد رسائل بعد" : "No messages yet"}</p>`}
      </div>
    </section>
  `;
}

function renderDashboard() {
  const projects = tenantRecords("projects");
  const employees = tenantRecords("employees");
  const expenses = tenantRecords("expenses");
  const revenues = tenantRecords("revenues");
  const inventory = tenantRecords("inventory");
  const advances = tenantRecords("advances");
  const deductions = tenantRecords("deductions");
  const attendanceToday = tenantRecords("attendance").filter((record) => record.date === todayKey());
  const payrollSummaries = employees.filter((employee) => employee.status !== "resigned").map((employee) => payrollForEmployee(employee));
  const revenue = revenues.reduce((sum, item) => sum + Number(item.amount || 0), 0);
  const cost = expenses.reduce((sum, item) => sum + Number(item.amount || 0), 0);
  const projectSpending = projects.map((project) => ({
    project,
    amount: expenses.filter((expense) => expense.projectId === project.id).reduce((sum, expense) => sum + Number(expense.amount || 0), 0)
  })).sort((a, b) => b.amount - a.amount);
  const visibleRevenues = revenues.filter((record) => !revenuePaymentFilter || record.paymentMethod === revenuePaymentFilter);
  const lowStock = inventory.filter((item) => Number(item.quantity) <= Number(item.reorderLevel)).length;
  if (!playedExpiryAlertForSession) {
    const alerts = importantAlerts();
    window.setTimeout(() => {
      if (alerts.some((alert) => alert.kind === "employee")) playEventSound("residency");
      if (alerts.some((alert) => alert.kind === "asset")) playEventSound("vehicle");
    }, 250);
    playedExpiryAlertForSession = true;
  }
  const metrics = [
    [t("employeesCount"), employees.filter((employee) => employee.status !== "resigned").length],
    [t("todayPresent"), attendanceToday.filter((item) => item.status === "Present").length],
    [t("todayAbsent"), attendanceToday.filter((item) => item.status === "Absent").length],
    [t("todayLeave"), attendanceToday.filter((item) => item.status === "Leave").length],
    [t("totalPayroll"), money(payrollSummaries.reduce((sum, item) => sum + item.netSalary, 0))],
    [t("advancesTotal"), money(advances.reduce((sum, item) => sum + Number(item.amount || 0), 0))],
    [t("deductionsTotal"), money(deductions.reduce((sum, item) => sum + Number(item.amount || 0), 0))]
  ];
  return `
    <section class="dashboard-construction-scene construction-animation">
      <div><strong>${state.lang === "ar" ? "المشروع يتحرك معك" : "Your project in motion"}</strong><span>${state.lang === "ar" ? "متابعة هادئة وواضحة لأعمال الموقع" : "A clear, calm view of site operations"}</span></div>
      <img src="assets/animations/dashboard-crane.svg" alt="" />
    </section>
    ${renderMetrics(metrics)}
    <section class="workspace">
      <div class="panel">
        <div class="panel-head"><h2>${t("dashboard")}</h2><span class="badge">${nowText()}</span></div>
        <div class="chart">
          <span class="bar" style="height:60%"></span>
          <span class="bar" style="height:78%"></span>
          <span class="bar" style="height:50%"></span>
          <span class="bar" style="height:86%"></span>
          <span class="bar" style="height:70%"></span>
          <span class="bar" style="height:94%"></span>
        </div>
        <div class="toolbar">
          <span class="badge">${t("revenue")}: ${money(revenue)}</span>
          <span class="badge warning">${t("expenses")}: ${money(cost)}</span>
          <span class="badge ${revenue - cost < 0 ? "danger" : ""}">${t("profit")}: ${money(revenue - cost)}</span>
          <span class="badge">${t("activeProjects")}: ${projects.filter((item) => item.status === "active").length}</span>
        </div>
        ${renderMiniTable("projects", projects.slice(0, 5))}
      </div>
      <aside class="panel">
        <div class="panel-head"><h2>${t("alerts")}</h2></div>
        <div class="side-grid">
          <div class="insight"><strong>${t("lowStock")}</strong><p class="muted">${lowStock} ${state.lang === "ar" ? "أصناف تحتاج إعادة طلب" : "items need reorder"}</p></div>
          <div class="insight"><strong>${t("automaticAbsenceDeduction")}</strong><p class="muted">${state.settings.absenceDeductionEnabled ? t("deductionEnabled") : t("deductionDisabled")}</p></div>
          <div class="insight"><strong>${t("attendance")}</strong><p class="muted">${attendanceToday.length}/${employees.length} ${state.lang === "ar" ? "تم تسجيلهم اليوم" : "recorded today"}</p></div>
        </div>
      </aside>
    </section>
    ${renderImportantAlerts()}
    ${renderHrInventoryDashboard()}
    <section class="dashboard-finance-grid">
      <div class="panel">
        <div class="panel-head"><h2>${t("revenuesList")}</h2>
          <select id="revenue-payment-filter">
            <option value="">${t("allPaymentMethods")}</option>
            ${["Cash", "Bank transfer", "Cheque"].map((method) => `<option value="${method}" ${revenuePaymentFilter === method ? "selected" : ""}>${escapeHtml(method)}</option>`).join("")}
          </select>
        </div>
        ${visibleRevenues.length ? `<div class="table-wrap"><table><thead><tr><th>${t("extractNumber")}</th><th>${state.lang === "ar" ? "المشروع" : "Project"}</th><th>${t("clientName")}</th><th>${t("revenueValue")}</th><th>${t("entryDate")}</th><th>${t("paymentMethod")}</th><th>${t("notes")}</th></tr></thead><tbody>${visibleRevenues.map((record) => `<tr><td><strong>${escapeHtml(record.extractNumber)}</strong></td><td>${escapeHtml(record.project || "-")}</td><td>${escapeHtml(record.clientName || "-")}</td><td>${money(record.amount)}</td><td>${escapeHtml(record.date)}</td><td>${escapeHtml(record.paymentMethod || "-")}</td><td>${escapeHtml(record.notes || "-")}</td></tr>`).join("")}</tbody></table></div>` : emptyState()}
      </div>
      <aside class="panel">
        <div class="panel-head"><h2>${t("mostSpendingProjects")}</h2></div>
        ${projectSpending[0] ? `<button class="highest-spending-project" data-project-profile="${projectSpending[0].project.id}"><span>${escapeHtml(projectSpending[0].project.name)}</span><strong>${money(projectSpending[0].amount)}</strong></button>` : `<p class="muted">${t("noData")}</p>`}
      </aside>
      <aside class="panel">
        <div class="panel-head"><h2>${t("expensesByProject")}</h2></div>
        <div class="project-spending-list">${projectSpending.map(({ project, amount }) => `<button data-project-profile="${project.id}"><span>${escapeHtml(project.name)}</span><strong>${money(amount)}</strong></button>`).join("") || `<p class="muted">${t("noData")}</p>`}</div>
      </aside>
    </section>
  `;
}

function renderHrInventoryDashboard() {
  const employees = tenantRecords("employees").filter((item) => item.status === "active");
  const today = todayKey();
  const attendance = tenantRecords("attendance").filter((item) => item.date === today);
  const expiringDocuments = tenantRecords("employeeDocuments").filter((item) => {
    const days = daysUntil(item.expiryDate);
    return days !== null && days <= 90;
  });
  const performance = tenantRecords("employeePerformance").sort((a, b) => Number(b.totalScore || 0) - Number(a.totalScore || 0));
  const violations = tenantRecords("employeeViolations");
  const stockAlerts = inventoryAlerts();
  return `<section class="dashboard-hr-inventory">
    <div class="panel"><div class="panel-head"><h2>${state.lang === "ar" ? "مؤشرات الموارد البشرية" : "HR indicators"}</h2></div><div class="side-grid">
      <div class="insight"><strong>${state.lang === "ar" ? "الحضور اليوم" : "Present today"}</strong><p>${attendance.filter((item) => ["Present", "Late", "HalfDay"].includes(item.status)).length}/${employees.length}</p></div>
      <div class="insight"><strong>${state.lang === "ar" ? "الغياب اليوم" : "Absent today"}</strong><p>${attendance.filter((item) => item.status === "Absent").length}</p></div>
      <div class="insight"><strong>${state.lang === "ar" ? "مستندات قاربت الانتهاء" : "Expiring documents"}</strong><p>${expiringDocuments.length}</p></div>
      <div class="insight"><strong>${state.lang === "ar" ? "الأعلى أداءً" : "Top performer"}</strong><p>${escapeHtml(employeeById(performance[0]?.employeeId)?.name || "-")} ${performance[0] ? `· ${Number(performance[0].totalScore).toFixed(1)}%` : ""}</p></div>
      <div class="insight"><strong>${state.lang === "ar" ? "موظفون لديهم مخالفات" : "Employees with violations"}</strong><p>${new Set(violations.map((item) => item.employeeId)).size}</p></div>
    </div></div>
    <div class="panel"><div class="panel-head"><h2>${state.lang === "ar" ? "تحليل المخزون" : "Inventory analysis"}</h2></div><div class="side-grid">
      <div class="insight"><strong>${state.lang === "ar" ? "تنبيهات الكميات" : "Stock alerts"}</strong><p>${stockAlerts.length}</p></div>
      <div class="insight"><strong>${state.lang === "ar" ? "التوصية الذكية" : "Smart recommendation"}</strong><p>${stockAlerts.length ? (state.lang === "ar" ? "راجع الأصناف منخفضة الكمية قبل إصدار سندات صرف جديدة." : "Review low-stock items before issuing more materials.") : (state.lang === "ar" ? "مستويات المخزون مستقرة حاليًا." : "Stock levels are currently stable.")}</p></div>
    </div></div>
  </section>`;
}

function inventoryItemCode(item) {
  return item.code || `ITM-${String(item.id || "").slice(0, 8).toUpperCase()}`;
}

function warehouseName(warehouseId, fallback = "") {
  return tenantRecords("warehouses").find((item) => item.id === warehouseId)?.name || fallback || "-";
}

function inventoryAlerts() {
  const now = Date.now();
  return tenantRecords("inventory").flatMap((item) => {
    const quantity = Number(item.quantity || 0);
    const minimum = Number(item.reorderLevel || 0);
    const lastMovement = [...tenantRecords("inventoryReceipts"), ...tenantRecords("inventoryIssues")]
      .filter((movement) => movement.itemId === item.id)
      .sort((left, right) => String(right.date).localeCompare(String(left.date)))[0];
    const inactiveDays = lastMovement?.date ? Math.floor((now - new Date(`${lastMovement.date}T12:00:00`).getTime()) / 86400000) : null;
    const alerts = [];
    if (quantity <= 0) alerts.push({ item, level: "danger", text: state.lang === "ar" ? "الصنف نافد" : "Out of stock" });
    else if (quantity <= minimum) alerts.push({ item, level: "warning", text: state.lang === "ar" ? "الكمية أقل من الحد الأدنى" : "Below minimum stock" });
    const recentConsumption = tenantRecords("inventoryIssues")
      .filter((movement) => movement.itemId === item.id && daysUntil(movement.date) >= -30)
      .reduce((sum, movement) => sum + Number(movement.quantity || 0), 0);
    if (minimum > 0 && recentConsumption > minimum * 2) alerts.push({ item, level: "warning", text: state.lang === "ar" ? "استهلاك مرتفع بشكل غير طبيعي" : "Unusually high consumption" });
    if (inactiveDays !== null && inactiveDays >= 90) alerts.push({ item, level: "warning", text: state.lang === "ar" ? `غير مستخدم منذ ${inactiveDays} يومًا` : `Unused for ${inactiveDays} days` });
    return alerts;
  });
}

function renderInventoryManagement() {
  const items = tenantRecords("inventory").filter((item) => {
    const query = inventoryFilters.search.trim().toLowerCase();
    return (!query || JSON.stringify(item).toLowerCase().includes(query))
      && (!inventoryFilters.warehouseId || item.warehouseId === inventoryFilters.warehouseId)
      && (!inventoryFilters.category || item.category === inventoryFilters.category);
  });
  const warehouses = tenantRecords("warehouses");
  const receipts = tenantRecords("inventoryReceipts");
  const issues = tenantRecords("inventoryIssues");
  const counts = tenantRecords("inventoryCounts");
  const totalQuantity = items.reduce((sum, item) => sum + Number(item.quantity || 0), 0);
  const totalValue = items.reduce((sum, item) => sum + Number(item.quantity || 0) * Number(item.purchasePrice || 0), 0);
  const alerts = inventoryAlerts();
  const tabs = [
    ["items", state.lang === "ar" ? "الأصناف" : "Items"],
    ["warehouses", state.lang === "ar" ? "المستودعات" : "Warehouses"],
    ["receipts", state.lang === "ar" ? "استلام المواد" : "Receipts"],
    ["issues", state.lang === "ar" ? "صرف المواد" : "Issues"],
    ["counts", state.lang === "ar" ? "الجرد" : "Stock counts"]
  ];
  return `
    ${renderMetrics([
      [state.lang === "ar" ? "عدد الأصناف" : "Items", items.length],
      [state.lang === "ar" ? "إجمالي الكميات" : "Total quantity", totalQuantity],
      [state.lang === "ar" ? "قيمة المخزون" : "Inventory value", money(totalValue)],
      [state.lang === "ar" ? "تنبيهات المخزون" : "Stock alerts", alerts.length]
    ])}
    <section class="panel inventory-management">
      <div class="panel-head">
        <div><h2>${state.lang === "ar" ? "إدارة المخزون والمستودعات" : "Inventory and warehouses"}</h2><p class="muted">${state.lang === "ar" ? "حركات مترابطة حسب الشركة والمستودع والمشروع" : "Tenant, warehouse, and project-scoped movements"}</p></div>
        <button data-scan-inventory>${state.lang === "ar" ? "مسح باركود / QR" : "Scan barcode / QR"}</button>
      </div>
      <div class="inventory-tabs">${tabs.map(([id, label]) => `<button class="${inventoryView === id ? "active" : ""}" data-inventory-view="${id}">${label}</button>`).join("")}</div>
      ${inventoryView === "items" ? `
        <div class="toolbar inventory-toolbar">
          <input data-inventory-filter="search" placeholder="${t("search")}" value="${escapeHtml(inventoryFilters.search)}" />
          <select data-inventory-filter="warehouseId"><option value="">${state.lang === "ar" ? "كل المستودعات" : "All warehouses"}</option>${warehouses.map((warehouse) => `<option value="${warehouse.id}" ${inventoryFilters.warehouseId === warehouse.id ? "selected" : ""}>${escapeHtml(warehouse.name)}</option>`).join("")}</select>
          <input data-inventory-filter="category" placeholder="${state.lang === "ar" ? "التصنيف" : "Category"}" value="${escapeHtml(inventoryFilters.category)}" />
          ${canPerform("inventory", "add") ? `<button class="primary" data-open-create="inventory">${state.lang === "ar" ? "إضافة صنف" : "Add item"}</button>` : ""}
        </div>
        <div class="table-wrap"><table><thead><tr><th>${state.lang === "ar" ? "الصنف" : "Item"}</th><th>${state.lang === "ar" ? "التصنيف" : "Category"}</th><th>${state.lang === "ar" ? "المستودع" : "Warehouse"}</th><th>${state.lang === "ar" ? "الكمية" : "Quantity"}</th><th>${state.lang === "ar" ? "القيمة" : "Value"}</th><th>Barcode / QR</th><th>${t("actions")}</th></tr></thead><tbody>
          ${items.map((item) => `<tr><td><strong>${escapeHtml(item.name)}</strong><small class="table-subtitle">${escapeHtml(inventoryItemCode(item))} · ${escapeHtml(item.unit || "-")}</small></td><td>${escapeHtml(item.category || "-")}</td><td>${escapeHtml(warehouseName(item.warehouseId, item.warehouse))}</td><td><strong class="${Number(item.quantity) <= Number(item.reorderLevel) ? "negative" : ""}">${Number(item.quantity || 0)}</strong></td><td>${money(Number(item.quantity || 0) * Number(item.purchasePrice || 0))}</td><td><span class="inventory-barcode">${escapeHtml(inventoryItemCode(item))}</span><button class="icon-action" data-print-inventory-code="${item.id}" title="${state.lang === "ar" ? "طباعة الكود" : "Print code"}">⌑</button></td><td><div class="row-actions"><button data-edit="inventory" data-id="${item.id}">${t("edit")}</button><button class="danger" data-delete="inventory" data-id="${item.id}">${t("delete")}</button></div></td></tr>`).join("") || `<tr><td colspan="7">${t("noData")}</td></tr>`}
        </tbody></table></div>
      ` : inventoryView === "warehouses" ? `
        <div class="panel-head"><h3>${state.lang === "ar" ? "المستودعات" : "Warehouses"}</h3>${canPerform("inventory", "add") ? `<button class="primary" data-open-create="warehouses">${state.lang === "ar" ? "إضافة مستودع" : "Add warehouse"}</button>` : ""}</div>
        <div class="warehouse-grid">${warehouses.map((warehouse) => {
          const warehouseItems = tenantRecords("inventory").filter((item) => item.warehouseId === warehouse.id);
          return `<article class="warehouse-card"><div><strong>${escapeHtml(warehouse.name)}</strong><span>${escapeHtml(warehouse.code || "-")}</span></div><p>${escapeHtml(warehouse.location || "-")}</p><div class="warehouse-stats"><span>${warehouseItems.length} ${state.lang === "ar" ? "صنف" : "items"}</span><span>${warehouseItems.reduce((sum, item) => sum + Number(item.quantity || 0), 0)}</span><strong>${money(warehouseItems.reduce((sum, item) => sum + Number(item.quantity || 0) * Number(item.purchasePrice || 0), 0))}</strong></div><div class="row-actions"><button data-edit="warehouses" data-id="${warehouse.id}">${t("edit")}</button></div></article>`;
        }).join("") || emptyState()}</div>
      ` : inventoryView === "receipts" ? renderInventoryMovementTable("inventoryReceipts", receipts, "receipt")
        : inventoryView === "issues" ? renderInventoryMovementTable("inventoryIssues", issues, "issue")
        : renderInventoryCountTable(counts)}
    </section>
    ${alerts.length ? `<section class="panel"><div class="panel-head"><h2>${state.lang === "ar" ? "تنبيهات المخزون" : "Inventory alerts"}</h2><span class="badge warning">${alerts.length}</span></div><div class="important-alerts-list">${alerts.map((alert) => `<div class="important-alert ${alert.level === "danger" ? "is-expired" : "is-warning"}"><span class="alert-status">${escapeHtml(alert.text)}</span><span class="alert-main"><strong>${escapeHtml(alert.item.name)}</strong><small>${escapeHtml(inventoryItemCode(alert.item))}</small></span><span class="alert-days">${Number(alert.item.quantity || 0)} ${escapeHtml(alert.item.unit || "")}</span></div>`).join("")}</div></section>` : ""}
  `;
}

function renderInventoryMovementTable(collection, records, kind) {
  const isReceipt = kind === "receipt";
  return `
    <div class="panel-head"><h3>${isReceipt ? (state.lang === "ar" ? "سندات الاستلام" : "Material receipts") : (state.lang === "ar" ? "سندات الصرف" : "Material issues")}</h3>${canPerform("inventory", "add") ? `<button class="primary" data-open-create="${collection}">${isReceipt ? (state.lang === "ar" ? "سند استلام جديد" : "New receipt") : (state.lang === "ar" ? "سند صرف جديد" : "New issue")}</button>` : ""}</div>
    <div class="table-wrap"><table><thead><tr><th>${state.lang === "ar" ? "رقم السند" : "Voucher"}</th><th>${t("date")}</th><th>${state.lang === "ar" ? "الصنف" : "Item"}</th><th>${state.lang === "ar" ? "المستودع" : "Warehouse"}</th><th>${state.lang === "ar" ? "المشروع" : "Project"}</th><th>${state.lang === "ar" ? "الكمية" : "Quantity"}</th><th>${state.lang === "ar" ? "الإجمالي" : "Total"}</th></tr></thead><tbody>${records.map((record) => {
      const item = tenantRecords("inventory").find((entry) => entry.id === record.itemId);
      return `<tr><td>${escapeHtml(record.voucherNumber || "-")}</td><td>${escapeHtml(record.date || "-")}</td><td>${escapeHtml(item?.name || "-")}</td><td>${escapeHtml(warehouseName(record.warehouseId))}</td><td>${escapeHtml(projectById(record.projectId)?.name || "-")}</td><td>${Number(record.quantity || 0)}</td><td>${money(record.total || 0)}</td></tr>`;
    }).join("") || `<tr><td colspan="7">${t("noData")}</td></tr>`}</tbody></table></div>
  `;
}

function renderInventoryCountTable(records) {
  return `<div class="panel-head"><h3>${state.lang === "ar" ? "سجلات الجرد" : "Stock counts"}</h3>${canPerform("inventory", "add") ? `<button class="primary" data-open-create="inventoryCounts">${state.lang === "ar" ? "جرد جديد" : "New count"}</button>` : ""}</div><div class="table-wrap"><table><thead><tr><th>${state.lang === "ar" ? "رقم الجرد" : "Count no."}</th><th>${t("date")}</th><th>${state.lang === "ar" ? "الصنف" : "Item"}</th><th>${state.lang === "ar" ? "كمية النظام" : "System"}</th><th>${state.lang === "ar" ? "الفعلي" : "Actual"}</th><th>${state.lang === "ar" ? "الفرق" : "Difference"}</th><th>${t("status")}</th></tr></thead><tbody>${records.map((record) => `<tr><td>${escapeHtml(record.countNumber || "-")}</td><td>${escapeHtml(record.date || "-")}</td><td>${escapeHtml(tenantRecords("inventory").find((item) => item.id === record.itemId)?.name || "-")}</td><td>${Number(record.systemQuantity || 0)}</td><td>${Number(record.actualQuantity || 0)}</td><td><strong>${Number(record.difference || 0)}</strong></td><td>${formatCell(record.status)}</td></tr>`).join("") || `<tr><td colspan="7">${t("noData")}</td></tr>`}</tbody></table></div>`;
}

async function scanInventoryCode() {
  if (!("BarcodeDetector" in window)) {
    showToast(state.lang === "ar" ? "المسح بالكاميرا غير مدعوم في هذا المتصفح. استخدم البحث بكود الصنف." : "Camera scanning is not supported in this browser. Search by item code instead.");
    return;
  }
  const input = document.createElement("input");
  input.type = "file";
  input.accept = "image/*";
  input.capture = "environment";
  input.onchange = async () => {
    try {
      const file = input.files?.[0];
      if (!file) return;
      const bitmap = await createImageBitmap(file);
      const detector = new BarcodeDetector({ formats: ["qr_code", "code_128", "ean_13", "ean_8"] });
      const codes = await detector.detect(bitmap);
      bitmap.close?.();
      if (!codes[0]?.rawValue) throw new Error(state.lang === "ar" ? "لم يتم العثور على كود واضح" : "No readable code found");
      inventoryFilters.search = codes[0].rawValue.split(":").pop();
      inventoryView = "items";
      render();
    } catch (error) {
      showToast(error.message);
    }
  };
  input.click();
}

function printInventoryCode(itemId) {
  const item = tenantRecords("inventory").find((entry) => entry.id === itemId);
  if (!item) return;
  const code = inventoryItemCode(item);
  const popup = window.open("", "_blank", "width=520,height=420");
  popup.document.write(`<html dir="${state.lang === "ar" ? "rtl" : "ltr"}"><head><title>${escapeHtml(item.name)}</title><style>body{font-family:Arial;text-align:center;padding:40px}.bars{height:90px;margin:24px auto;width:320px;background:repeating-linear-gradient(90deg,#000 0 3px,#fff 3px 6px,#000 6px 8px,#fff 8px 12px)}strong{font-size:24px}small{display:block;margin-top:12px;font-size:16px}</style></head><body><h2>${escapeHtml(item.name)}</h2><div class="bars"></div><strong>${escapeHtml(code)}</strong><small>${escapeHtml(item.qrValue || `${tenantId()}:${code}`)}</small><script>window.print()</script></body></html>`);
  popup.document.close();
}

function quotationItems(quotationId) {
  return tenantRecords("quotationItems").filter((item) => item.quotationId === quotationId);
}

function quotationTotal(quotation) {
  const subtotal = quotationItems(quotation.id).reduce((sum, item) => sum + Number(item.total || 0), 0);
  return Math.max(0, subtotal + Number(quotation.tax || 0) + Number(quotation.deliveryCost || 0) - Number(quotation.discount || 0));
}

function quotationScore(quotation, quotations) {
  const totals = quotations.map(quotationTotal).filter((value) => value > 0);
  const maxTotal = Math.max(...totals, 1);
  const priceScore = Math.max(0, 100 - (quotationTotal(quotation) / maxTotal) * 100 + 50);
  const deliveryScore = Math.max(0, 100 - Math.min(100, Number(quotation.deliveryDays || 30) * 2));
  const paymentScore = /30|60|90|آجل|credit/i.test(quotation.paymentTerms || "") ? 85 : 60;
  const qualityScore = Math.min(100, Number(quotation.supplierQuality || 70));
  const ratingScore = Math.min(100, Number(quotation.supplierRating || 70));
  const availabilityScore = Math.min(100, Number(quotation.availabilityScore || 70));
  const warrantyScore = quotation.warranty ? 85 : 50;
  return priceScore * 0.4 + deliveryScore * 0.15 + paymentScore * 0.1 + qualityScore * 0.1 + warrantyScore * 0.08 + availabilityScore * 0.1 + ratingScore * 0.07;
}

function selectedQuotationGroup() {
  return tenantRecords("supplierQuotations").filter((quotation) =>
    (!quotationFilters.projectId || quotation.projectId === quotationFilters.projectId)
    && (!quotationFilters.purchaseRequest || String(quotation.purchaseRequest || "").toLowerCase().includes(quotationFilters.purchaseRequest.toLowerCase()))
  );
}

function quotationRecommendation(quotations) {
  if (!quotations.length) return "";
  const ranked = [...quotations].sort((a, b) => quotationScore(b, quotations) - quotationScore(a, quotations));
  const best = ranked[0];
  const lowest = [...quotations].sort((a, b) => quotationTotal(a) - quotationTotal(b))[0];
  const saving = quotations.length > 1
    ? ((Math.max(...quotations.map(quotationTotal)) - quotationTotal(best)) / Math.max(...quotations.map(quotationTotal), 1)) * 100
    : 0;
  return state.lang === "ar"
    ? `أفضل عرض مقترح هو ${best.supplierName || "المورد"} بدرجة ${quotationScore(best, quotations).toFixed(1)}%. ${best.id === lowest.id ? `وهو الأقل إجمالاً مع وفر تقريبي ${saving.toFixed(1)}%.` : "تم ترشيحه بناءً على السعر والتوريد والدفع والجودة والضمان والتوفر."}`
    : `The recommended quotation is ${best.supplierName || "the supplier"} with a ${quotationScore(best, quotations).toFixed(1)}% score. ${best.id === lowest.id ? `It is also the lowest total, with an estimated ${saving.toFixed(1)}% saving.` : "It ranks best across price, delivery, payment, quality, warranty, and availability."}`;
}

function renderQuotationAnalysis() {
  const quotations = selectedQuotationGroup();
  const projects = tenantRecords("projects").filter(isProjectOpen);
  const ranked = [...quotations].sort((a, b) => quotationScore(b, quotations) - quotationScore(a, quotations));
  const bestId = ranked[0]?.id;
  const allDescriptions = [...new Set(quotations.flatMap((quotation) => quotationItems(quotation.id).map((item) => item.description)))];
  return `
    <section class="quotation-page">
      <section class="panel quotation-header">
        <div class="panel-head">
          <div><h2>${state.lang === "ar" ? "تحليل عروض الأسعار" : "Quotation analysis"}</h2><p class="muted">${state.lang === "ar" ? "رفع، قراءة، مراجعة ومقارنة عروض الموردين" : "Upload, extract, review, and compare supplier quotations"}</p></div>
          ${canPerform("quotationAnalysis", "add") ? `<button class="primary" data-upload-quotation>${state.lang === "ar" ? "رفع عروض الأسعار" : "Upload quotations"}</button><input id="quotation-file-input" type="file" multiple hidden accept=".pdf,.xlsx,.xls,.doc,.docx,.jpg,.jpeg,.png,.webp,application/pdf,image/*" />` : ""}
        </div>
        <div class="quotation-filters">
          <select data-quotation-filter="projectId"><option value="">${state.lang === "ar" ? "كل المشاريع" : "All projects"}</option>${projects.map((project) => `<option value="${project.id}" ${quotationFilters.projectId === project.id ? "selected" : ""}>${escapeHtml(project.name)}</option>`).join("")}</select>
          <input data-quotation-filter="purchaseRequest" placeholder="${state.lang === "ar" ? "طلب الشراء المرتبط" : "Purchase request"}" value="${escapeHtml(quotationFilters.purchaseRequest)}" />
        </div>
      </section>
      ${renderMetrics([
        [state.lang === "ar" ? "العروض المرفوعة" : "Uploaded", quotations.length],
        [state.lang === "ar" ? "تم التحليل" : "Analyzed", quotations.filter((item) => item.analysisStatus === "analyzed").length],
        [state.lang === "ar" ? "يحتاج مراجعة" : "Needs review", quotations.filter((item) => item.analysisStatus === "needs_review").length],
        [state.lang === "ar" ? "أوامر الشراء" : "Purchase orders", tenantRecords("purchaseOrders").length]
      ])}
      <section class="panel">
        <div class="panel-head"><h3>${state.lang === "ar" ? "الملفات المرفوعة" : "Uploaded files"}</h3>${quotationAnalysisBusy ? `<span class="badge warning">${state.lang === "ar" ? "جاري التحليل..." : "Analyzing..."}</span>` : ""}</div>
        <div class="table-wrap"><table><thead><tr><th>${state.lang === "ar" ? "الملف" : "File"}</th><th>${state.lang === "ar" ? "المورد" : "Supplier"}</th><th>${state.lang === "ar" ? "رقم العرض" : "Quotation no."}</th><th>${state.lang === "ar" ? "الحالة" : "Status"}</th><th>${state.lang === "ar" ? "الإجمالي" : "Total"}</th><th>${t("actions")}</th></tr></thead><tbody>${quotations.map((quotation) => `<tr class="${quotation.id === bestId ? "quotation-best-row" : ""}"><td><strong>${escapeHtml(quotation.fileName || "-")}</strong><small class="table-subtitle">${escapeHtml(projectById(quotation.projectId)?.name || "-")}</small></td><td>${escapeHtml(quotation.supplierName || "-")}</td><td>${escapeHtml(quotation.quotationNumber || "-")}</td><td><span class="badge ${quotation.analysisStatus === "needs_review" ? "warning" : ""}">${escapeHtml(quotationStatusText(quotation.analysisStatus))}</span></td><td>${money(quotationTotal(quotation))}</td><td><div class="row-actions">${quotation.fileUrl || quotation.fileData ? `<a class="button-link" href="${escapeHtml(quotation.fileUrl || quotation.fileData)}" target="_blank" rel="noopener">${state.lang === "ar" ? "عرض الملف" : "View file"}</a>` : ""}<button data-review-quotation="${quotation.id}">${state.lang === "ar" ? "مراجعة" : "Review"}</button><button data-select-quotation="${quotation.id}">${state.lang === "ar" ? "اختيار" : "Select"}</button>${quotation.selected && quotation.approvalStatus !== "approved" ? `<button data-approve-quotation="${quotation.id}">${state.lang === "ar" ? "اعتماد" : "Approve"}</button>` : ""}<button data-create-expected-expense="${quotation.id}">${state.lang === "ar" ? "مصروف متوقع" : "Expected expense"}</button><button class="primary" data-create-purchase-order="${quotation.id}">${state.lang === "ar" ? "أمر شراء" : "Purchase order"}</button></div></td></tr>`).join("") || `<tr><td colspan="6">${t("noData")}</td></tr>`}</tbody></table></div>
      </section>
      ${quotations.length ? `<section class="panel"><div class="panel-head"><h3>${state.lang === "ar" ? "التوصية الذكية" : "Smart recommendation"}</h3><div class="row-actions"><button data-export-quotation-comparison="pdf">PDF</button><button data-export-quotation-comparison="excel">Excel</button></div></div><p class="quotation-recommendation">${escapeHtml(quotationRecommendation(quotations))}</p></section>` : ""}
      ${quotations.length ? `<section class="panel"><div class="panel-head"><h3>${state.lang === "ar" ? "جدول مقارنة العروض" : "Quotation comparison"}</h3></div><div class="table-wrap"><table class="quotation-comparison"><thead><tr><th>${state.lang === "ar" ? "البند" : "Item"}</th>${quotations.map((quotation) => `<th>${escapeHtml(quotation.supplierName || quotation.fileName)}</th>`).join("")}<th>${state.lang === "ar" ? "أفضل مورد" : "Best supplier"}</th></tr></thead><tbody>${allDescriptions.map((description) => {
        const offers = quotations.map((quotation) => ({ quotation, item: quotationItems(quotation.id).find((item) => item.description === description) }));
        const available = offers.filter((offer) => offer.item);
        const best = available.sort((a, b) => Number(a.item.unitPrice) - Number(b.item.unitPrice))[0];
        return `<tr><td><strong>${escapeHtml(description)}</strong></td>${offers.map((offer) => `<td class="${best?.quotation.id === offer.quotation.id ? "best-price" : ""}">${offer.item ? `${Number(offer.item.quantity || 0)} ${escapeHtml(offer.item.unit || "")}<br><strong>${money(offer.item.unitPrice)}</strong><br>${money(offer.item.total)}` : "-"}</td>`).join("")}<td>${escapeHtml(best?.quotation.supplierName || "-")}</td></tr>`;
      }).join("")}<tr class="comparison-total"><td>${state.lang === "ar" ? "الإجمالي النهائي" : "Final total"}</td>${quotations.map((quotation) => `<td class="${quotation.id === [...quotations].sort((a, b) => quotationTotal(a) - quotationTotal(b))[0]?.id ? "best-price" : ""}"><strong>${money(quotationTotal(quotation))}</strong><br><small>${Number(quotation.deliveryDays || 0)} ${state.lang === "ar" ? "يوم" : "days"} · ${escapeHtml(quotation.paymentTerms || "-")}</small></td>`).join("")}<td>${escapeHtml([...quotations].sort((a, b) => quotationScore(b, quotations) - quotationScore(a, quotations))[0]?.supplierName || "-")}</td></tr></tbody></table></div></section>` : ""}
      <section class="panel"><div class="panel-head"><h3>${state.lang === "ar" ? "أوامر الشراء الناتجة" : "Generated purchase orders"}</h3></div><div class="table-wrap"><table><thead><tr><th>${state.lang === "ar" ? "رقم الأمر" : "Order no."}</th><th>${state.lang === "ar" ? "المورد" : "Supplier"}</th><th>${state.lang === "ar" ? "المشروع" : "Project"}</th><th>${state.lang === "ar" ? "القيمة" : "Amount"}</th><th>${t("status")}</th></tr></thead><tbody>${tenantRecords("purchaseOrders").map((order) => `<tr><td>${escapeHtml(order.orderNumber)}</td><td>${escapeHtml(order.supplierName || "-")}</td><td>${escapeHtml(projectById(order.projectId)?.name || "-")}</td><td>${money(order.amount)}</td><td>${formatCell(order.status)}</td></tr>`).join("") || `<tr><td colspan="5">${t("noData")}</td></tr>`}</tbody></table></div></section>
    </section>
  `;
}

function renderQuotationReviewModal() {
  const quotation = tenantRecords("supplierQuotations").find((item) => item.id === modal.quotationId);
  if (!quotation) return "";
  const items = quotationItems(quotation.id);
  return `<div class="modal"><section class="modal-card quotation-review-modal"><div class="modal-head"><div><h2>${state.lang === "ar" ? "مراجعة العرض" : "Review quotation"} - ${escapeHtml(quotation.supplierName || quotation.fileName)}</h2><p class="muted">${escapeHtml(quotation.missingFields?.join("، ") || (state.lang === "ar" ? "لا توجد حقول ناقصة مسجلة" : "No missing fields recorded"))}</p></div><button data-close-modal>×</button></div><div class="toolbar"><button data-edit="supplierQuotations" data-id="${quotation.id}">${state.lang === "ar" ? "تعديل بيانات العرض" : "Edit quotation data"}</button><button class="primary" data-add-quotation-item="${quotation.id}">${state.lang === "ar" ? "إضافة بند" : "Add item"}</button></div><div class="table-wrap"><table><thead><tr><th>${state.lang === "ar" ? "البند" : "Item"}</th><th>${state.lang === "ar" ? "الكمية" : "Quantity"}</th><th>${state.lang === "ar" ? "الوحدة" : "Unit"}</th><th>${state.lang === "ar" ? "سعر الوحدة" : "Unit price"}</th><th>${state.lang === "ar" ? "الإجمالي" : "Total"}</th><th>${t("actions")}</th></tr></thead><tbody>${items.map((item) => `<tr><td>${escapeHtml(item.description)}</td><td>${Number(item.quantity || 0)}</td><td>${escapeHtml(item.unit || "-")}</td><td>${money(item.unitPrice)}</td><td>${money(item.total)}</td><td><div class="row-actions"><button data-edit="quotationItems" data-id="${item.id}">${t("edit")}</button><button class="danger" data-delete="quotationItems" data-id="${item.id}">${t("delete")}</button></div></td></tr>`).join("") || `<tr><td colspan="6">${t("noData")}</td></tr>`}</tbody></table></div></section></div>`;
}

function quotationStatusText(status) {
  return {
    uploaded: state.lang === "ar" ? "تم الرفع" : "Uploaded",
    analyzing: state.lang === "ar" ? "جاري التحليل" : "Analyzing",
    needs_review: state.lang === "ar" ? "يحتاج مراجعة" : "Needs review",
    analyzed: state.lang === "ar" ? "تم التحليل" : "Analyzed",
    approved: state.lang === "ar" ? "معتمد" : "Approved"
  }[status] || status || "-";
}

function quotationComparisonReport() {
  const quotations = selectedQuotationGroup();
  return makeReport(
    state.lang === "ar" ? "مقارنة عروض الأسعار" : "Quotation comparison",
    "quotation-comparison",
    [
      { key: "supplier", label: state.lang === "ar" ? "المورد" : "Supplier" },
      { key: "quotationNumber", label: state.lang === "ar" ? "رقم العرض" : "Quotation number" },
      { key: "items", label: state.lang === "ar" ? "عدد البنود" : "Items", type: "number" },
      { key: "tax", label: state.lang === "ar" ? "الضريبة" : "Tax", type: "number" },
      { key: "deliveryDays", label: state.lang === "ar" ? "مدة التوريد" : "Delivery days", type: "number" },
      { key: "paymentTerms", label: state.lang === "ar" ? "شروط الدفع" : "Payment terms" },
      { key: "score", label: state.lang === "ar" ? "درجة التقييم" : "Score", type: "number" },
      { key: "total", label: state.lang === "ar" ? "الإجمالي" : "Total", type: "number" }
    ],
    quotations.map((quotation) => ({
      supplier: quotation.supplierName,
      quotationNumber: quotation.quotationNumber,
      items: quotationItems(quotation.id).length,
      tax: quotation.tax,
      deliveryDays: quotation.deliveryDays,
      paymentTerms: quotation.paymentTerms,
      score: Number(quotationScore(quotation, quotations).toFixed(1)),
      total: quotationTotal(quotation)
    })),
    [[state.lang === "ar" ? "التوصية" : "Recommendation", quotationRecommendation(quotations)]]
  );
}

function surveyUnitText(unit) {
  return {
    squareMeter: state.lang === "ar" ? "متر مربع" : "Square meter",
    linearMeter: state.lang === "ar" ? "متر طولي" : "Linear meter",
    cubicMeter: state.lang === "ar" ? "متر مكعب" : "Cubic meter",
    count: state.lang === "ar" ? "عدد" : "Count",
    lumpSum: state.lang === "ar" ? "مقطوعية" : "Lump sum"
  }[unit] || unit || "-";
}

function calculateSurveyQuantity(values) {
  const length = Number(values.length || 0);
  const width = Number(values.width || 0);
  const height = Number(values.height || 0);
  const count = Math.max(1, Number(values.count || 1));
  if (values.unit === "squareMeter") return length * width * count;
  if (values.unit === "linearMeter") return length * count;
  if (values.unit === "cubicMeter") return length * width * height * count;
  if (values.unit === "count") return Number(values.count || 0);
  return Number(values.manualQuantity || 0);
}

function nextSurveyNumber(collection) {
  const prefix = collection === "contractorSurveys" ? "CS" : "QS";
  return `${prefix}-${String(tenantRecords(collection, true).length + 1).padStart(5, "0")}`;
}

function filteredSurveyRecords(collection) {
  const query = surveyFilters.search.trim().toLowerCase();
  return tenantRecords(collection).filter((record) => {
    const contractor = tenantRecords("partners").find((item) => item.id === record.contractorId);
    const haystack = `${record.surveyNumber} ${record.itemName} ${record.workType} ${record.description} ${record.notes} ${contractor?.name || ""}`.toLowerCase();
    return (!query || haystack.includes(query))
      && (!surveyFilters.projectId || record.projectId === surveyFilters.projectId)
      && (!surveyFilters.contractorId || collection === "companySurveys" || record.contractorId === surveyFilters.contractorId)
      && (!surveyFilters.itemName || String(record.itemName || "").toLowerCase().includes(surveyFilters.itemName.toLowerCase()))
      && (!surveyFilters.workType || String(record.workType || "").toLowerCase().includes(surveyFilters.workType.toLowerCase()))
      && (!surveyFilters.from || record.surveyDate >= surveyFilters.from)
      && (!surveyFilters.to || record.surveyDate <= surveyFilters.to)
      && (!surveyFilters.approvalStatus || record.approvalStatus === surveyFilters.approvalStatus)
      && (!surveyFilters.unit || record.unit === surveyFilters.unit);
  });
}

function surveyComparisonRows(
  company = filteredSurveyRecords("companySurveys"),
  contractors = filteredSurveyRecords("contractorSurveys")
) {
  const keys = [...new Set([...company, ...contractors].map((record) => `${record.projectId}|${String(record.itemName || "").trim().toLowerCase()}|${record.unit}`))];
  return keys.map((key) => {
    const [projectId, itemKey, unit] = key.split("|");
    const companyRows = company.filter((record) => record.projectId === projectId && String(record.itemName || "").trim().toLowerCase() === itemKey && record.unit === unit);
    const contractorRows = contractors.filter((record) => record.projectId === projectId && String(record.itemName || "").trim().toLowerCase() === itemKey && record.unit === unit);
    const companyQuantity = companyRows.reduce((sum, record) => sum + Number(record.quantity || 0), 0);
    const contractorQuantity = contractorRows.reduce((sum, record) => sum + Number(record.quantity || 0), 0);
    const companyCost = companyRows.reduce((sum, record) => sum + Number(record.total || 0), 0);
    const contractorCost = contractorRows.reduce((sum, record) => sum + Number(record.total || 0), 0);
    const difference = companyQuantity - contractorQuantity;
    const differencePercent = companyQuantity ? (Math.abs(difference) / companyQuantity) * 100 : contractorQuantity ? 100 : 0;
    return {
      projectId,
      itemName: companyRows[0]?.itemName || contractorRows[0]?.itemName || itemKey,
      unit,
      companyQuantity,
      contractorQuantity,
      difference,
      differencePercent,
      companyCost,
      contractorCost,
      costDifference: companyCost - contractorCost
    };
  });
}

async function syncSurveyProjectDeviationNotes(projectId) {
  const project = tenantRecords("projects", true).find((item) => item.id === projectId);
  if (!project) return;
  const threshold = Number(surveyFilters.threshold || 15);
  const deviations = surveyComparisonRows(
    tenantRecords("companySurveys").filter((record) => record.projectId === projectId),
    tenantRecords("contractorSurveys").filter((record) => record.projectId === projectId)
  )
    .filter((row) => row.differencePercent > threshold)
    .map((row) => ({
      id: `${row.projectId}-${row.itemName}-${row.unit}`.toLowerCase().replace(/[^a-z0-9\u0600-\u06ff-]+/g, "-"),
      itemName: row.itemName,
      unit: row.unit,
      differencePercent: Number(row.differencePercent.toFixed(2)),
      companyQuantity: row.companyQuantity,
      contractorQuantity: row.contractorQuantity,
      message: state.lang === "ar"
        ? `انحراف في بند ${row.itemName} بنسبة ${row.differencePercent.toFixed(1)}%`
        : `${row.itemName} deviation is ${row.differencePercent.toFixed(1)}%`,
      updatedAt: new Date().toISOString()
    }));
  project.surveyDeviationNotes = deviations;
  stampRecord(project, "updated");
  if (window.constructoCloud?.enabled) {
    await constructoCloud.saveCompanyRecord(tenantId(), "projects", project);
  }
}

function surveyAnalytics(records) {
  const byItem = new Map();
  const byProject = new Map();
  records.forEach((record) => {
    byItem.set(record.itemName, (byItem.get(record.itemName) || 0) + Number(record.quantity || 0));
    byProject.set(record.projectId, {
      quantity: (byProject.get(record.projectId)?.quantity || 0) + Number(record.quantity || 0),
      value: (byProject.get(record.projectId)?.value || 0) + Number(record.total || 0)
    });
  });
  const topItem = [...byItem.entries()].sort((a, b) => b[1] - a[1])[0];
  const topProject = [...byProject.entries()].sort((a, b) => b[1].quantity - a[1].quantity)[0];
  const meterRows = records.filter((record) => ["squareMeter", "linearMeter", "cubicMeter"].includes(record.unit) && Number(record.quantity) > 0);
  const averageMeterCost = meterRows.length
    ? meterRows.reduce((sum, record) => sum + Number(record.total || 0) / Number(record.quantity || 1), 0) / meterRows.length
    : 0;
  const monthly = new Map();
  records.forEach((record) => {
    const month = String(record.surveyDate || "").slice(0, 7);
    if (month) monthly.set(month, (monthly.get(month) || 0) + Number(record.quantity || 0));
  });
  const series = [...monthly.entries()].sort((a, b) => a[0].localeCompare(b[0]));
  const forecast = series.length >= 2 ? Math.max(0, series.at(-1)[1] + (series.at(-1)[1] - series.at(-2)[1])) : series.at(-1)?.[1] || 0;
  return { byItem, byProject, topItem, topProject, averageMeterCost, series, forecast };
}

function renderQuantitySurvey() {
  const collection = surveyView === "contractor" ? "contractorSurveys" : "companySurveys";
  const records = surveyView === "comparison" || surveyView === "analytics"
    ? [...filteredSurveyRecords("companySurveys"), ...filteredSurveyRecords("contractorSurveys")]
    : filteredSurveyRecords(collection);
  const projects = tenantRecords("projects");
  const contractors = tenantRecords("partners").filter((partner) => ["Subcontractor", "subcontractor", "مقاول باطن"].includes(partner.kind));
  const totalQuantity = records.reduce((sum, record) => sum + Number(record.quantity || 0), 0);
  const totalValue = records.reduce((sum, record) => sum + Number(record.total || 0), 0);
  const topProjectQuantity = [...projects].map((project) => ({ project, quantity: records.filter((record) => record.projectId === project.id).reduce((sum, record) => sum + Number(record.quantity || 0), 0) })).sort((a, b) => b.quantity - a.quantity)[0];
  const topProjectValue = [...projects].map((project) => ({ project, value: records.filter((record) => record.projectId === project.id).reduce((sum, record) => sum + Number(record.total || 0), 0) })).sort((a, b) => b.value - a.value)[0];
  const comparison = surveyComparisonRows();
  const analytics = surveyAnalytics(records);
  return `<section class="survey-page">
    ${renderMetrics([
      [state.lang === "ar" ? "إجمالي الكميات" : "Total quantities", totalQuantity.toFixed(2)],
      [state.lang === "ar" ? "إجمالي القيمة" : "Total value", money(totalValue)],
      [state.lang === "ar" ? "عدد البنود" : "Items", new Set(records.map((record) => record.itemName)).size],
      [state.lang === "ar" ? "عدد المشاريع" : "Projects", new Set(records.map((record) => record.projectId)).size],
      [state.lang === "ar" ? "عدد المقاولين" : "Contractors", new Set(records.map((record) => record.contractorId).filter(Boolean)).size],
      [state.lang === "ar" ? "الأعلى كمية" : "Highest quantity", topProjectQuantity?.project?.name || "-"],
      [state.lang === "ar" ? "الأعلى قيمة" : "Highest value", topProjectValue?.project?.name || "-"]
    ])}
    <section class="panel">
      <div class="panel-head"><div><h2>${state.lang === "ar" ? "الحصر" : "Quantity surveying"}</h2><p class="muted">${state.lang === "ar" ? "حصر الشركة ومقاولي الباطن والمقارنة والتحليل" : "Company, subcontractor, comparison, and analytics"}</p></div><div class="row-actions">${canPerform("quantitySurvey", "exportPdf") ? `<button data-survey-export="pdf">PDF</button>` : ""}${canPerform("quantitySurvey", "exportExcel") ? `<button data-survey-export="excel">Excel</button>` : ""}${canPerform("quantitySurvey", "exportPdf") ? `<button data-survey-export="print">${state.lang === "ar" ? "طباعة" : "Print"}</button><button data-survey-export="whatsapp">WhatsApp</button>` : ""}</div></div>
      <div class="inventory-tabs">${[["company", state.lang === "ar" ? "حصر الشركة" : "Company survey"], ["contractor", state.lang === "ar" ? "حصر مقاول باطن" : "Subcontractor survey"], ...(canPerform("quantitySurvey", "compare") ? [["comparison", state.lang === "ar" ? "مقارنة الحصر" : "Comparison"], ["analytics", state.lang === "ar" ? "تحليل الحصر" : "Analytics"]] : [])].map(([id, label]) => `<button class="${surveyView === id ? "active" : ""}" data-survey-view="${id}">${label}</button>`).join("")}</div>
      <div class="survey-filters"><input data-survey-filter="search" placeholder="${t("search")}" value="${escapeHtml(surveyFilters.search)}" /><select data-survey-filter="projectId"><option value="">${state.lang === "ar" ? "كل المشاريع" : "All projects"}</option>${projects.map((project) => `<option value="${project.id}" ${surveyFilters.projectId === project.id ? "selected" : ""}>${escapeHtml(project.name)}</option>`).join("")}</select><select data-survey-filter="contractorId"><option value="">${state.lang === "ar" ? "كل المقاولين" : "All contractors"}</option>${contractors.map((contractor) => `<option value="${contractor.id}" ${surveyFilters.contractorId === contractor.id ? "selected" : ""}>${escapeHtml(contractor.name)}</option>`).join("")}</select><input data-survey-filter="itemName" placeholder="${state.lang === "ar" ? "البند" : "Item"}" value="${escapeHtml(surveyFilters.itemName)}" /><input data-survey-filter="workType" placeholder="${state.lang === "ar" ? "نوع العمل" : "Work type"}" value="${escapeHtml(surveyFilters.workType)}" /><input data-survey-filter="from" type="date" value="${surveyFilters.from}" /><input data-survey-filter="to" type="date" value="${surveyFilters.to}" /><select data-survey-filter="approvalStatus"><option value="">${state.lang === "ar" ? "كل الحالات" : "All statuses"}</option>${["draft", "pending", "approved"].map((status) => `<option value="${status}" ${surveyFilters.approvalStatus === status ? "selected" : ""}>${escapeHtml(status)}</option>`).join("")}</select><select data-survey-filter="unit"><option value="">${state.lang === "ar" ? "كل الوحدات" : "All units"}</option>${["squareMeter", "linearMeter", "cubicMeter", "count", "lumpSum"].map((unit) => `<option value="${unit}" ${surveyFilters.unit === unit ? "selected" : ""}>${surveyUnitText(unit)}</option>`).join("")}</select></div>
      ${surveyView === "company" || surveyView === "contractor" ? renderSurveyRecords(collection, records) : surveyView === "comparison" ? renderSurveyComparison(comparison) : renderSurveyAnalytics(analytics, comparison)}
    </section>
  </section>`;
}

function renderSurveyRecords(collection, records) {
  const contractorMode = collection === "contractorSurveys";
  return `<div class="panel-head"><h3>${contractorMode ? (state.lang === "ar" ? "حصر مقاول باطن" : "Subcontractor survey") : (state.lang === "ar" ? "الحصر الشامل للشركة" : "Company survey")}</h3>${canPerform("quantitySurvey", "add") ? `<button class="primary" data-open-create="${collection}">${state.lang === "ar" ? "إضافة حصر" : "Add survey"}</button>` : ""}</div><div class="table-wrap"><table><thead><tr><th>${state.lang === "ar" ? "رقم الحصر" : "Survey no."}</th><th>${state.lang === "ar" ? "المشروع" : "Project"}</th>${contractorMode ? `<th>${state.lang === "ar" ? "المقاول" : "Contractor"}</th>` : ""}<th>${state.lang === "ar" ? "البند" : "Item"}</th><th>${state.lang === "ar" ? "الوحدة" : "Unit"}</th><th>${state.lang === "ar" ? "الكمية" : "Quantity"}</th><th>${state.lang === "ar" ? "سعر الوحدة" : "Unit price"}</th><th>${state.lang === "ar" ? "الإجمالي" : "Total"}</th><th>${state.lang === "ar" ? "الاعتماد" : "Approval"}</th><th>${t("actions")}</th></tr></thead><tbody>${records.map((record) => `<tr><td><strong>${escapeHtml(record.surveyNumber)}</strong><small class="table-subtitle">${escapeHtml(record.surveyDate || "-")}</small></td><td>${escapeHtml(projectById(record.projectId)?.name || "-")}</td>${contractorMode ? `<td>${escapeHtml(tenantRecords("partners").find((item) => item.id === record.contractorId)?.name || "-")}</td>` : ""}<td>${escapeHtml(record.itemName || "-")}<small class="table-subtitle">${escapeHtml(record.workType || "-")}</small></td><td>${surveyUnitText(record.unit)}</td><td>${Number(record.quantity || 0).toFixed(2)}</td><td>${money(record.unitPrice)}</td><td><strong>${money(record.total)}</strong></td><td>${formatCell(record.approvalStatus)}</td><td><div class="row-actions">${record.attachment || record.fileUrl ? `<button data-view-survey-attachment="${collection}" data-id="${record.id}">${state.lang === "ar" ? "المرفق" : "Attachment"}</button>` : ""}${record.approvalStatus !== "approved" && canPerform("quantitySurvey", "approve") ? `<button data-approve-survey="${collection}" data-id="${record.id}">${state.lang === "ar" ? "اعتماد" : "Approve"}</button>` : ""}${canPerform("quantitySurvey", "edit") ? `<button data-edit="${collection}" data-id="${record.id}">${t("edit")}</button>` : ""}${canPerform("quantitySurvey", "delete") ? `<button class="danger" data-delete="${collection}" data-id="${record.id}">${t("delete")}</button>` : ""}</div></td></tr>`).join("") || `<tr><td colspan="${contractorMode ? 10 : 9}">${t("noData")}</td></tr>`}</tbody></table></div>`;
}

function renderSurveyComparison(rows) {
  const threshold = Number(surveyFilters.threshold || 15);
  return `<div class="panel-head"><h3>${state.lang === "ar" ? "مقارنة حصر الشركة والمقاول" : "Company vs subcontractor comparison"}</h3><label class="survey-threshold">${state.lang === "ar" ? "نسبة التنبيه" : "Alert threshold"} <input data-survey-filter="threshold" type="number" min="1" max="100" value="${threshold}" />%</label></div><div class="table-wrap"><table><thead><tr><th>${state.lang === "ar" ? "المشروع" : "Project"}</th><th>${state.lang === "ar" ? "البند" : "Item"}</th><th>${state.lang === "ar" ? "كمية الشركة" : "Company qty"}</th><th>${state.lang === "ar" ? "كمية المقاول" : "Contractor qty"}</th><th>${state.lang === "ar" ? "الفرق" : "Difference"}</th><th>${state.lang === "ar" ? "نسبة الفرق" : "Difference %"}</th><th>${state.lang === "ar" ? "تكلفة الشركة" : "Company cost"}</th><th>${state.lang === "ar" ? "تكلفة المقاول" : "Contractor cost"}</th><th>${state.lang === "ar" ? "فرق التكلفة" : "Cost difference"}</th></tr></thead><tbody>${rows.map((row) => `<tr class="${row.differencePercent > threshold ? "survey-deviation" : ""}"><td>${escapeHtml(projectById(row.projectId)?.name || "-")}</td><td>${escapeHtml(row.itemName)}<small class="table-subtitle">${surveyUnitText(row.unit)}</small></td><td>${row.companyQuantity.toFixed(2)}</td><td>${row.contractorQuantity.toFixed(2)}</td><td>${row.difference.toFixed(2)}</td><td><strong>${row.differencePercent.toFixed(1)}%</strong></td><td>${money(row.companyCost)}</td><td>${money(row.contractorCost)}</td><td>${money(row.costDifference)}</td></tr>`).join("") || `<tr><td colspan="9">${t("noData")}</td></tr>`}</tbody></table></div>`;
}

function renderSurveyAnalytics(analytics, comparison) {
  const max = Math.max(...analytics.series.map(([, value]) => value), 1);
  return `<div class="survey-analytics-grid"><div class="panel"><h3>${state.lang === "ar" ? "مؤشرات تحليلية" : "Analytical indicators"}</h3><div class="side-grid"><div class="insight"><strong>${state.lang === "ar" ? "أعلى بند تنفيذًا" : "Top executed item"}</strong><p>${escapeHtml(analytics.topItem?.[0] || "-")} · ${Number(analytics.topItem?.[1] || 0).toFixed(2)}</p></div><div class="insight"><strong>${state.lang === "ar" ? "أعلى مشروع استهلاكًا" : "Highest-consuming project"}</strong><p>${escapeHtml(projectById(analytics.topProject?.[0])?.name || "-")}</p></div><div class="insight"><strong>${state.lang === "ar" ? "متوسط تكلفة المتر" : "Average unit cost"}</strong><p>${money(analytics.averageMeterCost)}</p></div><div class="insight"><strong>${state.lang === "ar" ? "توقع الشهر القادم" : "Next-month forecast"}</strong><p>${analytics.forecast.toFixed(2)}</p></div><div class="insight"><strong>${state.lang === "ar" ? "انحرافات كبيرة" : "Large deviations"}</strong><p>${comparison.filter((row) => row.differencePercent > Number(surveyFilters.threshold || 15)).length}</p></div></div></div><div class="panel"><h3>${state.lang === "ar" ? "المقارنة الشهرية" : "Monthly comparison"}</h3><div class="survey-bars">${analytics.series.map(([month, value]) => `<div><span>${escapeHtml(month)}</span><i style="height:${Math.max(6, (value / max) * 140)}px"></i><strong>${value.toFixed(1)}</strong></div>`).join("") || `<p class="muted">${t("noData")}</p>`}</div></div></div>`;
}

function surveyReport() {
  const collection = surveyView === "contractor" ? "contractorSurveys" : "companySurveys";
  const records = surveyView === "comparison" || surveyView === "analytics" ? [...filteredSurveyRecords("companySurveys"), ...filteredSurveyRecords("contractorSurveys")] : filteredSurveyRecords(collection);
  return makeReport(state.lang === "ar" ? "تقرير الحصر" : "Quantity survey report", "quantity-survey", [
    { key: "number", label: state.lang === "ar" ? "رقم الحصر" : "Survey no." },
    { key: "project", label: state.lang === "ar" ? "المشروع" : "Project" },
    { key: "contractor", label: state.lang === "ar" ? "المقاول" : "Contractor" },
    { key: "item", label: state.lang === "ar" ? "البند" : "Item" },
    { key: "unit", label: state.lang === "ar" ? "الوحدة" : "Unit" },
    { key: "quantity", label: state.lang === "ar" ? "الكمية" : "Quantity", type: "number" },
    { key: "unitPrice", label: state.lang === "ar" ? "سعر الوحدة" : "Unit price", type: "number" },
    { key: "total", label: state.lang === "ar" ? "الإجمالي" : "Total", type: "number" }
  ], records.map((record) => ({ number: record.surveyNumber, project: projectById(record.projectId)?.name || "", contractor: tenantRecords("partners").find((item) => item.id === record.contractorId)?.name || "", item: record.itemName, unit: surveyUnitText(record.unit), quantity: record.quantity, unitPrice: record.unitPrice, total: record.total })), [[state.lang === "ar" ? "إجمالي القيمة" : "Total value", records.reduce((sum, record) => sum + Number(record.total || 0), 0)]]);
}

function surveyWhatsAppText() {
  const report = surveyReport();
  return [report.title, `${state.lang === "ar" ? "عدد البنود" : "Items"}: ${report.rows.length}`, `${state.lang === "ar" ? "إجمالي القيمة" : "Total"}: ${money(report.rows.reduce((sum, row) => sum + Number(row.total || 0), 0))}`, ...report.rows.slice(0, 20).map((row) => `${row.project} | ${row.item} | ${row.quantity} ${row.unit} | ${money(row.total)}`)].join("\n");
}

function nextMarketplaceNumber(prefix, collection) {
  const count = tenantRecords(collection, true).length + 1;
  return `${prefix}-${String(count).padStart(5, "0")}`;
}

function renderMarketplace() {
  const suppliers = marketplaceDirectoryRecords("suppliers").filter((item) => item.status === "active");
  const contractors = marketplaceDirectoryRecords("contractors").filter((item) => item.status === "active");
  const workers = marketplaceDirectoryRecords("workers").filter((item) => item.status === "active");
  const marketplaceRequests = tenantRecords("marketplace_requests");
  const reviews = tenantRecords("marketplace_reviews");
  const subscriptions = currentRole() === "masterAdmin"
    ? state.data.platformSubscriptions.filter((item) => !recordIsDeleted(item))
    : tenantRecords("platformSubscriptions");
  const openRequests = marketplaceRequests.filter((item) => ["open", "offerReceived", "accepted"].includes(item.status)).length;
  const platformProfit = subscriptions.reduce((sum, item) => sum + Number(item.platformProfit || 0), 0);
  const topSupplier = [...suppliers].sort((a, b) => Number(b.rating || 0) - Number(a.rating || 0))[0];
  const cards = [
    ["suppliers", state.lang === "ar" ? "الموردون" : "Suppliers", suppliers.length, "🏪"],
    ["contractorsMarketplace", state.lang === "ar" ? "المقاولون" : "Contractors", contractors.length, "👷"],
    ["workersMarketplace", state.lang === "ar" ? "العمال" : "Workers", workers.length, "🧑‍🔧"],
    ["marketplaceRequests", state.lang === "ar" ? "طلبات السوق" : "Marketplace requests", marketplaceRequests.length, "📣"],
    ["marketplaceReviews", state.lang === "ar" ? "التقييمات" : "Reviews", reviews.length, "★"]
  ];
  return `
    ${renderMetrics([
      [state.lang === "ar" ? "الموردون النشطون" : "Active suppliers", suppliers.length],
      [state.lang === "ar" ? "الطلبات المفتوحة" : "Open requests", openRequests],
      [state.lang === "ar" ? "التقييمات" : "Reviews", reviews.length],
      [state.lang === "ar" ? "أرباح المنصة" : "Platform profit", money(platformProfit)]
    ])}
    <section class="workspace marketplace-workspace">
      <div class="panel marketplace-hero">
        <div class="panel-head">
          <div>
            <h2>${state.lang === "ar" ? "منصة سوق المقاولات" : "Construction marketplace"}</h2>
            <p class="muted">${state.lang === "ar" ? "موردين، سكراب، RFQ، وطلبات عمال ومقاولين داخل منصة واحدة، مع فصل بيانات كل شركة." : "Suppliers, scrap, RFQs, workers, and contractors in one tenant-safe marketplace."}</p>
          </div>
          <div class="row-actions">
            <button class="primary" data-open-create="marketplace_requests">${state.lang === "ar" ? "إنشاء طلب" : "New request"}</button>
            <button data-open-create="marketplace_reviews">${state.lang === "ar" ? "إضافة تقييم" : "Add review"}</button>
          </div>
        </div>
        <div class="marketplace-cards">
          ${cards.map(([moduleId, label, count, icon]) => `
            <button type="button" class="marketplace-card" data-module="${moduleId}">
              <span>${icon}</span>
              <strong>${escapeHtml(label)}</strong>
              <small>${count}</small>
            </button>
          `).join("")}
        </div>
      </div>
      <aside class="panel">
        <div class="panel-head"><h2>${state.lang === "ar" ? "ذكاء السوق" : "Marketplace intelligence"}</h2></div>
        <div class="side-grid">
          <div class="insight"><strong>${state.lang === "ar" ? "أفضل مورد" : "Top supplier"}</strong><p>${escapeHtml(topSupplier?.companyName || "-")} · ${Number(topSupplier?.rating || 0).toFixed(1)} ★</p></div>
          <div class="insight"><strong>${state.lang === "ar" ? "طلبات الموردين" : "Supplier requests"}</strong><p>${marketplaceRequests.filter((item) => item.requestType === "Supplier").length}</p></div>
          <div class="insight"><strong>${state.lang === "ar" ? "طلبات العمالة" : "Labor requests"}</strong><p>${marketplaceRequests.filter((item) => item.requestType === "Workers").length}</p></div>
          <div class="insight"><strong>${state.lang === "ar" ? "متوسط التقييمات" : "Average reviews"}</strong><p>${reviews.length ? (reviews.reduce((sum, item) => sum + Number(item.rating || 0), 0) / reviews.length).toFixed(1) : "0.0"} ★</p></div>
        </div>
      </aside>
    </section>
    <section class="workspace">
      <div class="panel">
        <div class="panel-head"><h2>${state.lang === "ar" ? "الموردون المعتمدون" : "Approved suppliers"}</h2></div>
        ${renderPermissionAwareTable("suppliers", suppliers.slice(0, 5))}
      </div>
      <div class="panel">
        <div class="panel-head"><h2>${state.lang === "ar" ? "طلبات السوق الجديدة" : "Latest marketplace requests"}</h2></div>
        ${renderPermissionAwareTable("marketplace_requests", marketplaceRequests.slice(0, 5))}
      </div>
    </section>
  `;
}

function marketplaceDirectoryConfig(collection) {
  return {
    suppliers: {
      title: state.lang === "ar" ? "الموردون المعتمدون" : "Approved suppliers",
      subtitle: state.lang === "ar" ? "ابحث عن الموردين حسب المدينة أو النشاط أو اسم الشركة." : "Find approved suppliers by city, activity, or company name.",
      name: (item) => item.companyName,
      subtitleOf: (item) => item.specialty || item.activityType,
      avatar: (item) => item.logo,
      filters: [
        ["city", state.lang === "ar" ? "المدينة" : "City"],
        ["specialty", state.lang === "ar" ? "النشاط" : "Activity"]
      ]
    },
    contractors: {
      title: state.lang === "ar" ? "المقاولون المعتمدون" : "Approved contractors",
      subtitle: state.lang === "ar" ? "ابحث عن المقاولين حسب النشاط أو المدينة أو عدد العمال." : "Find contractors by activity, city, or workers count.",
      name: (item) => item.name,
      subtitleOf: (item) => item.activityType,
      avatar: (item) => item.portfolioImages,
      filters: [
        ["city", state.lang === "ar" ? "المدينة" : "City"],
        ["activityType", state.lang === "ar" ? "النشاط" : "Activity"]
      ]
    },
    workers: {
      title: state.lang === "ar" ? "العمال المعتمدون" : "Approved workers",
      subtitle: state.lang === "ar" ? "ابحث عن العمال حسب المهنة أو الجنسية أو المدينة." : "Find workers by profession, nationality, or city.",
      name: (item) => item.name,
      subtitleOf: (item) => item.profession,
      avatar: (item) => item.photo,
      filters: [
        ["city", state.lang === "ar" ? "المدينة" : "City"],
        ["profession", state.lang === "ar" ? "المهنة" : "Profession"],
        ["nationality", state.lang === "ar" ? "الجنسية" : "Nationality"]
      ]
    }
  }[collection];
}

function marketplaceAssetText(value) {
  if (!value) return "";
  if (typeof value === "object") return value.fileName || "";
  return String(value);
}

function renderMarketplaceDirectory(collection) {
  const config = marketplaceDirectoryConfig(collection);
  const query = searchText.trim().toLowerCase();
  const records = marketplaceDirectoryRecords(collection)
    .filter((item) => item.status === "active")
    .filter((item) => !query || JSON.stringify(item).toLowerCase().includes(query));
  const filterValues = (field) => [...new Set(marketplaceDirectoryRecords(collection)
    .filter((item) => item.status === "active" && item[field])
    .map((item) => item[field]))].slice(0, 24);
  return `
    ${renderMetrics([
      [state.lang === "ar" ? "المعتمدون" : "Approved", records.length],
      [state.lang === "ar" ? "متوسط التقييم" : "Average rating", `${records.length ? (records.reduce((sum, item) => sum + Number(item.rating || 0), 0) / records.length).toFixed(1) : "0.0"} ★`],
      [state.lang === "ar" ? "المدن" : "Cities", new Set(records.map((item) => item.city).filter(Boolean)).size],
      [state.lang === "ar" ? "لا إضافة من الشركات" : "No company-created accounts", state.lang === "ar" ? "مفعل" : "Enabled"]
    ])}
    <section class="panel marketplace-directory">
      <div class="panel-head">
        <div>
          <h2>${escapeHtml(config.title)}</h2>
          <p class="muted">${escapeHtml(config.subtitle)}</p>
        </div>
        <button class="primary" data-open-create="marketplace_requests">${state.lang === "ar" ? "إنشاء طلب" : "Create request"}</button>
      </div>
      <div class="marketplace-filterbar">
        <input class="search" id="search-box" placeholder="${t("search")}" value="${escapeHtml(searchText)}" />
        ${config.filters.map(([field, label]) => `<select data-marketplace-filter="${field}"><option value="">${escapeHtml(label)}</option>${filterValues(field).map((value) => `<option value="${escapeHtml(value)}">${escapeHtml(value)}</option>`).join("")}</select>`).join("")}
      </div>
      <div class="marketplace-directory-grid">
        ${records.map((item) => {
          const title = config.name(item) || "-";
          const subtitle = config.subtitleOf(item) || "-";
          const asset = marketplaceAssetText(config.avatar(item));
          const initials = String(title).trim().slice(0, 2).toUpperCase();
          return `<article class="marketplace-profile-card">
            <div class="marketplace-profile-avatar">${asset && /^https?:/i.test(asset) ? `<img src="${escapeHtml(asset)}" alt="" />` : `<span>${escapeHtml(initials)}</span>`}</div>
            <div>
              <h3>${escapeHtml(title)}</h3>
              <p>${escapeHtml(subtitle)}</p>
              <div class="marketplace-tags">
                ${item.city ? `<span>${escapeHtml(item.city)}</span>` : ""}
                ${item.nationality ? `<span>${escapeHtml(item.nationality)}</span>` : ""}
                ${item.workersCount ? `<span>${state.lang === "ar" ? "عمال" : "Workers"}: ${escapeHtml(item.workersCount)}</span>` : ""}
              </div>
            </div>
            <div class="marketplace-profile-footer">
              <strong>${Number(item.rating || 0).toFixed(1)} ★</strong>
              <span>${escapeHtml(item.phone || item.email || "-")}</span>
            </div>
          </article>`;
        }).join("") || emptyState()}
      </div>
    </section>
  `;
}

function renderCrudModule(def) {
  const collection = def.collection;
  const legacyPartnerDirectory = collection === "partners";
  const legacyMarketplaceAccountList = ["marketSuppliers", "platformWorkers"].includes(collection);
  const publicMarketplaceDirectory = ["suppliers", "contractors", "workers"].includes(collection);
  const allRecords = publicMarketplaceDirectory ? marketplaceDirectoryRecords(collection, true) : tenantRecords(collection, true);
  const records = publicMarketplaceDirectory
    ? marketplaceDirectoryRecords(collection).filter((item) => item.status === "active")
    : tenantRecords(collection);
  const visible = records.filter((item) => JSON.stringify(item).toLowerCase().includes(searchText.toLowerCase()));
  const page = state.pages[collection] || 1;
  const perPage = 5;
  const totalPages = Math.max(1, Math.ceil(visible.length / perPage));
  const start = (Math.min(page, totalPages) - 1) * perPage;
  const pageItems = visible.slice(start, start + perPage);

  return `
    ${renderMetrics([
      [t("totalRecords"), records.length],
      [t("softDeleted"), allRecords.filter(recordIsDeleted).length],
      [t("pending"), records.filter((item) => item.status === "pending").length],
      [t("approved"), records.filter((item) => item.status === "approved" || item.status === "active").length]
    ])}
    <section class="workspace">
      <div class="panel">
        <div class="panel-head">
          <h2>${t(def.titleKey)}</h2>
          ${canPerform(def.id, "add") && !legacyPartnerDirectory && !legacyMarketplaceAccountList && !publicMarketplaceDirectory ? `<button class="primary" data-open-create="${collection}">${t("add")}</button>` : ""}
        </div>
        ${legacyPartnerDirectory ? `<div class="notice">${state.lang === "ar" ? "تم نقل تسجيل الموردين والمقاولين والعمال إلى بوابات Marketplace الخارجية. هذه الصفحة للعرض والسجلات القديمة فقط." : "Supplier, contractor, and worker registration has moved to the public Marketplace portals. This page is now for viewing legacy records only."}</div>` : ""}
        ${legacyMarketplaceAccountList ? `<div class="notice">${state.lang === "ar" ? "إضافة حسابات السوق أصبحت من صفحات التسجيل الخارجية فقط، ثم يعتمدها الأدمن الرئيسي." : "Marketplace accounts are now created only through the public registration portals and approved by the Super Admin."}</div>` : ""}
        ${publicMarketplaceDirectory ? `<div class="notice">${state.lang === "ar" ? "هذه بيانات معتمدة من Marketplace. الشركات تستطيع البحث والتواصل وإنشاء طلبات فقط، ولا يمكنها إضافة أو حذف الحسابات." : "This is the approved Marketplace directory. Companies can search, contact, and create requests only; they cannot add or delete accounts."}</div>` : ""}
        <div class="toolbar">
          <input class="search" id="search-box" placeholder="${t("search")}" value="${escapeHtml(searchText)}" />
          ${canExportModule(def.id, "excel") ? `<button data-export="${collection}">${t("export")} Excel</button>` : ""}
        </div>
        ${renderPermissionAwareTable(collection, pageItems)}
        <div class="pagination">
          <button data-page="${collection}" data-dir="-1">${t("previous")}</button>
          <span>${t("page")} ${Math.min(page, totalPages)} / ${totalPages}</span>
          <button data-page="${collection}" data-dir="1">${t("next")}</button>
        </div>
      </div>
      <aside class="panel">
        <div class="panel-head"><h2>${t("history")}</h2></div>
        <div class="side-grid">${renderHistory(collection)}</div>
      </aside>
    </section>
  `;
}

function formatFileSize(bytes) {
  const size = Number(bytes || 0);
  if (!size) return "-";
  if (size < 1024) return `${size} B`;
  if (size < 1024 * 1024) return `${(size / 1024).toFixed(1)} KB`;
  return `${(size / (1024 * 1024)).toFixed(1)} MB`;
}

function documentKind(record) {
  const mime = String(record.fileMime || record.fileType || "").toLowerCase();
  const name = String(record.fileName || "").toLowerCase();
  if (mime === "application/pdf" || name.endsWith(".pdf")) return "pdf";
  if (mime.startsWith("image/") || /\.(jpe?g|png|webp)$/.test(name)) return "image";
  if (/word|document/.test(mime) || /\.docx?$/.test(name)) return "word";
  if (/excel|spreadsheet/.test(mime) || /\.xlsx?$/.test(name)) return "excel";
  return "file";
}

function renderDocumentsPage() {
  const query = documentFilters.search.trim().toLowerCase();
  let records = tenantRecords("documents").filter((record) => {
    if (documentFilters.type && record.type !== documentFilters.type) return false;
    return !query || `${record.title} ${record.fileName} ${record.notes} ${record.type}`.toLowerCase().includes(query);
  });
  records = [...records].sort((a, b) => {
    const comparison = String(b.uploadDate || b.createdAt || "").localeCompare(String(a.uploadDate || a.createdAt || ""));
    return documentFilters.sort === "oldest" ? -comparison : comparison;
  });
  const types = ["PDF", "Image", "Word", "Excel", "Contract", "Invoice", "Extract", "License", "Residency", "Other"];
  return `
    ${renderMetrics([
      [state.lang === "ar" ? "إجمالي المستندات" : "Total documents", records.length],
      ["PDF", records.filter((record) => documentKind(record) === "pdf").length],
      [state.lang === "ar" ? "الصور" : "Images", records.filter((record) => documentKind(record) === "image").length],
      [state.lang === "ar" ? "الحجم الإجمالي" : "Total size", formatFileSize(records.reduce((sum, record) => sum + Number(record.fileSize || 0), 0))]
    ])}
    <section class="panel documents-panel">
      <div class="panel-head">
        <h2>${state.lang === "ar" ? "إدارة المستندات" : "Document management"}</h2>
        ${canPerform("documents", "add") ? `<button class="primary" data-open-create="documents">${state.lang === "ar" ? "رفع مستند جديد" : "Upload new document"}</button>` : ""}
      </div>
      <div class="document-toolbar">
        <input data-document-filter="search" placeholder="${state.lang === "ar" ? "البحث باسم المستند" : "Search documents"}" value="${escapeHtml(documentFilters.search)}" />
        <select data-document-filter="type"><option value="">${state.lang === "ar" ? "كل الأنواع" : "All types"}</option>${types.map((type) => `<option value="${type}" ${documentFilters.type === type ? "selected" : ""}>${type}</option>`).join("")}</select>
        <select data-document-filter="sort"><option value="newest" ${documentFilters.sort === "newest" ? "selected" : ""}>${state.lang === "ar" ? "الأحدث أولاً" : "Newest first"}</option><option value="oldest" ${documentFilters.sort === "oldest" ? "selected" : ""}>${state.lang === "ar" ? "الأقدم أولاً" : "Oldest first"}</option></select>
      </div>
      ${records.length ? `
        <div class="table-wrap">
          <table>
            <thead><tr><th>${state.lang === "ar" ? "اسم المستند" : "Document name"}</th><th>${state.lang === "ar" ? "النوع" : "Type"}</th><th>${state.lang === "ar" ? "تاريخ الرفع" : "Upload date"}</th><th>${state.lang === "ar" ? "الحجم" : "Size"}</th><th>${t("notes")}</th><th>${t("actions")}</th></tr></thead>
            <tbody>${records.map((record) => `<tr>
              <td><strong>${escapeHtml(record.title || record.fileName)}</strong><small class="table-subtitle">${escapeHtml(record.fileName || "")}</small></td>
              <td><span class="badge">${escapeHtml(record.type || documentKind(record).toUpperCase())}</span></td>
              <td>${escapeHtml(record.uploadDate || "-")}</td>
              <td>${formatFileSize(record.fileSize)}</td>
              <td>${escapeHtml(record.notes || "-")}</td>
              <td><div class="row-actions">
                <button data-view-document="${record.id}">${state.lang === "ar" ? "عرض" : "View"}</button>
                <button data-download-document="${record.id}">${state.lang === "ar" ? "تحميل" : "Download"}</button>
                ${canPerform("documents", "edit") ? `<button data-edit="documents" data-id="${record.id}">${t("edit")}</button>` : ""}
                ${canDeleteModule("documents") ? `<button class="danger" data-delete="documents" data-id="${record.id}">${t("delete")}</button>` : ""}
              </div></td>
            </tr>`).join("")}</tbody>
          </table>
        </div>
      ` : emptyState()}
    </section>
  `;
}

function renderTable(collection, records) {
  const schema = schemas[collection];
  const columns = collection === "expenses"
    ? ["date", "project", "category", "description", "employeeName", "amount", "paymentMethod", "invoiceImage", "custodyInfo"]
    : collection === "extracts"
      ? ["extractNumber", "project", "clientName", "extractDate", "extractValue", "status", "paidAmount"]
      : collection === "siteReports"
        ? ["date", "project", "title", "imageCount", "description"]
      : collection === "fixedAssets"
        ? ["assetName", "assetType", "assetCode", "purchaseDate", "purchaseValue", "status"]
      : schema.slice(0, 5).map(([field]) => field);
  if (!records.length) return emptyState();
  return `
    <div class="table-wrap">
      <table>
        <thead><tr>${columns.map((field) => `<th>${labelFor(field)}</th>`).join("")}<th>${t("actions")}</th></tr></thead>
        <tbody>
          ${records.map((record) => `
            <tr>
              ${columns.map((field) => `<td>${field === "custodyInfo"
                ? renderExpenseCustodyCell(record)
                : field === "invoiceImage"
                  ? renderExpenseInvoiceCell(record)
                : collection === "siteReports" && field === "imageCount"
                  ? String((record.images || []).length)
                : collection === "siteReports" && field === "description"
                  ? escapeHtml(String(record.description || "").slice(0, 90))
                : collection === "projects" && field === "name"
                  ? `<button class="contractor-name-button" data-project-profile="${record.id}">${escapeHtml(record.name)}</button>`
                : collection === "fixedAssets" && field === "assetName"
                  ? `<button class="contractor-name-button" data-fixed-asset-profile="${record.id}">${escapeHtml(record.assetName)}</button>`
                : collection === "partners" && field === "name" && record.kind === "Subcontractor"
                  ? `<button class="contractor-name-button" data-contractor-profile="${record.id}">${escapeHtml(record.name)}</button>`
                  : formatCell(record[field], field)}</td>`).join("")}
              <td>
                <div class="row-actions">
                  ${recordIsDeleted(record)
                    ? (canRestoreEntity(collection) ? `<button data-restore="${collection}" data-id="${record.id}">${t("restore")}</button>` : "")
                    : `${collection === "employees" ? `<button data-profile="${record.id}">${t("personalPage")}</button>` : ""}${collection === "projects" ? `<button data-project-profile="${record.id}">${t("projectProfile")}</button>` : ""}${collection === "fixedAssets" ? `<button data-fixed-asset-profile="${record.id}">${t("view")}</button>` : ""}${collection === "siteReports" ? `<button data-view-site-report="${record.id}">${t("viewReport")}</button>` : ""}${collection === "partners" && record.kind === "Subcontractor" ? `<button data-contractor-profile="${record.id}">${t("contractorProfile")}</button>` : ""}<button class="icon-action" data-export-record="${collection}" data-id="${record.id}" title="${state.lang === "ar" ? "تصدير هذا السجل إلى Excel" : "Export this record to Excel"}" aria-label="${state.lang === "ar" ? "تصدير هذا السجل إلى Excel" : "Export this record to Excel"}">⇩</button>${canEditModule(activeDef().id) ? `<button data-edit="${collection}" data-id="${record.id}">${t("edit")}</button>` : ""}${canDeleteModule(moduleIdForCollection(collection)) ? `<button class="danger" data-delete="${collection}" data-id="${record.id}">${collection === "employees" || collection === "fixedAssets" ? t("archive") : t("delete")}</button>` : ""}`}
                </div>
              </td>
            </tr>
          `).join("")}
        </tbody>
      </table>
    </div>
  `;
}

function recordAttribution(record) {
  if (!["masterAdmin", "companyOwner", "admin"].includes(currentRole()) || !record.createdByUserName) return "";
  const date = record.createdAt ? new Date(record.createdAt).toLocaleString(state.lang === "ar" ? "ar-EG" : "en-US") : "";
  return `<small class="record-attribution">${state.lang === "ar" ? "أضيف بواسطة" : "Added by"}: ${escapeHtml(record.createdByUserName)} · ${escapeHtml(t(record.createdByRole || "employee"))}${date ? ` · ${escapeHtml(date)}` : ""}</small>`;
}

function renderPermissionAwareTable(collection, records) {
  const schema = schemas[collection];
  const moduleId = moduleIdForCollection(collection);
  const columns = collection === "expenses"
    ? ["date", "project", "category", "description", "employeeName", "amount", "paymentMethod", "invoiceImage", "custodyInfo"]
    : collection === "extracts"
      ? ["extractNumber", "project", "clientName", "extractDate", "extractValue", "status", "paidAmount"]
      : collection === "siteReports"
        ? ["date", "project", "title", "imageCount", "description"]
        : collection === "fixedAssets"
          ? ["assetName", "assetType", "assetCode", "purchaseDate", "purchaseValue", "status"]
          : schema.slice(0, 5).map(([field]) => field);
  if (!records.length) return emptyState();
  const cell = (record, field, index) => {
    let value;
    if (field === "custodyInfo") value = renderExpenseCustodyCell(record);
    else if (field === "invoiceImage") value = renderExpenseInvoiceCell(record);
    else if (collection === "siteReports" && field === "imageCount") value = String((record.images || []).length);
    else if (collection === "siteReports" && field === "description") value = escapeHtml(String(record.description || "").slice(0, 90));
    else if (collection === "projects" && field === "name") value = `<button class="contractor-name-button" data-project-profile="${record.id}">${escapeHtml(record.name)}</button>`;
    else if (collection === "fixedAssets" && field === "assetName") value = `<button class="contractor-name-button" data-fixed-asset-profile="${record.id}">${escapeHtml(record.assetName)}</button>`;
    else if (collection === "partners" && field === "name" && record.kind === "Subcontractor") value = `<button class="contractor-name-button" data-contractor-profile="${record.id}">${escapeHtml(record.name)}</button>`;
    else value = formatCell(record[field], field);
    return `${value}${index === 0 ? recordAttribution(record) : ""}`;
  };
  const actionButtons = (record) => {
    if (recordIsDeleted(record)) {
      return canPerform(moduleId, "edit") ? `<button data-restore="${collection}" data-id="${record.id}">${t("restore")}</button>` : "";
    }
    const legacyPartnerDirectory = collection === "partners";
    const legacyMarketplaceAccountList = ["marketSuppliers", "platformWorkers"].includes(collection);
    const publicMarketplaceDirectory = ["suppliers", "contractors", "workers"].includes(collection);
    const profileButtons = [
      collection === "employees" ? `<button data-profile="${record.id}">${t("personalPage")}</button>` : "",
      collection === "projects" ? `<button data-project-profile="${record.id}">${t("projectProfile")}</button>` : "",
      collection === "fixedAssets" ? `<button data-fixed-asset-profile="${record.id}">${t("view")}</button>` : "",
      collection === "siteReports" ? `<button data-view-site-report="${record.id}">${t("viewReport")}</button>` : "",
      collection === "partners" && record.kind === "Subcontractor" ? `<button data-contractor-profile="${record.id}">${t("contractorProfile")}</button>` : ""
    ].join("");
    const exportButton = canExportModule(moduleId, "excel")
      ? `<button class="icon-action" data-export-record="${collection}" data-id="${record.id}" title="Excel" aria-label="Excel">⇩</button>`
      : "";
    const editButton = canPerform(moduleId, "edit") && !legacyPartnerDirectory && !legacyMarketplaceAccountList && !publicMarketplaceDirectory ? `<button data-edit="${collection}" data-id="${record.id}">${t("edit")}</button>` : "";
    const deleteButton = canDeleteModule(moduleId) && !legacyPartnerDirectory && !legacyMarketplaceAccountList && !publicMarketplaceDirectory
      ? `<button class="danger" data-delete="${collection}" data-id="${record.id}">${collection === "employees" || collection === "fixedAssets" ? t("archive") : t("delete")}</button>`
      : "";
    return `${profileButtons}${exportButton}${editButton}${deleteButton}`;
  };
  return `<div class="table-wrap"><table><thead><tr>${columns.map((field) => `<th>${labelFor(field)}</th>`).join("")}<th>${t("actions")}</th></tr></thead><tbody>${records.map((record) => `<tr>${columns.map((field, index) => `<td>${cell(record, field, index)}</td>`).join("")}<td><div class="row-actions">${actionButtons(record)}</div></td></tr>`).join("")}</tbody></table></div>`;
}

function renderExpenseCustodyCell(record) {
  if (!record.useCustody || !record.custodyId) return state.lang === "ar" ? "لا" : "No";
  const custody = custodyById(record.custodyId);
  const employee = employeeById(record.employeeId || custody?.employeeId);
  return `<span class="badge">${state.lang === "ar" ? "نعم" : "Yes"}</span><small class="table-subtitle">${escapeHtml(employee?.name || "-")} · ${t("balanceAfter")}: ${money(record.custodyBalanceAfter)}</small>`;
}

function renderExpenseInvoiceCell(record) {
  if (!record.invoiceImage) return "-";
  return `<button type="button" class="invoice-view-button" data-view-invoice="${record.id}" title="${state.lang === "ar" ? "عرض الفاتورة" : "View invoice"}">
    <span aria-hidden="true">▣</span>
    <span>${state.lang === "ar" ? "عرض الفاتورة" : "View invoice"}</span>
  </button>`;
}

function renderMiniTable(collection, records) {
  return renderTable(collection, records).replaceAll("data-edit", "data-view").replaceAll("data-delete", "data-view");
}

function renderHistory(collection) {
  const items = state.audit.filter((item) => item.collection === collection && item.tenantId === tenantId()).slice(0, 8);
  if (!items.length) return `<p class="muted">${t("noData")}</p>`;
  return items.map((item) => `<div class="insight"><strong>${t(item.action)}: ${escapeHtml(item.recordName)}</strong><p class="muted">${new Date(item.timestamp || item.at || item.createdAt).toLocaleString(state.lang === "ar" ? "ar-EG" : "en-US")}</p></div>`).join("");
}

function currentAiConversation() {
  const key = tenantId();
  if (!state.aiChat[key]) {
    state.aiChat[key] = {
      conversationId: crypto.randomUUID(),
      messages: [],
      busy: false,
      voiceReply: false
    };
  }
  return state.aiChat[key];
}

function renderAiMessage(message) {
  const speakButton = message.role === "assistant" && message.content
    ? `<button type="button" data-ai-speak="${escapeHtml(message.content)}">${state.lang === "ar" ? "استماع" : "Listen"}</button>`
    : "";
  const actions = (message.actions || []).map((action) =>
    `<button data-ai-action="${escapeHtml(action.type)}" data-ai-action-id="${escapeHtml(action.id)}">${escapeHtml(action.label)}</button>`
  ).join("");
  return `
    <article class="ai-message ${message.role === "user" ? "is-user" : "is-assistant"}">
      <div>${escapeHtml(message.content || "").replace(/\n/g, "<br />")}</div>
      ${actions || speakButton ? `<div class="ai-message-actions">${speakButton}${actions}</div>` : ""}
    </article>
  `;
}

function analyticsCompanyId() {
  if (currentRole() !== "masterAdmin") return tenantId();
  const allowed = state.data.companies.filter((company) => !recordIsDeleted(company));
  const requested = analyticsFilters.companyId || tenantId();
  return allowed.some((company) => company.id === requested) ? requested : (allowed[0]?.id || requested);
}

function analyticsRecords(collection) {
  const companyId = analyticsCompanyId();
  return (state.data[collection] || []).filter((record) =>
    !recordIsDeleted(record) && (record.companyId || record.tenantId) === companyId
  );
}

function analyticsDate(value) {
  const match = String(value || "").match(/^(\d{4})-(\d{2})(?:-(\d{2}))?/);
  if (!match) return null;
  const date = new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3] || 1));
  return Number.isNaN(date.getTime()) ? null : date;
}

function analyticsDateKey(date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

function analyticsShiftDate(date, days) {
  const shifted = new Date(date);
  shifted.setDate(shifted.getDate() + days);
  return shifted;
}

function analyticsPeriodBounds() {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  let from;
  let to;
  if (analyticsFilters.period === "custom") {
    from = analyticsDate(analyticsFilters.from) || new Date(today.getFullYear(), today.getMonth(), 1);
    to = analyticsDate(analyticsFilters.to) || today;
  } else if (analyticsFilters.period === "year") {
    from = new Date(today.getFullYear(), 0, 1);
    to = new Date(today.getFullYear(), 11, 31);
  } else if (analyticsFilters.period === "half") {
    const startMonth = today.getMonth() < 6 ? 0 : 6;
    from = new Date(today.getFullYear(), startMonth, 1);
    to = new Date(today.getFullYear(), startMonth + 6, 0);
  } else if (analyticsFilters.period === "quarter") {
    const startMonth = Math.floor(today.getMonth() / 3) * 3;
    from = new Date(today.getFullYear(), startMonth, 1);
    to = new Date(today.getFullYear(), startMonth + 3, 0);
  } else {
    from = new Date(today.getFullYear(), today.getMonth(), 1);
    to = new Date(today.getFullYear(), today.getMonth() + 1, 0);
  }
  if (from > to) [from, to] = [to, from];
  const days = Math.max(1, Math.round((to - from) / 86400000) + 1);
  return {
    from,
    to,
    previousFrom: analyticsShiftDate(from, -days),
    previousTo: analyticsShiftDate(from, -1),
    days
  };
}

function analyticsRecordDate(record, collection) {
  if (collection === "payroll") return analyticsDate(record.paymentDate || (record.month ? `${record.month}-01` : ""));
  if (collection === "extracts") return analyticsDate(record.extractDate);
  if (collection === "employees") return analyticsDate(record.hireDate);
  return analyticsDate(record.date || record.createdAt);
}

function analyticsInRange(record, collection, from, to) {
  const date = analyticsRecordDate(record, collection);
  if (!date || date < from || date > to) return false;
  if (analyticsFilters.projectId) {
    if (collection === "payroll") {
      const employee = analyticsRecords("employees").find((item) => item.id === record.employeeId);
      return employee?.projectId === analyticsFilters.projectId;
    }
    return record.projectId === analyticsFilters.projectId;
  }
  return true;
}

function analyticsPercent(current, previous) {
  if (!previous) return current ? 100 : 0;
  return ((current - previous) / Math.abs(previous)) * 100;
}

function analyticsCategoryLabel(value) {
  const labels = {
    Materials: "مواد",
    "Employee Salary": "رواتب",
    Equipment: "معدات",
    Transportation: "نقل",
    Fuel: "وقود",
    Maintenance: "صيانة",
    Rent: "إيجار",
    Electricity: "كهرباء",
    Water: "مياه",
    Tools: "أدوات",
    "Contractor Payment": "مقاولين",
    Emergency: "طوارئ",
    Other: "أخرى"
  };
  return state.lang === "ar" ? (labels[value] || value || "أخرى") : (value || "Other");
}

function analyticsSnapshot() {
  const bounds = analyticsPeriodBounds();
  const scoped = (collection, previous = false) => analyticsRecords(collection).filter((record) =>
    analyticsInRange(
      record,
      collection,
      previous ? bounds.previousFrom : bounds.from,
      previous ? bounds.previousTo : bounds.to
    )
  );
  const expenses = scoped("expenses");
  const previousExpenses = scoped("expenses", true);
  const revenues = scoped("revenues");
  const previousRevenues = scoped("revenues", true);
  const payroll = scoped("payroll");
  const previousPayroll = scoped("payroll", true);
  const custody = scoped("custodyTransactions");
  const contractors = scoped("contractorPayments");
  const extracts = scoped("extracts");
  const total = (records, field = "amount") => records.reduce((sum, record) => sum + Number(record[field] || 0), 0);
  const expenseTotal = total(expenses);
  const previousExpenseTotal = total(previousExpenses);
  const revenueTotal = total(revenues);
  const previousRevenueTotal = total(previousRevenues);
  const payrollTotal = payroll.reduce((sum, record) => sum + Number(record.netSalary ?? record.baseSalary ?? 0) + Number(record.bonuses || 0), 0);
  const previousPayrollTotal = previousPayroll.reduce((sum, record) => sum + Number(record.netSalary ?? record.baseSalary ?? 0) + Number(record.bonuses || 0), 0);
  const categoryNames = [...new Set([...expenses, ...previousExpenses].map((record) => record.category || "Other"))];
  const categories = categoryNames.map((name) => {
    const current = total(expenses.filter((record) => (record.category || "Other") === name));
    const previous = total(previousExpenses.filter((record) => (record.category || "Other") === name));
    return { name, label: analyticsCategoryLabel(name), current, previous, change: analyticsPercent(current, previous) };
  }).sort((left, right) => right.current - left.current);
  const projects = analyticsRecords("projects").map((project) => {
    const spent = total(expenses.filter((record) => record.projectId === project.id));
    const earned = total(revenues.filter((record) => record.projectId === project.id));
    return { id: project.id, name: project.name, spent, earned, profit: earned - spent };
  }).sort((left, right) => right.spent - left.spent);
  const custodyAccounts = analyticsRecords("custodyAccounts").map((account) => ({
    ...account,
    employeeName: analyticsRecords("employees").find((employee) => employee.id === account.employeeId)?.name || "-"
  })).sort((left, right) => Number(right.balance || 0) - Number(left.balance || 0));
  const contractorTotals = new Map();
  contractors.forEach((payment) => contractorTotals.set(payment.contractorId, (contractorTotals.get(payment.contractorId) || 0) + Number(payment.amount || 0)));
  const topContractorEntry = [...contractorTotals.entries()].sort((a, b) => b[1] - a[1])[0];
  const topContractor = topContractorEntry
    ? {
        name: analyticsRecords("partners").find((partner) => partner.id === topContractorEntry[0])?.name || "-",
        amount: topContractorEntry[1]
      }
    : { name: "-", amount: 0 };
  const threshold = Number(state.settings.analyticsAlertThreshold || 20);
  const alerts = categories
    .filter((item) => item.change >= threshold && item.current > item.previous)
    .map((item) => `${item.label}: +${item.change.toFixed(1)}%`);
  const expenseChange = analyticsPercent(expenseTotal, previousExpenseTotal);
  if (expenseChange >= threshold && expenseTotal > previousExpenseTotal) {
    alerts.unshift(state.lang === "ar"
      ? `المصروفات زادت بنسبة ${expenseChange.toFixed(1)}% عن الفترة السابقة`
      : `Expenses increased ${expenseChange.toFixed(1)}% versus the previous period`);
  }
  const recommendations = [];
  categories.slice(0, 4).forEach((item) => {
    if (item.change >= threshold) recommendations.push(state.lang === "ar" ? `راجع بند ${item.label} لأنه زاد ${item.change.toFixed(1)}%.` : `Review ${item.label}; it increased ${item.change.toFixed(1)}%.`);
    else if (item.change <= -10) recommendations.push(state.lang === "ar" ? `يوجد تحسن في بند ${item.label} بانخفاض ${Math.abs(item.change).toFixed(1)}%.` : `${item.label} improved by ${Math.abs(item.change).toFixed(1)}%.`);
  });
  if (revenueTotal > previousRevenueTotal) recommendations.push(state.lang === "ar" ? "يوجد تحسن في الإيرادات مقارنة بالفترة السابقة." : "Revenue improved compared with the previous period.");
  if (revenueTotal - expenseTotal < revenueTotal * 0.1) recommendations.push(state.lang === "ar" ? "نسبة الربح منخفضة؛ راجع بنود المصروفات الأعلى." : "Profit margin is low; review the largest expense categories.");
  if (projects[0]?.spent > expenseTotal * 0.5) recommendations.push(state.lang === "ar" ? `${projects[0].name} يستهلك أكثر من نصف مصروفات الفترة.` : `${projects[0].name} consumes more than half of period expenses.`);
  const currentYear = new Date().getFullYear();
  const annualExpense = (year) => total(analyticsRecords("expenses").filter((record) => String(record.date || "").startsWith(`${year}-`) && (!analyticsFilters.projectId || record.projectId === analyticsFilters.projectId)));
  const yearCurrent = annualExpense(currentYear);
  const yearPrevious = annualExpense(currentYear - 1);
  return {
    bounds,
    expenses,
    revenues,
    payroll,
    custody,
    contractors,
    extracts,
    expenseTotal,
    previousExpenseTotal,
    revenueTotal,
    previousRevenueTotal,
    payrollTotal,
    previousPayrollTotal,
    profit: revenueTotal - expenseTotal,
    expenseChange,
    revenueChange: analyticsPercent(revenueTotal, previousRevenueTotal),
    categories,
    projects,
    topCustody: custodyAccounts[0] || { employeeName: "-", balance: 0 },
    topContractor,
    alerts,
    recommendations,
    yearCurrent,
    yearPrevious,
    yearChange: analyticsPercent(yearCurrent, yearPrevious),
    averageDaily: expenseTotal / bounds.days,
    inventoryValue: analyticsRecords("inventory").reduce((sum, item) => sum + Number(item.quantity || 0) * Number(item.purchasePrice || 0), 0),
    employeeCount: analyticsRecords("employees").length
  };
}

function analyticsMonthSeries(snapshot) {
  const end = snapshot.bounds.to;
  const months = Array.from({ length: 12 }, (_, index) => new Date(end.getFullYear(), end.getMonth() - (11 - index), 1));
  const sumForMonth = (records, month) => records.reduce((sum, record) => {
    const date = analyticsDate(record.date);
    return date && date.getFullYear() === month.getFullYear() && date.getMonth() === month.getMonth()
      ? sum + Number(record.amount || 0)
      : sum;
  }, 0);
  const allExpenses = analyticsRecords("expenses").filter((record) => !analyticsFilters.projectId || record.projectId === analyticsFilters.projectId);
  const allRevenues = analyticsRecords("revenues").filter((record) => !analyticsFilters.projectId || record.projectId === analyticsFilters.projectId);
  return months.map((month) => ({
    key: `${month.getFullYear()}-${String(month.getMonth() + 1).padStart(2, "0")}`,
    label: month.toLocaleDateString(state.lang === "ar" ? "ar-EG" : "en-US", { month: "short" }),
    expenses: sumForMonth(allExpenses, month),
    revenues: sumForMonth(allRevenues, month)
  }));
}

function renderAnalyticsLineChart(series) {
  const width = 720;
  const height = 230;
  const padding = 28;
  const max = Math.max(1, ...series.flatMap((item) => [item.expenses, item.revenues]));
  const points = (field) => series.map((item, index) => {
    const x = padding + index * ((width - padding * 2) / Math.max(1, series.length - 1));
    const y = height - padding - (item[field] / max) * (height - padding * 2);
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  }).join(" ");
  return `<div class="analytics-chart-canvas"><svg viewBox="0 0 ${width} ${height}" role="img" aria-label="${state.lang === "ar" ? "مقارنة المصروفات والإيرادات شهرياً" : "Monthly expenses and revenue comparison"}"><line x1="${padding}" y1="${height - padding}" x2="${width - padding}" y2="${height - padding}" class="chart-axis"/><polyline points="${points("expenses")}" class="chart-line expense-line"/><polyline points="${points("revenues")}" class="chart-line revenue-line"/></svg><div class="chart-months">${series.map((item) => `<span>${escapeHtml(item.label)}</span>`).join("")}</div></div>`;
}

function renderAnalyticsBars(items) {
  const max = Math.max(1, ...items.flatMap((item) => [item.current, item.previous]));
  return `<div class="analytics-bars">${items.slice(0, 8).map((item) => `<div class="analytics-bar-row"><strong>${escapeHtml(item.label)}</strong><div class="analytics-bar-track"><span class="current" style="width:${Math.max(1, item.current / max * 100)}%"></span><span class="previous" style="width:${Math.max(1, item.previous / max * 100)}%"></span></div><small>${money(item.current)} / ${money(item.previous)}</small></div>`).join("") || `<p class="muted">${t("noData")}</p>`}</div>`;
}

function renderAnalyticsPie(items) {
  const visible = items.filter((item) => item.current > 0).slice(0, 7);
  const total = visible.reduce((sum, item) => sum + item.current, 0);
  const colors = ["#2563eb", "#16a34a", "#f59e0b", "#dc2626", "#0891b2", "#7c3aed", "#64748b"];
  let cursor = 0;
  const stops = visible.map((item, index) => {
    const start = cursor;
    cursor += total ? item.current / total * 100 : 0;
    return `${colors[index]} ${start.toFixed(1)}% ${cursor.toFixed(1)}%`;
  });
  return `<div class="analytics-pie-wrap"><div class="analytics-pie" style="background:${stops.length ? `conic-gradient(${stops.join(",")})` : "#e2e8f0"}"><span>${money(total)}</span></div><div class="analytics-legend">${visible.map((item, index) => `<div><i style="background:${colors[index]}"></i><span>${escapeHtml(item.label)}</span><strong>${total ? (item.current / total * 100).toFixed(1) : 0}%</strong></div>`).join("")}</div></div>`;
}

function analyticsReport(snapshot = analyticsSnapshot()) {
  const columns = [
    { key: "category", label: state.lang === "ar" ? "البند" : "Category" },
    { key: "current", label: state.lang === "ar" ? "الفترة الحالية" : "Current period", type: "number" },
    { key: "previous", label: state.lang === "ar" ? "الفترة السابقة" : "Previous period", type: "number" },
    { key: "difference", label: state.lang === "ar" ? "الفرق" : "Difference", type: "number" },
    { key: "change", label: state.lang === "ar" ? "نسبة التغير" : "Change %" }
  ];
  const rows = snapshot.categories.map((item) => ({
    category: item.label,
    current: item.current,
    previous: item.previous,
    difference: item.current - item.previous,
    change: `${item.change.toFixed(1)}%`
  }));
  return makeReport(t("smartAnalytics"), "smart-analytics", columns, rows, [
    [state.lang === "ar" ? "إجمالي المصروفات" : "Total expenses", snapshot.expenseTotal],
    [state.lang === "ar" ? "إجمالي الإيرادات" : "Total revenue", snapshot.revenueTotal],
    [state.lang === "ar" ? "صافي الربح / الخسارة" : "Net profit / loss", snapshot.profit],
    [state.lang === "ar" ? "تنبيهات" : "Alerts", snapshot.alerts.join(" | ")]
  ]);
}

function analyticsWhatsAppText(snapshot = analyticsSnapshot()) {
  return [
    t("smartAnalytics"),
    `${state.lang === "ar" ? "الفترة" : "Period"}: ${analyticsDateKey(snapshot.bounds.from)} - ${analyticsDateKey(snapshot.bounds.to)}`,
    `${state.lang === "ar" ? "المصروفات" : "Expenses"}: ${money(snapshot.expenseTotal)}`,
    `${state.lang === "ar" ? "الإيرادات" : "Revenue"}: ${money(snapshot.revenueTotal)}`,
    `${state.lang === "ar" ? "صافي الربح / الخسارة" : "Net profit / loss"}: ${money(snapshot.profit)}`,
    ...snapshot.alerts.map((item) => `⚠ ${item}`),
    ...snapshot.recommendations.map((item) => `• ${item}`)
  ].join("\n");
}

async function requestSmartAnalyticsAi() {
  if (analyticsAiBusy) return;
  analyticsAiBusy = true;
  analyticsAiResult = "";
  render();
  try {
    const snapshot = analyticsSnapshot();
    const summary = {
      period: {
        from: analyticsDateKey(snapshot.bounds.from),
        to: analyticsDateKey(snapshot.bounds.to),
        previousFrom: analyticsDateKey(snapshot.bounds.previousFrom),
        previousTo: analyticsDateKey(snapshot.bounds.previousTo)
      },
      totals: {
        expenses: snapshot.expenseTotal,
        previousExpenses: snapshot.previousExpenseTotal,
        revenue: snapshot.revenueTotal,
        previousRevenue: snapshot.previousRevenueTotal,
        payroll: snapshot.payrollTotal,
        profit: snapshot.profit,
        inventoryValue: snapshot.inventoryValue,
        employeeCount: snapshot.employeeCount
      },
      categories: snapshot.categories.map((item) => ({
        category: item.label,
        current: item.current,
        previous: item.previous,
        changePercent: Number(item.change.toFixed(2))
      })),
      projects: snapshot.projects.map((project, index) => ({
        project: `Project ${index + 1}`,
        expenses: project.spent,
        revenue: project.earned,
        profit: project.profit
      }))
    };
    const rawConfiguredUrl = String(window.__CONSTRUCTO_AI_API_URL__ || "");
    const configuredUrl = rawConfiguredUrl && !rawConfiguredUrl.includes("%VITE_")
      ? rawConfiguredUrl
      : "/api/ai/chat";
    const endpoint = configuredUrl.replace(/\/chat(?:\?.*)?$/, "/analyze");
    const token = window.constructoCloud?.enabled
      ? await constructoCloud.getIdToken()
      : "local-demo";
    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
        "x-constructo-role": currentRole(),
        "x-constructo-tenant": analyticsCompanyId(),
        "x-constructo-user": sessionUserId(),
        "x-constructo-email": state.session?.email || ""
      },
      body: JSON.stringify({
        tenantId: analyticsCompanyId(),
        locale: state.lang,
        summary
      })
    });
    const result = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(result.error?.message || (state.lang === "ar" ? "تعذر الاتصال بخدمة Gemini" : "Could not connect to Gemini"));
    analyticsAiResult = result.analysis || "";
  } catch (error) {
    console.error("[Smart analytics] AI analysis failed", error);
    analyticsAiResult = state.lang === "ar"
      ? `تعذر إكمال تحليل Gemini: ${error.message}`
      : `Gemini analysis could not be completed: ${error.message}`;
  } finally {
    analyticsAiBusy = false;
    render();
  }
}

function renderSmartAnalytics() {
  if (!analyticsFilters.companyId) analyticsFilters.companyId = analyticsCompanyId();
  const snapshot = analyticsSnapshot();
  const series = analyticsMonthSeries(snapshot);
  const companies = state.data.companies.filter((company) => !recordIsDeleted(company));
  const projects = analyticsRecords("projects");
  const highest = snapshot.categories[0] || { label: "-", current: 0 };
  const lowest = [...snapshot.categories].filter((item) => item.current > 0).sort((a, b) => a.current - b.current)[0] || { label: "-", current: 0 };
  const departments = [
    ["all", "كل البيانات", "All data"], ["expenses", "المصروفات", "Expenses"], ["revenues", "الإيرادات", "Revenue"],
    ["payroll", "الرواتب", "Payroll"], ["custody", "العهدة", "Custody"], ["contractors", "المقاولين", "Contractors"],
    ["extracts", "الفواتير", "Invoices"], ["inventory", "المخزون", "Inventory"], ["employees", "الموظفين", "Employees"]
  ];
  return `
    <div class="smart-analytics-page ${state.settings.analyticsDarkMode ? "is-dark" : ""}">
      <section class="analytics-header">
        <div><span class="analytics-kicker">${state.lang === "ar" ? "مركز القرار المالي" : "Financial decision center"}</span><h2>${t("smartAnalytics")}</h2><p>${state.lang === "ar" ? "مقارنات فورية مبنية على بيانات شركتك الحقيقية فقط." : "Instant comparisons based only on your company's real data."}</p></div>
        <div class="row-actions">
          <button data-analytics-pdf>${t("printPdf")}</button>
          <button data-analytics-excel>${t("export")} Excel</button>
          <button data-analytics-whatsapp>${t("shareWhatsApp")}</button>
          <button data-analytics-print>${t("print")}</button>
          <button class="primary" data-analytics-ai ${analyticsAiBusy ? "disabled" : ""}>${analyticsAiBusy ? (state.lang === "ar" ? "جاري التحليل..." : "Analyzing...") : (state.lang === "ar" ? "تحليل بالذكاء الاصطناعي" : "Analyze with AI")}</button>
        </div>
      </section>
      <section class="panel analytics-filter-panel">
        <div class="analytics-filters">
          <label><span>${t("company")}</span><select data-analytics-filter="companyId" ${currentRole() === "masterAdmin" ? "" : "disabled"}>${companies.map((company) => `<option value="${company.id}" ${analyticsCompanyId() === company.id ? "selected" : ""}>${escapeHtml(company.name)}</option>`).join("")}</select></label>
          <label><span>${t("project")}</span><select data-analytics-filter="projectId"><option value="">${state.lang === "ar" ? "كل المشاريع" : "All projects"}</option>${projects.map((project) => `<option value="${project.id}" ${analyticsFilters.projectId === project.id ? "selected" : ""}>${escapeHtml(project.name)}</option>`).join("")}</select></label>
          <label><span>${state.lang === "ar" ? "القسم" : "Department"}</span><select data-analytics-filter="department">${departments.map(([value, ar, en]) => `<option value="${value}" ${analyticsFilters.department === value ? "selected" : ""}>${state.lang === "ar" ? ar : en}</option>`).join("")}</select></label>
          <label><span>${state.lang === "ar" ? "الفترة" : "Period"}</span><select data-analytics-filter="period"><option value="month" ${analyticsFilters.period === "month" ? "selected" : ""}>${state.lang === "ar" ? "شهر بشهر" : "Month to month"}</option><option value="quarter" ${analyticsFilters.period === "quarter" ? "selected" : ""}>${state.lang === "ar" ? "3 أشهر بـ 3 أشهر" : "3 months"}</option><option value="half" ${analyticsFilters.period === "half" ? "selected" : ""}>${state.lang === "ar" ? "6 أشهر بـ 6 أشهر" : "6 months"}</option><option value="year" ${analyticsFilters.period === "year" ? "selected" : ""}>${state.lang === "ar" ? "سنة بسنة" : "Year to year"}</option><option value="custom" ${analyticsFilters.period === "custom" ? "selected" : ""}>${state.lang === "ar" ? "فترة مخصصة" : "Custom"}</option></select></label>
          <label class="analytics-custom-date" ${analyticsFilters.period === "custom" ? "" : "hidden"}><span>${state.lang === "ar" ? "من" : "From"}</span><input type="date" data-analytics-filter="from" value="${escapeHtml(analyticsFilters.from)}" /></label>
          <label class="analytics-custom-date" ${analyticsFilters.period === "custom" ? "" : "hidden"}><span>${state.lang === "ar" ? "إلى" : "To"}</span><input type="date" data-analytics-filter="to" value="${escapeHtml(analyticsFilters.to)}" /></label>
        </div>
      </section>
      <section class="analytics-kpis">
        ${[
          [state.lang === "ar" ? "إجمالي المصروفات" : "Total expenses", money(snapshot.expenseTotal), snapshot.expenseChange],
          [state.lang === "ar" ? "إجمالي الإيرادات" : "Total revenue", money(snapshot.revenueTotal), snapshot.revenueChange],
          [state.lang === "ar" ? "صافي الربح / الخسارة" : "Net profit / loss", money(snapshot.profit), null],
          [state.lang === "ar" ? "أعلى بند صرف" : "Highest category", `${highest.label} · ${money(highest.current)}`, null],
          [state.lang === "ar" ? "أقل بند صرف" : "Lowest category", `${lowest.label} · ${money(lowest.current)}`, null],
          [state.lang === "ar" ? "أكثر مشروع صرفاً" : "Highest spending project", `${snapshot.projects[0]?.name || "-"} · ${money(snapshot.projects[0]?.spent || 0)}`, null],
          [state.lang === "ar" ? "أكثر موظف عهدة" : "Highest employee custody", `${snapshot.topCustody.employeeName} · ${money(snapshot.topCustody.balance)}`, null],
          [state.lang === "ar" ? "أكثر مقاول مدفوعات" : "Highest contractor payments", `${snapshot.topContractor.name} · ${money(snapshot.topContractor.amount)}`, null],
          [state.lang === "ar" ? "متوسط الصرف اليومي" : "Average daily spend", money(snapshot.averageDaily), null],
          [state.lang === "ar" ? "قيمة المخزون" : "Inventory value", money(snapshot.inventoryValue), null]
        ].map(([label, value, change]) => `<article><span>${label}</span><strong>${value}</strong>${change !== null ? `<small class="${change > 0 ? "negative" : "positive"}">${change > 0 ? "↑" : "↓"} ${Math.abs(change).toFixed(1)}%</small>` : ""}</article>`).join("")}
      </section>
      <section class="analytics-grid">
        <article class="panel analytics-chart-wide"><div class="panel-head"><h3>${state.lang === "ar" ? "المصروفات والإيرادات شهرياً" : "Monthly expenses and revenue"}</h3><div class="chart-key"><span class="expense"></span>${state.lang === "ar" ? "مصروفات" : "Expenses"}<span class="revenue"></span>${state.lang === "ar" ? "إيرادات" : "Revenue"}</div></div>${renderAnalyticsLineChart(series)}</article>
        <article class="panel"><div class="panel-head"><h3>${state.lang === "ar" ? "توزيع المصروفات" : "Expense distribution"}</h3></div>${renderAnalyticsPie(snapshot.categories)}</article>
        <article class="panel"><div class="panel-head"><h3>${state.lang === "ar" ? "مقارنة البنود" : "Category comparison"}</h3></div>${renderAnalyticsBars(snapshot.categories)}</article>
        <article class="panel yearly-comparison"><div class="panel-head"><h3>${state.lang === "ar" ? "المقارنة السنوية" : "Yearly comparison"}</h3></div><div class="yearly-values"><div><span>${new Date().getFullYear()}</span><strong>${money(snapshot.yearCurrent)}</strong></div><div><span>${new Date().getFullYear() - 1}</span><strong>${money(snapshot.yearPrevious)}</strong></div></div><p class="${snapshot.yearChange > 0 ? "negative" : "positive"}">${snapshot.yearChange > 0 ? "↑" : "↓"} ${Math.abs(snapshot.yearChange).toFixed(1)}%</p></article>
      </section>
      <section class="analytics-insights-grid">
        <article class="panel analytics-alerts"><div class="panel-head"><h3>${state.lang === "ar" ? "التنبيهات الذكية" : "Smart alerts"}</h3><span class="badge warning">${snapshot.alerts.length}</span></div>${snapshot.alerts.map((alert) => `<div class="analytics-alert-item"><strong>!</strong><span>${escapeHtml(alert)}</span></div>`).join("") || `<p class="muted">${state.lang === "ar" ? "لا توجد زيادات تتجاوز نسبة التنبيه." : "No increases exceed the alert threshold."}</p>`}</article>
        <article class="panel analytics-recommendations"><div class="panel-head"><h3>${state.lang === "ar" ? "توصيات النظام" : "System recommendations"}</h3></div>${snapshot.recommendations.map((item, index) => `<div><span>${index + 1}</span><p>${escapeHtml(item)}</p></div>`).join("") || `<p class="muted">${state.lang === "ar" ? "أضف بيانات أكثر للحصول على توصيات." : "Add more data to generate recommendations."}</p>`}</article>
      </section>
      ${analyticsAiResult ? `<section class="panel analytics-ai-result"><div class="panel-head"><h3>${state.lang === "ar" ? "تحليل الذكاء الاصطناعي" : "AI analysis"}</h3></div><p>${escapeHtml(analyticsAiResult).replace(/\n/g, "<br />")}</p></section>` : ""}
      <section class="panel analytics-table"><div class="panel-head"><h3>${state.lang === "ar" ? "تحليل كل بند" : "Category analysis"}</h3></div><div class="table-wrap"><table><thead><tr><th>${state.lang === "ar" ? "البند" : "Category"}</th><th>${state.lang === "ar" ? "الحالي" : "Current"}</th><th>${state.lang === "ar" ? "السابق" : "Previous"}</th><th>${state.lang === "ar" ? "الفرق" : "Difference"}</th><th>${state.lang === "ar" ? "التغير" : "Change"}</th></tr></thead><tbody>${snapshot.categories.map((item) => `<tr><td><strong>${escapeHtml(item.label)}</strong></td><td>${money(item.current)}</td><td>${money(item.previous)}</td><td>${money(item.current - item.previous)}</td><td><span class="badge ${item.change >= Number(state.settings.analyticsAlertThreshold || 20) ? "danger" : item.change < 0 ? "" : "warning"}">${item.change > 0 ? "+" : ""}${item.change.toFixed(1)}%</span></td></tr>`).join("") || `<tr><td colspan="5">${t("noData")}</td></tr>`}</tbody></table></div></section>
    </div>
  `;
}

function renderAiReports() {
  const conversation = currentAiConversation();
  const messages = conversation.messages || [];
  return `
    ${renderMetrics([
      [t("reports"), tenantRecords("projects").length + tenantRecords("employees").length],
      [t("alerts"), tenantRecords("inventory").filter((item) => Number(item.quantity) <= Number(item.reorderLevel)).length],
      [t("delayed"), tenantRecords("projects").filter((item) => item.status === "delayed").length],
      [t("open"), tenantRecords("advances").filter((item) => item.returnStatus === "open").length]
    ])}
    <section class="ai-workspace">
      <div class="panel ai-chat-panel">
        <div class="panel-head ai-chat-head">
          <div>
            <h2>${state.lang === "ar" ? "المساعد الذكي" : "AI Assistant"}</h2>
            <p class="muted">${state.lang === "ar" ? "اتصال آمن بالخادم مع عزل بيانات الشركة" : "Secure server connection with tenant isolation"}</p>
          </div>
          <div class="ai-chat-status"><span></span>${conversation.busy ? (state.lang === "ar" ? "جاري التنفيذ" : "Working") : (state.lang === "ar" ? "جاهز" : "Ready")}</div>
        </div>
        <div class="ai-messages" id="ai-messages" aria-live="polite">
          ${messages.length ? messages.map(renderAiMessage).join("") : `
            <div class="ai-empty">
              <strong>${state.lang === "ar" ? "اسأل عن بيانات شركتك أو اطلب تنفيذ مهمة" : "Ask about company data or request an action"}</strong>
              <p>${state.lang === "ar" ? "لن ينفذ المساعد تعديلًا ماليًا أو تغيير حالة دفع قبل موافقتك." : "Financial changes and payment updates require your approval."}</p>
            </div>
          `}
        </div>
        <form class="ai-composer" id="ai-chat-form">
          <textarea id="ai-prompt" name="message" rows="2" maxlength="4000" placeholder="${state.lang === "ar" ? "مثال: اعمل تقرير مصروفات مشروع هذا الشهر" : "Example: Create this month's project expense report"}" ${conversation.busy ? "disabled" : ""}></textarea>
          <div class="ai-composer-actions">
            <button type="button" class="icon-button" data-ai-mic title="${state.lang === "ar" ? "تحويل الصوت إلى نص" : "Speech to text"}" aria-label="${state.lang === "ar" ? "تحويل الصوت إلى نص" : "Speech to text"}">🎤</button>
            <button class="primary" type="submit" ${conversation.busy ? "disabled" : ""}>${state.lang === "ar" ? "إرسال" : "Send"}</button>
          </div>
        </form>
      </div>
      <aside class="panel ai-tools-panel">
        <div class="panel-head"><h2>${state.lang === "ar" ? "طلبات سريعة" : "Quick requests"}</h2></div>
        <div class="ai-quick-prompts">
          <button data-ai-suggestion="${state.lang === "ar" ? "اعرض ملخص لوحة التحكم اليوم" : "Show today's dashboard summary"}">${state.lang === "ar" ? "ملخص لوحة التحكم" : "Dashboard summary"}</button>
          <button data-ai-suggestion="${state.lang === "ar" ? "اعرض رواتب الموظفين غير المدفوعة هذا الشهر" : "Show unpaid employee salaries this month"}">${state.lang === "ar" ? "الرواتب غير المدفوعة" : "Unpaid salaries"}</button>
          <button data-ai-suggestion="${state.lang === "ar" ? "ما أكثر المشاريع إنفاقاً؟" : "Which projects spend the most?"}">${state.lang === "ar" ? "أكثر المشاريع إنفاقاً" : "Top project spending"}</button>
        </div>
        <div class="ai-settings-row">
          <label class="switch"><input type="checkbox" data-ai-voice-reply ${conversation.voiceReply ? "checked" : ""} /><span></span></label>
          <span>${state.lang === "ar" ? "قراءة الرد بصوت" : "Read responses aloud"}</span>
        </div>
        <div class="ai-tools-actions">
          <button data-ai-new-chat>${state.lang === "ar" ? "محادثة جديدة" : "New conversation"}</button>
          <button data-report="projects">${t("projects")} Excel</button>
          <button data-report="employees">${t("employees")} Excel</button>
          <button data-report="payroll">${t("payroll")} Excel</button>
        </div>
      </aside>
    </section>
  `;
}

function renderAssistantWidget() {
  if (!state.session) return "";
  const conversation = currentAiConversation();
  const messages = conversation.messages || [];
  const lastAssistant = [...messages].reverse().find((message) => message.role === "assistant" && message.content);
  const suggestions = state.lang === "ar"
    ? ["ملخص لوحة التحكم", "مصروفات هذا الشهر", "الحضور اليوم", "ملخص المشاريع", "ملخص الموظفين", "العهد والسلف"]
    : ["Dashboard summary", "Expenses this month", "Attendance today", "Projects summary", "Employees summary", "Custody and advances"];
  return `
    <div class="assistant-widget ${assistantWidgetOpen ? "is-open" : ""}" dir="${state.lang === "ar" ? "rtl" : "ltr"}">
      <button class="assistant-fab" type="button" data-assistant-toggle aria-label="${state.lang === "ar" ? "فتح المساعد الذكي" : "Open AI assistant"}">
        <span>AI</span>
      </button>
      <section class="assistant-panel" aria-live="polite">
        <header>
          <div>
            <strong>${state.lang === "ar" ? "مساعد Gemini الذكي" : "Gemini Assistant"}</strong>
            <small>${state.lang === "ar" ? "يساعدك بالصوت والكتابة ويقرأ بيانات شركتك فقط" : "Voice and text assistant for your company data"}</small>
          </div>
          <button type="button" data-assistant-toggle aria-label="${state.lang === "ar" ? "إغلاق" : "Close"}">×</button>
        </header>
        <div class="assistant-toolbar">
          <label class="assistant-voice-toggle">
            <input type="checkbox" data-ai-voice-reply ${conversation.voiceReply ? "checked" : ""} />
            <span>${state.lang === "ar" ? "نطق الردود تلقائيًا" : "Speak replies"}</span>
          </label>
          <div>
            <button type="button" data-ai-speak-last ${lastAssistant ? "" : "disabled"}>${state.lang === "ar" ? "اقرأ آخر رد" : "Read last"}</button>
            <button type="button" data-ai-stop-speech>${state.lang === "ar" ? "إيقاف الصوت" : "Stop"}</button>
            <button type="button" data-ai-new-chat>${state.lang === "ar" ? "محادثة جديدة" : "New chat"}</button>
          </div>
        </div>
        <div class="assistant-messages">
          ${messages.length ? messages.map(renderAiMessage).join("") : `
            <div class="ai-empty">
              <strong>${state.lang === "ar" ? "اسألني عن المشاريع والمصروفات والحضور" : "Ask about projects, expenses, and attendance"}</strong>
              <p>${state.lang === "ar" ? "الأوامر المالية أو التعديلات المهمة تحتاج تأكيداً منك قبل التنفيذ." : "Financial or important changes require your confirmation first."}</p>
            </div>
          `}
          ${conversation.busy ? `<article class="ai-message is-assistant"><div>${state.lang === "ar" ? "جاري التفكير..." : "Thinking..."}</div></article>` : ""}
        </div>
        <div class="assistant-suggestions">
          ${suggestions.map((suggestion) => `<button type="button" data-ai-suggestion="${escapeHtml(suggestion)}">${escapeHtml(suggestion)}</button>`).join("")}
        </div>
        ${assistantAttachment ? `<div class="assistant-attachment"><span>${escapeHtml(assistantAttachment.fileName)}</span><button type="button" data-assistant-clear-file>×</button></div>` : ""}
        <form class="assistant-composer" id="assistant-chat-form">
          <textarea name="message" rows="2" maxlength="4000" placeholder="${state.lang === "ar" ? "اكتب سؤالك هنا..." : "Write your question..."}" ${conversation.busy ? "disabled" : ""}></textarea>
          <div>
            <label class="assistant-file-button" title="${state.lang === "ar" ? "رفع صورة فاتورة" : "Upload invoice image"}">
              ▣
              <input type="file" data-assistant-file accept="image/png,image/jpeg,image/webp,application/pdf" hidden />
            </label>
            <button type="button" class="icon-button" data-ai-mic title="${state.lang === "ar" ? "إملاء صوتي" : "Voice input"}">🎤</button>
            <button class="primary" type="submit" ${conversation.busy ? "disabled" : ""}>${state.lang === "ar" ? "إرسال" : "Send"}</button>
          </div>
        </form>
      </section>
    </div>
  `;
}

function companyUsers(includeSuspended = true) {
  return state.data.users
    .filter((user) =>
      !recordIsDeleted(user) &&
      (user.companyId || user.tenantId) === tenantId() &&
      (includeSuspended || user.status === "active") &&
      normalizeAppRole(user.role) !== "masterAdmin"
    )
    .sort((left, right) => String(left.name || "").localeCompare(String(right.name || ""), state.lang));
}

function canManageCompanyUsers() {
  return ["masterAdmin", "companyOwner"].includes(currentRole());
}

function defaultApprovalSettings(roleValue) {
  const role = normalizeAppRole(roleValue);
  const direct = ["masterAdmin", "companyOwner", "admin"].includes(role);
  return {
    addRequiresApproval: !direct,
    editRequiresApproval: !direct,
    deleteRequiresApproval: !direct,
    directAmountLimit: direct ? 0 : 0
  };
}

function normalizeApprovalSettings(value, role) {
  const defaults = defaultApprovalSettings(role);
  if (!value || typeof value !== "object") return defaults;
  return {
    addRequiresApproval: value.addRequiresApproval ?? defaults.addRequiresApproval,
    editRequiresApproval: value.editRequiresApproval ?? defaults.editRequiresApproval,
    deleteRequiresApproval: value.deleteRequiresApproval ?? defaults.deleteRequiresApproval,
    directAmountLimit: Math.max(0, Number(value.directAmountLimit ?? defaults.directAmountLimit))
  };
}

function currentApprovalSettings() {
  const user = state.data.users.find((item) => item.id === sessionUserId() || item.email === state.session?.email);
  return normalizeApprovalSettings(user?.approvalSettings || state.session?.approvalSettings, currentRole());
}

function isApprovalReviewer() {
  return ["masterAdmin", "companyOwner", "admin"].includes(currentRole())
    || canPerform("approvalCenter", "approve");
}

function canReviewApprovalRequest(request) {
  if (["masterAdmin", "companyOwner", "admin"].includes(currentRole())) return true;
  const action = request?.action === "create" ? "add" : request?.action === "update" ? "edit" : "delete";
  return canPerform("approvalCenter", "approve") && canPerform(request?.moduleId, action);
}

function approvalAmount(payload = {}) {
  return Number(payload.amount || payload.total || payload.value || payload.extractValue || payload.baseSalary
    || (Number(payload.quantity || 0) * Number(payload.unitPrice || 0)) || 0);
}

function requiresWorkflowApproval(action, collection, payload = {}) {
  if (approvalExecutionActive || isApprovalReviewer()) return false;
  if (["approvalRequests", "attendance", "messages", "chatMessages", "documents", "employeeDocuments", "siteReports", "supplierQuotations"].includes(collection)) return false;
  const settings = currentApprovalSettings();
  const required = action === "create"
    ? settings.addRequiresApproval
    : action === "update"
      ? settings.editRequiresApproval
      : settings.deleteRequiresApproval;
  if (required) return true;
  const amount = approvalAmount(payload);
  return settings.directAmountLimit > 0 && amount > settings.directAmountLimit;
}

function approvalPayloadSnapshot(payload) {
  return JSON.parse(JSON.stringify(payload, (key, value) => {
    if (value instanceof File) return undefined;
    if (["passwordHash", "temporaryPassword", "dataUrl", "fileData", "images"].includes(key)) return undefined;
    return value;
  }));
}

function approvalRequestName(collection, payload = {}) {
  return payload.name || payload.title || payload.description || payload.itemName || payload.employeeName
    || `${permissionModuleLabel(moduleIdForCollection(collection))} #${payload.id || ""}`;
}

async function createApprovalRequest(action, collection, payload, existingRecord = null) {
  const actor = currentActor();
  const request = {
    id: crypto.randomUUID(),
    companyId: tenantId(),
    tenantId: tenantId(),
    action,
    collection,
    moduleId: moduleIdForCollection(collection),
    entityId: existingRecord?.id || payload?.id || null,
    entityName: approvalRequestName(collection, payload),
    projectId: payload?.projectId || existingRecord?.projectId || "",
    projectName: projectById(payload?.projectId || existingRecord?.projectId)?.name || payload?.project || existingRecord?.project || "",
    amount: approvalAmount(payload),
    payload: approvalPayloadSnapshot(payload),
    oldData: auditSnapshot(existingRecord),
    status: "pending",
    requestedBy: actor.id,
    requestedByName: actor.name,
    requestedByRole: actor.role,
    requestedAt: new Date().toISOString(),
    createdAt: new Date().toISOString(),
    createdBy: actor.id,
    isDeleted: false
  };
  state.data.approvalRequests.unshift(request);
  audit("approval_requested", "approvalRequests", request);
  if (window.constructoCloud?.enabled) {
    await constructoCloud.saveCompanyRecord(tenantId(), "approvalRequests", request);
  }
  persist();
  showToast(state.lang === "ar" ? "تم إرسال العملية إلى مركز الموافقات" : "The operation was sent to the approval center");
  return request;
}

function permissionModuleLabel(moduleId) {
  const definition = moduleDefs.find((item) => item.id === moduleId);
  return definition ? t(definition.titleKey) : moduleId;
}

function permissionActionLabel(action) {
  const labels = {
    view: ["عرض", "View"],
    add: ["إضافة", "Add"],
    edit: ["تعديل", "Edit"],
    delete: ["حذف", "Delete"],
    approve: ["اعتماد", "Approve"],
    compare: ["مقارنة", "Compare"],
    exportPdf: ["PDF", "PDF"],
    exportExcel: ["Excel", "Excel"],
    send: ["إرسال", "Send"],
    sendFiles: ["ملفات", "Files"],
    sendToUsers: ["مراسلة الجميع", "Message all"]
  };
  return labels[action]?.[state.lang === "ar" ? 0 : 1] || action;
}

function renderPermissionEditor(permissionsValue, role) {
  const permissions = normalizePermissions(permissionsValue, role);
  const modules = permissionModuleIds().filter((id) => !["inbox"].includes(id));
  return `
    <div class="permission-editor field-full">
      <div class="permission-head">
        <strong>${state.lang === "ar" ? "الصلاحيات التفصيلية" : "Granular permissions"}</strong>
        <button type="button" data-permission-template>${state.lang === "ar" ? "تطبيق صلاحيات الدور" : "Apply role defaults"}</button>
      </div>
      <div class="permission-table-wrap">
        <table class="permission-table">
          <thead><tr><th>${state.lang === "ar" ? "الصفحة" : "Module"}</th>${permissionActions.map((action) => `<th>${permissionActionLabel(action)}</th>`).join("")}</tr></thead>
          <tbody>${modules.map((moduleId) => `<tr><td><strong>${escapeHtml(permissionModuleLabel(moduleId))}</strong></td>${permissionActions.map((action) => {
            const relevant = moduleId === "messages" ? true : !["send", "sendFiles", "sendToUsers"].includes(action);
            return `<td>${relevant ? `<input type="checkbox" name="perm.${moduleId}.${action}" ${permissions[moduleId]?.[action] ? "checked" : ""} aria-label="${escapeHtml(`${permissionModuleLabel(moduleId)} ${permissionActionLabel(action)}`)}" />` : "-"}</td>`;
          }).join("")}</tr>`).join("")}</tbody>
        </table>
      </div>
    </div>
  `;
}

function renderTeamUsers() {
  const users = companyUsers();
  const active = users.filter((user) => user.status === "active").length;
  return `
    ${renderMetrics([
      [state.lang === "ar" ? "مستخدمو الشركة" : "Company users", users.length],
      [t("active"), active],
      [t("suspended"), users.length - active],
      [state.lang === "ar" ? "الأدوار المستخدمة" : "Roles in use", new Set(users.map((user) => user.role)).size]
    ])}
    <section class="panel">
      <div class="panel-head">
        <div>
          <h2>${state.lang === "ar" ? "مستخدمو الشركة والصلاحيات" : "Company users and permissions"}</h2>
          <p class="muted">${state.lang === "ar" ? "كل مستخدم يرى صفحات شركته المسموح بها فقط." : "Each user only sees permitted pages within this company."}</p>
        </div>
        ${canManageCompanyUsers() ? `<button class="primary" data-add-company-user>${state.lang === "ar" ? "إضافة مستخدم" : "Add user"}</button>` : ""}
      </div>
      ${users.length ? `<div class="table-wrap"><table><thead><tr>
        <th>${state.lang === "ar" ? "المستخدم" : "User"}</th>
        <th>${state.lang === "ar" ? "الوظيفة" : "Job title"}</th>
        <th>${state.lang === "ar" ? "الدور" : "Role"}</th>
        <th>${state.lang === "ar" ? "الهاتف" : "Phone"}</th>
        <th>${t("status")}</th>
        <th>${state.lang === "ar" ? "آخر دخول" : "Last login"}</th>
        <th>${t("actions")}</th>
      </tr></thead><tbody>${users.map((user) => `<tr>
        <td><strong>${escapeHtml(user.name || "-")}</strong><small class="table-subtitle">${escapeHtml(user.email || "-")}</small></td>
        <td>${escapeHtml(user.jobTitle || "-")}</td>
        <td>${escapeHtml(t(normalizeAppRole(user.role)))}</td>
        <td>${escapeHtml(user.phone || "-")}</td>
        <td><span class="badge ${user.status === "suspended" ? "danger" : ""}">${escapeHtml(t(user.status || "active"))}</span></td>
        <td>${user.lastLogin ? escapeHtml(new Date(user.lastLogin).toLocaleString(state.lang === "ar" ? "ar-EG" : "en-US")) : "-"}</td>
        <td><div class="row-actions">${canManageCompanyUsers() && normalizeAppRole(user.role) !== "companyOwner" ? `<button data-edit-company-user="${user.id}">${t("edit")}</button><button class="${user.status === "active" ? "danger" : ""}" data-toggle-company-user="${user.id}" data-status="${user.status === "active" ? "suspended" : "active"}">${user.status === "active" ? t("suspended") : t("active")}</button>` : ""}</div></td>
      </tr>`).join("")}</tbody></table></div>` : `<p class="muted">${t("noData")}</p>`}
    </section>
  `;
}

function renderCompanyUserModal() {
  const record = modal.record || {};
  const role = normalizeAppRole(record.role || "employee");
  const allowedRoles = ["generalManager", "accountant", "hrManager", "projectManager", "siteEngineer", "supervisor", "employee"];
  return `
    <div class="modal">
      <form class="modal-card company-user-modal" id="company-user-form">
        <div class="modal-head">
          <h2>${modal.mode === "edit" ? t("edit") : t("add")} - ${state.lang === "ar" ? "مستخدم شركة" : "Company user"}</h2>
          <button type="button" data-close-modal>×</button>
        </div>
        <div class="form-grid">
          <div class="field"><label>${state.lang === "ar" ? "الاسم" : "Name"}</label><input name="name" value="${escapeHtml(record.name || "")}" required /></div>
          <div class="field"><label>${state.lang === "ar" ? "البريد الإلكتروني" : "Email"}</label><input name="email" type="email" value="${escapeHtml(record.email || "")}" required /></div>
          <div class="field"><label>${state.lang === "ar" ? "رقم الهاتف" : "Phone"}</label><input name="phone" value="${escapeHtml(record.phone || "")}" /></div>
          <div class="field"><label>${state.lang === "ar" ? "المسمى الوظيفي" : "Job title"}</label><input name="jobTitle" value="${escapeHtml(record.jobTitle || "")}" /></div>
          <div class="field"><label>${state.lang === "ar" ? "الدور الوظيفي" : "Role"}</label><select name="role">${allowedRoles.map((item) => `<option value="${item}" ${role === item ? "selected" : ""}>${escapeHtml(t(item))}</option>`).join("")}</select></div>
          <div class="field"><label>${t("status")}</label><select name="status"><option value="active" ${record.status !== "suspended" ? "selected" : ""}>${t("active")}</option><option value="suspended" ${record.status === "suspended" ? "selected" : ""}>${t("suspended")}</option></select></div>
          ${modal.mode === "create" ? `<div class="field field-full"><label>${state.lang === "ar" ? "كلمة المرور المؤقتة" : "Temporary password"}</label><input name="temporaryPassword" type="password" minlength="8" required /><small>${state.lang === "ar" ? "8 أحرف على الأقل، ويمكن للمستخدم تغييرها لاحقًا." : "At least 8 characters; the user can change it later."}</small></div>` : ""}
          <div class="approval-user-settings field-full">
            <div class="permission-head"><strong>${state.lang === "ar" ? "سياسة الموافقات" : "Approval policy"}</strong></div>
            <div class="approval-settings-grid">
              <label><input type="checkbox" name="approval.addRequiresApproval" ${normalizeApprovalSettings(record.approvalSettings, role).addRequiresApproval ? "checked" : ""} /> ${state.lang === "ar" ? "الإضافة تحتاج اعتماد" : "Additions require approval"}</label>
              <label><input type="checkbox" name="approval.editRequiresApproval" ${normalizeApprovalSettings(record.approvalSettings, role).editRequiresApproval ? "checked" : ""} /> ${state.lang === "ar" ? "التعديل يحتاج اعتماد" : "Edits require approval"}</label>
              <label><input type="checkbox" name="approval.deleteRequiresApproval" ${normalizeApprovalSettings(record.approvalSettings, role).deleteRequiresApproval ? "checked" : ""} /> ${state.lang === "ar" ? "الحذف يحتاج اعتماد" : "Deletes require approval"}</label>
              <label><span>${state.lang === "ar" ? "الحد المباشر بدون اعتماد" : "Direct amount limit"}</span><input type="number" min="0" step="0.01" name="approval.directAmountLimit" value="${normalizeApprovalSettings(record.approvalSettings, role).directAmountLimit}" /></label>
            </div>
          </div>
          ${renderPermissionEditor(record.permissions, role)}
        </div>
        <div class="actions" style="margin-top:14px">
          <button class="primary" type="submit">${t("save")}</button>
          <button type="button" data-close-modal>${t("cancel")}</button>
        </div>
      </form>
    </div>
  `;
}

function permissionsFromForm(formData) {
  const permissions = blankPermissions();
  for (const key of formData.keys()) {
    if (!key.startsWith("perm.")) continue;
    const [, moduleId, action] = key.split(".");
    if (permissions[moduleId] && permissionActions.includes(action)) permissions[moduleId][action] = true;
  }
  return permissions;
}

function approvalStatusText(status) {
  return {
    pending: state.lang === "ar" ? "قيد المراجعة" : "Pending",
    approved: state.lang === "ar" ? "معتمد" : "Approved",
    rejected: state.lang === "ar" ? "مرفوض" : "Rejected",
    changes_requested: state.lang === "ar" ? "مطلوب تعديل" : "Changes requested",
    deleted: state.lang === "ar" ? "محذوف" : "Deleted"
  }[status] || status;
}

function approvalActionText(action) {
  return {
    create: state.lang === "ar" ? "إضافة" : "Add",
    update: state.lang === "ar" ? "تعديل" : "Edit",
    delete: state.lang === "ar" ? "حذف" : "Delete"
  }[action] || action;
}

function visibleApprovalRequests() {
  const query = approvalFilters.search.trim().toLowerCase();
  return tenantRecords("approvalRequests", true)
    .filter((request) => !recordIsDeleted(request))
    .filter((request) => isApprovalReviewer() || request.requestedBy === sessionUserId())
    .filter((request) => !approvalFilters.status || request.status === approvalFilters.status)
    .filter((request) => !approvalFilters.action || request.action === approvalFilters.action)
    .filter((request) => !approvalFilters.user || request.requestedBy === approvalFilters.user)
    .filter((request) => !query || `${request.entityName} ${request.requestedByName} ${request.projectName} ${request.collection}`.toLowerCase().includes(query))
    .sort((a, b) => String(b.requestedAt || "").localeCompare(String(a.requestedAt || "")));
}

function renderApprovalCenter() {
  const all = tenantRecords("approvalRequests", true)
    .filter((request) => !recordIsDeleted(request))
    .filter((request) => isApprovalReviewer() || request.requestedBy === sessionUserId());
  const rows = visibleApprovalRequests();
  const users = [...new Map(all.map((request) => [request.requestedBy, request.requestedByName])).entries()];
  return `<section class="approval-center">
    ${renderMetrics([
      [state.lang === "ar" ? "قيد المراجعة" : "Pending", all.filter((item) => item.status === "pending").length],
      [state.lang === "ar" ? "معتمدة" : "Approved", all.filter((item) => item.status === "approved").length],
      [state.lang === "ar" ? "مرفوضة" : "Rejected", all.filter((item) => item.status === "rejected").length],
      [state.lang === "ar" ? "مطلوب تعديلها" : "Changes requested", all.filter((item) => item.status === "changes_requested").length]
    ])}
    <section class="panel">
      <div class="panel-head"><div><h2>${state.lang === "ar" ? "مركز الموافقات والصلاحيات" : "Approval and permissions center"}</h2><p class="muted">${state.lang === "ar" ? "لا تدخل الطلبات المعلقة في الحسابات أو التقارير قبل اعتمادها." : "Pending requests do not affect calculations or reports until approval."}</p></div><span class="badge warning">${all.filter((item) => item.status === "pending").length}</span></div>
      <div class="approval-filters">
        <input data-approval-filter="search" placeholder="${t("search")}" value="${escapeHtml(approvalFilters.search)}" />
        <select data-approval-filter="status"><option value="">${state.lang === "ar" ? "كل الحالات" : "All statuses"}</option>${["pending", "approved", "rejected", "changes_requested", "deleted"].map((status) => `<option value="${status}" ${approvalFilters.status === status ? "selected" : ""}>${approvalStatusText(status)}</option>`).join("")}</select>
        <select data-approval-filter="action"><option value="">${state.lang === "ar" ? "كل العمليات" : "All actions"}</option>${["create", "update", "delete"].map((action) => `<option value="${action}" ${approvalFilters.action === action ? "selected" : ""}>${approvalActionText(action)}</option>`).join("")}</select>
        <select data-approval-filter="user"><option value="">${state.lang === "ar" ? "كل المستخدمين" : "All users"}</option>${users.map(([id, name]) => `<option value="${id}" ${approvalFilters.user === id ? "selected" : ""}>${escapeHtml(name || id)}</option>`).join("")}</select>
      </div>
      <div class="table-wrap"><table><thead><tr><th>${state.lang === "ar" ? "مقدم الطلب" : "Requester"}</th><th>${state.lang === "ar" ? "الطلب" : "Request"}</th><th>${t("project")}</th><th>${t("amount")}</th><th>${state.lang === "ar" ? "وقت الطلب" : "Requested at"}</th><th>${t("status")}</th><th>${t("actions")}</th></tr></thead><tbody>${rows.map((request) => `<tr><td><strong>${escapeHtml(request.requestedByName || "-")}</strong><small class="table-subtitle">${escapeHtml(t(normalizeAppRole(request.requestedByRole)) || request.requestedByRole || "-")}</small></td><td><strong>${approvalActionText(request.action)} · ${escapeHtml(permissionModuleLabel(request.moduleId))}</strong><small class="table-subtitle">${escapeHtml(request.entityName || "-")}</small>${request.rejectionReason || request.reviewNote ? `<small class="table-subtitle negative">${escapeHtml(request.rejectionReason || request.reviewNote)}</small>` : ""}</td><td>${escapeHtml(request.projectName || "-")}</td><td>${request.amount ? money(request.amount) : "-"}</td><td>${formatDateTime(request.requestedAt)}</td><td><span class="badge ${request.status === "rejected" ? "danger" : request.status === "pending" ? "warning" : request.status === "approved" ? "success" : ""}">${approvalStatusText(request.status)}</span></td><td><div class="row-actions"><button data-view-approval="${request.id}">${t("view")}</button>${request.status === "pending" && canReviewApprovalRequest(request) ? `<button class="primary" data-review-approval="approve" data-id="${request.id}">${state.lang === "ar" ? "اعتماد" : "Approve"}</button><button data-review-approval="changes" data-id="${request.id}">${state.lang === "ar" ? "طلب تعديل" : "Request changes"}</button><button class="danger" data-review-approval="reject" data-id="${request.id}">${state.lang === "ar" ? "رفض" : "Reject"}</button><button class="danger" data-review-approval="delete" data-id="${request.id}">${t("delete")}</button>` : ""}</div></td></tr>`).join("") || `<tr><td colspan="7">${t("noData")}</td></tr>`}</tbody></table></div>
    </section>
  </section>`;
}

function renderApprovalDetails() {
  const request = tenantRecords("approvalRequests", true).find((item) => item.id === modal.requestId);
  if (!request) return "";
  return `<div class="modal"><section class="modal-card approval-details-modal"><div class="modal-head"><div><h2>${approvalActionText(request.action)} · ${escapeHtml(permissionModuleLabel(request.moduleId))}</h2><p class="muted">${escapeHtml(request.entityName || "")}</p></div><button type="button" data-close-modal>×</button></div><div class="approval-detail-grid"><div><span>${state.lang === "ar" ? "مقدم الطلب" : "Requester"}</span><strong>${escapeHtml(request.requestedByName || "-")}</strong></div><div><span>${state.lang === "ar" ? "الدور" : "Role"}</span><strong>${escapeHtml(t(normalizeAppRole(request.requestedByRole)) || request.requestedByRole || "-")}</strong></div><div><span>${t("project")}</span><strong>${escapeHtml(request.projectName || "-")}</strong></div><div><span>${t("amount")}</span><strong>${request.amount ? money(request.amount) : "-"}</strong></div><div><span>${state.lang === "ar" ? "وقت الطلب" : "Requested at"}</span><strong>${formatDateTime(request.requestedAt)}</strong></div><div><span>${t("status")}</span><strong>${approvalStatusText(request.status)}</strong></div></div><div class="approval-payload"><h3>${state.lang === "ar" ? "تفاصيل العملية" : "Operation details"}</h3>${Object.entries(request.payload || {}).filter(([key]) => !["companyId", "tenantId", "isDeleted"].includes(key)).map(([key, value]) => `<div><span>${escapeHtml(labelFor(key) || key)}</span><strong>${escapeHtml(typeof value === "object" ? JSON.stringify(value) : String(value ?? "-"))}</strong></div>`).join("")}</div>${request.status === "pending" && canReviewApprovalRequest(request) ? `<div class="actions"><button class="primary" data-review-approval="approve" data-id="${request.id}">${state.lang === "ar" ? "اعتماد وتنفيذ" : "Approve and execute"}</button><button class="danger" data-review-approval="reject" data-id="${request.id}">${state.lang === "ar" ? "رفض" : "Reject"}</button></div>` : ""}</section></div>`;
}

async function executeApprovedMutation(request) {
  const payload = structuredClone(request.payload || {});
  const collection = request.collection;
  const existing = request.entityId ? state.data[collection]?.find((item) => item.id === request.entityId) : null;
  approvalExecutionActive = true;
  try {
    if (request.action === "delete") {
      if (!existing) throw new Error(state.lang === "ar" ? "السجل المطلوب حذفه غير موجود" : "The record to delete no longer exists");
      await deleteRecord(collection, existing.id);
      return existing;
    }
    if (collection === "expenses") return await saveExpenseAtomically(payload, request.action === "update" ? existing : null);
    if (collection === "extracts") return await saveExtractAndRevenue(payload, request.action === "update" ? existing : null);
    if (["companySurveys", "contractorSurveys"].includes(collection)) return await saveSurveyRecord(collection, payload, request.action === "update" ? existing : null);
    if (["inventoryReceipts", "inventoryIssues"].includes(collection)) return await saveInventoryOperation(collection, payload);
    if (collection === "inventoryCounts") return await saveInventoryCount(payload);
    if (collection === "custodyAccounts") {
      const saved = saveCustodyAccount(payload);
      return saved ? state.data.custodyAccounts[0] : null;
    }
    const now = new Date().toISOString();
    let record;
    if (request.action === "update") {
      if (!existing) throw new Error(state.lang === "ar" ? "السجل المطلوب تعديله غير موجود" : "The record to edit no longer exists");
      const oldData = structuredClone(existing);
      Object.assign(existing, payload, { updatedAt: now });
      stampRecord(existing, "updated");
      record = existing;
      audit("updated", collection, record, { oldData, newData: record });
    } else {
      record = {
        id: payload.id || crypto.randomUUID(),
        companyId: tenantId(),
        tenantId: tenantId(),
        ...payload,
        createdAt: now,
        isDeleted: false
      };
      stampRecord(record, "created");
      state.data[collection].unshift(record);
      audit("created", collection, record);
    }
    if (collection === "contractorPayments") await syncContractorPaymentExpense(record);
    if (collection === "payroll") await syncPayrollExpense(record);
    if (window.constructoCloud?.enabled) await constructoCloud.saveCompanyRecord(tenantId(), collection, record);
    return record;
  } finally {
    approvalExecutionActive = false;
  }
}

async function reviewApprovalRequest(requestId, decision) {
  const request = tenantRecords("approvalRequests", true).find((item) => item.id === requestId);
  if (!request || request.status !== "pending") return;
  if (!canReviewApprovalRequest(request)) {
    showToast(t("unauthorized"));
    return;
  }
  const reviewer = currentActor();
  let reason = "";
  if (["reject", "changes"].includes(decision)) {
    reason = window.prompt(decision === "reject"
      ? (state.lang === "ar" ? "اكتب سبب الرفض" : "Enter rejection reason")
      : (state.lang === "ar" ? "اكتب التعديل المطلوب" : "Describe the required changes")) || "";
    if (!reason.trim()) return;
  }
  if (decision === "approve") {
    const result = await executeApprovedMutation(request);
    if (!result) return;
    request.status = "approved";
  } else if (decision === "reject") {
    request.status = "rejected";
    request.rejectionReason = reason.trim();
  } else if (decision === "changes") {
    request.status = "changes_requested";
    request.reviewNote = reason.trim();
  } else {
    request.status = "deleted";
    request.deletedAt = new Date().toISOString();
  }
  request.reviewedBy = reviewer.id;
  request.reviewedByName = reviewer.name;
  request.reviewedAt = new Date().toISOString();
  stampRecord(request, "updated");
  audit(`approval_${request.status}`, "approvalRequests", request);
  if (window.constructoCloud?.enabled) await constructoCloud.saveCompanyRecord(tenantId(), "approvalRequests", request);
  persist();
  modal = null;
  showToast(decision === "approve"
    ? (state.lang === "ar" ? "تم اعتماد الطلب وتنفيذ العملية" : "Request approved and executed")
    : (state.lang === "ar" ? "تم تحديث حالة الطلب" : "Request status updated"));
  render();
}

async function saveCompanyUser(form) {
  if (!canManageCompanyUsers()) {
    showToast(t("unauthorized"));
    return;
  }
  const formData = new FormData(form);
  const values = Object.fromEntries(formData.entries());
  const email = String(values.email || "").trim().toLowerCase();
  const duplicate = state.data.users.find((user) =>
    !recordIsDeleted(user) &&
    user.id !== modal.record?.id &&
    String(user.email || "").trim().toLowerCase() === email
  );
  if (duplicate) {
    showToast(state.lang === "ar" ? "البريد الإلكتروني مستخدم بالفعل" : "Email is already in use");
    return;
  }
  if (modal.mode === "create" && String(values.temporaryPassword || "").length < 8) {
    showToast(state.lang === "ar" ? "كلمة المرور المؤقتة يجب ألا تقل عن 8 أحرف" : "Temporary password must be at least 8 characters");
    return;
  }
  const payload = {
    name: String(values.name || "").trim(),
    email,
    phone: String(values.phone || "").trim(),
    jobTitle: String(values.jobTitle || "").trim(),
    role: normalizeAppRole(values.role),
    status: values.status === "suspended" ? "suspended" : "active",
    permissions: permissionsFromForm(formData),
    approvalSettings: {
      addRequiresApproval: formData.has("approval.addRequiresApproval"),
      editRequiresApproval: formData.has("approval.editRequiresApproval"),
      deleteRequiresApproval: formData.has("approval.deleteRequiresApproval"),
      directAmountLimit: Math.max(0, Number(values["approval.directAmountLimit"] || 0))
    },
    companyId: tenantId(),
    tenantId: tenantId()
  };
  try {
    let record;
    if (modal.mode === "edit") {
      record = state.data.users.find((user) => user.id === modal.record.id);
      Object.assign(record, payload);
      audit("updated", "users", record, { skipCloud: window.constructoCloud?.enabled });
      if (window.constructoCloud?.enabled) await constructoCloud.updateManagedUser(record.id, payload);
    } else if (window.constructoCloud?.enabled) {
      const result = await constructoCloud.createCompanyUser({ ...payload, temporaryPassword: values.temporaryPassword });
      record = { ...payload, ...(result.user || {}), id: result.userId, createdAt: new Date().toISOString() };
      state.data.users.unshift(record);
      audit("created", "users", record, { skipCloud: true });
    } else {
      record = {
        id: crypto.randomUUID(),
        ...payload,
        passwordHash: await hashPassword(values.temporaryPassword),
        createdAt: new Date().toISOString(),
        lastLogin: null
      };
      state.data.users.unshift(record);
      audit("created", "users", record);
    }
    modal = null;
    persist();
    render();
    showToast(state.lang === "ar" ? "تم حفظ المستخدم والصلاحيات" : "User and permissions saved");
  } catch (error) {
    console.error("Company user save failed", error);
    showToast(error.message || t("failed"));
  }
}

function sessionUserId() {
  return currentActor().id;
}

function unreadMessageCount() {
  const userId = sessionUserId();
  const localCount = state.data.chatMessages.filter((message) =>
    !recordIsDeleted(message) &&
    message.companyId === tenantId() &&
    message.receiverId === userId &&
    !message.isRead
  ).length;
  const chatCount = state.data.chats
    .filter((chat) => chat.companyId === tenantId() && (chat.participants || []).includes(userId))
    .reduce((sum, chat) => sum + Number(chat.unreadCount?.[userId] || 0), 0);
  return Math.max(localCount, chatCount);
}

function incomingMessages() {
  const userId = sessionUserId();
  return state.data.chatMessages.filter((message) =>
    !recordIsDeleted(message) &&
    message.companyId === tenantId() &&
    message.receiverId === userId
  );
}

function playMessageNotificationSound() {
  playEventSound("message");
}

function clearMessageNotificationTimer() {
  window.clearTimeout(messageNotificationTimer);
  messageNotificationTimer = null;
}

function dismissMessageNotification() {
  clearMessageNotificationTimer();
  const notification = document.querySelector(".message-popup");
  if (!notification) {
    activeMessageNotification = null;
    showNextMessageNotification();
    return;
  }
  notification.classList.add("is-leaving");
  window.setTimeout(() => {
    notification.remove();
    activeMessageNotification = null;
    showNextMessageNotification();
  }, 300);
}

async function openMessageFromNotification(message) {
  clearMessageNotificationTimer();
  activeChatId = message.chatId;
  state.activeModule = "messages";
  try {
    await markInternalChatRead(message.chatId);
  } catch (error) {
    console.error("Message read update failed", error);
  }
  dismissMessageNotification();
  persist();
  render();
}

function showNextMessageNotification() {
  if (activeMessageNotification || !messageNotificationQueue.length || !state.session) return;
  const message = messageNotificationQueue.shift();
  activeMessageNotification = message;
  document.querySelector(".message-popup")?.remove();
  const notification = document.createElement("button");
  notification.type = "button";
  notification.className = "message-popup";
  notification.setAttribute("aria-label", state.lang === "ar" ? "فتح الرسالة الجديدة" : "Open new message");
  const senderName = message.senderName || companyUsers().find((user) => user.id === message.senderId)?.name || (state.lang === "ar" ? "مستخدم" : "User");
  const preview = String(message.text || message.fileName || (state.lang === "ar" ? "مرفق جديد" : "New attachment")).slice(0, 110);
  const sentAt = new Date(message.createdAt || Date.now()).toLocaleTimeString(state.lang === "ar" ? "ar-EG" : "en-US", {
    hour: "2-digit",
    minute: "2-digit"
  });
  notification.innerHTML = `
    <span class="message-popup-icon">${escapeHtml(senderName.slice(0, 1).toUpperCase())}</span>
    <span class="message-popup-content">
      <span class="message-popup-head"><strong>${escapeHtml(senderName)}</strong><time>${escapeHtml(sentAt)}</time></span>
      <span class="message-popup-preview">${escapeHtml(preview)}</span>
    </span>
    <span class="message-popup-unread" aria-hidden="true"></span>
  `;
  notification.addEventListener("click", () => openMessageFromNotification(message), { once: true });
  document.body.appendChild(notification);
  requestAnimationFrame(() => notification.classList.add("is-visible"));
  playMessageNotificationSound();
  messageNotificationTimer = window.setTimeout(dismissMessageNotification, 5000);
}

function enqueueMessageNotification(message) {
  if (!message?.id || messageNotificationQueue.some((item) => item.id === message.id) || activeMessageNotification?.id === message.id) return;
  messageNotificationQueue.push(message);
  showNextMessageNotification();
}

function resetMessageNotifications() {
  clearMessageNotificationTimer();
  messageNotificationQueue = [];
  activeMessageNotification = null;
  knownIncomingMessageIds = new Set();
  document.querySelector(".message-popup")?.remove();
}

function startInternalMessageSubscription() {
  stopChatSubscription?.();
  stopChatSubscription = null;
  previousUnreadMessages = unreadMessageCount();
  knownIncomingMessageIds = new Set(incomingMessages().map((message) => message.id));
  if (!window.constructoCloud?.enabled || !state.session || currentRole() === "masterAdmin" || !canViewModule("messages")) return;
  stopChatSubscription = constructoCloud.subscribeCompanyChats(tenantId(), async (chats) => {
    state.data.chats = chats;
    try {
      state.data.chatMessages = await constructoCloud.loadCompanyChatMessages(tenantId());
    } catch (error) {
      console.error("Chat messages refresh failed", error);
    }
    const receivedMessages = incomingMessages()
      .sort((left, right) => String(left.createdAt || "").localeCompare(String(right.createdAt || "")));
    const newMessages = receivedMessages.filter((message) => !knownIncomingMessageIds.has(message.id));
    receivedMessages.forEach((message) => knownIncomingMessageIds.add(message.id));
    newMessages.forEach(enqueueMessageNotification);
    const unread = unreadMessageCount();
    previousUnreadMessages = unread;
    persist();
    render();
  });
}

function chatMessages(chatId) {
  return state.data.chatMessages
    .filter((message) => !recordIsDeleted(message) && message.companyId === tenantId() && message.chatId === chatId)
    .sort((left, right) => String(left.createdAt || "").localeCompare(String(right.createdAt || "")));
}

function availableMessageRecipients() {
  const actorId = sessionUserId();
  const users = companyUsers(false).filter((user) => user.id !== actorId);
  if (["companyOwner", "admin", "masterAdmin"].includes(currentRole())) return users;
  const owners = users.filter((user) => ["companyOwner", "admin"].includes(normalizeAppRole(user.role)));
  return activePermissions().messages?.sendToUsers ? users : owners;
}

function renderMessageAttachment(message) {
  if (!message.fileUrl) return "";
  if (message.messageType === "image") {
    return `<a class="chat-image" href="${escapeHtml(message.fileUrl)}" target="_blank" rel="noopener"><img src="${escapeHtml(message.fileUrl)}" alt="${escapeHtml(message.fileName || "")}" /></a>`;
  }
  return `<a class="chat-file" href="${escapeHtml(message.fileUrl)}" target="_blank" rel="noopener" download="${escapeHtml(message.fileName || "")}"><strong>${escapeHtml(message.fileName || "File")}</strong><small>${escapeHtml(message.fileType || "")}</small></a>`;
}

function renderInternalMessages() {
  const actorId = sessionUserId();
  const chats = state.data.chats
    .filter((chat) => !recordIsDeleted(chat) && chat.companyId === tenantId() && (chat.participants || []).includes(actorId))
    .sort((left, right) => String(right.lastMessageAt || "").localeCompare(String(left.lastMessageAt || "")));
  if (!activeChatId || !chats.some((chat) => chat.id === activeChatId)) activeChatId = chats[0]?.id || "";
  const activeChat = chats.find((chat) => chat.id === activeChatId);
  const messages = activeChat ? chatMessages(activeChat.id) : [];
  const recipients = availableMessageRecipients();
  const otherId = activeChat?.participants?.find((id) => id !== actorId);
  const otherUser = companyUsers().find((user) => user.id === otherId);
  return `
    <section class="messaging-layout">
      <aside class="panel conversation-panel">
        <div class="panel-head"><div><h2>${state.lang === "ar" ? "الرسائل الداخلية" : "Internal messages"}</h2><p class="muted">${unreadMessageCount()} ${state.lang === "ar" ? "غير مقروءة" : "unread"}</p></div></div>
        ${recipients.length ? `<div class="new-conversation"><select id="message-recipient"><option value="">${state.lang === "ar" ? "اختر مستخدمًا" : "Choose user"}</option>${recipients.map((user) => `<option value="${user.id}">${escapeHtml(user.name)} - ${escapeHtml(t(user.role))}</option>`).join("")}</select><button type="button" data-start-chat>${state.lang === "ar" ? "بدء" : "Start"}</button></div>` : ""}
        <div class="conversation-list">${chats.map((chat) => {
          const participantId = chat.participants.find((id) => id !== actorId);
          const participant = companyUsers().find((user) => user.id === participantId);
          const unread = chatMessages(chat.id).filter((message) => message.receiverId === actorId && !message.isRead).length;
          return `<button type="button" class="${chat.id === activeChatId ? "active" : ""}" data-open-chat="${chat.id}"><span class="conversation-avatar">${escapeHtml((participant?.name || "?").slice(0, 1).toUpperCase())}</span><span><strong>${escapeHtml(participant?.name || chat.participantNames?.[participantId] || "-")}</strong><small>${escapeHtml(chat.lastMessage || "")}</small></span>${unread ? `<b>${unread}</b>` : ""}</button>`;
        }).join("") || `<p class="muted">${state.lang === "ar" ? "لا توجد محادثات بعد" : "No conversations yet"}</p>`}</div>
      </aside>
      <section class="panel chat-panel">
        ${activeChat ? `
          <div class="chat-header"><div class="conversation-avatar">${escapeHtml((otherUser?.name || "?").slice(0, 1).toUpperCase())}</div><div><strong>${escapeHtml(otherUser?.name || activeChat.participantNames?.[otherId] || "-")}</strong><small>${escapeHtml(t(otherUser?.role || "employee"))}</small></div></div>
          <div class="chat-thread">${messages.map((message) => `<article class="chat-message ${message.senderId === actorId ? "sent" : "received"}"><div>${message.text ? escapeHtml(message.text).replace(/\n/g, "<br />") : ""}${renderMessageAttachment(message)}</div><small>${new Date(message.createdAt).toLocaleString(state.lang === "ar" ? "ar-EG" : "en-US")}</small></article>`).join("") || `<p class="muted">${state.lang === "ar" ? "ابدأ المحادثة برسالة" : "Start the conversation with a message"}</p>`}</div>
          <form class="chat-composer" id="internal-message-form">
            <textarea name="text" rows="2" maxlength="3000" placeholder="${state.lang === "ar" ? "اكتب رسالتك..." : "Write a message..."}"></textarea>
            <label class="file-button"><input name="attachment" type="file" accept="image/*,.pdf,.xls,.xlsx,.doc,.docx" /><span>${state.lang === "ar" ? "إرفاق ملف" : "Attach file"}</span></label>
            <button class="primary" type="submit">${state.lang === "ar" ? "إرسال" : "Send"}</button>
          </form>
        ` : `<div class="chat-empty"><strong>${state.lang === "ar" ? "اختر محادثة أو ابدأ محادثة جديدة" : "Choose or start a conversation"}</strong></div>`}
      </section>
    </section>
  `;
}

function startInternalChat(receiverId) {
  const actor = currentActor();
  const receiver = companyUsers(false).find((user) => user.id === receiverId);
  if (!receiver) return;
  const participants = [actor.id, receiver.id].sort();
  const chatId = participants.join("_");
  let chat = state.data.chats.find((item) => item.id === chatId);
  if (!chat) {
    chat = {
      id: chatId,
      companyId: tenantId(),
      tenantId: tenantId(),
      participants,
      participantNames: { [actor.id]: actor.name, [receiver.id]: receiver.name },
      lastMessage: "",
      lastMessageAt: new Date().toISOString(),
      createdAt: new Date().toISOString()
    };
    state.data.chats.unshift(chat);
    if (window.constructoCloud?.enabled) constructoCloud.saveChat(tenantId(), chat);
  }
  activeChatId = chatId;
  persist();
  render();
}

async function markInternalChatRead(chatId) {
  const actorId = sessionUserId();
  const unread = chatMessages(chatId).filter((message) => message.receiverId === actorId && !message.isRead);
  unread.forEach((message) => {
    message.isRead = true;
    message.readAt = new Date().toISOString();
  });
  const chat = state.data.chats.find((item) => item.id === chatId);
  if (chat?.unreadCount) chat.unreadCount[actorId] = 0;
  if (window.constructoCloud?.enabled && unread.length) {
    await constructoCloud.markChatMessagesRead(tenantId(), chatId, unread.map((message) => message.id));
  }
}

async function sendInternalMessage(form) {
  if (!activeChatId || !canPerform("messages", "send")) {
    showToast(t("unauthorized"));
    return;
  }
  const chat = state.data.chats.find((item) => item.id === activeChatId);
  if (!chat) return;
  const actor = currentActor();
  const receiverId = chat.participants.find((id) => id !== actor.id);
  const formData = new FormData(form);
  const text = String(formData.get("text") || "").trim();
  const file = formData.get("attachment");
  const hasFile = file instanceof File && file.size > 0;
  if (!text && !hasFile) return;
  if (hasFile && !canPerform("messages", "sendFiles")) {
    showToast(t("unauthorized"));
    return;
  }
  if (hasFile && file.size > 10 * 1024 * 1024) {
    showToast(state.lang === "ar" ? "حجم الملف يجب ألا يتجاوز 10 ميجابايت" : "File size must not exceed 10 MB");
    return;
  }
  const message = {
    id: crypto.randomUUID(),
    chatId: chat.id,
    companyId: tenantId(),
    tenantId: tenantId(),
    senderId: actor.id,
    senderName: actor.name,
    senderRole: actor.role,
    receiverId,
    text,
    fileUrl: "",
    fileName: hasFile ? file.name : "",
    fileType: hasFile ? file.type : "",
    messageType: hasFile ? (file.type.startsWith("image/") ? "image" : "file") : "text",
    createdAt: new Date().toISOString(),
    readAt: null,
    isRead: false
  };
  stampRecord(message, "created");
  try {
    if (hasFile) {
      message.fileUrl = window.constructoCloud?.enabled
        ? await constructoCloud.uploadChatFile(tenantId(), chat.id, file)
        : await fileToDataUrl(file);
    }
    state.data.chatMessages.push(message);
    chat.lastMessage = text || file.name;
    chat.lastMessageAt = message.createdAt;
    if (window.constructoCloud?.enabled) {
      await constructoCloud.saveChatMessage(tenantId(), chat, message);
    }
    audit("created", "messages", message);
    persist();
    render();
  } catch (error) {
    console.error("Message send failed", error);
    showToast(error.message || t("failed"));
  }
}

function entityDisplayName(record, collection = "") {
  return record?.name
    || record?.title
    || record?.employeeName
    || record?.assetName
    || record?.extractNumber
    || record?.email
    || record?.entry
    || record?.description
    || `${permissionModuleLabel(moduleIdForCollection(collection))} #${String(record?.id || "").slice(0, 8)}`;
}

function findEntityRecord(collection, id) {
  return state.data[collection]?.find((record) => record.id === id) || null;
}

function canRestoreEntity(collection) {
  return canDeleteModule(moduleIdForCollection(collection));
}

function deletedRecords() {
  const excludedCollections = new Set(["siteReportImages", "chatMessages"]);
  return Object.entries(state.data).flatMap(([collection, records]) => {
    if (!Array.isArray(records) || excludedCollections.has(collection)) return [];
    return records
      .filter(recordIsDeleted)
      .filter((record) => currentRole() === "masterAdmin"
        || (collection !== "companies" && (record.companyId || record.tenantId) === tenantId()))
      .map((record) => ({ collection, record }));
  }).sort((left, right) =>
    String(right.record.deletedAt || right.record.updatedAt || "").localeCompare(
      String(left.record.deletedAt || left.record.updatedAt || "")
    )
  );
}

function renderDeletedItems() {
  const allItems = deletedRecords();
  const types = [...new Set(allItems.map((item) => item.collection))].sort();
  const query = deletedFilters.search.trim().toLowerCase();
  const items = allItems.filter(({ collection, record }) =>
    (!deletedFilters.type || collection === deletedFilters.type)
    && (!query || JSON.stringify(record).toLowerCase().includes(query))
  );
  return `
    <section class="panel">
      <div class="panel-head">
        <div><h2>${t("deletedItems")}</h2><p class="muted">${state.lang === "ar" ? "يمكن استعادة العناصر من هنا، والحذف النهائي للمدير الرئيسي فقط." : "Restore archived items here. Permanent deletion is restricted to the Master Admin."}</p></div>
        <strong>${items.length}</strong>
      </div>
      <div class="audit-filters">
        <input data-deleted-filter="search" placeholder="${t("search")}" value="${escapeHtml(deletedFilters.search)}" />
        <select data-deleted-filter="type">
          <option value="">${t("all")} - ${t("entityType")}</option>
          ${types.map((type) => `<option value="${escapeHtml(type)}" ${deletedFilters.type === type ? "selected" : ""}>${escapeHtml(permissionModuleLabel(moduleIdForCollection(type)))}</option>`).join("")}
        </select>
      </div>
      ${items.length ? `<div class="table-wrap"><table><thead><tr><th>${t("name")}</th><th>${t("entityType")}</th><th>${t("deletedDate")}</th><th>${t("deletedBy")}</th><th>${state.lang === "ar" ? "الصفحة" : "Page"}</th><th>${t("actions")}</th></tr></thead><tbody>${items.map(({ collection, record }) => `
        <tr>
          <td><strong>${escapeHtml(entityDisplayName(record, collection))}</strong><small class="table-subtitle">${escapeHtml(record.id)}</small></td>
          <td>${escapeHtml(permissionModuleLabel(moduleIdForCollection(collection)))}</td>
          <td>${record.deletedAt ? new Date(record.deletedAt).toLocaleString(state.lang === "ar" ? "ar-EG" : "en-US") : "-"}</td>
          <td>${escapeHtml(record.deletedByUserName || record.updatedByUserName || record.deletedBy || "-")}</td>
          <td>${escapeHtml(permissionModuleLabel(record.deleteSourcePage || moduleIdForCollection(collection)))}</td>
          <td><div class="row-actions">
            ${canRestoreEntity(collection) ? `<button data-deleted-restore="${escapeHtml(collection)}" data-id="${escapeHtml(record.id)}">${t("restore")}</button>` : ""}
            ${currentRole() === "masterAdmin" ? `<button class="danger" data-permanent-delete="${escapeHtml(collection)}" data-id="${escapeHtml(record.id)}">${t("permanentDelete")}</button>` : ""}
          </div></td>
        </tr>`).join("")}</tbody></table></div>` : `<p class="muted">${t("noData")}</p>`}
    </section>
  `;
}

function renderAudit() {
  const source = state.audit.filter((item) => item.companyId === tenantId() || item.tenantId === tenantId() || currentRole() === "masterAdmin");
  const users = [...new Set(source.map((item) => item.userName || item.user).filter(Boolean))].sort();
  const actions = [...new Set(source.map((item) => item.action).filter(Boolean))].sort();
  const pages = [...new Set(source.map((item) => item.page || item.collection).filter(Boolean))].sort();
  const items = source.filter((item) => {
    const date = String(item.timestamp || item.at || item.createdAt || "").slice(0, 10);
    return (!auditFilters.user || (item.userName || item.user) === auditFilters.user)
      && (!auditFilters.action || item.action === auditFilters.action)
      && (!auditFilters.page || (item.page || item.collection) === auditFilters.page)
      && (!auditFilters.from || date >= auditFilters.from)
      && (!auditFilters.to || date <= auditFilters.to);
  }).slice(0, 500);
  return `
    <section class="panel">
      <div class="panel-head"><div><h2>${t("operationLog")}</h2><p class="muted">${state.lang === "ar" ? "سجل زمني للإضافة والتعديل والحذف والاستعادة والتصدير والدخول." : "A chronological record of additions, edits, deletion, restoration, exports, and access."}</p></div></div>
      <div class="audit-filters">
        <select data-audit-filter="user"><option value="">${t("all")} - ${t("filterUser")}</option>${users.map((value) => `<option value="${escapeHtml(value)}" ${auditFilters.user === value ? "selected" : ""}>${escapeHtml(value)}</option>`).join("")}</select>
        <select data-audit-filter="action"><option value="">${t("all")} - ${t("filterAction")}</option>${actions.map((value) => `<option value="${escapeHtml(value)}" ${auditFilters.action === value ? "selected" : ""}>${escapeHtml(t(value))}</option>`).join("")}</select>
        <select data-audit-filter="page"><option value="">${t("all")} - ${t("filterPage")}</option>${pages.map((value) => `<option value="${escapeHtml(value)}" ${auditFilters.page === value ? "selected" : ""}>${escapeHtml(permissionModuleLabel(moduleIdForCollection(value)))}</option>`).join("")}</select>
        <label><span>${t("dateFrom")}</span><input type="date" data-audit-filter="from" value="${escapeHtml(auditFilters.from)}" /></label>
        <label><span>${t("dateTo")}</span><input type="date" data-audit-filter="to" value="${escapeHtml(auditFilters.to)}" /></label>
      </div>
      ${items.length ? `<div class="table-wrap"><table><thead><tr><th>${state.lang === "ar" ? "المستخدم" : "User"}</th><th>${t("actions")}</th><th>${state.lang === "ar" ? "الصفحة" : "Page"}</th><th>${t("name")}</th><th>${state.lang === "ar" ? "التفاصيل" : "Details"}</th><th>${state.lang === "ar" ? "التاريخ والوقت" : "Date and time"}</th><th>${t("actions")}</th></tr></thead><tbody>${items.map((item) => {
        const collection = item.entityType || item.collection;
        const entityId = item.entityId || item.recordId;
        const record = findEntityRecord(collection, entityId);
        const canRestore = item.action === "deleted" && recordIsDeleted(record) && canRestoreEntity(collection);
        return `<tr><td><strong>${escapeHtml(item.userName || item.user || "-")}</strong><small class="table-subtitle">${escapeHtml(t(item.userRole || "employee"))}</small></td><td>${escapeHtml(t(item.action))}</td><td>${escapeHtml(permissionModuleLabel(moduleIdForCollection(item.page || collection)))}</td><td>${escapeHtml(item.entityName || item.recordName || "-")}</td><td>${escapeHtml(item.details || "-")}</td><td>${new Date(item.timestamp || item.at || item.createdAt).toLocaleString(state.lang === "ar" ? "ar-EG" : "en-US")}</td><td><div class="row-actions">${canRestore ? `<button data-deleted-restore="${escapeHtml(collection)}" data-id="${escapeHtml(entityId)}">${t("restore")}</button>` : ""}${currentRole() === "masterAdmin" && recordIsDeleted(record) ? `<button class="danger" data-permanent-delete="${escapeHtml(collection)}" data-id="${escapeHtml(entityId)}">${t("permanentDelete")}</button>` : ""}</div></td></tr>`;
      }).join("")}</tbody></table></div>` : `<p class="muted">${t("noData")}</p>`}
    </section>
  `;
}

function firebaseStatusCard(key, label) {
  const connected = firebaseDiagnostics[key] === "connected";
  const statusText = connected
    ? (state.lang === "ar" ? "متصل / Connected" : "Connected")
    : (state.lang === "ar" ? "غير متصل / Disconnected" : "Disconnected");
  return `
    <div class="firebase-status ${connected ? "is-connected" : "is-disconnected"}">
      <span class="firebase-status-dot" aria-hidden="true"></span>
      <div><strong>${label}</strong><small>${statusText}</small></div>
    </div>
  `;
}

async function refreshFirebaseDiagnostics() {
  const button = document.querySelector("[data-refresh-firebase]");
  if (button) {
    button.disabled = true;
    button.textContent = state.lang === "ar" ? "جارٍ الفحص..." : "Checking...";
  }
  try {
    firebaseDiagnostics = await window.constructoCloud?.getDiagnostics?.() || firebaseDiagnostics;
  } catch (error) {
    console.error("[Firebase] Diagnostics failed.", error);
    firebaseDiagnostics = {
      ...firebaseDiagnostics,
      auth: "disconnected",
      firestore: "disconnected",
      storage: "disconnected",
      reason: error.message || "Firebase diagnostics failed.",
      details: [error.code || error.message || String(error)],
      checkedAt: new Date().toISOString()
    };
  }
  render();
}

function renderSettings() {
  const sensitiveItems = (state.securityLog || [])
    .filter((item) => currentRole() === "masterAdmin" || item.companyId === tenantId())
    .slice(0, 50);
  const firebaseDetails = [...new Set([
    firebaseDiagnostics.reason,
    ...(firebaseDiagnostics.details || [])
  ].filter(Boolean))];
  const firebaseMode = firebaseDiagnostics.initialized
    ? (state.lang === "ar" ? "Firebase فقط، التخزين المحلي متوقف" : "Firebase only; local application storage is disabled")
    : (state.lang === "ar" ? "وضع محلي مؤقت لأن Firebase غير مهيأ" : "Temporary local mode because Firebase is not configured");
  return `
    <section class="panel">
      <div class="panel-head"><h2>${t("settings")}</h2></div>
      <div class="form-grid">
        <div class="field"><label>${t("language")}</label><select id="settings-lang"><option value="ar">العربية</option><option value="en">English</option></select></div>
        ${currentRole() === "masterAdmin" ? `<div class="field"><label>${t("company")}</label><select id="settings-company">${state.data.companies.filter((item) => !recordIsDeleted(item)).map((item) => `<option value="${item.id}">${item.name}</option>`).join("")}</select></div>` : ""}
        <div class="field field-full setting-toggle">
          <div><strong>${t("automaticAbsenceDeduction")}</strong><p class="muted">${state.lang === "ar" ? "عند تفعيله يخصم النظام قيمة يوم الراتب عن كل يوم غياب." : "When enabled, one salary day is deducted for each absence day."}</p></div>
          <label class="switch"><input id="absence-deduction-toggle" type="checkbox" ${state.settings.absenceDeductionEnabled ? "checked" : ""} /><span></span></label>
        </div>
        <div class="field field-full setting-toggle">
          <div><strong>${state.lang === "ar" ? "تشغيل الأنميشن" : "Enable animations"}</strong><p class="muted">${state.lang === "ar" ? "تشغيل رسومات المقاولات الخفيفة. تتوقف تلقائياً عند تفعيل تقليل الحركة أو على الأجهزة محدودة الإمكانات." : "Show lightweight construction animations. They stop automatically with reduced motion or on limited devices."}</p></div>
          <label class="switch"><input id="animations-toggle" type="checkbox" ${state.settings.animationsEnabled !== false ? "checked" : ""} /><span></span></label>
        </div>
        <div class="field field-full"><label>Security</label><input value="Email/password, Google login, password reset, 2FA, session management" readonly /></div>
        <div class="field field-full"><label>Tenant isolation</label><input value="Every record is filtered by tenantId. Master Admin can monitor companies." readonly /></div>
      </div>
    </section>
    ${renderSoundSettings()}
    ${renderAnalyticsSettings()}
    <section class="panel firebase-diagnostics">
      <div class="panel-head">
        <div>
          <h2>${state.lang === "ar" ? "تشخيص اتصال Firebase" : "Firebase diagnostics"}</h2>
          <p class="muted">${firebaseMode}</p>
        </div>
        <button type="button" data-refresh-firebase>${state.lang === "ar" ? "إعادة فحص الاتصال" : "Check connection"}</button>
      </div>
      <div class="firebase-status-grid">
        ${firebaseStatusCard("auth", "Firebase Auth")}
        ${firebaseStatusCard("firestore", "Firestore")}
        ${firebaseStatusCard("realtimeDatabase", "Realtime Database")}
        ${firebaseStatusCard("storage", "Storage")}
      </div>
      <div class="diagnostic-details ${firebaseDetails.length ? "has-error" : ""}">
        <strong>${firebaseDiagnostics.initialized
          ? (state.lang === "ar" ? "تمت تهيئة Firebase عند بدء التطبيق" : "Firebase initialized at application startup")
          : (state.lang === "ar" ? "تعذر بدء Firebase" : "Firebase did not start")}</strong>
        ${firebaseDetails.length
          ? `<ul>${firebaseDetails.map((detail) => `<li>${escapeHtml(detail)}</li>`).join("")}</ul>`
          : `<p>${state.lang === "ar" ? "لم يتم اكتشاف أخطاء في التهيئة." : "No initialization errors were detected."}</p>`}
        ${firebaseDiagnostics.checkedAt
          ? `<small>${state.lang === "ar" ? "آخر فحص" : "Last checked"}: ${formatDateTime(firebaseDiagnostics.checkedAt)}</small>`
          : ""}
      </div>
    </section>
    ${hasSecurityAccess() ? `
      <section class="panel security-panel">
        <div class="panel-head">
          <div><h2>${t("backupSecurity")}</h2><p class="muted">${state.lang === "ar" ? "إدارة النسخ وكلمات المرور والعمليات الحساسة للحساب الحالي." : "Manage backups, passwords, and sensitive operations for the current account."}</p></div>
        </div>
        <div class="security-actions">
          <button class="primary" data-security-action="backup">${t("downloadBackup")}</button>
          <button data-security-action="import">${t("importBackup")}</button>
          <button class="danger" data-security-action="force-import">${state.lang === "ar" ? "استيراد إجباري (Force Import)" : "Force Import"}</button>
          <button data-security-action="change-delete-password">${t("changeDeletePassword")}</button>
          <button data-security-action="change-login-password">${t("changeLoginPassword")}</button>
          <button class="danger destructive-button" data-security-action="factory-reset">${t("factoryReset")}</button>
          <input id="backup-file-input" type="file" accept=".json,application/json" hidden />
          <input id="force-backup-file-input" type="file" accept=".json,application/json" hidden />
        </div>
        <div class="sensitive-log">
          <div class="panel-head"><h3>${t("sensitiveLog")}</h3></div>
          ${sensitiveItems.length ? `<div class="table-wrap"><table><thead><tr><th>${t("operationType")}</th><th>${state.lang === "ar" ? "المستخدم" : "User"}</th><th>${state.lang === "ar" ? "التاريخ والوقت" : "Date and time"}</th><th>${t("status")}</th></tr></thead><tbody>${sensitiveItems.map((item) => `<tr><td>${escapeHtml(item.operation)}</td><td>${escapeHtml(item.user)}</td><td>${formatDateTime(item.at)}</td><td>${formatCell(item.status)}</td></tr>`).join("")}</tbody></table></div>` : `<p class="muted">${t("noData")}</p>`}
        </div>
      </section>
    ` : ""}
  `;
}

function renderAnalyticsSettings() {
  return `
    <section class="panel analytics-settings-panel">
      <div class="panel-head">
        <div><h2>${state.lang === "ar" ? "إعدادات التحليل الذكي" : "Smart analytics settings"}</h2><p class="muted">${state.lang === "ar" ? "تحديد حساسية التنبيهات ومظهر صفحة التحليل." : "Control alert sensitivity and analytics appearance."}</p></div>
      </div>
      <div class="form-grid">
        <div class="field field-full setting-toggle">
          <div><strong>${state.lang === "ar" ? "تنبيهات زيادة المصروفات" : "Expense increase alerts"}</strong><p class="muted">${state.lang === "ar" ? "تظهر في صفحة التحليل والداشبورد عند تجاوز النسبة المحددة." : "Shown in analytics and the dashboard when the threshold is exceeded."}</p></div>
          <label class="switch"><input id="analytics-alerts-toggle" type="checkbox" ${state.settings.analyticsAlertsEnabled !== false ? "checked" : ""} /><span></span></label>
        </div>
        <div class="field"><label>${state.lang === "ar" ? "نسبة التنبيه" : "Alert threshold"}</label><div class="analytics-threshold-input"><input id="analytics-alert-threshold" type="number" min="1" max="500" value="${Number(state.settings.analyticsAlertThreshold || 20)}" /><span>%</span></div></div>
        <div class="field field-full setting-toggle">
          <div><strong>${state.lang === "ar" ? "الوضع الليلي لصفحة التحليل" : "Analytics dark mode"}</strong><p class="muted">${state.lang === "ar" ? "يطبق على صفحة التحليل فقط." : "Applied only to the analytics page."}</p></div>
          <label class="switch"><input id="analytics-dark-toggle" type="checkbox" ${state.settings.analyticsDarkMode ? "checked" : ""} /><span></span></label>
        </div>
      </div>
    </section>
  `;
}

function soundSourceOptions(selected) {
  return Object.entries(soundLibrary).map(([value, item]) =>
    `<option value="${value}" ${selected === value ? "selected" : ""}>${escapeHtml(state.lang === "ar" ? item.ar : item.en)}</option>`
  ).join("") + `<option value="custom" ${selected === "custom" ? "selected" : ""}>${state.lang === "ar" ? "ملف مخصص" : "Custom file"}</option>`;
}

function renderSoundCard(kind, icon, title) {
  const settings = effectiveSoundSettings();
  const config = settings[kind];
  const canManage = canManageGeneralSounds();
  return `
    <article class="sound-card">
      <div class="sound-card-head">
        <span class="sound-icon" aria-hidden="true">${icon}</span>
        <div><h3>${title}</h3><small>${config.fileName ? escapeHtml(config.fileName) : (state.lang === "ar" ? "استخدم مكتبة الأصوات أو ارفع ملفًا" : "Use the library or upload a file")}</small></div>
        <label class="switch"><input type="checkbox" data-sound-toggle="${kind}" ${config.enabled ? "checked" : ""} /><span></span></label>
      </div>
      <div class="sound-controls">
        <select data-sound-source="${kind}" ${canManage ? "" : "disabled"}>${soundSourceOptions(config.source)}</select>
        <button type="button" data-test-sound="${kind}">${state.lang === "ar" ? "اختبار الصوت" : "Test sound"}</button>
        ${canManage ? `<label class="sound-upload-button">${state.lang === "ar" ? "رفع ملف صوتي من الجهاز" : "Upload audio from device"}<input type="file" data-sound-file="${kind}" accept="audio/*,.mp3,.wav,.mpeg,.m4a,.aac,.ogg,.oga,.opus,.webm,.flac" hidden /></label>
        <button type="button" class="danger" data-reset-sound="${kind}">${state.lang === "ar" ? "استعادة الافتراضي" : "Restore default"}</button>` : ""}
      </div>
    </article>
  `;
}

function renderSoundSettings() {
  const settings = effectiveSoundSettings();
  const reminder = settings.reminder;
  const events = [
    ["message", "الرسائل الجديدة", "New messages"],
    ["expense", "إضافة مصروف", "Expense added"],
    ["revenue", "إضافة إيراد", "Revenue added"],
    ["residency", "اقتراب انتهاء إقامة", "Residency expiry"],
    ["vehicle", "اقتراب انتهاء رخصة سيارة", "Vehicle license expiry"],
    ["joinRequest", "طلب انضمام شركة", "Company join request"]
  ];
  return `
    <section class="panel sound-settings-panel">
      <div class="panel-head">
        <div>
          <h2>${state.lang === "ar" ? "إعدادات الأصوات" : "Sound settings"}</h2>
          <p class="muted">${canManageGeneralSounds()
            ? (state.lang === "ar" ? "إدارة الأصوات العامة للشركة والتذكيرات." : "Manage company sounds and reminders.")
            : (state.lang === "ar" ? "يمكنك تشغيل أو إيقاف الأصوات الخاصة بحسابك." : "Enable or disable sounds for your account.")}</p>
        </div>
        <span class="sound-save-state">${state.lang === "ar" ? "حفظ تلقائي" : "Auto save"}</span>
      </div>
      <div class="sound-volume-row">
        <span aria-hidden="true">🔊</span>
        <label for="sound-volume">${state.lang === "ar" ? "مستوى الصوت" : "Volume"}</label>
        <input id="sound-volume" type="range" min="0" max="100" value="${Math.round(settings.volume * 100)}" />
        <output id="sound-volume-output">${Math.round(settings.volume * 100)}%</output>
      </div>
      <div class="sound-card-grid">
        ${renderSoundCard("login", "↪", state.lang === "ar" ? "صوت تسجيل الدخول" : "Login sound")}
        ${renderSoundCard("logout", "↩", state.lang === "ar" ? "صوت تسجيل الخروج" : "Logout sound")}
        ${renderSoundCard("reminder", "◷", state.lang === "ar" ? "التذكير الصوتي الدوري" : "Periodic audio reminder")}
      </div>
      <div class="reminder-interval-row">
        <label>${state.lang === "ar" ? "مدة التكرار" : "Repeat interval"}</label>
        <select id="sound-reminder-interval" ${canManageGeneralSounds() ? "" : "disabled"}>
          ${[[5, "5"], [10, "10"], [15, "15"], [30, "30"], [60, "60"]].map(([value, label]) => `<option value="${value}" ${String(reminder.interval) === String(value) ? "selected" : ""}>${state.lang === "ar" ? `كل ${label} دقيقة` : `Every ${label} minutes`}</option>`).join("")}
          <option value="custom" ${reminder.interval === "custom" ? "selected" : ""}>${state.lang === "ar" ? "مدة مخصصة" : "Custom duration"}</option>
        </select>
        <input id="sound-reminder-custom" type="number" min="1" max="1440" value="${Number(reminder.customMinutes || 20)}" ${reminder.interval === "custom" && canManageGeneralSounds() ? "" : "hidden"} />
        <span>${state.lang === "ar" ? "دقيقة" : "minutes"}</span>
      </div>
      <div class="sound-event-section">
        <h3>${state.lang === "ar" ? "أصوات أحداث التطبيق" : "Application event sounds"}</h3>
        <div class="sound-event-grid">
          ${events.map(([id, ar, en]) => `<label><span>${state.lang === "ar" ? ar : en}</span><input type="checkbox" data-sound-event="${id}" ${settings.events[id] ? "checked" : ""} /></label>`).join("")}
        </div>
      </div>
    </section>
  `;
}

function projectById(projectId) {
  return state.data.projects.find((project) => project.id === projectId && (project.companyId || project.tenantId) === tenantId());
}

function isProjectOpen(project) {
  return Boolean(project && !recordIsDeleted(project) && ["active", "delayed"].includes(project.status));
}

function projectFinancials(projectId) {
  const expenses = tenantRecords("expenses").filter((record) => record.projectId === projectId);
  const contractorPayments = expenses.filter((record) => record.contractorPaymentId || record.category === "Contractor Payment");
  const generalExpenses = expenses.filter((record) => !record.contractorPaymentId && record.category !== "Contractor Payment");
  const extracts = tenantRecords("extracts").filter((record) => record.projectId === projectId);
  const revenues = tenantRecords("revenues").filter((record) => record.projectId === projectId);
  const totalExpenses = generalExpenses.reduce((sum, record) => sum + Number(record.amount || 0), 0);
  const totalContractorPayments = contractorPayments.reduce((sum, record) => sum + Number(record.amount || 0), 0);
  const totalRevenue = revenues.reduce((sum, record) => sum + Number(record.amount || 0), 0);
  const totalCertificates = extracts.reduce((sum, record) => sum + Number(record.extractValue || 0), 0);
  return {
    expenses,
    extracts,
    revenues,
    totalExpenses,
    totalContractorPayments,
    totalRevenue,
    totalCertificates,
    netProfit: totalRevenue - totalExpenses - totalContractorPayments
  };
}

function filteredProjectExpenses(records) {
  const query = projectExpenseFilters.search.trim().toLowerCase();
  return records.filter((record) => {
    if (projectExpenseFilters.from && record.date < projectExpenseFilters.from) return false;
    if (projectExpenseFilters.to && record.date > projectExpenseFilters.to) return false;
    if (projectExpenseFilters.category && record.category !== projectExpenseFilters.category) return false;
    if (projectExpenseFilters.paymentMethod && record.paymentMethod !== projectExpenseFilters.paymentMethod) return false;
    if (query && !`${record.category} ${record.description} ${record.supplierName} ${record.invoiceNumber} ${record.notes}`.toLowerCase().includes(query)) return false;
    return true;
  });
}

function projectPlansFor(projectId) {
  const query = projectPlanFilters.search.trim().toLowerCase();
  return tenantRecords("projectPlans").filter((plan) => {
    if (plan.projectId !== projectId) return false;
    if (projectPlanFilters.type && plan.type !== projectPlanFilters.type) return false;
    return !query || `${plan.title} ${plan.fileName} ${plan.notes} ${plan.type}`.toLowerCase().includes(query);
  });
}

function renderProjectPlansSection(project) {
  const allPlans = tenantRecords("projectPlans").filter((plan) => plan.projectId === project.id);
  const plans = projectPlansFor(project.id);
  const types = [...new Set(allPlans.map((plan) => plan.type || documentKind(plan)).filter(Boolean))];
  return `
    <section class="panel project-plans-panel">
      <div class="panel-head">
        <div>
          <h3>${state.lang === "ar" ? "مخططات المشروع" : "Project plans"}</h3>
          <p class="muted">${state.lang === "ar" ? "عدد المخططات داخل هذا المشروع" : "Plans in this project"}: <strong>${allPlans.length}</strong></p>
        </div>
        ${canPerform("projects", "add") ? `<button class="primary" data-project-plan-add="${project.id}">${state.lang === "ar" ? "إضافة مخطط" : "Add plan"}</button>` : ""}
      </div>
      <div class="project-expense-filters project-plan-filters">
        <input data-project-plan-filter="search" placeholder="${state.lang === "ar" ? "البحث باسم المخطط" : "Search by plan name"}" value="${escapeHtml(projectPlanFilters.search)}" />
        <select data-project-plan-filter="type"><option value="">${state.lang === "ar" ? "كل أنواع المخططات" : "All plan types"}</option>${types.map((type) => `<option value="${escapeHtml(type)}" ${projectPlanFilters.type === type ? "selected" : ""}>${escapeHtml(type)}</option>`).join("")}</select>
      </div>
      ${plans.length ? `
        <div class="table-wrap">
          <table>
            <thead><tr><th>${state.lang === "ar" ? "اسم المخطط" : "Plan name"}</th><th>${state.lang === "ar" ? "نوع الملف" : "File type"}</th><th>${state.lang === "ar" ? "تاريخ الرفع" : "Upload date"}</th><th>${state.lang === "ar" ? "رفع بواسطة" : "Uploaded by"}</th><th>${t("actions")}</th></tr></thead>
            <tbody>${plans.map((plan) => `<tr>
              <td><strong>${escapeHtml(plan.title || plan.fileName)}</strong><small class="table-subtitle">${escapeHtml(plan.fileName || "")}</small></td>
              <td><span class="badge">${escapeHtml(plan.type || documentKind(plan).toUpperCase())}</span></td>
              <td>${escapeHtml(plan.uploadDate || "-")}</td>
              <td>${escapeHtml(plan.createdByUserName || plan.createdBy || "-")}</td>
              <td><div class="row-actions">
                <button data-view-project-plan="${plan.id}">${state.lang === "ar" ? "عرض" : "View"}</button>
                <button data-download-project-plan="${plan.id}">${state.lang === "ar" ? "تحميل" : "Download"}</button>
                ${canDeleteModule("projects") ? `<button class="danger" data-delete-project-plan="${plan.id}">${t("delete")}</button>` : ""}
              </div></td>
            </tr>`).join("")}</tbody>
          </table>
        </div>
      ` : emptyState()}
    </section>
  `;
}

function renderProjectProfile() {
  const project = projectById(modal.projectId);
  if (!project) return "";
  const financials = projectFinancials(project.id);
  const expenses = filteredProjectExpenses(financials.expenses);
  const categories = [...new Set(financials.expenses.map((record) => record.category).filter(Boolean))];
  return `
    <div class="modal">
      <section class="modal-card project-profile">
        <div class="modal-head">
          <div><h2>${t("projectProfile")} - ${escapeHtml(project.name)}</h2><p class="muted">${escapeHtml(project.client || "-")} · ${escapeHtml(project.location || "-")}</p></div>
          <button type="button" data-close-modal>×</button>
        </div>
        ${renderMetrics([
          [t("totalProjectExpenses"), money(financials.totalExpenses)],
          [t("totalProjectRevenue"), money(financials.totalRevenue)],
          [t("totalCertificates"), money(financials.totalCertificates)],
          [t("totalContractorPayments"), money(financials.totalContractorPayments)],
          [t("netProfitLoss"), money(financials.netProfit)]
        ])}
        <section class="panel project-cost-panel">
          <div class="panel-head">
            <h3>${t("projectExpenses")}</h3>
            <div class="row-actions">
              <button data-project-report-pdf="${project.id}">${t("printPdf")}</button>
              <button data-project-report-excel="${project.id}">${t("export")} Excel</button>
              <button data-project-report-whatsapp="${project.id}">${t("shareWhatsApp")}</button>
            </div>
          </div>
          <div class="project-expense-filters">
            <input data-project-expense-filter="search" placeholder="${t("search")}" value="${escapeHtml(projectExpenseFilters.search)}" />
            <input data-project-expense-filter="from" type="date" value="${projectExpenseFilters.from}" />
            <input data-project-expense-filter="to" type="date" value="${projectExpenseFilters.to}" />
            <select data-project-expense-filter="category"><option value="">${t("expenseType")}</option>${categories.map((category) => `<option value="${escapeHtml(category)}" ${projectExpenseFilters.category === category ? "selected" : ""}>${escapeHtml(category)}</option>`).join("")}</select>
            <select data-project-expense-filter="paymentMethod"><option value="">${t("allPaymentMethods")}</option>${["Cash", "Bank transfer", "Cheque", "Card", "Other"].map((method) => `<option value="${method}" ${projectExpenseFilters.paymentMethod === method ? "selected" : ""}>${escapeHtml(method)}</option>`).join("")}</select>
          </div>
          ${expenses.length ? `<div class="table-wrap"><table><thead><tr><th>${t("date")}</th><th>${t("expenseType")}</th><th>${labelFor("description")}</th><th>${t("amount")}</th><th>${t("paymentMethod")}</th><th>${state.lang === "ar" ? "سجلها" : "Created by"}</th><th>${t("notes")}</th></tr></thead><tbody>${expenses.map((record) => `<tr><td>${escapeHtml(record.date)}</td><td>${escapeHtml(record.category)}</td><td>${escapeHtml(record.description || "-")}</td><td>${money(record.amount)}</td><td>${escapeHtml(record.paymentMethod || "-")}</td><td>${escapeHtml(record.createdBy || "-")}</td><td>${escapeHtml(record.notes || "-")}</td></tr>`).join("")}</tbody></table></div>` : `<p class="muted">${t("noData")}</p>`}
        </section>
        ${renderProjectPlansSection(project)}
        <section class="project-finance-grid">
          <div class="panel">
            <div class="panel-head"><h3>${t("extracts")}</h3></div>
            ${financials.extracts.length ? `<div class="table-wrap"><table><thead><tr><th>${t("extractNumber")}</th><th>${t("extractDate")}</th><th>${t("extractValue")}</th><th>${t("status")}</th></tr></thead><tbody>${financials.extracts.map((record) => `<tr><td>${escapeHtml(record.extractNumber)}</td><td>${escapeHtml(record.extractDate)}</td><td>${money(record.extractValue)}</td><td>${formatCell(record.status)}</td></tr>`).join("")}</tbody></table></div>` : `<p class="muted">${t("noData")}</p>`}
          </div>
          <div class="panel">
            <div class="panel-head"><h3>${t("revenuesList")}</h3></div>
            ${financials.revenues.length ? `<div class="table-wrap"><table><thead><tr><th>${t("extractNumber")}</th><th>${t("entryDate")}</th><th>${t("revenueValue")}</th><th>${t("paymentMethod")}</th></tr></thead><tbody>${financials.revenues.map((record) => `<tr><td>${escapeHtml(record.extractNumber)}</td><td>${escapeHtml(record.date)}</td><td>${money(record.amount)}</td><td>${escapeHtml(record.paymentMethod || "-")}</td></tr>`).join("")}</tbody></table></div>` : `<p class="muted">${t("noData")}</p>`}
          </div>
        </section>
      </section>
    </div>
  `;
}

function renderSiteReportView() {
  const report = state.data.siteReports.find((item) => item.id === modal.reportId && !recordIsDeleted(item));
  if (!report) return "";
  return `
    <div class="modal">
      <section class="modal-card site-report-view">
        <div class="modal-head">
          <div><h2>${escapeHtml(report.title)}</h2><p class="muted">${escapeHtml(report.project || "-")} · ${escapeHtml(report.date || "-")}</p></div>
          <button type="button" data-close-modal>×</button>
        </div>
        <div class="toolbar">
          <button data-site-report-pdf="${report.id}">${t("printPdf")}</button>
          <button data-site-report-whatsapp="${report.id}">${t("shareWhatsApp")}</button>
          ${canPerform("siteReports", "edit") ? `<button data-edit-site-report="${report.id}">${t("edit")}</button>` : ""}
        </div>
        <section class="report-details-grid">
          <div><span>${t("date")}</span><strong>${escapeHtml(report.date || "-")}</strong></div>
          <div><span>${t("project")}</span><strong>${escapeHtml(report.project || "-")}</strong></div>
          <div><span>${t("reportTitle")}</span><strong>${escapeHtml(report.title || "-")}</strong></div>
          <div><span>${t("createdAt")}</span><strong>${formatDateTime(report.createdAt)}</strong></div>
          <div class="report-detail-full"><span>${t("reportDescription")}</span><p>${escapeHtml(report.description || "-")}</p></div>
          <div class="report-detail-full"><span>${t("notes")}</span><p>${escapeHtml(report.notes || "-")}</p></div>
        </section>
        <section class="report-gallery">
          ${(report.images || []).map((image, index) => `<button type="button" data-open-report-image="${report.id}" data-image-index="${index}"><img src="${escapeHtml(image.dataUrl || image)}" alt="${escapeHtml(report.title)} ${index + 1}" /></button>`).join("") || `<p class="muted">${t("noData")}</p>`}
        </section>
      </section>
    </div>
  `;
}

function renderReportImageView() {
  const report = state.data.siteReports.find((item) => item.id === modal.reportId);
  const image = report?.images?.[modal.imageIndex];
  if (!image) return "";
  return `<div class="modal image-lightbox"><section><button type="button" data-close-modal>×</button><img src="${escapeHtml(image.dataUrl || image)}" alt="${escapeHtml(report.title)}" /></section></div>`;
}

function renderExpenseInvoiceView() {
  const image = modal.invoiceImage;
  const source = image?.dataUrl || image?.url || image;
  if (!source) return "";
  const title = image?.name || (state.lang === "ar" ? "صورة الفاتورة" : "Invoice image");
  return `
    <div class="modal image-lightbox invoice-lightbox">
      <section>
        <div class="invoice-lightbox-head">
          <strong>${escapeHtml(title)}</strong>
          <button type="button" data-close-modal aria-label="${state.lang === "ar" ? "إغلاق" : "Close"}">×</button>
        </div>
        <button type="button" class="invoice-zoom-stage ${modal.zoomed ? "is-zoomed" : ""}" data-toggle-invoice-zoom title="${state.lang === "ar" ? "اضغط للتكبير أو التصغير" : "Click to zoom in or out"}">
          <img src="${escapeHtml(source)}" alt="${escapeHtml(title)}" />
        </button>
      </section>
    </div>
  `;
}

function renderDocumentView() {
  const record = state.data.documents.find((item) => item.id === modal.documentId && !recordIsDeleted(item));
  if (!record) return "";
  const kind = documentKind(record);
  const source = record.fileUrl || record.fileData;
  return `
    <div class="modal document-view-modal">
      <section class="modal-card">
        <div class="modal-head">
          <div><h2>${escapeHtml(record.title || record.fileName)}</h2><p class="muted">${escapeHtml(record.fileName || "")} · ${formatFileSize(record.fileSize)}</p></div>
          <button type="button" data-close-modal>×</button>
        </div>
        <div class="document-preview">
          ${kind === "pdf" && source
            ? `<iframe src="${escapeHtml(source)}" title="${escapeHtml(record.title)}"></iframe>`
            : kind === "image" && source
              ? `<button type="button" class="document-image-stage ${modal.zoomed ? "is-zoomed" : ""}" data-toggle-document-zoom><img src="${escapeHtml(source)}" alt="${escapeHtml(record.title)}" /></button>`
              : `<div class="document-file-summary"><strong>${escapeHtml(record.fileName || record.title)}</strong><span>${escapeHtml(record.type || kind)}</span><span>${formatFileSize(record.fileSize)}</span></div>`}
        </div>
        <div class="actions">
          <button class="primary" data-download-document="${record.id}">${state.lang === "ar" ? "تحميل الملف" : "Download file"}</button>
          <button data-close-modal>${t("cancel")}</button>
        </div>
      </section>
    </div>
  `;
}

function renderProjectPlanView() {
  const record = state.data.projectPlans.find((item) => item.id === modal.planId && !recordIsDeleted(item));
  if (!record || record.projectId !== modal.projectId) return "";
  const kind = documentKind(record);
  const source = record.fileUrl || record.fileData;
  return `
    <div class="modal document-view-modal">
      <section class="modal-card">
        <div class="modal-head">
          <div><h2>${escapeHtml(record.title || record.fileName)}</h2><p class="muted">${escapeHtml(record.fileName || "")} · ${formatFileSize(record.fileSize)}</p></div>
          <button type="button" data-close-modal>×</button>
        </div>
        <div class="document-preview">
          ${!source
            ? `<div class="document-file-summary"><strong>${state.lang === "ar" ? "ملف المخطط غير متاح" : "Plan file is unavailable"}</strong></div>`
            : kind === "pdf"
              ? `<iframe src="${escapeHtml(source)}" title="${escapeHtml(record.title || record.fileName)}"></iframe>`
              : kind === "image"
                ? `<button type="button" class="document-image-stage ${modal.zoomed ? "is-zoomed" : ""}" data-toggle-project-plan-zoom><img src="${escapeHtml(source)}" alt="${escapeHtml(record.title || record.fileName)}" /></button>`
                : `<div class="document-file-summary"><strong>${escapeHtml(record.fileName || record.title)}</strong><span>${escapeHtml(record.type || kind)}</span><span>${formatFileSize(record.fileSize)}</span><small>${state.lang === "ar" ? "استخدم زر التحميل لفتح الملف في البرنامج المناسب." : "Use Download to open this file in the appropriate app."}</small></div>`}
        </div>
        <div class="actions">
          ${source ? `<button class="primary" data-download-project-plan="${record.id}">${state.lang === "ar" ? "تحميل الملف" : "Download file"}</button>` : ""}
          <button data-close-modal>${state.lang === "ar" ? "رجوع لملف المشروع" : "Back to project"}</button>
        </div>
      </section>
    </div>
  `;
}

function renderEmployeeDocumentView() {
  const record = state.data.employeeDocuments.find((item) => item.id === modal.documentId && !recordIsDeleted(item));
  if (!record) return "";
  const kind = documentKind(record);
  const source = record.attachment || record.fileUrl || record.fileData;
  const employee = employeeById(record.employeeId);
  return `
    <div class="modal document-view-modal">
      <section class="modal-card">
        <div class="modal-head">
          <div>
            <h2>${escapeHtml(record.title || record.fileName || (state.lang === "ar" ? "مستند الموظف" : "Employee document"))}</h2>
            <p class="muted">${escapeHtml(employee?.name || "-")} · ${escapeHtml(record.documentType || "-")} · ${formatFileSize(record.fileSize)}</p>
          </div>
          <button type="button" data-close-modal>×</button>
        </div>
        <div class="document-preview">
          ${!source
            ? `<div class="document-file-summary"><strong>${state.lang === "ar" ? "ملف المستند غير متاح" : "Document file is unavailable"}</strong></div>`
            : kind === "pdf"
              ? `<iframe src="${escapeHtml(source)}" title="${escapeHtml(record.title || record.fileName)}"></iframe>`
              : kind === "image"
                ? `<button type="button" class="document-image-stage ${modal.zoomed ? "is-zoomed" : ""}" data-toggle-employee-document-zoom><img src="${escapeHtml(source)}" alt="${escapeHtml(record.title || record.fileName)}" /></button>`
                : `<div class="document-file-summary"><strong>${escapeHtml(record.fileName || record.title)}</strong><span>${escapeHtml(record.documentType || kind)}</span><span>${formatFileSize(record.fileSize)}</span><small>${state.lang === "ar" ? "استخدم زر التحميل لفتح ملفات Word أو Excel." : "Use Download to open Word or Excel files."}</small></div>`}
        </div>
        <div class="actions">
          ${source ? `<button class="primary" data-download-employee-document="${record.id}">${state.lang === "ar" ? "تحميل الملف" : "Download file"}</button>` : ""}
          <button data-close-modal>${state.lang === "ar" ? "رجوع لملف الموظف" : "Back to employee"}</button>
        </div>
      </section>
    </div>
  `;
}

function renderSurveyAttachmentView() {
  const record = state.data[modal.collection]?.find((item) => item.id === modal.recordId && !recordIsDeleted(item));
  if (!record) return "";
  const kind = documentKind(record);
  const source = record.attachment || record.fileUrl;
  return `<div class="modal document-view-modal"><section class="modal-card"><div class="modal-head"><div><h2>${state.lang === "ar" ? "مرفق الحصر" : "Survey attachment"} - ${escapeHtml(record.surveyNumber)}</h2><p class="muted">${escapeHtml(record.fileName || "")} · ${formatFileSize(record.fileSize)}</p></div><button data-close-modal>×</button></div><div class="document-preview">${kind === "pdf" && source ? `<iframe src="${escapeHtml(source)}" title="${escapeHtml(record.fileName)}"></iframe>` : kind === "image" && source ? `<button class="document-image-stage ${modal.zoomed ? "is-zoomed" : ""}" data-toggle-survey-attachment-zoom><img src="${escapeHtml(source)}" alt="${escapeHtml(record.fileName)}" /></button>` : `<div class="document-file-summary"><strong>${escapeHtml(record.fileName || "Attachment")}</strong><span>${state.lang === "ar" ? "استخدم زر التحميل لفتح الملف في البرنامج المناسب." : "Download the file to open it in the appropriate application."}</span></div>`}</div><div class="actions"><button class="primary" data-download-survey-attachment="${modal.collection}" data-id="${record.id}">${state.lang === "ar" ? "تحميل الملف" : "Download file"}</button><button data-close-modal>${t("cancel")}</button></div></section></div>`;
}

function dailyReportWhatsAppText(reportId) {
  const report = state.data.siteReports.find((item) => item.id === reportId);
  if (!report) return "";
  return [
    `${t("date")}: ${report.date || "-"}`,
    `${t("project")}: ${report.project || "-"}`,
    `${t("reportTitle")}: ${report.title || "-"}`,
    `${t("reportDescription")}: ${report.description || "-"}`,
    `${t("notes")}: ${report.notes || "-"}`,
    `${t("imageCount")}: ${(report.images || []).length}`
  ].join("\n");
}

function projectExpenseReportRows(projectId) {
  return filteredProjectExpenses(projectFinancials(projectId).expenses);
}

function exportRowsCsv(fileName, headers, rows) {
  const csv = [headers, ...rows].map((row) => row.map((value) => JSON.stringify(value ?? "")).join(",")).join("\n");
  const blob = new Blob([`\uFEFF${csv}`], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = fileName;
  link.click();
  URL.revokeObjectURL(url);
}

function projectExpenseWhatsAppText(projectId) {
  const project = projectById(projectId);
  const rows = projectExpenseReportRows(projectId);
  const total = rows.reduce((sum, record) => sum + Number(record.amount || 0), 0);
  return [
    `${t("project")}: ${project?.name || "-"}`,
    `${t("reportPeriod")}: ${projectExpenseFilters.from || "-"} - ${projectExpenseFilters.to || "-"}`,
    `${state.lang === "ar" ? "عدد العمليات" : "Transactions"}: ${rows.length}`,
    `${t("totalProjectExpenses")}: ${money(total)}`,
    "",
    ...rows.map((record) => `${record.date} | ${record.description || record.category} | ${money(record.amount)}`),
    "",
    `${state.lang === "ar" ? "إجمالي المصروفات الكلي" : "Grand total"}: ${money(total)}`
  ].join("\n");
}

function contractorRecords(collection, contractorId) {
  return tenantRecords(collection)
    .filter((record) => record.contractorId === contractorId)
    .sort((a, b) => String(b.date || b.createdAt || "").localeCompare(String(a.date || a.createdAt || "")));
}

function contractorSummary(contractorId) {
  const works = contractorRecords("contractorWorks", contractorId);
  const surveys = tenantRecords("contractorSurveys")
    .filter((record) => record.contractorId === contractorId)
    .sort((a, b) => String(b.surveyDate || b.createdAt || "").localeCompare(String(a.surveyDate || a.createdAt || "")));
  const payments = contractorRecords("contractorPayments", contractorId);
  const deductions = contractorRecords("contractorDeductions", contractorId);
  const totalWorks = works.reduce((sum, record) => sum + Number(record.total || 0), 0);
  const totalPayments = payments.reduce((sum, record) => sum + Number(record.amount || 0), 0);
  const totalDeductions = deductions.reduce((sum, record) => sum + Number(record.amount || 0), 0);
  return {
    works,
    surveys,
    payments,
    deductions,
    contracts: contractorRecords("contractorContracts", contractorId),
    totalWorks,
    totalSurveyValue: surveys.reduce((sum, record) => sum + Number(record.total || 0), 0),
    includedSurveyValue: surveys.filter((record) => record.includeInWorks === true).reduce((sum, record) => sum + Number(record.total || 0), 0),
    totalPayments,
    totalDeductions,
    netDue: totalWorks - totalPayments - totalDeductions
  };
}

function contractorReportText(contractorId) {
  const contractor = state.data.partners.find((item) => item.id === contractorId);
  const summary = contractorSummary(contractorId);
  return [
    `${t("contractorName")}: ${contractor?.name || "-"}`,
    `${t("contractorPhone")}: ${contractor?.phone || "-"}`,
    `${t("specialty")}: ${contractor?.specialty || "-"}`,
    `${state.lang === "ar" ? "المشروع" : "Project"}: ${contractor?.project || "-"}`,
    "",
    `${t("totalWorks")}: ${money(summary.totalWorks)}`,
    `${state.lang === "ar" ? "إجمالي الحصر" : "Total surveys"}: ${money(summary.totalSurveyValue)}`,
    `${state.lang === "ar" ? "الحصر المحتسب ضمن الأعمال" : "Surveys included in works"}: ${money(summary.includedSurveyValue)}`,
    `${t("totalPayments")}: ${money(summary.totalPayments)}`,
    `${t("totalDeductions")}: ${money(summary.totalDeductions)}`,
    `${t("netContractorDue")}: ${money(summary.netDue)}`,
    "",
    ...(summary.surveys.length
      ? [
          state.lang === "ar" ? "حصر المقاول:" : "Contractor surveys:",
          ...summary.surveys.map((record) => `${record.surveyDate} | ${record.surveyNumber} | ${record.itemName} | ${money(record.total)} | ${record.includeInWorks ? (state.lang === "ar" ? "محتسب" : "Included") : (state.lang === "ar" ? "حصر فقط" : "Survey only")}`),
          ""
        ]
      : []),
    ...summary.works.map((record) => `${record.date} | ${record.project} | ${record.description} | ${money(record.total)}`)
  ].join("\n");
}

function exportContractorReport(contractorId) {
  downloadExcelReport(contractorExcelReport(contractorId));
}

function filterContractorWorks(records) {
  const query = contractorFilters.search.trim().toLowerCase();
  return records.filter((record) => {
    if (contractorFilters.from && record.date < contractorFilters.from) return false;
    if (contractorFilters.to && record.date > contractorFilters.to) return false;
    if (contractorFilters.project && record.project !== contractorFilters.project) return false;
    if (contractorFilters.billingType && record.billingType !== contractorFilters.billingType) return false;
    if (query && !`${record.project} ${record.description} ${record.notes}`.toLowerCase().includes(query)) return false;
    return true;
  });
}

function filterContractorPayments(records) {
  const query = contractorFilters.search.trim().toLowerCase();
  if (!query) return records;
  return records.filter((record) => `${record.paymentMethod} ${record.receiptNumber} ${record.notes}`.toLowerCase().includes(query));
}

function contractorActionButtons(collection, record, contractorId) {
  const editButton = canPerform("partners", "edit")
    ? `<button data-edit-contractor-record="${collection}" data-id="${record.id}" data-contractor-id="${contractorId}">${t("edit")}</button>`
    : "";
  const deleteButton = canDeleteModule("partners")
    ? `<button class="danger" data-delete-contractor-record="${collection}" data-id="${record.id}" data-contractor-id="${contractorId}">${t("delete")}</button>`
    : "";
  return `<div class="row-actions">${editButton}${deleteButton}</div>`;
}

function renderContractorProfile() {
  const contractor = state.data.partners.find((item) => item.id === modal.contractorId);
  if (!contractor) return "";
  const summary = contractorSummary(contractor.id);
  const works = filterContractorWorks(summary.works);
  const payments = filterContractorPayments(summary.payments);
  const projects = [...new Set([
    ...summary.works.map((record) => record.project),
    ...summary.surveys.map((record) => projectById(record.projectId)?.name || record.project)
  ].filter(Boolean))];
  return `
    <div class="modal">
      <section class="modal-card contractor-profile">
        <div class="modal-head">
          <div>
            <h2>${t("contractorProfile")} - ${escapeHtml(contractor.name)}</h2>
            <p class="muted">${escapeHtml(contractor.specialty || "-")} · ${escapeHtml(contractor.project || "-")}</p>
          </div>
          <button type="button" data-close-modal>×</button>
        </div>
        <div class="toolbar contractor-report-actions">
          <button data-contractor-pdf="${contractor.id}">${t("printPdf")}</button>
          <button data-contractor-excel="${contractor.id}">${t("export")} Excel</button>
          <button data-contractor-whatsapp="${contractor.id}">${t("shareWhatsApp")}</button>
        </div>
        <section class="contractor-data-grid">
          <div><span>${t("contractorName")}</span><strong>${escapeHtml(contractor.name)}</strong></div>
          <div><span>${t("contractorPhone")}</span><strong>${escapeHtml(contractor.phone || "-")}</strong></div>
          <div><span>${t("specialty")}</span><strong>${escapeHtml(contractor.specialty || "-")}</strong></div>
          <div><span>${state.lang === "ar" ? "المشروع المرتبط" : "Linked project"}</span><strong>${escapeHtml(contractor.project || "-")}</strong></div>
          <div><span>${t("relationshipStart")}</span><strong>${escapeHtml(contractor.relationshipStart || "-")}</strong></div>
          <div><span>${t("notes")}</span><strong>${escapeHtml(contractor.notes || "-")}</strong></div>
        </section>
        ${renderMetrics([
          [t("totalWorks"), money(summary.totalWorks)],
          [state.lang === "ar" ? "إجمالي الحصر" : "Total surveys", money(summary.totalSurveyValue)],
          [state.lang === "ar" ? "الحصر المحتسب ضمن الأعمال" : "Surveys included in works", money(summary.includedSurveyValue)],
          [t("totalPayments"), money(summary.totalPayments)],
          [t("totalDeductions"), money(summary.totalDeductions)],
          [t("netContractorDue"), money(summary.netDue)]
        ])}
        <section class="panel contractor-section">
          <div class="panel-head"><h3>${t("contractSection")}</h3>${canPerform("partners", "add") ? `<button class="primary" data-contractor-entry="contractorContracts" data-contractor-id="${contractor.id}">${t("addContract")}</button>` : ""}</div>
          ${summary.contracts.length ? `<div class="table-wrap"><table><thead><tr><th>${t("contractNumber")}</th><th>${t("contractDate")}</th><th>${t("contractDescription")}</th><th>${t("contractValue")}</th><th>${t("contractFile")}</th><th>${t("notes")}</th><th>${t("actions")}</th></tr></thead><tbody>${summary.contracts.map((record) => `<tr><td>${escapeHtml(record.contractNumber)}</td><td>${escapeHtml(record.date)}</td><td>${escapeHtml(record.description)}</td><td>${money(record.value)}</td><td>${record.file ? `<a href="${escapeHtml(record.file)}" target="_blank" rel="noopener">${state.lang === "ar" ? "فتح الملف" : "Open file"}</a>` : "-"}</td><td>${escapeHtml(record.notes || "-")}</td><td>${contractorActionButtons("contractorContracts", record, contractor.id)}</td></tr>`).join("")}</tbody></table></div>` : `<p class="muted">${t("noData")}</p>`}
        </section>
        <section class="panel contractor-section">
          <div class="panel-head"><div><h3>${state.lang === "ar" ? "حصر المقاول" : "Contractor surveys"}</h3><p class="muted">${state.lang === "ar" ? "يمكن الاحتفاظ بالحصر للمتابعة فقط أو احتسابه ضمن الأعمال والمستحقات." : "Keep a survey for tracking only or include it in works and dues."}</p></div>${canPerform("quantitySurvey", "add") ? `<button class="primary" data-contractor-survey-add="${contractor.id}">${state.lang === "ar" ? "إضافة حصر للمقاول" : "Add contractor survey"}</button>` : ""}</div>
          ${summary.surveys.length ? `<div class="table-wrap"><table><thead><tr><th>${state.lang === "ar" ? "رقم الحصر" : "Survey no."}</th><th>${t("date")}</th><th>${t("project")}</th><th>${state.lang === "ar" ? "البند" : "Item"}</th><th>${state.lang === "ar" ? "الوحدة" : "Unit"}</th><th>${t("quantity")}</th><th>${t("total")}</th><th>${state.lang === "ar" ? "طريقة الاحتساب" : "Accounting mode"}</th><th>${t("actions")}</th></tr></thead><tbody>${summary.surveys.map((record) => `<tr><td><strong>${escapeHtml(record.surveyNumber || "-")}</strong></td><td>${escapeHtml(record.surveyDate || "-")}</td><td>${escapeHtml(projectById(record.projectId)?.name || record.project || "-")}</td><td>${escapeHtml(record.itemName || "-")}</td><td>${surveyUnitText(record.unit)}</td><td>${Number(record.quantity || 0).toFixed(2)}</td><td><strong>${money(record.total)}</strong></td><td><span class="badge ${record.includeInWorks ? "success" : ""}">${record.includeInWorks ? (state.lang === "ar" ? "محتسب ضمن الأعمال" : "Included in works") : (state.lang === "ar" ? "حصر فقط" : "Survey only")}</span></td><td><div class="row-actions">${record.attachment ? `<button data-view-survey-attachment="contractorSurveys" data-id="${record.id}">${state.lang === "ar" ? "المرفق" : "Attachment"}</button>` : ""}${canPerform("quantitySurvey", "edit") ? `<button data-toggle-contractor-survey-work="${record.id}" data-contractor-id="${contractor.id}">${record.includeInWorks ? (state.lang === "ar" ? "إلغاء من الأعمال" : "Exclude from works") : (state.lang === "ar" ? "احتساب ضمن الأعمال" : "Include in works")}</button><button data-edit-contractor-survey="${record.id}" data-contractor-id="${contractor.id}">${t("edit")}</button>` : ""}${canPerform("quantitySurvey", "delete") ? `<button class="danger" data-delete-contractor-survey="${record.id}" data-contractor-id="${contractor.id}">${t("delete")}</button>` : ""}</div></td></tr>`).join("")}</tbody></table></div>` : `<p class="muted">${t("noData")}</p>`}
        </section>
        <section class="panel contractor-section">
          <div class="panel-head"><h3>${t("completedWorks")}</h3>${canPerform("partners", "add") ? `<button class="primary" data-contractor-entry="contractorWorks" data-contractor-id="${contractor.id}">${t("addWork")}</button>` : ""}</div>
          <div class="contractor-filters">
            <input data-contractor-filter="search" placeholder="${t("search")}" value="${escapeHtml(contractorFilters.search)}" />
            <input data-contractor-filter="from" type="date" value="${contractorFilters.from}" title="${t("filterFrom")}" />
            <input data-contractor-filter="to" type="date" value="${contractorFilters.to}" title="${t("filterTo")}" />
            <select data-contractor-filter="project"><option value="">${t("allProjects")}</option>${projects.map((project) => `<option value="${escapeHtml(project)}" ${contractorFilters.project === project ? "selected" : ""}>${escapeHtml(project)}</option>`).join("")}</select>
            <select data-contractor-filter="billingType"><option value="">${t("allWorkTypes")}</option><option value="meter" ${contractorFilters.billingType === "meter" ? "selected" : ""}>${t("meter")}</option><option value="lumpSum" ${contractorFilters.billingType === "lumpSum" ? "selected" : ""}>${t("lumpSum")}</option></select>
          </div>
          ${works.length ? `<div class="table-wrap"><table><thead><tr><th>${t("date")}</th><th>${t("project")}</th><th>${t("workDescription")}</th><th>${t("billingType")}</th><th>${t("quantity")}</th><th>${t("unitPrice")}</th><th>${t("total")}</th><th>${t("notes")}</th><th>${t("actions")}</th></tr></thead><tbody>${works.map((record) => `<tr><td>${escapeHtml(record.date)}</td><td>${escapeHtml(record.project)}</td><td>${escapeHtml(record.description)}${record.sourceSurveyId ? `<small class="table-subtitle">${state.lang === "ar" ? "مرتبط بالحصر" : "Linked survey"} ${escapeHtml(record.sourceSurveyNumber || "")}</small>` : ""}</td><td>${t(record.billingType)}</td><td>${money(record.quantity)}</td><td>${money(record.unitPrice)}</td><td><strong>${money(record.total)}</strong></td><td>${escapeHtml(record.notes || "-")}</td><td>${record.sourceSurveyId ? `<span class="badge">${state.lang === "ar" ? "يُدار من الحصر" : "Managed by survey"}</span>` : contractorActionButtons("contractorWorks", record, contractor.id)}</td></tr>`).join("")}</tbody></table></div>` : `<p class="muted">${t("noData")}</p>`}
        </section>
        <section class="contractor-finance-grid">
          <div class="panel contractor-section">
            <div class="panel-head"><h3>${t("contractorPayments")}</h3>${canPerform("partners", "add") ? `<button class="primary" data-contractor-entry="contractorPayments" data-contractor-id="${contractor.id}">${t("addPayment")}</button>` : ""}</div>
            ${payments.length ? `<div class="table-wrap"><table><thead><tr><th>${t("paymentDate")}</th><th>${t("amount")}</th><th>${t("paymentMethod")}</th><th>${t("receiptNumber")}</th><th>${t("notes")}</th><th>${t("actions")}</th></tr></thead><tbody>${payments.map((record) => `<tr><td>${escapeHtml(record.date)}</td><td>${money(record.amount)}</td><td>${escapeHtml(record.paymentMethod)}</td><td>${escapeHtml(record.receiptNumber || "-")}</td><td>${escapeHtml(record.notes || "-")}</td><td>${contractorActionButtons("contractorPayments", record, contractor.id)}</td></tr>`).join("")}</tbody></table></div>` : `<p class="muted">${t("noData")}</p>`}
          </div>
          <div class="panel contractor-section">
            <div class="panel-head"><h3>${t("contractorDeductions")}</h3>${canPerform("partners", "add") ? `<button class="primary" data-contractor-entry="contractorDeductions" data-contractor-id="${contractor.id}">${t("addContractorDeduction")}</button>` : ""}</div>
            ${summary.deductions.length ? `<div class="table-wrap"><table><thead><tr><th>${t("deductionDate")}</th><th>${t("deductionReason")}</th><th>${t("amount")}</th><th>${t("notes")}</th><th>${t("actions")}</th></tr></thead><tbody>${summary.deductions.map((record) => `<tr><td>${escapeHtml(record.date)}</td><td>${escapeHtml(record.reason)}</td><td>${money(record.amount)}</td><td>${escapeHtml(record.notes || "-")}</td><td>${contractorActionButtons("contractorDeductions", record, contractor.id)}</td></tr>`).join("")}</tbody></table></div>` : `<p class="muted">${t("noData")}</p>`}
          </div>
        </section>
      </section>
    </div>
  `;
}

function renderModal() {
  if (modal.type === "security") return renderSecurityModal(modal.action);
  if (modal.type === "backupImport") return renderBackupImportModal();
  if (modal.type === "backupImportReport") return renderBackupImportReport();
  if (modal.type === "companyUser") return renderCompanyUserModal();
  if (modal.type === "approvalDetails") return renderApprovalDetails();
  if (modal.type === "aiApproval") return renderAiApprovalModal();
  if (modal.type === "aiReport") return renderAiReportModal();
  if (modal.type === "employeeProfile") return renderEmployeeProfile();
  if (modal.type === "fixedAssetProfile") return renderFixedAssetProfile();
  if (modal.type === "salarySlip") return renderSalarySlip(modal.employeeId);
  if (modal.type === "contractorProfile") return renderContractorProfile();
  if (modal.type === "projectProfile") return renderProjectProfile();
  if (modal.type === "siteReportView") return renderSiteReportView();
  if (modal.type === "reportImage") return renderReportImageView();
  if (modal.type === "invoiceImage") return renderExpenseInvoiceView();
  if (modal.type === "documentView") return renderDocumentView();
  if (modal.type === "projectPlanView") return renderProjectPlanView();
  if (modal.type === "employeeDocumentView") return renderEmployeeDocumentView();
  if (modal.type === "surveyAttachmentView") return renderSurveyAttachmentView();
  if (modal.type === "attendanceMonth") return renderAttendanceMonthModal();
  if (modal.type === "quotationReview") return renderQuotationReviewModal();
  const schema = schemas[modal.collection];
  const record = modal.record || {};
  const moduleTitle = moduleDefs.find((def) => def.collection === modal.collection)?.titleKey;
  const contractorTitle = {
    contractorContracts: t("contractSection"),
    contractorWorks: t("completedWorks"),
    contractorPayments: t("contractorPayments"),
    contractorDeductions: t("contractorDeductions")
  }[modal.collection];
  const projectTitle = {
    projectPlans: state.lang === "ar" ? "مخططات المشروع" : "Project plans"
  }[modal.collection];
  const collectionTitle = moduleTitle
    ? t(moduleTitle)
    : contractorTitle
      ? contractorTitle
      : projectTitle
        ? projectTitle
    : modal.collection === "deductions"
      ? t("administrativeDeductions")
        : modal.collection === "bonuses"
          ? t("bonuses")
          : modal.collection === "overtime"
            ? t("overtime")
        : modal.collection === "custodyAccounts"
          ? t("custody")
          : modal.collection;
  return `
    <div class="modal">
      <form class="modal-card" id="record-form">
        <div class="modal-head">
          <h2>${modal.mode === "edit" ? t("edit") : t("add")} - ${collectionTitle}</h2>
          <button type="button" data-close-modal>×</button>
        </div>
        <div class="form-grid">
          ${schema.map(([field, fallback, type, options]) => renderField(field, fallback, type, options, record[field])).join("")}
        </div>
        <div class="actions" style="margin-top:14px">
          <button class="primary" type="button" data-save-record>${t("save")}</button>
          <button type="button" data-close-modal>${t("cancel")}</button>
        </div>
      </form>
    </div>
  `;
}

function renderBackupImportModal() {
  const force = modal.force === true;
  return `
    <div class="modal">
      <section class="modal-card backup-import-modal">
        <div class="modal-head">
          <div>
            <h2>${force
              ? (state.lang === "ar" ? "استيراد إجباري للنسخة الاحتياطية" : "Force backup import")
              : (state.lang === "ar" ? "استيراد النسخة الاحتياطية" : "Import backup")}</h2>
            <p class="muted">${escapeHtml(modal.file?.name || "")}</p>
          </div>
          <button type="button" data-close-modal>×</button>
        </div>
        <div class="backup-import-options">
          <label class="backup-option">
            <input type="radio" name="backupImportMode" value="merge" checked />
            <span>
              <strong>${state.lang === "ar" ? "دمج البيانات" : "Merge data"}</strong>
              <small>${state.lang === "ar" ? "إضافة السجلات الجديدة وتحديث المكرر مع الاحتفاظ بالبيانات الحالية." : "Add new records and update duplicates while retaining current data."}</small>
            </span>
          </label>
          <label class="backup-option">
            <input type="radio" name="backupImportMode" value="replace" />
            <span>
              <strong>${state.lang === "ar" ? "استبدال بيانات الشركة" : "Replace company data"}</strong>
              <small>${state.lang === "ar" ? "استبدال بيانات الشركة المفتوحة بمحتوى النسخة مع الحفاظ على حساب الدخول." : "Replace the open company's data while preserving the login account."}</small>
            </span>
          </label>
        </div>
        ${force ? `<p class="import-warning">${state.lang === "ar" ? "سيتم تجاوز الاختلافات البسيطة وتحويل القوائم القديمة قدر الإمكان." : "Minor differences will be bypassed and legacy lists converted where possible."}</p>` : ""}
        <div class="actions">
          <button class="primary" type="button" data-run-backup-import>
            ${force
              ? (state.lang === "ar" ? "بدء الاستيراد الإجباري" : "Start force import")
              : (state.lang === "ar" ? "بدء الاستيراد" : "Start import")}
          </button>
          <button type="button" data-close-modal>${t("cancel")}</button>
        </div>
      </section>
    </div>
  `;
}

function renderBackupImportReport() {
  const report = modal.report || {};
  const failed = report.failed === true;
  return `
    <div class="modal">
      <section class="modal-card backup-report-modal">
        <div class="modal-head">
          <div>
            <h2>${failed
              ? (state.lang === "ar" ? "تعذر إكمال الاستيراد" : "Import could not be completed")
              : (state.lang === "ar" ? "تم استيراد النسخة الاحتياطية بنجاح" : "Backup imported successfully")}</h2>
            <p class="muted">${report.force
              ? (state.lang === "ar" ? "استيراد إجباري" : "Force import")
              : report.mode === "merge"
                ? (state.lang === "ar" ? "وضع الدمج" : "Merge mode")
                : (state.lang === "ar" ? "وضع الاستبدال" : "Replace mode")}</p>
          </div>
          <button type="button" data-close-modal>×</button>
        </div>
        ${failed ? `<div class="import-error"><strong>${state.lang === "ar" ? "سبب الخطأ" : "Error reason"}</strong><p>${escapeHtml(report.error || "-")}</p></div>` : `
          <div class="import-report-grid">
            <article><span>${state.lang === "ar" ? "الموظفون" : "Employees"}</span><strong>${Number(report.employees || 0)}</strong></article>
            <article><span>${state.lang === "ar" ? "المشاريع" : "Projects"}</span><strong>${Number(report.projects || 0)}</strong></article>
            <article><span>${state.lang === "ar" ? "المصروفات" : "Expenses"}</span><strong>${Number(report.expenses || 0)}</strong></article>
            <article><span>${state.lang === "ar" ? "المقاولون" : "Contractors"}</span><strong>${Number(report.contractors || 0)}</strong></article>
            <article><span>${state.lang === "ar" ? "السجلات المتخطاة" : "Skipped records"}</span><strong>${Number(report.skipped || 0)}</strong></article>
          </div>
        `}
        ${report.warnings?.length ? `
          <div class="import-warnings">
            <strong>${state.lang === "ar" ? "ملاحظات الاستيراد" : "Import notes"}</strong>
            <ul>${report.warnings.slice(0, 12).map((warning) => `<li>${escapeHtml(warning)}</li>`).join("")}</ul>
          </div>
        ` : ""}
        <div class="actions"><button class="primary" type="button" data-close-modal>${state.lang === "ar" ? "تم" : "Done"}</button></div>
      </section>
    </div>
  `;
}

function renderAiApprovalModal() {
  return `
    <div class="modal">
      <section class="modal-card">
        <div class="modal-head">
          <h2>${state.lang === "ar" ? "تأكيد العملية" : "Confirm action"}</h2>
          <button type="button" data-close-modal>×</button>
        </div>
        <p>${escapeHtml(modal.summary || "")}</p>
        <div class="actions">
          <button class="primary" type="button" data-ai-approval="approve">${state.lang === "ar" ? "موافقة وتنفيذ" : "Approve and run"}</button>
          <button type="button" data-ai-approval="reject">${state.lang === "ar" ? "رفض" : "Reject"}</button>
        </div>
      </section>
    </div>
  `;
}

function renderAiReportModal() {
  const rows = Array.isArray(modal.action?.payload?.rows) ? modal.action.payload.rows : [];
  return `
    <div class="modal">
      <section class="modal-card">
        <div class="modal-head">
          <h2>${escapeHtml(modal.action?.payload?.title || t("reports"))}</h2>
          <button type="button" data-close-modal>×</button>
        </div>
        <pre class="ai-report-preview">${escapeHtml(JSON.stringify(rows, null, 2))}</pre>
        <div class="actions"><button type="button" data-print-ai-report>${t("printPdf")}</button></div>
      </section>
    </div>
  `;
}

function renderSecurityModal(action) {
  const isReset = action === "factory-reset";
  const isDeletePassword = action === "change-delete-password";
  const title = isReset ? t("factoryReset") : isDeletePassword ? t("changeDeletePassword") : t("changeLoginPassword");
  return `
    <div class="modal">
      <form class="modal-card security-modal" id="security-form" data-security-form="${action}">
        <div class="modal-head">
          <h2>${title}</h2>
          <button type="button" data-close-modal>×</button>
        </div>
        <div class="form-grid">
          ${isReset ? `
            <div class="field field-full"><label>${t("password")}</label><input name="password" type="password" autocomplete="current-password" required /></div>
          ` : `
            <div class="field field-full"><label>${isDeletePassword ? t("oldPassword") : t("currentPassword")}</label><input name="${isDeletePassword ? "oldPassword" : "currentPassword"}" type="password" autocomplete="current-password" required /></div>
            <div class="field"><label>${t("newPassword")}</label><input name="newPassword" type="password" minlength="8" ${isDeletePassword ? 'inputmode="numeric" pattern="[0-9]{8,}"' : ""} autocomplete="new-password" required /></div>
            <div class="field"><label>${t("confirmPassword")}</label><input name="confirmPassword" type="password" minlength="8" ${isDeletePassword ? 'inputmode="numeric" pattern="[0-9]{8,}"' : ""} autocomplete="new-password" required /></div>
          `}
        </div>
        <div class="actions security-modal-actions">
          <button class="${isReset ? "danger destructive-button" : "primary"}" type="submit">${isReset ? t("factoryReset") : t("save")}</button>
          <button type="button" data-close-modal>${t("cancel")}</button>
        </div>
      </form>
    </div>
  `;
}

function monthNames() {
  if (state.lang === "ar") return ["يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو", "يوليو", "أغسطس", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر"];
  return ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
}

function attendanceStatusText(status) {
  const labels = {
    Present: state.lang === "ar" ? "حاضر" : "Present",
    Absent: state.lang === "ar" ? "غائب" : "Absent",
    Leave: state.lang === "ar" ? "إجازة" : "Leave",
    HalfDay: state.lang === "ar" ? "نصف يوم" : "Half day",
    Late: state.lang === "ar" ? "تأخير" : "Late",
    Unrecorded: state.lang === "ar" ? "غير محدد" : "Unrecorded"
  };
  return labels[status] || labels.Unrecorded;
}

function attendanceStatusShort(status) {
  const labels = {
    Present: state.lang === "ar" ? "ح" : "P",
    Absent: state.lang === "ar" ? "غ" : "A",
    Leave: state.lang === "ar" ? "إ" : "L",
    HalfDay: state.lang === "ar" ? "ن" : "H",
    Late: state.lang === "ar" ? "ت" : "T",
    Unrecorded: "·"
  };
  return labels[status] || "·";
}

function daysInMonth(year, monthIndex) {
  return new Date(year, monthIndex + 1, 0).getDate();
}

function buildAnnualAttendance(employee, year = new Date().getFullYear()) {
  const records = recordsForEmployee("attendance", employee.id);
  const recordMap = new Map(records.map((record) => [record.date, record.status]));
  return monthNames().map((name, monthIndex) => {
    const days = Array.from({ length: daysInMonth(year, monthIndex) }, (_, index) => {
      const day = index + 1;
      const date = `${year}-${String(monthIndex + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
      return { day, date, status: recordMap.get(date) || "Unrecorded" };
    });
    return { name, monthIndex, days };
  });
}

function employeeFinancials(employee) {
  const payroll = tenantRecords("payroll").filter((item) => item.employeeId === employee.id);
  const advances = recordsForEmployee("advances", employee.id);
  const deductions = recordsForEmployee("deductions", employee.id);
  const bonuses = recordsForEmployee("bonuses", employee.id);
  const overtime = recordsForEmployee("overtime", employee.id);
  const custody = outstandingCustodyForEmployee(employee.id);
  const custodyTransactions = tenantRecords("custodyTransactions").filter((item) =>
    item.employeeId === employee.id && !recordIsDeleted(item)
  );
  const documents = recordsForEmployee("employeeDocuments", employee.id);
  const performance = recordsForEmployee("employeePerformance", employee.id).sort((a, b) => String(b.month).localeCompare(String(a.month)));
  const violations = recordsForEmployee("employeeViolations", employee.id).sort((a, b) => String(b.date).localeCompare(String(a.date)));
  const current = payrollForEmployee(employee);
  return {
    advances,
    deductions,
    bonuses,
    overtime,
    custodyAccounts: custody.accounts,
    custodyTransactions,
    documents,
    performance,
    violations,
    unsettledCustody: current.unsettledCustody,
    advancesTotal: advances.reduce((sum, item) => sum + Number(item.amount || 0), 0),
    deductionsTotal: deductions.reduce((sum, item) => sum + Number(item.amount || 0), 0),
    bonusesTotal: bonuses.reduce((sum, item) => sum + Number(item.amount || 0), 0),
    overtimeTotal: overtime.reduce((sum, item) => sum + Number(item.amount || 0), 0),
    netSalary: current.netSalary,
    payrollCount: payroll.length,
    current
  };
}

function employeeAttendanceStats(employee) {
  const months = buildAnnualAttendance(employee);
  const allDays = months.flatMap((month) => month.days);
  return {
    months,
    present: allDays.filter((day) => day.status === "Present").length,
    absent: allDays.filter((day) => day.status === "Absent").length,
    leave: allDays.filter((day) => day.status === "Leave").length,
    halfDay: allDays.filter((day) => day.status === "HalfDay").length,
    late: allDays.filter((day) => day.status === "Late").length
  };
}

function monthlyAttendanceData(employee, year, monthIndex) {
  const month = `${year}-${String(monthIndex + 1).padStart(2, "0")}`;
  const days = buildAnnualAttendance(employee, year)[monthIndex].days;
  const stats = {
    present: days.filter((day) => day.status === "Present").length,
    absent: days.filter((day) => day.status === "Absent").length,
    leave: days.filter((day) => day.status === "Leave").length,
    halfDay: days.filter((day) => day.status === "HalfDay").length,
    late: days.filter((day) => day.status === "Late").length
  };
  const summary = payrollForEmployee(employee, month);
  const payrollRecord = summary.payrollRecord;
  const overtimeRecords = recordsForEmployee("overtime", employee.id, month);
  const recordedHours = overtimeRecords.reduce((sum, item) => sum + Number(item.hours || 0), 0);
  const overtimeHours = Number(payrollRecord?.overtimeHours ?? recordedHours ?? 0);
  const inferredRate = overtimeRecords.find((item) => Number(item.hourlyRate || 0))?.hourlyRate || 0;
  const overtimeRate = Number(payrollRecord?.overtimeRate ?? inferredRate);
  const overtimeTotal = overtimeHours && overtimeRate
    ? overtimeHours * overtimeRate
    : summary.overtime;
  const baseSalary = Number(payrollRecord?.baseSalary ?? employee.salary ?? 0);
  const salaryDays = 30;
  const paidAttendanceDays = stats.present + stats.late + (stats.halfDay * 0.5);
  const dayRate = baseSalary / salaryDays;
  const earnedSalary = dayRate * paidAttendanceDays;
  const absenceDeduction = Math.max(0, baseSalary - earnedSalary);
  const custodyOutstandingBalance = payrollCustodyDeduction(payrollRecord, employee.id);
  const salaryBeforeCustody = Math.max(
    0,
    earnedSalary - summary.advances - summary.administrativeDeductions + summary.bonuses + overtimeTotal
  );
  const unsettledCustody = Math.min(custodyOutstandingBalance, salaryBeforeCustody);
  const netSalary = Math.max(
    0,
    salaryBeforeCustody - unsettledCustody
  );
  return {
    employee,
    year,
    monthIndex,
    month,
    days,
    stats,
    payrollRecord,
    baseSalary,
    salaryDays,
    paidAttendanceDays,
    dayRate,
    earnedSalary,
    advances: summary.advances,
    deductions: summary.administrativeDeductions,
    bonuses: summary.bonuses,
    overtimeHours,
    overtimeRate,
    overtimeTotal,
    absenceDeduction,
    custodyOutstandingBalance,
    unsettledCustody,
    netSalary
  };
}

function monthlyAttendanceReport(employee, year, monthIndex) {
  const data = monthlyAttendanceData(employee, year, monthIndex);
  return makeReport(
    `${state.lang === "ar" ? "كشف حضور وراتب" : "Attendance and salary"} - ${employee.name} - ${monthNames()[monthIndex]} ${year}`,
    `attendance-${employee.employeeNumber || employee.id}-${data.month}`,
    [
      { key: "date", label: state.lang === "ar" ? "التاريخ" : "Date" },
      { key: "day", label: state.lang === "ar" ? "اليوم" : "Day" },
      { key: "status", label: state.lang === "ar" ? "الحالة" : "Status" }
    ],
    data.days.map((day) => ({
      date: day.date,
      day: new Date(`${day.date}T12:00:00`).toLocaleDateString(state.lang === "ar" ? "ar-EG" : "en-US", { weekday: "long" }),
      status: attendanceStatusText(day.status)
    })),
    [
      [t("baseSalary"), data.baseSalary],
      [state.lang === "ar" ? "قيمة اليوم" : "Daily rate", data.dayRate],
      [state.lang === "ar" ? "أيام الحضور المحتسبة" : "Paid attendance days", data.paidAttendanceDays],
      [state.lang === "ar" ? "الراتب المستحق حسب الحضور" : "Attendance-earned salary", data.earnedSalary],
      [t("advances"), data.advances],
      [t("deductions"), data.deductions],
      [t("bonuses"), data.bonuses],
      [state.lang === "ar" ? "إجمالي الأوفر تايم" : "Overtime total", data.overtimeTotal],
      [t("absenceDeduction"), data.absenceDeduction],
      [state.lang === "ar" ? "عهدة لم يتم تصفيتها" : "Unsettled custody", data.unsettledCustody],
      [t("netSalary"), data.netSalary]
    ]
  );
}

async function saveMonthlyPayroll(employeeId, year, monthIndex, form) {
  if (!canPerform("payroll", "edit") && !canPerform("payroll", "add")) {
    showToast(t("unauthorized"));
    return;
  }
  const employee = employeeById(employeeId);
  if (!employee) return;
  const month = `${year}-${String(monthIndex + 1).padStart(2, "0")}`;
  const values = Object.fromEntries(new FormData(form).entries());
  const now = new Date().toISOString();
  let record = tenantRecords("payroll").find((item) => item.employeeId === employeeId && item.month === month);
  if (!record) {
    record = {
      id: `${tenantId()}_salary_${employeeId}_${month}`,
      companyId: tenantId(),
      tenantId: tenantId(),
      employeeId,
      employeeName: employee.name,
      month,
      status: "pending",
      createdAt: now,
      createdBy: sessionUserId()
    };
    state.data.payroll.unshift(record);
  }
  record.baseSalary = Number(values.baseSalary || employee.salary || 0);
  record.overtimeHours = Number(values.overtimeHours || 0);
  record.overtimeRate = Number(values.overtimeRate || 0);
  record.updatedAt = now;
  record.updatedBy = sessionUserId();
  const calculated = monthlyAttendanceData(employee, year, monthIndex);
  record.absenceDeduction = calculated.absenceDeduction;
  record.custodyDeduction = calculated.unsettledCustody;
  record.netSalary = calculated.netSalary;
  audit("updated", "payroll", record);
  persist();
  try {
    if (window.constructoCloud?.enabled) {
      await constructoCloud.saveCompanyRecord(tenantId(), "payroll", record);
    }
    showToast(state.lang === "ar" ? "تم حفظ بيانات الشهر" : "Monthly data saved");
  } catch (error) {
    console.error("[Payroll] Monthly payroll sync failed.", error);
    showToast(error.message);
  }
  render();
}

function renderAttendanceMonthModal() {
  const employee = employeeById(modal.employeeId);
  if (!employee) return "";
  const data = monthlyAttendanceData(employee, modal.year, modal.monthIndex);
  const selectedDate = modal.selectedDate || "";
  const selectedDay = data.days.find((day) => day.date === selectedDate);
  const canEditAttendance = canPerform("dailyAttendance", "edit") || canPerform("dailyAttendance", "add");
  return `
    <div class="modal">
      <section class="modal-card attendance-month-modal">
        <div class="modal-head">
          <div><h2>${escapeHtml(employee.name)} · ${monthNames()[modal.monthIndex]} ${modal.year}</h2><p class="muted">${state.lang === "ar" ? "الحضور اليومي والراتب الشهري مرتبطان تلقائياً." : "Daily attendance and monthly payroll are synchronized automatically."}</p></div>
          <button type="button" data-close-modal>×</button>
        </div>
        <section class="attendance-month-stats">
          <article class="present"><span>${t("presentDays")}</span><strong>${data.stats.present}</strong></article>
          <article class="absent"><span>${t("absentDays")}</span><strong>${data.stats.absent}</strong></article>
          <article class="leave"><span>${t("leaveDays")}</span><strong>${data.stats.leave}</strong></article>
          <article class="late"><span>${state.lang === "ar" ? "أيام التأخير" : "Late days"}</span><strong>${data.stats.late}</strong></article>
          <article class="halfday"><span>${state.lang === "ar" ? "نصف يوم" : "Half days"}</span><strong>${data.stats.halfDay}</strong></article>
        </section>
        <section class="monthly-attendance-workspace">
          <div class="panel attendance-month-calendar">
            <div class="panel-head"><h3>${state.lang === "ar" ? "أيام الشهر" : "Month days"}</h3><span class="muted">${data.days.length} ${state.lang === "ar" ? "يوم" : "days"}</span></div>
            <div class="month-day-grid">
              ${data.days.map((day) => `<button type="button" class="month-day-button ${day.status.toLowerCase()} ${selectedDate === day.date ? "is-selected" : ""}" data-attendance-day="${day.date}" title="${attendanceStatusText(day.status)}"><small>${day.day}</small><strong>${attendanceStatusShort(day.status)}</strong></button>`).join("")}
            </div>
            ${selectedDay ? `<div class="day-status-picker"><div><strong>${selectedDay.date}</strong><span>${attendanceStatusText(selectedDay.status)}</span></div><div class="attendance-options">${["Present", "Absent", "Leave", "HalfDay", "Late", "Unrecorded"].map((status) => `<button type="button" class="${status.toLowerCase()} ${selectedDay.status === status ? "selected" : ""}" data-month-attendance="${employee.id}" data-date="${selectedDay.date}" data-status="${status}" ${canEditAttendance ? "" : "disabled"}>${attendanceStatusText(status)}</button>`).join("")}</div></div>` : `<p class="month-day-hint">${state.lang === "ar" ? "اضغط على أي يوم لاختيار حالته." : "Select any day to set its status."}</p>`}
          </div>
          <form class="panel monthly-payroll-form" id="monthly-payroll-form">
            <div class="panel-head"><h3>${state.lang === "ar" ? "بيانات الراتب الشهري" : "Monthly payroll data"}</h3></div>
            <div class="monthly-payroll-grid">
              <label><span>${t("baseSalary")}</span><input name="baseSalary" type="number" min="0" step="0.01" value="${data.baseSalary}" /></label>
              <label><span>${t("advances")}</span><input name="advancesValue" value="${data.advances.toFixed(2)}" readonly /></label>
              <label><span>${t("deductions")}</span><input name="deductionsValue" value="${data.deductions.toFixed(2)}" readonly /></label>
              <label><span>${t("bonuses")}</span><input name="bonusesValue" value="${data.bonuses.toFixed(2)}" readonly /></label>
              <label><span>${state.lang === "ar" ? "ساعات الأوفر تايم" : "Overtime hours"}</span><input name="overtimeHours" type="number" min="0" step="0.25" value="${data.overtimeHours}" /></label>
              <label><span>${state.lang === "ar" ? "سعر ساعة الأوفر تايم" : "Overtime hourly rate"}</span><input name="overtimeRate" type="number" min="0" step="0.01" value="${data.overtimeRate}" /></label>
              <div><span>${state.lang === "ar" ? "إجمالي الأوفر تايم" : "Overtime total"}</span><strong data-month-overtime-total>${money(data.overtimeTotal)}</strong></div>
              <div><span>${state.lang === "ar" ? "قيمة اليوم" : "Daily rate"}</span><strong data-month-day-rate>${money(data.dayRate)}</strong></div>
              <div><span>${state.lang === "ar" ? "أيام الحضور المحتسبة" : "Paid attendance days"}</span><strong data-month-paid-days>${data.paidAttendanceDays}</strong></div>
              <div><span>${state.lang === "ar" ? "الراتب المستحق حسب الحضور" : "Attendance-earned salary"}</span><strong class="positive" data-month-earned-salary>${money(data.earnedSalary)}</strong></div>
              <div><span>${t("absenceDeduction")}</span><strong class="negative" data-month-absence-deduction>${money(data.absenceDeduction)}</strong></div>
              <div><span>${state.lang === "ar" ? "عهدة لم يتم تصفيتها" : "Unsettled custody"}</span><strong class="negative" data-month-custody-deduction>${money(data.unsettledCustody)}</strong></div>
              <div class="monthly-net-salary"><span>${t("netSalary")}</span><strong data-month-net-salary>${money(data.netSalary)}</strong></div>
            </div>
            <div class="row-actions monthly-payroll-actions">
              <button type="button" class="primary" data-save-month-payroll="${employee.id}" data-year="${modal.year}" data-month-index="${modal.monthIndex}">${state.lang === "ar" ? "حفظ بيانات الشهر" : "Save monthly data"}</button>
              <button type="button" data-month-attendance-pdf>${t("printPdf")}</button>
              <button type="button" data-month-attendance-excel>${t("export")} Excel</button>
              <button type="button" data-month-attendance-print>${state.lang === "ar" ? "طباعة كشف راتب الشهر" : "Print monthly salary slip"}</button>
            </div>
          </form>
        </section>
      </section>
    </div>
  `;
}

function renderEmployeeProfile() {
  const employee = modal.record;
  const stats = employeeAttendanceStats(employee);
  const financials = employeeFinancials(employee);
  return `
    <div class="modal">
      <section class="modal-card employee-profile">
        <div class="modal-head">
          <div class="employee-profile-head">
            <span class="employee-avatar large">${employee.imageUrl ? `<img src="${escapeHtml(employee.imageUrl)}" alt="" />` : escapeHtml(employee.name.slice(0, 1))}</span>
            <div>
              <h2>${escapeHtml(employee.name)}</h2>
              <p class="muted">${escapeHtml(employee.employeeNumber)} · ${escapeHtml(employee.jobTitle)} · ${escapeHtml(employee.project || "-")}</p>
            </div>
          </div>
          <button type="button" data-close-modal>×</button>
        </div>
        <div class="toolbar profile-actions">
          ${canPerform("employees", "edit") ? `<button data-edit-residency="${employee.id}">${t("editResidency")}</button>` : ""}
          ${canPerform("advances", "add") ? `<button class="primary" data-employee-entry="advances" data-employee-id="${employee.id}">${t("addAdvance")}</button>` : ""}
          ${canPerform("payroll", "add") ? `<button data-employee-entry="deductions" data-employee-id="${employee.id}">${t("addDeduction")}</button><button data-employee-entry="bonuses" data-employee-id="${employee.id}">${t("addBonus")}</button>` : ""}
          ${canPerform("payroll", "add") ? `<button data-employee-entry="overtime" data-employee-id="${employee.id}">${t("addOvertime")}</button>` : ""}
          ${canExportModule("payroll", "pdf") ? `<button data-slip="${employee.id}">${t("printPdf")}</button>` : ""}
        </div>
        <section class="metrics">
          <article class="metric"><span>${t("presentDays")}</span><strong>${stats.present}</strong></article>
          <article class="metric"><span>${t("absentDays")}</span><strong>${stats.absent}</strong></article>
          <article class="metric"><span>${t("advancesTotal")}</span><strong>${money(financials.advancesTotal)}</strong></article>
          <article class="metric"><span>${t("deductionsTotal")}</span><strong>${money(financials.deductionsTotal)}</strong></article>
        </section>
        <section class="panel profile-panel residency-panel">
          <div class="panel-head">
            <h3>${t("residencyData")}</h3>
            ${canDeleteModule("employees") && (employee.residencyStartDate || employee.residencyEndDate || employee.residencyNotes) ? `<button class="danger" data-clear-residency="${employee.id}">${t("clearResidency")}</button>` : ""}
          </div>
          <div class="residency-details-grid">
            <div><span>${t("residencyStartDate")}</span><strong>${escapeHtml(employee.residencyStartDate || "-")}</strong></div>
            <div><span>${t("residencyEndDate")}</span><strong>${escapeHtml(employee.residencyEndDate || "-")}</strong></div>
            <div class="residency-notes"><span>${t("residencyNotes")}</span><strong>${escapeHtml(employee.residencyNotes || "-")}</strong></div>
          </div>
        </section>
        <section class="panel profile-panel employee-personal-data">
          <div class="panel-head"><h3>${state.lang === "ar" ? "البيانات الشخصية" : "Personal data"}</h3></div>
          <div class="residency-details-grid">
            <div><span>${state.lang === "ar" ? "القسم" : "Department"}</span><strong>${escapeHtml(employee.department || "-")}</strong></div>
            <div><span>${state.lang === "ar" ? "الجنسية" : "Nationality"}</span><strong>${escapeHtml(employee.nationality || "-")}</strong></div>
            <div><span>${state.lang === "ar" ? "البريد الإلكتروني" : "Email"}</span><strong>${escapeHtml(employee.email || "-")}</strong></div>
            <div><span>${state.lang === "ar" ? "رقم الجوال" : "Phone"}</span><strong>${escapeHtml(employee.phone || "-")}</strong></div>
          </div>
        </section>
        <section class="profile-layout">
          <div class="panel profile-panel">
            <div class="panel-head"><h3>${t("annualAttendance")}</h3></div>
            <div class="attendance-year">
              ${stats.months.map((month) => `
                <article class="month-card">
                  <div class="month-head">
                    <strong>${month.name}</strong>
                    <span class="muted">${month.days.filter((day) => day.status === "Present").length}/${month.days.filter((day) => day.status !== "Unrecorded").length || 0}</span>
                  </div>
                  <div class="day-grid">
                    ${month.days.map((day) => `<span class="day-cell ${day.status.toLowerCase()}" title="${day.day} - ${attendanceStatusText(day.status)}">${attendanceStatusShort(day.status)}</span>`).join("")}
                  </div>
                  <button type="button" class="view-month-button" data-attendance-month="${month.monthIndex}" data-employee-id="${employee.id}" data-year="${new Date().getFullYear()}">${state.lang === "ar" ? "عرض الشهر" : "View month"}</button>
                </article>
              `).join("")}
            </div>
          </div>
          <aside class="panel profile-panel">
            <div class="panel-head"><h3>${t("salarySummary")}</h3></div>
            <div class="side-grid">
              <div class="insight"><strong>${t("netSalary")}</strong><p class="muted">${money(financials.netSalary)}</p></div>
              <div class="insight"><strong>${t("baseSalary")}</strong><p class="muted">${money(employee.salary)}</p></div>
              <div class="insight"><strong>${t("leaveDays")}</strong><p class="muted">${stats.leave}</p></div>
              <div class="insight"><strong>${t("absenceDeduction")}</strong><p class="muted">${money(financials.current.absenceDeduction)}</p></div>
              <div class="insight"><strong>${state.lang === "ar" ? "عهدة لم يتم تصفيتها" : "Unsettled custody"}</strong><p class="muted">${money(financials.unsettledCustody)}</p></div>
              <div class="insight"><strong>${t("bonuses")}</strong><p class="muted">${money(financials.bonusesTotal)}</p></div>
              <div class="insight"><strong>${t("overtimeTotal")}</strong><p class="muted">${money(financials.overtimeTotal)}</p></div>
            </div>
          </aside>
        </section>
        <section class="panel profile-panel employee-chart-panel">
          <div class="panel-head"><h3>${t("monthlySummary")}</h3></div>
          <div class="employee-month-chart">
            ${stats.months.map((month) => {
              const recorded = month.days.filter((day) => day.status !== "Unrecorded").length;
              const present = month.days.filter((day) => day.status === "Present").length;
              const height = recorded ? Math.max(8, Math.round((present / recorded) * 100)) : 4;
              return `<div class="month-bar-wrap"><div class="month-bar" style="height:${height}%"></div><small>${month.name.slice(0, 3)}</small></div>`;
            }).join("")}
          </div>
        </section>
        <section class="profile-records">
          ${renderEmployeeCustodySection(financials)}
          ${renderEmployeeDocumentsSection(employee, financials.documents)}
          ${renderEmployeePerformanceSection(employee, financials.performance)}
          ${renderEmployeeViolationsSection(employee, financials.violations)}
          ${renderEmployeeRecordSection("advances", t("advances"), financials.advances)}
          ${renderEmployeeRecordSection("deductions", t("administrativeDeductions"), financials.deductions)}
          ${renderEmployeeRecordSection("bonuses", t("bonuses"), financials.bonuses)}
          ${renderOvertimeSection(financials.overtime)}
        </section>
      </section>
    </div>
  `;
}

function renderFixedAssetProfile() {
  const asset = state.data.fixedAssets.find((item) => item.id === modal.assetId);
  if (!asset) return "";
  const licenseDays = asset.assetType === "car" ? daysUntil(asset.licenseExpiryDate) : null;
  return `
    <div class="modal">
      <section class="modal-card fixed-asset-profile">
        <div class="modal-head">
          <div>
            <h2>${escapeHtml(asset.assetName)}</h2>
            <p class="muted">${escapeHtml(asset.assetCode || "-")} · ${t(asset.assetType)} · ${formatCell(asset.status)}</p>
          </div>
          <button type="button" data-close-modal>×</button>
        </div>
        <div class="toolbar profile-actions">
          ${canPerform("fixedAssets", "edit") ? `<button class="primary" data-edit-fixed-asset="${asset.id}">${t("edit")}</button>` : ""}${canDeleteModule("fixedAssets") ? `<button class="danger" data-archive-fixed-asset="${asset.id}">${t("archive")}</button>` : ""}
        </div>
        <section class="asset-detail-grid">
          <div><span>${t("assetType")}</span><strong>${t(asset.assetType)}</strong></div>
          <div><span>${t("assetCode")}</span><strong>${escapeHtml(asset.assetCode || "-")}</strong></div>
          <div><span>${t("purchaseDate")}</span><strong>${escapeHtml(asset.purchaseDate || "-")}</strong></div>
          <div><span>${t("purchaseValue")}</span><strong>${money(asset.purchaseValue)}</strong></div>
          <div><span>${t("status")}</span><strong>${formatCell(asset.status)}</strong></div>
          <div><span>${t("assetAttachment")}</span><strong>${asset.attachment ? `<a href="${escapeHtml(asset.attachment)}" target="_blank" rel="noopener">${state.lang === "ar" ? "فتح المرفق" : "Open attachment"}</a>` : "-"}</strong></div>
          <div class="asset-detail-full"><span>${t("notes")}</span><strong>${escapeHtml(asset.notes || "-")}</strong></div>
        </section>
        ${asset.assetType === "car" ? `
          <section class="panel asset-vehicle-panel">
            <div class="panel-head">
              <h3>${t("vehicleLicense")}</h3>
              ${licenseDays !== null && licenseDays <= 30 ? `<span class="badge ${licenseDays < 0 ? "danger" : "warning"}">${licenseDays < 0 ? t("expired") : alertRemainingText(licenseDays)}</span>` : ""}
            </div>
            <div class="asset-detail-grid">
              <div><span>${t("plateNumber")}</span><strong>${escapeHtml(asset.plateNumber || "-")}</strong></div>
              <div><span>${t("vehicleType")}</span><strong>${escapeHtml(asset.vehicleType || "-")}</strong></div>
              <div><span>${t("vehicleModel")}</span><strong>${escapeHtml(asset.vehicleModel || "-")}</strong></div>
              <div><span>${t("licenseExpiryDate")}</span><strong>${escapeHtml(asset.licenseExpiryDate || "-")}</strong></div>
              <div><span>${t("insuranceDate")}</span><strong>${escapeHtml(asset.insuranceDate || "-")}</strong></div>
              <div><span>${t("inspectionDate")}</span><strong>${escapeHtml(asset.inspectionDate || "-")}</strong></div>
            </div>
          </section>
        ` : ""}
      </section>
    </div>
  `;
}

function renderOvertimeSection(records) {
  return `
    <div class="panel profile-panel">
      <div class="panel-head"><h3>${t("overtime")}</h3><span class="badge">${records.length}</span></div>
      ${records.length ? `<div class="compact-records">${records.slice(0, 8).map((record) => `<div class="compact-record overtime-record"><span>${escapeHtml(record.date || "-")}</span><strong>${record.hours} × ${money(record.hourlyRate)} = ${money(record.amount)}</strong><span class="muted">${escapeHtml(record.notes || "-")}</span></div>`).join("")}</div>` : `<p class="muted">${t("noData")}</p>`}
    </div>
  `;
}

function renderEmployeeRecordSection(collection, title, records) {
  return `
    <div class="panel profile-panel">
      <div class="panel-head"><h3>${title}</h3><span class="badge">${records.length}</span></div>
      ${records.length ? `<div class="compact-records">${records.slice(0, 8).map((record) => `<div class="compact-record"><span>${escapeHtml(record.date || "-")}</span><strong>${money(record.amount)}</strong><span class="muted">${escapeHtml(record.reason || "-")}</span></div>`).join("")}</div>` : `<p class="muted">${t("noData")}</p>`}
    </div>
  `;
}

function renderEmployeeDocumentsSection(employee, records) {
  return `<div class="panel profile-panel"><div class="panel-head"><h3>${state.lang === "ar" ? "مستندات الموظف" : "Employee documents"}</h3>${canPerform("employees", "add") ? `<button data-employee-entry="employeeDocuments" data-employee-id="${employee.id}">${state.lang === "ar" ? "إضافة مستند" : "Add document"}</button>` : ""}</div>${records.length ? `<div class="compact-records">${records.map((record) => {
    const days = daysUntil(record.expiryDate);
    return `<div class="compact-record"><span>${escapeHtml(record.documentType || "-")}</span><strong>${escapeHtml(record.title || "-")}</strong><span class="${days !== null && days <= 30 ? "negative" : "muted"}">${escapeHtml(record.expiryDate || "-")}${days !== null ? ` · ${alertRemainingText(days)}` : ""}</span>${record.attachment || record.fileUrl || record.fileData ? `<div class="row-actions"><button data-view-employee-document="${record.id}">${state.lang === "ar" ? "عرض" : "View"}</button><button data-download-employee-document="${record.id}">${state.lang === "ar" ? "تحميل" : "Download"}</button></div>` : `<span class="negative">${state.lang === "ar" ? "الملف غير متاح" : "File unavailable"}</span>`}</div>`;
  }).join("")}</div>` : `<p class="muted">${t("noData")}</p>`}</div>`;
}

function renderEmployeePerformanceSection(employee, records) {
  return `<div class="panel profile-panel"><div class="panel-head"><h3>${state.lang === "ar" ? "تقييم الأداء" : "Performance reviews"}</h3>${canPerform("employees", "add") ? `<button data-employee-entry="employeePerformance" data-employee-id="${employee.id}">${state.lang === "ar" ? "تقييم جديد" : "New review"}</button>` : ""}</div>${records.length ? `<div class="performance-list">${records.map((record) => `<div class="performance-row"><span>${escapeHtml(record.month)}</span><div class="performance-track"><i style="width:${Math.min(100, Number(record.totalScore || 0))}%"></i></div><strong>${Number(record.totalScore || 0).toFixed(1)}% · ${escapeHtml(record.rating || performanceRating(record.totalScore))}</strong></div>`).join("")}</div>` : `<p class="muted">${t("noData")}</p>`}</div>`;
}

function renderEmployeeViolationsSection(employee, records) {
  return `<div class="panel profile-panel"><div class="panel-head"><h3>${state.lang === "ar" ? "المخالفات والإنذارات" : "Violations and warnings"}</h3>${canPerform("employees", "add") ? `<button class="danger" data-employee-entry="employeeViolations" data-employee-id="${employee.id}">${state.lang === "ar" ? "تسجيل مخالفة" : "Add violation"}</button>` : ""}</div>${records.length ? `<div class="compact-records">${records.map((record) => `<div class="compact-record"><span>${escapeHtml(record.date || "-")}</span><strong>${escapeHtml(record.violationType || "-")}</strong><span class="muted">${escapeHtml(record.warningLevel || "-")} · ${escapeHtml(record.penalty || "-")}</span></div>`).join("")}</div>` : `<p class="muted">${t("noData")}</p>`}</div>`;
}

function renderEmployeeCustodySection(financials) {
  return `
    <div class="panel profile-panel">
      <div class="panel-head">
        <h3>${state.lang === "ar" ? "عهدة لم يتم تصفيتها" : "Unsettled custody"}</h3>
        <span class="badge">${money(financials.unsettledCustody)}</span>
      </div>
      ${financials.custodyAccounts.length ? `
        <div class="compact-records">
          ${financials.custodyAccounts.map((account) => `
            <div class="compact-record">
              <span>${escapeHtml(account.updatedAt?.slice(0, 10) || account.createdAt?.slice(0, 10) || "-")}</span>
              <strong>${money(account.balance)}</strong>
              <span class="muted">${state.lang === "ar" ? "الرصيد المتبقي من العهدة وسيخصم عند دفع الراتب" : "Outstanding custody balance; deducted when salary is paid"}</span>
            </div>
          `).join("")}
        </div>
      ` : `<p class="muted">${state.lang === "ar" ? "لا توجد عهدة غير مصفاة" : "No unsettled custody"}</p>`}
    </div>
  `;
}

function renderSalarySlip(employeeId) {
  const employee = employeeById(employeeId);
  const summary = payrollForEmployee(employee, state.payrollMonth || currentMonthKey());
  return `
    <div class="modal salary-slip-modal">
      <section class="modal-card salary-slip">
        <div class="modal-head">
          <div><h2>CONSTRUCTO AI ERP</h2><p class="muted">${t("payroll")} - ${summary.month}</p></div>
          <button type="button" data-close-modal>×</button>
        </div>
        <div class="salary-slip-employee">
          <div><span class="muted">${t("employeeNumber")}</span><strong>${escapeHtml(employee.employeeNumber)}</strong></div>
          <div><span class="muted">${state.lang === "ar" ? "الموظف" : "Employee"}</span><strong>${escapeHtml(employee.name)}</strong></div>
          <div><span class="muted">${state.lang === "ar" ? "المسمى" : "Job title"}</span><strong>${escapeHtml(employee.jobTitle)}</strong></div>
        </div>
        <div class="salary-lines">
          <div><span>${t("baseSalary")}</span><strong>${money(summary.baseSalary)}</strong></div>
          <div><span>${t("presentDays")}</span><strong>${summary.present}</strong></div>
          <div><span>${t("absentDays")}</span><strong>${summary.absent}</strong></div>
          <div><span>${t("absenceDeduction")}</span><strong>-${money(summary.absenceDeduction)}</strong></div>
          <div><span>${t("advancesTotal")}</span><strong>-${money(summary.advances)}</strong></div>
          <div><span>${t("administrativeDeductions")}</span><strong>-${money(summary.administrativeDeductions)}</strong></div>
          <div><span>${state.lang === "ar" ? "عهدة لم يتم تصفيتها" : "Unsettled custody"}</span><strong>-${money(summary.unsettledCustody)}</strong></div>
          <div><span>${t("bonuses")}</span><strong>+${money(summary.bonuses)}</strong></div>
          <div><span>${t("overtimeTotal")}</span><strong>+${money(summary.overtime)}</strong></div>
          <div class="salary-total"><span>${t("netSalary")}</span><strong>${money(summary.netSalary)}</strong></div>
        </div>
        <div class="actions print-actions">
          <button class="primary" data-print-slip>${t("printPdf")}</button>
          <button data-slip-whatsapp="${employee.id}">${t("shareWhatsApp")}</button>
        </div>
      </section>
    </div>
  `;
}

function renderField(field, fallback, type, options, value = "") {
  let label = labelFor(field) || fallback;
  if (modal.collection === "documents") {
    label = {
      title: state.lang === "ar" ? "اسم المستند" : "Document name",
      type: state.lang === "ar" ? "نوع المستند" : "Document type",
      uploadDate: state.lang === "ar" ? "تاريخ الرفع" : "Upload date",
      notes: t("notes"),
      documentFile: state.lang === "ar" ? "اختيار الملف من الجهاز" : "Choose file"
    }[field] || label;
  }
  if (modal.collection === "projectPlans") {
    label = {
      title: state.lang === "ar" ? "اسم المخطط" : "Plan name",
      type: state.lang === "ar" ? "نوع المخطط" : "Plan type",
      uploadDate: state.lang === "ar" ? "تاريخ الرفع" : "Upload date",
      notes: t("notes"),
      planFile: state.lang === "ar" ? "اختيار ملف المخطط" : "Choose plan file"
    }[field] || label;
  }
  if (modal.collection === "contractorContracts" && field === "description") label = t("contractDescription");
  if (modal.collection === "contractorWorks" && field === "description") label = t("workDescription");
  if (modal.collection === "contractorWorks" && field === "project") label = state.lang === "ar" ? "اسم المشروع" : "Project name";
  const vehicleFields = ["plateNumber", "vehicleType", "vehicleModel", "licenseExpiryDate", "insuranceDate", "inspectionDate"];
  if (modal.collection === "fixedAssets" && vehicleFields.includes(field)) {
    return `<div class="field fixed-asset-car-field" ${modal.record?.assetType === "car" ? "" : "hidden"}><label>${label}</label><input name="${field}" type="${type}" value="${escapeHtml(value)}" /></div>`;
  }
  if (type === "hidden") {
    return `<input name="${field}" type="hidden" value="${escapeHtml(value)}" />`;
  }
  if (type === "checkbox") {
    const checkboxLabel = field === "useCustody"
      ? t("fromCustody")
      : field === "moneyReceived"
        ? t("moneyReceived")
        : field === "includeInWorks"
          ? (state.lang === "ar" ? "احتساب هذا الحصر ضمن أعمال ومستحقات المقاول" : "Include this survey in contractor works and dues")
          : label;
    return `<div class="field field-full checkbox-field"><label><input name="${field}" type="checkbox" value="true" ${value === true || value === "true" ? "checked" : ""} /> ${checkboxLabel}</label></div>`;
  }
  if (type === "projectSelect") {
    const projects = tenantRecords("projects").filter(isProjectOpen);
    return `<div class="field"><label>${label}</label><select name="${field}" required><option value="">-</option>${projects.map((project) => `<option value="${project.id}" ${String(value) === project.id ? "selected" : ""}>${escapeHtml(project.name)}</option>`).join("")}</select></div>`;
  }
  if (type === "custodySelect") {
    const custodies = activeCustodies(value || modal.record?.custodyId);
    return `<div class="field field-full custody-select-field" ${modal.record?.useCustody ? "" : "hidden"}><label>${t("custodyOwner")}</label><select name="${field}"><option value="">-</option>${custodies.map((custody) => {
      const employee = employeeById(custody.employeeId);
      return `<option value="${custody.id}" ${String(value) === custody.id ? "selected" : ""}>${escapeHtml(employee?.name || custody.employeeId)}: ${money(custody.balance)}</option>`;
    }).join("")}</select></div>`;
  }
  if (type === "image") {
    return `<div class="field field-full"><label>${label}</label>${value ? `<img class="employee-image-preview" src="${escapeHtml(value)}" alt="" />` : ""}<input name="${field}" type="file" accept="image/*" /></div>`;
  }
  if (type === "file") {
    const surveyFile = ["companySurveys", "contractorSurveys"].includes(modal.collection);
    const accept = surveyFile
      ? ".pdf,.xls,.xlsx,.doc,.docx,.jpg,.jpeg,.png,.webp,.dwg,.dxf,image/*,application/pdf"
      : "image/*,.pdf,application/pdf";
    return `<div class="field field-full"><label>${label}</label>${value ? `<span class="file-preview-link">${state.lang === "ar" ? "يوجد ملف مرفق حاليًا" : "An attachment is currently saved"}</span>` : ""}<input name="${field}" type="file" accept="${accept}" /></div>`;
  }
  if (type === "multiImage") {
    const images = modal.tempImages || [];
    return `<div class="field field-full"><label>${label}</label><input name="${field}" type="file" accept="image/*" multiple /><div class="image-upload-preview">${images.map((image, index) => `<article><img src="${escapeHtml(image.dataUrl || image)}" alt="" /><button type="button" class="danger" data-remove-report-image="${index}">×</button></article>`).join("")}</div></div>`;
  }
  if (type === "projectPlanFile") {
    const currentFile = modal.tempProjectPlanFile || (modal.record?.fileName ? {
      name: modal.record.fileName,
      size: modal.record.fileSize,
      type: modal.record.fileMime || modal.record.type
    } : null);
    return `
      <div class="field field-full project-plan-file-field">
        <label>${label}</label>
        <input name="projectPlanFileInput" type="file" accept=".pdf,.jpg,.jpeg,.png,.webp,.doc,.docx,.xls,.xlsx,.dwg,.dxf,image/*,application/pdf" />
        <small>${state.lang === "ar" ? "PDF أو صورة أو Word أو Excel أو AutoCAD، بحد أقصى 10MB" : "PDF, image, Word, Excel, or AutoCAD up to 10MB"}</small>
        ${currentFile ? `<div class="document-file-summary compact-file-summary"><strong>${escapeHtml(currentFile.name || label)}</strong><span>${escapeHtml(currentFile.type || "-")}</span><span>${formatFileSize(currentFile.size)}</span></div>` : ""}
      </div>
    `;
  }
  if (type === "invoiceImage") {
    const currentImage = modal.tempInvoiceImage !== undefined
      ? modal.tempInvoiceImage
      : value
        ? {
            dataUrl: value,
            name: modal.record?.invoiceImageName || (state.lang === "ar" ? "صورة الفاتورة" : "Invoice image"),
            type: modal.record?.invoiceImageType || "",
            size: modal.record?.invoiceImageSize || 0
          }
        : null;
    return `
      <div class="field field-full invoice-image-field">
        <label>${label}</label>
        <div class="invoice-upload-control">
          <input id="invoice-image-input" name="invoiceImageFile" type="file" accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp" />
          <small>${state.lang === "ar" ? "JPG أو PNG أو WEBP، بحد أقصى 5MB" : "JPG, PNG, or WEBP, up to 5MB"}</small>
        </div>
        ${currentImage ? `
          <div class="invoice-image-preview">
            <button type="button" class="invoice-preview-open" data-view-temp-invoice>
              <img src="${escapeHtml(currentImage.dataUrl || currentImage.url || currentImage)}" alt="${escapeHtml(currentImage.name || label)}" />
            </button>
            <div>
              <strong>${escapeHtml(currentImage.name || label)}</strong>
              ${currentImage.size ? `<small>${(Number(currentImage.size) / 1024).toFixed(0)} KB</small>` : ""}
              <div class="row-actions">
                <button type="button" data-view-temp-invoice>${state.lang === "ar" ? "معاينة" : "Preview"}</button>
                <button type="button" class="danger" data-remove-invoice-image>${state.lang === "ar" ? "حذف الصورة" : "Remove image"}</button>
              </div>
            </div>
          </div>
        ` : ""}
      </div>
    `;
  }
  if (type === "documentFile") {
    const currentName = modal.tempDocumentFile?.name || modal.record?.fileName || "";
    return `
      <div class="field field-full document-file-field">
        <label>${label}</label>
        <input name="documentFileInput" type="file" accept=".pdf,.jpg,.jpeg,.png,.webp,.doc,.docx,.xls,.xlsx,application/pdf,image/jpeg,image/png,image/webp,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document,application/vnd.ms-excel,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" />
        <small>${state.lang === "ar" ? "الحد الأقصى 10MB. PDF أو صورة أو Word أو Excel" : "Maximum 10MB. PDF, image, Word, or Excel"}</small>
        ${currentName ? `<div class="selected-document-file"><strong>${escapeHtml(currentName)}</strong>${modal.tempDocumentFile?.size ? `<span>${formatFileSize(modal.tempDocumentFile.size)}</span>` : ""}</div>` : ""}
      </div>
    `;
  }
  if (type === "readonly") {
    return `<div class="field"><label>${label}</label><input name="${field}" type="text" value="${escapeHtml(value)}" readonly /></div>`;
  }
  if (type === "employeeSelect") {
    const employees = tenantRecords("employees");
    return `<div class="field"><label>${label}</label><select name="${field}">${employees.map((employee) => `<option value="${employee.id}" ${String(value) === employee.id ? "selected" : ""}>${escapeHtml(employee.employeeNumber)} - ${escapeHtml(employee.name)}</option>`).join("")}</select></div>`;
  }
  if (type === "warehouseSelect") {
    const warehouses = tenantRecords("warehouses");
    return `<div class="field"><label>${label}</label><select name="${field}" required><option value="">-</option>${warehouses.map((warehouse) => `<option value="${warehouse.id}" ${String(value) === warehouse.id ? "selected" : ""}>${escapeHtml(warehouse.name)} · ${escapeHtml(warehouse.code || "-")}</option>`).join("")}</select></div>`;
  }
  if (type === "inventorySelect") {
    const items = tenantRecords("inventory");
    return `<div class="field"><label>${label}</label><select name="${field}" required><option value="">-</option>${items.map((item) => `<option value="${item.id}" ${String(value) === item.id ? "selected" : ""}>${escapeHtml(inventoryItemCode(item))} · ${escapeHtml(item.name)} (${Number(item.quantity || 0)} ${escapeHtml(item.unit || "")})</option>`).join("")}</select></div>`;
  }
  if (type === "contractorSelect") {
    const contractors = tenantRecords("partners").filter((partner) => ["Subcontractor", "subcontractor", "مقاول باطن"].includes(partner.kind));
    return `<div class="field"><label>${label}</label><select name="${field}" required><option value="">-</option>${contractors.map((contractor) => `<option value="${contractor.id}" ${String(value) === contractor.id ? "selected" : ""}>${escapeHtml(contractor.name)}</option>`).join("")}</select></div>`;
  }
  if (type === "select") {
    return `<div class="field"><label>${label}</label><select name="${field}">${options.map((option) => `<option value="${option}" ${String(value) === String(option) ? "selected" : ""}>${t(option) || option}</option>`).join("")}</select></div>`;
  }
  if (type === "textarea") {
    return `<div class="field field-full"><label>${label}</label><textarea name="${field}">${escapeHtml(value)}</textarea></div>`;
  }
  return `<div class="field"><label>${label}</label><input name="${field}" type="${type}" value="${escapeHtml(value)}" /></div>`;
}

function formatCell(value, field = "") {
  if (value === undefined || value === null || value === "") return "-";
  if (field === "employeeId") return escapeHtml(employeeById(value)?.name || value);
  if (typeof value === "number") return money(value);
  if (translations[state.lang][value]) return `<span class="badge ${value === "delayed" || value === "suspended" || value === "overdue" ? "danger" : value === "pending" ? "warning" : ""}">${t(value)}</span>`;
  return escapeHtml(value);
}

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" }[char]));
}

function fileToDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

async function compressReportImage(file) {
  const bitmap = await createImageBitmap(file);
  const maxDimension = 1280;
  const scale = Math.min(1, maxDimension / Math.max(bitmap.width, bitmap.height));
  const width = Math.max(1, Math.round(bitmap.width * scale));
  const height = Math.max(1, Math.round(bitmap.height * scale));
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext("2d");
  context.drawImage(bitmap, 0, 0, width, height);
  bitmap.close?.();
  const blob = await new Promise((resolve, reject) => canvas.toBlob((result) => result ? resolve(result) : reject(new Error(t("imageCompressionFailed"))), "image/jpeg", 0.7));
  return {
    id: crypto.randomUUID(),
    name: file.name,
    type: "image/jpeg",
    size: blob.size,
    dataUrl: await fileToDataUrl(blob)
  };
}

async function compressInvoiceImage(file) {
  const allowedTypes = new Set(["image/jpeg", "image/png", "image/webp"]);
  const extension = String(file?.name || "").split(".").pop()?.toLowerCase();
  if (!(file instanceof File) || !allowedTypes.has(file.type) || !["jpg", "jpeg", "png", "webp"].includes(extension)) {
    throw new Error(state.lang === "ar" ? "يسمح فقط بصور JPG أو PNG أو WEBP" : "Only JPG, PNG, and WEBP images are allowed");
  }
  if (file.size > 5 * 1024 * 1024) {
    throw new Error(state.lang === "ar" ? "حجم صورة الفاتورة أكبر من 5MB" : "The invoice image is larger than 5MB");
  }
  let imageSource;
  let widthSource;
  let heightSource;
  let cleanupSource = () => {};
  if (typeof createImageBitmap === "function") {
    imageSource = await createImageBitmap(file);
    widthSource = imageSource.width;
    heightSource = imageSource.height;
    cleanupSource = () => imageSource.close?.();
  } else {
    const objectUrl = URL.createObjectURL(file);
    imageSource = await new Promise((resolve, reject) => {
      const image = new Image();
      image.onload = () => resolve(image);
      image.onerror = () => reject(new Error(state.lang === "ar" ? "تعذر قراءة صورة الفاتورة" : "Could not read the invoice image"));
      image.src = objectUrl;
    });
    widthSource = imageSource.naturalWidth;
    heightSource = imageSource.naturalHeight;
    cleanupSource = () => URL.revokeObjectURL(objectUrl);
  }
  const maxDimension = 1800;
  const scale = Math.min(1, maxDimension / Math.max(widthSource, heightSource));
  const width = Math.max(1, Math.round(widthSource * scale));
  const height = Math.max(1, Math.round(heightSource * scale));
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext("2d");
  context.drawImage(imageSource, 0, 0, width, height);
  cleanupSource();
  const outputType = file.type === "image/png" ? "image/png" : "image/webp";
  const blob = await new Promise((resolve, reject) => canvas.toBlob(
    (result) => result ? resolve(result) : reject(new Error(state.lang === "ar" ? "تعذر ضغط صورة الفاتورة" : "Could not compress the invoice image")),
    outputType,
    0.82
  ));
  return {
    dataUrl: await fileToDataUrl(blob),
    blob,
    name: file.name,
    type: blob.type || outputType,
    size: blob.size,
    isNew: true
  };
}

function validateDocumentFile(file) {
  const allowedExtensions = ["pdf", "jpg", "jpeg", "png", "webp", "doc", "docx", "xls", "xlsx"];
  const extension = String(file?.name || "").split(".").pop()?.toLowerCase();
  if (!(file instanceof File) || !allowedExtensions.includes(extension)) {
    throw new Error(state.lang === "ar" ? "نوع الملف غير مسموح به" : "This file type is not allowed");
  }
  if (file.size > 10 * 1024 * 1024) {
    throw new Error(state.lang === "ar" ? "حجم المستند أكبر من 10MB" : "The document is larger than 10MB");
  }
  return file;
}

function validateProjectPlanFile(file) {
  const allowedExtensions = ["pdf", "jpg", "jpeg", "png", "webp", "doc", "docx", "xls", "xlsx", "dwg", "dxf"];
  const extension = String(file?.name || "").split(".").pop()?.toLowerCase();
  if (!(file instanceof File) || !allowedExtensions.includes(extension)) {
    throw new Error(state.lang === "ar" ? "نوع ملف المخطط غير مسموح به" : "This plan file type is not allowed");
  }
  if (file.size > 10 * 1024 * 1024) {
    throw new Error(state.lang === "ar" ? "حجم المخطط أكبر من 10MB" : "The plan file is larger than 10MB");
  }
  return file;
}

async function saveDocumentRecord(payload, existingRecord) {
  const file = modal.tempDocumentFile?.file;
  if (!existingRecord && !file) {
    showToast(state.lang === "ar" ? "اختر ملف المستند" : "Choose a document file");
    return false;
  }
  if (!payload.title || !payload.type) {
    showToast(state.lang === "ar" ? "أدخل اسم المستند ونوعه" : "Enter the document name and type");
    return false;
  }
  const id = existingRecord?.id || crypto.randomUUID();
  const record = {
    ...(existingRecord || {}),
    id,
    tenantId: tenantId(),
    companyId: tenantId(),
    title: payload.title.trim(),
    type: payload.type,
    uploadDate: payload.uploadDate || existingRecord?.uploadDate || todayKey(),
    notes: payload.notes || "",
    createdAt: existingRecord?.createdAt || new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    createdBy: existingRecord?.createdBy || sessionUserId()
  };
  let newStoragePath = "";
  try {
    if (file) {
      if (window.constructoCloud?.enabled) {
        const uploaded = await constructoCloud.uploadDocument(tenantId(), id, file);
        record.fileUrl = uploaded.url;
        record.storagePath = uploaded.path;
        record.fileName = uploaded.name;
        record.fileMime = uploaded.type;
        record.fileSize = uploaded.size;
        record.fileData = "";
        newStoragePath = uploaded.path;
      } else {
        record.fileData = await fileToDataUrl(file);
        record.fileUrl = "";
        record.storagePath = "";
        record.fileName = file.name;
        record.fileMime = file.type || "application/octet-stream";
        record.fileSize = file.size;
      }
    }
    stampRecord(record, existingRecord ? "updated" : "created");
    if (window.constructoCloud?.enabled) await constructoCloud.saveCompanyRecord(tenantId(), "documents", record);
    if (existingRecord) {
      const index = state.data.documents.findIndex((item) => item.id === id);
      state.data.documents[index] = record;
      audit("updated", "documents", record, { oldData: existingRecord, newData: record });
      if (file && existingRecord.storagePath && existingRecord.storagePath !== record.storagePath) {
        constructoCloud.deleteStorageFile(existingRecord.storagePath).catch((error) => console.warn("Old document cleanup failed", error));
      }
      showToast(state.lang === "ar" ? "تم تعديل المستند بنجاح" : "Document updated successfully");
    } else {
      state.data.documents.unshift(record);
      audit("created", "documents", record, { oldData: null, newData: record });
      showToast(state.lang === "ar" ? "تم رفع المستند بنجاح" : "Document uploaded successfully");
    }
    return true;
  } catch (error) {
    if (newStoragePath) constructoCloud.deleteStorageFile(newStoragePath).catch(() => {});
    console.error("Document save failed", error);
    showToast(error.message || (state.lang === "ar" ? "فشل رفع المستند" : "Document upload failed"));
    return false;
  }
}

async function saveProjectPlanRecord(payload, existingRecord) {
  const file = modal.tempProjectPlanFile?.file;
  const project = projectById(payload.projectId || existingRecord?.projectId);
  if (!project) {
    showToast(state.lang === "ar" ? "المشروع غير موجود" : "Project was not found");
    return false;
  }
  if (!existingRecord && !file) {
    showToast(state.lang === "ar" ? "اختر ملف المخطط" : "Choose a plan file");
    return false;
  }
  if (!payload.title || !payload.type) {
    showToast(state.lang === "ar" ? "أدخل اسم المخطط ونوعه" : "Enter the plan name and type");
    return false;
  }
  const id = existingRecord?.id || crypto.randomUUID();
  const record = {
    ...(existingRecord || {}),
    id,
    tenantId: tenantId(),
    companyId: tenantId(),
    projectId: project.id,
    projectName: project.name,
    title: payload.title.trim(),
    type: payload.type,
    uploadDate: payload.uploadDate || existingRecord?.uploadDate || todayKey(),
    notes: payload.notes || "",
    createdAt: existingRecord?.createdAt || new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    createdBy: existingRecord?.createdBy || sessionUserId()
  };
  let newStoragePath = "";
  try {
    if (file) {
      if (window.constructoCloud?.enabled && constructoCloud.uploadProjectPlan) {
        const uploaded = await constructoCloud.uploadProjectPlan(tenantId(), id, file);
        record.fileUrl = uploaded.url;
        record.storagePath = uploaded.path;
        record.fileName = uploaded.name;
        record.fileMime = uploaded.type;
        record.fileSize = uploaded.size;
        record.fileData = "";
        newStoragePath = uploaded.path;
      } else {
        record.fileData = await fileToDataUrl(file);
        record.fileUrl = "";
        record.storagePath = "";
        record.fileName = file.name;
        record.fileMime = file.type || "application/octet-stream";
        record.fileSize = file.size;
      }
    }
    stampRecord(record, existingRecord ? "updated" : "created");
    if (window.constructoCloud?.enabled) await constructoCloud.saveCompanyRecord(tenantId(), "projectPlans", record);
    if (existingRecord) {
      const index = state.data.projectPlans.findIndex((item) => item.id === id);
      state.data.projectPlans[index] = record;
      audit("updated", "projectPlans", record, { oldData: existingRecord, newData: record });
      if (file && existingRecord.storagePath && existingRecord.storagePath !== record.storagePath) {
        constructoCloud.deleteStorageFile(existingRecord.storagePath).catch((error) => console.warn("Old project plan cleanup failed", error));
      }
      showToast(state.lang === "ar" ? "تم تعديل المخطط بنجاح" : "Project plan updated successfully");
    } else {
      state.data.projectPlans ||= [];
      state.data.projectPlans.unshift(record);
      audit("created", "projectPlans", record, { oldData: null, newData: record });
      showToast(state.lang === "ar" ? "تم رفع المخطط بنجاح" : "Project plan uploaded successfully");
    }
    return true;
  } catch (error) {
    if (newStoragePath) constructoCloud.deleteStorageFile(newStoragePath).catch(() => {});
    console.error("Project plan save failed", error);
    showToast(error.message || (state.lang === "ar" ? "فشل رفع المخطط" : "Project plan upload failed"));
    return false;
  }
}

function performanceRating(score) {
  if (score >= 90) return state.lang === "ar" ? "ممتاز" : "Excellent";
  if (score >= 80) return state.lang === "ar" ? "جيد جداً" : "Very good";
  if (score >= 70) return state.lang === "ar" ? "جيد" : "Good";
  if (score >= 60) return state.lang === "ar" ? "مقبول" : "Acceptable";
  return state.lang === "ar" ? "يحتاج تحسين" : "Needs improvement";
}

async function saveInventoryOperation(collection, payload) {
  const item = tenantRecords("inventory").find((entry) => entry.id === payload.itemId);
  const warehouse = tenantRecords("warehouses").find((entry) => entry.id === payload.warehouseId);
  const quantity = Number(payload.quantity || 0);
  if (!item || !warehouse || quantity <= 0) {
    showToast(state.lang === "ar" ? "اختر المستودع والصنف وأدخل كمية صحيحة" : "Select a warehouse and item, then enter a valid quantity");
    return false;
  }
  if (item.warehouseId && item.warehouseId !== warehouse.id) {
    showToast(state.lang === "ar" ? "الصنف مرتبط بمستودع مختلف" : "The item belongs to another warehouse");
    return false;
  }
  const previousQuantity = Number(item.quantity || 0);
  const delta = collection === "inventoryReceipts" ? quantity : -quantity;
  if (previousQuantity + delta < 0) {
    showToast(state.lang === "ar" ? "الكمية المتاحة غير كافية للصرف" : "Insufficient stock for this issue");
    return false;
  }
  const record = {
    id: crypto.randomUUID(),
    tenantId: tenantId(),
    companyId: tenantId(),
    ...payload,
    quantity,
    unitPrice: Number(payload.unitPrice || item.purchasePrice || 0),
    total: collection === "inventoryReceipts" ? quantity * Number(payload.unitPrice || item.purchasePrice || 0) : 0,
    itemName: item.name,
    warehouseName: warehouse.name,
    project: projectById(payload.projectId)?.name || "",
    balanceBefore: previousQuantity,
    balanceAfter: previousQuantity + delta,
    createdAt: new Date().toISOString()
  };
  stampRecord(record, "created");
  item.quantity = record.balanceAfter;
  item.warehouseId ||= warehouse.id;
  if (collection === "inventoryReceipts" && record.unitPrice > 0) item.purchasePrice = record.unitPrice;
  item.lastMovementAt = record.date || todayKey();
  stampRecord(item, "updated");
  state.data[collection].unshift(record);
  audit("created", collection, record);
  if (window.constructoCloud?.enabled) {
    await Promise.all([
      constructoCloud.saveCompanyRecord(tenantId(), collection, record),
      constructoCloud.saveCompanyRecord(tenantId(), "inventory", item)
    ]);
  }
  return true;
}

async function saveInventoryCount(payload) {
  const item = tenantRecords("inventory").find((entry) => entry.id === payload.itemId);
  if (!item || !payload.warehouseId) {
    showToast(state.lang === "ar" ? "اختر المستودع والصنف" : "Select a warehouse and item");
    return false;
  }
  const systemQuantity = Number(item.quantity || 0);
  const actualQuantity = Number(payload.actualQuantity || 0);
  const record = {
    id: crypto.randomUUID(),
    tenantId: tenantId(),
    companyId: tenantId(),
    ...payload,
    systemQuantity,
    actualQuantity,
    difference: actualQuantity - systemQuantity,
    createdAt: new Date().toISOString()
  };
  stampRecord(record, "created");
  if (record.status === "approved") {
    item.quantity = actualQuantity;
    item.lastCountAt = record.date || todayKey();
    stampRecord(item, "updated");
  }
  state.data.inventoryCounts.unshift(record);
  audit("created", "inventoryCounts", record);
  if (window.constructoCloud?.enabled) {
    const operations = [constructoCloud.saveCompanyRecord(tenantId(), "inventoryCounts", record)];
    if (record.status === "approved") operations.push(constructoCloud.saveCompanyRecord(tenantId(), "inventory", item));
    await Promise.all(operations);
  }
  return true;
}

async function saveEmployeeDocumentRecord(payload, existingRecord) {
  const file = payload.attachment;
  const hasNewFile = file instanceof File && file.size > 0;
  if (!existingRecord && !hasNewFile) {
    showToast(state.lang === "ar" ? "اختر ملف المستند" : "Choose a document file");
    return false;
  }
  if (hasNewFile && file.size > 10 * 1024 * 1024) {
    showToast(state.lang === "ar" ? "حجم المستند أكبر من 10MB" : "The document is larger than 10MB");
    return false;
  }
  const record = {
    ...(existingRecord || {}),
    id: existingRecord?.id || crypto.randomUUID(),
    tenantId: tenantId(),
    companyId: tenantId(),
    employeeId: payload.employeeId,
    documentType: payload.documentType,
    title: payload.title,
    issueDate: payload.issueDate || "",
    expiryDate: payload.expiryDate || "",
    notes: payload.notes || "",
    createdAt: existingRecord?.createdAt || new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  if (hasNewFile) {
    if (window.constructoCloud?.enabled) {
      const uploaded = await constructoCloud.uploadDocument(tenantId(), `employee-${record.id}`, file);
      record.attachment = uploaded.url;
      record.storagePath = uploaded.path;
      record.fileName = uploaded.name;
      record.fileType = uploaded.type;
      record.fileSize = uploaded.size;
    } else {
      record.attachment = await fileToDataUrl(file);
      record.fileName = file.name;
      record.fileType = file.type;
      record.fileSize = file.size;
    }
  }
  stampRecord(record, existingRecord ? "updated" : "created");
  if (existingRecord) {
    const index = state.data.employeeDocuments.findIndex((item) => item.id === record.id);
    state.data.employeeDocuments[index] = record;
  } else {
    state.data.employeeDocuments.unshift(record);
  }
  audit(existingRecord ? "updated" : "created", "employeeDocuments", record);
  if (window.constructoCloud?.enabled) await constructoCloud.saveCompanyRecord(tenantId(), "employeeDocuments", record);
  return true;
}

function quotationApiEndpoint() {
  const raw = String(window.__CONSTRUCTO_AI_API_URL__ || "");
  const configured = raw && !raw.includes("%VITE_") ? raw : "/api/ai/chat";
  return configured.replace(/\/chat(?:\?.*)?$/, "/quotation-extract");
}

async function analyzeQuotationRecord(record, file, dataUrl) {
  record.analysisStatus = "analyzing";
  record.updatedAt = new Date().toISOString();
  persist();
  render();
  try {
    const token = window.constructoCloud?.enabled ? await constructoCloud.getIdToken() : "local-demo";
    const response = await fetch(quotationApiEndpoint(), {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
        "x-constructo-role": currentRole(),
        "x-constructo-tenant": tenantId(),
        "x-constructo-user": sessionUserId(),
        "x-constructo-email": state.session?.email || ""
      },
      body: JSON.stringify({
        tenantId: tenantId(),
        locale: state.lang,
        fileName: file.name,
        mimeType: file.type || "application/octet-stream",
        fileBase64: dataUrl.split(",")[1]
      })
    });
    const result = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(result.error?.message || "QUOTATION_ANALYSIS_FAILED");
    const extracted = result.quotation || {};
    Object.assign(record, {
      supplierName: extracted.supplierName || "",
      quotationNumber: extracted.quotationNumber || "",
      quotationDate: extracted.quotationDate || "",
      validUntil: extracted.validUntil || "",
      deliveryDays: Number(extracted.deliveryDays || 0),
      paymentTerms: extracted.paymentTerms || "",
      warranty: extracted.warranty || "",
      tax: Number(extracted.tax || 0),
      discount: Number(extracted.discount || 0),
      deliveryCost: Number(extracted.deliveryCost || 0),
      notes: extracted.notes || "",
      extractionConfidence: Number(extracted.confidence || 0),
      missingFields: Array.isArray(extracted.missingFields) ? extracted.missingFields : [],
      analysisStatus: Number(extracted.confidence || 0) >= 0.72 && !(extracted.missingFields || []).length ? "analyzed" : "needs_review",
      analyzedAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    });
    state.data.quotationItems = state.data.quotationItems.filter((item) => item.quotationId !== record.id);
    (extracted.items || []).forEach((item) => {
      const quantity = Number(item.quantity || 0);
      const unitPrice = Number(item.unitPrice || 0);
      const quotationItem = {
        id: crypto.randomUUID(),
        tenantId: tenantId(),
        companyId: tenantId(),
        quotationId: record.id,
        description: item.description || "",
        quantity,
        unit: item.unit || "",
        unitPrice,
        total: Number(item.total || quantity * unitPrice),
        createdAt: new Date().toISOString()
      };
      stampRecord(quotationItem, "created");
      state.data.quotationItems.push(quotationItem);
    });
    stampRecord(record, "updated");
    audit("updated", "supplierQuotations", record);
    if (window.constructoCloud?.enabled) {
      await Promise.all([
        constructoCloud.saveCompanyRecord(tenantId(), "supplierQuotations", record),
        constructoCloud.replaceCompanyModule(tenantId(), "quotationItems", tenantRecords("quotationItems", true))
      ]);
    }
    showToast(record.analysisStatus === "analyzed"
      ? (state.lang === "ar" ? "تم تحليل عرض السعر" : "Quotation analyzed")
      : (state.lang === "ar" ? "تمت القراءة ويحتاج العرض إلى مراجعة بعض الحقول" : "Extraction completed; some fields need review"));
  } catch (error) {
    console.error("[Quotation analysis] Extraction failed.", error);
    record.analysisStatus = "needs_review";
    record.analysisError = error.message || String(error);
    record.updatedAt = new Date().toISOString();
    showToast(state.lang === "ar" ? "تم حفظ الملف، وتعذر التحليل الآلي. راجع البيانات يدويًا." : "File saved, but automatic analysis was unavailable. Review it manually.");
  } finally {
    quotationAnalysisBusy = false;
    persist();
    render();
  }
}

async function uploadQuotationFiles(files) {
  const allowed = new Set(["pdf", "xlsx", "xls", "doc", "docx", "jpg", "jpeg", "png", "webp"]);
  for (const file of files) {
    const extension = file.name.split(".").pop()?.toLowerCase();
    if (!allowed.has(extension) || file.size > 10 * 1024 * 1024) {
      showToast(state.lang === "ar" ? `تعذر رفع ${file.name}: النوع غير مسموح أو الحجم أكبر من 10MB` : `Could not upload ${file.name}: invalid type or over 10MB`);
      continue;
    }
    quotationAnalysisBusy = true;
    const id = crypto.randomUUID();
    const dataUrl = await fileToDataUrl(file);
    const record = {
      id,
      tenantId: tenantId(),
      companyId: tenantId(),
      projectId: quotationFilters.projectId || "",
      project: projectById(quotationFilters.projectId)?.name || "",
      purchaseRequest: quotationFilters.purchaseRequest || "",
      fileName: file.name,
      fileType: file.type || "application/octet-stream",
      fileSize: file.size,
      analysisStatus: "uploaded",
      supplierQuality: 70,
      supplierRating: 70,
      availabilityScore: 70,
      approvalStatus: "pending",
      createdAt: new Date().toISOString()
    };
    stampRecord(record, "created");
    try {
      if (window.constructoCloud?.enabled) {
        const uploaded = await constructoCloud.uploadQuotation(tenantId(), id, file);
        record.fileUrl = uploaded.url;
        record.storagePath = uploaded.path;
      } else {
        record.fileData = dataUrl;
      }
      state.data.supplierQuotations.unshift(record);
      audit("created", "supplierQuotations", record);
      if (window.constructoCloud?.enabled) await constructoCloud.saveCompanyRecord(tenantId(), "supplierQuotations", record);
      await analyzeQuotationRecord(record, file, dataUrl);
    } catch (error) {
      quotationAnalysisBusy = false;
      console.error("[Quotation upload] Failed.", error);
      showToast(error.message);
    }
  }
}

async function createPurchaseOrderFromQuotation(quotationId) {
  const quotation = tenantRecords("supplierQuotations").find((item) => item.id === quotationId);
  if (!quotation) return;
  if (!window.confirm(state.lang === "ar" ? "تحويل العرض المحدد إلى أمر شراء؟" : "Convert this quotation to a purchase order?")) return;
  const order = {
    id: crypto.randomUUID(),
    tenantId: tenantId(),
    companyId: tenantId(),
    orderNumber: `PO-${Date.now()}`,
    quotationId,
    projectId: quotation.projectId || "",
    project: quotation.project || "",
    warehouseId: quotation.warehouseId || "",
    supplierName: quotation.supplierName || "",
    amount: quotationTotal(quotation),
    date: todayKey(),
    status: "pending",
    notes: quotation.notes || "",
    createdAt: new Date().toISOString()
  };
  stampRecord(order, "created");
  state.data.purchaseOrders.unshift(order);
  quotation.selected = true;
  quotation.approvalStatus = "approved";
  quotation.purchaseOrderId = order.id;
  stampRecord(quotation, "updated");
  audit("created", "purchaseOrders", order);
  if (window.constructoCloud?.enabled) {
    await Promise.all([
      constructoCloud.saveCompanyRecord(tenantId(), "purchaseOrders", order),
      constructoCloud.saveCompanyRecord(tenantId(), "supplierQuotations", quotation)
    ]);
  }
  persist();
  showToast(state.lang === "ar" ? "تم إنشاء أمر الشراء" : "Purchase order created");
  render();
}

async function createExpectedExpenseFromQuotation(quotationId) {
  const quotation = tenantRecords("supplierQuotations").find((item) => item.id === quotationId);
  if (!quotation || !quotation.projectId) {
    showToast(state.lang === "ar" ? "اربط العرض بمشروع أولاً" : "Link the quotation to a project first");
    return;
  }
  const existing = tenantRecords("expenses", true).find((item) => item.quotationId === quotation.id);
  if (existing) {
    showToast(state.lang === "ar" ? "تم إنشاء المصروف المتوقع سابقًا" : "Expected expense already exists");
    return;
  }
  const expense = {
    id: crypto.randomUUID(),
    tenantId: tenantId(),
    companyId: tenantId(),
    quotationId: quotation.id,
    projectId: quotation.projectId,
    project: projectById(quotation.projectId)?.name || quotation.project,
    category: "Materials",
    description: `${state.lang === "ar" ? "مصروف متوقع من عرض سعر" : "Expected expense from quotation"} ${quotation.quotationNumber || quotation.fileName}`,
    amount: quotationTotal(quotation),
    date: todayKey(),
    paymentMethod: "Other",
    supplierName: quotation.supplierName,
    notes: quotation.notes || "",
    status: "pending",
    expected: true,
    createdAt: new Date().toISOString()
  };
  stampRecord(expense, "created");
  state.data.expenses.unshift(expense);
  audit("created", "expenses", expense);
  if (window.constructoCloud?.enabled) await constructoCloud.saveCompanyRecord(tenantId(), "expenses", expense);
  persist();
  showToast(state.lang === "ar" ? "تم إنشاء المصروف المتوقع" : "Expected expense created");
  render();
}

async function saveSurveyRecord(collection, payload, existingRecord) {
  const file = payload.attachment;
  const hasFile = file instanceof File && file.size > 0;
  const allowed = ["pdf", "xls", "xlsx", "doc", "docx", "jpg", "jpeg", "png", "webp", "dwg", "dxf"];
  const extension = hasFile ? file.name.split(".").pop()?.toLowerCase() : "";
  if (hasFile && (!allowed.includes(extension) || file.size > 20 * 1024 * 1024)) {
    showToast(state.lang === "ar" ? "المرفق غير مسموح أو حجمه أكبر من 20MB" : "Attachment type is not allowed or exceeds 20MB");
    return false;
  }
  const quantity = calculateSurveyQuantity(payload);
  if (!payload.projectId || !payload.itemName || !payload.unit || quantity <= 0) {
    showToast(state.lang === "ar" ? "أدخل المشروع والبند والوحدة وبيانات قياس صحيحة" : "Enter project, item, unit, and valid measurements");
    return false;
  }
  if (collection === "contractorSurveys" && !payload.contractorId) {
    showToast(state.lang === "ar" ? "اختر مقاول الباطن" : "Select a subcontractor");
    return false;
  }
  const record = {
    ...(existingRecord || {}),
    id: existingRecord?.id || crypto.randomUUID(),
    tenantId: tenantId(),
    companyId: tenantId(),
    ...payload,
    surveyNumber: existingRecord?.surveyNumber || payload.surveyNumber || nextSurveyNumber(collection),
    project: projectById(payload.projectId)?.name || "",
    contractorName: tenantRecords("partners").find((item) => item.id === payload.contractorId)?.name || "",
    length: Number(payload.length || 0),
    width: Number(payload.width || 0),
    height: Number(payload.height || 0),
    count: Number(payload.count || 0),
    manualQuantity: Number(payload.manualQuantity || 0),
    quantity,
    unitPrice: Number(payload.unitPrice || 0),
    total: quantity * Number(payload.unitPrice || 0),
    includeInWorks: collection === "contractorSurveys" && (payload.includeInWorks === true || payload.includeInWorks === "true"),
    approvalStatus: payload.approvalStatus || "draft",
    createdAt: existingRecord?.createdAt || new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  if (hasFile) {
    if (window.constructoCloud?.enabled) {
      const uploaded = await constructoCloud.uploadSurveyAttachment(tenantId(), record.id, file);
      record.attachment = uploaded.url;
      record.storagePath = uploaded.path;
      record.fileName = uploaded.name;
      record.fileType = uploaded.type;
      record.fileSize = uploaded.size;
    } else {
      record.attachment = await fileToDataUrl(file);
      record.fileName = file.name;
      record.fileType = file.type || "application/octet-stream";
      record.fileSize = file.size;
    }
  } else {
    record.attachment = existingRecord?.attachment || "";
  }
  stampRecord(record, existingRecord ? "updated" : "created");
  if (existingRecord) {
    const index = state.data[collection].findIndex((item) => item.id === record.id);
    state.data[collection][index] = record;
  } else {
    state.data[collection].unshift(record);
  }
  audit(existingRecord ? "updated" : "created", collection, record);
  if (window.constructoCloud?.enabled) await constructoCloud.saveCompanyRecord(tenantId(), collection, record);
  if (collection === "contractorSurveys") await syncContractorSurveyWork(record);
  await syncSurveyProjectDeviationNotes(record.projectId);
  return true;
}

async function syncContractorSurveyWork(survey) {
  if (!survey?.id || !survey.contractorId) return;
  let work = state.data.contractorWorks.find((item) => item.sourceSurveyId === survey.id);
  const shouldInclude = survey.includeInWorks === true && !recordIsDeleted(survey);
  if (!shouldInclude) {
    if (work && !recordIsDeleted(work)) {
      const oldData = structuredClone(work);
      markRecordDeleted(work, "contractorWorks");
      audit("deleted", "contractorWorks", work, { oldData, newData: work });
      if (window.constructoCloud?.enabled) {
        await constructoCloud.archiveCompanyRecord(tenantId(), "contractorWorks", work.id, work.deletedAt);
      }
    }
    return;
  }
  const now = new Date().toISOString();
  const values = {
    contractorId: survey.contractorId,
    date: survey.surveyDate || todayKey(),
    projectId: survey.projectId,
    project: projectById(survey.projectId)?.name || survey.project || "",
    description: [survey.itemName, survey.description].filter(Boolean).join(" - "),
    billingType: survey.unit === "lumpSum" ? "lumpSum" : "meter",
    quantity: Number(survey.quantity || 0),
    unitPrice: Number(survey.unitPrice || 0),
    total: Number(survey.total || 0),
    notes: survey.notes || "",
    sourceSurveyId: survey.id,
    sourceSurveyNumber: survey.surveyNumber,
    sourceType: "contractorSurvey",
    companyId: tenantId(),
    tenantId: tenantId(),
    updatedAt: now,
    updatedBy: sessionUserId()
  };
  if (work) {
    const oldData = structuredClone(work);
    Object.assign(work, values);
    markRecordRestored(work);
    stampRecord(work, "updated");
    audit("updated", "contractorWorks", work, { oldData, newData: work });
  } else {
    work = {
      id: `${tenantId()}_survey_work_${survey.id}`,
      ...values,
      createdAt: now,
      createdBy: sessionUserId(),
      isDeleted: false
    };
    stampRecord(work, "created");
    state.data.contractorWorks.unshift(work);
    audit("created", "contractorWorks", work);
  }
  if (window.constructoCloud?.enabled) {
    await constructoCloud.saveCompanyRecord(tenantId(), "contractorWorks", work);
  }
}

async function createOrUpdateRecord(event) {
  event.preventDefault();
  const requiredAction = modal.mode === "edit" ? "edit" : "add";
  if (!canPerform(moduleIdForCollection(modal.collection), requiredAction)) {
    showToast(t("unauthorized"));
    return;
  }
  const returnEmployeeId = modal.returnEmployeeId;
  const returnContractorId = modal.returnContractorId;
  const returnAssetId = modal.returnAssetId;
  const returnProjectId = modal.returnProjectId;
  const formData = new FormData(event.currentTarget);
  const schema = schemas[modal.collection];
  const payload = Object.fromEntries(formData.entries());
  schema.forEach(([field, , type]) => {
    if (type === "number") payload[field] = Number(payload[field] || 0);
  });
  for (const [field, , type] of schema) {
    if (modal.collection === "employeeDocuments" && field === "attachment") continue;
    if (["companySurveys", "contractorSurveys"].includes(modal.collection) && field === "attachment") continue;
    if (type !== "image" && type !== "file") continue;
    const file = payload[field];
    payload[field] = file instanceof File && file.size ? await fileToDataUrl(file) : (modal.record?.[field] || "");
  }
  payload.useCustody = payload.useCustody === "true";
  payload.moneyReceived = payload.moneyReceived === "true";
  if (payload.projectId) payload.project = projectById(payload.projectId)?.name || "";
  if (modal.collection === "siteReports") {
    const project = projectById(payload.projectId);
    if (!isProjectOpen(project) || !payload.title || !payload.date) {
      showToast(state.lang === "ar" ? "أدخل التاريخ والمشروع وعنوان التقرير" : "Enter the date, project, and report title");
      return;
    }
    payload.project = project.name;
    payload.images = structuredClone(modal.tempImages || []);
  }
  if (modal.collection === "fixedAssets") {
    const vehicleFields = ["plateNumber", "vehicleType", "vehicleModel", "licenseExpiryDate", "insuranceDate", "inspectionDate"];
    if (payload.assetType !== "car") vehicleFields.forEach((field) => { payload[field] = ""; });
    const duplicateCode = tenantRecords("fixedAssets", true).some((asset) =>
      asset.id !== modal.record?.id &&
      String(asset.assetCode || "").trim().toLowerCase() === String(payload.assetCode || "").trim().toLowerCase()
    );
    if (!payload.assetName || !payload.assetCode || duplicateCode) {
      showToast(duplicateCode
        ? (state.lang === "ar" ? "رقم الأصل مستخدم بالفعل" : "Asset code is already in use")
        : (state.lang === "ar" ? "أدخل اسم الأصل ورقمه" : "Enter the asset name and code"));
      return;
    }
  }
  if (modal.collection === "overtime") {
    payload.hours = Number(payload.hours || 0);
    payload.hourlyRate = Number(payload.hourlyRate || 0);
    payload.amount = payload.hours * payload.hourlyRate;
    if (payload.hours <= 0 || payload.hourlyRate < 0) {
      showToast(state.lang === "ar" ? "أدخل عدد الساعات وسعر الساعة بشكل صحيح" : "Enter valid hours and hourly rate");
      return;
    }
  }
  if (modal.collection === "inventory") {
    payload.code = String(payload.code || `ITM-${Date.now()}`).trim().toUpperCase();
    payload.quantity = Number(payload.quantity || 0);
    if (!payload.name || !payload.warehouseId || tenantRecords("inventory", true).some((item) => item.id !== modal.record?.id && String(item.code).toUpperCase() === payload.code)) {
      showToast(state.lang === "ar" ? "أدخل اسم الصنف والمستودع وتأكد أن الكود غير مكرر" : "Enter item name and warehouse, and use a unique code");
      return;
    }
    payload.warehouse = warehouseName(payload.warehouseId);
    payload.barcode = payload.code;
    payload.qrValue = `${tenantId()}:${payload.code}`;
  }
  if (modal.collection === "employeePerformance") {
    const scoreFields = ["attendanceScore", "commitmentScore", "productivityScore", "qualityScore", "teamworkScore"];
    scoreFields.forEach((field) => { payload[field] = Math.min(100, Math.max(0, Number(payload[field] || 0))); });
    payload.totalScore = scoreFields.reduce((sum, field) => sum + payload[field], 0) / scoreFields.length;
    payload.rating = performanceRating(payload.totalScore);
  }
  if (modal.collection === "quotationItems") {
    payload.quantity = Number(payload.quantity || 0);
    payload.unitPrice = Number(payload.unitPrice || 0);
    payload.total = payload.quantity * payload.unitPrice;
  }
  if (modal.collection === "supplierQuotations") {
    ["deliveryDays", "supplierQuality", "supplierRating", "availabilityScore", "tax", "discount", "deliveryCost"].forEach((field) => {
      payload[field] = Number(payload[field] || 0);
    });
    payload.analysisStatus = "analyzed";
    payload.project = projectById(payload.projectId)?.name || "";
  }
  if (modal.collection === "contractorWorks") {
    payload.quantity = Number(payload.quantity || 0);
    payload.unitPrice = Number(payload.unitPrice || 0);
    payload.total = payload.billingType === "meter" ? payload.quantity * payload.unitPrice : payload.unitPrice;
  }
  if (modal.collection === "marketRfq") {
    payload.requestNumber ||= nextMarketplaceNumber("RFQ", "marketRfq");
    payload.status ||= "open";
    payload.project = projectById(payload.projectId)?.name || "";
  }
  if (modal.collection === "marketplace_requests") {
    payload.requestNumber ||= nextMarketplaceNumber("MKT", "marketplace_requests");
    payload.status ||= "open";
    payload.project = projectById(payload.projectId)?.name || "";
  }
  if (modal.collection === "workerRequests") {
    payload.requestNumber ||= nextMarketplaceNumber("WRK", "workerRequests");
    payload.status ||= "new";
    payload.project = projectById(payload.projectId)?.name || "";
    payload.platformCommission = Number(payload.platformCommission || 0);
    payload.finalPrice = Number(payload.finalPrice || payload.expectedBudget || 0) + payload.platformCommission;
  }
  if (modal.collection === "marketSuppliers") {
    payload.accountStatus ||= "pending";
    payload.rating = Math.max(0, Math.min(5, Number(payload.rating || 0)));
  }
  if (modal.collection === "platformWorkers") {
    payload.rating = Math.max(0, Math.min(5, Number(payload.rating || 0)));
  }
  if (modal.collection === "platformSubscriptions") {
    payload.monthlyFee = Number(payload.monthlyFee || 0);
    payload.commissionRate = Number(payload.commissionRate || 0);
    payload.dealsValue = Number(payload.dealsValue || 0);
    payload.platformProfit = Number(payload.platformProfit || (payload.monthlyFee + (payload.dealsValue * payload.commissionRate / 100)));
  }
  const approvalAction = modal.mode === "edit" ? "update" : "create";
  if (requiresWorkflowApproval(approvalAction, modal.collection, payload)) {
    await createApprovalRequest(approvalAction, modal.collection, payload, modal.mode === "edit" ? modal.record : null);
    modal = returnEmployeeId
      ? { type: "employeeProfile", record: state.data.employees.find((employee) => employee.id === returnEmployeeId) }
      : returnContractorId
        ? { type: "contractorProfile", contractorId: returnContractorId }
      : returnAssetId
        ? { type: "fixedAssetProfile", assetId: returnAssetId }
        : returnProjectId
          ? { type: "projectProfile", projectId: returnProjectId }
        : null;
    render();
    return;
  }
  if (["companySurveys", "contractorSurveys"].includes(modal.collection)) {
    const collection = modal.collection;
    const saved = await saveSurveyRecord(collection, payload, modal.mode === "edit" ? modal.record : null);
    if (!saved) return;
    modal = returnContractorId
      ? { type: "contractorProfile", contractorId: returnContractorId }
      : null;
    persist();
    render();
    return;
  }
  if (["inventoryReceipts", "inventoryIssues"].includes(modal.collection)) {
    const saved = await saveInventoryOperation(modal.collection, payload);
    if (!saved) return;
    modal = null;
    persist();
    render();
    return;
  }
  if (modal.collection === "inventoryCounts") {
    const saved = await saveInventoryCount(payload);
    if (!saved) return;
    modal = null;
    persist();
    render();
    return;
  }
  if (modal.collection === "employeeDocuments") {
    const saved = await saveEmployeeDocumentRecord(payload, modal.mode === "edit" ? modal.record : null);
    if (!saved) return;
    const employee = employeeById(payload.employeeId);
    modal = employee ? { type: "employeeProfile", record: employee } : null;
    persist();
    render();
    return;
  }

  if (modal.collection === "custodyAccounts") {
    const saved = saveCustodyAccount(payload);
    if (!saved) return;
    if (window.constructoCloud?.enabled) {
      await Promise.all([
        constructoCloud.replaceCompanyModule(tenantId(), "custodyAccounts", tenantRecords("custodyAccounts", true)),
        constructoCloud.replaceCompanyModule(tenantId(), "custodyTransactions", tenantRecords("custodyTransactions", true))
      ]);
    }
    modal = null;
    persist();
    render();
    return;
  }

  if (modal.collection === "expenses") {
    delete payload.invoiceImageFile;
    if (modal.tempInvoiceImage?.isNew) payload.invoiceImageUpload = modal.tempInvoiceImage;
    payload.removeInvoiceImage = modal.removeInvoiceImage === true;
    const saved = await saveExpenseAtomically(payload, modal.mode === "edit" ? modal.record : null);
    if (!saved) return;
    modal = null;
    persist();
    render();
    return;
  }

  if (modal.collection === "documents") {
    delete payload.documentFileInput;
    const saved = await saveDocumentRecord(payload, modal.mode === "edit" ? modal.record : null);
    if (!saved) return;
    modal = null;
    persist();
    render();
    return;
  }

  if (modal.collection === "projectPlans") {
    delete payload.projectPlanFileInput;
    const saved = await saveProjectPlanRecord(payload, modal.mode === "edit" ? modal.record : null);
    if (!saved) return;
    modal = { type: "projectProfile", projectId: returnProjectId || payload.projectId };
    persist();
    render();
    return;
  }

  if (modal.collection === "extracts") {
    const saved = await saveExtractAndRevenue(payload, modal.mode === "edit" ? modal.record : null);
    if (!saved) return;
    modal = null;
    persist();
    render();
    return;
  }

  if (modal.collection === "contractorPayments") {
    const contractor = state.data.partners.find((item) => item.id === payload.contractorId);
    const project = tenantRecords("projects").find((item) => item.status === "active" && (item.id === contractor?.projectId || item.name === contractor?.project));
    if (!project || Number(payload.amount || 0) <= 0) {
      showToast(state.lang === "ar" ? "اربط المقاول بمشروع نشط وأدخل مبلغ دفعة صحيح" : "Link the contractor to an active project and enter a valid payment");
      return;
    }
  }
  if (modal.collection === "payroll" && payload.status === "paid") {
    const employee = employeeById(payload.employeeId);
    const project = projectById(employee?.projectId);
    if (!isProjectOpen(project)) {
      showToast(t("employeeActiveProjectRequired"));
      return;
    }
    payload.paymentDate ||= todayKey();
  }

  let savedRecord;
  if (modal.mode === "edit") {
    const list = state.data[modal.collection];
    const index = list.findIndex((item) => item.id === modal.record.id);
    const oldData = structuredClone(list[index]);
    list[index] = { ...list[index], ...payload, updatedAt: new Date().toISOString() };
    stampRecord(list[index], "updated");
    savedRecord = list[index];
    audit("updated", modal.collection, list[index], { oldData, newData: list[index] });
    if (window.constructoCloud?.enabled && modal.collection === "companies") {
      await constructoCloud.updateCompanyProfile(list[index].id, payload);
    }
    if (window.constructoCloud?.enabled && modal.collection === "users") {
      await constructoCloud.updateManagedUser(list[index].id, payload);
    }
    showToast(t("updated"));
  } else {
    if (modal.collection === "employees") payload.employeeNumber ||= nextEmployeeNumber();
    const record = {
      id: crypto.randomUUID(),
      tenantId: modal.collection === "companies" ? "master" : tenantId(),
      companyId: modal.collection === "companies" ? undefined : tenantId(),
      ...payload,
      createdAt: new Date().toISOString()
    };
    stampRecord(record, "created");
    state.data[modal.collection] ||= [];
    state.data[modal.collection].unshift(record);
    savedRecord = record;
    audit("created", modal.collection, record, { oldData: null, newData: record });
    if (modal.collection === "expenses") playEventSound("expense");
    if (modal.collection === "revenues") playEventSound("revenue");
    showToast(t("created"));
  }
  if (modal.collection === "contractorPayments") {
    const payment = modal.mode === "edit"
      ? state.data.contractorPayments.find((item) => item.id === modal.record.id)
      : state.data.contractorPayments[0];
    const linked = await syncContractorPaymentExpense(payment);
    if (!linked) return;
  }
  if (modal.collection === "payroll") await syncPayrollExpense(savedRecord);
  if (modal.collection === "siteReports") {
    savedRecord.images = (savedRecord.images || []).map((image, index) => ({
      ...image,
      id: image.id || crypto.randomUUID(),
      reportId: savedRecord.id,
      sortOrder: index
    }));
  }
  if (window.constructoCloud?.enabled && savedRecord && !["companies", "users"].includes(modal.collection)) {
    if (modal.collection === "siteReports") {
      const reportMetadata = {
        ...savedRecord,
        images: savedRecord.images.map(({ id, name, type, size, reportId, sortOrder }) => ({ id, name, type, size, reportId, sortOrder }))
      };
      await constructoCloud.saveCompanyRecord(tenantId(), "siteReports", reportMetadata);
      await constructoCloud.replaceCompanyModule(tenantId(), "siteReportImages", allActiveSiteReportImages());
    } else {
      await constructoCloud.saveCompanyRecord(tenantId(), modal.collection, savedRecord);
    }
  }
  modal = returnEmployeeId
    ? { type: "employeeProfile", record: state.data.employees.find((employee) => employee.id === returnEmployeeId) }
    : returnContractorId
      ? { type: "contractorProfile", contractorId: returnContractorId }
    : returnAssetId
      ? { type: "fixedAssetProfile", assetId: returnAssetId }
      : returnProjectId
        ? { type: "projectProfile", projectId: returnProjectId }
      : null;
  persist();
  render();
}

async function saveExtractAndRevenue(payload, existingExtract) {
  const project = projectById(payload.projectId);
  if (!isProjectOpen(project)) {
    showToast(t("projectRequired"));
    return false;
  }
  payload.extractValue = Number(payload.extractValue || 0);
  payload.paidAmount = Number(payload.paidAmount || 0);
  if (!payload.extractNumber || payload.extractValue <= 0) {
    showToast(state.lang === "ar" ? "أدخل رقم المستخلص وقيمته بشكل صحيح" : "Enter a valid extract number and value");
    return false;
  }
  if (payload.status === "paid") payload.paidAmount = payload.extractValue;
  if (payload.status === "partial" && (payload.paidAmount <= 0 || payload.paidAmount >= payload.extractValue)) {
    showToast(state.lang === "ar" ? "أدخل المبلغ المدفوع جزئياً، ويجب أن يكون أقل من قيمة المستخلص" : "Enter a partial paid amount below the extract value");
    return false;
  }
  if (payload.status === "due") {
    payload.moneyReceived = false;
    payload.paidAmount = 0;
  }
  const duplicate = tenantRecords("extracts", true).find((record) =>
    record.extractNumber === payload.extractNumber && record.id !== existingExtract?.id && !recordIsDeleted(record)
  );
  if (duplicate) {
    showToast(state.lang === "ar" ? "رقم المستخلص مستخدم بالفعل" : "Extract number already exists");
    return false;
  }
  const record = {
    ...(existingExtract || {}),
    ...payload,
    id: existingExtract?.id || crypto.randomUUID(),
    tenantId: tenantId(),
    companyId: tenantId(),
    project: project.name,
    clientName: payload.clientName || project.client || "",
    createdBy: existingExtract?.createdBy || state.session?.email || "demo",
    createdAt: existingExtract?.createdAt || new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  if (existingExtract) {
    const index = state.data.extracts.findIndex((item) => item.id === existingExtract.id);
    state.data.extracts[index] = record;
    audit("updated", "extracts", record);
  } else {
    state.data.extracts.unshift(record);
    audit("created", "extracts", record);
  }
  syncRevenueForExtract(record);
  if (!existingExtract && ["paid", "partial"].includes(record.status)) playEventSound("revenue");
  if (window.constructoCloud?.enabled) {
    await constructoCloud.saveCompanyRecord(tenantId(), "extracts", record);
    const revenue = state.data.revenues.find((item) => item.extractId === record.id);
    if (revenue) await constructoCloud.saveCompanyRecord(tenantId(), "revenues", revenue);
  }
  showToast(existingExtract ? t("updated") : t("created"));
  return true;
}

function syncRevenueForExtract(extract) {
  let revenue = state.data.revenues.find((record) => record.extractId === extract.id);
  const eligible = extract.moneyReceived && ["paid", "partial"].includes(extract.status) && Number(extract.paidAmount || 0) > 0 && !recordIsDeleted(extract);
  if (!eligible) {
    if (revenue && !recordIsDeleted(revenue)) {
      const oldData = structuredClone(revenue);
      markRecordDeleted(revenue, "revenues");
      audit("deleted", "revenues", revenue, { oldData, newData: revenue });
    }
    return;
  }
  const values = {
    tenantId: tenantId(),
    companyId: tenantId(),
    extractId: extract.id,
    invoiceId: extract.id,
    extractNumber: extract.extractNumber,
    projectId: extract.projectId,
    project: extract.project,
    clientName: extract.clientName,
    amount: Number(extract.paidAmount),
    date: extract.extractDate,
    paymentMethod: extract.paymentMethod,
    transactionNumber: extract.transactionNumber || "",
    notes: extract.notes || "",
    createdBy: extract.createdBy,
    updatedAt: new Date().toISOString()
  };
  if (revenue) {
    const oldData = structuredClone(revenue);
    Object.assign(revenue, values);
    markRecordRestored(revenue);
    audit("updated", "revenues", revenue, { oldData, newData: revenue });
  } else {
    revenue = { id: crypto.randomUUID(), ...values, createdAt: new Date().toISOString() };
    state.data.revenues.unshift(revenue);
    audit("created", "revenues", revenue, { oldData: null, newData: revenue });
  }
}

async function syncContractorPaymentExpense(payment) {
  const contractor = state.data.partners.find((item) => item.id === payment.contractorId);
  const project = tenantRecords("projects").find((item) => isProjectOpen(item) && (item.id === contractor?.projectId || item.name === contractor?.project));
  if (!project) {
    showToast(state.lang === "ar" ? "اربط المقاول بمشروع نشط قبل تسجيل الدفعة" : "Link the contractor to an active project before recording a payment");
    return false;
  }
  const existing = state.data.expenses.find((expense) => expense.contractorPaymentId === payment.id);
  const expense = {
    ...(existing || {}),
    id: existing?.id || crypto.randomUUID(),
    tenantId: tenantId(),
    companyId: tenantId(),
    projectId: project.id,
    project: project.name,
    contractorId: contractor.id,
    contractorPaymentId: payment.id,
    category: "Contractor Payment",
    description: `${t("contractorPayment")}: ${contractor.name}`,
    amount: Number(payment.amount || 0),
    date: payment.date,
    paymentMethod: payment.paymentMethod,
    invoiceNumber: payment.receiptNumber || "",
    notes: payment.notes || "",
    useCustody: false,
    status: "approved",
    createdBy: existing?.createdBy || state.session?.email || "demo",
    createdAt: existing?.createdAt || new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  const oldData = existing ? structuredClone(existing) : null;
  if (existing) Object.assign(existing, expense);
  else state.data.expenses.unshift(expense);
  audit(existing ? "updated" : "created", "expenses", expense, { oldData, newData: expense });
  if (window.constructoCloud?.enabled) await constructoCloud.saveCompanyRecord(tenantId(), "expenses", expense);
  return true;
}

async function syncPayrollExpense(payrollRecord) {
  if (!payrollRecord) return false;
  const employee = employeeById(payrollRecord.employeeId);
  const project = projectById(employee?.projectId);
  const existing = state.data.expenses.find((expense) => expense.salaryId === payrollRecord.id);
  if (payrollRecord.status !== "paid" || recordIsDeleted(payrollRecord)) {
    if (existing && !recordIsDeleted(existing)) {
      const oldData = structuredClone(existing);
      markRecordDeleted(existing, "expenses");
      audit("deleted", "expenses", existing, { oldData, newData: existing });
      if (window.constructoCloud?.enabled) {
        await constructoCloud.archiveCompanyRecord(tenantId(), "expenses", existing.id, existing.deletedAt);
      }
    }
    return true;
  }
  if (!isProjectOpen(project)) {
    showToast(t("employeeActiveProjectRequired"));
    return false;
  }
  const summary = payrollForEmployee(employee, payrollRecord.month);
  const expense = {
    ...(existing || {}),
    id: existing?.id || crypto.randomUUID(),
    tenantId: tenantId(),
    companyId: tenantId(),
    projectId: project.id,
    project: project.name,
    employeeId: employee.id,
    employeeName: employee.name,
    salaryId: payrollRecord.id,
    salaryMonth: payrollRecord.month,
    category: "Employee Salary",
    description: `${t("employeeSalary")} - ${employee.name} - ${payrollRecord.month}`,
    amount: Number(summary.netSalary || 0),
    date: payrollRecord.paymentDate || payrollRecord.paidAt?.slice(0, 10) || todayKey(),
    paymentMethod: payrollRecord.paymentMethod || "Bank transfer",
    notes: payrollRecord.notes || "",
    useCustody: false,
    status: "approved",
    createdBy: existing?.createdBy || state.session?.email || "demo",
    createdAt: existing?.createdAt || new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  const oldData = existing ? structuredClone(existing) : null;
  if (existing) {
    Object.assign(existing, expense);
    markRecordRestored(existing);
  } else {
    state.data.expenses.unshift(expense);
  }
  audit(existing ? "updated" : "created", "expenses", expense, { oldData, newData: expense });
  if (window.constructoCloud?.enabled) await constructoCloud.saveCompanyRecord(tenantId(), "expenses", expense);
  return true;
}

function saveCustodyAccount(payload) {
  const amount = Number(payload.amount || 0);
  if (!payload.employeeId || amount <= 0) {
    showToast(state.lang === "ar" ? "أدخل الموظف ومبلغ عهدة صحيح" : "Select an employee and enter a valid amount");
    return false;
  }

  const existing = state.data.custodyAccounts.find((account) =>
    account.tenantId === tenantId() &&
    account.employeeId === payload.employeeId &&
    account.status === "active" &&
    !recordIsDeleted(account)
  );
  const before = Number(existing?.balance || 0);
  const after = before + amount;
  const custody = existing || {
    id: crypto.randomUUID(),
    tenantId: tenantId(),
    companyId: tenantId(),
    employeeId: payload.employeeId,
    totalReceived: 0,
    balance: 0,
    status: "active",
    createdAt: new Date().toISOString()
  };

  custody.totalReceived = Number(custody.totalReceived || 0) + amount;
  custody.balance = after;
  custody.updatedAt = new Date().toISOString();
  stampRecord(custody, existing ? "updated" : "created");
  if (!existing) state.data.custodyAccounts.unshift(custody);

  const transaction = {
    id: crypto.randomUUID(),
    tenantId: tenantId(),
    companyId: tenantId(),
    employeeId: payload.employeeId,
    custodyId: custody.id,
    expenseId: null,
    type: "custody_received",
    description: payload.reason || t("addCustody"),
    notes: payload.notes || "",
    amount,
    date: payload.date || todayKey(),
    balanceBefore: before,
    balanceAfter: after,
    createdBy: state.session?.email || "demo",
    createdAt: new Date().toISOString()
  };
  stampRecord(transaction, "created");
  state.data.custodyTransactions.unshift(transaction);
  audit(existing ? "updated" : "created", "custodyAccounts", custody);
  showToast(t("created"));
  return true;
}

async function saveExpenseAtomically(payload, existingExpense) {
  const snapshot = {
    expenses: structuredClone(state.data.expenses),
    custodyAccounts: structuredClone(state.data.custodyAccounts),
    custodyTransactions: structuredClone(state.data.custodyTransactions),
    audit: structuredClone(state.audit)
  };
  let uploadedInvoicePath = "";
  try {
    const project = projectById(payload.projectId);
    if (!isProjectOpen(project)) throw new Error(t("projectRequired"));
    if (Number(payload.amount || 0) <= 0) {
      throw new Error(state.lang === "ar" ? "أدخل مبلغ مصروف صحيح" : "Enter a valid expense amount");
    }
    const expenseId = existingExpense?.id || crypto.randomUUID();
    const invoiceUpload = payload.invoiceImageUpload;
    const removeInvoiceImage = payload.removeInvoiceImage === true;
    delete payload.invoiceImageUpload;
    delete payload.removeInvoiceImage;

    if (removeInvoiceImage) {
      payload.invoiceImage = "";
      payload.invoiceImagePath = "";
      payload.invoiceImageName = "";
      payload.invoiceImageType = "";
      payload.invoiceImageSize = 0;
    } else if (invoiceUpload?.blob) {
      if (window.constructoCloud?.enabled) {
        const uploaded = await constructoCloud.uploadExpenseInvoice(
          tenantId(),
          expenseId,
          invoiceUpload.blob,
          invoiceUpload.name
        );
        uploadedInvoicePath = uploaded.path;
        payload.invoiceImage = uploaded.url;
        payload.invoiceImagePath = uploaded.path;
        payload.invoiceImageName = uploaded.name;
        payload.invoiceImageType = uploaded.type;
        payload.invoiceImageSize = uploaded.size;
      } else {
        payload.invoiceImage = invoiceUpload.dataUrl;
        payload.invoiceImagePath = "";
        payload.invoiceImageName = invoiceUpload.name;
        payload.invoiceImageType = invoiceUpload.type;
        payload.invoiceImageSize = invoiceUpload.size;
      }
    }
    const oldAmount = existingExpense?.useCustody ? Number(existingExpense.amount || 0) : 0;
    const newAmount = payload.useCustody ? Number(payload.amount || 0) : 0;
    const oldCustodyId = existingExpense?.useCustody ? existingExpense.custodyId : null;
    const newCustodyId = payload.useCustody ? payload.custodyId : null;

    if (payload.useCustody && !newCustodyId) throw new Error(t("custodyOwner"));

    if (oldCustodyId && oldCustodyId !== newCustodyId) {
      adjustCustody(oldCustodyId, oldAmount, {
        type: "expense_reversal",
        expenseId,
        description: existingExpense.description || existingExpense.category,
        date: payload.date || existingExpense.date
      });
    }

    if (newCustodyId) {
      const delta = oldCustodyId === newCustodyId ? newAmount - oldAmount : newAmount;
      if (delta !== 0) {
        adjustCustody(newCustodyId, -delta, {
          type: delta > 0 ? "expense" : "expense_reversal",
          expenseId,
          description: payload.description || payload.category,
          amount: Math.abs(delta),
          date: payload.date
        });
      }
    }

    const custody = newCustodyId ? custodyById(newCustodyId) : null;
    const record = {
      ...(existingExpense || {}),
      ...payload,
      id: expenseId,
      tenantId: tenantId(),
      companyId: tenantId(),
      project: project.name,
      employeeId: custody?.employeeId || null,
      custodyId: newCustodyId || null,
      custodyBalanceAfter: custody ? Number(custody.balance) : null,
      createdBy: existingExpense?.createdBy || state.session?.email || "demo",
      createdAt: existingExpense?.createdAt || new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    stampRecord(record, existingExpense ? "updated" : "created");
    if (window.constructoCloud?.enabled) {
      const previousTransactionIds = new Set(snapshot.custodyTransactions.map((transaction) => transaction.id));
      const movementRecords = state.data.custodyTransactions.filter((transaction) =>
        transaction.expenseId === expenseId && !previousTransactionIds.has(transaction.id)
      );
      await constructoCloud.saveExpenseWithCustodyTransaction({
        companyId: tenantId(),
        expense: record,
        previousExpense: existingExpense || null,
        movementRecords
      });
    }
    const previousInvoicePath = existingExpense?.invoiceImagePath;
    if (
      window.constructoCloud?.enabled &&
      previousInvoicePath &&
      previousInvoicePath !== record.invoiceImagePath
    ) {
      constructoCloud.deleteStorageFile(previousInvoicePath)
        .catch((error) => console.warn("Old expense invoice cleanup failed", error));
    }
    if (existingExpense) {
      const index = state.data.expenses.findIndex((item) => item.id === expenseId);
      state.data.expenses[index] = record;
      audit("updated", "expenses", record, { oldData: existingExpense, newData: record });
      showToast(t("updated"));
    } else {
      state.data.expenses.unshift(record);
      audit("created", "expenses", record, { oldData: null, newData: record });
      showToast(t("created"));
    }
    return true;
  } catch (error) {
    if (uploadedInvoicePath && window.constructoCloud?.enabled) {
      constructoCloud.deleteStorageFile(uploadedInvoicePath)
        .catch((cleanupError) => console.warn("Failed expense invoice cleanup", cleanupError));
    }
    state.data.expenses = snapshot.expenses;
    state.data.custodyAccounts = snapshot.custodyAccounts;
    state.data.custodyTransactions = snapshot.custodyTransactions;
    state.audit = snapshot.audit;
    showToast(error.message === t("insufficientCustody") || String(error.message).includes("INSUFFICIENT_CUSTODY") ? t("insufficientCustody") : error.message);
    return false;
  }
}

function adjustCustody(custodyId, balanceChange, details) {
  const custody = custodyById(custodyId);
  if (!custody || recordIsDeleted(custody) || custody.status !== "active") throw new Error(t("custodyOwner"));
  const before = Number(custody.balance || 0);
  const after = before + Number(balanceChange || 0);
  if (after < 0) throw new Error(t("insufficientCustody"));
  custody.balance = after;
  custody.updatedAt = new Date().toISOString();
  const transaction = {
    id: crypto.randomUUID(),
    tenantId: tenantId(),
    companyId: tenantId(),
    employeeId: custody.employeeId,
    custodyId,
    expenseId: details.expenseId || null,
    payrollId: details.payrollId || null,
    type: details.type,
    description: details.description || "",
    amount: Number(details.amount ?? Math.abs(balanceChange)),
    date: details.date || todayKey(),
    balanceBefore: before,
    balanceAfter: after,
    createdBy: state.session?.email || "demo",
    createdAt: new Date().toISOString()
  };
  stampRecord(transaction, "created");
  state.data.custodyTransactions.unshift(transaction);
}

function moduleIdForCollection(collection) {
  const direct = moduleDefs.find((item) => item.collection === collection)?.id;
  if (direct) return direct;
  if (["deductions", "bonuses", "overtime", "attendance"].includes(collection)) return "employees";
  if (["custodyAccounts", "custodyTransactions"].includes(collection)) return "advances";
  if (["warehouses", "inventoryReceipts", "inventoryIssues", "inventoryCounts"].includes(collection)) return "inventory";
  if (["supplierQuotations", "quotationItems", "purchaseOrders"].includes(collection)) return "quotationAnalysis";
  if (["companySurveys", "contractorSurveys"].includes(collection)) return "quantitySurvey";
  if (collection === "approvalRequests") return "approvalCenter";
  if (collection === "projectPlans") return "projects";
  if (["employeeDocuments", "employeePerformance", "employeeViolations"].includes(collection)) return "employees";
  if (["contractorContracts", "contractorWorks", "contractorPayments", "contractorDeductions"].includes(collection)) return "partners";
  if (collection === "revenues") return "accounting";
  if (collection === "siteReportImages") return "siteReports";
  return state.activeModule;
}

function markRecordDeleted(record, collection = state.activeModule) {
  const timestamp = new Date().toISOString();
  const actor = currentActor();
  if (record.status && !record.statusBeforeDelete) record.statusBeforeDelete = record.status;
  record.isDeleted = true;
  record.deletedAt = timestamp;
  record.deletedBy = actor.id;
  record.deletedByUserId = actor.id;
  record.deletedByUserName = actor.name;
  record.deletedByRole = actor.role;
  record.deleteSourcePage = moduleIdForCollection(collection);
  record.updatedAt = timestamp;
  record.updatedBy = actor.id;
  return record;
}

function markRecordRestored(record) {
  record.isDeleted = false;
  if (record.statusBeforeDelete) {
    record.status = record.statusBeforeDelete;
    delete record.statusBeforeDelete;
  }
  delete record.deletedAt;
  delete record.deletedBy;
  delete record.deletedByUserId;
  delete record.deletedByUserName;
  delete record.deletedByRole;
  delete record.deleteSourcePage;
  record.updatedAt = new Date().toISOString();
  record.updatedBy = sessionUserId();
  return record;
}

async function deleteRecord(collection, id) {
  if (!approvalExecutionActive && !canDeleteModule(moduleIdForCollection(collection))) {
    showToast(t("unauthorized"));
    return;
  }
  const record = state.data[collection].find((item) => item.id === id);
  if (!record) return;
  if (requiresWorkflowApproval("delete", collection, record)) {
    await createApprovalRequest("delete", collection, { id: record.id, ...record }, record);
    render();
    return;
  }
  const oldData = structuredClone(record);
  if (collection === "documents") {
    const storagePath = record.storagePath;
    markRecordDeleted(record, collection);
    record.fileUrl = "";
    record.fileData = "";
    record.storagePath = "";
    audit("deleted", collection, record, { oldData, newData: record });
    if (window.constructoCloud?.enabled) {
      Promise.all([
        storagePath ? constructoCloud.deleteStorageFile(storagePath) : Promise.resolve(),
        constructoCloud.archiveCompanyRecord(tenantId(), "documents", record.id, record.deletedAt, {
          fileName: record.fileName,
          fileRemoved: true
        })
      ]).catch((error) => console.error("Document deletion failed", error));
    }
    persist();
    showToast(state.lang === "ar" ? "تم حذف المستند" : "Document deleted");
    render();
    return;
  }
  if (collection === "projectPlans") {
    const storagePath = record.storagePath;
    markRecordDeleted(record, collection);
    record.fileUrl = "";
    record.fileData = "";
    record.storagePath = "";
    audit("deleted", collection, record, { oldData, newData: record });
    if (window.constructoCloud?.enabled) {
      Promise.all([
        storagePath ? constructoCloud.deleteStorageFile(storagePath) : Promise.resolve(),
        constructoCloud.archiveCompanyRecord(tenantId(), "projectPlans", record.id, record.deletedAt, {
          fileName: record.fileName,
          projectId: record.projectId,
          fileRemoved: true
        })
      ]).catch((error) => console.error("Project plan deletion failed", error));
    }
    persist();
    showToast(state.lang === "ar" ? "تم حذف المخطط" : "Project plan deleted");
    render();
    return;
  }
  if (collection === "siteReports") {
    markRecordDeleted(record, collection);
    audit("deleted", collection, record, { oldData, newData: record });
    if (window.constructoCloud?.enabled) {
      constructoCloud.archiveCompanyRecord(tenantId(), "siteReports", record.id, record.deletedAt);
      constructoCloud.replaceCompanyModule(tenantId(), "siteReportImages", allActiveSiteReportImages());
    }
    persist();
    showToast(t("deleted"));
    render();
    return;
  }
  if (collection === "payroll") {
    markRecordDeleted(record, collection);
    syncPayrollExpense(record).catch((error) => console.error("Payroll expense archive failed", error));
    if (window.constructoCloud?.enabled) constructoCloud.archiveCompanyRecord(tenantId(), "payroll", record.id, record.deletedAt);
    audit("deleted", collection, record, { oldData, newData: record });
    persist();
    showToast(t("deleted"));
    render();
    return;
  }
  if (collection === "extracts") {
    markRecordDeleted(record, collection);
    syncRevenueForExtract(record);
    if (window.constructoCloud?.enabled) {
      constructoCloud.archiveCompanyRecord(tenantId(), "extracts", record.id, record.deletedAt);
      const revenue = state.data.revenues.find((item) => item.extractId === record.id);
      if (revenue) constructoCloud.archiveCompanyRecord(tenantId(), "revenues", revenue.id, revenue.deletedAt);
    }
    audit("deleted", collection, record, { oldData, newData: record });
    persist();
    showToast(t("deleted"));
    render();
    return;
  }
  if (collection === "expenses" && record.useCustody && record.custodyId && !record.custodyReversedAt) {
    const snapshot = {
      custodyAccounts: structuredClone(state.data.custodyAccounts),
      custodyTransactions: structuredClone(state.data.custodyTransactions)
    };
    try {
      adjustCustody(record.custodyId, Number(record.amount || 0), {
        type: "expense_reversal",
        expenseId: record.id,
        description: record.description || record.category
      });
      record.custodyReversedAt = new Date().toISOString();
      if (window.constructoCloud?.enabled) {
        constructoCloud.archiveExpenseWithCustodyTransaction({
          companyId: tenantId(),
          expense: record,
          restore: false,
          movement: state.data.custodyTransactions[0]
        })
          .catch((error) => console.error("Expense archive transaction failed", error));
      }
    } catch (error) {
      state.data.custodyAccounts = snapshot.custodyAccounts;
      state.data.custodyTransactions = snapshot.custodyTransactions;
      showToast(error.message);
      return;
    }
  }
  markRecordDeleted(record, collection);
  if (collection === "contractorSurveys") {
    syncContractorSurveyWork(record).catch((error) => console.error("Contractor survey work archive failed", error));
  }
  if (collection === "employees") {
    record.archivedAt = record.deletedAt;
    record.status = "resigned";
  }
  if (collection === "users") record.status = "suspended";
  audit("deleted", collection, record, { oldData, newData: record });
  if (window.constructoCloud?.enabled && collection === "expenses" && (!record.useCustody || !record.custodyId)) {
    constructoCloud.archiveCompanyRecord(tenantId(), "expenses", record.id, record.deletedAt);
  } else if (window.constructoCloud?.enabled && !["users", "expenses"].includes(collection)) {
    constructoCloud.archiveCompanyRecord(tenantId(), collection, record.id, record.deletedAt);
  }
  if (window.constructoCloud?.enabled && collection === "users") {
    constructoCloud.updateManagedUser(id, {
      status: "suspended",
      isDeleted: true,
      deletedAt: record.deletedAt,
      deletedBy: record.deletedBy,
      deletedByUserId: record.deletedByUserId,
      deletedByUserName: record.deletedByUserName,
      deletedByRole: record.deletedByRole,
      deleteSourcePage: record.deleteSourcePage,
      statusBeforeDelete: record.statusBeforeDelete
    }).catch((error) => console.error("User archive failed", error));
  }
  persist();
  showToast(t("deleted"));
  render();
}

function restoreRecord(collection, id) {
  if (!canRestoreEntity(collection)) {
    showToast(t("unauthorized"));
    return;
  }
  const record = state.data[collection].find((item) => item.id === id);
  if (!record) return;
  const oldData = structuredClone(record);
  if (collection === "siteReports") {
    markRecordRestored(record);
    audit("restored", collection, record, { oldData, newData: record });
    if (window.constructoCloud?.enabled) {
      const reportMetadata = {
        ...record,
        images: (record.images || []).map(({ id: imageId, name, type, size, reportId, sortOrder }) => ({
          id: imageId, name, type, size, reportId, sortOrder
        }))
      };
      constructoCloud.saveCompanyRecord(tenantId(), "siteReports", reportMetadata);
      constructoCloud.replaceCompanyModule(tenantId(), "siteReportImages", allActiveSiteReportImages());
    }
    persist();
    showToast(t("restored"));
    render();
    return;
  }
  if (collection === "payroll") {
    markRecordRestored(record);
    syncPayrollExpense(record).catch((error) => console.error("Payroll expense restore failed", error));
    if (window.constructoCloud?.enabled) constructoCloud.saveCompanyRecord(tenantId(), "payroll", record);
    audit("restored", collection, record, { oldData, newData: record });
    persist();
    showToast(t("restored"));
    render();
    return;
  }
  if (collection === "extracts") {
    markRecordRestored(record);
    syncRevenueForExtract(record);
    if (window.constructoCloud?.enabled) {
      constructoCloud.saveCompanyRecord(tenantId(), "extracts", record);
      const revenue = state.data.revenues.find((item) => item.extractId === record.id);
      if (revenue) constructoCloud.saveCompanyRecord(tenantId(), "revenues", revenue);
    }
    audit("restored", collection, record, { oldData, newData: record });
    persist();
    showToast(t("restored"));
    render();
    return;
  }
  if (collection === "expenses" && record.useCustody && record.custodyId && record.custodyReversedAt) {
    try {
      adjustCustody(record.custodyId, -Number(record.amount || 0), {
        type: "expense",
        expenseId: record.id,
        description: record.description || record.category
      });
      delete record.custodyReversedAt;
      record.custodyBalanceAfter = custodyById(record.custodyId)?.balance;
      if (window.constructoCloud?.enabled) {
        constructoCloud.archiveExpenseWithCustodyTransaction({
          companyId: tenantId(),
          expense: record,
          restore: true,
          movement: state.data.custodyTransactions[0]
        })
          .catch((error) => console.error("Expense restore transaction failed", error));
      }
    } catch (error) {
      showToast(error.message);
      return;
    }
  }
  markRecordRestored(record);
  if (collection === "contractorSurveys") {
    syncContractorSurveyWork(record).catch((error) => console.error("Contractor survey work restore failed", error));
  }
  if (collection === "companies") record.status = record.status === "suspended" ? "active" : record.status;
  if (collection === "users") record.status = record.status === "suspended" ? "active" : record.status;
  audit("restored", collection, record, { oldData, newData: record });
  if (window.constructoCloud?.enabled && collection === "companies") {
    constructoCloud.updateCompanyProfile(record.id, {
      isDeleted: false,
      deletedAt: null,
      status: record.status,
      updatedAt: record.updatedAt,
      updatedBy: record.updatedBy
    });
    constructoCloud.updateCompanyAccess(record.id, { status: record.status });
  } else if (window.constructoCloud?.enabled && collection === "users") {
    constructoCloud.updateManagedUser(record.id, {
      isDeleted: false,
      deletedAt: null,
      status: record.status
    });
  } else if (window.constructoCloud?.enabled && ["joinRequests", "companyMessages"].includes(collection)) {
    constructoCloud.restoreGlobalRecord(collection, record);
  } else if (window.constructoCloud?.enabled && collection === "expenses" && (!record.useCustody || !record.custodyId)) {
    constructoCloud.saveCompanyRecord(tenantId(), "expenses", record);
  } else if (window.constructoCloud?.enabled && !["expenses", "companies", "users", "joinRequests", "companyMessages"].includes(collection)) {
    constructoCloud.saveCompanyRecord(tenantId(), collection, record);
  }
  persist();
  showToast(t("restored"));
  render();
}

async function permanentlyDeleteRecord(collection, id) {
  if (currentRole() !== "masterAdmin") {
    showToast(t("unauthorized"));
    return;
  }
  const record = findEntityRecord(collection, id);
  if (!record || !recordIsDeleted(record)) return;
  const confirmed = window.confirm(state.lang === "ar"
    ? "سيتم حذف هذا العنصر نهائياً من قاعدة البيانات ولا يمكن استعادته. هل أنت متأكد؟"
    : "This item will be permanently removed from the database and cannot be restored. Continue?");
  if (!confirmed) return;
  const oldData = structuredClone(record);
  try {
    if (window.constructoCloud?.enabled) {
      await constructoCloud.permanentlyDeleteRecord(
        record.companyId || record.tenantId || tenantId(),
        collection,
        id
      );
    }
    state.data[collection] = (state.data[collection] || []).filter((item) => item.id !== id);
    audit("permanentlyDeleted", collection, oldData, { oldData, newData: null });
    persist();
    showToast(t("permanentlyDeleted"));
    render();
  } catch (error) {
    console.error("Permanent deletion failed", error);
    showToast(error.message || t("failed"));
  }
}

function reportCompanyName() {
  return currentCompany()?.name || (state.lang === "ar" ? "كل الشركات" : "All companies");
}

function reportFilteredRecords(collection, selectedRecords = null) {
  if (selectedRecords) return selectedRecords.filter((record) => !recordIsDeleted(record));
  const query = searchText.trim().toLowerCase();
  return tenantRecords(collection).filter((record) =>
    !query || JSON.stringify(record).toLowerCase().includes(query)
  );
}

function reportValue(value, field = "") {
  if (value === undefined || value === null || value === "") return "";
  if (field === "projectId") return projectById(value)?.name || value;
  if (field === "employeeId") return employeeById(value)?.name || value;
  if (typeof value === "boolean") return value ? (state.lang === "ar" ? "نعم" : "Yes") : (state.lang === "ar" ? "لا" : "No");
  if (translations[state.lang][value]) return t(value);
  return value;
}

function makeReport(title, slug, columns, rows, totals = [], sheets = null) {
  return {
    title,
    slug,
    company: reportCompanyName(),
    generatedAt: new Date(),
    columns,
    rows,
    totals,
    sheets
  };
}

function payrollReport(selectedEmployeeIds = null) {
  const month = state.payrollMonth || currentMonthKey();
  const employees = tenantRecords("employees").filter((employee) =>
    employee.status !== "resigned" &&
    (!selectedEmployeeIds || selectedEmployeeIds.includes(employee.id)) &&
    (!searchText || JSON.stringify(employee).toLowerCase().includes(searchText.toLowerCase()))
  );
  const summaries = employees.map((employee) => payrollForEmployee(employee, month));
  const columns = [
    { key: "employee", label: state.lang === "ar" ? "اسم الموظف" : "Employee" },
    { key: "jobTitle", label: state.lang === "ar" ? "الوظيفة" : "Job title" },
    { key: "baseSalary", label: t("baseSalary"), type: "number" },
    { key: "allowances", label: state.lang === "ar" ? "البدلات" : "Allowances", type: "number" },
    { key: "unsettledCustody", label: state.lang === "ar" ? "عهدة لم يتم تصفيتها" : "Unsettled custody", type: "number" },
    { key: "deductions", label: state.lang === "ar" ? "الخصومات" : "Deductions", type: "number" },
    { key: "netSalary", label: t("netSalary"), type: "number" },
    { key: "status", label: state.lang === "ar" ? "حالة الدفع" : "Payment status" },
    { key: "paymentDate", label: state.lang === "ar" ? "تاريخ الدفع" : "Payment date" },
    { key: "notes", label: t("notes") }
  ];
  const rows = summaries.map((item) => ({
    employee: item.employee.name,
    jobTitle: item.employee.jobTitle,
    baseSalary: item.baseSalary,
    allowances: Number(item.bonuses || 0) + Number(item.overtime || 0),
    unsettledCustody: Number(item.unsettledCustody || 0),
    deductions: Number(item.absenceDeduction || 0) + Number(item.advances || 0) + Number(item.administrativeDeductions || 0) + Number(item.unsettledCustody || 0),
    netSalary: item.netSalary,
    status: t(item.status),
    paymentDate: item.payrollRecord?.paymentDate || "",
    notes: item.payrollRecord?.notes || ""
  }));
  return makeReport(
    `${t("payroll")} - ${month}`,
    `payroll-${month}`,
    columns,
    rows,
    [
      [state.lang === "ar" ? "إجمالي الرواتب" : "Total salaries", rows.reduce((sum, row) => sum + row.baseSalary + row.allowances, 0)],
      [state.lang === "ar" ? "إجمالي الخصومات" : "Total deductions", rows.reduce((sum, row) => sum + row.deductions, 0)],
      [state.lang === "ar" ? "إجمالي صافي الرواتب" : "Total net payroll", rows.reduce((sum, row) => sum + row.netSalary, 0)],
      [state.lang === "ar" ? "عدد الموظفين" : "Employee count", rows.length]
    ]
  );
}

function employeesReport(selectedRecords = null) {
  const records = reportFilteredRecords("employees", selectedRecords);
  const columns = [
    { key: "name", label: state.lang === "ar" ? "الاسم" : "Name" },
    { key: "jobTitle", label: state.lang === "ar" ? "المهنة" : "Job title" },
    { key: "phone", label: state.lang === "ar" ? "رقم الجوال" : "Phone" },
    { key: "hireDate", label: t("hireDate") },
    { key: "salary", label: state.lang === "ar" ? "الراتب" : "Salary", type: "number" },
    { key: "status", label: t("status") }
  ];
  const rows = records.map((record) => ({
    name: record.name,
    jobTitle: record.jobTitle,
    phone: record.phone,
    hireDate: record.hireDate,
    salary: Number(record.salary || 0),
    status: t(record.status)
  }));
  return makeReport(t("employees"), "employees", columns, rows, [
    [state.lang === "ar" ? "عدد الموظفين" : "Employee count", rows.length],
    [state.lang === "ar" ? "إجمالي الرواتب الأساسية" : "Total base salaries", rows.reduce((sum, row) => sum + row.salary, 0)]
  ]);
}

function expensesReport(selectedRecords = null) {
  const records = reportFilteredRecords("expenses", selectedRecords);
  const columns = [
    { key: "date", label: t("date") },
    { key: "project", label: t("project") },
    { key: "category", label: t("expenseType") },
    { key: "description", label: state.lang === "ar" ? "الوصف" : "Description" },
    { key: "amount", label: state.lang === "ar" ? "المبلغ" : "Amount", type: "number" },
    { key: "paymentMethod", label: t("paymentMethod") }
  ];
  const rows = records.map((record) => ({
    date: record.date,
    project: record.project || projectById(record.projectId)?.name || "",
    category: t(record.category),
    description: record.description || "",
    amount: Number(record.amount || 0),
    paymentMethod: t(record.paymentMethod)
  }));
  return makeReport(t("expenses"), "expenses", columns, rows, [
    [state.lang === "ar" ? "إجمالي المصروفات" : "Total expenses", rows.reduce((sum, row) => sum + row.amount, 0)],
    [state.lang === "ar" ? "عدد العمليات" : "Transaction count", rows.length]
  ]);
}

function revenuesReport(selectedRecords = null) {
  let records = selectedRecords || tenantRecords("revenues");
  if (!selectedRecords && revenuePaymentFilter) records = records.filter((record) => record.paymentMethod === revenuePaymentFilter);
  const columns = [
    { key: "date", label: t("date") },
    { key: "project", label: t("project") },
    { key: "extractNumber", label: t("extractNumber") },
    { key: "description", label: state.lang === "ar" ? "الوصف" : "Description" },
    { key: "amount", label: state.lang === "ar" ? "المبلغ" : "Amount", type: "number" }
  ];
  const rows = records.map((record) => ({
    date: record.date,
    project: record.project || projectById(record.projectId)?.name || "",
    extractNumber: record.extractNumber || "",
    description: record.notes || `${t("extracts")} ${record.extractNumber || ""}`,
    amount: Number(record.amount || 0)
  }));
  return makeReport(t("revenuesList"), "revenues", columns, rows, [
    [state.lang === "ar" ? "إجمالي الإيرادات" : "Total revenue", rows.reduce((sum, row) => sum + row.amount, 0)],
    [state.lang === "ar" ? "عدد العمليات" : "Transaction count", rows.length]
  ]);
}

function custodyReport(selectedAccountIds = null) {
  const transactions = tenantRecords("custodyTransactions");
  const columns = [
    { key: "employee", label: state.lang === "ar" ? "اسم الموظف" : "Employee" },
    { key: "date", label: state.lang === "ar" ? "تاريخ العهدة" : "Custody date" },
    { key: "received", label: state.lang === "ar" ? "مبلغ العهدة" : "Custody amount", type: "number" },
    { key: "withdrawn", label: state.lang === "ar" ? "المسحوب" : "Withdrawn", type: "number" },
    { key: "remaining", label: state.lang === "ar" ? "المتبقي" : "Remaining", type: "number" },
    { key: "notes", label: t("notes") }
  ];
  const rows = tenantRecords("custodyAccounts")
    .filter((account) => !selectedAccountIds || selectedAccountIds.includes(account.id))
    .map((account) => ({
    employee: employeeById(account.employeeId)?.name || account.employeeId,
    date: String(account.createdAt || "").slice(0, 10),
    received: Number(account.totalReceived || 0),
    withdrawn: custodyExpenseTotal(transactions.filter((item) => item.custodyId === account.id)),
    remaining: Number(account.balance || 0),
    notes: account.notes || account.reason || ""
    }));
  return makeReport(t("custody"), "custody", columns, rows, [
    [t("totalCustodyReceived"), rows.reduce((sum, row) => sum + row.received, 0)],
    [t("totalCustodyExpenses"), rows.reduce((sum, row) => sum + row.withdrawn, 0)],
    [t("remainingBalance"), rows.reduce((sum, row) => sum + row.remaining, 0)]
  ]);
}

function fixedAssetsReport(selectedRecords = null) {
  const records = reportFilteredRecords("fixedAssets", selectedRecords);
  const columns = [
    { key: "assetType", label: t("assetType") },
    { key: "assetName", label: state.lang === "ar" ? "الاسم" : "Name" },
    { key: "assetCode", label: state.lang === "ar" ? "الرقم" : "Number" },
    { key: "purchaseDate", label: t("purchaseDate") },
    { key: "purchaseValue", label: state.lang === "ar" ? "القيمة" : "Value", type: "number" },
    { key: "licenseExpiryDate", label: t("licenseExpiryDate") },
    { key: "status", label: t("status") }
  ];
  const rows = records.map((record) => ({
    assetType: t(record.assetType),
    assetName: record.assetName,
    assetCode: record.assetCode,
    purchaseDate: record.purchaseDate,
    purchaseValue: Number(record.purchaseValue || 0),
    licenseExpiryDate: record.licenseExpiryDate || "",
    status: t(record.status)
  }));
  return makeReport(t("fixedAssets"), "fixed-assets", columns, rows, [
    [state.lang === "ar" ? "إجمالي قيمة الأصول" : "Total asset value", rows.reduce((sum, row) => sum + row.purchaseValue, 0)],
    [state.lang === "ar" ? "عدد الأصول" : "Asset count", rows.length]
  ]);
}

function projectExpensesReport(projectId) {
  const project = projectById(projectId);
  const records = projectExpenseReportRows(projectId);
  const columns = [
    { key: "date", label: t("date") },
    { key: "category", label: t("expenseType") },
    { key: "description", label: state.lang === "ar" ? "الوصف" : "Description" },
    { key: "amount", label: state.lang === "ar" ? "المبلغ" : "Amount", type: "number" },
    { key: "paymentMethod", label: t("paymentMethod") },
    { key: "createdBy", label: state.lang === "ar" ? "سجلها" : "Created by" },
    { key: "notes", label: t("notes") }
  ];
  const rows = records.map((record) => ({
    date: record.date,
    category: t(record.category),
    description: record.description || "",
    amount: Number(record.amount || 0),
    paymentMethod: t(record.paymentMethod),
    createdBy: record.createdBy || "",
    notes: record.notes || ""
  }));
  return makeReport(`${t("projectExpenseReport")} - ${project?.name || ""}`, `project-expenses-${projectId}`, columns, rows, [
    [t("totalProjectExpenses"), rows.reduce((sum, row) => sum + row.amount, 0)],
    [state.lang === "ar" ? "عدد العمليات" : "Transaction count", rows.length]
  ]);
}

function contractorExcelReport(contractorId) {
  const contractor = state.data.partners.find((item) => item.id === contractorId);
  const summary = contractorSummary(contractorId);
  const works = filterContractorWorks(summary.works);
  const payments = filterContractorPayments(summary.payments);
  const workColumns = [
    { key: "contractor", label: t("contractorName") },
    { key: "work", label: state.lang === "ar" ? "العمل" : "Work" },
    { key: "quantity", label: t("quantity"), type: "number" },
    { key: "unitPrice", label: t("unitPrice"), type: "number" },
    { key: "total", label: t("total"), type: "number" },
    { key: "paid", label: state.lang === "ar" ? "المدفوع" : "Paid", type: "number" },
    { key: "remaining", label: state.lang === "ar" ? "المتبقي" : "Remaining", type: "number" }
  ];
  const workRows = (works.length ? works : [{}]).map((record, index) => ({
    contractor: contractor?.name || "",
    work: record.description || "",
    quantity: Number(record.quantity || 0),
    unitPrice: Number(record.unitPrice || 0),
    total: Number(record.total || 0),
    paid: index === 0 ? summary.totalPayments : 0,
    remaining: index === 0 ? summary.netDue : 0
  }));
  const paymentColumns = [
    { key: "date", label: t("paymentDate") },
    { key: "amount", label: state.lang === "ar" ? "المبلغ" : "Amount", type: "number" },
    { key: "paymentMethod", label: t("paymentMethod") },
    { key: "receiptNumber", label: t("receiptNumber") },
    { key: "notes", label: t("notes") }
  ];
  const deductionColumns = [
    { key: "date", label: t("deductionDate") },
    { key: "reason", label: t("deductionReason") },
    { key: "amount", label: state.lang === "ar" ? "المبلغ" : "Amount", type: "number" },
    { key: "notes", label: t("notes") }
  ];
  const totals = [
    [t("totalWorks"), summary.totalWorks],
    [state.lang === "ar" ? "إجمالي الحصر" : "Total surveys", summary.totalSurveyValue],
    [state.lang === "ar" ? "الحصر المحتسب ضمن الأعمال" : "Surveys included in works", summary.includedSurveyValue],
    [t("totalPayments"), summary.totalPayments],
    [t("totalDeductions"), summary.totalDeductions],
    [t("netContractorDue"), summary.netDue]
  ];
  const report = makeReport(`${t("contractorProfile")} - ${contractor?.name || ""}`, `contractor-${contractorId}`, workColumns, workRows, totals);
  report.sheets = [
    { name: state.lang === "ar" ? "الأعمال" : "Works", title: report.title, columns: workColumns, rows: workRows, totals },
    {
      name: state.lang === "ar" ? "الحصر" : "Surveys",
      title: `${state.lang === "ar" ? "حصر المقاول" : "Contractor surveys"} - ${contractor?.name || ""}`,
      columns: [
        { key: "surveyNumber", label: state.lang === "ar" ? "رقم الحصر" : "Survey no." },
        { key: "surveyDate", label: t("date") },
        { key: "project", label: t("project") },
        { key: "itemName", label: state.lang === "ar" ? "البند" : "Item" },
        { key: "unit", label: state.lang === "ar" ? "الوحدة" : "Unit" },
        { key: "quantity", label: t("quantity"), type: "number" },
        { key: "total", label: t("total"), type: "number" },
        { key: "mode", label: state.lang === "ar" ? "طريقة الاحتساب" : "Accounting mode" }
      ],
      rows: summary.surveys.map((record) => ({
        surveyNumber: record.surveyNumber,
        surveyDate: record.surveyDate,
        project: projectById(record.projectId)?.name || record.project || "",
        itemName: record.itemName,
        unit: surveyUnitText(record.unit),
        quantity: Number(record.quantity || 0),
        total: Number(record.total || 0),
        mode: record.includeInWorks ? (state.lang === "ar" ? "محتسب ضمن الأعمال" : "Included in works") : (state.lang === "ar" ? "حصر فقط" : "Survey only")
      })),
      totals: [
        [state.lang === "ar" ? "إجمالي الحصر" : "Total surveys", summary.totalSurveyValue],
        [state.lang === "ar" ? "المحتسب ضمن الأعمال" : "Included in works", summary.includedSurveyValue]
      ]
    },
    {
      name: state.lang === "ar" ? "الدفعات" : "Payments",
      title: `${t("contractorPayments")} - ${contractor?.name || ""}`,
      columns: paymentColumns,
      rows: payments.map((record) => ({ ...record, amount: Number(record.amount || 0), paymentMethod: t(record.paymentMethod) })),
      totals: [[t("totalPayments"), payments.reduce((sum, record) => sum + Number(record.amount || 0), 0)]]
    },
    {
      name: state.lang === "ar" ? "الخصومات" : "Deductions",
      title: `${t("contractorDeductions")} - ${contractor?.name || ""}`,
      columns: deductionColumns,
      rows: summary.deductions.map((record) => ({ ...record, amount: Number(record.amount || 0) })),
      totals: [[t("totalDeductions"), summary.totalDeductions]]
    }
  ];
  return report;
}

function genericCollectionReport(collection, selectedRecords = null) {
  const definition = moduleDefs.find((item) => item.collection === collection);
  const schema = schemas[collection] || [];
  const fields = schema.filter(([, , type]) => !["hidden", "image", "file", "multiImage"].includes(type)).slice(0, 7);
  const columns = fields.map(([field]) => ({ key: field, label: labelFor(field), type: fields.find(([name]) => name === field)?.[2] === "number" ? "number" : "text" }));
  const rows = reportFilteredRecords(collection, selectedRecords).map((record) =>
    Object.fromEntries(columns.map((column) => [column.key, reportValue(record[column.key], column.key)]))
  );
  const amountKeys = columns.filter((column) => column.type === "number").map((column) => column.key);
  const totals = [[state.lang === "ar" ? "إجمالي عدد السجلات" : "Total records", rows.length]];
  amountKeys.forEach((key) => totals.push([`${state.lang === "ar" ? "إجمالي" : "Total"} ${columns.find((column) => column.key === key).label}`, rows.reduce((sum, row) => sum + Number(row[key] || 0), 0)]));
  return makeReport(definition ? t(definition.titleKey) : collection, collection, columns, rows, totals);
}

function reportForCollection(collection, selectedRecords = null) {
  if (collection === "employees") return employeesReport(selectedRecords);
  if (collection === "expenses") return expensesReport(selectedRecords);
  if (collection === "fixedAssets") return fixedAssetsReport(selectedRecords);
  if (collection === "revenues") return revenuesReport(selectedRecords);
  if (collection === "payroll") return payrollReport();
  return genericCollectionReport(collection, selectedRecords);
}

function currentPageReport() {
  if (modal?.type === "contractorProfile") return contractorExcelReport(modal.contractorId);
  if (modal?.type === "projectProfile") return projectExpensesReport(modal.projectId);
  if (state.activeModule === "payroll") return payrollReport();
  if (state.activeModule === "advances") return custodyReport();
  if (state.activeModule === "dashboard" && currentRole() !== "masterAdmin") return revenuesReport();
  return reportForCollection(activeDef().collection || (currentRole() === "masterAdmin" ? "companies" : "projects"));
}

function xmlEscape(value) {
  return String(value ?? "").replace(/[<>&"']/g, (char) => ({
    "<": "&lt;",
    ">": "&gt;",
    "&": "&amp;",
    '"': "&quot;",
    "'": "&apos;"
  }[char]));
}

function reportCellXml(value, type = "text", style = null) {
  const isNumber = type === "number" && Number.isFinite(Number(value));
  const dataType = isNumber ? "Number" : "String";
  const dataValue = isNumber ? Number(value) : value;
  return `<Cell${style ? ` ss:StyleID="${style}"` : ""}><Data ss:Type="${dataType}">${xmlEscape(dataValue)}</Data></Cell>`;
}

function safeSheetName(value) {
  return String(value || "Report").replace(/[\\/*?:[\]]/g, " ").slice(0, 31) || "Report";
}

function excelColumnWidth(column, rows) {
  const values = [column.label, ...rows.slice(0, 100).map((row) => row[column.key])];
  const length = Math.max(...values.map((value) => String(value ?? "").length), 10);
  return Math.min(240, Math.max(80, length * 8));
}

function excelWorksheetXml(report, sheet) {
  const columns = sheet.columns || report.columns;
  const rows = sheet.rows || [];
  const totals = sheet.totals || [];
  const columnCount = Math.max(columns.length, 1);
  const headerRow = 7;
  const lastDataRow = headerRow + Math.max(rows.length, 1);
  const summaryText = totals.map(([label, value]) => `${label}: ${typeof value === "number" ? money(value) : value}`).join(" | ");
  const dataRows = rows.length
    ? rows.map((row) => `<Row>${columns.map((column) => reportCellXml(row[column.key], column.type, column.type === "number" ? "Money" : "Text")).join("")}</Row>`).join("")
    : `<Row><Cell ss:MergeAcross="${columnCount - 1}" ss:StyleID="Text"><Data ss:Type="String">${xmlEscape(t("noData"))}</Data></Cell></Row>`;
  const totalRows = totals.map(([label, value]) => {
    const numberStyle = /عدد|count|records/i.test(String(label)) ? "SummaryNumber" : "SummaryMoney";
    return `<Row><Cell ss:MergeAcross="${Math.max(0, columnCount - 2)}" ss:StyleID="SummaryLabel"><Data ss:Type="String">${xmlEscape(label)}</Data></Cell>${reportCellXml(value, typeof value === "number" ? "number" : "text", typeof value === "number" ? numberStyle : "SummaryLabel")}</Row>`;
  }).join("");
  return `
    <Worksheet ss:Name="${xmlEscape(safeSheetName(sheet.name || sheet.title || report.title))}">
      <Table>
        ${columns.map((column) => `<Column ss:AutoFitWidth="0" ss:Width="${excelColumnWidth(column, rows)}"/>`).join("")}
        <Row ss:Height="30"><Cell ss:MergeAcross="${columnCount - 1}" ss:StyleID="Title"><Data ss:Type="String">${xmlEscape(sheet.title || report.title)}</Data></Cell></Row>
        <Row><Cell ss:MergeAcross="${columnCount - 1}" ss:StyleID="Meta"><Data ss:Type="String">${xmlEscape(`${state.lang === "ar" ? "اسم الشركة" : "Company"}: ${report.company}`)}</Data></Cell></Row>
        <Row><Cell ss:MergeAcross="${columnCount - 1}" ss:StyleID="Meta"><Data ss:Type="String">${xmlEscape(`${state.lang === "ar" ? "تاريخ ووقت الإنشاء" : "Generated at"}: ${report.generatedAt.toLocaleString(state.lang === "ar" ? "ar-EG" : "en-US")}`)}</Data></Cell></Row>
        <Row><Cell ss:MergeAcross="${columnCount - 1}" ss:StyleID="Meta"><Data ss:Type="String">${xmlEscape(`${state.lang === "ar" ? "إجمالي عدد السجلات" : "Total records"}: ${rows.length}`)}</Data></Cell></Row>
        <Row><Cell ss:MergeAcross="${columnCount - 1}" ss:StyleID="Meta"><Data ss:Type="String">${xmlEscape(summaryText)}</Data></Cell></Row>
        <Row/>
        <Row ss:StyleID="Header">${columns.map((column) => reportCellXml(column.label, "text", "Header")).join("")}</Row>
        ${dataRows}
        <Row/>
        ${totalRows}
      </Table>
      <WorksheetOptions xmlns="urn:schemas-microsoft-com:office:excel">
        ${state.lang === "ar" ? "<DisplayRightToLeft/>" : ""}
        <FreezePanes/><FrozenNoSplit/><SplitHorizontal>${headerRow}</SplitHorizontal><TopRowBottomPane>${headerRow}</TopRowBottomPane>
        <ProtectObjects>False</ProtectObjects><ProtectScenarios>False</ProtectScenarios>
      </WorksheetOptions>
      <AutoFilter x:Range="R${headerRow}C1:R${lastDataRow}C${columnCount}" xmlns="urn:schemas-microsoft-com:office:excel"/>
    </Worksheet>
  `;
}

function excelWorkbookXml(report) {
  const sheets = report.sheets || [{ name: report.title, title: report.title, columns: report.columns, rows: report.rows, totals: report.totals }];
  return `<?xml version="1.0" encoding="UTF-8"?>
<?mso-application progid="Excel.Sheet"?>
<Workbook xmlns="urn:schemas-microsoft-com:office:spreadsheet"
 xmlns:o="urn:schemas-microsoft-com:office:office"
 xmlns:x="urn:schemas-microsoft-com:office:excel"
 xmlns:ss="urn:schemas-microsoft-com:office:spreadsheet">
 <DocumentProperties xmlns="urn:schemas-microsoft-com:office:office"><Author>CONSTRUCTO AI ERP</Author><Created>${new Date().toISOString()}</Created></DocumentProperties>
 <Styles>
  <Style ss:ID="Default" ss:Name="Normal"><Alignment ss:Vertical="Center"${state.lang === "ar" ? ' ss:Horizontal="Right"' : ""}/><Font ss:FontName="Segoe UI" ss:Size="10"/><Borders/><Interior/><NumberFormat/><Protection/></Style>
  <Style ss:ID="Title"><Alignment ss:Horizontal="Center" ss:Vertical="Center"/><Font ss:FontName="Segoe UI" ss:Size="16" ss:Bold="1" ss:Color="#FFFFFF"/><Interior ss:Color="#0F766E" ss:Pattern="Solid"/></Style>
  <Style ss:ID="Meta"><Font ss:FontName="Segoe UI" ss:Size="10" ss:Color="#334155"/><Interior ss:Color="#F1F5F9" ss:Pattern="Solid"/></Style>
  <Style ss:ID="Header"><Alignment ss:Horizontal="Center" ss:Vertical="Center" ss:WrapText="1"/><Font ss:FontName="Segoe UI" ss:Bold="1" ss:Color="#FFFFFF"/><Interior ss:Color="#155E75" ss:Pattern="Solid"/><Borders><Border ss:Position="Bottom" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#D9E1EA"/></Borders></Style>
  <Style ss:ID="Text"><Alignment ss:Vertical="Center" ss:WrapText="1"/><Borders><Border ss:Position="Bottom" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#E2E8F0"/></Borders></Style>
  <Style ss:ID="Money"><Alignment ss:Vertical="Center"/><NumberFormat ss:Format="#,##0.00"/><Borders><Border ss:Position="Bottom" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#E2E8F0"/></Borders></Style>
  <Style ss:ID="SummaryLabel"><Font ss:FontName="Segoe UI" ss:Bold="1"/><Interior ss:Color="#E8F7F2" ss:Pattern="Solid"/></Style>
  <Style ss:ID="SummaryMoney"><Font ss:FontName="Segoe UI" ss:Bold="1" ss:Color="#0F766E"/><NumberFormat ss:Format="#,##0.00"/><Interior ss:Color="#E8F7F2" ss:Pattern="Solid"/></Style>
  <Style ss:ID="SummaryNumber"><Font ss:FontName="Segoe UI" ss:Bold="1" ss:Color="#0F766E"/><NumberFormat ss:Format="0"/><Interior ss:Color="#E8F7F2" ss:Pattern="Solid"/></Style>
 </Styles>
 ${sheets.map((sheet) => excelWorksheetXml(report, sheet)).join("")}
</Workbook>`;
}

function safeReportFileName(value) {
  return String(value || "report").replace(/[<>:"/\\|?*\u0000-\u001F]/g, "-").replace(/\s+/g, "-");
}

function downloadExcelReport(report) {
  if (!canExportModule(state.activeModule, "excel")) {
    showToast(t("unauthorized"));
    return;
  }
  const workbookXml = excelWorkbookXml(report);
  const parserError = new DOMParser().parseFromString(workbookXml, "application/xml").querySelector("parsererror");
  if (parserError) {
    console.error("[Reports] Invalid Excel workbook XML.", parserError.textContent);
    showToast(state.lang === "ar" ? "تعذر إنشاء ملف Excel" : "Could not create the Excel file");
    return;
  }
  document.documentElement.dataset.lastExcelReport = JSON.stringify({
    title: report.title,
    records: (report.sheets || [{ rows: report.rows }]).reduce((sum, sheet) => sum + (sheet.rows || []).length, 0),
    sheets: (report.sheets || [{}]).length,
    generatedAt: new Date().toISOString()
  });
  const blob = new Blob([`\uFEFF${workbookXml}`], { type: "application/vnd.ms-excel;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `${safeReportFileName(report.slug)}-${todayKey()}.xls`;
  link.click();
  URL.revokeObjectURL(url);
  audit("exported", state.activeModule, { id: crypto.randomUUID(), companyId: tenantId(), name: `${report.title} Excel` });
  persist();
}

function printReportHtml(report) {
  const sheets = report.sheets || [{ title: report.title, columns: report.columns, rows: report.rows, totals: report.totals }];
  return `<!doctype html><html lang="${state.lang}" dir="${translations[state.lang].dir}"><head><meta charset="utf-8"><title>${escapeHtml(report.title)}</title><style>
    body{font-family:Segoe UI,Tahoma,Arial,sans-serif;color:#17212b;margin:24px;direction:${translations[state.lang].dir}}
    h1{font-size:22px;margin:0 0 8px;color:#0f766e}h2{font-size:17px;margin:26px 0 8px}.meta{color:#64748b;margin:3px 0}
    table{width:100%;border-collapse:collapse;margin-top:12px;font-size:12px}th,td{border:1px solid #d9e1ea;padding:7px;text-align:start;vertical-align:top}
    th{background:#155e75;color:white}.totals{margin-top:12px;display:flex;flex-wrap:wrap;gap:8px}.total{border:1px solid #b9ddd8;background:#e8f7f2;padding:8px 12px;font-weight:700}
    @page{size:auto;margin:12mm}@media print{body{margin:0}h2{break-before:page}.sheet:first-of-type h2{break-before:auto}}
  </style></head><body>
    <h1>${escapeHtml(report.title)}</h1>
    <p class="meta">${state.lang === "ar" ? "اسم الشركة" : "Company"}: ${escapeHtml(report.company)}</p>
    <p class="meta">${state.lang === "ar" ? "تاريخ ووقت الإنشاء" : "Generated at"}: ${escapeHtml(report.generatedAt.toLocaleString(state.lang === "ar" ? "ar-EG" : "en-US"))}</p>
    ${sheets.map((sheet, index) => `<section class="sheet">${sheets.length > 1 ? `<h2>${escapeHtml(sheet.title || sheet.name || `${report.title} ${index + 1}`)}</h2>` : ""}
      <p class="meta">${state.lang === "ar" ? "إجمالي عدد السجلات" : "Total records"}: ${(sheet.rows || []).length}</p>
      <table><thead><tr>${sheet.columns.map((column) => `<th>${escapeHtml(column.label)}</th>`).join("")}</tr></thead><tbody>
      ${(sheet.rows || []).map((row) => `<tr>${sheet.columns.map((column) => `<td>${escapeHtml(column.type === "number" ? money(row[column.key]) : row[column.key] || "-")}</td>`).join("")}</tr>`).join("") || `<tr><td colspan="${sheet.columns.length}">${t("noData")}</td></tr>`}
      </tbody></table><div class="totals">${(sheet.totals || []).map(([label, value]) => `<div class="total">${escapeHtml(label)}: ${escapeHtml(typeof value === "number" ? money(value) : value)}</div>`).join("")}</div>
    </section>`).join("")}
  </body></html>`;
}

function printReport(report) {
  if (!canExportModule(state.activeModule, "pdf")) {
    showToast(t("unauthorized"));
    return;
  }
  const popup = window.open("", "_blank");
  if (!popup) {
    showToast(state.lang === "ar" ? "اسمح بالنوافذ المنبثقة للطباعة" : "Allow pop-ups to print the report");
    return;
  }
  popup.opener = null;
  popup.document.open();
  popup.document.write(printReportHtml(report));
  popup.document.close();
  popup.focus();
  audit("exported", state.activeModule, { id: crypto.randomUUID(), companyId: tenantId(), name: `${report.title} PDF` });
  persist();
  window.setTimeout(() => popup.print(), 350);
}

function reportWhatsAppText(report) {
  const sheets = report.sheets || [{ title: report.title, columns: report.columns, rows: report.rows, totals: report.totals }];
  return [
    report.title,
    `${state.lang === "ar" ? "اسم الشركة" : "Company"}: ${report.company}`,
    `${state.lang === "ar" ? "تاريخ التقرير" : "Report date"}: ${report.generatedAt.toLocaleString(state.lang === "ar" ? "ar-EG" : "en-US")}`,
    "",
    ...sheets.flatMap((sheet) => [
      sheets.length > 1 ? `*${sheet.title || sheet.name}*` : "",
      `${state.lang === "ar" ? "عدد السجلات" : "Records"}: ${(sheet.rows || []).length}`,
      ...(sheet.rows || []).map((row) => sheet.columns.map((column) => `${column.label}: ${column.type === "number" ? money(row[column.key]) : row[column.key] || "-"}`).join(" | ")),
      ...(sheet.totals || []).map(([label, value]) => `${label}: ${typeof value === "number" ? money(value) : value}`),
      ""
    ])
  ].filter(Boolean).join("\n");
}

function shareReportWhatsApp(report) {
  if (!canPerform(state.activeModule, "view")) {
    showToast(t("unauthorized"));
    return;
  }
  audit("exported", state.activeModule, { id: crypto.randomUUID(), companyId: tenantId(), name: `${report.title} WhatsApp` });
  persist();
  window.open(`https://wa.me/?text=${encodeURIComponent(reportWhatsAppText(report))}`, "_blank");
}

function exportCollection(collection, selectedRecords = null) {
  downloadExcelReport(reportForCollection(collection, selectedRecords));
}

function attendanceRecordId(companyId, employeeId, date) {
  return `${companyId}_${employeeId}_${date}`;
}

async function saveAttendanceForDate(employeeId, date, status) {
  const companyId = tenantId();
  let record = state.data.attendance.find((item) =>
    (item.companyId || item.tenantId) === companyId &&
    item.employeeId === employeeId &&
    item.date === date
  );
  if (!canPerform("dailyAttendance", record ? "edit" : "add")) {
    showToast(t("unauthorized"));
    return;
  }
  const now = new Date().toISOString();
  const employeeName = employeeById(employeeId)?.name || "";
  if (record) {
    record.status = status;
    record.registeredAt ||= now;
    record.employeeName = employeeName;
    record.month = date.slice(0, 7);
    record.year = Number(date.slice(0, 4));
    record.companyId = companyId;
    record.tenantId = companyId;
    record.updatedBy = sessionUserId();
    record.updatedAt = now;
    audit("updated", "attendance", record);
  } else {
    record = {
      id: attendanceRecordId(companyId, employeeId, date),
      tenantId: companyId,
      companyId,
      employeeId,
      employeeName,
      date,
      month: date.slice(0, 7),
      year: Number(date.slice(0, 4)),
      status,
      registeredAt: now,
      createdAt: now,
      createdBy: sessionUserId(),
      updatedAt: now,
      updatedBy: sessionUserId()
    };
    state.data.attendance.unshift(record);
    audit("created", "attendance", record);
  }
  persist();
  try {
    if (window.constructoCloud?.enabled) {
      await constructoCloud.saveCompanyRecord(companyId, "attendance", record);
    }
  } catch (error) {
    console.error("[Attendance] Cloud synchronization failed.", error);
    showToast(error.message || (state.lang === "ar" ? "تم الحفظ محلياً وتعذرت المزامنة" : "Saved locally; cloud sync failed"));
  }
  showToast(`${employeeName}: ${attendanceStatusText(status)}`);
  render();
}

function saveAttendance(employeeId, status) {
  return saveAttendanceForDate(employeeId, state.attendanceDate || todayKey(), status);
}

async function settleCustodyAgainstPayroll(payrollRecord) {
  if (!payrollRecord || payrollRecord.custodySettledAt) return;
  let remainingDeduction = Number(payrollRecord.custodyDeduction || 0);
  const accounts = outstandingCustodyForEmployee(payrollRecord.employeeId).accounts;
  const settlementDate = payrollRecord.paymentDate || todayKey();

  for (const account of accounts) {
    if (remainingDeduction <= 0) break;
    const amount = Math.min(Number(account.balance || 0), remainingDeduction);
    if (amount <= 0) continue;
    adjustCustody(account.id, -amount, {
      type: "salary_settlement",
      amount,
      payrollId: payrollRecord.id,
      description: state.lang === "ar"
        ? `تسوية عهدة من راتب ${payrollRecord.month}`
        : `Custody settlement from salary ${payrollRecord.month}`,
      date: settlementDate
    });
    remainingDeduction -= amount;
  }

  payrollRecord.custodySettledAt = new Date().toISOString();
  payrollRecord.custodySettlementRemaining = remainingDeduction;
  if (window.constructoCloud?.enabled) {
    await Promise.all([
      constructoCloud.replaceCompanyModule(tenantId(), "custodyAccounts", tenantRecords("custodyAccounts", true)),
      constructoCloud.replaceCompanyModule(tenantId(), "custodyTransactions", tenantRecords("custodyTransactions", true))
    ]);
  }
}

async function setPayrollStatus(employeeId, status) {
  const month = state.payrollMonth || currentMonthKey();
  const employee = employeeById(employeeId);
  if (status === "paid" && !isProjectOpen(projectById(employee?.projectId))) {
    showToast(t("employeeActiveProjectRequired"));
    return;
  }
  let record = state.data.payroll.find((item) => item.tenantId === tenantId() && item.employeeId === employeeId && item.month === month);
  const wasExisting = Boolean(record);
  if (!canPerform("payroll", record ? "edit" : "add")) {
    showToast(t("unauthorized"));
    return;
  }
  if (!record) {
    record = {
      id: crypto.randomUUID(),
      tenantId: tenantId(),
      companyId: tenantId(),
      employeeId,
      employeeName: employee?.name || "",
      month,
      baseSalary: Number(employee?.salary || 0),
      bonuses: 0,
      paymentDate: status === "paid" ? todayKey() : "",
      paymentMethod: "Bank transfer",
      notes: "",
      status
    };
    state.data.payroll.unshift(record);
  } else {
    record.status = status;
  }
  if (status === "paid") {
    record.paidAt = new Date().toISOString();
    record.paymentDate ||= todayKey();
    if (!record.custodySettledAt) {
      record.custodyDeduction = payrollForEmployee(employee, month).unsettledCustody;
    }
  }
  stampRecord(record, wasExisting ? "updated" : "created");
  const synced = await syncPayrollExpense(record);
  if (!synced) return;
  if (status === "paid") await settleCustodyAgainstPayroll(record);
  audit(wasExisting ? "updated" : "created", "payroll", record);
  if (window.constructoCloud?.enabled) await constructoCloud.saveCompanyRecord(tenantId(), "payroll", record);
  persist();
  showToast(status === "paid" ? t("paid") : t("approved"));
  render();
}

function exportPayroll() {
  downloadExcelReport(payrollReport());
}

function salarySlipText(employeeId) {
  const employee = employeeById(employeeId);
  if (!employee) return "";
  const summary = payrollForEmployee(employee, state.payrollMonth || currentMonthKey());
  return [
    "CONSTRUCTO AI ERP",
    `${t("employeeNumber")}: ${employee.employeeNumber}`,
    `${state.lang === "ar" ? "الموظف" : "Employee"}: ${employee.name}`,
    `${t("baseSalary")}: ${money(summary.baseSalary)}`,
    `${t("presentDays")}: ${summary.present}`,
    `${t("absentDays")}: ${summary.absent}`,
    `${t("absenceDeduction")}: ${money(summary.absenceDeduction)}`,
    `${t("advancesTotal")}: ${money(summary.advances)}`,
    `${t("administrativeDeductions")}: ${money(summary.administrativeDeductions)}`,
    `${state.lang === "ar" ? "عهدة لم يتم تصفيتها" : "Unsettled custody"}: ${money(summary.unsettledCustody)}`,
    `${t("bonuses")}: ${money(summary.bonuses)}`,
    `${t("overtimeTotal")}: ${money(summary.overtime)}`,
    `${t("netSalary")}: ${money(summary.netSalary)}`
  ].join("\n");
}

function assistantEndpoint() {
  const configured = String(window.CONSTRUCTO_AI_API_URL || window.__CONSTRUCTO_AI_API_URL__ || "").trim();
  return configured && !configured.includes("%VITE_") ? configured : "/api/ai/chat";
}

function fileToBase64Payload(file) {
  return new Promise((resolve, reject) => {
    const allowed = ["image/jpeg", "image/png", "image/webp", "application/pdf"];
    if (!allowed.includes(file.type)) {
      reject(new Error(state.lang === "ar" ? "يمكن رفع صورة أو PDF فقط." : "Only image or PDF files are supported."));
      return;
    }
    if (file.size > 8 * 1024 * 1024) {
      reject(new Error(state.lang === "ar" ? "حجم الملف أكبر من 8MB." : "File size is larger than 8MB."));
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = String(reader.result || "");
      resolve({
        fileName: file.name,
        mimeType: file.type,
        fileBase64: dataUrl.split(",")[1] || ""
      });
    };
    reader.onerror = () => reject(reader.error || new Error("FILE_READ_FAILED"));
    reader.readAsDataURL(file);
  });
}

async function assistantRequestHeaders() {
  const token = window.constructoCloud?.enabled
    ? await constructoCloud.getIdToken()
    : "local-demo";
  return {
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`,
    "x-constructo-role": currentRole(),
    "x-constructo-tenant": tenantId(),
    "x-constructo-user": sessionUserId(),
    "x-constructo-email": state.session?.email || ""
  };
}

function localAssistantReply(message, attachment) {
  const text = String(message || "").toLowerCase();
  const projects = tenantRecords("projects");
  const expenses = tenantRecords("expenses");
  const revenues = tenantRecords("revenues");
  const employees = tenantRecords("employees");
  const attendance = tenantRecords("attendance");
  const contractors = tenantRecords("contractors");
  const advances = tenantRecords("advances");
  const custody = tenantRecords("custody");
  const today = new Date().toISOString().slice(0, 10);
  const thisMonth = today.slice(0, 7);
  const monthExpenses = expenses.filter((item) => String(item.date || item.createdAt || "").slice(0, 7) === thisMonth);
  const monthRevenues = revenues.filter((item) => String(item.date || item.createdAt || "").slice(0, 7) === thisMonth);
  const todayAttendance = attendance.filter((item) => String(item.date || "").slice(0, 10) === today);
  const totalExpenses = expenses.reduce((sum, item) => sum + Number(item.amount || item.total || item.value || 0), 0);
  const totalRevenues = revenues.reduce((sum, item) => sum + Number(item.amount || item.total || item.value || 0), 0);
  const monthExpenseTotal = monthExpenses.reduce((sum, item) => sum + Number(item.amount || item.total || item.value || 0), 0);
  const monthRevenueTotal = monthRevenues.reduce((sum, item) => sum + Number(item.amount || item.total || item.value || 0), 0);
  const present = todayAttendance.filter((item) => ["present", "حاضر", "Present"].includes(String(item.status || item.attendance || ""))).length;
  const absent = todayAttendance.filter((item) => ["absent", "غائب", "Absent"].includes(String(item.status || item.attendance || ""))).length;
  const leave = todayAttendance.filter((item) => ["leave", "إجازة", "Leave"].includes(String(item.status || item.attendance || ""))).length;

  if (attachment) {
    return state.lang === "ar"
      ? "تم استلام الملف. تحليل الصور والفواتير الحقيقي يحتاج تشغيل خدمة Gemini، لكن يمكنك تسجيل بيانات الفاتورة يدويًا من صفحة المصروفات الآن."
      : "File received. Real invoice/image analysis requires the Gemini service, but you can enter the invoice from Expenses now.";
  }

  if (/حضور|غياب|attendance|absent/.test(text)) {
    return state.lang === "ar"
      ? `تقرير الحضور اليوم:\nالحاضرون: ${present}\nالغائبون: ${absent}\nإجازة: ${leave}\nإجمالي سجلات اليوم: ${todayAttendance.length}`
      : `Today's attendance:\nPresent: ${present}\nAbsent: ${absent}\nLeave: ${leave}\nTotal records: ${todayAttendance.length}`;
  }

  if (/مصروف|expense|صرف/.test(text)) {
    return state.lang === "ar"
      ? `ملخص المصروفات:\nمصروفات هذا الشهر: ${money(monthExpenseTotal)}\nإجمالي كل المصروفات: ${money(totalExpenses)}\nعدد عمليات هذا الشهر: ${monthExpenses.length}`
      : `Expenses summary:\nThis month: ${money(monthExpenseTotal)}\nAll expenses: ${money(totalExpenses)}\nThis month's records: ${monthExpenses.length}`;
  }

  if (/إيراد|ايراد|revenue|دخل|ربح/.test(text)) {
    return state.lang === "ar"
      ? `ملخص الإيرادات:\nإيرادات هذا الشهر: ${money(monthRevenueTotal)}\nإجمالي كل الإيرادات: ${money(totalRevenues)}\nصافي تقريبي: ${money(totalRevenues - totalExpenses)}`
      : `Revenue summary:\nThis month: ${money(monthRevenueTotal)}\nAll revenues: ${money(totalRevenues)}\nApproximate net: ${money(totalRevenues - totalExpenses)}`;
  }

  if (/مشروع|project/.test(text)) {
    const active = projects.filter((item) => !["completed", "منتهي"].includes(String(item.status || "").toLowerCase())).length;
    return state.lang === "ar"
      ? `ملخص المشاريع:\nعدد المشاريع: ${projects.length}\nالمشاريع النشطة تقريبًا: ${active}\nإجمالي المصروفات: ${money(totalExpenses)}\nإجمالي الإيرادات: ${money(totalRevenues)}`
      : `Projects summary:\nProjects: ${projects.length}\nApprox. active: ${active}\nExpenses: ${money(totalExpenses)}\nRevenues: ${money(totalRevenues)}`;
  }

  if (/موظف|عامل|employee|hr/.test(text)) {
    const activeEmployees = employees.filter((item) => !["resigned", "مستقيل", "stopped", "موقوف"].includes(String(item.status || "").toLowerCase())).length;
    return state.lang === "ar"
      ? `ملخص الموظفين:\nعدد الموظفين: ${employees.length}\nالنشطون تقريبًا: ${activeEmployees}\nسجلات الحضور اليوم: ${todayAttendance.length}`
      : `Employees summary:\nEmployees: ${employees.length}\nApprox. active: ${activeEmployees}\nToday's attendance records: ${todayAttendance.length}`;
  }

  if (/عهد|سلف|custody|advance/.test(text)) {
    const totalAdvances = advances.reduce((sum, item) => sum + Number(item.amount || item.value || 0), 0);
    const totalCustody = custody.reduce((sum, item) => sum + Number(item.amount || item.balance || item.value || 0), 0);
    return state.lang === "ar"
      ? `ملخص العهد والسلف:\nإجمالي السلف: ${money(totalAdvances)}\nإجمالي العهد/الأرصدة المسجلة: ${money(totalCustody)}`
      : `Custody and advances:\nAdvances: ${money(totalAdvances)}\nCustody/balances: ${money(totalCustody)}`;
  }

  if (/مقاول|contractor/.test(text)) {
    return state.lang === "ar"
      ? `ملخص المقاولين:\nعدد المقاولين المسجلين: ${contractors.length}\nيمكنك فتح صفحة المقاولين لمعرفة الدفعات والخصومات لكل مقاول.`
      : `Contractors summary:\nRegistered contractors: ${contractors.length}\nOpen Contractors for payments and deductions by contractor.`;
  }

  return state.lang === "ar"
    ? `أنا أعمل الآن بالوضع المحلي داخل التطبيق.\n\nملخص سريع:\nالمشاريع: ${projects.length}\nالموظفون: ${employees.length}\nالمقاولون: ${contractors.length}\nمصروفات هذا الشهر: ${money(monthExpenseTotal)}\nإيرادات هذا الشهر: ${money(monthRevenueTotal)}\n\nاكتب مثلًا: مصروفات هذا الشهر، الحضور اليوم، ملخص المشاريع، أو ملخص الموظفين.`
    : `I am now running in local in-app mode.\n\nQuick summary:\nProjects: ${projects.length}\nEmployees: ${employees.length}\nContractors: ${contractors.length}\nThis month's expenses: ${money(monthExpenseTotal)}\nThis month's revenues: ${money(monthRevenueTotal)}\n\nTry: expenses this month, attendance today, projects summary, or employees summary.`;
}

function speakAssistantText(text) {
  const content = String(text || "").replace(/<[^>]*>/g, "").trim();
  if (!content) return;
  if (!("speechSynthesis" in window) || !window.SpeechSynthesisUtterance) {
    showToast(state.lang === "ar" ? "المتصفح لا يدعم قراءة الصوت." : "This browser does not support text to speech.");
    return;
  }
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(content);
  utterance.lang = state.lang === "ar" ? "ar-SA" : "en-US";
  utterance.rate = state.lang === "ar" ? 0.92 : 0.96;
  utterance.pitch = 1;
  utterance.volume = Number(state.settings?.soundVolume || 0.8);
  const voices = window.speechSynthesis.getVoices?.() || [];
  const preferred = voices.find((voice) => state.lang === "ar"
    ? /^ar/i.test(voice.lang || "")
    : /^en/i.test(voice.lang || "")
  );
  if (preferred) utterance.voice = preferred;
  window.speechSynthesis.speak(utterance);
}

function startAssistantDictation() {
  const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!Recognition) {
    showToast(state.lang === "ar" ? "المتصفح لا يدعم الإملاء الصوتي." : "This browser does not support voice dictation.");
    return;
  }
  const input = document.querySelector("#assistant-chat-form textarea");
  if (!input) return;
  const recognition = new Recognition();
  recognition.lang = state.lang === "ar" ? "ar-SA" : "en-US";
  recognition.interimResults = false;
  recognition.maxAlternatives = 1;
  recognition.onstart = () => showToast(state.lang === "ar" ? "تحدث الآن..." : "Speak now...");
  recognition.onerror = () => showToast(state.lang === "ar" ? "تعذر التقاط الصوت." : "Could not capture voice.");
  recognition.onresult = (event) => {
    const transcript = event.results?.[0]?.[0]?.transcript || "";
    input.value = [input.value, transcript].filter(Boolean).join(" ").trim();
    input.focus();
  };
  recognition.start();
}

async function sendAssistantMessage(formOrMessage) {
  const conversation = currentAiConversation();
  if (conversation.busy) return;
  const message = typeof formOrMessage === "string"
    ? formOrMessage
    : String(new FormData(formOrMessage).get("message") || "").trim();
  if (!message && !assistantAttachment) {
    showToast(state.lang === "ar" ? "اكتب رسالة أو ارفع صورة فاتورة." : "Write a message or attach an invoice image.");
    return;
  }
  const outgoing = message || (state.lang === "ar" ? "تحليل المرفق" : "Analyze attachment");
  conversation.messages.push({ role: "user", content: outgoing });
  const assistantMessage = { role: "assistant", content: "" };
  conversation.messages.push(assistantMessage);
  conversation.busy = true;
  const attachment = assistantAttachment;
  assistantAttachment = null;
  persist();
  render();
  try {
    const response = await fetch(assistantEndpoint(), {
      method: "POST",
      headers: await assistantRequestHeaders(),
      body: JSON.stringify({
        tenantId: tenantId(),
        conversationId: conversation.conversationId,
        locale: state.lang,
        message,
        attachment
      })
    });
    if (!response.ok) {
      const result = await response.json().catch(() => ({}));
      throw new Error(result.error?.message || (state.lang === "ar" ? "تعذر الاتصال بالمساعد." : "Assistant connection failed."));
    }
    const reader = response.body?.getReader();
    if (!reader) throw new Error("STREAM_UNAVAILABLE");
    const decoder = new TextDecoder();
    let buffer = "";
    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      buffer += decoder.decode(value, { stream: true });
      const lines = buffer.split("\n");
      buffer = lines.pop() || "";
      for (const line of lines) {
        if (!line.trim()) continue;
        const event = JSON.parse(line);
        if (event.type === "start" && event.conversationId) conversation.conversationId = event.conversationId;
        if (event.type === "delta") {
          assistantMessage.content += event.text || "";
          render();
        }
        if (event.type === "approval" && !assistantMessage.content) {
          assistantMessage.content = event.summary || "";
          render();
        }
        if (event.type === "done") {
          assistantMessage.content = event.message || assistantMessage.content;
          render();
        }
        if (event.type === "error") throw new Error(event.error?.message || "ASSISTANT_ERROR");
      }
    }
    if (conversation.voiceReply && assistantMessage.content) speakAssistantText(assistantMessage.content);
  } catch (error) {
    console.error("[Assistant] Chat failed", error);
    const offline = /Failed to fetch|NetworkError|Load failed|تعذر الاتصال/i.test(String(error.message || error));
    assistantMessage.content = offline
      ? localAssistantReply(message, attachment)
      : state.lang === "ar"
        ? `تعذر تشغيل Gemini: ${error.message || error}\n\n${localAssistantReply(message, attachment)}`
        : `Gemini failed: ${error.message || error}\n\n${localAssistantReply(message, attachment)}`;
    if (conversation.voiceReply && assistantMessage.content) speakAssistantText(assistantMessage.content);
  } finally {
    conversation.busy = false;
    persist();
    render();
  }
}

function answerAi() {
  const projects = tenantRecords("projects");
  const employees = tenantRecords("employees");
  const advances = tenantRecords("advances");
  const inventory = tenantRecords("inventory");
  const delayed = projects.filter((item) => item.status === "delayed");
  const absent = employees.filter((item) => item.attendance !== "Present");
  const unpaid = advances.filter((item) => item.returnStatus === "open" || item.returnStatus === "overdue");
  const low = inventory.filter((item) => Number(item.quantity) <= Number(item.reorderLevel));
  const profit = projects.reduce((sum, item) => sum + Number(item.contractValue || 0) - Number(item.cost || 0), 0);
  const answer = state.lang === "ar"
    ? `تحليل الشركة الحالية: يوجد ${delayed.length} مشروع متأخر، و${absent.length} موظفين ليسوا في حالة حضور كامل، و${unpaid.length} سلف/عهد مفتوحة، و${low.length} أصناف منخفضة المخزون. صافي ربح المشاريع التقريبي ${money(profit)}.`
    : `Current company analysis: ${delayed.length} delayed projects, ${absent.length} employees not fully present, ${unpaid.length} open advances/custody records, and ${low.length} low-stock items. Approximate project profit is ${money(profit)}.`;
  document.querySelector("#ai-answer").textContent = answer;
}

function attachEvents() {
  document.addEventListener("pointerdown", unlockApplicationAudio, true);
  document.addEventListener("keydown", unlockApplicationAudio, true);
  document.addEventListener("submit", async (event) => {
    if (event.target.id === "firebase-config-form") {
      event.preventDefault();
      saveFirebaseConfiguration(event.target);
    }
    if (event.target.id === "login-form") {
      event.preventDefault();
      await loginAccount(new FormData(event.target));
    }
    if (event.target.id === "register-form") {
      event.preventDefault();
      await registerJoinRequest(event.target);
    }
    if (event.target.id === "public-register-form") {
      event.preventDefault();
      await registerPublicAccountRequest(event.target);
    }
    if (event.target.id === "reset-password-form") {
      event.preventDefault();
      await sendPasswordReset(event.target);
    }
    if (event.target.id === "confirm-password-reset-form") {
      event.preventDefault();
      await applyPasswordReset(event.target);
    }
    if (event.target.id === "master-setup-form") {
      event.preventDefault();
      await setupLocalMasterAccount(event.target);
    }
    if (event.target.id === "google-link-form") {
      event.preventDefault();
      await linkExistingGoogleAccount(event.target);
    }
    if (event.target.id === "company-message-form") {
      event.preventDefault();
      await sendCompanyMessage(new FormData(event.target));
    }
    if (event.target.id === "company-user-form") {
      event.preventDefault();
      await saveCompanyUser(event.target);
    }
    if (event.target.id === "internal-message-form") {
      event.preventDefault();
      await sendInternalMessage(event.target);
    }
    if (event.target.id === "security-form") {
      event.preventDefault();
      const action = event.target.dataset.securityForm;
      if (action === "factory-reset") await factoryReset(event.target.elements.password.value);
      if (action === "change-delete-password") await changeDeletionPassword(new FormData(event.target));
      if (action === "change-login-password") await changeLoginPassword(new FormData(event.target));
    }
    if (event.target.id === "record-form") createOrUpdateRecord(event);
    if (event.target.id === "ai-chat-form" || event.target.id === "assistant-chat-form") {
      event.preventDefault();
      await sendAssistantMessage(event.target);
    }
  });

  document.addEventListener("change", async (event) => {
    const target = event.target;
    if (target?.matches?.("[data-assistant-file]")) {
      const file = target.files?.[0];
      if (!file) return;
      try {
        assistantAttachment = await fileToBase64Payload(file);
        assistantWidgetOpen = true;
        showToast(state.lang === "ar" ? "تم تجهيز الملف للتحليل." : "File is ready for analysis.");
      } catch (error) {
        assistantAttachment = null;
        showToast(error.message || (state.lang === "ar" ? "تعذر قراءة الملف." : "Could not read file."));
      } finally {
        target.value = "";
        render();
      }
    }
    if (target?.matches?.("[data-ai-voice-reply]")) {
      currentAiConversation().voiceReply = target.checked;
      persist();
    }
  });

  document.addEventListener("click", async (event) => {
    const target = event.target.closest("button");
    if (!target) return;
    if (target.dataset.assistantToggle !== undefined) {
      assistantWidgetOpen = !assistantWidgetOpen;
      render();
      return;
    }
    if (target.dataset.assistantClearFile !== undefined) {
      assistantAttachment = null;
      render();
      return;
    }
    if (target.dataset.aiSuggestion) {
      assistantWidgetOpen = true;
      await sendAssistantMessage(target.dataset.aiSuggestion);
      return;
    }
    if (target.dataset.aiSpeak !== undefined) {
      speakAssistantText(target.dataset.aiSpeak);
      return;
    }
    if (target.dataset.aiSpeakLast !== undefined) {
      const lastAssistant = [...(currentAiConversation().messages || [])]
        .reverse()
        .find((message) => message.role === "assistant" && message.content);
      if (lastAssistant) speakAssistantText(lastAssistant.content);
      return;
    }
    if (target.dataset.aiStopSpeech !== undefined) {
      window.speechSynthesis?.cancel?.();
      return;
    }
    if (target.dataset.aiNewChat !== undefined) {
      const conversation = currentAiConversation();
      conversation.conversationId = crypto.randomUUID();
      conversation.messages = [];
      conversation.busy = false;
      assistantAttachment = null;
      persist();
      render();
      return;
    }
    if (target.dataset.aiMic !== undefined) {
      startAssistantDictation();
      return;
    }
    if (target.dataset.masterSetupSubmit !== undefined) {
      event.preventDefault();
      const form = document.querySelector("#master-setup-form");
      if (!form) return;
      try {
        await setupLocalMasterAccount(form);
      } catch (error) {
        console.error("[Auth] Master Admin setup failed.", error);
        state.authNotice = state.lang === "ar"
          ? `تعذر إنشاء حساب المدير: ${error.message || error}`
          : `Could not create the Master Admin account: ${error.message || error}`;
        render();
      }
      return;
    }
    if (target.dataset.action === "master-login") {
      state.authNotice = "";
      if (!hasConfiguredLocalMaster()) {
        state.authView = "masterSetup";
        render();
        return;
      }
      const emailInput = document.querySelector('#login-form input[name="email"]');
      if (emailInput) emailInput.value = MASTER_ADMIN_EMAIL;
      document.querySelector('#login-form input[name="password"]')?.focus();
      return;
    }
    if (target.dataset.module) {
      if (!canViewModule(target.dataset.module)) return;
      document.body.classList.remove("mobile-nav-open");
      state.activeModule = target.dataset.module;
      searchText = "";
      persist();
      render();
      if (target.dataset.module === "settings") refreshFirebaseDiagnostics();
    }
    if (target.dataset.inventoryView) {
      inventoryView = target.dataset.inventoryView;
      render();
    }
    if (target.dataset.scanInventory !== undefined) scanInventoryCode();
    if (target.dataset.printInventoryCode) printInventoryCode(target.dataset.printInventoryCode);
    if (target.dataset.alertInventory) {
      state.activeModule = "inventory";
      inventoryView = "items";
      inventoryFilters.search = inventoryItemCode(tenantRecords("inventory").find((item) => item.id === target.dataset.alertInventory) || {});
      render();
    }
    if (target.dataset.uploadQuotation !== undefined) document.querySelector("#quotation-file-input")?.click();
    if (target.dataset.surveyView) {
      if (["comparison", "analytics"].includes(target.dataset.surveyView) && !canPerform("quantitySurvey", "compare")) return;
      surveyView = target.dataset.surveyView;
      render();
    }
    if (target.dataset.viewApproval) {
      modal = { type: "approvalDetails", requestId: target.dataset.viewApproval };
      render();
    }
    if (target.dataset.reviewApproval) {
      await reviewApprovalRequest(target.dataset.id, target.dataset.reviewApproval);
    }
    if (target.dataset.surveyExport === "excel" && canPerform("quantitySurvey", "exportExcel")) downloadExcelReport(surveyReport());
    if ((target.dataset.surveyExport === "pdf" || target.dataset.surveyExport === "print") && canPerform("quantitySurvey", "exportPdf")) printReport(surveyReport());
    if (target.dataset.surveyExport === "whatsapp" && canPerform("quantitySurvey", "exportPdf")) window.open(`https://wa.me/?text=${encodeURIComponent(surveyWhatsAppText())}`, "_blank");
    if (target.dataset.approveSurvey) {
      if (!canPerform("quantitySurvey", "approve") && !canPerform("quantitySurvey", "edit")) return;
      const collection = target.dataset.approveSurvey;
      const record = state.data[collection]?.find((item) => item.id === target.dataset.id);
      if (record) {
        record.approvalStatus = "approved";
        record.approvedAt = new Date().toISOString();
        record.approvedBy = sessionUserId();
        stampRecord(record, "updated");
        audit("approved", collection, record);
        if (window.constructoCloud?.enabled) constructoCloud.saveCompanyRecord(tenantId(), collection, record);
        await syncSurveyProjectDeviationNotes(record.projectId);
        persist();
        render();
      }
    }
    if (target.dataset.viewSurveyAttachment) {
      modal = { type: "surveyAttachmentView", collection: target.dataset.viewSurveyAttachment, recordId: target.dataset.id, zoomed: false, previousModal: modal };
      render();
    }
    if (target.dataset.downloadSurveyAttachment) {
      const record = state.data[target.dataset.downloadSurveyAttachment]?.find((item) => item.id === target.dataset.id);
      const source = record?.attachment || record?.fileUrl;
      if (source) {
        const link = document.createElement("a");
        link.href = source;
        link.download = record.fileName || "survey-attachment";
        document.body.appendChild(link);
        link.click();
        link.remove();
      }
    }
    if (target.dataset.toggleSurveyAttachmentZoom !== undefined && modal?.type === "surveyAttachmentView") {
      modal.zoomed = !modal.zoomed;
      render();
    }
    if (target.dataset.addQuotationItem) {
      modal = { mode: "create", collection: "quotationItems", record: { quotationId: target.dataset.addQuotationItem, quantity: 1, unitPrice: 0, total: 0 } };
      render();
    }
    if (target.dataset.reviewQuotation) {
      modal = { type: "quotationReview", quotationId: target.dataset.reviewQuotation };
      render();
    }
    if (target.dataset.selectQuotation) {
      const quotation = tenantRecords("supplierQuotations").find((item) => item.id === target.dataset.selectQuotation);
      if (quotation) {
        tenantRecords("supplierQuotations").forEach((item) => { item.selected = item.id === quotation.id; });
        quotation.approvalStatus = "pending_manager";
        stampRecord(quotation, "updated");
        audit("updated", "supplierQuotations", quotation);
        if (window.constructoCloud?.enabled) constructoCloud.saveCompanyRecord(tenantId(), "supplierQuotations", quotation);
        persist();
        showToast(state.lang === "ar" ? "تم اختيار العرض وإرساله للموافقة" : "Quotation selected and sent for approval");
        render();
      }
    }
    if (target.dataset.approveQuotation) {
      const quotation = tenantRecords("supplierQuotations").find((item) => item.id === target.dataset.approveQuotation);
      if (quotation && canPerform("quotationAnalysis", "edit")) {
        quotation.approvalStatus = "approved";
        quotation.analysisStatus = "approved";
        quotation.approvedAt = new Date().toISOString();
        quotation.approvedBy = sessionUserId();
        stampRecord(quotation, "updated");
        audit("updated", "supplierQuotations", quotation);
        if (window.constructoCloud?.enabled) constructoCloud.saveCompanyRecord(tenantId(), "supplierQuotations", quotation);
        persist();
        render();
      }
    }
    if (target.dataset.createPurchaseOrder) createPurchaseOrderFromQuotation(target.dataset.createPurchaseOrder);
    if (target.dataset.createExpectedExpense) createExpectedExpenseFromQuotation(target.dataset.createExpectedExpense);
    if (target.dataset.exportQuotationComparison === "excel") downloadExcelReport(quotationComparisonReport());
    if (target.dataset.exportQuotationComparison === "pdf") printReport(quotationComparisonReport());
    if (target.dataset.mobileNavToggle !== undefined) {
      document.body.classList.toggle("mobile-nav-open");
    }
    if (target.dataset.closeMobileNav !== undefined) {
      document.body.classList.remove("mobile-nav-open");
    }
    if (target.dataset.authView) {
      state.authView = target.dataset.authView;
      state.authNotice = "";
      render();
      return;
    }
    if (target.dataset.authJoinType) {
      authJoinType = target.dataset.authJoinType;
      state.authNotice = "";
      render();
      return;
    }
    if (target.dataset.viewJoinRequest) showJoinRequestDetails(target.dataset.viewJoinRequest);
    if (target.dataset.requestAction) handleJoinRequestAction(target.dataset.requestAction, target.dataset.id);
    if (target.dataset.securityAction) {
      if (!requireSecurityAccess(target.dataset.securityAction)) return;
      if (target.dataset.securityAction === "backup") downloadBackup();
      if (target.dataset.securityAction === "import") document.querySelector("#backup-file-input")?.click();
      if (target.dataset.securityAction === "force-import") document.querySelector("#force-backup-file-input")?.click();
      if (target.dataset.securityAction === "factory-reset") modal = { type: "security", action: "factory-reset" };
      if (target.dataset.securityAction === "change-delete-password") modal = { type: "security", action: "change-delete-password" };
      if (target.dataset.securityAction === "change-login-password") modal = { type: "security", action: "change-login-password" };
      if (modal?.type === "security") render();
    }
    if (target.dataset.runBackupImport !== undefined && modal?.type === "backupImport") {
      const selectedMode = document.querySelector('input[name="backupImportMode"]:checked')?.value || "merge";
      const file = modal.file;
      const force = modal.force === true;
      modal = null;
      importBackupFile(file, { mode: selectedMode, force });
    }
    if (target.dataset.companyStatus) updateCompanyStatus(target.dataset.companyStatus, target.dataset.status);
    if (target.dataset.deleteCompany) {
      const company = state.data.companies.find((item) => item.id === target.dataset.deleteCompany);
      if (company) {
        if (!window.confirm(t("confirmDelete"))) return;
        const oldData = structuredClone(company);
        markRecordDeleted(company, "companies");
        company.status = "suspended";
        state.data.users.filter((user) => user.companyId === company.id || user.tenantId === company.id).forEach((user) => {
          user.status = "suspended";
        });
        if (window.constructoCloud?.enabled) {
          Promise.all([
            constructoCloud.updateCompanyAccess(company.id, { status: "suspended" }),
            constructoCloud.updateCompanyProfile(company.id, {
              isDeleted: true,
              deletedAt: company.deletedAt,
              deletedBy: company.deletedBy,
              deletedByUserId: company.deletedByUserId,
              deletedByUserName: company.deletedByUserName,
              deletedByRole: company.deletedByRole,
              deleteSourcePage: company.deleteSourcePage,
              statusBeforeDelete: company.statusBeforeDelete,
              updatedAt: company.updatedAt,
              updatedBy: company.updatedBy
            })
          ]).catch((error) => console.error("Company archive failed", error));
        }
        audit("deleted", "companies", company, { oldData, newData: company });
        persist();
        render();
      }
    }
    if (target.dataset.userStatus) {
      const user = state.data.users.find((item) => item.id === target.dataset.userStatus);
      if (user) {
        user.status = target.dataset.status;
        if (window.constructoCloud?.enabled) {
          constructoCloud.updateManagedUser(user.id, { status: user.status })
            .catch((error) => console.error("User status update failed", error));
        }
        persist();
        render();
      }
    }
    if (target.dataset.messageCompany !== undefined || target.dataset.requestId) {
      state.messageTargetCompanyId = target.dataset.messageCompany || null;
      state.messageTargetRequestId = target.dataset.requestId || null;
      state.activeModule = "masterMessages";
      render();
    }
    if (target.dataset.readMessage) {
      const message = state.data.companyMessages.find((item) => item.id === target.dataset.readMessage);
      if (message) {
        message.readAt = new Date().toISOString();
        if (window.constructoCloud?.enabled) constructoCloud.markMessageRead(message.id);
        persist();
        render();
      }
    }
    if (target.dataset.addCompanyUser !== undefined) {
      if (!canManageCompanyUsers()) return;
      modal = { type: "companyUser", mode: "create", record: { role: "employee", status: "active", permissions: defaultPermissionsForRole("employee") } };
      render();
    }
    if (target.dataset.editCompanyUser) {
      if (!canManageCompanyUsers()) return;
      const user = state.data.users.find((item) => item.id === target.dataset.editCompanyUser);
      if (user) {
        modal = { type: "companyUser", mode: "edit", record: user };
        render();
      }
    }
    if (target.dataset.toggleCompanyUser) {
      if (!canManageCompanyUsers()) return;
      const user = state.data.users.find((item) => item.id === target.dataset.toggleCompanyUser);
      if (user && user.id !== sessionUserId()) {
        user.status = target.dataset.status === "active" ? "active" : "suspended";
        audit("updated", "users", user, { skipCloud: window.constructoCloud?.enabled });
        if (window.constructoCloud?.enabled) {
          constructoCloud.updateManagedUser(user.id, { status: user.status })
            .catch((error) => showToast(error.message));
        }
        persist();
        render();
      }
    }
    if (target.dataset.permissionTemplate !== undefined) {
      const form = target.closest("form");
      const role = form?.elements.role?.value || "employee";
      const permissions = defaultPermissionsForRole(role);
      form?.querySelectorAll('input[name^="perm."]').forEach((input) => {
        const [, moduleId, action] = input.name.split(".");
        input.checked = permissions[moduleId]?.[action] === true;
      });
    }
    if (target.dataset.startChat !== undefined) {
      const receiverId = document.querySelector("#message-recipient")?.value;
      if (receiverId) startInternalChat(receiverId);
    }
    if (target.dataset.openChat) {
      activeChatId = target.dataset.openChat;
      state.activeModule = "messages";
      markInternalChatRead(activeChatId)
        .catch((error) => console.error("Message read update failed", error))
        .finally(() => {
          persist();
          render();
        });
    }
    if (target.dataset.openCreate) {
      const collection = target.dataset.openCreate;
      const definition = moduleDefs.find((item) => item.collection === collection);
      if (definition && !canPerform(definition.id, "add")) return;
      const record = collection === "employees"
        ? { employeeNumber: nextEmployeeNumber(), hireDate: todayKey(), status: "active" }
        : collection === "fixedAssets"
          ? { assetType: "otherAsset", purchaseDate: todayKey(), status: "active" }
        : collection === "advances"
          ? { date: todayKey() }
          : collection === "custodyAccounts"
            ? { date: todayKey() }
            : collection === "expenses"
              ? { date: todayKey(), useCustody: false, status: "pending" }
              : collection === "documents"
                ? { uploadDate: todayKey(), type: "PDF" }
              : collection === "extracts"
                ? { extractDate: todayKey(), status: "due", moneyReceived: false, paidAmount: 0 }
                : collection === "siteReports"
                  ? { date: todayKey(), images: [] }
                  : collection === "warehouses"
                    ? { code: `WH-${String(tenantRecords("warehouses", true).length + 1).padStart(3, "0")}` }
                  : collection === "inventory"
                    ? { code: `ITM-${String(tenantRecords("inventory", true).length + 1).padStart(4, "0")}`, quantity: 0, reorderLevel: 0 }
                  : collection === "inventoryReceipts"
                    ? { voucherNumber: `REC-${Date.now()}`, date: todayKey() }
                  : collection === "inventoryIssues"
                    ? { voucherNumber: `ISS-${Date.now()}`, date: todayKey() }
                  : collection === "inventoryCounts"
                    ? { countNumber: `CNT-${Date.now()}`, date: todayKey(), status: "draft", systemQuantity: 0 }
                  : collection === "companySurveys" || collection === "contractorSurveys"
                    ? { surveyNumber: nextSurveyNumber(collection), surveyDate: todayKey(), unit: "squareMeter", count: 1, quantity: 0, total: 0, approvalStatus: "draft" }
              : {};
      modal = { mode: "create", collection, record };
      if (collection === "siteReports") modal.tempImages = [];
      render();
    }
    if (target.dataset.edit) {
      const collection = target.dataset.edit;
      const definition = moduleDefs.find((item) => item.collection === collection);
      if (definition && !canPerform(definition.id, "edit")) return;
      const record = state.data[collection].find((item) => item.id === target.dataset.id);
      modal = { mode: "edit", collection, record };
      if (collection === "siteReports") modal.tempImages = structuredClone(record?.images || []);
      render();
    }
    if (target.dataset.profile) {
      const employee = state.data.employees.find((item) => item.id === target.dataset.profile);
      if (employee) {
        modal = { type: "employeeProfile", record: employee };
        render();
      }
    }
    if (target.dataset.alertEmployee) {
      const employee = state.data.employees.find((item) => item.id === target.dataset.alertEmployee);
      if (employee) {
        modal = { type: "employeeProfile", record: employee };
        render();
      }
    }
    if (target.dataset.alertAnalytics) {
      state.activeModule = "smartAnalytics";
      render();
    }
    if (target.dataset.alertSurvey) {
      state.activeModule = "quantitySurvey";
      surveyView = "comparison";
      surveyFilters.projectId = target.dataset.alertSurvey;
      render();
    }
    if (target.dataset.alertApproval) {
      state.activeModule = "approvalCenter";
      modal = { type: "approvalDetails", requestId: target.dataset.alertApproval };
      render();
    }
    if (target.dataset.editResidency) {
      if (!canPerform("employees", "edit")) return;
      const employee = state.data.employees.find((item) => item.id === target.dataset.editResidency);
      if (employee) {
        modal = { mode: "edit", collection: "employees", record: employee, returnEmployeeId: employee.id };
        render();
      }
    }
    if (target.dataset.clearResidency) {
      if (!canDeleteModule("employees")) return;
      const employee = state.data.employees.find((item) => item.id === target.dataset.clearResidency);
      if (employee && window.confirm(state.lang === "ar" ? "هل تريد حذف بيانات الإقامة لهذا الموظف؟" : "Delete this employee's residency details?")) {
        employee.residencyStartDate = "";
        employee.residencyEndDate = "";
        employee.residencyNotes = "";
        employee.updatedAt = new Date().toISOString();
        audit("updated", "employees", employee);
        persist();
        modal = { type: "employeeProfile", record: employee };
        render();
      }
    }
    if (target.dataset.fixedAssetProfile || target.dataset.alertAsset) {
      const assetId = target.dataset.fixedAssetProfile || target.dataset.alertAsset;
      const asset = state.data.fixedAssets.find((item) => item.id === assetId);
      if (asset) {
        modal = { type: "fixedAssetProfile", assetId };
        render();
      }
    }
    if (target.dataset.editFixedAsset) {
      if (!canPerform("fixedAssets", "edit")) return;
      const asset = state.data.fixedAssets.find((item) => item.id === target.dataset.editFixedAsset);
      if (asset) {
        modal = { mode: "edit", collection: "fixedAssets", record: asset, returnAssetId: asset.id };
        render();
      }
    }
    if (target.dataset.archiveFixedAsset) {
      if (!canDeleteModule("fixedAssets")) return;
      if (!window.confirm(t("confirmDelete"))) return;
      const assetId = target.dataset.archiveFixedAsset;
      modal = null;
      deleteRecord("fixedAssets", assetId);
    }
    if (target.dataset.projectProfile) {
      projectExpenseFilters = { search: "", from: "", to: "", category: "", paymentMethod: "" };
      projectPlanFilters = { search: "", type: "" };
      modal = { type: "projectProfile", projectId: target.dataset.projectProfile };
      render();
    }
    if (target.dataset.projectPlanAdd) {
      if (!canPerform("projects", "add")) return;
      const project = projectById(target.dataset.projectPlanAdd);
      if (project) {
        modal = {
          mode: "create",
          collection: "projectPlans",
          record: { projectId: project.id, uploadDate: todayKey(), type: "PDF" },
          returnProjectId: project.id
        };
        render();
      }
    }
    if (target.dataset.viewProjectPlan) {
      const record = state.data.projectPlans.find((item) => item.id === target.dataset.viewProjectPlan && !recordIsDeleted(item));
      if (record && (record.companyId || record.tenantId) === tenantId()) {
        modal = {
          type: "projectPlanView",
          planId: record.id,
          projectId: record.projectId,
          zoomed: false,
          previousModal: { type: "projectProfile", projectId: record.projectId }
        };
        render();
      }
    }
    if (target.dataset.downloadProjectPlan) {
      const record = state.data.projectPlans.find((item) => item.id === target.dataset.downloadProjectPlan && !recordIsDeleted(item));
      const source = record?.fileUrl || record?.fileData;
      if (!source || (record.companyId || record.tenantId) !== tenantId()) {
        showToast(state.lang === "ar" ? "ملف المخطط غير متاح" : "Plan file is unavailable");
      } else {
        const link = document.createElement("a");
        link.href = source;
        link.download = record.fileName || record.title || "project-plan";
        link.target = "_blank";
        link.rel = "noopener";
        link.click();
      }
    }
    if (target.dataset.deleteProjectPlan) {
      if (!canDeleteModule("projects")) return;
      const record = state.data.projectPlans.find((item) => item.id === target.dataset.deleteProjectPlan && !recordIsDeleted(item));
      if (!record || (record.companyId || record.tenantId) !== tenantId()) return;
      if (!window.confirm(state.lang === "ar" ? "هل تريد حذف هذا المخطط؟" : "Delete this project plan?")) return;
      await deleteRecord("projectPlans", record.id);
      modal = { type: "projectProfile", projectId: record.projectId };
      render();
    }
    if (target.dataset.toggleProjectPlanZoom !== undefined && modal?.type === "projectPlanView") {
      modal.zoomed = !modal.zoomed;
      render();
    }
    if (target.dataset.contractorProfile) {
      contractorFilters = { search: "", from: "", to: "", project: "", billingType: "" };
      modal = { type: "contractorProfile", contractorId: target.dataset.contractorProfile };
      render();
    }
    if (target.dataset.viewSiteReport) {
      modal = { type: "siteReportView", reportId: target.dataset.viewSiteReport };
      render();
    }
    if (target.dataset.editSiteReport) {
      if (!canPerform("siteReports", "edit")) return;
      const record = state.data.siteReports.find((item) => item.id === target.dataset.editSiteReport);
      modal = { mode: "edit", collection: "siteReports", record, tempImages: structuredClone(record?.images || []) };
      render();
    }
    if (target.dataset.openReportImage) {
      modal = { type: "reportImage", reportId: target.dataset.openReportImage, imageIndex: Number(target.dataset.imageIndex) };
      render();
    }
    if (target.dataset.viewDocument) {
      const record = state.data.documents.find((item) => item.id === target.dataset.viewDocument && !recordIsDeleted(item));
      if (record) {
        modal = { type: "documentView", documentId: record.id, zoomed: false };
        render();
      }
    }
    if (target.dataset.viewEmployeeDocument) {
      const record = state.data.employeeDocuments.find((item) => item.id === target.dataset.viewEmployeeDocument && !recordIsDeleted(item));
      if (record) {
        modal = {
          type: "employeeDocumentView",
          documentId: record.id,
          zoomed: false,
          previousModal: { type: "employeeProfile", record: employeeById(record.employeeId) }
        };
        render();
      }
    }
    if (target.dataset.downloadEmployeeDocument) {
      const record = state.data.employeeDocuments.find((item) => item.id === target.dataset.downloadEmployeeDocument && !recordIsDeleted(item));
      const source = record?.attachment || record?.fileUrl || record?.fileData;
      if (!source) {
        showToast(state.lang === "ar" ? "ملف المستند غير متاح" : "Document file is unavailable");
      } else {
        const link = document.createElement("a");
        link.href = source;
        link.download = record.fileName || record.title || "employee-document";
        link.rel = "noopener";
        document.body.appendChild(link);
        link.click();
        link.remove();
      }
    }
    if (target.dataset.downloadDocument) {
      const record = state.data.documents.find((item) => item.id === target.dataset.downloadDocument && !recordIsDeleted(item));
      const source = record?.fileUrl || record?.fileData;
      if (!source) {
        showToast(state.lang === "ar" ? "ملف المستند غير متاح" : "Document file is unavailable");
      } else {
        const link = document.createElement("a");
        link.href = source;
        link.download = record.fileName || record.title || "document";
        link.target = "_blank";
        link.rel = "noopener";
        link.click();
      }
    }
    if (target.dataset.toggleDocumentZoom !== undefined && modal?.type === "documentView") {
      modal.zoomed = !modal.zoomed;
      render();
    }
    if (target.dataset.toggleEmployeeDocumentZoom !== undefined && modal?.type === "employeeDocumentView") {
      modal.zoomed = !modal.zoomed;
      render();
    }
    if (target.dataset.viewInvoice) {
      const expense = state.data.expenses.find((item) => item.id === target.dataset.viewInvoice);
      if (expense?.invoiceImage) {
        modal = {
          type: "invoiceImage",
          invoiceImage: {
            dataUrl: expense.invoiceImage,
            name: expense.invoiceImageName || (state.lang === "ar" ? "صورة الفاتورة" : "Invoice image")
          },
          zoomed: false
        };
        render();
      }
    }
    if (target.dataset.viewTempInvoice !== undefined && modal?.collection === "expenses") {
      const expenseFormModal = modal;
      const currentImage = modal.tempInvoiceImage !== undefined
        ? modal.tempInvoiceImage
        : modal.record?.invoiceImage
          ? { dataUrl: modal.record.invoiceImage, name: modal.record.invoiceImageName }
          : null;
      if (currentImage) {
        modal = { type: "invoiceImage", invoiceImage: currentImage, zoomed: false, previousModal: expenseFormModal };
        render();
      }
    }
    if (target.dataset.removeInvoiceImage !== undefined && modal?.collection === "expenses") {
      if (!window.confirm(state.lang === "ar" ? "هل تريد حذف صورة الفاتورة؟" : "Remove the invoice image?")) return;
      modal.tempInvoiceImage = null;
      modal.removeInvoiceImage = true;
      render();
    }
    if (target.dataset.toggleInvoiceZoom !== undefined && modal?.type === "invoiceImage") {
      modal.zoomed = !modal.zoomed;
      render();
    }
    if (target.dataset.removeReportImage !== undefined) {
      if (!window.confirm(t("removeImageConfirm"))) return;
      modal.tempImages.splice(Number(target.dataset.removeReportImage), 1);
      render();
    }
    if (target.dataset.siteReportPdf) window.print();
    if (target.dataset.siteReportWhatsapp) {
      window.open(`https://wa.me/?text=${encodeURIComponent(dailyReportWhatsAppText(target.dataset.siteReportWhatsapp))}`, "_blank");
    }
    if (target.dataset.contractorEntry) {
      if (!canPerform("partners", "add")) return;
      modal = {
        mode: "create",
        collection: target.dataset.contractorEntry,
        record: {
          contractorId: target.dataset.contractorId,
          date: todayKey(),
          billingType: target.dataset.contractorEntry === "contractorWorks" ? "meter" : undefined
        },
        returnContractorId: target.dataset.contractorId
      };
      render();
    }
    if (target.dataset.contractorSurveyAdd) {
      if (!canPerform("quantitySurvey", "add")) return;
      modal = {
        mode: "create",
        collection: "contractorSurveys",
        record: {
          contractorId: target.dataset.contractorSurveyAdd,
          surveyNumber: nextSurveyNumber("contractorSurveys"),
          surveyDate: todayKey(),
          unit: "squareMeter",
          count: 1,
          quantity: 0,
          total: 0,
          includeInWorks: false,
          approvalStatus: "draft"
        },
        returnContractorId: target.dataset.contractorSurveyAdd
      };
      render();
    }
    if (target.dataset.editContractorSurvey) {
      if (!canPerform("quantitySurvey", "edit")) return;
      const record = state.data.contractorSurveys.find((item) => item.id === target.dataset.editContractorSurvey);
      if (!record) return;
      modal = {
        mode: "edit",
        collection: "contractorSurveys",
        record,
        returnContractorId: target.dataset.contractorId
      };
      render();
    }
    if (target.dataset.toggleContractorSurveyWork) {
      if (!canPerform("quantitySurvey", "edit")) return;
      const record = state.data.contractorSurveys.find((item) => item.id === target.dataset.toggleContractorSurveyWork);
      if (!record) return;
      const oldData = structuredClone(record);
      record.includeInWorks = !record.includeInWorks;
      stampRecord(record, "updated");
      audit("updated", "contractorSurveys", record, { oldData, newData: record });
      if (window.constructoCloud?.enabled) {
        await constructoCloud.saveCompanyRecord(tenantId(), "contractorSurveys", record);
      }
      await syncContractorSurveyWork(record);
      persist();
      showToast(record.includeInWorks
        ? (state.lang === "ar" ? "تم احتساب الحصر ضمن أعمال ومستحقات المقاول" : "Survey included in contractor works and dues")
        : (state.lang === "ar" ? "تم الاحتفاظ بالحصر للمتابعة فقط" : "Survey kept for tracking only"));
      render();
    }
    if (target.dataset.deleteContractorSurvey) {
      if (!canPerform("quantitySurvey", "delete") || !window.confirm(t("confirmDelete"))) return;
      deleteRecord("contractorSurveys", target.dataset.deleteContractorSurvey);
    }
    if (target.dataset.editContractorRecord) {
      if (!canPerform("partners", "edit")) return;
      const collection = target.dataset.editContractorRecord;
      modal = {
        mode: "edit",
        collection,
        record: state.data[collection].find((item) => item.id === target.dataset.id),
        returnContractorId: target.dataset.contractorId
      };
      render();
    }
    if (target.dataset.deleteContractorRecord) {
      if (!canDeleteModule("partners")) return;
      if (!window.confirm(t("confirmDelete"))) return;
      const collection = target.dataset.deleteContractorRecord;
      const record = state.data[collection].find((item) => item.id === target.dataset.id);
      if (record) {
        const oldData = structuredClone(record);
        markRecordDeleted(record, collection);
        if (collection === "contractorPayments") {
          const expense = state.data.expenses.find((item) => item.contractorPaymentId === record.id && !recordIsDeleted(item));
          if (expense) {
            const expenseOldData = structuredClone(expense);
            markRecordDeleted(expense, "expenses");
            audit("deleted", "expenses", expense, { oldData: expenseOldData, newData: expense });
            if (window.constructoCloud?.enabled) constructoCloud.archiveCompanyRecord(tenantId(), "expenses", expense.id, expense.deletedAt);
          }
        }
        if (window.constructoCloud?.enabled) constructoCloud.archiveCompanyRecord(tenantId(), collection, record.id, record.deletedAt);
        audit("deleted", collection, record, { oldData, newData: record });
        persist();
        render();
      }
    }
    if (target.dataset.archiveCustody) {
      if (!canDeleteModule("advances")) return;
      if (!window.confirm(t("confirmDelete"))) return;
      const custody = custodyById(target.dataset.archiveCustody);
      if (custody) {
        const oldData = structuredClone(custody);
        markRecordDeleted(custody, "custodyAccounts");
        custody.status = "archived";
        audit("deleted", "custodyAccounts", custody, { oldData, newData: custody });
        if (window.constructoCloud?.enabled) constructoCloud.archiveCompanyRecord(tenantId(), "custodyAccounts", custody.id, custody.deletedAt);
        persist();
        render();
      }
    }
    if (target.dataset.exportCustody) downloadExcelReport(custodyReport([target.dataset.exportCustody]));
    if (target.dataset.projectReportPdf) printReport(projectExpensesReport(target.dataset.projectReportPdf));
    if (target.dataset.projectReportExcel) {
      downloadExcelReport(projectExpensesReport(target.dataset.projectReportExcel));
    }
    if (target.dataset.projectReportWhatsapp) {
      window.open(`https://wa.me/?text=${encodeURIComponent(projectExpenseWhatsAppText(target.dataset.projectReportWhatsapp))}`, "_blank");
    }
    if (target.dataset.contractorPdf) printReport(contractorExcelReport(target.dataset.contractorPdf));
    if (target.dataset.contractorExcel) exportContractorReport(target.dataset.contractorExcel);
    if (target.dataset.contractorWhatsapp) {
      window.open(`https://wa.me/?text=${encodeURIComponent(contractorReportText(target.dataset.contractorWhatsapp))}`, "_blank");
    }
    if (target.dataset.analyticsExcel !== undefined) downloadExcelReport(analyticsReport());
    if (target.dataset.analyticsPdf !== undefined || target.dataset.analyticsPrint !== undefined) window.print();
    if (target.dataset.analyticsWhatsapp !== undefined) {
      window.open(`https://wa.me/?text=${encodeURIComponent(analyticsWhatsAppText())}`, "_blank");
    }
    if (target.dataset.analyticsAi !== undefined) requestSmartAnalyticsAi();
    if (target.dataset.attendanceMonth !== undefined) {
      const previousModal = modal;
      modal = {
        type: "attendanceMonth",
        employeeId: target.dataset.employeeId,
        year: Number(target.dataset.year || new Date().getFullYear()),
        monthIndex: Number(target.dataset.attendanceMonth),
        selectedDate: "",
        previousModal
      };
      render();
    }
    if (target.dataset.attendanceDay) {
      modal.selectedDate = target.dataset.attendanceDay;
      render();
    }
    if (target.dataset.monthAttendance) {
      modal.selectedDate = target.dataset.date;
      await saveAttendanceForDate(target.dataset.monthAttendance, target.dataset.date, target.dataset.status);
    }
    if (target.dataset.saveMonthPayroll) {
      const form = document.querySelector("#monthly-payroll-form");
      if (form) {
        await saveMonthlyPayroll(
          target.dataset.saveMonthPayroll,
          Number(target.dataset.year),
          Number(target.dataset.monthIndex),
          form
        );
      }
    }
    if (target.dataset.monthAttendanceExcel !== undefined && modal?.type === "attendanceMonth") {
      const employee = employeeById(modal.employeeId);
      if (employee) downloadExcelReport(monthlyAttendanceReport(employee, modal.year, modal.monthIndex));
    }
    if ((target.dataset.monthAttendancePdf !== undefined || target.dataset.monthAttendancePrint !== undefined) && modal?.type === "attendanceMonth") {
      const employee = employeeById(modal.employeeId);
      if (employee) printReport(monthlyAttendanceReport(employee, modal.year, modal.monthIndex));
    }
    if (target.dataset.employeeEntry) {
      const employeeModule = target.dataset.employeeEntry === "advances" ? "advances"
        : ["employeeDocuments", "employeePerformance", "employeeViolations"].includes(target.dataset.employeeEntry) ? "employees"
          : "payroll";
      if (!canPerform(employeeModule, "add")) return;
      modal = {
        mode: "create",
        collection: target.dataset.employeeEntry,
        record: {
          employeeId: target.dataset.employeeId,
          date: todayKey(),
          month: target.dataset.employeeEntry === "employeePerformance" ? currentMonthKey() : undefined,
          amount: target.dataset.employeeEntry === "overtime" ? 0 : undefined
        },
        returnEmployeeId: target.dataset.employeeId
      };
      render();
    }
    if (target.dataset.attendance) saveAttendance(target.dataset.attendance, target.dataset.status);
    if (target.dataset.payrollAction) setPayrollStatus(target.dataset.employeeId, target.dataset.payrollAction);
    if (target.dataset.exportPayrollEmployee) downloadExcelReport(payrollReport([target.dataset.exportPayrollEmployee]));
    if (target.dataset.exportPayroll !== undefined) exportPayroll();
    if (target.dataset.slip) {
      modal = { type: "salarySlip", employeeId: target.dataset.slip };
      render();
    }
    if (target.dataset.printSlip !== undefined) window.print();
    if (target.dataset.slipWhatsapp) {
      const text = salarySlipText(target.dataset.slipWhatsapp);
      window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, "_blank");
    }
    if (target.dataset.delete) {
      const confirmation = target.dataset.delete === "siteReports" ? t("reportDeleteConfirm") : t("confirmDelete");
      if (!window.confirm(confirmation)) return;
      deleteRecord(target.dataset.delete, target.dataset.id);
    }
    if (target.dataset.restore) restoreRecord(target.dataset.restore, target.dataset.id);
    if (target.dataset.deletedRestore) restoreRecord(target.dataset.deletedRestore, target.dataset.id);
    if (target.dataset.permanentDelete) permanentlyDeleteRecord(target.dataset.permanentDelete, target.dataset.id);
    if (target.dataset.exportRecord) {
      const record = state.data[target.dataset.exportRecord]?.find((item) => item.id === target.dataset.id);
      if (record) exportCollection(target.dataset.exportRecord, [record]);
    }
    if (target.dataset.closeModal !== undefined) {
      modal = modal?.previousModal || null;
      render();
    }
    if (target.dataset.testSound) {
      audioInteractionUnlocked = true;
      playConfiguredSound(target.dataset.testSound, { test: true });
    }
    if (target.dataset.resetSound) resetCustomSound(target.dataset.resetSound);
    if (target.dataset.saveRecord !== undefined) {
      const form = document.querySelector("#record-form");
      if (form) createOrUpdateRecord({ preventDefault() {}, currentTarget: form });
    }
    if (target.dataset.page) {
      const collection = target.dataset.page;
      state.pages[collection] = Math.max(1, (state.pages[collection] || 1) + Number(target.dataset.dir));
      persist();
      render();
    }
    if (target.dataset.export) exportCollection(target.dataset.export);
    if (target.id === "logout-btn") {
      playConfiguredSound("logout");
      audit("logout", "auth", {
        id: sessionUserId(),
        companyId: tenantId(),
        name: currentActor().name,
        email: currentActor().email
      });
      persist();
      stopChatSubscription?.();
      stopChatSubscription = null;
      stopCompanyDataSubscriptions();
      resetMessageNotifications();
      window.clearTimeout(reminderSoundTimer);
      if (window.constructoCloud?.enabled) constructoCloud.logout();
      state.session = null;
      playedExpiryAlertForSession = false;
      state.authNotice = "";
      state.activeModule = "dashboard";
      persist();
      render();
    }
    if (target.id === "ask-ai") answerAi();
    if (target.id === "export-btn") {
      downloadExcelReport(currentPageReport());
    }
    if (target.id === "pdf-btn" || target.id === "print-btn") printReport(currentPageReport());
    if (target.id === "whatsapp-btn") shareReportWhatsApp(currentPageReport());
    if (target.dataset.report) downloadExcelReport(reportForCollection(target.dataset.report));
    if (target.dataset.refreshFirebase !== undefined) refreshFirebaseDiagnostics();
    if (target.dataset.clearAudit !== undefined) {
      state.audit = [];
      persist();
      render();
    }
    if (target.dataset.action === "google") googleLoginAccount();
    if (target.dataset.action === "reset") {
      state.authView = "reset";
      state.authNotice = "";
      render();
    }
  });

  document.addEventListener("change", (event) => {
    if (event.target.id === "quotation-file-input") {
      const files = [...(event.target.files || [])];
      event.target.value = "";
      if (files.length) uploadQuotationFiles(files);
      return;
    }
    if (event.target.dataset.soundToggle) {
      updateSoundPreference([event.target.dataset.soundToggle, "enabled"], event.target.checked);
      return;
    }
    if (event.target.dataset.soundEvent) {
      updateSoundPreference(["events", event.target.dataset.soundEvent], event.target.checked);
      return;
    }
    if (event.target.dataset.soundSource) {
      if (!canManageGeneralSounds()) return;
      const kind = event.target.dataset.soundSource;
      soundSettings()[kind].source = event.target.value;
      if (event.target.value !== "custom") {
        soundSettings()[kind].dataUrl = "";
        soundSettings()[kind].fileName = "";
      }
      persist();
      scheduleSoundReminder();
      render();
      return;
    }
    if (event.target.dataset.soundFile) {
      saveCustomSound(event.target.dataset.soundFile, event.target.files?.[0]);
      event.target.value = "";
      return;
    }
    if (event.target.id === "sound-reminder-interval") {
      if (!canManageGeneralSounds()) return;
      soundSettings().reminder.interval = event.target.value === "custom" ? "custom" : Number(event.target.value);
      persist();
      scheduleSoundReminder();
      render();
      return;
    }
    if (event.target.id === "lang-select" || event.target.id === "settings-lang" || event.target.id === "login-lang") {
      state.lang = event.target.value;
      persist();
      render();
    }
    if (event.target.id === "tenant-select" || event.target.id === "settings-company") {
      state.currentTenantId = event.target.value;
      persist();
      render();
    }
    if (event.target.id === "attendance-date") {
      state.attendanceDate = event.target.value;
      persist();
      render();
    }
    if (event.target.id === "payroll-month") {
      state.payrollMonth = event.target.value;
      persist();
      render();
    }
    if (event.target.id === "absence-deduction-toggle") {
      state.settings.absenceDeductionEnabled = event.target.checked;
      persist();
      render();
    }
    if (event.target.id === "animations-toggle") {
      state.settings.animationsEnabled = event.target.checked;
      persist();
      render();
    }
    if (event.target.id === "analytics-alerts-toggle") {
      state.settings.analyticsAlertsEnabled = event.target.checked;
      persist();
      render();
    }
    if (event.target.id === "analytics-dark-toggle") {
      state.settings.analyticsDarkMode = event.target.checked;
      persist();
      render();
    }
    if (event.target.id === "analytics-alert-threshold") {
      state.settings.analyticsAlertThreshold = Math.max(1, Number(event.target.value || 20));
      persist();
      render();
    }
    if (event.target.id === "backup-file-input") {
      const file = event.target.files?.[0];
      event.target.value = "";
      if (file) {
        modal = { type: "backupImport", file, force: false };
        render();
      }
    }
    if (event.target.id === "force-backup-file-input") {
      const file = event.target.files?.[0];
      event.target.value = "";
      if (file) {
        modal = { type: "backupImport", file, force: true };
        render();
      }
    }
    if (event.target.dataset.companyFeature) {
      updateCompanyFeature(event.target.dataset.companyFeature, event.target.dataset.feature, event.target.checked);
    }
    if (event.target.dataset.companyPlan) {
      const company = state.data.companies.find((item) => item.id === event.target.dataset.companyPlan);
      if (company) {
        company.plan = event.target.value;
        if (window.constructoCloud?.enabled) constructoCloud.updateCompanyAccess(company.id, { plan: company.plan });
        persist();
      }
    }
    if (event.target.name === "useCustody") {
      const field = document.querySelector(".custody-select-field");
      if (field) field.hidden = !event.target.checked;
    }
    if (event.target.name === "projectId" && modal?.collection === "extracts") {
      const project = projectById(event.target.value);
      const clientInput = event.target.closest("form")?.elements.clientName;
      if (project && clientInput && !clientInput.value) clientInput.value = project.client || "";
    }
    if (event.target.name === "assetType" && modal?.collection === "fixedAssets") {
      document.querySelectorAll(".fixed-asset-car-field").forEach((field) => {
        field.hidden = event.target.value !== "car";
      });
    }
    if (event.target.name === "images" && modal?.collection === "siteReports") {
      const files = Array.from(event.target.files || []);
      if (!files.length) return;
      Promise.all(files.map(compressReportImage))
        .then((images) => {
          modal.tempImages = [...(modal.tempImages || []), ...images];
          render();
        })
        .catch(() => showToast(t("imageCompressionFailed")));
    }
    if (event.target.name === "invoiceImageFile" && modal?.collection === "expenses") {
      const file = event.target.files?.[0];
      event.target.value = "";
      if (!file) return;
      compressInvoiceImage(file)
        .then((image) => {
          modal.tempInvoiceImage = image;
          modal.removeInvoiceImage = false;
          render();
        })
        .catch((error) => {
          console.error("Invoice image validation failed", error);
          showToast(error.message);
        });
    }
    if (event.target.name === "documentFileInput" && modal?.collection === "documents") {
      const file = event.target.files?.[0];
      event.target.value = "";
      if (!file) return;
      try {
        validateDocumentFile(file);
        modal.tempDocumentFile = { file, name: file.name, size: file.size, type: file.type };
        render();
      } catch (error) {
        console.error("Document validation failed", error);
        showToast(error.message);
      }
    }
    if (event.target.name === "projectPlanFileInput" && modal?.collection === "projectPlans") {
      const file = event.target.files?.[0];
      event.target.value = "";
      if (!file) return;
      try {
        validateProjectPlanFile(file);
        modal.tempProjectPlanFile = { file, name: file.name, size: file.size, type: file.type };
        render();
      } catch (error) {
        console.error("Project plan validation failed", error);
        showToast(error.message);
      }
    }
    if (event.target.id === "revenue-payment-filter") {
      revenuePaymentFilter = event.target.value;
      render();
    }
    if (event.target.dataset.auditFilter) {
      auditFilters[event.target.dataset.auditFilter] = event.target.value;
      render();
    }
    if (event.target.dataset.deletedFilter) {
      deletedFilters[event.target.dataset.deletedFilter] = event.target.value;
      render();
    }
    if (event.target.dataset.projectExpenseFilter) {
      projectExpenseFilters[event.target.dataset.projectExpenseFilter] = event.target.value;
      render();
    }
    if (event.target.dataset.projectPlanFilter) {
      projectPlanFilters[event.target.dataset.projectPlanFilter] = event.target.value;
      render();
    }
    if (event.target.dataset.contractorFilter) {
      contractorFilters[event.target.dataset.contractorFilter] = event.target.value;
      render();
    }
    if (event.target.dataset.analyticsFilter) {
      const field = event.target.dataset.analyticsFilter;
      if (field === "companyId" && currentRole() !== "masterAdmin") return;
      analyticsFilters[field] = event.target.value;
      if (field === "companyId") analyticsFilters.projectId = "";
      analyticsAiResult = "";
      render();
    }
    if (event.target.dataset.documentFilter) {
      documentFilters[event.target.dataset.documentFilter] = event.target.value;
      render();
    }
    if (event.target.dataset.approvalFilter === "search") {
      approvalFilters.search = event.target.value;
      render();
    }
    if (event.target.dataset.inventoryFilter) {
      inventoryFilters[event.target.dataset.inventoryFilter] = event.target.value;
      render();
    }
    if (event.target.dataset.quotationFilter) {
      quotationFilters[event.target.dataset.quotationFilter] = event.target.value;
      render();
    }
    if (event.target.dataset.surveyFilter) {
      surveyFilters[event.target.dataset.surveyFilter] = event.target.value;
      render();
    }
    if (event.target.dataset.approvalFilter) {
      approvalFilters[event.target.dataset.approvalFilter] = event.target.value;
      render();
    }
    if (modal?.collection === "inventoryCounts" && event.target.name === "itemId") {
      const item = tenantRecords("inventory").find((entry) => entry.id === event.target.value);
      const form = event.target.closest("#record-form");
      if (form?.elements.systemQuantity) form.elements.systemQuantity.value = Number(item?.quantity || 0);
      if (form?.elements.warehouseId && item?.warehouseId) form.elements.warehouseId.value = item.warehouseId;
    }
    if (["companySurveys", "contractorSurveys"].includes(modal?.collection) && event.target.name === "unit") {
      const form = event.target.closest("#record-form");
      const quantity = calculateSurveyQuantity({
        unit: form?.elements.unit?.value,
        length: form?.elements.length?.value,
        width: form?.elements.width?.value,
        height: form?.elements.height?.value,
        count: form?.elements.count?.value,
        manualQuantity: form?.elements.manualQuantity?.value
      });
      if (form?.elements.quantity) form.elements.quantity.value = quantity.toFixed(2);
      if (form?.elements.total) form.elements.total.value = (quantity * Number(form?.elements.unitPrice?.value || 0)).toFixed(2);
    }
    if (modal?.collection === "contractorWorks" && ["quantity", "unitPrice", "billingType"].includes(event.target.name)) {
      const form = event.target.closest("#record-form");
      const quantity = Number(form?.elements.quantity?.value || 0);
      const unitPrice = Number(form?.elements.unitPrice?.value || 0);
      if (form?.elements.total) form.elements.total.value = form.elements.billingType?.value === "meter" ? quantity * unitPrice : unitPrice;
    }
  });

  document.addEventListener("input", (event) => {
    if (["companySurveys", "contractorSurveys"].includes(modal?.collection)
      && ["unit", "length", "width", "height", "count", "manualQuantity", "unitPrice"].includes(event.target.name)) {
      const form = event.target.closest("#record-form");
      const values = {
        unit: form?.elements.unit?.value,
        length: form?.elements.length?.value,
        width: form?.elements.width?.value,
        height: form?.elements.height?.value,
        count: form?.elements.count?.value,
        manualQuantity: form?.elements.manualQuantity?.value
      };
      const quantity = calculateSurveyQuantity(values);
      const total = quantity * Number(form?.elements.unitPrice?.value || 0);
      if (form?.elements.quantity) form.elements.quantity.value = quantity.toFixed(2);
      if (form?.elements.total) form.elements.total.value = total.toFixed(2);
      return;
    }
    if (modal?.collection === "quotationItems" && ["quantity", "unitPrice"].includes(event.target.name)) {
      const form = event.target.closest("#record-form");
      const quantity = Number(form?.elements.quantity?.value || 0);
      const unitPrice = Number(form?.elements.unitPrice?.value || 0);
      if (form?.elements.total) form.elements.total.value = quantity * unitPrice;
      return;
    }
    if (event.target.closest("#monthly-payroll-form") && ["baseSalary", "overtimeHours", "overtimeRate"].includes(event.target.name)) {
      const form = event.target.closest("#monthly-payroll-form");
      const baseSalary = Number(form.elements.baseSalary?.value || 0);
      const advances = Number(form.elements.advancesValue?.value || 0);
      const deductions = Number(form.elements.deductionsValue?.value || 0);
      const bonuses = Number(form.elements.bonusesValue?.value || 0);
      const hours = Number(form.elements.overtimeHours?.value || 0);
      const rate = Number(form.elements.overtimeRate?.value || 0);
      const overtimeTotal = hours * rate;
      const employee = employeeById(modal?.employeeId);
      const monthly = employee && modal?.type === "attendanceMonth"
        ? monthlyAttendanceData(employee, modal.year, modal.monthIndex)
        : null;
      const paidAttendanceDays = monthly
        ? monthly.stats.present + monthly.stats.late + (monthly.stats.halfDay * 0.5)
        : 0;
      const dayRate = baseSalary / 30;
      const earnedSalary = dayRate * paidAttendanceDays;
      const absenceDeduction = Math.max(0, baseSalary - earnedSalary);
      const salaryBeforeCustody = Math.max(0, earnedSalary - advances - deductions + bonuses + overtimeTotal);
      const unsettledCustody = Math.min(Number(monthly?.custodyOutstandingBalance || 0), salaryBeforeCustody);
      const netSalary = Math.max(0, earnedSalary - advances - deductions - unsettledCustody + bonuses + overtimeTotal);
      const overtimeOutput = form.querySelector("[data-month-overtime-total]");
      const absenceOutput = form.querySelector("[data-month-absence-deduction]");
      const netOutput = form.querySelector("[data-month-net-salary]");
      const dayRateOutput = form.querySelector("[data-month-day-rate]");
      const paidDaysOutput = form.querySelector("[data-month-paid-days]");
      const earnedSalaryOutput = form.querySelector("[data-month-earned-salary]");
      if (overtimeOutput) overtimeOutput.textContent = money(overtimeTotal);
      if (absenceOutput) absenceOutput.textContent = money(absenceDeduction);
      if (netOutput) netOutput.textContent = money(netSalary);
      if (dayRateOutput) dayRateOutput.textContent = money(dayRate);
      if (paidDaysOutput) paidDaysOutput.textContent = paidAttendanceDays;
      if (earnedSalaryOutput) earnedSalaryOutput.textContent = money(earnedSalary);
      return;
    }
    if (event.target.id === "sound-volume") {
      const volume = Number(event.target.value) / 100;
      updateSoundPreference(["volume"], volume);
      const output = document.querySelector("#sound-volume-output");
      if (output) output.value = `${event.target.value}%`;
      return;
    }
    if (event.target.id === "sound-reminder-custom") {
      if (!canManageGeneralSounds()) return;
      soundSettings().reminder.customMinutes = Math.max(1, Number(event.target.value || 1));
      persist();
      scheduleSoundReminder();
      return;
    }
    if (event.target.id === "search-box") {
      searchText = event.target.value;
      render();
    }
    if (event.target.dataset.marketplaceFilter) {
      searchText = event.target.value;
      render();
    }
    if (event.target.dataset.documentFilter) {
      documentFilters[event.target.dataset.documentFilter] = event.target.value;
      render();
    }
    if (event.target.dataset.deletedFilter === "search") {
      deletedFilters.search = event.target.value;
      render();
    }
    if (event.target.name === "hours" || event.target.name === "hourlyRate") {
      const form = event.target.closest("#record-form");
      if (form && modal?.collection === "overtime") {
        const hours = Number(form.elements.hours?.value || 0);
        const rate = Number(form.elements.hourlyRate?.value || 0);
        if (form.elements.amount) form.elements.amount.value = hours * rate;
      }
    }
    if (event.target.dataset.projectExpenseFilter) {
      projectExpenseFilters[event.target.dataset.projectExpenseFilter] = event.target.value;
      render();
    }
    if (event.target.dataset.contractorFilter) {
      contractorFilters[event.target.dataset.contractorFilter] = event.target.value;
      render();
    }
    if (event.target.dataset.analyticsFilter) {
      analyticsFilters[event.target.dataset.analyticsFilter] = event.target.value;
      analyticsAiResult = "";
      render();
    }
    if (modal?.collection === "contractorWorks" && ["quantity", "unitPrice", "billingType"].includes(event.target.name)) {
      const form = event.target.closest("#record-form");
      const quantity = Number(form?.elements.quantity?.value || 0);
      const unitPrice = Number(form?.elements.unitPrice?.value || 0);
      const billingType = form?.elements.billingType?.value;
      if (form?.elements.total) form.elements.total.value = billingType === "meter" ? quantity * unitPrice : unitPrice;
    }
  });
}

function render() {
  document.documentElement.lang = state.lang;
  document.documentElement.dir = translations[state.lang].dir;
  document.body.classList.toggle("animations-disabled", !animationsAllowed());
  const app = document.querySelector("#app");
  app.innerHTML = publicRegistrationType() && !state.session ? renderPublicRegistration() : state.session ? renderApp() : renderLogin();
  document.querySelector(".security-loading")?.remove();
  if (state.securityBusy) {
    document.body.insertAdjacentHTML("beforeend", `<div class="security-loading" role="status"><div class="security-spinner"></div><strong>${t("processing")}</strong></div>`);
  }
  const langSelect = document.querySelector("#lang-select") || document.querySelector("#settings-lang") || document.querySelector("#login-lang");
  if (langSelect) langSelect.value = state.lang;
  const settingsCompany = document.querySelector("#settings-company");
  if (settingsCompany) settingsCompany.value = state.currentTenantId;
  if (!state.session) setupLoginIntro();
}

async function initializeApplication() {
  await restoreIndexedDbState();
  await restoreDesktopState();
  render();
  resumeGoogleRedirectLogin();
}

attachEvents();
window.addEventListener("beforeunload", flushDesktopState);
window.constructoReports = {
  current: currentPageReport,
  forCollection: reportForCollection,
  contractor: contractorExcelReport,
  projectExpenses: projectExpensesReport,
  toExcelXml: excelWorkbookXml
};
initializeApplication();

