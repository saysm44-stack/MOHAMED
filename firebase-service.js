(function createFirebaseService() {
  const config = window.CONSTRUCTO_FIREBASE_CONFIG || {};
  const requiredConfig = ["apiKey", "authDomain", "projectId"];
  const missingConfig = requiredConfig.filter((key) => !String(config[key] || "").trim());
  const status = {
    configured: missingConfig.length === 0,
    initialized: false,
    auth: "disconnected",
    firestore: "disconnected",
    realtimeDatabase: "disconnected",
    storage: "disconnected",
    functions: "disconnected",
    offlinePersistence: "disabled",
    localOnly: true,
    reason: "",
    details: [],
    checkedAt: null
  };
  let enabled = false;
  let firebaseApp = null;
  let auth = null;
  let db = null;
  let realtimeDb = null;
  let storage = null;
  let functions = null;
  let pendingGoogleCredential = null;
  let persistenceReady = Promise.resolve();

  function initializeApp(options) {
    return firebase.apps.length ? firebase.app() : firebase.initializeApp(options);
  }

  function getAuth(app) {
    return app.auth();
  }

  function getFirestore(app) {
    return app.firestore();
  }

  function firebaseLog(level, message, error) {
    const method = console[level] || console.log;
    method.call(console, `[Firebase] ${message}`, error || "");
  }

  function firebaseAuthLog(action, error, extra = {}) {
    console.error("[Firebase Auth]", {
      action,
      code: error?.code || "",
      message: error?.message || String(error || ""),
      projectId: config.projectId || "",
      authDomain: config.authDomain || "",
      appId: config.appId || "",
      ...extra
    });
  }

  function initializeRealtimeDatabase() {
    if (!window.firebase || !String(config.databaseURL || "").trim() || typeof firebase.database !== "function") return;
    try {
      const projectId = String(config.projectId || "").trim() || "saasmo1";
      const realtimeApp = firebase.apps.find((app) => app.name === "constructoRealtime")
        || firebase.initializeApp({ projectId, databaseURL: config.databaseURL }, "constructoRealtime");
      realtimeDb = realtimeApp.database();
      status.details.push(`Realtime Database configured: ${config.databaseURL}`);
      firebaseLog("info", `Realtime Database configured for ${projectId}.`);
    } catch (error) {
      status.details.push(`Realtime Database: ${error.message || error}`);
      firebaseLog("error", "Realtime Database initialization failed.", error);
    }
  }

  if (!window.firebase) {
    status.reason = "Firebase SDK failed to load.";
    status.details.push(status.reason);
    firebaseLog("error", status.reason);
  } else if (missingConfig.length) {
    status.reason = `Missing Firebase configuration: ${missingConfig.join(", ")}`;
    status.details.push(status.reason);
    firebaseLog("warn", `${status.reason}. The app will keep using temporary local mode.`);
  } else {
    try {
      firebaseApp = initializeApp(config);
      auth = getAuth(firebaseApp);
      db = getFirestore(firebaseApp);
      persistenceReady = db.enablePersistence({ synchronizeTabs: true })
        .then(() => {
          status.offlinePersistence = "enabled";
          firebaseLog("info", "Firestore offline persistence enabled.");
        })
        .catch((error) => {
          status.offlinePersistence = ["failed-precondition", "unimplemented"].includes(error.code)
            ? "unavailable"
            : "failed";
          status.details.push(`Offline persistence: ${error.code || error.message}`);
          firebaseLog("warn", "Firestore offline persistence could not be enabled.", error);
        });
      realtimeDb = typeof firebase.database === "function" && String(config.databaseURL || "").trim()
        ? firebaseApp.database()
        : null;
      storage = typeof firebase.storage === "function" && String(config.storageBucket || "").trim()
        ? firebaseApp.storage()
        : null;
      functions = firebaseApp.functions();
      enabled = Boolean(auth && db);
      status.initialized = enabled;
      status.auth = auth ? "connected" : "disconnected";
      status.firestore = db ? "connected" : "disconnected";
      status.realtimeDatabase = realtimeDb ? "configured" : "disconnected";
      status.storage = storage ? "connected" : "disconnected";
      status.functions = functions ? "connected" : "disconnected";
      status.localOnly = !enabled;
      status.reason = enabled ? "" : "Firebase services could not be initialized.";
      firebaseLog("info", `Initialized for project ${config.projectId}.`);
    } catch (error) {
      status.reason = error.message || "Firebase initialization failed.";
      status.details.push(status.reason);
      firebaseLog("error", "Initialization failed.", error);
    }
  }
  if (!realtimeDb) initializeRealtimeDatabase();

  function connectedFailure(error, acceptedCodes) {
    return acceptedCodes.includes(error?.code);
  }

  async function diagnoseRealtimeDatabase(result) {
    if (!realtimeDb) {
      result.realtimeDatabase = "disconnected";
      result.details.push("Realtime Database: databaseURL or SDK is missing.");
      return;
    }
    try {
      await realtimeDb.ref("constructoErp/diagnostics").once("value");
      result.realtimeDatabase = "connected";
    } catch (error) {
      result.realtimeDatabase = "disconnected";
      result.details.push(`Realtime Database: ${error.code || error.message}`);
      firebaseLog("warn", "Realtime Database requires authenticated access.", error);
    }
  }

  async function getDiagnostics() {
    const result = JSON.parse(JSON.stringify(status));
    result.checkedAt = new Date().toISOString();
    result.details = [];
    if (!enabled) {
      result.reason ||= missingConfig.length
        ? `Missing Firebase configuration: ${missingConfig.join(", ")}`
        : "Firebase initialization failed.";
      await diagnoseRealtimeDatabase(result);
      return result;
    }

    try {
      await auth.fetchSignInMethodsForEmail("firebase-diagnostic@constructo.invalid");
      result.auth = "connected";
    } catch (error) {
      result.auth = connectedFailure(error, ["auth/operation-not-allowed"]) ? "connected" : "disconnected";
      result.details.push(`Auth: ${error.code || error.message}`);
      firebaseLog(result.auth === "connected" ? "warn" : "error", "Auth diagnostic.", error);
    }

    try {
      await db.collection("_diagnostics").limit(1).get({ source: "server" });
      result.firestore = "connected";
    } catch (error) {
      result.firestore = connectedFailure(error, ["permission-denied"]) ? "connected" : "disconnected";
      result.details.push(`Firestore: ${error.code || error.message}`);
      firebaseLog(result.firestore === "connected" ? "warn" : "error", "Firestore diagnostic.", error);
    }

    await diagnoseRealtimeDatabase(result);

    if (!storage) {
      result.storage = "disconnected";
      result.details.push("Storage: SDK or storageBucket is missing.");
    } else {
      try {
        await storage.ref("_diagnostics/probe.txt").getMetadata();
        result.storage = "connected";
      } catch (error) {
        result.storage = connectedFailure(error, ["storage/object-not-found", "storage/unauthorized"])
          ? "connected"
          : "disconnected";
        result.details.push(`Storage: ${error.code || error.message}`);
        firebaseLog(result.storage === "connected" ? "warn" : "error", "Storage diagnostic.", error);
      }
    }

    result.functions = functions ? "connected" : "disconnected";
    result.localOnly = false;
    result.reason = [result.auth, result.firestore].includes("disconnected")
      ? "One or more Firebase services are unreachable."
      : "";
    Object.assign(status, result);
    return result;
  }

  function initializationStatus() {
    return JSON.parse(JSON.stringify(status));
  }

  function normalizeFirestoreValue(value) {
    if (value?.toDate instanceof Function) return value.toDate().toISOString();
    if (Array.isArray(value)) return value.map(normalizeFirestoreValue);
    if (value && typeof value === "object") {
      return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, normalizeFirestoreValue(item)]));
    }
    return value;
  }

  function documentData(document) {
    return {
      id: document.id,
      ...normalizeFirestoreValue(document.data())
    };
  }

  async function registerCompany(payload) {
    if (!enabled) return { cloud: false };
    try {
      const email = String(payload.email || "").trim().toLowerCase();
      const credential = await auth.createUserWithEmailAndPassword(email, payload.password);
      const request = {
        authUid: credential.user.uid,
        companyName: payload.companyName,
        adminName: payload.adminName,
        phone: payload.phone,
        email,
        activityType: payload.activityType,
        location: payload.location,
        status: "pending",
        createdAt: firebase.firestore.FieldValue.serverTimestamp()
      };
      await db.collection("joinRequests").doc(credential.user.uid).set(request);
      await auth.signOut();
      return { cloud: true, id: credential.user.uid };
    } catch (error) {
      firebaseAuthLog("registerCompany", error, { email: payload?.email || "" });
      throw error;
    }
  }

  async function setupMasterAccount(email, password) {
    if (!enabled) return { cloud: false };
    try {
      const normalizedEmail = String(email || "").trim().toLowerCase();
      if (!normalizedEmail) throw new Error("EMAIL_REQUIRED");
      const methods = await auth.fetchSignInMethodsForEmail(normalizedEmail).catch(() => []);
      const credential = methods.includes("password")
        ? await auth.signInWithEmailAndPassword(normalizedEmail, password)
        : await auth.createUserWithEmailAndPassword(normalizedEmail, password);
      try {
        const callable = functions?.httpsCallable?.("bootstrapMasterUser");
        if (callable) await callable({ email: normalizedEmail });
      } catch (error) {
        if (!canUseClientBootstrapFallback(error)) throw error;
        firebaseLog("warn", "Master bootstrap function is unavailable; using master email fallback.", error);
      }
      await credential.user.getIdToken(true);
      return sessionFromCurrentUser(credential.user);
    } catch (error) {
      firebaseAuthLog("setupMasterAccount", error, { email });
      throw error;
    }
  }

  async function setAuthPersistence(remember = true) {
    if (!enabled || !auth?.setPersistence) return;
    const persistence = remember === false
      ? firebase.auth.Auth.Persistence.SESSION
      : firebase.auth.Auth.Persistence.LOCAL;
    try {
      await auth.setPersistence(persistence);
    } catch (error) {
      status.details.push(`Auth persistence: ${error.code || error.message}`);
      firebaseLog("warn", "Could not update Auth session persistence.", error);
    }
  }

  async function login(email, password, remember = true) {
    if (!enabled) return { cloud: false };
    try {
      await setAuthPersistence(remember);
      const credential = await auth.signInWithEmailAndPassword(email, password);
      const session = await sessionFromCurrentUser(credential.user);
      const requestSnapshot = await db.collection("joinRequests").doc(credential.user.uid).get();
      const joinRequest = requestSnapshot.exists ? requestSnapshot.data() : {};
      return {
        ...session,
        status: session.status || joinRequest.status || "pending",
        adminMessage: joinRequest.adminMessage || "",
      };
    } catch (error) {
      firebaseAuthLog("login", error, { email });
      throw error;
    }
  }

  function normalizeRole(role) {
    if (role === "master_admin") return "masterAdmin";
    if (role === "super_admin") return "masterAdmin";
    if (role === "company_owner") return "companyOwner";
    if (role === "company_admin") return "admin";
    if (role === "manager") return "generalManager";
    if (role === "project_manager") return "projectManager";
    if (role === "engineer") return "siteEngineer";
    if (role === "site_engineer") return "siteEngineer";
    if (role === "hr") return "hrManager";
    return role;
  }

  function canUseClientBootstrapFallback(error) {
    return [
      "functions/not-found",
      "functions/unimplemented",
      "functions/permission-denied",
      "functions/internal",
      "functions/unavailable",
      "functions/failed-precondition"
    ].includes(error?.code);
  }

  async function createGoogleJoinRequest(user) {
    const requestRef = db.collection("joinRequests").doc(user.uid);
    const requestSnapshot = await requestRef.get();
    if (requestSnapshot.exists) return { status: requestSnapshot.data().status || "pending" };
    const name = user.displayName || String(user.email || "").split("@")[0] || "Google user";
    await requestRef.set({
      authUid: user.uid,
      companyName: `${name} Company`,
      adminName: name,
      phone: user.phoneNumber || "",
      email: String(user.email || "").trim().toLowerCase(),
      activityType: "Construction",
      location: "",
      provider: "google.com",
      status: "pending",
      createdAt: firebase.firestore.FieldValue.serverTimestamp()
    });
    return { status: "pending" };
  }

  async function sessionFromCurrentUser(user, bootstrapGoogle = false) {
    if (!user) return null;
    let bootstrap = null;
    if (bootstrapGoogle) {
      try {
        const callable = functions.httpsCallable("bootstrapGoogleUser");
        bootstrap = (await callable()).data;
        await user.getIdToken(true);
      } catch (error) {
        if (!canUseClientBootstrapFallback(error)) throw error;
        if (String(user.email || "").trim().toLowerCase() === "saysm44@gmail.com") {
          bootstrap = { role: "masterAdmin", status: "active", companyId: null };
        } else {
          bootstrap = await createGoogleJoinRequest(user);
        }
        firebaseLog("warn", "Google bootstrap function is unavailable; using client-safe fallback.", error);
      }
    } else if (String(user.email || "").trim().toLowerCase() === "saysm44@gmail.com") {
      try {
        const callable = functions.httpsCallable("bootstrapMasterUser");
        bootstrap = (await callable()).data;
      } catch (error) {
        if (!canUseClientBootstrapFallback(error)) throw error;
        bootstrap = { role: "masterAdmin", status: "active", companyId: null };
        firebaseLog("warn", "Master bootstrap function is unavailable; using master email fallback.", error);
      }
      await user.getIdToken(true);
    }
    const token = await user.getIdTokenResult(true);
    const profileSnapshot = await db.collection("users").doc(user.uid).get();
    const profile = profileSnapshot.exists ? profileSnapshot.data() : {};
    const companyId = token.claims.companyId || profile.companyId || bootstrap?.companyId || null;
    const companySnapshot = companyId ? await db.collection("companies").doc(companyId).get() : null;
    const company = companySnapshot?.exists ? companySnapshot.data() : {};
    return {
      cloud: true,
      uid: user.uid,
      email: user.email,
      name: profile.name || user.displayName || "",
      photoURL: profile.photoURL || user.photoURL || "",
      role: normalizeRole(token.claims.role || profile.role || bootstrap?.role),
      companyId,
      status: company.status || profile.status || token.claims.status || bootstrap?.status || "pending",
      features: profile.features || token.claims.features || {},
      permissions: profile.permissions || {}
    };
  }

  function googleProvider() {
    const provider = new firebase.auth.GoogleAuthProvider();
    provider.setCustomParameters({ prompt: "select_account" });
    return provider;
  }

  async function googleLogin() {
    if (!enabled) return { cloud: false };
    const provider = googleProvider();
    try {
      if (window.matchMedia("(max-width: 700px)").matches) {
        await auth.signInWithRedirect(provider);
        return { cloud: true, redirecting: true };
      }
      const result = await auth.signInWithPopup(provider);
      return sessionFromCurrentUser(result.user, true);
    } catch (error) {
      if (error.code !== "auth/account-exists-with-different-credential") {
        firebaseAuthLog("googleLogin", error);
        throw error;
      }
      pendingGoogleCredential = firebase.auth.GoogleAuthProvider.credentialFromError(error);
      const email = error.email || "";
      const methods = email ? await auth.fetchSignInMethodsForEmail(email) : [];
      return { cloud: true, requiresLink: true, email, methods };
    }
  }

  async function consumeGoogleRedirectResult() {
    if (!enabled) return null;
    try {
      const result = await auth.getRedirectResult();
      if (!result?.user) return null;
      return sessionFromCurrentUser(result.user, true);
    } catch (error) {
      if (error.code !== "auth/account-exists-with-different-credential") {
        firebaseAuthLog("consumeGoogleRedirectResult", error);
        throw error;
      }
      pendingGoogleCredential = firebase.auth.GoogleAuthProvider.credentialFromError(error);
      const email = error.email || "";
      const methods = email ? await auth.fetchSignInMethodsForEmail(email) : [];
      return { cloud: true, requiresLink: true, email, methods };
    }
  }

  async function linkGoogleAccount(email, password) {
    if (!enabled || !pendingGoogleCredential) throw new Error("GOOGLE_LINK_EXPIRED");
    const credential = await auth.signInWithEmailAndPassword(email, password);
    await credential.user.linkWithCredential(pendingGoogleCredential);
    pendingGoogleCredential = null;
    return sessionFromCurrentUser(credential.user, true);
  }

  async function requestPasswordReset(email) {
    if (!enabled) return { cloud: false };
    try {
      const normalized = String(email || "").trim().toLowerCase();
      if (!normalized) throw new Error("EMAIL_REQUIRED");
      const methods = await auth.fetchSignInMethodsForEmail(normalized);
      if (methods.length && !methods.includes("password")) {
        return { cloud: true, googleOnly: methods.includes("google.com") };
      }
      await auth.sendPasswordResetEmail(normalized, {
        url: `${window.location.origin}${window.location.pathname}`
      });
      return { cloud: true, sent: true };
    } catch (error) {
      firebaseAuthLog("requestPasswordReset", error, { email });
      throw error;
    }
  }

  async function verifyPasswordResetCode(code) {
    if (!enabled) return { cloud: false };
    return { cloud: true, email: await auth.verifyPasswordResetCode(code) };
  }

  async function confirmPasswordReset(code, newPassword) {
    if (!enabled) return { cloud: false };
    await auth.confirmPasswordReset(code, newPassword);
    return { cloud: true };
  }

  async function logout() {
    if (enabled) await auth.signOut();
  }

  async function restoreSession() {
    if (!enabled) return null;
    const user = await new Promise((resolve, reject) => {
      let unsubscribe = () => {};
      unsubscribe = auth.onAuthStateChanged(
        (currentUser) => {
          unsubscribe();
          resolve(currentUser);
        },
        (error) => {
          unsubscribe();
          reject(error);
        }
      );
    });
    return user ? sessionFromCurrentUser(user) : null;
  }

  async function getIdToken() {
    if (!enabled || !auth.currentUser) return null;
    return auth.currentUser.getIdToken();
  }

  async function loadCollection(name) {
    if (!enabled) return [];
    await persistenceReady;
    const snapshot = await db.collection(name).get();
    return snapshot.docs
      .map(documentData)
      .sort((a, b) => String(b.createdAt?.toDate?.() || b.createdAt || "").localeCompare(String(a.createdAt?.toDate?.() || a.createdAt || "")));
  }

  async function getCompany(companyId) {
    if (!enabled || !companyId) return null;
    const snapshot = await db.collection("companies").doc(companyId).get();
    return snapshot.exists ? documentData(snapshot) : null;
  }

  async function loadCompanyMessages(companyId) {
    if (!enabled || !companyId) return [];
    const snapshot = await db.collection("companyMessages").where("companyId", "==", companyId).get();
    return snapshot.docs.map(documentData);
  }

  const topLevelCompanyModules = new Set([
    "projects", "employees", "attendance", "dailyAttendance", "annualAttendance",
    "expenses", "revenues", "payroll", "advances", "deductions", "bonuses", "overtime",
    "custodyAccounts", "custodyTransactions", "suppliers", "contractors", "workers",
    "marketplace_requests", "marketplace_reviews", "notifications", "messages", "documents",
    "settings", "partners", "extracts", "accounting", "contractorContracts", "contractorWorks",
    "contractorPayments", "contractorDeductions", "siteReports", "siteReportImages", "fixedAssets",
    "warehouses", "inventoryItems", "inventoryReceipts", "inventoryIssues", "inventoryCounts",
    "employeeDocuments", "employeePerformance", "employeeViolations", "supplierQuotations",
    "quotationItems", "purchaseOrders", "companySurveys", "contractorSurveys", "approvalRequests",
    "projectPlans", "assistantLogs", "marketSuppliers", "marketRfq", "marketplaceOffers",
    "marketScrap", "workerRequests", "platformWorkers", "platformSubscriptions", "equipment"
  ]);

  const nestedCompanyModules = new Set([
    "projects", "employees", "attendance", "dailyAttendance", "annualAttendance",
    "expenses", "revenues", "payroll", "advances", "deductions", "bonuses", "overtime",
    "custodyAccounts", "custodyTransactions", "contractors", "documents", "messages",
    "reports", "notifications", "settings", "extracts", "contractorContracts", "contractorWorks",
    "contractorPayments", "contractorDeductions", "siteReports", "siteReportImages", "fixedAssets",
    "warehouses", "inventoryItems", "inventoryReceipts", "inventoryIssues", "inventoryCounts",
    "employeeDocuments", "employeePerformance", "employeeViolations", "supplierQuotations",
    "quotationItems", "purchaseOrders", "companySurveys", "contractorSurveys", "approvalRequests",
    "projectPlans", "assistantLogs", "securityLog"
  ]);

  function companyModule(companyId, moduleName) {
    if (nestedCompanyModules.has(moduleName)) {
      return db.collection("companies").doc(companyId).collection(moduleName);
    }
    if (topLevelCompanyModules.has(moduleName)) return db.collection(moduleName);
    return db.collection("companies")
      .doc(companyId)
      .collection("data")
      .doc(moduleName)
      .collection("records");
  }

  function legacyCompanyModuleRefs(companyId, moduleName) {
    const refs = [];
    if (nestedCompanyModules.has(moduleName) && topLevelCompanyModules.has(moduleName)) {
      refs.push(db.collection(moduleName).where("companyId", "==", companyId));
    }
    refs.push(db.collection("companies").doc(companyId).collection("data").doc(moduleName).collection("records"));
    return refs;
  }

  async function mirrorNestedCompanyRecord(companyId, moduleName, recordId, data, options = {}) {
    if (!nestedCompanyModules.has(moduleName) || !topLevelCompanyModules.has(moduleName)) return;
    await db.collection(moduleName).doc(recordId).set(data, options);
  }

  function writableCompanyModuleRefs(companyId, moduleName, recordId) {
    const refs = [companyModule(companyId, moduleName).doc(recordId)];
    if (nestedCompanyModules.has(moduleName) && topLevelCompanyModules.has(moduleName)) {
      refs.push(db.collection(moduleName).doc(recordId));
    }
    return refs;
  }

  async function loadCompanyModule(companyId, moduleName) {
    if (!enabled || !companyId || !moduleName) return [];
    await persistenceReady;
    if (nestedCompanyModules.has(moduleName)) {
      const records = [];
      const currentSnapshot = await companyModule(companyId, moduleName).get();
      records.push(...currentSnapshot.docs.map(documentData));
      for (const query of legacyCompanyModuleRefs(companyId, moduleName)) {
        try {
          const legacySnapshot = await query.get();
          records.unshift(...legacySnapshot.docs.map(documentData));
        } catch (error) {
          firebaseLog("warn", `Legacy module load skipped: ${moduleName}.`, error);
        }
      }
      return [...new Map(records.map((record) => [record.id, record])).values()];
    }
    if (topLevelCompanyModules.has(moduleName)) {
      const records = [];
      const snapshot = await db.collection(moduleName).where("companyId", "==", companyId).get();
      records.push(...snapshot.docs.map(documentData));
      try {
        const legacySnapshot = await db.collection("companies").doc(companyId).collection("data").doc(moduleName).collection("records").get();
        records.push(...legacySnapshot.docs.map(documentData));
      } catch (error) {
        firebaseLog("warn", `Legacy module load skipped: ${moduleName}.`, error);
      }
      return [...new Map(records.map((record) => [record.id, record])).values()];
    }
    const snapshot = await companyModule(companyId, moduleName).get();
    return snapshot.docs.map(documentData);
  }

  function subscribeCollection(name, callback, onError) {
    if (!enabled || !name) return () => {};
    return db.collection(name).onSnapshot(
      { includeMetadataChanges: true },
      (snapshot) => callback(snapshot.docs.map(documentData), {
        fromCache: snapshot.metadata.fromCache,
        hasPendingWrites: snapshot.metadata.hasPendingWrites
      }),
      (error) => {
        firebaseLog("error", `Realtime collection subscription failed: ${name}.`, error);
        onError?.(error);
      }
    );
  }

  function subscribeCompanyModule(companyId, moduleName, callback, onError) {
    if (!enabled || !companyId || !moduleName) return () => {};
    if (nestedCompanyModules.has(moduleName)) {
      const sourceRecords = new Map();
      const emit = (metadata = {}) => {
        const orderedSources = [
          ...[...sourceRecords.entries()].filter(([key]) => key !== "nested"),
          ...(sourceRecords.has("nested") ? [["nested", sourceRecords.get("nested")]] : [])
        ];
        const records = orderedSources
          .flatMap(([, value]) => value)
          .reduce((map, record) => map.set(record.id, record), new Map());
        callback([...records.values()], metadata);
      };
      const subscriptions = [];
      const subscribeQuery = (key, query, warnOnly = false) => {
        subscriptions.push(query.onSnapshot(
          { includeMetadataChanges: true },
          (snapshot) => {
            sourceRecords.set(key, snapshot.docs.map(documentData));
            emit({
              fromCache: snapshot.metadata.fromCache,
              hasPendingWrites: snapshot.metadata.hasPendingWrites
            });
          },
          (error) => {
            if (warnOnly) firebaseLog("warn", `Legacy module subscription skipped: ${moduleName}.`, error);
            else {
              firebaseLog("error", `Realtime nested module subscription failed: ${moduleName}.`, error);
              onError?.(error);
            }
          }
        ));
      };
      subscribeQuery("nested", companyModule(companyId, moduleName));
      legacyCompanyModuleRefs(companyId, moduleName).forEach((query, index) => {
        subscribeQuery(`legacy-${index}`, query, true);
      });
      return () => subscriptions.forEach((unsubscribe) => unsubscribe());
    }
    if (topLevelCompanyModules.has(moduleName)) {
      let currentRecords = [];
      let legacyRecords = [];
      const emit = (metadata = {}) => callback(
        [...new Map([...currentRecords, ...legacyRecords].map((record) => [record.id, record])).values()],
        metadata
      );
      const unsubscribeCurrent = db.collection(moduleName)
        .where("companyId", "==", companyId)
        .onSnapshot(
          { includeMetadataChanges: true },
          (snapshot) => {
            currentRecords = snapshot.docs.map(documentData);
            emit({
              fromCache: snapshot.metadata.fromCache,
              hasPendingWrites: snapshot.metadata.hasPendingWrites
            });
          },
          (error) => {
            firebaseLog("error", `Realtime top-level module subscription failed: ${moduleName}.`, error);
            onError?.(error);
          }
        );
      const unsubscribeLegacy = db.collection("companies").doc(companyId).collection("data").doc(moduleName).collection("records")
        .onSnapshot(
          { includeMetadataChanges: true },
          (snapshot) => {
            legacyRecords = snapshot.docs.map(documentData);
            emit({
              fromCache: snapshot.metadata.fromCache,
              hasPendingWrites: snapshot.metadata.hasPendingWrites
            });
          },
          (error) => firebaseLog("warn", `Legacy module subscription skipped: ${moduleName}.`, error)
        );
      return () => {
        unsubscribeCurrent();
        unsubscribeLegacy();
      };
    }
    return companyModule(companyId, moduleName).onSnapshot(
      { includeMetadataChanges: true },
      (snapshot) => callback(snapshot.docs.map(documentData), {
        fromCache: snapshot.metadata.fromCache,
        hasPendingWrites: snapshot.metadata.hasPendingWrites
      }),
      (error) => {
        firebaseLog("error", `Realtime module subscription failed: ${moduleName}.`, error);
        onError?.(error);
      }
    );
  }

  function subscribeCompanyUsers(companyId, callback, onError) {
    if (!enabled || !companyId) return () => {};
    return db.collection("companies").doc(companyId).collection("users").onSnapshot(
      { includeMetadataChanges: true },
      (snapshot) => callback(snapshot.docs.map(documentData), {
        fromCache: snapshot.metadata.fromCache,
        hasPendingWrites: snapshot.metadata.hasPendingWrites
      }),
      (error) => onError?.(error)
    );
  }

  function subscribeCompanyAuditLogs(companyId, callback, onError) {
    if (!enabled || !companyId) return () => {};
    const query = companyId === "*"
      ? db.collection("audit_logs").limit(500)
      : db.collection("audit_logs").where("companyId", "==", companyId).limit(500);
    let currentEntries = [];
    let legacyEntries = [];
    const emit = (metadata = {}) => callback(
      [...new Map([...currentEntries, ...legacyEntries].map((entry) => [entry.id, entry])).values()]
        .sort((left, right) => String(right.timestamp || right.createdAt || "").localeCompare(String(left.timestamp || left.createdAt || ""))),
      metadata
    );
    const unsubscribeCurrent = query.onSnapshot(
        { includeMetadataChanges: true },
        (snapshot) => {
          currentEntries = snapshot.docs.map(documentData);
          emit({
          fromCache: snapshot.metadata.fromCache,
          hasPendingWrites: snapshot.metadata.hasPendingWrites
          });
        },
        (error) => onError?.(error)
      );
    if (companyId === "*") return unsubscribeCurrent;
    const unsubscribeLegacy = db.collection("companies").doc(companyId).collection("auditLogs")
      .limit(500)
      .onSnapshot(
        { includeMetadataChanges: true },
        (snapshot) => {
          legacyEntries = snapshot.docs.map(documentData);
          emit({
            fromCache: snapshot.metadata.fromCache,
            hasPendingWrites: snapshot.metadata.hasPendingWrites
          });
        },
        (error) => firebaseLog("warn", "Legacy audit subscription failed.", error)
      );
    return () => {
      unsubscribeCurrent();
      unsubscribeLegacy();
    };
  }

  function subscribeCompanyMessages(companyId, callback, onError) {
    if (!enabled || !companyId) return () => {};
    return db.collection("companyMessages")
      .where("companyId", "==", companyId)
      .onSnapshot(
        { includeMetadataChanges: true },
        (snapshot) => callback(snapshot.docs.map(documentData), {
          fromCache: snapshot.metadata.fromCache,
          hasPendingWrites: snapshot.metadata.hasPendingWrites
        }),
        (error) => onError?.(error)
      );
  }

  function subscribeCompany(companyId, callback, onError) {
    if (!enabled || !companyId) return () => {};
    return db.collection("companies").doc(companyId).onSnapshot(
      { includeMetadataChanges: true },
      (snapshot) => callback(snapshot.exists ? documentData(snapshot) : null, {
        fromCache: snapshot.metadata.fromCache,
        hasPendingWrites: snapshot.metadata.hasPendingWrites
      }),
      (error) => onError?.(error)
    );
  }

  async function saveCompanyRecord(companyId, moduleName, record) {
    if (!enabled || !companyId || !moduleName || !record?.id) return { cloud: false };
    const now = new Date().toISOString();
    const actorId = auth.currentUser?.uid || record.createdBy || "";
    const cleanRecord = JSON.parse(JSON.stringify({
      ...record,
      companyId,
      tenantId: companyId,
      isDeleted: record.isDeleted === true,
      createdAt: record.createdAt || now,
      createdBy: record.createdBy || actorId,
      updatedAt: now,
      updatedBy: actorId,
      syncedAt: now
    }));
    if (cleanRecord.isDeleted === false) {
      cleanRecord.deletedAt = firebase.firestore.FieldValue.delete();
      ["deletedBy", "deletedByUserId", "deletedByUserName", "deletedByRole", "deleteSourcePage", "statusBeforeDelete"]
        .forEach((field) => { cleanRecord[field] = firebase.firestore.FieldValue.delete(); });
    }
    await Promise.all(
      writableCompanyModuleRefs(companyId, moduleName, record.id)
        .map((ref) => ref.set(cleanRecord, { merge: true }))
    );
    return { cloud: true };
  }

  async function saveExpenseWithCustodyTransaction({ companyId, expense, previousExpense, movementRecords = [] }) {
    if (!enabled || !companyId || !expense?.id) return { cloud: false };
    const expenses = companyModule(companyId, "expenses");
    const custodies = companyModule(companyId, "custodyAccounts");
    const movements = companyModule(companyId, "custodyTransactions");
    const expenseRef = expenses.doc(expense.id);
    const oldCustodyId = previousExpense?.useCustody ? previousExpense.custodyId : null;
    const newCustodyId = expense.useCustody ? expense.custodyId : null;
    const oldAmount = oldCustodyId ? Number(previousExpense.amount || 0) : 0;
    const newAmount = newCustodyId ? Number(expense.amount || 0) : 0;
    const oldRef = oldCustodyId ? custodies.doc(oldCustodyId) : null;
    const newRef = newCustodyId ? custodies.doc(newCustodyId) : null;
    const reversalMovement = movementRecords.find((movement) => movement.type === "expense_reversal" && movement.custodyId === oldCustodyId);
    const adjustmentMovement = movementRecords.find((movement) => movement.custodyId === newCustodyId && movement !== reversalMovement);
    const reversalRef = oldCustodyId && oldCustodyId !== newCustodyId
      ? (reversalMovement?.id ? movements.doc(reversalMovement.id) : movements.doc())
      : null;
    const adjustmentRef = newCustodyId && (oldCustodyId !== newCustodyId || oldAmount !== newAmount)
      ? (adjustmentMovement?.id ? movements.doc(adjustmentMovement.id) : movements.doc())
      : null;

    await db.runTransaction(async (transaction) => {
      const oldSnapshot = oldRef ? await transaction.get(oldRef) : null;
      const newSnapshot = newRef && newCustodyId !== oldCustodyId ? await transaction.get(newRef) : oldSnapshot;
      const now = new Date().toISOString();

      if (oldRef && oldCustodyId !== newCustodyId) {
        if (!oldSnapshot?.exists) throw new Error("Custody account not found");
        const before = Number(oldSnapshot.data().balance || 0);
        const after = before + oldAmount;
        transaction.set(oldRef, { balance: after, updatedAt: now, updatedBy: auth.currentUser?.uid || "" }, { merge: true });
        transaction.set(reversalRef, {
          ...(reversalMovement || {}),
          id: reversalRef.id,
          companyId,
          tenantId: companyId,
          employeeId: previousExpense.employeeId || oldSnapshot.data().employeeId,
          custodyId: oldCustodyId,
          expenseId: expense.id,
          type: "expense_reversal",
          description: previousExpense.description || previousExpense.category || "",
          amount: oldAmount,
          date: expense.date,
          balanceBefore: before,
          balanceAfter: after,
          isDeleted: false,
          createdBy: auth.currentUser?.uid || expense.createdBy,
          createdAt: now,
          updatedAt: now,
          updatedBy: auth.currentUser?.uid || ""
        });
      }

      if (newRef) {
        if (!newSnapshot?.exists) throw new Error("Custody account not found");
        const delta = oldCustodyId === newCustodyId ? newAmount - oldAmount : newAmount;
        if (delta !== 0) {
          const before = Number(newSnapshot.data().balance || 0) + (oldCustodyId === newCustodyId ? 0 : 0);
          const after = before - delta;
          if (after < 0) throw new Error("INSUFFICIENT_CUSTODY");
          transaction.set(newRef, { balance: after, updatedAt: now, updatedBy: auth.currentUser?.uid || "" }, { merge: true });
        transaction.set(adjustmentRef, {
            ...(adjustmentMovement || {}),
            id: adjustmentRef.id,
            companyId,
            tenantId: companyId,
            employeeId: expense.employeeId || newSnapshot.data().employeeId,
            custodyId: newCustodyId,
            expenseId: expense.id,
            type: delta > 0 ? "expense" : "expense_reversal",
            description: expense.description || expense.category || "",
            amount: Math.abs(delta),
            date: expense.date,
            balanceBefore: before,
            balanceAfter: after,
            isDeleted: false,
            createdBy: auth.currentUser?.uid || expense.createdBy,
            createdAt: now,
            updatedAt: now,
            updatedBy: auth.currentUser?.uid || ""
          });
          expense.custodyBalanceAfter = after;
        }
      }

      transaction.set(expenseRef, JSON.parse(JSON.stringify({
        ...expense,
        companyId,
        tenantId: companyId,
        isDeleted: expense.isDeleted === true,
        createdAt: expense.createdAt || now,
        createdBy: expense.createdBy || auth.currentUser?.uid || "",
        updatedAt: now,
        updatedBy: auth.currentUser?.uid || "",
        syncedAt: now
      })), { merge: true });
    });
    return { cloud: true, custodyBalanceAfter: expense.custodyBalanceAfter };
  }

  async function archiveExpenseWithCustodyTransaction({ companyId, expense, restore = false, movement = null }) {
    if (!enabled || !companyId || !expense?.id) return { cloud: false };
    const expenseRef = companyModule(companyId, "expenses").doc(expense.id);
    if (!expense.useCustody || !expense.custodyId) {
      await expenseRef.set({
        isDeleted: !restore,
        deletedAt: restore ? firebase.firestore.FieldValue.delete() : new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        updatedBy: auth.currentUser?.uid || "",
        syncedAt: new Date().toISOString()
      }, { merge: true });
      return { cloud: true };
    }
    const custodyRef = companyModule(companyId, "custodyAccounts").doc(expense.custodyId);
    const movementCollection = companyModule(companyId, "custodyTransactions");
    const movementRef = movement?.id ? movementCollection.doc(movement.id) : movementCollection.doc();
    await db.runTransaction(async (transaction) => {
      const custodySnapshot = await transaction.get(custodyRef);
      if (!custodySnapshot.exists) throw new Error("Custody account not found");
      const before = Number(custodySnapshot.data().balance || 0);
      const change = restore ? -Number(expense.amount || 0) : Number(expense.amount || 0);
      const after = before + change;
      if (after < 0) throw new Error("INSUFFICIENT_CUSTODY");
      const now = new Date().toISOString();
      transaction.set(custodyRef, { balance: after, updatedAt: now, updatedBy: auth.currentUser?.uid || "" }, { merge: true });
      transaction.set(movementRef, {
        ...(movement || {}),
        id: movementRef.id,
        companyId,
        tenantId: companyId,
        employeeId: expense.employeeId,
        custodyId: expense.custodyId,
        expenseId: expense.id,
        type: restore ? "expense" : "expense_reversal",
        description: expense.description || expense.category || "",
        amount: Number(expense.amount || 0),
        date: expense.date,
        balanceBefore: before,
        balanceAfter: after,
        isDeleted: false,
        createdBy: auth.currentUser?.uid || expense.createdBy,
        createdAt: now,
        updatedAt: now,
        updatedBy: auth.currentUser?.uid || ""
      });
      transaction.set(expenseRef, {
        isDeleted: !restore,
        deletedAt: restore ? firebase.firestore.FieldValue.delete() : now,
        custodyBalanceAfter: after,
        updatedAt: now,
        updatedBy: auth.currentUser?.uid || "",
        syncedAt: now
      }, { merge: true });
    });
    return { cloud: true };
  }

  async function archiveCompanyRecord(companyId, moduleName, recordId, deletedAt, metadata = {}) {
    if (!enabled || !companyId || !moduleName || !recordId) return { cloud: false };
    const archivePatch = {
      ...JSON.parse(JSON.stringify(metadata || {})),
      companyId,
      tenantId: companyId,
      isDeleted: true,
      deletedAt: deletedAt || new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      updatedBy: auth.currentUser?.uid || "",
      syncedAt: new Date().toISOString()
    };
    await Promise.all(
      writableCompanyModuleRefs(companyId, moduleName, recordId)
        .map((ref) => ref.set(archivePatch, { merge: true }))
    );
    return { cloud: true };
  }

  async function replaceCompanyModule(companyId, moduleName, records) {
    if (!enabled || !companyId || !moduleName) return { cloud: false };
    const collections = [{ ref: companyModule(companyId, moduleName), topLevelMirror: false }];
    if (nestedCompanyModules.has(moduleName) && topLevelCompanyModules.has(moduleName)) {
      collections.push({ ref: db.collection(moduleName), topLevelMirror: true });
    }
    const incoming = new Map((records || []).map((record) => [record.id, record]));
    const writes = [];

    for (const collection of collections) {
      const snapshot = collection.topLevelMirror
        ? await collection.ref.where("companyId", "==", companyId).get()
        : await collection.ref.get();
      snapshot.docs.forEach((document) => {
        if (!incoming.has(document.id)) {
          writes.push({
            ref: document.ref,
            merge: true,
            data: {
              companyId,
              tenantId: companyId,
              isDeleted: true,
              deletedAt: new Date().toISOString(),
              updatedAt: new Date().toISOString(),
              updatedBy: auth.currentUser?.uid || "",
              syncedAt: new Date().toISOString()
            }
          });
        }
      });
    }
    incoming.forEach((record) => {
      const data = JSON.parse(JSON.stringify({
        ...record,
        companyId,
        tenantId: companyId,
        isDeleted: record.isDeleted === true,
        createdAt: record.createdAt || new Date().toISOString(),
        createdBy: record.createdBy || auth.currentUser?.uid || "",
        updatedAt: new Date().toISOString(),
        updatedBy: auth.currentUser?.uid || "",
        syncedAt: new Date().toISOString()
      }));
      collections.forEach((collection) => {
        writes.push({
          ref: collection.ref.doc(record.id),
          merge: false,
          data
        });
      });
    });

    for (let index = 0; index < writes.length; index += 450) {
      const batch = db.batch();
      writes.slice(index, index + 450).forEach((write) => batch.set(write.ref, write.data, { merge: write.merge }));
      await batch.commit();
    }
    return { cloud: true };
  }

  async function resetCompanyModules(companyId, moduleNames) {
    if (!enabled || !companyId) return { cloud: false };
    for (const moduleName of moduleNames) {
      await replaceCompanyModule(companyId, moduleName, []);
    }
    return { cloud: true };
  }

  async function secureResetCompanyData(companyId, moduleNames) {
    if (!enabled || !companyId) return { cloud: false };
    const callable = functions.httpsCallable("resetCompanyData");
    return (await callable({ companyId, moduleNames })).data;
  }

  async function replaceMasterCollection(collectionName, records) {
    if (!enabled) return { cloud: false };
    const collection = db.collection(collectionName);
    const snapshot = await collection.get();
    const incoming = new Map((records || []).map((record) => [record.id, record]));
    const writes = [];
    snapshot.docs.forEach((document) => {
      if (!incoming.has(document.id)) {
        writes.push({
          ref: document.ref,
          merge: true,
          data: { deletedAt: new Date().toISOString(), updatedAt: new Date().toISOString() }
        });
      }
    });
    incoming.forEach((record) => {
      writes.push({
        ref: collection.doc(record.id),
        merge: false,
        data: JSON.parse(JSON.stringify(record))
      });
    });
    for (let index = 0; index < writes.length; index += 450) {
      const batch = db.batch();
      writes.slice(index, index + 450).forEach((write) => batch.set(write.ref, write.data, { merge: write.merge }));
      await batch.commit();
    }
    return { cloud: true };
  }

  async function changePassword(currentPassword, newPassword) {
    if (!enabled) return { cloud: false };
    const user = auth.currentUser;
    if (!user?.email) throw new Error("No authenticated user.");
    const credential = firebase.auth.EmailAuthProvider.credential(user.email, currentPassword);
    await user.reauthenticateWithCredential(credential);
    await user.updatePassword(newPassword);
    return { cloud: true };
  }

  async function approveJoinRequest(requestId, plan, features) {
    if (!enabled) return { cloud: false };
    const callable = functions.httpsCallable("approveJoinRequest");
    return (await callable({ requestId, plan, features })).data;
  }

  async function rejectJoinRequest(requestId) {
    if (!enabled) return { cloud: false };
    const callable = functions.httpsCallable("rejectJoinRequest");
    return (await callable({ requestId })).data;
  }

  async function deleteJoinRequest(requestId) {
    if (!enabled) return { cloud: false };
    await db.collection("joinRequests").doc(requestId).set({
      isDeleted: true,
      deletedAt: new Date().toISOString(),
      deletedBy: auth.currentUser?.uid || "",
      deletedByUserId: auth.currentUser?.uid || "",
      deletedByUserName: auth.currentUser?.displayName || auth.currentUser?.email || "",
      deleteSourcePage: "joinRequests",
      updatedAt: new Date().toISOString(),
      updatedBy: auth.currentUser?.uid || ""
    }, { merge: true });
    return { cloud: true };
  }

  async function restoreGlobalRecord(collectionName, record) {
    if (!enabled || !["joinRequests", "companyMessages"].includes(collectionName) || !record?.id) {
      return { cloud: false };
    }
    const cleanRecord = JSON.parse(JSON.stringify(record));
    cleanRecord.isDeleted = false;
    ["deletedAt", "deletedBy", "deletedByUserId", "deletedByUserName", "deletedByRole", "deleteSourcePage", "statusBeforeDelete"]
      .forEach((field) => { cleanRecord[field] = firebase.firestore.FieldValue.delete(); });
    await db.collection(collectionName).doc(record.id).set({
      ...cleanRecord,
      updatedAt: new Date().toISOString(),
      updatedBy: auth.currentUser?.uid || ""
    }, { merge: true });
    return { cloud: true };
  }

  async function updateCompanyAccess(companyId, patch) {
    if (!enabled) return { cloud: false };
    const callable = functions.httpsCallable("updateCompanyAccess");
    return (await callable({ companyId, ...patch })).data;
  }

  async function updateCompanyProfile(companyId, patch) {
    if (!enabled || !companyId) return { cloud: false };
    const cleanPatch = JSON.parse(JSON.stringify(patch));
    await db.collection("companies").doc(companyId).set({
      ...cleanPatch,
      companyId,
      updatedAt: firebase.firestore.FieldValue.serverTimestamp()
    }, { merge: true });
    return { cloud: true };
  }

  async function updateManagedUser(userId, patch) {
    if (!enabled || !userId) return { cloud: false };
    const callable = functions.httpsCallable("updateManagedUser");
    return (await callable({ userId, patch })).data;
  }

  async function createCompanyUser(payload) {
    if (!enabled) return { cloud: false };
    const callable = functions.httpsCallable("createCompanyUser");
    return (await callable(payload)).data;
  }

  function auditLogsCollection() {
    return db.collection("audit_logs");
  }

  async function saveAuditLog(companyId, entry) {
    if (!enabled || !companyId || !entry?.id) return { cloud: false };
    await auditLogsCollection().doc(entry.id).set({
      ...JSON.parse(JSON.stringify(entry)),
      companyId
    });
    return { cloud: true };
  }

  async function loadCompanyAuditLogs(companyId) {
    if (!enabled || !companyId) return [];
    const query = companyId === "*"
      ? auditLogsCollection().limit(500)
      : auditLogsCollection().where("companyId", "==", companyId).limit(500);
    const currentSnapshot = await query.get();
    const current = currentSnapshot.docs.map(documentData);
    if (companyId === "*") {
      return current.sort((left, right) => String(right.timestamp || right.createdAt || "").localeCompare(String(left.timestamp || left.createdAt || "")));
    }
    let legacy = [];
    try {
      const legacySnapshot = await db.collection("companies").doc(companyId).collection("auditLogs").limit(500).get();
      legacy = legacySnapshot.docs.map(documentData);
    } catch (error) {
      firebaseLog("warn", "Legacy audit logs could not be loaded.", error);
    }
    return [...new Map([...current, ...legacy].map((entry) => [entry.id, entry])).values()]
      .sort((left, right) => String(right.timestamp || right.createdAt || "").localeCompare(String(left.timestamp || left.createdAt || "")));
  }

  async function permanentlyDeleteRecord(companyId, moduleName, recordId) {
    if (!enabled || !companyId || !moduleName || !recordId) return { cloud: false };
    const callable = functions.httpsCallable("permanentlyDeleteRecord");
    return (await callable({ companyId, moduleName, recordId })).data;
  }

  function companyUsersCollection(companyId) {
    return db.collection("companies").doc(companyId).collection("users");
  }

  async function loadCompanyUsers(companyId) {
    if (!enabled || !companyId) return [];
    if (["companyOwner", "company_owner", "masterAdmin"].includes((await auth.currentUser?.getIdTokenResult())?.claims?.role)) {
      try {
        const syncDirectory = functions.httpsCallable("syncCompanyUserDirectory");
        await syncDirectory({ companyId });
      } catch (error) {
        firebaseLog("warn", "Company user directory sync was skipped.", error);
      }
    }
    const snapshot = await companyUsersCollection(companyId).get();
    const users = snapshot.docs.map(documentData);
    if (auth.currentUser && !users.some((user) => user.id === auth.currentUser.uid)) {
      const ownProfile = await db.collection("users").doc(auth.currentUser.uid).get();
      if (ownProfile.exists && ownProfile.data().companyId === companyId) {
        users.push(documentData(ownProfile));
      }
    }
    return users;
  }

  function chatsCollection(companyId) {
    return db.collection("companies").doc(companyId).collection("chats");
  }

  async function loadCompanyChats(companyId) {
    if (!enabled || !companyId || !auth.currentUser) return [];
    const snapshot = await chatsCollection(companyId)
      .where("participants", "array-contains", auth.currentUser.uid)
      .get();
    return snapshot.docs.map(documentData);
  }

  async function loadChatMessages(companyId, chatId) {
    if (!enabled || !companyId || !chatId) return [];
    const snapshot = await chatsCollection(companyId)
      .doc(chatId)
      .collection("messages")
      .orderBy("createdAt", "asc")
      .get();
    return snapshot.docs.map((doc) => ({ ...documentData(doc), chatId }));
  }

  async function loadCompanyChatMessages(companyId) {
    const chats = await loadCompanyChats(companyId);
    const messageSets = await Promise.all(chats.map((chat) => loadChatMessages(companyId, chat.id)));
    return messageSets.flat();
  }

  async function saveChat(companyId, chat) {
    if (!enabled || !companyId || !chat?.id) return { cloud: false };
    await chatsCollection(companyId).doc(chat.id).set({
      ...JSON.parse(JSON.stringify(chat)),
      companyId,
      updatedAt: firebase.firestore.FieldValue.serverTimestamp()
    }, { merge: true });
    return { cloud: true };
  }

  async function saveChatMessage(companyId, chat, message) {
    if (!enabled || !companyId || !chat?.id || !message?.id) return { cloud: false };
    const chatRef = chatsCollection(companyId).doc(chat.id);
    const messageRef = chatRef.collection("messages").doc(message.id);
    await db.runTransaction(async (transaction) => {
      const chatSnapshot = await transaction.get(chatRef);
      const currentUnread = chatSnapshot.exists ? (chatSnapshot.data().unreadCount || {}) : {};
      transaction.set(chatRef, {
        companyId,
        participants: chat.participants,
        participantNames: chat.participantNames || {},
        lastMessage: message.text || message.fileName || "",
        lastMessageAt: message.createdAt,
        unreadCount: {
          ...currentUnread,
          [message.receiverId]: Number(currentUnread[message.receiverId] || 0) + 1
        },
        updatedAt: firebase.firestore.FieldValue.serverTimestamp()
      }, { merge: true });
      transaction.set(messageRef, {
        ...JSON.parse(JSON.stringify(message)),
        companyId,
        chatId: chat.id
      });
    });
    return { cloud: true };
  }

  async function uploadChatFile(companyId, chatId, file) {
    if (!enabled || !storage) throw new Error("Firebase Storage is not connected.");
    const safeName = String(file.name || "file").replace(/[^a-zA-Z0-9._-]/g, "_");
    const path = `companies/${companyId}/chats/${chatId}/${Date.now()}-${safeName}`;
    const snapshot = await storage.ref(path).put(file, {
      contentType: file.type || "application/octet-stream",
      customMetadata: {
        companyId,
        chatId,
        uploadedBy: auth.currentUser?.uid || ""
      }
    });
    return snapshot.ref.getDownloadURL();
  }

  async function uploadExpenseInvoice(companyId, expenseId, file, fileName = "invoice") {
    if (!enabled || !storage) throw new Error("Firebase Storage is not connected.");
    const safeName = String(fileName || "invoice").replace(/[^a-zA-Z0-9._-]/g, "_");
    const path = `companies/${companyId}/expenses/${expenseId}/invoices/${Date.now()}-${safeName}`;
    const snapshot = await storage.ref(path).put(file, {
      contentType: file.type || "image/jpeg",
      customMetadata: {
        companyId,
        expenseId,
        uploadedBy: auth.currentUser?.uid || ""
      }
    });
    return {
      url: await snapshot.ref.getDownloadURL(),
      path,
      name: fileName || safeName,
      type: file.type || "image/jpeg",
      size: Number(file.size || 0)
    };
  }

  async function uploadDocument(companyId, documentId, file) {
    if (!enabled || !storage) throw new Error("Firebase Storage is not connected.");
    const safeName = String(file.name || "document").replace(/[^a-zA-Z0-9._-]/g, "_");
    const path = `companies/${companyId}/documents/${documentId}/${Date.now()}-${safeName}`;
    const snapshot = await storage.ref(path).put(file, {
      contentType: file.type || "application/octet-stream",
      customMetadata: {
        companyId,
        documentId,
        uploadedBy: auth.currentUser?.uid || ""
      }
    });
    return {
      url: await snapshot.ref.getDownloadURL(),
      path,
      name: file.name || safeName,
      type: file.type || "application/octet-stream",
      size: Number(file.size || 0)
    };
  }

  async function uploadProjectPlan(companyId, planId, file) {
    if (!enabled || !storage) throw new Error("Firebase Storage is not connected.");
    const safeName = String(file.name || "project-plan").replace(/[^a-zA-Z0-9._-]/g, "_");
    const path = `companies/${companyId}/project-plans/${planId}/${Date.now()}-${safeName}`;
    const snapshot = await storage.ref(path).put(file, {
      contentType: file.type || "application/octet-stream",
      customMetadata: {
        companyId,
        planId,
        uploadedBy: auth.currentUser?.uid || ""
      }
    });
    return {
      url: await snapshot.ref.getDownloadURL(),
      path,
      name: file.name || safeName,
      type: file.type || "application/octet-stream",
      size: Number(file.size || 0)
    };
  }

  async function uploadQuotation(companyId, quotationId, file) {
    if (!enabled || !storage) throw new Error("Firebase Storage is not connected.");
    const safeName = String(file.name || "quotation").replace(/[^a-zA-Z0-9._-]/g, "_");
    const path = `companies/${companyId}/quotations/${quotationId}/${Date.now()}-${safeName}`;
    const snapshot = await storage.ref(path).put(file, {
      contentType: file.type || "application/octet-stream",
      customMetadata: {
        companyId,
        quotationId,
        uploadedBy: auth.currentUser?.uid || ""
      }
    });
    return {
      url: await snapshot.ref.getDownloadURL(),
      path,
      name: file.name || safeName,
      type: file.type || "application/octet-stream",
      size: Number(file.size || 0)
    };
  }

  async function uploadSurveyAttachment(companyId, surveyId, file) {
    if (!enabled || !storage) throw new Error("Firebase Storage is not connected.");
    const safeName = String(file.name || "survey-attachment").replace(/[^a-zA-Z0-9._-]/g, "_");
    const path = `companies/${companyId}/surveys/${surveyId}/${Date.now()}-${safeName}`;
    const snapshot = await storage.ref(path).put(file, {
      contentType: file.type || "application/octet-stream",
      customMetadata: {
        companyId,
        surveyId,
        uploadedBy: auth.currentUser?.uid || ""
      }
    });
    return {
      url: await snapshot.ref.getDownloadURL(),
      path,
      name: file.name || safeName,
      type: file.type || "application/octet-stream",
      size: Number(file.size || 0)
    };
  }

  async function deleteStorageFile(path) {
    if (!enabled || !storage || !path) return { cloud: false };
    try {
      await storage.ref(path).delete();
      return { cloud: true };
    } catch (error) {
      if (error?.code === "storage/object-not-found") return { cloud: true };
      throw error;
    }
  }

  async function markChatMessagesRead(companyId, chatId, messageIds) {
    if (!enabled || !companyId || !chatId || !auth.currentUser) return { cloud: false };
    const chatRef = chatsCollection(companyId).doc(chatId);
    const batch = db.batch();
    (messageIds || []).forEach((messageId) => {
      batch.set(chatRef.collection("messages").doc(messageId), {
        isRead: true,
        readAt: firebase.firestore.FieldValue.serverTimestamp()
      }, { merge: true });
    });
    batch.update(chatRef, {
      [`unreadCount.${auth.currentUser.uid}`]: 0,
      updatedAt: firebase.firestore.FieldValue.serverTimestamp()
    });
    await batch.commit();
    return { cloud: true };
  }

  function subscribeCompanyChats(companyId, callback) {
    if (!enabled || !companyId || !auth.currentUser) return () => {};
    return chatsCollection(companyId)
      .where("participants", "array-contains", auth.currentUser.uid)
      .onSnapshot(
        (snapshot) => callback(snapshot.docs.map(documentData)),
        (error) => firebaseLog("error", "Chat subscription failed.", error)
      );
  }

  async function sendCompanyMessage(message) {
    if (!enabled) return { cloud: false };
    await db.collection("companyMessages").add({
      ...message,
      createdAt: firebase.firestore.FieldValue.serverTimestamp()
    });
    if (message.requestId) {
      await db.collection("joinRequests").doc(message.requestId).set({
        adminMessage: message.body,
        adminMessageAt: firebase.firestore.FieldValue.serverTimestamp()
      }, { merge: true });
    }
    return { cloud: true };
  }

  async function markMessageRead(messageId) {
    if (!enabled) return;
    await db.collection("companyMessages").doc(messageId).update({
      readAt: firebase.firestore.FieldValue.serverTimestamp()
    });
  }

  window.constructoCloud = {
    enabled,
    initializationStatus,
    getDiagnostics,
    registerCompany,
    setupMasterAccount,
    login,
    restoreSession,
    googleLogin,
    consumeGoogleRedirectResult,
    linkGoogleAccount,
    requestPasswordReset,
    verifyPasswordResetCode,
    confirmPasswordReset,
    logout,
    getIdToken,
    loadCollection,
    getCompany,
    loadCompanyMessages,
    loadCompanyModule,
    subscribeCollection,
    subscribeCompanyModule,
    subscribeCompanyUsers,
    subscribeCompanyAuditLogs,
    subscribeCompanyMessages,
    subscribeCompany,
    saveCompanyRecord,
    saveExpenseWithCustodyTransaction,
    archiveExpenseWithCustodyTransaction,
    archiveCompanyRecord,
    replaceCompanyModule,
    resetCompanyModules,
    secureResetCompanyData,
    replaceMasterCollection,
    changePassword,
    approveJoinRequest,
    rejectJoinRequest,
    deleteJoinRequest,
    restoreGlobalRecord,
    updateCompanyAccess,
    updateCompanyProfile,
    updateManagedUser,
    createCompanyUser,
    saveAuditLog,
    loadCompanyAuditLogs,
    permanentlyDeleteRecord,
    loadCompanyUsers,
    loadCompanyChats,
    loadChatMessages,
    loadCompanyChatMessages,
    saveChat,
    saveChatMessage,
    uploadChatFile,
    uploadExpenseInvoice,
    uploadDocument,
    uploadProjectPlan,
    uploadQuotation,
    uploadSurveyAttachment,
    deleteStorageFile,
    markChatMessagesRead,
    subscribeCompanyChats,
    sendCompanyMessage,
    markMessageRead
  };
})();
