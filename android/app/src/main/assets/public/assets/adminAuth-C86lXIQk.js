import { l as Capacitor } from "./vendor-capacitor-CH__3YIQ.js";
import { I as initializeFirestore, M as doc, N as enableNetwork, P as getFirestore, R as setLogLevel, W as getAuth, _ as memoryLocalCache, a as initializeAppCheck, c as getStorage, ct as initializeApp, i as ReCaptchaV3Provider, lt as onLog, m as getDocFromServer, n as isSupported, ot as getApp, r as ReCaptchaEnterpriseProvider, st as getApps, t as getAnalytics } from "./vendor-firebase-HvR1zUzs.js";
var firebase_applet_config_default = {
	projectId: "confident-drake-3bcxw",
	appId: "1:238539539886:web:0832836cf24ff0781df43f",
	apiKey: "AIzaSyD3lCt_E-vCqN3nTTRHYc5YV1myyfuBUps",
	authDomain: "confident-drake-3bcxw.firebaseapp.com",
	firestoreDatabaseId: "ai-studio-lenzopartylive-752abd83-49ce-4746-993c-862081735425",
	storageBucket: "confident-drake-3bcxw.firebasestorage.app",
	messagingSenderId: "238539539886",
	measurementId: "",
	oAuthClientId: "238539539886-0f0ps46a223ktq8cv07bv6ias2qfnuc9.apps.googleusercontent.com",
	recaptchaSiteKey: ""
};
// src/firebase.ts
var app = getApps().length > 0 ? getApp() : initializeApp(firebase_applet_config_default);
function createFirestoreInstance() {
	const databaseId = firebase_applet_config_default.firestoreDatabaseId;
	try {
		return initializeFirestore(app, {
			experimentalAutoDetectLongPolling: true,
			localCache: memoryLocalCache(),
			ignoreUndefinedProperties: true
		}, databaseId);
	} catch {
		return getFirestore(app, databaseId);
	}
}
var db = createFirestoreInstance();
if (typeof window !== "undefined") try {
	setLogLevel("silent");
	onLog(({ level, message, args, type }) => {
		if (type !== "@firebase/firestore") return;
		const combined = `${message} ${args.map((a) => typeof a === "string" ? a : "").join(" ")}`;
		if (combined.includes("Disconnecting idle stream") || combined.includes("Timed out waiting for new targets")) return;
		if (level === "error") console.error(`[${(/* @__PURE__ */ new Date()).toISOString()}] ${type}:`, ...args);
	}, { level: "error" });
} catch {}
if (typeof window !== "undefined") window.addEventListener("online", () => {
	enableNetwork(db).catch(() => {});
});
var auth = getAuth(app);
var storage = getStorage(app);
var appCheckInstance = null;
var appCheckProviderName = "not_configured";
if (typeof window !== "undefined") {
	const env = {
		"BASE_URL": "/",
		"DEV": false,
		"MODE": "production",
		"PROD": true,
		"SSR": false
	};
	const debugToken = env.VITE_APP_CHECK_DEBUG_TOKEN;
	if (debugToken) self.FIREBASE_APPCHECK_DEBUG_TOKEN = debugToken === "true" ? true : debugToken;
	const siteKey = (env.VITE_RECAPTCHA_SITE_KEY || firebase_applet_config_default.recaptchaSiteKey || "").trim();
	if (siteKey) try {
		const useEnterprise = env.VITE_RECAPTCHA_ENTERPRISE !== "false";
		const provider = useEnterprise ? new ReCaptchaEnterpriseProvider(siteKey) : new ReCaptchaV3Provider(siteKey);
		appCheckInstance = initializeAppCheck(app, {
			provider,
			isTokenAutoRefreshEnabled: true
		});
		appCheckProviderName = useEnterprise ? "recaptcha_enterprise" : "recaptcha_v3";
	} catch (err) {
		console.warn("[Firebase App Check] Initialization notice:", err);
		appCheckProviderName = "init_error";
	}
}
if (typeof window !== "undefined" && firebase_applet_config_default.measurementId) isSupported().then((supported) => {
	if (supported) getAnalytics(app);
}).catch(() => {});
var FIREBASE_RUNTIME_INFO = {
	projectId: firebase_applet_config_default.projectId,
	firestoreDatabaseId: firebase_applet_config_default.firestoreDatabaseId,
	storageBucket: firebase_applet_config_default.storageBucket,
	authDomain: firebase_applet_config_default.authDomain,
	appCheckEnabled: Boolean(appCheckInstance),
	appCheckProvider: appCheckProviderName,
	analyticsConfigured: Boolean(firebase_applet_config_default.measurementId)
};
if (typeof window !== "undefined") {
	const handleFirestoreInternalAssertion = (rawMessage) => {
		if (!rawMessage.includes("INTERNAL ASSERTION FAILED") || !rawMessage.includes("FIRESTORE")) return;
		try {
			const storageKey = "lenzo_firestore_assertion_recover_at";
			const lastRecover = Number(window.sessionStorage.getItem(storageKey) || "0");
			const now = Date.now();
			if (!lastRecover || now - lastRecover > 3e4) {
				window.sessionStorage.setItem(storageKey, String(now));
				console.warn("[Firebase] Recovering from Firestore stream assertion...");
				window.location.reload();
			}
		} catch {}
	};
	window.addEventListener("error", (event) => {
		const msg = String(event?.message || event?.error?.message || "");
		if (msg) handleFirestoreInternalAssertion(msg);
	});
	window.addEventListener("unhandledrejection", (event) => {
		const reason = event?.reason;
		const msg = reason instanceof Error ? reason.message : String(reason || "");
		if (msg) handleFirestoreInternalAssertion(msg);
	});
}
async function testConnection() {
	if (typeof navigator !== "undefined" && navigator.onLine === false) {
		if (typeof window !== "undefined") window.addEventListener("online", () => {
			testConnection();
		}, { once: true });
		return;
	}
	try {
		await getDocFromServer(doc(db, "test", "connection"));
		console.log("[Firebase] Connection established successfully with Firestore database:", firebase_applet_config_default.firestoreDatabaseId);
	} catch (error) {
		const code = error?.code || "";
		const message = error instanceof Error ? error.message : String(error);
		if (code === "permission-denied" || message.includes("Missing or insufficient permissions")) return;
		if (message.includes("the client is offline") || message.includes("auth/network-request-failed") || message.includes("Fetching auth token failed") || code === "unavailable" || code === "unknown") return;
	}
}
if (typeof window !== "undefined") testConnection();
var OperationType = /* @__PURE__ */ function(OperationType) {
	OperationType["CREATE"] = "create";
	OperationType["UPDATE"] = "update";
	OperationType["DELETE"] = "delete";
	OperationType["LIST"] = "list";
	OperationType["GET"] = "get";
	OperationType["WRITE"] = "write";
	return OperationType;
}({});
function handleFirestoreError(error, operationType, path) {
	const errInfo = {
		error: error instanceof Error ? error.message : String(error),
		authInfo: {
			userId: auth.currentUser?.uid,
			email: auth.currentUser?.email,
			emailVerified: auth.currentUser?.emailVerified,
			isAnonymous: auth.currentUser?.isAnonymous,
			tenantId: auth.currentUser?.tenantId,
			providerInfo: auth.currentUser?.providerData?.map((provider) => ({
				providerId: provider.providerId,
				email: provider.email
			})) || []
		},
		operationType,
		path
	};
	console.error("[Firestore Error]:", JSON.stringify(errInfo));
	throw new Error(JSON.stringify(errInfo));
}
var release_version_default = {
	appId: "com.lenzoparty.app",
	appName: "Lenzo Party Live",
	versionName: "1.5.4",
	versionCode: 17000004,
	minSupportedVersion: "1.1.0",
	minSupportedVersionCode: 16843293,
	latestSupportedVersion: "1.5.4",
	latestSupportedVersionCode: 17000004,
	webVersion: "1.5.4",
	minSupportedWebVersion: "1.0.0",
	latestSupportedWebVersion: "1.5.4",
	releaseChannel: "production",
	releaseDate: "2026-12-15",
	apiCompatibilityVersion: "2",
	roomSchemaVersion: 2,
	playStoreUrl: "https://play.google.com/store/apps/details?id=com.lenzoparty.app",
	updateMessage: "A new version of Lenzo Party is available. Please update for the latest features.",
	mandatoryUpdateMessage: "Your app version is no longer supported. Please update Lenzo Party to continue.",
	lastPreparedReleaseId: "release-1.5.4-17000004",
	releaseHistory: [
		{
			"releaseId": "release-1.0.9-16843293",
			"previousVersionName": "1.0.8",
			"previousVersionCode": 16843292,
			"versionName": "1.0.9",
			"versionCode": 16843293,
			"releaseDate": "2026-11-28",
			"releaseChannel": "production",
			"apiCompatibilityVersion": "1",
			"changes": ["Previously uploaded Google Play release (versionCode 16843293)."],
			"buildStatus": "published_on_play_store",
			"backendCompatibilityStatus": "supported_legacy"
		},
		{
			"releaseId": "release-1.1.0-16843295",
			"previousVersionName": "1.0.9",
			"previousVersionCode": 16843293,
			"versionName": "1.1.0",
			"versionCode": 16843295,
			"releaseDate": "2026-11-30",
			"releaseChannel": "production",
			"apiCompatibilityVersion": "1",
			"changes": [
				"Party room voice speed & host controls fix",
				"Wallet deduction, gift combo clamping, spend-only level & VIP decoupling",
				"Android versionCode bumped past 16843293 to 16843295"
			],
			"buildStatus": "prepared_source",
			"backendCompatibilityStatus": "compatible"
		},
		{
			"releaseId": "release-1.1.1-16843296",
			"previousVersionName": "1.1.0",
			"previousVersionCode": 16843295,
			"versionName": "1.1.1",
			"versionCode": 16843296,
			"releaseDate": "2026-12-01",
			"releaseChannel": "production",
			"apiCompatibilityVersion": "2",
			"changes": [
				"Centralized release-version.json single source of truth for Android Gradle, Web, CI, and Express backend",
				"Platform-separated backend /api/version compatibility API with forward compatibility",
				"Authoritative party room seat validation, stale seat reconciliation, and backward-compatible room schema v2 migration",
				"Super Admin version management panel with minimum-version safety warning"
			],
			"buildStatus": "prepared_ready_for_build",
			"backendCompatibilityStatus": "verified_compatible"
		},
		{
			"releaseId": "release-1.1.2-prod-readiness",
			"previousVersionName": "1.1.1",
			"previousVersionCode": 16843296,
			"versionName": "1.1.2",
			"versionCode": 16843297,
			"releaseDate": "2026-12-01",
			"releaseChannel": "production",
			"apiCompatibilityVersion": "2",
			"changes": ["Network GET dedup/retry & 401 Firebase token refresh, WebSocket online/visibility recovery, authoritative PK gift pricing & bounded tx dedup, Cloudflare R2 storage support with fallback, Android HTTPS network_security_config, privacy-safe production logger"],
			"buildStatus": "prepared_ready_for_build",
			"backendCompatibilityStatus": "verified_compatible"
		},
		{
			"releaseId": "release-1.1.3-16843298",
			"previousVersionName": "1.1.2",
			"previousVersionCode": 16843297,
			"versionName": "1.1.3",
			"versionCode": 16843298,
			"releaseDate": "2026-12-01",
			"releaseChannel": "production",
			"apiCompatibilityVersion": "2",
			"changes": ["Play Store update v1.1.3 (versionCode 16843298)"],
			"buildStatus": "prepared_ready_for_build",
			"backendCompatibilityStatus": "verified_compatible"
		},
		{
			"releaseId": "release-1.5.0-17000000",
			"previousVersionName": "1.1.3",
			"previousVersionCode": 16843298,
			"versionName": "1.5.0",
			"versionCode": 17e6,
			"releaseDate": "2026-12-03",
			"releaseChannel": "production",
			"apiCompatibilityVersion": "2",
			"changes": [
				"Android OS heads-up push notifications & FCM support",
				"Party Room inbox chat with unread count",
				"Party Room seat persistence fix"
			],
			"buildStatus": "prepared_ready_for_build",
			"backendCompatibilityStatus": "verified_compatible"
		},
		{
			"releaseId": "release-1.5.1-17000001",
			"previousVersionName": "1.5.0",
			"previousVersionCode": 17e6,
			"versionName": "1.5.1",
			"versionCode": 17000001,
			"releaseDate": "2026-12-06",
			"releaseChannel": "production",
			"apiCompatibilityVersion": "2",
			"changes": ["Restored Agora RTC primary voice routing and added real-time 14-stage Voice Pipeline Diagnostics", "Fixed Android speakerphone routing, WebRTC fallback audio playback, and OpenRelay TURN relays"],
			"buildStatus": "prepared_ready_for_build",
			"backendCompatibilityStatus": "verified_compatible"
		},
		{
			"releaseId": "release-1.5.2-17000002",
			"previousVersionName": "1.5.1",
			"previousVersionCode": 17000001,
			"versionName": "1.5.2",
			"versionCode": 17000002,
			"releaseDate": "2026-12-13",
			"releaseChannel": "production",
			"apiCompatibilityVersion": "2",
			"changes": ["Google Play Store production release v1.5.2 (versionCode 17000002)"],
			"buildStatus": "prepared_ready_for_build",
			"backendCompatibilityStatus": "verified_compatible"
		},
		{
			"releaseId": "release-1.5.3-17000003",
			"previousVersionName": "1.5.2",
			"previousVersionCode": 17000002,
			"versionName": "1.5.3",
			"versionCode": 17000003,
			"releaseDate": "2026-12-15",
			"releaseChannel": "production",
			"apiCompatibilityVersion": "2",
			"changes": ["Play Store policy compliance (Android 13+ System Picker without broad READ_MEDIA permissions, allowBackup=false, HTTPS-only WebView), clean Party Room voice with adaptive low-internet speech encoding (Opus FEC/DTX + Agora speech_low_quality), API gzip compression, and multi-user room/gifting/Keep-Screen-Awake upgrades"],
			"buildStatus": "prepared_ready_for_build",
			"backendCompatibilityStatus": "verified_compatible"
		},
		{
			"releaseId": "release-1.5.4-17000004",
			"previousVersionName": "1.5.3",
			"previousVersionCode": 17000003,
			"versionName": "1.5.4",
			"versionCode": 17000004,
			"releaseDate": "2026-12-15",
			"releaseChannel": "production",
			"apiCompatibilityVersion": "2",
			"changes": [
				"Remove duplicate Android top action/splash banner and enforce dark status bar",
				"Display real user LevelBadge in Party Room and Live join/leave notices and chat comments",
				"Play back-to-back repeated gift animations for combos and multi-recipient Select All",
				"Enforce strict 60% Host Diamonds and 40% App Share gifting split",
				"Fix 1:1 Diamond to Coin exchange into unified Gifting Coin Wallet and newest-first real transaction history"
			],
			"buildStatus": "prepared_ready_for_build",
			"backendCompatibilityStatus": "verified_compatible"
		}
	]
};
// src/shared/versionConfig.ts
var VERSION_MESSAGES = {
	UP_TO_DATE: "Your Lenzo Party app is up to date.",
	FORWARD_COMPATIBLE: "Your Lenzo Party build is newer than the current backend release and is allowed to continue.",
	UPDATE_AVAILABLE: "A new version of Lenzo Party is available. Please update for the latest features.",
	MANDATORY_UPDATE: "Your app version is no longer supported. Please update Lenzo Party to continue.",
	UNAVAILABLE: "Unable to verify app compatibility. Please try again."
};
var CENTRAL_RELEASE_CONFIG = release_version_default;
function getDefaultVersionPolicy() {
	return {
		latestVersionName: CENTRAL_RELEASE_CONFIG.latestSupportedVersion || CENTRAL_RELEASE_CONFIG.versionName,
		latestVersionCode: Math.max(1, Math.floor(Number(CENTRAL_RELEASE_CONFIG.latestSupportedVersionCode || CENTRAL_RELEASE_CONFIG.versionCode || 1))),
		minSupportedVersionName: CENTRAL_RELEASE_CONFIG.minSupportedVersion || "1.0.0",
		minSupportedVersionCode: Math.max(1, Math.floor(Number(CENTRAL_RELEASE_CONFIG.minSupportedVersionCode || 1))),
		latestWebVersion: CENTRAL_RELEASE_CONFIG.latestSupportedWebVersion || CENTRAL_RELEASE_CONFIG.webVersion || CENTRAL_RELEASE_CONFIG.versionName,
		minSupportedWebVersion: CENTRAL_RELEASE_CONFIG.minSupportedWebVersion || "1.0.0",
		releaseChannel: CENTRAL_RELEASE_CONFIG.releaseChannel || "production",
		apiCompatibilityVersion: String(CENTRAL_RELEASE_CONFIG.apiCompatibilityVersion || "2"),
		roomSchemaVersion: Math.max(1, Math.floor(Number(CENTRAL_RELEASE_CONFIG.roomSchemaVersion || 2))),
		releaseDate: CENTRAL_RELEASE_CONFIG.releaseDate || "",
		playStoreUrl: CENTRAL_RELEASE_CONFIG.playStoreUrl || `https://play.google.com/store/apps/details?id=${CENTRAL_RELEASE_CONFIG.appId || "com.lenzoparty.app"}`,
		updateMessage: CENTRAL_RELEASE_CONFIG.updateMessage || VERSION_MESSAGES.UPDATE_AVAILABLE,
		mandatoryUpdateMessage: CENTRAL_RELEASE_CONFIG.mandatoryUpdateMessage || VERSION_MESSAGES.MANDATORY_UPDATE,
		source: "release_file"
	};
}
/**
* Parse a semantic version string (e.g., "1.1.1", "v1.10.2-beta") into numeric [major, minor, patch].
* Never uses lexicographical string comparison.
*/
function parseSemverTuple(raw) {
	if (typeof raw !== "string") return null;
	const cleaned = raw.trim().replace(/^v/i, "").split(/[-+]/)[0];
	if (!cleaned) return null;
	const parts = cleaned.split(".");
	if (parts.length < 2 || parts.length > 4) return null;
	const nums = parts.slice(0, 3).map((part) => {
		if (!/^\d+$/.test(part)) return NaN;
		return Number.parseInt(part, 10);
	});
	while (nums.length < 3) nums.push(0);
	if (nums.some((n) => !Number.isFinite(n) || n < 0)) return null;
	return [
		nums[0],
		nums[1],
		nums[2]
	];
}
/**
* Compare two semver strings numerically:
* returns -1 if a < b, 0 if equal, 1 if a > b, or null if either string is invalid.
*/
function compareSemver(a, b) {
	const ta = parseSemverTuple(a);
	const tb = parseSemverTuple(b);
	if (!ta || !tb) return null;
	for (let i = 0; i < 3; i++) {
		if (ta[i] < tb[i]) return -1;
		if (ta[i] > tb[i]) return 1;
	}
	return 0;
}
/**
* Evaluate compatibility for a client on a specific platform ('android' or 'web').
*
* Rules:
* - Android ALWAYS compares numeric versionCode first (never lexicographical strings).
* - Web ALWAYS compares numeric semver tuples separately from Android versionCode.
* - Newer versions (forward compatibility) are NEVER blocked.
* - Older versions >= minimum supported are allowed with optional update notification.
* - Only versions strictly below minimum supported trigger mandatory update.
*/
function evaluateVersionCompatibility(params) {
	const { platform, policy } = params;
	const normalizedPolicy = {
		...getDefaultVersionPolicy(),
		...policy
	};
	const safeLatestCode = Math.max(1, Math.floor(Number(normalizedPolicy.latestVersionCode || 1)));
	const safeMinCode = Math.min(safeLatestCode, Math.max(1, Math.floor(Number(normalizedPolicy.minSupportedVersionCode || 1))));
	const clientVersionName = typeof params.clientVersionName === "string" && params.clientVersionName.trim() ? params.clientVersionName.trim() : platform === "web" ? normalizedPolicy.latestWebVersion : normalizedPolicy.latestVersionName;
	const rawCode = params.clientVersionCode !== void 0 && params.clientVersionCode !== null && params.clientVersionCode !== "" ? Number(params.clientVersionCode) : NaN;
	const clientVersionCode = Number.isInteger(rawCode) && rawCode > 0 ? rawCode : null;
	const baseResult = {
		platform,
		clientVersionName,
		clientVersionCode,
		latestVersionName: normalizedPolicy.latestVersionName,
		latestVersionCode: safeLatestCode,
		minSupportedVersionName: normalizedPolicy.minSupportedVersionName,
		minSupportedVersionCode: safeMinCode,
		latestWebVersion: normalizedPolicy.latestWebVersion,
		minSupportedWebVersion: normalizedPolicy.minSupportedWebVersion,
		releaseChannel: normalizedPolicy.releaseChannel,
		apiCompatibilityVersion: normalizedPolicy.apiCompatibilityVersion,
		roomSchemaVersion: normalizedPolicy.roomSchemaVersion,
		playStoreUrl: normalizedPolicy.playStoreUrl,
		releaseDate: normalizedPolicy.releaseDate
	};
	if (platform === "android") {
		if (clientVersionCode !== null) {
			if (clientVersionCode < safeMinCode) return {
				...baseResult,
				status: "mandatory_update",
				compatible: false,
				updateRecommended: true,
				updateMandatory: true,
				message: normalizedPolicy.mandatoryUpdateMessage || VERSION_MESSAGES.MANDATORY_UPDATE
			};
			if (clientVersionCode < safeLatestCode) return {
				...baseResult,
				status: "update_available",
				compatible: true,
				updateRecommended: true,
				updateMandatory: false,
				message: normalizedPolicy.updateMessage || VERSION_MESSAGES.UPDATE_AVAILABLE
			};
			if (clientVersionCode > safeLatestCode) return {
				...baseResult,
				status: "forward_compatible",
				compatible: true,
				updateRecommended: false,
				updateMandatory: false,
				message: VERSION_MESSAGES.FORWARD_COMPATIBLE
			};
			return {
				...baseResult,
				status: "up_to_date",
				compatible: true,
				updateRecommended: false,
				updateMandatory: false,
				message: VERSION_MESSAGES.UP_TO_DATE
			};
		}
		const cmpMin = compareSemver(clientVersionName, normalizedPolicy.minSupportedVersionName);
		const cmpLatest = compareSemver(clientVersionName, normalizedPolicy.latestVersionName);
		if (cmpMin === -1) return {
			...baseResult,
			status: "mandatory_update",
			compatible: false,
			updateRecommended: true,
			updateMandatory: true,
			message: normalizedPolicy.mandatoryUpdateMessage || VERSION_MESSAGES.MANDATORY_UPDATE
		};
		if (cmpLatest === -1) return {
			...baseResult,
			status: "update_available",
			compatible: true,
			updateRecommended: true,
			updateMandatory: false,
			message: normalizedPolicy.updateMessage || VERSION_MESSAGES.UPDATE_AVAILABLE
		};
		if (cmpLatest === 1) return {
			...baseResult,
			status: "forward_compatible",
			compatible: true,
			updateRecommended: false,
			updateMandatory: false,
			message: VERSION_MESSAGES.FORWARD_COMPATIBLE
		};
		return {
			...baseResult,
			status: "up_to_date",
			compatible: true,
			updateRecommended: false,
			updateMandatory: false,
			message: VERSION_MESSAGES.UP_TO_DATE
		};
	}
	const cmpWebMin = compareSemver(clientVersionName, normalizedPolicy.minSupportedWebVersion);
	const cmpWebLatest = compareSemver(clientVersionName, normalizedPolicy.latestWebVersion);
	if (cmpWebMin === -1) return {
		...baseResult,
		status: "mandatory_update",
		compatible: false,
		updateRecommended: true,
		updateMandatory: true,
		message: normalizedPolicy.mandatoryUpdateMessage || VERSION_MESSAGES.MANDATORY_UPDATE
	};
	if (cmpWebLatest === -1) return {
		...baseResult,
		status: "update_available",
		compatible: true,
		updateRecommended: true,
		updateMandatory: false,
		message: normalizedPolicy.updateMessage || VERSION_MESSAGES.UPDATE_AVAILABLE
	};
	if (cmpWebLatest === 1) return {
		...baseResult,
		status: "forward_compatible",
		compatible: true,
		updateRecommended: false,
		updateMandatory: false,
		message: VERSION_MESSAGES.FORWARD_COMPATIBLE
	};
	return {
		...baseResult,
		status: "up_to_date",
		compatible: true,
		updateRecommended: false,
		updateMandatory: false,
		message: VERSION_MESSAGES.UP_TO_DATE
	};
}
// src/utils/productionLogger.ts
var MAX_LOG_ENTRIES = 150;
var MAX_REMOTE_REPORTS_PER_MINUTE = 8;
var DUPLICATE_SUPPRESSION_MS = 15e3;
var SENSITIVE_KEY_PATTERN = /(pass(word|phrase)?|secret|token|authorization|cookie|private[_-]?key|access[_-]?key|api[_-]?key|credential|otp|pin|card|cvv|ssn)/i;
var JWT_PATTERN = /\beyJ[A-Za-z0-9_-]{8,}\.[A-Za-z0-9_-]{8,}\.[A-Za-z0-9_-]{8,}\b/g;
var BEARER_PATTERN = /\bBearer\s+[A-Za-z0-9._~+/=-]{10,}\b/gi;
var EMAIL_PATTERN = /\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b/gi;
var recentLogs = [];
var remoteReportTimestamps = [];
var recentFingerprints = /* @__PURE__ */ new Map();
var globalHandlersInstalled = false;
var remoteEndpointResolver = null;
function registerLoggerApiUrlResolver(resolver) {
	remoteEndpointResolver = resolver;
}
function sanitizeLogText(input, maxLen = 400) {
	let raw = "";
	if (input instanceof Error) raw = input.message ? `${input.name}: ${input.message}` : input.name;
	else if (typeof DOMException !== "undefined" && input instanceof DOMException) raw = input.message ? `${input.name}: ${input.message}` : input.name;
	else if (typeof Event !== "undefined" && input instanceof Event) raw = `[Event:${input.type || "unknown"}]`;
	else if (typeof input === "string") raw = input;
	else if (input && typeof input === "object") {
		const obj = input;
		const extracted = obj.message ?? obj.error ?? obj.reason ?? obj.code;
		if (typeof extracted === "string" && extracted.trim()) raw = typeof obj.code === "string" && obj.code !== extracted ? `${obj.code}: ${extracted}` : extracted;
		else try {
			raw = JSON.stringify(obj);
		} catch {
			raw = String(input);
		}
	} else if (input !== void 0 && input !== null) raw = String(input);
	return raw.replace(BEARER_PATTERN, "Bearer [REDACTED]").replace(JWT_PATTERN, "[REDACTED_JWT]").replace(EMAIL_PATTERN, "[REDACTED_EMAIL]").replace(/[\r\n\t]+/g, " ").trim().slice(0, maxLen);
}
function sanitizeLogContext(raw) {
	if (!raw || typeof raw !== "object") return void 0;
	const clean = {};
	let count = 0;
	for (const [key, value] of Object.entries(raw)) {
		if (count >= 16) break;
		const safeKey = String(key).slice(0, 48);
		if (SENSITIVE_KEY_PATTERN.test(safeKey)) {
			clean[safeKey] = "[REDACTED]";
			count += 1;
			continue;
		}
		if (value === void 0) continue;
		if (value === null) {
			clean[safeKey] = null;
			count += 1;
		} else if (typeof value === "boolean") {
			clean[safeKey] = value;
			count += 1;
		} else if (typeof value === "number") {
			clean[safeKey] = Number.isFinite(value) ? value : null;
			count += 1;
		} else if (typeof value === "string") {
			clean[safeKey] = sanitizeLogText(value, 180);
			count += 1;
		} else if (value instanceof Error) {
			clean[safeKey] = sanitizeLogText(value, 180);
			count += 1;
		} else try {
			clean[safeKey] = sanitizeLogText(JSON.stringify(value), 180);
			count += 1;
		} catch {
			clean[safeKey] = "[OBJECT]";
			count += 1;
		}
	}
	return count > 0 ? clean : void 0;
}
function getRuntimeMeta() {
	const isNative = typeof window !== "undefined" && Capacitor.isNativePlatform();
	return {
		appVersion: isNative ? CENTRAL_RELEASE_CONFIG.versionName : CENTRAL_RELEASE_CONFIG.webVersion,
		versionCode: CENTRAL_RELEASE_CONFIG.versionCode,
		platform: isNative ? "android" : "web"
	};
}
function dispatchRemoteErrorReport(entry) {
	if (typeof window === "undefined" || typeof fetch !== "function") return;
	if (entry.level !== "error" && entry.level !== "crash") return;
	const now = Date.now();
	while (remoteReportTimestamps.length > 0 && now - remoteReportTimestamps[0] > 6e4) remoteReportTimestamps.shift();
	if (remoteReportTimestamps.length >= MAX_REMOTE_REPORTS_PER_MINUTE) return;
	const fingerprint = `${entry.category}:${entry.message.slice(0, 80)}`;
	const lastSent = recentFingerprints.get(fingerprint);
	if (lastSent && now - lastSent < DUPLICATE_SUPPRESSION_MS) return;
	recentFingerprints.set(fingerprint, now);
	if (recentFingerprints.size > 60) {
		const oldest = recentFingerprints.keys().next().value;
		if (oldest) recentFingerprints.delete(oldest);
	}
	remoteReportTimestamps.push(now);
	const url = remoteEndpointResolver ? remoteEndpointResolver("/api/client-logs") : "/api/client-logs";
	const payload = JSON.stringify({
		level: entry.level,
		category: entry.category,
		message: entry.message,
		appVersion: entry.appVersion,
		versionCode: entry.versionCode,
		platform: entry.platform,
		timestamp: entry.timestamp,
		context: entry.context
	});
	try {
		fetch(url, {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: payload,
			keepalive: true
		}).catch(() => {});
	} catch {}
}
function logProductionEvent(level, category, message, context, options) {
	const meta = getRuntimeMeta();
	const entry = {
		timestamp: (/* @__PURE__ */ new Date()).toISOString(),
		level,
		category,
		message: sanitizeLogText(message, 320),
		appVersion: meta.appVersion,
		versionCode: meta.versionCode,
		platform: meta.platform,
		context: sanitizeLogContext(context)
	};
	recentLogs.push(entry);
	if (recentLogs.length > MAX_LOG_ENTRIES) recentLogs.splice(0, recentLogs.length - MAX_LOG_ENTRIES);
	const combinedLine = `${`[Lenzo:${entry.category} v${entry.appVersion}]`} ${entry.message || "Diagnostic event"}`;
	if (level === "crash" || level === "error") {
		if (entry.context) console.error(combinedLine, entry.context);
		else console.error(combinedLine);
	} else if (level === "warn") {
		if (entry.context) console.warn(combinedLine, entry.context);
		else console.warn(combinedLine);
	}
	if (options?.reportRemote !== false && (level === "crash" || level === "error")) dispatchRemoteErrorReport(entry);
	return entry;
}
var productionLogger = {
	info: (category, message, context) => logProductionEvent("info", category, message, context, { reportRemote: false }),
	warn: (category, message, context) => logProductionEvent("warn", category, message, context, { reportRemote: false }),
	error: (category, message, context, reportRemote = true) => logProductionEvent("error", category, message, context, { reportRemote }),
	crash: (category, message, context) => logProductionEvent("crash", category, message, context, { reportRemote: true }),
	getRecentLogs: () => [...recentLogs]
};
function isBenignBrowserNoise(msg) {
	if (!msg || msg === "{}" || msg === "[]" || msg === "[object Object]" || msg === "[object Event]" || msg === "{\"isTrusted\":true}" || msg === "undefined" || msg === "null" || msg.startsWith("[Event:")) return true;
	return /ResizeObserver loop|WS_ABORT|WebSocket is closed|WebSocket closed before pong|AbortError|The operation was aborted|Request cancelled|Script error\.|Failed to fetch dynamically imported module|ChunkLoadError|NotAllowedError|NotFoundError|NotReadableError|NotSupportedError|OverconstrainedError|SecurityError|PERMISSION_DENIED|permission-denied|Missing or insufficient permissions|Disconnecting idle stream|Timed out waiting for new targets|the client is offline|Could not reach Cloud Firestore|Failed to get document|INTERNAL ASSERTION FAILED|deadline-exceeded|auth\/popup-closed-by-user|auth\/cancelled-popup-request|auth\/network-request-failed|Unable to reach backend|Request timed out|Failed to fetch|Load failed|NetworkError|play\(\) request was interrupted|play\(\) failed|Wake Lock|Not implemented on web|UNIMPLEMENTED|AgoraRTCError|AGORA_JOIN_SUPERSEDED|OPERATION_ABORTED|UID_CONFLICT|INVALID_OPERATION|CAN_NOT_GET_GATEWAY_SERVER|DEVICE_NOT_FOUND|track-mic|track-cam/i.test(msg);
}
function installGlobalErrorHandlers() {
	if (typeof window === "undefined" || globalHandlersInstalled) return;
	globalHandlersInstalled = true;
	window.addEventListener("error", (event) => {
		if (event.defaultPrevented) return;
		const msg = sanitizeLogText(event.error || event.message || "");
		if (!msg || isBenignBrowserNoise(msg)) return;
		productionLogger.crash("crash", msg, {
			source: event.filename ? sanitizeLogText(event.filename, 120) : void 0,
			line: event.lineno || void 0,
			col: event.colno || void 0
		});
	});
	window.addEventListener("unhandledrejection", (event) => {
		if (event.defaultPrevented) return;
		const msg = sanitizeLogText(event.reason ?? "");
		if (!msg || isBenignBrowserNoise(msg)) {
			event.preventDefault();
			return;
		}
		if (event.reason instanceof TypeError || event.reason instanceof ReferenceError || event.reason instanceof SyntaxError || event.reason instanceof RangeError) productionLogger.error("crash", msg, { type: "unhandledrejection" });
		else {
			event.preventDefault();
			productionLogger.warn("system", `Recovered async rejection: ${msg}`, { type: "unhandledrejection" });
		}
	});
}
// src/utils/networkQuality.ts
function getConnectionInfo() {
	if (typeof navigator === "undefined") return null;
	const navAny = navigator;
	return navAny.connection || navAny.mozConnection || navAny.webkitConnection || null;
}
function getEffectiveNetworkTier() {
	const conn = getConnectionInfo();
	if (!conn) return "fast";
	const effectiveType = String(conn.effectiveType || "").toLowerCase();
	const downlink = typeof conn.downlink === "number" && conn.downlink > 0 ? conn.downlink : null;
	const rtt = typeof conn.rtt === "number" && conn.rtt > 0 ? conn.rtt : null;
	if (conn.saveData === true || effectiveType === "slow-2g" || effectiveType === "2g" || downlink !== null && downlink < .45 || rtt !== null && rtt >= 650) return "very-low";
	if (effectiveType === "3g" || downlink !== null && downlink < 1.5 || rtt !== null && rtt >= 320) return "low";
	if (downlink !== null && downlink < 4 || rtt !== null && rtt >= 180) return "medium";
	return "fast";
}
function isLowBandwidthNetwork() {
	const tier = getEffectiveNetworkTier();
	return tier === "low" || tier === "very-low";
}
/**
* Scales HTTP request timeouts gracefully on slower mobile networks so users on
* 2G/3G do not encounter premature abort errors while joining rooms or sending actions.
*/
function getAdaptiveHttpTimeoutMs(baseTimeoutMs) {
	const tier = getEffectiveNetworkTier();
	if (tier === "very-low") return Math.min(35e3, Math.round(baseTimeoutMs * 2.1));
	if (tier === "low") return Math.min(28e3, Math.round(baseTimeoutMs * 1.55));
	return baseTimeoutMs;
}
// src/utils/apiConfig.ts
var DEFAULT_BACKEND_API_ORIGIN = "https://api.lenzoparty.com";
var FRONTEND_PRODUCTION_HOSTS = /* @__PURE__ */ new Set(["lenzoparty.com", "www.lenzoparty.com"]);
/**
* Resolve the Railway Backend API base URL across Web, Cloudflare Production, and Capacitor Android.
* - If VITE_RAILWAY_API_URL or VITE_API_BASE_URL is explicitly defined, always honor it.
* - On Native Android/iOS (Capacitor WebView runs at https://localhost), use https://api.lenzoparty.com.
* - On Cloudflare-hosted Web frontend (lenzoparty.com / www.lenzoparty.com), use https://api.lenzoparty.com.
* - On AI Studio Preview (*.run.app) or localhost:3000 (where Express + Vite share origin), use relative paths.
*/
function getApiBaseUrl() {
	const envBase = "".trim().replace(/\/+$/, "");
	if (envBase.length > 0) {
		try {
			const parsed = new URL(envBase);
			if (FRONTEND_PRODUCTION_HOSTS.has(parsed.hostname.toLowerCase())) return DEFAULT_BACKEND_API_ORIGIN;
		} catch {}
		return envBase;
	}
	if (typeof window !== "undefined") {
		if (Capacitor.isNativePlatform()) return DEFAULT_BACKEND_API_ORIGIN;
		const host = window.location.hostname.toLowerCase();
		if (FRONTEND_PRODUCTION_HOSTS.has(host) || host.endsWith(".pages.dev")) return DEFAULT_BACKEND_API_ORIGIN;
	}
	return "";
}
/**
* Build a full REST API URL for fetch calls.
*/
function apiUrl(path) {
	const normalizedPath = path.startsWith("/") ? path : `/${path}`;
	return `${getApiBaseUrl()}${normalizedPath}`;
}
/**
* Resolve stored media URLs so relative /api/* paths work seamlessly across Web,
* Cloudflare Pages, and Capacitor Android WebView while keeping absolute URLs intact.
*/
function resolveMediaUrl(url) {
	if (!url) return "";
	const trimmed = String(url).trim();
	if (!trimmed) return "";
	if (trimmed.startsWith("https://") || trimmed.startsWith("http://") || trimmed.startsWith("blob:") || trimmed.startsWith("data:")) return trimmed;
	if (/^(javascript|vbscript):/i.test(trimmed)) return "";
	if (trimmed.startsWith("/api/")) return apiUrl(trimmed);
	return trimmed;
}
registerLoggerApiUrlResolver(apiUrl);
var inFlightGetRequests = /* @__PURE__ */ new Map();
function isRetryableHttpStatus(status) {
	return status === 502 || status === 503 || status === 504 || status === 408 || status === 429;
}
function sleepWithAbort(ms, signal) {
	if (!signal) return new Promise((resolve) => setTimeout(resolve, ms));
	return new Promise((resolve, reject) => {
		if (signal.aborted) {
			const err = /* @__PURE__ */ new Error("Request cancelled.");
			err.name = "AbortError";
			reject(err);
			return;
		}
		const timer = setTimeout(() => {
			signal.removeEventListener("abort", onAbort);
			resolve();
		}, ms);
		const onAbort = () => {
			clearTimeout(timer);
			const err = /* @__PURE__ */ new Error("Request cancelled.");
			err.name = "AbortError";
			reject(err);
		};
		signal.addEventListener("abort", onAbort, { once: true });
	});
}
async function executeSingleFetchAttempt(path, targetUrl, fetchInit, baseHeaders, timeoutMs, skipAuth, forceRefreshToken) {
	const headers = new Headers(baseHeaders);
	if (!skipAuth) try {
		const user = auth.currentUser;
		if (user && (forceRefreshToken || !headers.has("Authorization"))) {
			const idToken = await user.getIdToken(forceRefreshToken);
			if (idToken) headers.set("Authorization", `Bearer ${idToken}`);
		}
	} catch (e) {
		productionLogger.warn("auth", "Could not attach Firebase ID token to API request", {
			path,
			forceRefreshToken,
			error: e instanceof Error ? e.message : String(e)
		});
	}
	const callerSignal = fetchInit.signal;
	let controller = null;
	let timeoutId = null;
	let didTimeout = false;
	let signal = callerSignal ?? void 0;
	const onCallerAbort = () => {
		controller?.abort();
	};
	if (typeof AbortController !== "undefined" && (timeoutMs > 0 || callerSignal)) {
		controller = new AbortController();
		signal = controller.signal;
		if (callerSignal) {
			if (callerSignal.aborted) controller.abort();
			else callerSignal.addEventListener("abort", onCallerAbort, { once: true });
		}
		if (timeoutMs > 0) timeoutId = setTimeout(() => {
			didTimeout = true;
			controller?.abort();
		}, timeoutMs);
	}
	const isSameOriginRequest = !getApiBaseUrl();
	try {
		return await fetch(targetUrl, {
			...fetchInit,
			headers,
			signal,
			...isSameOriginRequest && !fetchInit.credentials ? { credentials: "include" } : {}
		});
	} catch (err) {
		if (callerSignal?.aborted && !didTimeout) {
			const abortErr = /* @__PURE__ */ new Error("Request cancelled.");
			abortErr.name = "AbortError";
			throw abortErr;
		}
		const isAbort = err?.name === "AbortError" || didTimeout;
		const detail = isAbort ? `Request timed out after ${timeoutMs}ms (${path})` : `Unable to reach backend (${targetUrl}): ${err?.message || "Network unavailable"}`;
		const wrapped = new Error(detail);
		wrapped.cause = err;
		wrapped.isNetworkError = true;
		wrapped.isTimeout = isAbort;
		throw wrapped;
	} finally {
		if (timeoutId) clearTimeout(timeoutId);
		if (callerSignal) callerSignal.removeEventListener("abort", onCallerAbort);
	}
}
/**
* Perform an authenticated API request to the shared Express backend (Railway / local server),
* automatically attaching the current Firebase User's ID Token as a Bearer token when available.
* Includes:
* - Automatic single 401 Firebase ID token force-refresh + retry.
* - Bounded exponential-backoff retry for idempotent GET/HEAD requests on transient 502/503/504/network drops.
* - In-flight GET request deduplication to eliminate duplicate simultaneous fetches.
*/
async function apiFetch(path, init = {}) {
	const { timeoutMs = 12e3, skipAuth = false, retries, skipDedup = false, ...fetchInit } = init;
	const effectiveTimeoutMs = getAdaptiveHttpTimeoutMs(timeoutMs);
	const method = String(fetchInit.method || "GET").toUpperCase();
	const isIdempotentRead = method === "GET" || method === "HEAD";
	const maxRetries = typeof retries === "number" ? Math.max(0, Math.min(3, retries)) : isIdempotentRead ? 2 : 0;
	const headers = new Headers(fetchInit.headers || {});
	if (fetchInit.body && !headers.has("Content-Type")) headers.set("Content-Type", "application/json");
	const isNative = Capacitor.isNativePlatform();
	if (!headers.has("X-Platform")) headers.set("X-Platform", isNative ? "android" : "web");
	if (!headers.has("X-App-Version")) headers.set("X-App-Version", isNative ? CENTRAL_RELEASE_CONFIG.versionName : CENTRAL_RELEASE_CONFIG.webVersion);
	if (isNative && !headers.has("X-App-Version-Code")) headers.set("X-App-Version-Code", String(CENTRAL_RELEASE_CONFIG.versionCode));
	if (!headers.has("X-Api-Compatibility-Version")) headers.set("X-Api-Compatibility-Version", String(CENTRAL_RELEASE_CONFIG.apiCompatibilityVersion));
	const targetUrl = apiUrl(path);
	const canDeduplicate = method === "GET" && !skipDedup && !fetchInit.signal && !fetchInit.body;
	const dedupKey = canDeduplicate ? `${targetUrl}|${skipAuth ? "noauth" : auth.currentUser?.uid || "anon"}` : "";
	if (canDeduplicate && inFlightGetRequests.has(dedupKey)) return (await inFlightGetRequests.get(dedupKey)).clone();
	const runRequest = async () => {
		const startedAt = typeof performance !== "undefined" ? performance.now() : Date.now();
		let didForceRefreshAuth = false;
		for (let attempt = 0; attempt <= maxRetries; attempt++) try {
			let response = await executeSingleFetchAttempt(path, targetUrl, fetchInit, headers, effectiveTimeoutMs, skipAuth, false);
			if (response.status === 401 && !skipAuth && !didForceRefreshAuth && auth.currentUser) {
				didForceRefreshAuth = true;
				response = await executeSingleFetchAttempt(path, targetUrl, fetchInit, headers, effectiveTimeoutMs, skipAuth, true);
			}
			if (isIdempotentRead && isRetryableHttpStatus(response.status) && attempt < maxRetries) {
				await sleepWithAbort(Math.round(350 * Math.pow(2.4, attempt) + Math.random() * 150), fetchInit.signal);
				continue;
			}
			return response;
		} catch (err) {
			if (err?.name === "AbortError" && !err?.isTimeout) throw err;
			if (attempt < maxRetries && isIdempotentRead) {
				await sleepWithAbort(Math.round(350 * Math.pow(2.4, attempt) + Math.random() * 150), fetchInit.signal);
				continue;
			}
			const latencyMs = Math.round((typeof performance !== "undefined" ? performance.now() : Date.now()) - startedAt);
			productionLogger.warn("api", err?.message || "API network error", {
				method,
				path,
				attempt: attempt + 1,
				latencyMs
			});
			throw err;
		}
		throw new Error(`Request failed after retries (${path})`);
	};
	if (!canDeduplicate) return runRequest();
	const promise = runRequest().finally(() => {
		inFlightGetRequests.delete(dedupKey);
	});
	inFlightGetRequests.set(dedupKey, promise);
	return (await promise).clone();
}
/**
* Build a WebSocket URL matching either the Railway/explicit API origin or current browser host.
*/
function getWsUrl(path) {
	const normalizedPath = path.startsWith("/") ? path : `/${path}`;
	const base = getApiBaseUrl();
	if (base) try {
		const parsed = new URL(base);
		return `${parsed.protocol === "https:" ? "wss:" : "ws:"}//${parsed.host}${normalizedPath}`;
	} catch {}
	if (typeof window !== "undefined" && !Capacitor.isNativePlatform()) return `${window.location.protocol === "https:" ? "wss:" : "ws:"}//${window.location.host}${normalizedPath}`;
	return `wss://api.lenzoparty.com${normalizedPath}`;
}
// src/utils/adminAuth.ts
/**
* Strictly authorized LenzoPartyLive Super Admin emails.
* ONLY authenticated accounts matching these exact Gmail addresses
* are permitted to view or access the Super Admin Panel.
*/
var SUPER_ADMIN_EMAIL = "malikyaqobniazgudara@gmail.com";
var SET_TO_ZERO_ADMIN_EMAIL = "saifkhokhar657@gmail.com";
var AUTHORIZED_ADMIN_EMAIL_SET = /* @__PURE__ */ new Set([
	"malikyaqobniazgudara@gmail.com",
	"malikyaqoobniazgudara@gmail.com",
	"saifkhokhar657@gmail.com"
]);
function getFirebaseUserEmail(user) {
	if (!user) return "";
	if (typeof user.email === "string" && user.email.trim()) return user.email.trim().toLowerCase();
	if (Array.isArray(user.providerData)) {
		for (const provider of user.providerData) if (typeof provider?.email === "string" && provider.email.trim()) return provider.email.trim().toLowerCase();
	}
	return "";
}
function isAuthorizedAdminEmail(email) {
	if (!email || typeof email !== "string") return false;
	return AUTHORIZED_ADMIN_EMAIL_SET.has(email.trim().toLowerCase());
}
/**
* Strictly restricts destructive Set-to-Zero / Economy Reset controls to the sole authorized owner admin.
*/
function isSetToZeroAdminEmail(email) {
	if (!email || typeof email !== "string") return false;
	return email.trim().toLowerCase() === SET_TO_ZERO_ADMIN_EMAIL;
}
/**
* Checks whether the active authenticated session belongs to an authorized Admin email.
* When Firebase Auth has a live currentUser, we rely on its authoritative email (including providerData).
*/
function isCurrentAuthAdmin(fallbackEmail) {
	const liveUser = auth.currentUser;
	if (liveUser) {
		const liveEmail = getFirebaseUserEmail(liveUser);
		if (liveEmail) return isAuthorizedAdminEmail(liveEmail);
	}
	return isAuthorizedAdminEmail(fallbackEmail);
}
/**
* Strict check used before privileged writes requiring authenticated Super Admin Firebase token claims.
* Supports both Google Sign-In (emailVerified === true) and OTP-verified Email/Password Super Admin sessions.
*/
function isVerifiedAdminSession() {
	const liveUser = auth.currentUser;
	if (!liveUser) return false;
	if (!isAuthorizedAdminEmail(getFirebaseUserEmail(liveUser))) return false;
	if (liveUser.emailVerified === true) return true;
	return Array.isArray(liveUser.providerData) ? liveUser.providerData.some((p) => p?.providerId === "password" || p?.providerId === "google.com") : false;
}
/**
* Strict session verification specifically for Set-to-Zero / Economy Reset operations.
* ONLY the verified saifkhokhar657@gmail.com admin session is authorized.
*/
function isVerifiedSetToZeroAdminSession() {
	if (!isVerifiedAdminSession()) return false;
	return isSetToZeroAdminEmail(getFirebaseUserEmail(auth.currentUser));
}
var DEVICE_ID_STORAGE_KEY = "lenzo_device_id_v1";
function generateSafeDeviceId() {
	try {
		if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") return `dev_${crypto.randomUUID().replace(/-/g, "").slice(0, 24)}`;
	} catch {}
	return `dev_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 12)}${Math.random().toString(36).slice(2, 10)}`.replace(/[^a-zA-Z0-9_\-]/g, "").slice(0, 48);
}
/**
* Returns a persistent, Firestore-ID-safe device identifier stored on this device.
* Matches `^[a-zA-Z0-9_\-]+$` (max 64 chars) so it can be used directly as `/banned_devices/{deviceId}`.
*/
function getOrCreateDeviceId() {
	if (typeof window === "undefined") return "dev_server";
	try {
		const existing = window.localStorage.getItem(DEVICE_ID_STORAGE_KEY);
		if (existing && /^[a-zA-Z0-9_\-]{8,64}$/.test(existing)) return existing;
		const created = generateSafeDeviceId();
		window.localStorage.setItem(DEVICE_ID_STORAGE_KEY, created);
		return created;
	} catch {
		return generateSafeDeviceId();
	}
}
/**
* Returns a short, safe device/platform summary label (max 180 chars) for admin diagnostics.
*/
function getDeviceSummaryLabel() {
	if (typeof navigator === "undefined") return "Unknown Device";
	const ua = navigator.userAgent || "";
	const isAndroid = /Android/i.test(ua);
	const isIOS = /iPhone|iPad|iPod/i.test(ua);
	const platform = typeof window !== "undefined" && Boolean(window.Capacitor?.isNativePlatform?.()) ? isAndroid ? "Android App" : isIOS ? "iOS App" : "Native App" : isAndroid ? "Android Web" : isIOS ? "iOS Web" : /Windows/i.test(ua) ? "Windows Web" : /Mac/i.test(ua) ? "macOS Web" : /Linux/i.test(ua) ? "Linux Web" : "Web Browser";
	const model = ua.match(/Android\s[\d.]+;\s*([^;)]+)/i)?.[1]?.trim();
	return (model ? `${platform} · ${model}` : platform).replace(/[<>]/g, "").slice(0, 180);
}
export { firebase_applet_config_default as A, getDefaultVersionPolicy as C, db as D, auth as E, handleFirestoreError as O, evaluateVersionCompatibility as S, OperationType as T, isLowBandwidthNetwork as _, isAuthorizedAdminEmail as a, CENTRAL_RELEASE_CONFIG as b, isVerifiedAdminSession as c, apiFetch as d, apiUrl as f, getEffectiveNetworkTier as g, resolveMediaUrl as h, getOrCreateDeviceId as i, storage as k, isVerifiedSetToZeroAdminSession as l, getWsUrl as m, getDeviceSummaryLabel as n, isCurrentAuthAdmin as o, getApiBaseUrl as p, getFirebaseUserEmail as r, isSetToZeroAdminEmail as s, SUPER_ADMIN_EMAIL as t, DEFAULT_BACKEND_API_ORIGIN as u, installGlobalErrorHandlers as v, FIREBASE_RUNTIME_INFO as w, VERSION_MESSAGES as x, productionLogger as y };
