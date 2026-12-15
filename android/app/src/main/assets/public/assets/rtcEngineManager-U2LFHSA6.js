import { r as __toESM } from "./rolldown-runtime-SbdDWaPq.js";
import { E as auth, d as apiFetch } from "./adminAuth-C86lXIQk.js";
import { t as require_AgoraRTC_N_production } from "./vendor-agora-DRxPKJkJ.js";
import { hr as ensureNativeMediaPermissions } from "./index-Bmt4YRX6.js";
// src/shared/voiceDiagnostics.ts
var import_AgoraRTC_N_production = /* @__PURE__ */ __toESM(require_AgoraRTC_N_production(), 1);
function makeStage(status = "pending", detail) {
	return {
		status,
		...detail ? { detail } : {},
		updatedAt: Date.now()
	};
}
function createInitialVoiceDiagnostics(engine = "NONE", channelName = "", localUid = "", role = "audience") {
	return {
		engine,
		channelName,
		localUid,
		role,
		connectionState: "idle",
		iceConnectionState: "new",
		isMicMuted: false,
		isSpeakerMuted: false,
		isAudioActuallyPublished: false,
		bytesSentAudio: 0,
		bytesRecvAudio: 0,
		remoteUsersCount: 0,
		remotePlayingCount: 0,
		lastErrorCode: null,
		lastErrorMessage: null,
		stages: {
			micPermission: makeStage(role === "audience" ? "skipped" : "pending"),
			micCapture: makeStage(role === "audience" ? "skipped" : "pending"),
			sdkInit: makeStage("pending"),
			tokenApi: makeStage("pending"),
			tokenGeneration: makeStage("pending"),
			tokenValidation: makeStage("pending"),
			channelJoin: makeStage("pending"),
			localAudioTrack: makeStage(role === "audience" ? "skipped" : "pending"),
			audioPublish: makeStage(role === "audience" ? "skipped" : "pending"),
			remoteUserJoined: makeStage("pending"),
			remoteAudioPublished: makeStage("pending"),
			remoteAudioSubscribed: makeStage("pending"),
			remoteAudioPlayback: makeStage("pending"),
			networkState: makeStage("pending")
		},
		updatedAt: Date.now()
	};
}
/**
* Classifies real Agora SDK errors into actionable diagnostic error codes
* without ever exposing certificates or raw token strings.
*/
function classifyAgoraError(err) {
	const sdkCode = String(err?.code || "").toUpperCase();
	const rawMsg = String(err?.message || err || "Unknown Agora error");
	const lower = rawMsg.toLowerCase();
	if (sdkCode === "PERMISSION_DENIED" || err?.name === "NotAllowedError" || err?.name === "PermissionDeniedError" || lower.includes("permission denied") || lower.includes("notallowederror")) return {
		code: "AUDIO_DEVICE_PERMISSION_DENIED",
		message: `Microphone permission denied (${sdkCode || err?.name || "NotAllowedError"})`
	};
	if (sdkCode === "DEVICE_NOT_FOUND" || err?.name === "NotFoundError" || err?.name === "NotReadableError" || lower.includes("microphone") || lower.includes("track-mic")) return {
		code: "LOCAL_AUDIO_TRACK_FAILED",
		message: `Local audio track capture failed: ${rawMsg}`
	};
	if (sdkCode === "INVALID_VENDOR_KEY" || lower.includes("app id is not configured") || lower.includes("invalid vendor key")) return {
		code: "AGORA_APP_ID_MISSING",
		message: `Agora App ID missing or rejected by Agora (${sdkCode || "INVALID_APP_ID"})`
	};
	if (sdkCode === "INVALID_TOKEN" || sdkCode === "DYNAMIC_KEY_EXPIRED" || sdkCode === "TOKEN_EXPIRE" || lower.includes("invalid token") || lower.includes("dynamic key") || lower.includes("token expire")) return {
		code: "AGORA_INVALID_TOKEN",
		message: `Agora token rejected or expired (${sdkCode || "TOKEN_ERROR"}): ${rawMsg}`
	};
	if (sdkCode === "CAN_NOT_GET_GATEWAY_SERVER" || lower.includes("can_not_get_gateway_server")) {
		if (lower.includes("flag: 4096") || lower.includes("2010026")) return {
			code: "AGORA_QUOTA_OR_PROJECT_SUSPENDED",
			message: "Agora gateway rejected channel join (CAN_NOT_GET_GATEWAY_SERVER, flag: 4096 / code 2010026 — Agora project quota exhausted or suspended in Agora Console)."
		};
		return {
			code: "AGORA_NETWORK_CONNECTION_FAILED",
			message: `Agora gateway unreachable (${sdkCode}): ${rawMsg}`
		};
	}
	if (sdkCode === "WS_ABORT" || lower.includes("network") || lower.includes("timeout")) return {
		code: "AGORA_NETWORK_CONNECTION_FAILED",
		message: `Agora network connection failed (${sdkCode || "NETWORK"}): ${rawMsg}`
	};
	return {
		code: "AGORA_CHANNEL_JOIN_FAILED",
		message: `${sdkCode ? `[${sdkCode}] ` : ""}${rawMsg}`
	};
}
// src/utils/agoraRtcService.ts
var _AgoraRtcService;
var AgoraRtcService = class AgoraRtcService {
	constructor() {
		this.client = null;
		this.localAudioTrack = null;
		this.localMusicAudioTrack = null;
		this.localVideoTrack = null;
		this.currentChannel = null;
		this.currentUserAccount = null;
		this.currentRole = "audience";
		this.currentUid = null;
		this.isFrontCamera = true;
		this.isCameraOn = true;
		this.isMicMuted = false;
		this.isSpeakerMuted = false;
		this.cameraPermissionDenied = false;
		this.micPermissionDenied = false;
		this.availableCameras = [];
		this.currentCameraIndex = 0;
		this.isPublishingAudioFlag = false;
		this.isPublishingMusicFlag = false;
		this.isPublishingVideoFlag = false;
		this.activeJoinPromise = null;
		this.activeLeavePromise = null;
		this.roleSwitchQueue = Promise.resolve();
		this.inFlightSubscribes = /* @__PURE__ */ new Map();
		this.isLeaving = false;
		this.isRenewingToken = false;
		this.backendUnavailableUntil = 0;
		this.sessionGeneration = 0;
		this.currentTokenHasBroadcasterPrivilege = false;
		this.tokenCache = /* @__PURE__ */ new Map();
		this.inFlightTokenRequests = /* @__PURE__ */ new Map();
		this.lastJoinParams = null;
		this.reconnectAttempts = 0;
		this.reconnectTimer = null;
		this.isAutoReconnecting = false;
		this.remoteHosts = /* @__PURE__ */ new Map();
		this.onRemoteTrackCallbacks = /* @__PURE__ */ new Set();
		this.onUserLeftCallbacks = /* @__PURE__ */ new Set();
		this.onStatusCallbacks = /* @__PURE__ */ new Set();
		this.onVolumeCallbacks = /* @__PURE__ */ new Set();
		this.onAutoplayBlockedCallbacks = /* @__PURE__ */ new Set();
		this.onNetworkQualityCallbacks = /* @__PURE__ */ new Set();
		this.onDiagnosticsCallbacks = /* @__PURE__ */ new Set();
		this.diagnostics = createInitialVoiceDiagnostics("AGORA");
		this.statsPollTimer = null;
		import_AgoraRTC_N_production.default.setLogLevel(3);
		if (typeof console !== "undefined" && !AgoraRtcService.consolePatchInstalled) {
			AgoraRtcService.consolePatchInstalled = true;
			const origError = console.error.bind(console);
			console.error = (...args) => {
				const joined = args.map((a) => typeof a === "string" ? a : String(a?.message || "")).join(" ");
				if (joined.includes("Agora-SDK [ERROR]") && (joined.includes("WS_ABORT") && (joined.includes("type: ping") || joined.includes("type: traffic_stats") || joined.includes("type: restart_ice")) || joined.includes("PERMISSION_DENIED") || joined.includes("NotAllowedError"))) {
					console.warn("[Agora RTC] Handled SDK notice:", joined.replace(/%c/g, ""));
					return;
				}
				origError(...args);
			};
		}
		import_AgoraRTC_N_production.default.onAudioAutoplayFailed = () => {
			this.setStage("remoteAudioPlayback", "failed", "Browser/WebView blocked audio autoplay", "REMOTE_AUDIO_PLAYBACK_FAILED");
			this.onAutoplayBlockedCallbacks.forEach((cb) => cb());
		};
		if (typeof window !== "undefined") {
			if (typeof document !== "undefined") document.addEventListener("visibilitychange", () => {
				if (document.visibilityState === "visible") {
					if (this.client?.connectionState === "CONNECTED") {
						this.resumeRemoteAudio();
						this.syncAllRemoteSubscriptions();
					} else if (this.lastJoinParams && !this.isLeaving && !this.activeJoinPromise) this.scheduleAutoReconnect("visibility_resume");
				}
			});
			window.addEventListener("online", () => {
				if (this.client?.connectionState === "CONNECTED") {
					this.resumeRemoteAudio();
					this.syncAllRemoteSubscriptions();
				} else if (this.lastJoinParams && !this.isLeaving && !this.activeJoinPromise) {
					this.reconnectAttempts = 0;
					this.scheduleAutoReconnect("network_online");
				}
			});
			const navConn = navigator?.connection;
			if (navConn && typeof navConn.addEventListener === "function") navConn.addEventListener("change", () => {
				if (this.isLeaving || !this.lastJoinParams) return;
				if (this.client?.connectionState === "CONNECTED") {
					this.syncAllRemoteSubscriptions(true).catch(() => {});
					if (this.currentRole === "host" && (!this.isPublishingAudioFlag || !this.localAudioTrack)) this.ensureLocalAudioPublished(this.isMicMuted).catch(() => {});
				} else if (this.client?.connectionState === "DISCONNECTED" && !this.activeJoinPromise && !this.isAutoReconnecting) this.scheduleAutoReconnect("network_switch");
			});
		}
	}
	emitDiagnostics() {
		this.diagnostics.connectionState = this.client?.connectionState || "DISCONNECTED";
		this.diagnostics.isMicMuted = this.isMicMuted;
		this.diagnostics.isSpeakerMuted = this.isSpeakerMuted;
		this.diagnostics.isAudioActuallyPublished = this.isPublishingAudio();
		this.diagnostics.remoteUsersCount = Math.max(this.remoteHosts.size, this.client?.remoteUsers?.length || 0);
		let playingCount = 0;
		this.remoteHosts.forEach((h) => {
			if (h.audioTrack && h.audioTrack.isPlaying) playingCount += 1;
		});
		this.diagnostics.remotePlayingCount = playingCount;
		this.diagnostics.updatedAt = Date.now();
		const snapshot = {
			...this.diagnostics,
			stages: { ...this.diagnostics.stages }
		};
		this.onDiagnosticsCallbacks.forEach((cb) => {
			try {
				cb(snapshot);
			} catch {}
		});
	}
	setStage(stage, status, detail, errorCode) {
		this.diagnostics.stages[stage] = {
			status,
			...detail ? { detail } : {},
			...errorCode ? { errorCode } : {},
			updatedAt: Date.now()
		};
		if (status === "failed" && errorCode) {
			this.diagnostics.lastErrorCode = errorCode;
			this.diagnostics.lastErrorMessage = detail || errorCode;
		}
		this.emitDiagnostics();
	}
	startRealAudioStatsPolling(client) {
		if (this.statsPollTimer) {
			clearInterval(this.statsPollTimer);
			this.statsPollTimer = null;
		}
		this.statsPollTimer = setInterval(() => {
			if (this.client !== client || client.connectionState !== "CONNECTED") return;
			try {
				const localAudioStats = client.getLocalAudioStats?.();
				const sentBytes = Number(localAudioStats?.sendBytes ?? 0);
				if (Number.isFinite(sentBytes) && sentBytes >= 0) this.diagnostics.bytesSentAudio = sentBytes;
				const remoteAudioStatsMap = client.getRemoteAudioStats?.() || {};
				let recvBytes = 0;
				Object.values(remoteAudioStatsMap).forEach((st) => {
					const b = Number(st?.receiveBytes ?? 0);
					if (Number.isFinite(b) && b > 0) recvBytes += b;
				});
				this.diagnostics.bytesRecvAudio = recvBytes;
				this.diagnostics.iceConnectionState = client.connectionState;
				this.emitDiagnostics();
			} catch {}
		}, 1500);
	}
	stopRealAudioStatsPolling() {
		if (this.statsPollTimer) {
			clearInterval(this.statsPollTimer);
			this.statsPollTimer = null;
		}
	}
	/**
	* Fetch Agora Configuration from backend
	*/
	async getAgoraConfig() {
		if (Date.now() < this.backendUnavailableUntil) return {
			configured: false,
			appId: "",
			tokenRequired: true,
			mode: "unconfigured"
		};
		try {
			const res = await apiFetch("/api/agora/config", { timeoutMs: 5e3 });
			if (res.ok && res.headers.get("content-type")?.includes("application/json")) {
				const data = await res.json();
				this.backendUnavailableUntil = 0;
				return {
					configured: Boolean(data.configured && data.appId),
					appId: String(data.appId || ""),
					tokenRequired: data.tokenRequired !== false,
					requiresCertificate: Boolean(data.requiresCertificate),
					mode: data.mode
				};
			}
			if (res.status >= 500 || !res.headers.get("content-type")?.includes("application/json")) this.backendUnavailableUntil = Date.now() + 4e3;
		} catch (e) {
			this.backendUnavailableUntil = Date.now() + 4e3;
			console.warn("[Agora RTC] Failed to fetch Agora config:", e);
		}
		return {
			configured: false,
			appId: "",
			tokenRequired: true,
			mode: "unconfigured"
		};
	}
	/**
	* Warmly prefetch and cache a broadcaster RTC token the instant a user taps a room card
	* so joinChannel connects in ~1s with zero waiting on token round-trip.
	*/
	prefetchRtcToken(channelName, userAccount, role = "broadcaster") {
		if (!channelName || !userAccount) return;
		this.requestRtcToken(channelName, userAccount, role, false, 3e3).catch(() => {});
	}
	/**
	* Fetch secure RTC Token from server-side token generator with 0ms in-memory cache hit
	* and concurrent-request deduplication.
	*/
	async requestRtcToken(channelName, userAccount, role, isRefresh = false, timeoutMs) {
		const cacheKey = `${channelName}::${userAccount}`;
		const now = Date.now();
		if (!isRefresh) {
			const cached = this.tokenCache.get(cacheKey);
			if (cached && cached.res.configured && cached.res.appId && now - cached.fetchedAt < 24e5 && (cached.role === "broadcaster" || role === "audience")) return cached.res;
			const inFlight = this.inFlightTokenRequests.get(cacheKey);
			if (inFlight) return inFlight;
		}
		if (!isRefresh && now < this.backendUnavailableUntil) return {
			token: null,
			appId: "",
			configured: false,
			error: "Agora token backend temporarily unavailable"
		};
		const effectiveTimeout = Math.max(1500, Math.min(timeoutMs ?? 3e3, 5e3));
		const maxAttempts = 2;
		const fetchOp = (async () => {
			let lastError = "Token request failed";
			for (let attempt = 1; attempt <= maxAttempts; attempt++) try {
				const res = await apiFetch(isRefresh ? "/api/agora/refresh-token" : "/api/agora/token", {
					method: "POST",
					timeoutMs: effectiveTimeout,
					body: JSON.stringify({
						channelName,
						uid: userAccount,
						role
					})
				});
				if (!res.ok || !res.headers.get("content-type")?.includes("application/json")) {
					lastError = await res.text().catch(() => "") || `Agora token endpoint returned ${res.status}`;
					if (attempt < maxAttempts && (res.status >= 500 || res.status === 429 || res.status === 408)) {
						await new Promise((r) => setTimeout(r, 150 * attempt));
						continue;
					}
					if (!isRefresh && res.status >= 500) this.backendUnavailableUntil = Date.now() + 3e3;
					return {
						token: null,
						appId: "",
						configured: false,
						error: lastError
					};
				}
				const data = await res.json();
				this.backendUnavailableUntil = 0;
				const parsed = {
					token: data.token ?? null,
					appId: String(data.appId || ""),
					uid: data.uid ? String(data.uid) : void 0,
					configured: Boolean(data.configured),
					tokenRequired: data.tokenRequired !== false,
					expiresAt: data.expiresAt ?? null,
					errorCode: data.errorCode,
					error: data.error || data.message
				};
				if (parsed.configured && parsed.appId && (parsed.token || parsed.tokenRequired === false)) {
					this.tokenCache.set(cacheKey, {
						res: parsed,
						role,
						fetchedAt: Date.now()
					});
					this.setStage("tokenApi", "ok", `HTTP 200 (channel=${channelName})`);
					this.setStage("tokenGeneration", "ok", parsed.tokenRequired ? "Signed RTC token received" : "App-ID mode");
				} else {
					const errCode = parsed.errorCode || (!parsed.appId ? "AGORA_APP_ID_MISSING" : "AGORA_TOKEN_GENERATION_FAILED");
					this.setStage("tokenApi", "ok", `HTTP 200`);
					this.setStage("tokenGeneration", "failed", parsed.error || errCode, errCode);
				}
				return parsed;
			} catch (err) {
				lastError = err?.message || "Token request failed";
				if (attempt < maxAttempts) {
					await new Promise((r) => setTimeout(r, 150 * attempt));
					continue;
				}
				console.warn("[Agora RTC] Failed to request RTC token:", lastError);
			}
			return {
				token: null,
				appId: "",
				configured: false,
				error: lastError
			};
		})().finally(() => {
			if (this.inFlightTokenRequests.get(cacheKey) === fetchOp) this.inFlightTokenRequests.delete(cacheKey);
		});
		if (!isRefresh) this.inFlightTokenRequests.set(cacheKey, fetchOp);
		return fetchOp;
	}
	/**
	* Initialize or retrieve the single shared Agora RTC Client
	*/
	getOrCreateClient() {
		if (!this.client) {
			this.client = import_AgoraRTC_N_production.default.createClient({
				mode: "live",
				codec: "vp8"
			});
			this.setupClientEvents(this.client);
		}
		return this.client;
	}
	async handleRemoteSubscribe(client, user, mediaType) {
		if (!user || user.uid === void 0 || user.uid === null) return;
		const key = String(user.uid);
		const lockKey = `${key}:${mediaType}`;
		const existingPromise = this.inFlightSubscribes.get(lockKey);
		if (existingPromise) return existingPromise;
		const op = (async () => {
			for (let attempt = 1; attempt <= 2; attempt++) try {
				if (this.client !== client || client.connectionState !== "CONNECTED") return;
				if (!(mediaType === "audio" && Boolean(user.audioTrack) || mediaType === "video" && Boolean(user.videoTrack))) await client.subscribe(user, mediaType);
				if (this.client !== client || client.connectionState !== "CONNECTED") {
					if (mediaType === "audio" && user.audioTrack) try {
						user.audioTrack.stop();
					} catch {}
					if (mediaType === "video" && user.videoTrack) try {
						user.videoTrack.stop();
					} catch {}
					return;
				}
				let remote = this.remoteHosts.get(key);
				if (!remote) {
					remote = {
						uid: user.uid,
						hasVideo: false,
						hasAudio: false,
						isCameraOn: false,
						isMicMuted: false
					};
					this.remoteHosts.set(key, remote);
				}
				if (mediaType === "video") {
					remote.videoTrack = user.videoTrack;
					remote.hasVideo = Boolean(user.videoTrack);
					remote.isCameraOn = Boolean(user.videoTrack);
				}
				if (mediaType === "audio") {
					if (remote.audioTrack && remote.audioTrack !== user.audioTrack) try {
						remote.audioTrack.stop();
					} catch {}
					remote.audioTrack = user.audioTrack;
					remote.hasAudio = Boolean(user.audioTrack);
					remote.isMicMuted = false;
					this.setStage("remoteAudioSubscribed", "ok", `Subscribed to uid=${key}`);
					if (!this.isSpeakerMuted && user.audioTrack) try {
						if (typeof user.audioTrack.setVolume === "function") {
							const echoSafeVol = this.currentRole === "host" && !this.isMicMuted ? 85 : 95;
							user.audioTrack.setVolume(echoSafeVol);
						}
						if (!user.audioTrack.isPlaying) {
							const playResult = user.audioTrack.play();
							if (playResult && typeof playResult.catch === "function") playResult.then(() => {
								this.setStage("remoteAudioPlayback", "ok", `Playing remote audio uid=${key}`);
							}).catch((e) => {
								console.warn("[Agora RTC] Remote audio play promise rejected:", e);
								this.setStage("remoteAudioPlayback", "failed", e?.message || "Autoplay blocked", "REMOTE_AUDIO_PLAYBACK_FAILED");
								this.onAutoplayBlockedCallbacks.forEach((cb) => cb());
							});
							else this.setStage("remoteAudioPlayback", "ok", `Playing remote audio uid=${key}`);
						} else this.setStage("remoteAudioPlayback", "ok", `Playing remote audio uid=${key}`);
					} catch (e) {
						console.warn("[Agora RTC] Remote audio play blocked:", e);
						this.setStage("remoteAudioPlayback", "failed", e?.message || "Audio playback blocked", "REMOTE_AUDIO_PLAYBACK_FAILED");
						this.onAutoplayBlockedCallbacks.forEach((cb) => cb());
					}
				}
				this.notifyRemoteTrackListeners(remote);
				return;
			} catch (err) {
				if (attempt < 2 && this.client === client && client.connectionState === "CONNECTED") {
					await new Promise((r) => setTimeout(r, 120 * attempt));
					continue;
				}
				if (mediaType === "audio") this.setStage("remoteAudioSubscribed", "failed", err?.message || `Failed to subscribe audio for uid=${user?.uid}`, "REMOTE_AUDIO_SUBSCRIBE_FAILED");
				console.warn(`[Agora RTC] Subscribe ${mediaType} warning for uid=${user?.uid}:`, err);
			}
		})().finally(() => {
			if (this.inFlightSubscribes.get(lockKey) === op) this.inFlightSubscribes.delete(lockKey);
		});
		this.inFlightSubscribes.set(lockKey, op);
		return op;
	}
	/**
	* Sweep all remote users in the active channel to guarantee every published audio/video track
	* is subscribed and playing (critical for multi-participant rooms and post-reconnect recovery).
	*/
	async syncAllRemoteSubscriptions(wakePausedAudio = false) {
		try {
			const client = this.client;
			if (!client || client.connectionState !== "CONNECTED" || !Array.isArray(client.remoteUsers)) return;
			const tasks = [];
			for (const remoteUser of client.remoteUsers) {
				if (remoteUser.hasAudio) tasks.push(this.handleRemoteSubscribe(client, remoteUser, "audio"));
				if (remoteUser.hasVideo) tasks.push(this.handleRemoteSubscribe(client, remoteUser, "video"));
			}
			if (tasks.length > 0) await Promise.allSettled(tasks);
			this.resumeRemoteAudio(wakePausedAudio);
		} catch {}
	}
	async renewCurrentToken(client) {
		if (this.isRenewingToken || !this.currentChannel || !this.currentUserAccount) return;
		this.isRenewingToken = true;
		try {
			const tokenRes = await this.requestRtcToken(this.currentChannel, this.currentUserAccount, this.currentRole === "host" ? "broadcaster" : "audience", true);
			if (tokenRes.token && this.client === client) {
				await client.renewToken(tokenRes.token);
				console.log("[Agora RTC] Token renewed cleanly for channel:", this.currentChannel);
			}
		} catch (err) {
			console.warn("[Agora RTC] Token renewal failed:", err);
		} finally {
			this.isRenewingToken = false;
		}
	}
	setupClientEvents(client) {
		try {
			client.enableAudioVolumeIndicator();
			client.on("volume-indicator", (volumes) => {
				if (this.client !== client) return;
				const mapped = volumes.map((v) => ({
					uid: v.uid,
					level: v.level
				}));
				this.onVolumeCallbacks.forEach((cb) => cb(mapped));
			});
		} catch (e) {
			console.warn("[Agora RTC] Volume indicator setup warning:", e);
		}
		client.on("user-joined", (user) => {
			if (this.client !== client) return;
			this.setStage("remoteUserJoined", "ok", `Remote user joined uid=${user?.uid}`);
			if (user?.hasAudio) {
				this.setStage("remoteAudioPublished", "ok", `Remote audio published uid=${user?.uid}`);
				this.handleRemoteSubscribe(client, user, "audio");
			}
			if (user?.hasVideo) this.handleRemoteSubscribe(client, user, "video");
			setTimeout(() => {
				if (this.client === client && client.connectionState === "CONNECTED") this.syncAllRemoteSubscriptions(true);
			}, 600);
		});
		client.on("user-published", async (user, mediaType) => {
			if (this.client !== client) return;
			if (mediaType === "audio") {
				this.setStage("remoteUserJoined", "ok", `Remote user uid=${user?.uid}`);
				this.setStage("remoteAudioPublished", "ok", `Remote audio published uid=${user?.uid}`);
			}
			if (mediaType === "audio" || mediaType === "video") try {
				await this.handleRemoteSubscribe(client, user, mediaType);
			} catch {}
		});
		client.on("user-unpublished", (user, mediaType) => {
			if (this.client !== client) return;
			const key = String(user.uid);
			const remote = this.remoteHosts.get(key);
			if (remote) {
				if (mediaType === "video") {
					remote.videoTrack = void 0;
					remote.hasVideo = false;
					remote.isCameraOn = false;
				}
				if (mediaType === "audio") {
					try {
						remote.audioTrack?.stop();
					} catch {}
					remote.audioTrack = void 0;
					remote.hasAudio = false;
					remote.isMicMuted = true;
				}
				this.notifyRemoteTrackListeners(remote);
			}
		});
		client.on("user-left", (user) => {
			if (this.client !== client) return;
			const key = String(user.uid);
			const existing = this.remoteHosts.get(key);
			if (existing?.audioTrack) try {
				existing.audioTrack.stop();
			} catch {}
			if (existing?.videoTrack) try {
				existing.videoTrack.stop();
			} catch {}
			this.remoteHosts.delete(key);
			this.onUserLeftCallbacks.forEach((cb) => cb(user.uid));
		});
		client.on("connection-state-change", (curState, prevState, reason) => {
			if (this.client !== client) return;
			console.log(`[Agora RTC] Connection state ${prevState} -> ${curState} (reason: ${reason || "normal"})`);
			this.notifyStatusListeners({
				state: curState,
				reason,
				isBroadcaster: this.currentRole === "host",
				channelName: this.currentChannel || "",
				uid: this.currentUid || this.currentUserAccount || ""
			});
			if (curState === "CONNECTED") {
				this.reconnectAttempts = 0;
				this.clearReconnectTimer();
				this.setStage("networkState", "ok", `CONNECTED (${reason || "normal"})`);
			} else if (curState === "RECONNECTING") this.setStage("networkState", "active", `RECONNECTING (${reason || "network"})`);
			else if (curState === "DISCONNECTED" && !this.isLeaving && reason !== "LEAVE") this.setStage("networkState", "failed", `DISCONNECTED (${reason || "network"})`, "AGORA_NETWORK_CONNECTION_FAILED");
			if (curState === "CONNECTED" && prevState === "RECONNECTING" && !this.activeJoinPromise) {
				this.syncAllRemoteSubscriptions();
				if (this.currentRole === "host" && (!this.isPublishingAudioFlag || !this.localAudioTrack)) this.ensureLocalAudioPublished(this.isMicMuted);
				if (this.currentRole === "host" && this.localMusicAudioTrack && !this.isPublishingMusicFlag) client.publish([this.localMusicAudioTrack]).then(() => {
					if (this.client === client) this.isPublishingMusicFlag = true;
				}).catch(() => {});
			}
			if (curState === "DISCONNECTED" && !this.isLeaving && reason !== "LEAVE" && this.lastJoinParams && !this.activeJoinPromise) this.scheduleAutoReconnect(reason || "unexpected_disconnect");
		});
		client.on("token-privilege-will-expire", () => {
			if (this.client !== client) return;
			this.renewCurrentToken(client);
		});
		client.on("token-privilege-did-expire", () => {
			if (this.client !== client) return;
			this.renewCurrentToken(client);
		});
		client.on("network-quality", (stats) => {
			if (this.client !== client) return;
			const uplink = Number(stats?.uplinkNetworkQuality ?? 0);
			const downlink = Number(stats?.downlinkNetworkQuality ?? 0);
			this.onNetworkQualityCallbacks.forEach((cb) => {
				try {
					cb({
						uplink,
						downlink
					});
				} catch {}
			});
		});
		client.on("exception", (evt) => {
			if (this.client !== client || this.isLeaving) return;
			const code = Number(evt?.code || 0);
			const msg = String(evt?.msg || "");
			if (code === 2001 || code === 1001 || code === 1002 || code === 2003) this.setStage("networkState", "active", `Agora runtime notice (${code}): ${msg}`);
		});
	}
	clearReconnectTimer() {
		if (this.reconnectTimer) {
			clearTimeout(this.reconnectTimer);
			this.reconnectTimer = null;
		}
	}
	/**
	* Bounded exponential-backoff auto-reconnect after unexpected network drop or Wi-Fi <-> 4G switch.
	* Restores the exact channel, seat role, mute state, and remote audio subscriptions independently
	* without disturbing any other participant in the party room.
	*/
	scheduleAutoReconnect(triggerReason) {
		if (this.isLeaving || !this.lastJoinParams || this.isAutoReconnecting) return;
		if (this.reconnectAttempts >= 5) return;
		if (typeof navigator !== "undefined" && navigator.onLine === false) return;
		this.clearReconnectTimer();
		const attempt = this.reconnectAttempts + 1;
		const delayMs = Math.min(5e3, 400 * Math.pow(2, attempt - 1));
		this.reconnectAttempts = attempt;
		this.reconnectTimer = setTimeout(async () => {
			this.reconnectTimer = null;
			if (this.isLeaving || !this.lastJoinParams || this.activeJoinPromise) return;
			if (this.client?.connectionState === "CONNECTED" || this.client?.connectionState === "CONNECTING") {
				this.reconnectAttempts = 0;
				return;
			}
			const snap = {
				...this.lastJoinParams,
				role: this.currentRole,
				enableAudio: !this.isMicMuted
			};
			this.isAutoReconnecting = true;
			try {
				console.log(`[Agora RTC] Auto-reconnecting (${triggerReason}) attempt ${attempt}/5 to ${snap.channelName}`);
				const tokenRes = await this.requestRtcToken(snap.channelName, snap.userAccount, snap.role === "host" ? "broadcaster" : "audience", true);
				if (this.isLeaving || !this.lastJoinParams || this.lastJoinParams.channelName !== snap.channelName) return;
				await this.joinChannel({
					appId: tokenRes.appId || snap.appId,
					channelName: snap.channelName,
					userAccount: tokenRes.uid || snap.userAccount,
					role: snap.role,
					token: tokenRes.token,
					enableVideo: snap.enableVideo,
					enableAudio: snap.enableAudio,
					isFront: snap.isFront
				});
				this.reconnectAttempts = 0;
			} catch (err) {
				console.warn(`[Agora RTC] Auto-reconnect attempt ${attempt} failed:`, err);
				this.isAutoReconnecting = false;
				if (!this.isLeaving && this.lastJoinParams && this.reconnectAttempts < 5) this.scheduleAutoReconnect("retry_after_failure");
				return;
			} finally {
				this.isAutoReconnecting = false;
			}
		}, delayMs);
	}
	/**
	* Enumerate real device camera inputs (front & back cameras)
	*/
	async enumerateVideoDevices() {
		try {
			const devices = await import_AgoraRTC_N_production.default.getCameras();
			this.availableCameras = devices;
			return devices;
		} catch (e) {
			console.warn("[Agora RTC] Failed to enumerate cameras:", e);
			return [];
		}
	}
	/**
	* Host Broadcaster: Initialize physical device camera and microphone tracks safely.
	* CRITICAL: Always clones external MediaStreamTracks so closing Agora tracks NEVER
	* kills the caller's preview or fallback MediaStream!
	*/
	async createLocalTracks(options) {
		const facing = options?.isFront ?? this.isFrontCamera;
		this.isFrontCamera = facing;
		const shouldEnableVideo = options?.enableVideo !== false;
		const shouldEnableAudio = options?.enableAudio !== false;
		if (shouldEnableAudio || shouldEnableVideo) try {
			const perm = await ensureNativeMediaPermissions({
				video: shouldEnableVideo,
				audio: shouldEnableAudio
			});
			if (shouldEnableAudio && !perm.microphone) this.micPermissionDenied = true;
			if (shouldEnableVideo && !perm.camera) this.cameraPermissionDenied = true;
		} catch {}
		if (shouldEnableAudio) {
			let reusedLiveTrack = false;
			if (this.localAudioTrack) {
				try {
					const underlying = this.localAudioTrack.getMediaStreamTrack?.();
					if (underlying && underlying.readyState === "live") {
						if (typeof this.localAudioTrack.setVolume === "function") this.localAudioTrack.setVolume(100);
						await this.localAudioTrack.setEnabled(!this.isMicMuted).catch(() => {});
						this.micPermissionDenied = false;
						reusedLiveTrack = true;
					}
				} catch {
					reusedLiveTrack = false;
				}
				if (!reusedLiveTrack) {
					try {
						this.localAudioTrack.stop();
						this.localAudioTrack.close();
					} catch {}
					this.localAudioTrack = null;
				}
			}
			if (!reusedLiveTrack) try {
				this.localAudioTrack = await import_AgoraRTC_N_production.default.createMicrophoneAudioTrack({
					encoderConfig: "speech_standard",
					AEC: true,
					ANS: true,
					AGC: true
				});
				if (typeof this.localAudioTrack.setVolume === "function") this.localAudioTrack.setVolume(100);
				await this.localAudioTrack.setEnabled(!this.isMicMuted).catch(() => {});
				this.micPermissionDenied = false;
				this.setStage("micPermission", "ok", "Microphone permission granted");
				this.setStage("micCapture", "ok", "Audio capture active");
				this.setStage("localAudioTrack", "ok", "Agora microphone track created");
			} catch (nativeErr) {
				const nativeMsg = String(nativeErr?.message || nativeErr || "");
				const isPermDenied = nativeErr?.code === "PERMISSION_DENIED" || nativeErr?.name === "NotAllowedError" || /PERMISSION_DENIED|NotAllowedError|Permission denied/i.test(nativeMsg);
				try {
					if (isPermDenied) throw nativeErr;
					try {
						this.localAudioTrack = await import_AgoraRTC_N_production.default.createMicrophoneAudioTrack({
							AEC: true,
							ANS: true,
							AGC: true
						});
					} catch (secondErr) {
						const secondMsg = String(secondErr?.message || secondErr || "");
						if (secondErr?.code === "PERMISSION_DENIED" || secondErr?.name === "NotAllowedError" || /PERMISSION_DENIED|NotAllowedError|Permission denied/i.test(secondMsg)) throw secondErr;
						this.localAudioTrack = await import_AgoraRTC_N_production.default.createMicrophoneAudioTrack();
					}
					if (typeof this.localAudioTrack.setVolume === "function") this.localAudioTrack.setVolume(100);
					await this.localAudioTrack.setEnabled(!this.isMicMuted).catch(() => {});
					this.micPermissionDenied = false;
					this.setStage("micPermission", "ok", "Microphone permission granted");
					this.setStage("micCapture", "ok", "Audio capture active (fallback constraints)");
					this.setStage("localAudioTrack", "ok", "Agora microphone track created");
				} catch (minimalErr) {
					const liveAudioTrack = options?.mediaStream?.getAudioTracks().find((t) => t.readyState === "live");
					if (liveAudioTrack) try {
						const clonedAudio = liveAudioTrack.clone();
						clonedAudio.enabled = !this.isMicMuted;
						this.localAudioTrack = import_AgoraRTC_N_production.default.createCustomAudioTrack({ mediaStreamTrack: clonedAudio });
						if (typeof this.localAudioTrack.setVolume === "function") this.localAudioTrack.setVolume(100);
						await this.localAudioTrack.setEnabled(!this.isMicMuted).catch(() => {});
						this.micPermissionDenied = false;
						this.setStage("micPermission", "ok", "Microphone permission granted");
						this.setStage("micCapture", "ok", "Custom MediaStream audio capture active");
						this.setStage("localAudioTrack", "ok", "Agora custom audio track created");
					} catch (customErr) {
						console.warn("[Agora RTC] Fallback custom audio track failed:", customErr?.message || customErr);
						this.localAudioTrack = null;
						this.micPermissionDenied = true;
						const classified = classifyAgoraError(customErr);
						this.setStage("localAudioTrack", "failed", classified.message, "LOCAL_AUDIO_TRACK_FAILED");
					}
					else {
						const classified = classifyAgoraError(minimalErr || nativeErr);
						console.warn("[Agora RTC] Microphone permission not granted or device unavailable:", classified.code, classified.message);
						this.localAudioTrack = null;
						this.micPermissionDenied = classified.code === "AUDIO_DEVICE_PERMISSION_DENIED";
						if (classified.code === "AUDIO_DEVICE_PERMISSION_DENIED") this.setStage("micPermission", "failed", classified.message, "AUDIO_DEVICE_PERMISSION_DENIED");
						this.setStage("micCapture", "failed", classified.message, classified.code);
						this.setStage("localAudioTrack", "failed", classified.message, "LOCAL_AUDIO_TRACK_FAILED");
					}
				}
			}
		}
		if (shouldEnableVideo) {
			const liveVideoTrack = options?.mediaStream?.getVideoTracks().find((t) => t.readyState === "live");
			if (liveVideoTrack) try {
				if (this.localVideoTrack) {
					try {
						this.localVideoTrack.stop();
						this.localVideoTrack.close();
					} catch {}
					this.localVideoTrack = null;
				}
				const clonedVideo = liveVideoTrack.clone();
				clonedVideo.enabled = this.isCameraOn;
				this.localVideoTrack = import_AgoraRTC_N_production.default.createCustomVideoTrack({ mediaStreamTrack: clonedVideo });
				this.cameraPermissionDenied = false;
			} catch (err) {
				console.warn("[Agora RTC] Could not create custom video track from stream:", err?.message || err);
			}
			if (!this.localVideoTrack) {
				await this.enumerateVideoDevices();
				try {
					let chosenCameraId;
					if (this.availableCameras.length > 0) {
						const searchTerms = facing ? [
							"front",
							"user",
							"face"
						] : [
							"back",
							"rear",
							"environment"
						];
						const matched = this.availableCameras.find((cam) => searchTerms.some((t) => cam.label.toLowerCase().includes(t)));
						if (matched) chosenCameraId = matched.deviceId;
					}
					this.localVideoTrack = await import_AgoraRTC_N_production.default.createCameraVideoTrack({
						cameraId: chosenCameraId,
						facingMode: facing ? "user" : "environment",
						encoderConfig: {
							width: 1280,
							height: 720,
							frameRate: 30,
							bitrateMin: 600,
							bitrateMax: 1500
						}
					});
					this.cameraPermissionDenied = false;
				} catch (err) {
					console.warn("[Agora RTC] Camera permission not granted or device unavailable:", err?.message || err);
					this.localVideoTrack = null;
					this.cameraPermissionDenied = true;
				}
			}
		}
		return {
			videoTrack: this.localVideoTrack,
			audioTrack: this.localAudioTrack,
			hasAudio: Boolean(this.localAudioTrack),
			hasVideo: Boolean(this.localVideoTrack)
		};
	}
	/**
	* Join an Agora RTC Channel as Host (Broadcaster) or Viewer (Audience).
	* Serializes against any in-flight leave/join to guarantee single clean engine state.
	*/
	async joinChannel(params) {
		if (this.activeLeavePromise) await this.activeLeavePromise.catch(() => {});
		if (this.currentChannel && this.currentChannel !== params.channelName) await this.leaveChannel();
		else if (this.currentChannel === params.channelName && this.client && (this.client.connectionState === "CONNECTED" || this.client.connectionState === "CONNECTING")) {
			if (this.activeJoinPromise) await this.activeJoinPromise.catch(() => {});
			if (this.currentChannel === params.channelName && this.client) {
				if (this.currentRole !== params.role) await this.switchRole(params.role, {
					enableVideo: params.enableVideo,
					enableAudio: params.enableAudio,
					isFront: params.isFront,
					mediaStream: params.mediaStream,
					token: params.token
				});
				return this.currentUid || params.userAccount;
			}
		} else if (this.client && this.client.connectionState !== "DISCONNECTED") await this.leaveChannel();
		const myGeneration = ++this.sessionGeneration;
		this.clearReconnectTimer();
		this.reconnectAttempts = 0;
		this.diagnostics = createInitialVoiceDiagnostics("AGORA", params.channelName, params.userAccount, params.role);
		const client = this.getOrCreateClient();
		this.setStage("sdkInit", "ok", "AgoraRTC live client initialized");
		this.currentChannel = params.channelName;
		this.currentUserAccount = params.userAccount;
		this.currentRole = params.role;
		this.isCameraOn = params.enableVideo !== false;
		this.isMicMuted = params.enableAudio === false;
		this.currentTokenHasBroadcasterPrivilege = Boolean(params.hasBroadcasterToken || params.role === "host");
		this.lastJoinParams = {
			appId: params.appId,
			channelName: params.channelName,
			userAccount: params.userAccount,
			role: params.role,
			enableVideo: params.enableVideo,
			enableAudio: params.enableAudio,
			isFront: params.isFront,
			hasBroadcasterToken: this.currentTokenHasBroadcasterPrivilege
		};
		const abortIfStale = async () => {
			if (this.sessionGeneration !== myGeneration || this.client !== client) {
				try {
					if (client.connectionState !== "DISCONNECTED") await client.leave();
					client.removeAllListeners();
				} catch {}
				throw new Error("AGORA_JOIN_SUPERSEDED");
			}
		};
		const joinOperation = (async () => {
			let targetAppId = params.appId;
			let targetToken = params.token;
			let effectiveAccount = params.userAccount;
			const prewarmLocalTracksPromise = params.role === "host" ? this.createLocalTracks({
				isFront: params.isFront ?? this.isFrontCamera,
				enableVideo: params.enableVideo ?? true,
				enableAudio: params.enableAudio ?? true,
				mediaStream: params.mediaStream
			}).catch(() => ({
				videoTrack: this.localVideoTrack,
				audioTrack: this.localAudioTrack,
				hasAudio: Boolean(this.localAudioTrack),
				hasVideo: Boolean(this.localVideoTrack)
			})) : null;
			if (!targetAppId || targetToken === void 0) {
				const tokenRes = await this.requestRtcToken(params.channelName, params.userAccount, "broadcaster");
				await abortIfStale();
				if (tokenRes.appId) targetAppId = tokenRes.appId;
				if (tokenRes.token !== void 0) targetToken = tokenRes.token;
				if (tokenRes.uid) effectiveAccount = tokenRes.uid;
				this.currentTokenHasBroadcasterPrivilege = true;
			}
			if (!targetAppId) {
				const cfg = await this.getAgoraConfig();
				await abortIfStale();
				targetAppId = cfg.appId;
			}
			if (!targetAppId) {
				this.setStage("tokenValidation", "failed", "AGORA_APP_ID is not configured on backend server", "AGORA_APP_ID_MISSING");
				throw new Error("Agora App ID is not configured on the server");
			}
			this.currentUserAccount = effectiveAccount;
			this.diagnostics.localUid = effectiveAccount;
			this.setStage("tokenApi", "ok", `channel=${params.channelName}, uid=${effectiveAccount}`);
			this.setStage("tokenGeneration", "ok", targetToken ? "Signed RTC token ready" : "App-ID mode");
			if (params.role === "audience") await client.setClientRole("audience", { level: 2 });
			else await client.setClientRole("host");
			await abortIfStale();
			let uid;
			try {
				uid = await client.join(targetAppId, params.channelName, targetToken || null, effectiveAccount);
			} catch (joinErr) {
				const classified = classifyAgoraError(joinErr);
				this.setStage("tokenValidation", classified.code === "AGORA_INVALID_TOKEN" ? "failed" : "ok", classified.code === "AGORA_INVALID_TOKEN" ? classified.message : "Token accepted by Agora edge", classified.code === "AGORA_INVALID_TOKEN" ? classified.code : null);
				this.setStage("channelJoin", "failed", classified.message, classified.code);
				this.setStage("networkState", "failed", classified.message, classified.code);
				throw joinErr;
			}
			await abortIfStale();
			this.currentUid = uid;
			this.setStage("tokenValidation", "ok", "Agora gateway validated token & channel");
			this.setStage("channelJoin", "ok", `Joined ${params.channelName} as ${params.role} (uid=${uid})`);
			this.setStage("networkState", "ok", "CONNECTED");
			this.startRealAudioStatsPolling(client);
			console.log(`[Agora RTC] Joined channel=${params.channelName} role=${params.role} uid=${uid}`);
			const remoteSyncPromise = this.syncAllRemoteSubscriptions().catch(() => {});
			setTimeout(() => {
				if (this.sessionGeneration === myGeneration && this.client === client && client.connectionState === "CONNECTED") this.syncAllRemoteSubscriptions();
			}, 450);
			setTimeout(() => {
				if (this.sessionGeneration === myGeneration && this.client === client && client.connectionState === "CONNECTED") this.syncAllRemoteSubscriptions();
			}, 1400);
			if (params.role === "host") {
				if (prewarmLocalTracksPromise) await prewarmLocalTracksPromise;
				if (this.sessionGeneration !== myGeneration || this.client !== client) {
					this.stopLocalTracks();
					await abortIfStale();
				}
				const tracksToPublish = [];
				if (this.localAudioTrack) tracksToPublish.push(this.localAudioTrack);
				if (this.localVideoTrack && params.enableVideo !== false) tracksToPublish.push(this.localVideoTrack);
				if (tracksToPublish.length > 0 && client.connectionState === "CONNECTED") {
					if (this.localAudioTrack) await this.localAudioTrack.setEnabled(!this.isMicMuted).catch(() => {});
					try {
						await client.publish(tracksToPublish);
						await abortIfStale();
						this.isPublishingAudioFlag = Boolean(this.localAudioTrack);
						this.isPublishingVideoFlag = Boolean(this.localVideoTrack && params.enableVideo !== false);
						if (this.localAudioTrack) await this.localAudioTrack.setEnabled(!this.isMicMuted).catch(() => {});
						this.setStage("audioPublish", "ok", "Local audio track published to channel");
						console.log("[Agora RTC] Published local tracks:", tracksToPublish.map((t) => t.trackMediaType));
					} catch (pubErr) {
						if (pubErr?.message === "AGORA_JOIN_SUPERSEDED") throw pubErr;
						console.warn("[Agora RTC] Warning publishing local tracks (refreshing token & retrying):", pubErr);
						const refreshRes = await this.requestRtcToken(params.channelName, effectiveAccount, "broadcaster", true);
						await abortIfStale();
						if (refreshRes.token && client.connectionState === "CONNECTED") {
							await client.renewToken(refreshRes.token).catch(() => {});
							this.currentTokenHasBroadcasterPrivilege = true;
						}
						await client.setClientRole("host").catch(() => {});
						await new Promise((r) => setTimeout(r, 150));
						await abortIfStale();
						if (client.connectionState === "CONNECTED") await client.publish(tracksToPublish).then(() => {
							if (this.sessionGeneration === myGeneration && this.client === client) {
								this.isPublishingAudioFlag = Boolean(this.localAudioTrack);
								this.isPublishingVideoFlag = Boolean(this.localVideoTrack && params.enableVideo !== false);
								this.setStage("audioPublish", "ok", "Local audio published after token refresh");
							}
						}).catch((retryErr) => {
							console.warn("[Agora RTC] Retry publish warning:", retryErr);
							this.setStage("audioPublish", "failed", retryErr?.message || "Audio publish failed", "AUDIO_PUBLISH_FAILED");
						});
					}
				} else this.setStage("audioPublish", "failed", "No live local audio track available to publish", "LOCAL_AUDIO_TRACK_FAILED");
			}
			await Promise.race([remoteSyncPromise, new Promise((r) => setTimeout(r, 250))]);
			setTimeout(() => {
				if (this.sessionGeneration === myGeneration && this.client === client) this.syncAllRemoteSubscriptions(true);
			}, 500);
			setTimeout(() => {
				if (this.sessionGeneration === myGeneration && this.client === client) this.syncAllRemoteSubscriptions(true);
			}, 1700);
			return uid;
		})();
		this.activeJoinPromise = joinOperation;
		joinOperation.catch(() => {});
		try {
			return await joinOperation;
		} catch (err) {
			if (this.sessionGeneration === myGeneration && this.client?.connectionState !== "CONNECTED") {
				this.currentChannel = null;
				this.currentUid = null;
			}
			throw err;
		} finally {
			if (this.activeJoinPromise === joinOperation) this.activeJoinPromise = null;
		}
	}
	/**
	* Dynamically switch client role (Host <-> Audience) for Party Live seat actions.
	* Serialized via roleSwitchQueue so rapid seat updates never race or drop audio publishing.
	*/
	async switchRole(newRole, options) {
		const runSwitch = async () => {
			if (this.activeJoinPromise) try {
				await this.activeJoinPromise;
			} catch {
				return false;
			}
			if (!this.client || this.client.connectionState !== "CONNECTED") {
				console.warn("[Agora RTC] switchRole skipped: client not connected");
				return false;
			}
			if (this.lastJoinParams) this.lastJoinParams.role = newRole;
			if (newRole === "host") {
				const wantAudio = options?.enableAudio !== false;
				this.isMicMuted = !wantAudio;
				if (this.lastJoinParams) this.lastJoinParams.enableAudio = wantAudio;
				if (this.currentRole === "host" && this.isPublishingAudioFlag && this.localAudioTrack && !options?.forceRepublish) {
					await this.localAudioTrack.setEnabled(!this.isMicMuted).catch(() => {});
					this.syncAllRemoteSubscriptions();
					return true;
				}
			} else if (this.currentRole === "audience" && !this.localAudioTrack && !this.localVideoTrack) return true;
			const switchClient = this.client;
			const switchGen = this.sessionGeneration;
			const isSwitchStale = () => this.sessionGeneration !== switchGen || this.client !== switchClient || switchClient.connectionState !== "CONNECTED";
			try {
				if (newRole === "host") {
					let freshToken = options?.token ?? null;
					if (!freshToken && !this.currentTokenHasBroadcasterPrivilege && this.currentChannel && this.currentUserAccount) {
						const tokenRes = await this.requestRtcToken(this.currentChannel, this.currentUserAccount, "broadcaster", true);
						if (isSwitchStale()) return false;
						freshToken = tokenRes.token;
					}
					if (freshToken && !isSwitchStale()) try {
						await switchClient.renewToken(freshToken);
						this.currentTokenHasBroadcasterPrivilege = true;
					} catch (renewErr) {
						console.warn("[Agora RTC] Token renewal notice before host promotion:", renewErr);
					}
					if (isSwitchStale()) return false;
					if (options?.forceRepublish) {
						const oldTracks = [];
						if (this.localAudioTrack) oldTracks.push(this.localAudioTrack);
						if (this.localVideoTrack) oldTracks.push(this.localVideoTrack);
						if (oldTracks.length > 0) {
							try {
								await switchClient.unpublish(oldTracks);
							} catch {}
							this.stopLocalTracks();
						}
						if (isSwitchStale()) return false;
					}
					this.currentRole = "host";
					const [,] = await Promise.all([switchClient.setClientRole("host"), this.createLocalTracks({
						isFront: options?.isFront ?? this.isFrontCamera,
						enableVideo: options?.enableVideo ?? false,
						enableAudio: true,
						mediaStream: options?.mediaStream ?? null
					})]);
					if (isSwitchStale()) {
						this.stopLocalTracks();
						return false;
					}
					const tracks = [];
					if (this.localAudioTrack) {
						await this.localAudioTrack.setEnabled(!this.isMicMuted).catch(() => {});
						tracks.push(this.localAudioTrack);
					}
					if (this.localVideoTrack && options?.enableVideo === true) tracks.push(this.localVideoTrack);
					if (tracks.length > 0 && !isSwitchStale()) {
						try {
							await switchClient.publish(tracks);
						} catch (pubErr) {
							console.warn("[Agora RTC] First publish attempt failed on switchRole, renewing token & retrying:", pubErr);
							if (this.currentChannel && this.currentUserAccount && !isSwitchStale()) {
								const retryTokenRes = await this.requestRtcToken(this.currentChannel, this.currentUserAccount, "broadcaster", true);
								if (isSwitchStale()) {
									this.stopLocalTracks();
									return false;
								}
								if (retryTokenRes.token) {
									await switchClient.renewToken(retryTokenRes.token).catch(() => {});
									this.currentTokenHasBroadcasterPrivilege = true;
								}
							}
							if (isSwitchStale()) {
								this.stopLocalTracks();
								return false;
							}
							await switchClient.setClientRole("host").catch(() => {});
							await new Promise((r) => setTimeout(r, 150));
							if (isSwitchStale()) {
								this.stopLocalTracks();
								return false;
							}
							await switchClient.publish(tracks);
						}
						if (isSwitchStale()) {
							this.stopLocalTracks();
							return false;
						}
						this.isPublishingAudioFlag = Boolean(this.localAudioTrack);
						this.isPublishingVideoFlag = Boolean(this.localVideoTrack && options?.enableVideo === true);
						if (this.localAudioTrack) await this.localAudioTrack.setEnabled(!this.isMicMuted).catch(() => {});
						console.log("[Agora RTC] Role upgraded to broadcaster, published tracks:", tracks.map((t) => t.trackMediaType));
					}
					this.syncAllRemoteSubscriptions(true);
					setTimeout(() => {
						if (!isSwitchStale()) this.syncAllRemoteSubscriptions(true);
					}, 550);
					setTimeout(() => {
						if (!isSwitchStale()) this.syncAllRemoteSubscriptions(true);
					}, 1800);
					return this.isPublishingAudioFlag;
				} else {
					const tracksToUnpublish = [];
					if (this.localAudioTrack) tracksToUnpublish.push(this.localAudioTrack);
					if (this.localMusicAudioTrack) tracksToUnpublish.push(this.localMusicAudioTrack);
					if (this.localVideoTrack) tracksToUnpublish.push(this.localVideoTrack);
					if (tracksToUnpublish.length > 0) try {
						await switchClient.unpublish(tracksToUnpublish);
					} catch (e) {
						console.warn("[Agora RTC] Unpublish warning on role downgrade:", e);
					}
					this.stopLocalMusicTrack();
					this.isPublishingAudioFlag = false;
					this.isPublishingVideoFlag = false;
					if (this.localVideoTrack) {
						try {
							this.localVideoTrack.stop();
							this.localVideoTrack.close();
						} catch {}
						this.localVideoTrack = null;
					}
					if (this.localAudioTrack) await this.localAudioTrack.setEnabled(false).catch(() => {});
					if (isSwitchStale()) return false;
					this.currentRole = "audience";
					await switchClient.setClientRole("audience", { level: 2 });
					this.syncAllRemoteSubscriptions(true);
					setTimeout(() => {
						if (!isSwitchStale()) this.syncAllRemoteSubscriptions(true);
					}, 500);
					console.log("[Agora RTC] Role downgraded to ultra-low-latency audience (mic kept warm for instant re-seat)");
					return true;
				}
			} catch (err) {
				console.warn("[Agora RTC] Error switching role:", err?.message || err);
				return false;
			}
		};
		const next = this.roleSwitchQueue.then(runSwitch, runSwitch);
		this.roleSwitchQueue = next.catch(() => false);
		return next;
	}
	/**
	* Guarantee that an active host/seated speaker has a live published local audio track.
	*/
	async ensureLocalAudioPublished(muted = false) {
		this.isMicMuted = muted;
		if (!this.client || this.client.connectionState !== "CONNECTED") return false;
		if (this.currentRole === "host" && this.isPublishingAudioFlag && this.localAudioTrack) {
			await this.localAudioTrack.setEnabled(!muted).catch(() => {});
			return true;
		}
		const ok = await this.switchRole("host", {
			enableVideo: this.isPublishingVideoFlag,
			enableAudio: !muted,
			forceRepublish: !this.localAudioTrack || !this.isPublishingAudioFlag
		});
		if (this.localAudioTrack) await this.localAudioTrack.setEnabled(!muted).catch(() => {});
		return ok;
	}
	/**
	* Publish a separate Party Music audio track into the active Agora RTC channel alongside
	* the Host's microphone track. Agora SDK mixes multiple published audio tracks automatically
	* so all seated speakers AND non-seated audience listeners hear voice + music simultaneously.
	*/
	async publishMusicAudioTrack(mediaStreamTrack) {
		if (!mediaStreamTrack || mediaStreamTrack.readyState !== "live") return false;
		if (this.activeJoinPromise) try {
			await this.activeJoinPromise;
		} catch {
			return false;
		}
		if (!this.client || this.client.connectionState !== "CONNECTED") {
			console.warn("[Agora RTC] publishMusicAudioTrack skipped: client not connected");
			return false;
		}
		try {
			if (this.currentRole !== "host") {
				if (this.currentChannel && this.currentUserAccount) {
					const tokenRes = await this.requestRtcToken(this.currentChannel, this.currentUserAccount, "broadcaster", true);
					if (tokenRes.token && this.client) await this.client.renewToken(tokenRes.token).catch(() => {});
				}
				await this.client.setClientRole("host");
				this.currentRole = "host";
			}
			await this.unpublishMusicAudioTrack();
			const customMusicTrack = import_AgoraRTC_N_production.default.createCustomAudioTrack({
				mediaStreamTrack,
				encoderConfig: "music_standard"
			});
			this.localMusicAudioTrack = customMusicTrack;
			await this.client.publish([customMusicTrack]);
			this.isPublishingMusicFlag = true;
			console.log("[Agora RTC] Published Party Music custom audio track alongside microphone");
			return true;
		} catch (err) {
			console.warn("[Agora RTC] Failed to publish music audio track:", err?.message || err);
			this.stopLocalMusicTrack();
			return false;
		}
	}
	/**
	* Publish an Agora native BufferSourceAudioTrack (fallback for local audio files when
	* MediaElementSource capture is unavailable on a specific device/browser).
	*/
	async publishMusicBufferTrack(bufferTrack) {
		if (!bufferTrack) return false;
		if (!this.client || this.client.connectionState !== "CONNECTED") return false;
		try {
			if (this.currentRole !== "host") {
				if (this.currentChannel && this.currentUserAccount) {
					const tokenRes = await this.requestRtcToken(this.currentChannel, this.currentUserAccount, "broadcaster", true);
					if (tokenRes.token && this.client) await this.client.renewToken(tokenRes.token).catch(() => {});
				}
				await this.client.setClientRole("host");
				this.currentRole = "host";
			}
			await this.unpublishMusicAudioTrack();
			this.localMusicAudioTrack = bufferTrack;
			await this.client.publish([bufferTrack]);
			this.isPublishingMusicFlag = true;
			console.log("[Agora RTC] Published Party Music buffer source track alongside microphone");
			return true;
		} catch (err) {
			console.warn("[Agora RTC] Failed to publish music buffer track:", err?.message || err);
			this.stopLocalMusicTrack();
			return false;
		}
	}
	async setMusicTrackEnabled(enabled) {
		if (!this.localMusicAudioTrack) return;
		try {
			await this.localMusicAudioTrack.setEnabled(enabled);
		} catch {}
	}
	async unpublishMusicAudioTrack() {
		const track = this.localMusicAudioTrack;
		if (!track) {
			this.isPublishingMusicFlag = false;
			return;
		}
		if (this.client && this.client.connectionState === "CONNECTED") try {
			await this.client.unpublish([track]);
		} catch {}
		this.stopLocalMusicTrack();
	}
	stopLocalMusicTrack() {
		this.isPublishingMusicFlag = false;
		if (this.localMusicAudioTrack) {
			try {
				this.localMusicAudioTrack.stop();
				this.localMusicAudioTrack.close();
			} catch {}
			this.localMusicAudioTrack = null;
		}
	}
	isPublishingMusic() {
		return this.isPublishingMusicFlag && Boolean(this.localMusicAudioTrack);
	}
	/**
	* Play local video track directly inside a DOM container or element
	*/
	playLocalVideo(containerOrId) {
		if (!this.localVideoTrack) return false;
		try {
			this.localVideoTrack.play(containerOrId, {
				fit: "cover",
				mirror: this.isFrontCamera
			});
			return true;
		} catch (err) {
			console.warn("[Agora RTC] Error playing local video:", err);
			return false;
		}
	}
	/**
	* Play remote user's video track directly inside a DOM container or element
	*/
	playRemoteVideo(uid, containerOrId) {
		const remote = this.remoteHosts.get(String(uid));
		if (!remote?.videoTrack) return false;
		try {
			remote.videoTrack.play(containerOrId, { fit: "cover" });
			return true;
		} catch (err) {
			console.warn("[Agora RTC] Error playing remote video:", err);
			return false;
		}
	}
	/**
	* Flip between front and rear cameras during live stream without interruption
	*/
	async flipCamera() {
		if (!this.localVideoTrack) return false;
		await this.enumerateVideoDevices();
		const nextFront = !this.isFrontCamera;
		this.isFrontCamera = nextFront;
		try {
			if (this.availableCameras.length > 1 && "setDevice" in this.localVideoTrack) {
				this.currentCameraIndex = (this.currentCameraIndex + 1) % this.availableCameras.length;
				const targetDevice = this.availableCameras[this.currentCameraIndex];
				await this.localVideoTrack.setDevice(targetDevice.deviceId);
			} else {
				const newTrack = await import_AgoraRTC_N_production.default.createCameraVideoTrack({
					facingMode: nextFront ? "user" : "environment",
					encoderConfig: {
						width: 1280,
						height: 720,
						frameRate: 30
					}
				});
				if (this.client && this.currentRole === "host" && this.client.connectionState === "CONNECTED") {
					await this.client.unpublish([this.localVideoTrack]);
					this.localVideoTrack.stop();
					this.localVideoTrack.close();
					this.localVideoTrack = newTrack;
					await this.client.publish([newTrack]);
				} else {
					this.localVideoTrack.stop();
					this.localVideoTrack.close();
					this.localVideoTrack = newTrack;
				}
			}
			return true;
		} catch (err) {
			console.warn("[Agora RTC] Failed to flip camera:", err);
			return false;
		}
	}
	/**
	* Replace published video track from an external MediaStream (e.g. after hardware camera flip/retry)
	*/
	async replaceLocalVideoFromStream(mediaStream) {
		if (!this.client || this.currentRole !== "host" || this.client.connectionState !== "CONNECTED") return false;
		const liveVideo = mediaStream?.getVideoTracks().find((t) => t.readyState === "live");
		if (!liveVideo) return false;
		try {
			const cloned = liveVideo.clone();
			cloned.enabled = this.isCameraOn;
			const nextTrack = import_AgoraRTC_N_production.default.createCustomVideoTrack({ mediaStreamTrack: cloned });
			if (this.localVideoTrack) {
				await this.client.unpublish([this.localVideoTrack]).catch(() => {});
				try {
					this.localVideoTrack.stop();
					this.localVideoTrack.close();
				} catch {}
			}
			this.localVideoTrack = nextTrack;
			if (this.isCameraOn) {
				await this.client.publish([nextTrack]);
				this.isPublishingVideoFlag = true;
			}
			return true;
		} catch (err) {
			console.warn("[Agora RTC] replaceLocalVideoFromStream notice:", err);
			return false;
		}
	}
	/**
	* Toggle camera video ON / OFF while keeping audio broadcast alive
	*/
	async setCameraEnabled(enabled) {
		this.isCameraOn = enabled;
		if (this.localVideoTrack) try {
			await this.localVideoTrack.setEnabled(enabled);
			this.isPublishingVideoFlag = enabled;
		} catch (e) {
			console.warn("[Agora RTC] Error setting camera enabled:", e);
		}
	}
	/**
	* Toggle microphone audio track Muted / Unmuted
	*/
	async setMicrophoneMuted(muted) {
		this.isMicMuted = muted;
		if (this.localAudioTrack) try {
			await this.localAudioTrack.setEnabled(!muted);
		} catch (e) {
			console.warn("[Agora RTC] Error setting microphone muted:", e);
		}
		else if (!muted && this.currentRole === "host" && this.client?.connectionState === "CONNECTED") await this.ensureLocalAudioPublished(false);
	}
	/**
	* Mute or unmute remote audio playback locally (Speaker toggle)
	*/
	setSpeakerMuted(muted) {
		this.isSpeakerMuted = muted;
		this.remoteHosts.forEach((host) => {
			if (host.audioTrack) {
				if (muted) try {
					host.audioTrack.stop();
				} catch {}
				else try {
					if (typeof host.audioTrack.setVolume === "function") host.audioTrack.setVolume(100);
					if (!host.audioTrack.isPlaying) host.audioTrack.play();
				} catch {
					this.onAutoplayBlockedCallbacks.forEach((cb) => cb());
				}
			}
		});
	}
	/**
	* Resume all remote audio tracks after user interaction or role switch (unlocks browser autoplay
	* and Android WebView getUserMedia suspension WITHOUT restarting actively playing tracks).
	*/
	resumeRemoteAudio(wakePausedAgoraDom = false) {
		if (this.isSpeakerMuted) return;
		const echoSafeVol = this.currentRole === "host" && !this.isMicMuted ? 85 : 95;
		this.remoteHosts.forEach((host) => {
			if (host.audioTrack) try {
				if (typeof host.audioTrack.setVolume === "function") host.audioTrack.setVolume(echoSafeVol);
				if (!host.audioTrack.isPlaying) host.audioTrack.play();
			} catch {}
		});
		if (this.client?.connectionState === "CONNECTED" && Array.isArray(this.client.remoteUsers)) {
			for (const remoteUser of this.client.remoteUsers) if (remoteUser.audioTrack) try {
				if (typeof remoteUser.audioTrack.setVolume === "function") remoteUser.audioTrack.setVolume(echoSafeVol);
				if (!remoteUser.audioTrack.isPlaying) remoteUser.audioTrack.play();
			} catch {}
		}
		if (wakePausedAgoraDom && typeof document !== "undefined") try {
			document.querySelectorAll("audio").forEach((el) => {
				const mediaEl = el;
				if (mediaEl.paused && mediaEl.srcObject && !mediaEl.muted) mediaEl.play().catch(() => {});
			});
		} catch {}
	}
	/**
	* Non-disruptive voice guardian called when secondary visuals/media (e.g. gift animations)
	* start or finish. Never touches unrelated DOM <audio> elements (which causes double voice);
	* only resumes paused Agora remote tracks and ensures local mic stays enabled if unmuted.
	*/
	keepVoiceAlive() {
		if (!this.client || this.client.connectionState !== "CONNECTED") return;
		if (!this.isSpeakerMuted) this.resumeRemoteAudio(true);
		if (this.currentRole === "host" && this.localAudioTrack && !this.isMicMuted) try {
			if (!this.localAudioTrack.enabled) this.localAudioTrack.setEnabled(true).catch(() => {});
		} catch {}
	}
	/**
	* Stop local camera and microphone tracks completely (only closes Agora-owned clones/tracks)
	*/
	stopLocalTracks() {
		this.isPublishingAudioFlag = false;
		this.isPublishingVideoFlag = false;
		if (this.localVideoTrack) {
			try {
				this.localVideoTrack.stop();
				this.localVideoTrack.close();
			} catch (e) {
				console.warn("[Agora RTC] Error closing video track:", e);
			}
			this.localVideoTrack = null;
		}
		if (this.localAudioTrack) {
			try {
				this.localAudioTrack.stop();
				this.localAudioTrack.close();
			} catch (e) {
				console.warn("[Agora RTC] Error closing audio track:", e);
			}
			this.localAudioTrack = null;
		}
	}
	/**
	* Explicitly stop all subscribed remote audio & video tracks so zero orphaned audio can leak across rooms.
	*/
	stopAllRemoteTracks() {
		this.remoteHosts.forEach((host) => {
			if (host.audioTrack) try {
				host.audioTrack.stop();
			} catch {}
			if (host.videoTrack) try {
				host.videoTrack.stop();
			} catch {}
		});
		this.remoteHosts.clear();
	}
	/**
	* Leave Agora RTC channel and release all camera, microphone, remote audio & network resources cleanly.
	* When `expectedChannel` is passed, skips teardown if a different room has already taken ownership.
	*/
	async leaveChannel(expectedChannel) {
		if (expectedChannel && this.currentChannel !== expectedChannel) return;
		if (this.activeLeavePromise) return this.activeLeavePromise;
		this.isLeaving = true;
		this.clearReconnectTimer();
		this.stopRealAudioStatsPolling();
		this.reconnectAttempts = 0;
		this.lastJoinParams = null;
		this.isAutoReconnecting = false;
		this.sessionGeneration += 1;
		const leavingClient = this.client;
		const pendingJoin = this.activeJoinPromise;
		this.client = null;
		this.currentChannel = null;
		this.currentUserAccount = null;
		this.currentUid = null;
		this.currentRole = "audience";
		this.currentTokenHasBroadcasterPrivilege = false;
		this.isSpeakerMuted = false;
		this.isMicMuted = false;
		this.stopAllRemoteTracks();
		this.inFlightSubscribes.clear();
		const leaveOp = (async () => {
			try {
				if (pendingJoin) {
					try {
						await pendingJoin;
					} catch {}
					if (this.activeJoinPromise === pendingJoin) this.activeJoinPromise = null;
				}
				if (leavingClient) {
					try {
						leavingClient.removeAllListeners();
					} catch {}
					if (Array.isArray(leavingClient.remoteUsers)) leavingClient.remoteUsers.forEach((ru) => {
						try {
							ru.audioTrack?.stop();
						} catch {}
						try {
							ru.videoTrack?.stop();
						} catch {}
					});
					const tracksToUnpublish = [];
					if (this.localAudioTrack) tracksToUnpublish.push(this.localAudioTrack);
					if (this.localMusicAudioTrack) tracksToUnpublish.push(this.localMusicAudioTrack);
					if (this.localVideoTrack) tracksToUnpublish.push(this.localVideoTrack);
					if (tracksToUnpublish.length > 0 && leavingClient.connectionState === "CONNECTED") await leavingClient.unpublish(tracksToUnpublish).catch(() => {});
				}
				this.stopLocalMusicTrack();
				this.stopLocalTracks();
				if (leavingClient) {
					const state = leavingClient.connectionState;
					if (state === "CONNECTED" || state === "CONNECTING" || state === "RECONNECTING") try {
						await leavingClient.leave();
					} catch (leaveErr) {
						console.warn("[Agora RTC] Handled leave exception:", leaveErr?.message || leaveErr);
					}
				}
			} catch (err) {
				console.warn("[Agora RTC] Error leaving channel:", err?.message || err);
			} finally {
				this.isLeaving = false;
				this.activeLeavePromise = null;
			}
		})();
		this.activeLeavePromise = leaveOp;
		return leaveOp;
	}
	getConnectionState() {
		return this.client?.connectionState || "DISCONNECTED";
	}
	isPublishingAudio() {
		if (!this.isPublishingAudioFlag || !this.localAudioTrack || this.isMicMuted) return false;
		if (this.client?.connectionState !== "CONNECTED") return false;
		const underlying = this.localAudioTrack.getMediaStreamTrack?.();
		return Boolean(!underlying || underlying.readyState === "live" && underlying.enabled);
	}
	getDiagnostics() {
		return {
			...this.diagnostics,
			connectionState: this.client?.connectionState || "DISCONNECTED",
			isMicMuted: this.isMicMuted,
			isSpeakerMuted: this.isSpeakerMuted,
			isAudioActuallyPublished: this.isPublishingAudio(),
			stages: { ...this.diagnostics.stages }
		};
	}
	onDiagnosticsChange(cb) {
		this.onDiagnosticsCallbacks.add(cb);
		try {
			cb(this.getDiagnostics());
		} catch {}
		return () => this.onDiagnosticsCallbacks.delete(cb);
	}
	isPublishingVideo() {
		return this.isPublishingVideoFlag && Boolean(this.localVideoTrack) && this.isCameraOn;
	}
	getLocalVideoTrack() {
		return this.localVideoTrack;
	}
	getLocalAudioTrack() {
		return this.localAudioTrack;
	}
	getIsFrontCamera() {
		return this.isFrontCamera;
	}
	getIsCameraOn() {
		return this.isCameraOn;
	}
	getIsMicMuted() {
		return this.isMicMuted;
	}
	getIsCameraPermissionDenied() {
		return this.cameraPermissionDenied;
	}
	getIsMicPermissionDenied() {
		return this.micPermissionDenied;
	}
	resetPermissionDeniedFlags() {
		this.cameraPermissionDenied = false;
		this.micPermissionDenied = false;
	}
	getRemoteHosts() {
		return Array.from(this.remoteHosts.values());
	}
	getCurrentChannel() {
		return this.currentChannel;
	}
	getCurrentRole() {
		return this.currentRole;
	}
	onRemoteTrack(cb, expectedChannel) {
		this.onRemoteTrackCallbacks.add(cb);
		if (!expectedChannel || this.currentChannel === expectedChannel) this.remoteHosts.forEach((host) => {
			try {
				cb(host);
			} catch {}
		});
		return () => this.onRemoteTrackCallbacks.delete(cb);
	}
	onAutoplayBlocked(cb) {
		this.onAutoplayBlockedCallbacks.add(cb);
		return () => this.onAutoplayBlockedCallbacks.delete(cb);
	}
	onUserLeft(cb) {
		this.onUserLeftCallbacks.add(cb);
		return () => this.onUserLeftCallbacks.delete(cb);
	}
	onStatusChange(cb) {
		this.onStatusCallbacks.add(cb);
		if (this.client && this.currentChannel) try {
			cb({
				state: this.client.connectionState,
				isBroadcaster: this.currentRole === "host",
				channelName: this.currentChannel,
				uid: this.currentUid || this.currentUserAccount || ""
			});
		} catch {}
		return () => this.onStatusCallbacks.delete(cb);
	}
	onVolumeIndicator(cb) {
		this.onVolumeCallbacks.add(cb);
		return () => this.onVolumeCallbacks.delete(cb);
	}
	onNetworkQuality(cb) {
		this.onNetworkQualityCallbacks.add(cb);
		return () => this.onNetworkQualityCallbacks.delete(cb);
	}
	notifyRemoteTrackListeners(host) {
		this.onRemoteTrackCallbacks.forEach((cb) => cb(host));
	}
	notifyStatusListeners(status) {
		this.onStatusCallbacks.forEach((cb) => cb(status));
	}
};
_AgoraRtcService = AgoraRtcService;
_AgoraRtcService.consolePatchInstalled = false;
var agoraRtcService = new AgoraRtcService();
// src/shared/rtcEngineTypes.ts
function normalizeRtcEngineId(value, fallback = "AGORA") {
	if (value === "CLOUDFLARE_SFU" || value === "cloudflare_sfu" || value === "cloudflare") return "CLOUDFLARE_SFU";
	if (value === "AGORA" || value === "agora") return "AGORA";
	return fallback;
}
/**
* Production-safe default configuration.
* Agora is ALWAYS the permanent default engine until explicitly changed by an Admin.
*/
var DEFAULT_RTC_ENGINE_CONFIG = {
	activeEngine: "AGORA",
	defaultEngine: "AGORA",
	cloudflareEnabled: false,
	switchingMode: "AGORA_ONLY",
	maintenanceMode: false,
	maintenanceMessage: "",
	failoverThresholds: {
		agoraConcurrentRoomsWarning: 40,
		agoraConcurrentRoomsLimit: 50,
		agoraConcurrentParticipantsLimit: 250,
		agoraMonthlyMinutesLimit: 9500,
		warningPercent: 80
	},
	updatedAt: (/* @__PURE__ */ new Date(0)).toISOString(),
	updatedBy: "system-default",
	version: 1
};
// src/services/rtc/agoraRtcProvider.ts
/**
* Non-destructive Agora RTC Provider Adapter.
* Wraps the existing production `agoraRtcService` without rewriting or altering
* its core token, channel, seat, audio/video, or reconnection logic.
*/
var AgoraRtcProviderAdapter = class {
	constructor() {
		this.engineId = "AGORA";
		this.providerSlug = "agora";
		this.currentRoomId = null;
		this.lastJoinOptions = null;
		this.callbacks = {};
		this.state = "idle";
		this.unsubStatus = null;
		this.latestStats = null;
	}
	async joinRoom(options, callbacks = {}) {
		this.callbacks = callbacks;
		this.lastJoinOptions = options;
		this.currentRoomId = options.roomId;
		this.updateState("connecting");
		this.unsubStatus?.();
		this.unsubStatus = agoraRtcService.onStatusChange((status) => {
			if (status.state === "CONNECTED") this.updateState("connected");
			else if (status.state === "RECONNECTING") this.updateState("reconnecting");
			else if (status.state === "CONNECTING") this.updateState("connecting");
			else this.updateState("disconnected");
		});
		try {
			const channelName = options.channelName || options.roomId;
			const agoraRole = options.role === "audience" ? "audience" : "host";
			const tokenData = await agoraRtcService.requestRtcToken(channelName, options.userId, agoraRole === "host" ? "broadcaster" : "audience");
			if (!tokenData.configured || !tokenData.appId) throw new Error("Agora RTC is not configured on backend server.");
			await agoraRtcService.joinChannel({
				appId: tokenData.appId,
				channelName,
				userAccount: tokenData.uid || options.userId,
				role: agoraRole,
				token: tokenData.token,
				enableAudio: options.enableAudio,
				enableVideo: options.enableVideo
			});
			this.updateState("connected");
			this.latestStats = {
				engine: "AGORA",
				connectionState: "connected",
				rttMs: null,
				packetLossPercent: null,
				jitterMs: null,
				audioBitrateKbps: null,
				videoBitrateKbps: null,
				qualityScore: 5,
				timestamp: Date.now()
			};
			this.callbacks.onNetworkQuality?.(this.latestStats);
			return { success: true };
		} catch (err) {
			const msg = err?.message || "Agora RTC join failed.";
			this.updateState("failed", msg);
			this.callbacks.onError?.(msg);
			return {
				success: false,
				error: msg
			};
		}
	}
	async leaveRoom(roomId) {
		this.unsubStatus?.();
		this.unsubStatus = null;
		try {
			const targetChannel = roomId && this.lastJoinOptions?.roomId === roomId ? this.lastJoinOptions.channelName || roomId : void 0;
			await agoraRtcService.leaveChannel(targetChannel);
		} catch {}
		this.currentRoomId = null;
		this.updateState("disconnected");
	}
	async reconnect() {
		if (!this.lastJoinOptions) return false;
		this.updateState("reconnecting");
		return (await this.joinRoom(this.lastJoinOptions, this.callbacks)).success;
	}
	async setMicrophoneMuted(muted) {
		await agoraRtcService.setMicrophoneMuted(muted);
	}
	async setCameraEnabled(enabled) {
		try {
			await agoraRtcService.setCameraEnabled(enabled);
			return true;
		} catch {
			return false;
		}
	}
	setSpeakerMuted(muted) {
		agoraRtcService.setSpeakerMuted(muted);
	}
	async switchRole(role, media) {
		const agoraRole = role === "audience" ? "audience" : "host";
		return agoraRtcService.switchRole(agoraRole, {
			enableAudio: media?.enableAudio ?? role !== "audience",
			enableVideo: media?.enableVideo ?? false
		});
	}
	attachLocalVideo(container) {
		if (container) agoraRtcService.playLocalVideo(container);
	}
	attachRemoteVideo(_userId, _container) {}
	getRemoteParticipants() {
		return [];
	}
	getConnectionState() {
		return this.state;
	}
	getCurrentRoomId() {
		return this.currentRoomId;
	}
	getLatestNetworkStats() {
		return this.latestStats;
	}
	updateState(state, detail) {
		this.state = state;
		this.callbacks.onConnectionStateChange?.(state, detail);
	}
};
var agoraRtcProvider = new AgoraRtcProviderAdapter();
// src/services/rtc/cloudflareRtcService.ts
/**
* Independent Cloudflare Realtime SFU WebRTC Client Service
*
* Uses native browser / Capacitor Android WebView RTCPeerConnection +
* Lenzo's backend Cloudflare SFU SDP proxy (/api/rtc/cloudflare/*).
*
* SECURITY:
* - Zero Cloudflare API tokens or App Secrets exist on the client or APK.
* - Authenticated via Firebase Bearer token + short-lived HMAC room RTC session token.
* - Zero mock connections: fails honestly when backend credentials are unconfigured or SFU unreachable.
*
* AUDIO RELIABILITY:
* - Uses single-roundtrip /api/rtc/cloudflare/bootstrap in parallel with getUserMedia (~1s join).
* - Waits briefly for ICE candidate gathering before sending offer/answer SDP to Cloudflare SFU.
* - Reads local & remote speaking levels natively from WebRTC getStats()/getSynchronizationSources()
*   with ZERO Web Audio AudioContext wrapping so Android WebView AEC & <audio> playback never break.
* - Supports in-place seat role upgrades/downgrades without dropping remote speakers' voices.
*/
var TRACK_DISCOVERY_POLL_MS = 1100;
var STATS_POLL_MS = 2e3;
var AUDIO_LEVEL_POLL_MS = 220;
var ICE_STALL_WATCHDOG_MS = 6500;
var MAX_RECONNECT_ATTEMPTS = 2;
async function buildAuthHeaders(rtcSessionToken) {
	const headers = { "Content-Type": "application/json" };
	try {
		const idToken = await auth.currentUser?.getIdToken();
		if (idToken) headers.Authorization = `Bearer ${idToken}`;
	} catch {}
	if (rtcSessionToken) headers["X-RTC-Session-Token"] = rtcSessionToken;
	return headers;
}
var CloudflareRtcService = class {
	constructor() {
		this.engineId = "CLOUDFLARE_SFU";
		this.providerSlug = "cloudflare_sfu";
		this.pc = null;
		this.localStream = null;
		this.localTransceivers = [];
		this.rtcSessionToken = null;
		this.cfSessionId = null;
		this.currentRoomId = null;
		this.lastJoinOptions = null;
		this.callbacks = {};
		this.state = "idle";
		this.speakerMuted = false;
		this.micMuted = false;
		this.currentFacing = "user";
		this.subscribedTrackKeys = /* @__PURE__ */ new Set();
		this.midToTrackMeta = /* @__PURE__ */ new Map();
		this.trackIdToUserId = /* @__PURE__ */ new Map();
		this.remoteParticipantsMap = /* @__PURE__ */ new Map();
		this.hiddenAudioElements = /* @__PURE__ */ new Map();
		this.localVideoContainer = null;
		this.remoteVideoContainers = /* @__PURE__ */ new Map();
		this.discoveryTimer = null;
		this.statsTimer = null;
		this.audioLevelTimer = null;
		this.iceWatchdogTimer = null;
		this.reconnectTimer = null;
		this.gestureUnlockAttached = false;
		this.joinGeneration = 0;
		this.reconnectAttempts = 0;
		this.iceTransportPolicy = "all";
		this.clientDiagKey = `cf_${Math.random().toString(36).slice(2, 10)}`;
		this.isLeaving = false;
		this.isNegotiating = false;
		this.zeroOutboundAudioTicks = 0;
		this.localAudioLevel = 0;
		this.lastBytesSentAudio = 0;
		this.lastBytesSentVideo = 0;
		this.lastBytesRecvAudio = 0;
		this.lastBytesRecvVideo = 0;
		this.lastStatsTs = 0;
		this.latestStats = null;
		this.diagnostics = createInitialVoiceDiagnostics("CLOUDFLARE_SFU");
		this.onDiagnosticsCallbacks = /* @__PURE__ */ new Set();
		this.handleUserGestureUnlock = () => {
			if (!this.isLeaving && !this.speakerMuted) this.resumeRemoteAudio();
		};
	}
	emitDiagnostics() {
		const iceState = this.pc?.iceConnectionState || "new";
		this.diagnostics.connectionState = this.state;
		this.diagnostics.iceConnectionState = iceState;
		this.diagnostics.isMicMuted = this.micMuted;
		this.diagnostics.isSpeakerMuted = this.speakerMuted;
		this.diagnostics.isAudioActuallyPublished = this.isDeliveringAudio();
		this.diagnostics.bytesSentAudio = this.lastBytesSentAudio;
		this.diagnostics.bytesRecvAudio = this.lastBytesRecvAudio;
		this.diagnostics.remoteUsersCount = this.remoteParticipantsMap.size;
		let playing = 0;
		this.hiddenAudioElements.forEach((el) => {
			if (el.srcObject && !el.paused && !el.muted) playing += 1;
		});
		this.diagnostics.remotePlayingCount = playing;
		this.diagnostics.updatedAt = Date.now();
		const snap = {
			...this.diagnostics,
			stages: { ...this.diagnostics.stages }
		};
		this.onDiagnosticsCallbacks.forEach((cb) => {
			try {
				cb(snap);
			} catch {}
		});
	}
	setStage(stage, status, detail, errorCode) {
		this.diagnostics.stages[stage] = {
			status,
			...detail ? { detail } : {},
			...errorCode ? { errorCode } : {},
			updatedAt: Date.now()
		};
		if (status === "failed" && errorCode) {
			this.diagnostics.lastErrorCode = errorCode;
			this.diagnostics.lastErrorMessage = detail || errorCode;
		}
		this.emitDiagnostics();
	}
	isDeliveringAudio() {
		if (this.micMuted || !this.localStream || !this.pc) return false;
		if (!(this.pc.iceConnectionState === "connected" || this.pc.iceConnectionState === "completed")) return false;
		return this.localStream.getAudioTracks().some((t) => t.readyState === "live" && t.enabled);
	}
	getDiagnostics() {
		return {
			...this.diagnostics,
			connectionState: this.state,
			iceConnectionState: this.pc?.iceConnectionState || "new",
			isAudioActuallyPublished: this.isDeliveringAudio(),
			stages: { ...this.diagnostics.stages }
		};
	}
	onDiagnosticsChange(cb) {
		this.onDiagnosticsCallbacks.add(cb);
		try {
			cb(this.getDiagnostics());
		} catch {}
		return () => this.onDiagnosticsCallbacks.delete(cb);
	}
	async joinRoom(options, callbacks = {}) {
		this.reconnectAttempts = 0;
		this.iceTransportPolicy = "all";
		return this.joinRoomInternal(options, callbacks, false);
	}
	async joinRoomInternal(options, callbacks = {}, isReconnectAttempt = false) {
		if (typeof RTCPeerConnection === "undefined") {
			const msg = "WebRTC RTCPeerConnection is not supported in this browser/WebView.";
			callbacks.onError?.(msg);
			return {
				success: false,
				error: msg
			};
		}
		const gen = ++this.joinGeneration;
		const previousRoomId = this.currentRoomId;
		const previousUserId = this.lastJoinOptions?.userId;
		if (this.reconnectTimer) {
			clearTimeout(this.reconnectTimer);
			this.reconnectTimer = null;
		}
		this.cleanupLocalResourcesSync();
		if (previousRoomId && previousUserId && previousRoomId !== options.roomId) this.notifyServerLeave(previousRoomId, previousUserId);
		this.isLeaving = false;
		if (!isReconnectAttempt) {
			this.reconnectAttempts = 0;
			this.iceTransportPolicy = "all";
		}
		this.zeroOutboundAudioTicks = 0;
		this.callbacks = callbacks;
		this.lastJoinOptions = { ...options };
		this.currentRoomId = options.roomId;
		this.currentFacing = options.cameraFacing || "user";
		this.diagnostics = createInitialVoiceDiagnostics("CLOUDFLARE_SFU", options.roomId, options.userId, options.role === "audience" ? "audience" : "host");
		this.setStage("sdkInit", "ok", "WebRTC RTCPeerConnection supported");
		this.updateState(isReconnectAttempt ? "reconnecting" : "connecting");
		this.attachGestureUnlockListeners();
		const shouldPublish = options.role !== "audience" && (options.enableAudio || options.enableVideo);
		let preAcquiredStream = null;
		try {
			const [bootstrapResult, mediaStream] = await Promise.all([this.bootstrapSession(options), shouldPublish ? this.acquireLocalMediaStream(options.enableAudio, options.enableVideo, options.mediaStream || null) : Promise.resolve(null)]);
			preAcquiredStream = mediaStream;
			if (gen !== this.joinGeneration || this.isLeaving) {
				this.stopStreamTracks(preAcquiredStream);
				return {
					success: false,
					error: "SUPERSEDED"
				};
			}
			this.rtcSessionToken = bootstrapResult.rtcSessionToken;
			this.cfSessionId = bootstrapResult.sessionId;
			this.setStage("tokenApi", "ok", `CF bootstrap OK (session=${bootstrapResult.sessionId.slice(0, 8)}...)`);
			this.setStage("tokenGeneration", "ok", "Signed room RTC session token active");
			this.setStage("tokenValidation", "ok", "Cloudflare SFU session authorized");
			const iceServers = bootstrapResult.iceServers;
			const hasTurnServer = iceServers.some((s) => {
				return (Array.isArray(s.urls) ? s.urls : [s.urls]).some((u) => typeof u === "string" && /^turns?:/i.test(u));
			});
			const effectivePolicy = this.iceTransportPolicy === "relay" && hasTurnServer ? "relay" : "all";
			const pc = new RTCPeerConnection({
				iceServers,
				bundlePolicy: "max-bundle",
				iceTransportPolicy: effectivePolicy
			});
			this.pc = pc;
			this.attachPeerConnectionHandlers(pc, gen);
			let negotiatedAnyMedia = false;
			if (shouldPublish && preAcquiredStream && preAcquiredStream.getTracks().length > 0) {
				this.localStream = preAcquiredStream;
				preAcquiredStream = null;
				this.micMuted = !options.enableAudio;
				this.renderLocalVideo();
				await this.publishTracksToCloudflare(this.localStream.getTracks(), gen);
				if (gen !== this.joinGeneration || this.isLeaving) return {
					success: false,
					error: "SUPERSEDED"
				};
				negotiatedAnyMedia = true;
				this.armIceWatchdog(pc, gen);
			}
			this.startTrackDiscoveryLoop(gen);
			this.startAudioLevelLoop(gen);
			this.startStatsMonitorLoop(gen);
			if (Array.isArray(bootstrapResult.initialTracks) && bootstrapResult.initialTracks.length > 0) {
				if (bootstrapResult.initialTracks.filter((t) => t.sessionId !== this.cfSessionId).length > 0) negotiatedAnyMedia = true;
				await this.subscribeToTrackList(bootstrapResult.initialTracks, gen);
			} else await this.pollAndSubscribeRemoteTracks(gen);
			if (gen !== this.joinGeneration || this.isLeaving) return {
				success: false,
				error: "SUPERSEDED"
			};
			this.setStage("channelJoin", "ok", `Joined room ${options.roomId} via Cloudflare SFU`);
			const iceAlreadyConnected = pc.iceConnectionState === "connected" || pc.iceConnectionState === "completed";
			if (!negotiatedAnyMedia || iceAlreadyConnected) {
				this.setStage("networkState", "ok", iceAlreadyConnected ? `ICE ${pc.iceConnectionState}` : "Listener standby (waiting for speakers)");
				this.updateState("connected");
			} else {
				this.setStage("networkState", "active", `Establishing WebRTC ICE (${pc.iceConnectionState})...`);
				this.updateState("connecting", `Negotiating media transport (${pc.iceConnectionState})`);
			}
			return { success: true };
		} catch (err) {
			this.stopStreamTracks(preAcquiredStream);
			if (gen !== this.joinGeneration || this.isLeaving) return {
				success: false,
				error: "SUPERSEDED"
			};
			const msg = err?.message || "Cloudflare WebRTC SFU connection failed.";
			this.setStage("channelJoin", "failed", msg, "CLOUDFLARE_SFU_SESSION_FAILED");
			this.reportTelemetry({ connectionFailed: true });
			this.updateState("failed", msg);
			this.callbacks.onError?.(msg);
			this.cleanupLocalResourcesSync();
			return {
				success: false,
				error: msg
			};
		}
	}
	async leaveRoom(_roomId) {
		this.joinGeneration += 1;
		this.isLeaving = true;
		if (this.reconnectTimer) {
			clearTimeout(this.reconnectTimer);
			this.reconnectTimer = null;
		}
		const leavingRoomId = this.currentRoomId;
		const leavingUserId = this.lastJoinOptions?.userId;
		this.detachGestureUnlockListeners();
		this.cleanupLocalResourcesSync();
		this.currentRoomId = null;
		this.rtcSessionToken = null;
		this.cfSessionId = null;
		this.localAudioLevel = 0;
		this.updateState("disconnected");
		if (leavingRoomId && leavingUserId) this.notifyServerLeave(leavingRoomId, leavingUserId);
	}
	async reconnect() {
		if (!this.lastJoinOptions) return false;
		this.updateState("reconnecting");
		buildAuthHeaders().then((headers) => apiFetch(`/api/rtc/rooms/${encodeURIComponent(this.lastJoinOptions.roomId)}/reconnect`, {
			method: "POST",
			headers,
			body: JSON.stringify({ userId: this.lastJoinOptions.userId })
		}).catch(() => {}));
		return (await this.joinRoomInternal(this.lastJoinOptions, this.callbacks, true)).success;
	}
	async simulateDisconnectAndRecover() {
		if (!this.lastJoinOptions) return false;
		this.updateState("reconnecting", "Simulated network drop — initiating automatic SFU recovery...");
		this.cleanupLocalResourcesSync();
		await new Promise((r) => setTimeout(r, 500));
		return this.reconnect();
	}
	async setMicrophoneMuted(muted) {
		this.micMuted = muted;
		if (muted) this.localAudioLevel = 0;
		if (this.localStream) for (const track of this.localStream.getAudioTracks()) track.enabled = !muted;
	}
	async setCameraEnabled(enabled) {
		if (!this.localStream) {
			if (enabled && this.lastJoinOptions && this.lastJoinOptions.role !== "audience") try {
				const stream = await this.acquireLocalMediaStream(this.lastJoinOptions.enableAudio, true);
				if (!stream) return false;
				this.localStream = stream;
				this.renderLocalVideo();
				await this.publishTracksToCloudflare(stream.getTracks(), this.joinGeneration);
				return true;
			} catch (err) {
				this.callbacks.onError?.(err?.message || "Could not enable camera.");
				return false;
			}
			return false;
		}
		const videoTracks = this.localStream.getVideoTracks();
		if (videoTracks.length > 0) {
			for (const track of videoTracks) track.enabled = enabled;
			return true;
		}
		if (enabled && this.pc && this.cfSessionId) try {
			const newVideoTrack = (await navigator.mediaDevices.getUserMedia({ video: { facingMode: this.currentFacing } })).getVideoTracks()[0];
			if (newVideoTrack) {
				this.localStream.addTrack(newVideoTrack);
				await this.publishTracksToCloudflare([newVideoTrack], this.joinGeneration);
				this.renderLocalVideo();
				return true;
			}
		} catch (err) {
			this.callbacks.onError?.(err?.message || "Camera permission denied.");
			return false;
		}
		return false;
	}
	async switchCamera() {
		this.currentFacing = this.currentFacing === "user" ? "environment" : "user";
		if (!this.localStream || !this.pc) return;
		try {
			const nextTrack = (await navigator.mediaDevices.getUserMedia({ video: { facingMode: this.currentFacing } })).getVideoTracks()[0];
			if (!nextTrack) return;
			const oldTrack = this.localStream.getVideoTracks()[0];
			const sender = this.pc.getSenders().find((s) => s.track?.kind === "video");
			if (sender) await sender.replaceTrack(nextTrack);
			if (oldTrack) {
				oldTrack.stop();
				this.localStream.removeTrack(oldTrack);
			}
			this.localStream.addTrack(nextTrack);
			this.renderLocalVideo();
		} catch (err) {
			this.callbacks.onError?.(err?.message || "Failed to switch camera.");
		}
	}
	setSpeakerMuted(muted) {
		this.speakerMuted = muted;
		for (const audioEl of this.hiddenAudioElements.values()) {
			audioEl.muted = muted;
			if (!muted) audioEl.play().catch(() => {});
		}
	}
	resumeRemoteAudio() {
		for (const audioEl of this.hiddenAudioElements.values()) {
			audioEl.muted = this.speakerMuted;
			audioEl.volume = 1;
			if (!this.speakerMuted && audioEl.paused) audioEl.play().catch(() => {});
		}
	}
	/**
	* Switches between seated speaker ('host'/'speaker') and listener ('audience').
	* Uses in-place role upgrade/downgrade on the existing connected PeerConnection whenever possible
	* so remote speakers' voices NEVER drop or glitch when a user steps onto or off a seat!
	*/
	async switchRole(role, media) {
		if (!this.lastJoinOptions) return false;
		const enableAudio = media?.enableAudio ?? role !== "audience";
		const enableVideo = media?.enableVideo ?? false;
		const nextOptions = {
			...this.lastJoinOptions,
			role,
			enableAudio,
			enableVideo
		};
		if (!this.isLeaving && Boolean(this.pc) && Boolean(this.cfSessionId) && Boolean(this.rtcSessionToken) && this.pc.connectionState !== "closed" && this.pc.connectionState !== "failed" && this.pc.iceConnectionState !== "failed" && this.pc.iceConnectionState !== "closed") {
			const gen = this.joinGeneration;
			let acquiredStream = null;
			try {
				if (role === "audience") {
					this.lastJoinOptions = nextOptions;
					this.stopLocalSendingTracks();
					const roleResp = await apiFetch(`/api/rtc/cloudflare/sessions/${encodeURIComponent(this.cfSessionId)}/role`, {
						method: "POST",
						headers: await buildAuthHeaders(this.rtcSessionToken),
						body: JSON.stringify({
							role: "audience",
							rtcSessionToken: this.rtcSessionToken
						})
					});
					if (gen !== this.joinGeneration || this.isLeaving) return false;
					if (roleResp.ok) {
						const roleData = await roleResp.json().catch(() => ({}));
						if (roleData.rtcSessionToken) this.rtcSessionToken = roleData.rtcSessionToken;
						return true;
					}
				} else {
					const [roleResp, stream] = await Promise.all([apiFetch(`/api/rtc/cloudflare/sessions/${encodeURIComponent(this.cfSessionId)}/role`, {
						method: "POST",
						headers: await buildAuthHeaders(this.rtcSessionToken),
						body: JSON.stringify({
							role,
							rtcSessionToken: this.rtcSessionToken
						})
					}), this.acquireLocalMediaStream(enableAudio, enableVideo, null)]);
					acquiredStream = stream;
					if (gen !== this.joinGeneration || this.isLeaving) {
						this.stopStreamTracks(acquiredStream);
						return false;
					}
					if (roleResp.ok) {
						const roleData = await roleResp.json().catch(() => ({}));
						if (roleData.rtcSessionToken) this.rtcSessionToken = roleData.rtcSessionToken;
						this.lastJoinOptions = nextOptions;
						if (!acquiredStream || acquiredStream.getTracks().length === 0) return false;
						this.stopLocalSendingTracks();
						this.localStream = acquiredStream;
						acquiredStream = null;
						this.micMuted = !enableAudio;
						this.renderLocalVideo();
						await this.publishTracksToCloudflare(this.localStream.getTracks(), gen);
						if (gen !== this.joinGeneration || this.isLeaving) return false;
						if (this.pc) this.armIceWatchdog(this.pc, gen);
						return true;
					}
					if (acquiredStream) {
						nextOptions.mediaStream = acquiredStream;
						acquiredStream = null;
					}
				}
			} catch (err) {
				if (acquiredStream) nextOptions.mediaStream = acquiredStream;
				console.warn("[Cloudflare SFU] In-place role switch falling back to clean rejoin:", err);
			}
		}
		return (await this.joinRoom(nextOptions, this.callbacks)).success;
	}
	attachLocalVideo(container) {
		this.localVideoContainer = container;
		this.renderLocalVideo();
	}
	attachRemoteVideo(userId, container) {
		if (container) this.remoteVideoContainers.set(userId, container);
		else this.remoteVideoContainers.delete(userId);
		this.renderRemoteVideoForUser(userId);
	}
	getLocalStream() {
		return this.localStream;
	}
	/**
	* Real-time local microphone energy (0..100) sourced directly from WebRTC native stats.
	* CRITICAL: Returns 0 unless WebRTC ICE is ACTUALLY connected and local audio is live & unmuted,
	* so speaking waves NEVER falsely animate when voice is not being delivered!
	*/
	getLocalAudioLevel() {
		if (!this.isDeliveringAudio()) return 0;
		return this.localAudioLevel;
	}
	getRemoteParticipants() {
		return Array.from(this.remoteParticipantsMap.values());
	}
	getConnectionState() {
		return this.state;
	}
	getCurrentRoomId() {
		return this.currentRoomId;
	}
	getLatestNetworkStats() {
		return this.latestStats;
	}
	async bootstrapSession(options) {
		const defaultIceServers = [
			{ urls: "stun:stun.cloudflare.com:3478" },
			{ urls: "stun:stun.l.google.com:19302" },
			{ urls: "stun:stun1.l.google.com:19302" }
		];
		const headers = await buildAuthHeaders();
		const bootResp = await apiFetch("/api/rtc/cloudflare/bootstrap", {
			method: "POST",
			headers,
			body: JSON.stringify({
				roomId: options.roomId,
				userId: options.userId,
				userName: options.userName || options.userId,
				role: options.role,
				roomKind: options.roomKind || "party"
			})
		});
		if (bootResp.ok) {
			const bootData = await bootResp.json().catch(() => ({}));
			if (bootData.success && bootData.rtcSessionToken && bootData.sessionId) return {
				rtcSessionToken: bootData.rtcSessionToken,
				sessionId: String(bootData.sessionId),
				iceServers: Array.isArray(bootData.iceServers) && bootData.iceServers.length > 0 ? bootData.iceServers : defaultIceServers,
				initialTracks: Array.isArray(bootData.tracks) ? bootData.tracks : []
			};
			throw new Error(bootData.error || "Failed to bootstrap Cloudflare Realtime SFU session.");
		}
		if (bootResp.status !== 404) {
			const errData = await bootResp.json().catch(() => ({}));
			throw new Error(errData?.error || `Cloudflare SFU bootstrap failed (HTTP ${bootResp.status}).`);
		}
		await apiFetch(`/api/rtc/rooms/${encodeURIComponent(options.roomId)}/join`, {
			method: "POST",
			headers,
			body: JSON.stringify({
				userId: options.userId,
				roomKind: options.roomKind || "party"
			})
		}).catch(() => {});
		const tokenResp = await apiFetch(`/api/rtc/rooms/${encodeURIComponent(options.roomId)}/token`, {
			method: "POST",
			headers,
			body: JSON.stringify({
				userId: options.userId,
				role: options.role
			})
		});
		const tokenData = await tokenResp.json().catch(() => ({}));
		if (!tokenResp.ok || !tokenData.success || !tokenData.rtcSessionToken) throw new Error(tokenData.error || "Failed to obtain Cloudflare SFU room authorization token.");
		const sessionResp = await apiFetch("/api/rtc/cloudflare/sessions", {
			method: "POST",
			headers: await buildAuthHeaders(tokenData.rtcSessionToken),
			body: JSON.stringify({
				userName: options.userName || options.userId,
				rtcSessionToken: tokenData.rtcSessionToken
			})
		});
		const sessionData = await sessionResp.json().catch(() => ({}));
		if (!sessionResp.ok || !sessionData.success || !sessionData.sessionId) throw new Error(sessionData.error || "Failed to establish Cloudflare Realtime SFU session.");
		return {
			rtcSessionToken: tokenData.rtcSessionToken,
			sessionId: String(sessionData.sessionId),
			iceServers: Array.isArray(tokenData.iceServers) && tokenData.iceServers.length > 0 ? tokenData.iceServers : defaultIceServers,
			initialTracks: []
		};
	}
	async notifyServerLeave(roomId, userId) {
		try {
			const headers = await buildAuthHeaders();
			await apiFetch(`/api/rtc/rooms/${encodeURIComponent(roomId)}/leave`, {
				method: "POST",
				headers,
				body: JSON.stringify({ userId }),
				keepalive: true
			});
		} catch {}
	}
	attachGestureUnlockListeners() {
		if (this.gestureUnlockAttached || typeof document === "undefined") return;
		this.gestureUnlockAttached = true;
		document.addEventListener("pointerdown", this.handleUserGestureUnlock, { passive: true });
		document.addEventListener("touchstart", this.handleUserGestureUnlock, { passive: true });
		document.addEventListener("click", this.handleUserGestureUnlock, { passive: true });
	}
	detachGestureUnlockListeners() {
		if (!this.gestureUnlockAttached || typeof document === "undefined") return;
		this.gestureUnlockAttached = false;
		document.removeEventListener("pointerdown", this.handleUserGestureUnlock);
		document.removeEventListener("touchstart", this.handleUserGestureUnlock);
		document.removeEventListener("click", this.handleUserGestureUnlock);
	}
	armIceWatchdog(pc, gen) {
		if (this.iceWatchdogTimer) {
			clearTimeout(this.iceWatchdogTimer);
			this.iceWatchdogTimer = null;
		}
		this.iceWatchdogTimer = setTimeout(() => {
			this.iceWatchdogTimer = null;
			if (gen !== this.joinGeneration || this.isLeaving || this.pc !== pc) return;
			const ice = pc.iceConnectionState;
			if (ice !== "connected" && ice !== "completed") {
				console.warn(`[Cloudflare SFU] ICE stalled in state "${ice}" after ${ICE_STALL_WATCHDOG_MS}ms; auto-recovering.`);
				this.scheduleAutoReconnect(`ICE handshake stalled (${ice})`);
			}
		}, ICE_STALL_WATCHDOG_MS);
	}
	attachPeerConnectionHandlers(pc, gen) {
		pc.oniceconnectionstatechange = () => {
			if (gen !== this.joinGeneration || this.isLeaving || this.pc !== pc) return;
			const iceState = pc.iceConnectionState;
			if (iceState === "connected" || iceState === "completed") {
				if (this.iceWatchdogTimer) {
					clearTimeout(this.iceWatchdogTimer);
					this.iceWatchdogTimer = null;
				}
				this.reconnectAttempts = 0;
				this.zeroOutboundAudioTicks = 0;
				this.setStage("networkState", "ok", `ICE ${iceState} (${this.iceTransportPolicy})`);
				this.updateState("connected");
				this.resumeRemoteAudio();
				this.pollAndSubscribeRemoteTracks(gen);
			} else if (iceState === "failed") {
				this.setStage("networkState", "failed", `ICE connection failed (${this.iceTransportPolicy})`, "CLOUDFLARE_SFU_ICE_FAILED");
				this.scheduleAutoReconnect("ICE connection failed");
			} else if (iceState === "checking") this.setStage("networkState", "active", `ICE checking (${this.iceTransportPolicy})`);
			else if (iceState === "disconnected") setTimeout(() => {
				if (gen === this.joinGeneration && !this.isLeaving && this.pc === pc && (pc.iceConnectionState === "disconnected" || pc.iceConnectionState === "failed")) this.scheduleAutoReconnect(`ICE connection ${pc.iceConnectionState}`);
			}, 2500);
		};
		pc.onconnectionstatechange = () => {
			if (gen !== this.joinGeneration || this.isLeaving || this.pc !== pc) return;
			if (pc.connectionState === "connected") {
				if (this.iceWatchdogTimer) {
					clearTimeout(this.iceWatchdogTimer);
					this.iceWatchdogTimer = null;
				}
				this.reconnectAttempts = 0;
				this.updateState("connected");
				this.resumeRemoteAudio();
			} else if (pc.connectionState === "failed") this.scheduleAutoReconnect("PeerConnection failed");
		};
		pc.ontrack = (event) => {
			if (gen !== this.joinGeneration || this.isLeaving || this.pc !== pc) return;
			const mid = event.transceiver?.mid || "";
			const meta = this.midToTrackMeta.get(mid);
			const userId = meta?.userId || `cf_remote_${mid || event.track.id}`;
			this.trackIdToUserId.set(event.track.id, userId);
			const existing = this.remoteParticipantsMap.get(userId) || {
				userId,
				userName: meta?.userName || userId,
				role: meta?.role || "speaker",
				hasAudio: false,
				hasVideo: false,
				audioStream: null,
				videoStream: null
			};
			if (event.track.kind === "audio") {
				const audioStream = new MediaStream([event.track]);
				existing.hasAudio = true;
				existing.audioStream = audioStream;
				this.playRemoteAudio(userId, audioStream);
				event.track.onunmute = () => {
					if (gen === this.joinGeneration && !this.isLeaving && this.pc === pc) this.playRemoteAudio(userId, audioStream);
				};
			} else if (event.track.kind === "video") {
				const videoStream = event.streams?.[0] || new MediaStream([event.track]);
				existing.hasVideo = true;
				existing.videoStream = videoStream;
			}
			event.track.onended = () => {
				this.trackIdToUserId.delete(event.track.id);
				if (event.track.kind === "audio") existing.hasAudio = false;
				if (event.track.kind === "video") existing.hasVideo = false;
				if (!existing.hasAudio && !existing.hasVideo) {
					this.remoteParticipantsMap.delete(userId);
					this.removeRemoteAudio(userId);
				}
				this.emitRemoteParticipants();
			};
			this.remoteParticipantsMap.set(userId, existing);
			this.renderRemoteVideoForUser(userId);
			this.emitRemoteParticipants();
		};
	}
	async acquireLocalMediaStream(enableAudio, enableVideo, providedStream) {
		if (providedStream) {
			const usableTracks = providedStream.getTracks().filter((t) => {
				if (t.readyState !== "live") return false;
				if (t.kind === "video" && !enableVideo) return false;
				if (t.kind === "audio" && !enableAudio) return false;
				return true;
			});
			if (usableTracks.length > 0) return new MediaStream(usableTracks);
		}
		if (!navigator.mediaDevices?.getUserMedia) {
			console.warn("[Cloudflare SFU] getUserMedia unavailable; staying connected in listen-only mode.");
			this.micMuted = true;
			return null;
		}
		try {
			const nativePerms = await ensureNativeMediaPermissions({
				audio: enableAudio,
				video: enableVideo
			});
			if (enableAudio && !nativePerms.microphone) {
				console.warn("[Cloudflare SFU] Native Android microphone permission denied; listen-only mode.");
				this.setStage("micPermission", "failed", "Android RECORD_AUDIO permission denied", "AUDIO_DEVICE_PERMISSION_DENIED");
				this.micMuted = true;
				return null;
			}
			if (enableAudio) this.setStage("micPermission", "ok", "Microphone permission granted");
		} catch {}
		const constraints = {
			audio: enableAudio ? {
				echoCancellation: true,
				noiseSuppression: true,
				autoGainControl: true
			} : false,
			video: enableVideo ? {
				facingMode: this.currentFacing,
				width: { ideal: 640 },
				height: { ideal: 480 },
				frameRate: { ideal: 24 }
			} : false
		};
		try {
			const captured = await navigator.mediaDevices.getUserMedia(constraints);
			if (enableAudio && captured.getAudioTracks().length > 0) {
				this.setStage("micPermission", "ok", "Microphone permission granted");
				this.setStage("micCapture", "ok", "Microphone audio stream active");
				this.setStage("localAudioTrack", "ok", "Local audio track ready");
			}
			return captured;
		} catch (mediaErr) {
			const errName = String(mediaErr?.name || "");
			const errMsg = String(mediaErr?.message || "");
			if (errName === "NotAllowedError" || errName === "PermissionDeniedError" || errName === "NotFoundError" || errName === "DevicesNotFoundError" || errName === "NotReadableError" || errName === "SecurityError" || errMsg.toLowerCase().includes("permission") || errMsg.toLowerCase().includes("not found")) {
				const isPerm = errName === "NotAllowedError" || errName === "PermissionDeniedError" || errMsg.toLowerCase().includes("permission");
				const errCode = isPerm ? "AUDIO_DEVICE_PERMISSION_DENIED" : "LOCAL_AUDIO_TRACK_FAILED";
				if (isPerm) this.setStage("micPermission", "failed", errName || errMsg, "AUDIO_DEVICE_PERMISSION_DENIED");
				this.setStage("micCapture", "failed", errName || errMsg, errCode);
				this.setStage("localAudioTrack", "failed", errName || errMsg, errCode);
				console.warn("[Cloudflare SFU] Local mic/camera unavailable or denied; continuing connected in listen-only mode:", errName || errMsg);
				this.micMuted = true;
				return null;
			}
			if (enableAudio && !enableVideo) try {
				const fallback = await navigator.mediaDevices.getUserMedia({
					audio: true,
					video: false
				});
				if (fallback.getAudioTracks().length > 0) {
					this.setStage("micPermission", "ok", "Microphone permission granted");
					this.setStage("micCapture", "ok", "Microphone audio active (minimal constraints)");
					this.setStage("localAudioTrack", "ok", "Local audio track ready");
				}
				return fallback;
			} catch (fallbackErr) {
				this.setStage("localAudioTrack", "failed", fallbackErr?.message || "Mic unavailable", "LOCAL_AUDIO_TRACK_FAILED");
				this.micMuted = true;
				return null;
			}
			throw mediaErr;
		}
	}
	async publishTracksToCloudflare(tracks, gen) {
		if (gen !== this.joinGeneration || this.isLeaving || !this.pc || !this.cfSessionId || !this.rtcSessionToken || tracks.length === 0) return;
		while (this.isNegotiating) {
			if (gen !== this.joinGeneration || this.isLeaving) return;
			await new Promise((r) => setTimeout(r, 60));
		}
		if (gen !== this.joinGeneration || this.isLeaving || !this.pc) return;
		this.isNegotiating = true;
		try {
			const pc = this.pc;
			if (pc.signalingState !== "stable") throw new Error(`PeerConnection not stable for publish (${pc.signalingState}).`);
			const transceivers = [];
			for (const track of tracks) {
				const transceiver = pc.addTransceiver(track, { direction: "sendonly" });
				this.localTransceivers.push(transceiver);
				const kind = track.kind === "video" ? "video" : "audio";
				const trackName = `${this.lastJoinOptions?.userId || "user"}_${kind}_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
				transceivers.push({
					transceiver,
					trackName,
					kind
				});
			}
			const offer = await pc.createOffer();
			if (gen !== this.joinGeneration || this.isLeaving || this.pc !== pc) return;
			await pc.setLocalDescription(offer);
			if (gen !== this.joinGeneration || this.isLeaving || this.pc !== pc) return;
			const trackDescriptors = transceivers.filter(({ transceiver }) => Boolean(transceiver.mid)).map(({ transceiver, trackName, kind }) => ({
				location: "local",
				mid: transceiver.mid,
				trackName,
				kind
			}));
			if (trackDescriptors.length === 0) throw new Error("Failed to assign WebRTC media mid for local audio track.");
			const localSdp = pc.localDescription?.sdp || offer.sdp;
			const resp = await apiFetch(`/api/rtc/cloudflare/sessions/${encodeURIComponent(this.cfSessionId)}/tracks`, {
				method: "POST",
				headers: await buildAuthHeaders(this.rtcSessionToken),
				body: JSON.stringify({
					rtcSessionToken: this.rtcSessionToken,
					sessionDescription: {
						type: offer.type,
						sdp: localSdp
					},
					tracks: trackDescriptors
				})
			});
			if (gen !== this.joinGeneration || this.isLeaving || this.pc !== pc) return;
			const data = await resp.json().catch(() => ({}));
			if (!resp.ok || !data.success || !data.sessionDescription) {
				await pc.setLocalDescription({ type: "rollback" }).catch(() => {});
				const errMsg = data.error || "Cloudflare SFU rejected local media track publish.";
				this.setStage("audioPublish", "failed", errMsg, "AUDIO_PUBLISH_FAILED");
				throw new Error(errMsg);
			}
			await pc.setRemoteDescription(new RTCSessionDescription(data.sessionDescription));
			for (const track of tracks) if (track.kind === "audio") track.enabled = !this.micMuted;
			this.setStage("audioPublish", "ok", `Published ${trackDescriptors.length} track(s) to Cloudflare SFU`);
		} finally {
			this.isNegotiating = false;
		}
	}
	async pullRemoteTrackGroup(tracksToPull, gen) {
		if (gen !== this.joinGeneration || this.isLeaving || !this.pc || !this.cfSessionId || !this.rtcSessionToken || tracksToPull.length === 0) return false;
		const pc = this.pc;
		if (pc.signalingState !== "stable") return false;
		const pullResp = await apiFetch(`/api/rtc/cloudflare/sessions/${encodeURIComponent(this.cfSessionId)}/tracks`, {
			method: "POST",
			headers: await buildAuthHeaders(this.rtcSessionToken),
			body: JSON.stringify({
				rtcSessionToken: this.rtcSessionToken,
				tracks: tracksToPull.map((t) => ({
					location: "remote",
					sessionId: t.sessionId,
					trackName: t.trackName
				}))
			})
		});
		if (gen !== this.joinGeneration || this.isLeaving || this.pc !== pc) return false;
		const pullData = await pullResp.json().catch(() => ({}));
		if (!pullResp.ok || !pullData.success) return false;
		const pendingSubscribedKeys = [];
		if (Array.isArray(pullData.tracks)) pullData.tracks.forEach((returned, index) => {
			const meta = tracksToPull[index];
			if (!meta || returned?.errorCode) return;
			const midStr = returned?.mid !== void 0 && returned?.mid !== null ? String(returned.mid).trim() : "";
			if (!midStr) return;
			pendingSubscribedKeys.push(`${meta.sessionId}:${meta.trackName}`);
			this.midToTrackMeta.set(midStr, meta);
		});
		if (pendingSubscribedKeys.length === 0) return false;
		if (pullData.requiresImmediateRenegotiation && pullData.sessionDescription) {
			let appliedRemoteOffer = false;
			try {
				await pc.setRemoteDescription(new RTCSessionDescription(pullData.sessionDescription));
				appliedRemoteOffer = true;
				if (gen !== this.joinGeneration || this.isLeaving || this.pc !== pc) return false;
				const answer = await pc.createAnswer();
				await pc.setLocalDescription(answer);
				if (gen !== this.joinGeneration || this.isLeaving || this.pc !== pc) return false;
				const answerSdp = pc.localDescription?.sdp || answer.sdp;
				if (!(await apiFetch(`/api/rtc/cloudflare/sessions/${encodeURIComponent(this.cfSessionId)}/renegotiate`, {
					method: "PUT",
					headers: await buildAuthHeaders(this.rtcSessionToken),
					body: JSON.stringify({
						rtcSessionToken: this.rtcSessionToken,
						sessionDescription: {
							type: answer.type,
							sdp: answerSdp
						}
					})
				})).ok) return false;
				this.armIceWatchdog(pc, gen);
			} catch (err) {
				if (appliedRemoteOffer && this.pc === pc && pc.signalingState !== "stable") await pc.setLocalDescription({ type: "rollback" }).catch(() => {});
				console.warn("[Cloudflare SFU] Remote track renegotiation retryable error:", err);
				return false;
			}
		}
		for (const key of pendingSubscribedKeys) this.subscribedTrackKeys.add(key);
		this.resumeRemoteAudio();
		setTimeout(() => {
			if (gen === this.joinGeneration && !this.isLeaving) this.resumeRemoteAudio();
		}, 350);
		return true;
	}
	async subscribeToTrackList(allTracks, gen) {
		if (gen !== this.joinGeneration || this.isLeaving || !this.pc || !this.cfSessionId || this.isNegotiating || this.pc.signalingState !== "stable") return;
		const liveTrackKeySet = new Set(allTracks.map((t) => `${t.sessionId}:${t.trackName}`));
		const liveRemoteUserIds = new Set(allTracks.filter((t) => t.sessionId !== this.cfSessionId).map((t) => t.userId));
		for (const subKey of Array.from(this.subscribedTrackKeys)) if (!liveTrackKeySet.has(subKey)) this.subscribedTrackKeys.delete(subKey);
		let removedAnyParticipant = false;
		for (const remoteUid of Array.from(this.remoteParticipantsMap.keys())) if (!remoteUid.startsWith("cf_remote_") && !liveRemoteUserIds.has(remoteUid)) {
			this.remoteParticipantsMap.delete(remoteUid);
			this.removeRemoteAudio(remoteUid);
			removedAnyParticipant = true;
		}
		if (removedAnyParticipant) this.emitRemoteParticipants();
		const newRemoteTracks = allTracks.filter((t) => {
			if (t.sessionId === this.cfSessionId) return false;
			if (t.userId && this.lastJoinOptions?.userId && t.userId === this.lastJoinOptions.userId) return false;
			const key = `${t.sessionId}:${t.trackName}`;
			return !this.subscribedTrackKeys.has(key);
		});
		if (newRemoteTracks.length === 0) return;
		this.isNegotiating = true;
		try {
			if (!await this.pullRemoteTrackGroup(newRemoteTracks, gen) && newRemoteTracks.length > 1) for (const singleTrack of newRemoteTracks) {
				if (gen !== this.joinGeneration || this.isLeaving || !this.pc || this.pc.signalingState !== "stable") break;
				try {
					await this.pullRemoteTrackGroup([singleTrack], gen);
				} catch {}
			}
		} finally {
			this.isNegotiating = false;
		}
	}
	async pollAndSubscribeRemoteTracks(gen) {
		if (gen !== this.joinGeneration || this.isLeaving || !this.pc || !this.cfSessionId || !this.rtcSessionToken || !this.currentRoomId || this.isNegotiating || this.pc.signalingState !== "stable") return;
		try {
			const resp = await apiFetch(`/api/rtc/rooms/${encodeURIComponent(this.currentRoomId)}/cloudflare-tracks?rtcSessionToken=${encodeURIComponent(this.rtcSessionToken)}`, {
				method: "GET",
				headers: await buildAuthHeaders(this.rtcSessionToken)
			});
			if (gen !== this.joinGeneration || this.isLeaving || !resp.ok) return;
			const data = await resp.json().catch(() => ({}));
			const allTracks = Array.isArray(data.tracks) ? data.tracks : [];
			await this.subscribeToTrackList(allTracks, gen);
		} catch {}
	}
	startTrackDiscoveryLoop(gen) {
		if (this.discoveryTimer) clearInterval(this.discoveryTimer);
		this.discoveryTimer = setInterval(() => {
			if (gen !== this.joinGeneration || this.isLeaving) return;
			this.pollAndSubscribeRemoteTracks(gen);
		}, TRACK_DISCOVERY_POLL_MS);
	}
	/**
	* Reads native WebRTC local & remote audio levels WITHOUT creating any AudioContext!
	* Works cleanly on Android Capacitor WebView + Chrome + Safari with zero AEC interference.
	*/
	startAudioLevelLoop(gen) {
		if (this.audioLevelTimer) clearInterval(this.audioLevelTimer);
		this.audioLevelTimer = setInterval(() => {
			if (gen !== this.joinGeneration || this.isLeaving || !this.pc) return;
			this.sampleNativeAudioLevels(gen);
		}, AUDIO_LEVEL_POLL_MS);
	}
	async sampleNativeAudioLevels(gen) {
		const pc = this.pc;
		if (!pc || gen !== this.joinGeneration || this.isLeaving) return;
		const reportedRemoteUsers = /* @__PURE__ */ new Set();
		if (this.callbacks.onRemoteAudioLevel && typeof pc.getReceivers === "function") try {
			for (const receiver of pc.getReceivers()) {
				if (receiver.track?.kind !== "audio") continue;
				const userId = this.trackIdToUserId.get(receiver.track.id);
				if (!userId) continue;
				if (typeof receiver.getSynchronizationSources === "function") {
					const sources = receiver.getSynchronizationSources();
					if (sources && sources.length > 0 && typeof sources[0].audioLevel === "number") {
						const level = Math.min(100, Math.round(sources[0].audioLevel * 220));
						reportedRemoteUsers.add(userId);
						this.callbacks.onRemoteAudioLevel(userId, level);
					}
				}
			}
		} catch {}
		try {
			const report = await pc.getStats();
			if (gen !== this.joinGeneration || this.isLeaving || this.pc !== pc) return;
			let localLevelFound = false;
			report.forEach((stat) => {
				if (stat.type === "media-source" && stat.kind === "audio") {
					if (typeof stat.audioLevel === "number") {
						this.localAudioLevel = this.micMuted ? 0 : Math.min(100, Math.round(stat.audioLevel * 240));
						localLevelFound = true;
					}
				} else if (stat.type === "inbound-rtp" && stat.kind === "audio" && this.callbacks.onRemoteAudioLevel && typeof stat.audioLevel === "number") {
					const mid = stat.mid !== void 0 ? String(stat.mid) : "";
					const uid = (mid ? this.midToTrackMeta.get(mid) : void 0)?.userId || (stat.trackIdentifier ? this.trackIdToUserId.get(stat.trackIdentifier) : void 0);
					if (uid && !reportedRemoteUsers.has(uid)) {
						const level = Math.min(100, Math.round(stat.audioLevel * 220));
						reportedRemoteUsers.add(uid);
						this.callbacks.onRemoteAudioLevel(uid, level);
					}
				}
			});
			if (!localLevelFound && this.micMuted) this.localAudioLevel = 0;
		} catch {}
	}
	startStatsMonitorLoop(gen) {
		if (this.statsTimer) clearInterval(this.statsTimer);
		this.lastStatsTs = Date.now();
		this.statsTimer = setInterval(() => {
			if (gen !== this.joinGeneration || this.isLeaving) return;
			this.collectWebRtcStats(gen);
		}, STATS_POLL_MS);
	}
	async collectWebRtcStats(gen) {
		const pc = this.pc;
		if (!pc || gen !== this.joinGeneration || this.isLeaving) return;
		try {
			const report = await pc.getStats();
			if (gen !== this.joinGeneration || this.isLeaving || this.pc !== pc) return;
			let rttMs = null;
			let jitterMs = null;
			let packetsLost = 0;
			let packetsTotal = 0;
			let bytesSentAudio = 0;
			let bytesSentVideo = 0;
			let bytesRecvAudio = 0;
			let bytesRecvVideo = 0;
			report.forEach((stat) => {
				if (stat.type === "candidate-pair" && stat.state === "succeeded" && typeof stat.currentRoundTripTime === "number") rttMs = Math.round(stat.currentRoundTripTime * 1e3);
				if (stat.type === "inbound-rtp") {
					if (typeof stat.jitter === "number") jitterMs = Math.round(stat.jitter * 1e3);
					if (typeof stat.packetsLost === "number") packetsLost += Math.max(0, stat.packetsLost);
					if (typeof stat.packetsReceived === "number") packetsTotal += Math.max(0, stat.packetsReceived);
					if (stat.kind === "audio" && typeof stat.bytesReceived === "number") bytesRecvAudio += stat.bytesReceived;
					if (stat.kind === "video" && typeof stat.bytesReceived === "number") bytesRecvVideo += stat.bytesReceived;
				}
				if (stat.type === "outbound-rtp") {
					if (stat.kind === "audio" && typeof stat.bytesSent === "number") bytesSentAudio += stat.bytesSent;
					if (stat.kind === "video" && typeof stat.bytesSent === "number") bytesSentVideo += stat.bytesSent;
				}
			});
			if (this.lastJoinOptions?.role !== "audience" && !this.micMuted && Boolean(this.localStream?.getAudioTracks().some((t) => t.readyState === "live" && t.enabled)) && (pc.iceConnectionState === "connected" || pc.iceConnectionState === "completed")) {
				if (bytesSentAudio <= this.lastBytesSentAudio && bytesSentAudio === 0) {
					this.zeroOutboundAudioTicks += 1;
					if (this.zeroOutboundAudioTicks >= 4) {
						this.zeroOutboundAudioTicks = 0;
						console.warn("[Cloudflare SFU] Outbound audio sent 0 bytes for 8s — auto-reconnecting speaker session.");
						this.scheduleAutoReconnect("Outbound audio stalled");
					}
				} else this.zeroOutboundAudioTicks = 0;
			}
			const now = Date.now();
			const elapsedSec = Math.max(.5, (now - this.lastStatsTs) / 1e3);
			const audioBitrateKbps = Math.round((Math.max(0, bytesSentAudio - this.lastBytesSentAudio) + Math.max(0, bytesRecvAudio - this.lastBytesRecvAudio)) * 8 / 1e3 / elapsedSec);
			const videoBitrateKbps = Math.round((Math.max(0, bytesSentVideo - this.lastBytesSentVideo) + Math.max(0, bytesRecvVideo - this.lastBytesRecvVideo)) * 8 / 1e3 / elapsedSec);
			this.lastBytesSentAudio = bytesSentAudio;
			this.lastBytesSentVideo = bytesSentVideo;
			this.lastBytesRecvAudio = bytesRecvAudio;
			this.lastBytesRecvVideo = bytesRecvVideo;
			this.lastStatsTs = now;
			const totalExpected = packetsTotal + packetsLost;
			const packetLossPercent = totalExpected > 0 ? Number((packetsLost / totalExpected * 100).toFixed(2)) : 0;
			let qualityScore = 5;
			if (rttMs !== null && rttMs > 450 || packetLossPercent > 8) qualityScore = 1;
			else if (rttMs !== null && rttMs > 280 || packetLossPercent > 4) qualityScore = 2;
			else if (rttMs !== null && rttMs > 160 || packetLossPercent > 2) qualityScore = 3;
			else if (rttMs !== null && rttMs > 85 || packetLossPercent > .5) qualityScore = 4;
			const stats = {
				engine: "CLOUDFLARE_SFU",
				connectionState: pc.connectionState || this.state,
				iceConnectionState: pc.iceConnectionState,
				rttMs,
				packetLossPercent,
				jitterMs,
				audioBitrateKbps,
				videoBitrateKbps,
				qualityScore,
				timestamp: now
			};
			this.latestStats = stats;
			this.callbacks.onNetworkQuality?.(stats);
			this.reportTelemetry({
				qualityScore,
				rttMs,
				iceConnectionState: pc.iceConnectionState,
				connectionState: pc.connectionState || this.state,
				iceTransportPolicy: this.iceTransportPolicy,
				audioBitrateKbps,
				bytesSentAudio,
				bytesRecvAudio,
				hasLocalAudio: Boolean(this.localStream?.getAudioTracks().some((t) => t.readyState === "live")),
				remoteCount: this.remoteParticipantsMap.size,
				clientKey: this.lastJoinOptions?.userId || this.clientDiagKey
			});
		} catch {}
	}
	reportTelemetry(payload) {
		if (!this.currentRoomId) return;
		const roomId = this.currentRoomId;
		buildAuthHeaders().then((headers) => apiFetch(`/api/rtc/rooms/${encodeURIComponent(roomId)}/telemetry`, {
			method: "POST",
			headers,
			body: JSON.stringify({
				engine: "CLOUDFLARE_SFU",
				...payload
			})
		}).catch(() => {}));
	}
	scheduleAutoReconnect(reason) {
		if (this.isLeaving || !this.lastJoinOptions) return;
		if (this.reconnectTimer) return;
		if (this.reconnectAttempts >= MAX_RECONNECT_ATTEMPTS) {
			this.cleanupLocalResourcesSync();
			this.reportTelemetry({
				connectionFailed: true,
				iceConnectionState: "failed",
				connectionState: "failed",
				iceTransportPolicy: this.iceTransportPolicy,
				clientKey: this.lastJoinOptions?.userId || this.clientDiagKey
			});
			this.updateState("failed", `Reconnect failed after ${MAX_RECONNECT_ATTEMPTS} attempts (${reason}).`);
			this.callbacks.onError?.(`Cloudflare SFU disconnected: ${reason}`);
			return;
		}
		this.reconnectAttempts += 1;
		if (this.reconnectAttempts >= 1) this.iceTransportPolicy = "relay";
		const delayMs = Math.min(2500, 600 * this.reconnectAttempts);
		this.updateState("reconnecting", `Reconnecting (${this.reconnectAttempts}/${MAX_RECONNECT_ATTEMPTS}, ${this.iceTransportPolicy}): ${reason}`);
		this.reconnectTimer = setTimeout(() => {
			this.reconnectTimer = null;
			if (!this.isLeaving) this.reconnect();
		}, delayMs);
	}
	playRemoteAudio(userId, stream) {
		let audioEl = this.hiddenAudioElements.get(userId);
		if (!audioEl && typeof document !== "undefined") {
			audioEl = document.createElement("audio");
			audioEl.autoplay = true;
			audioEl.playsInline = true;
			audioEl.setAttribute("playsinline", "true");
			audioEl.setAttribute("webkit-playsinline", "true");
			audioEl.style.position = "fixed";
			audioEl.style.width = "1px";
			audioEl.style.height = "1px";
			audioEl.style.opacity = "0.001";
			audioEl.style.pointerEvents = "none";
			audioEl.style.left = "0px";
			audioEl.style.top = "0px";
			document.body.appendChild(audioEl);
			this.hiddenAudioElements.set(userId, audioEl);
		}
		if (audioEl) {
			if (audioEl.srcObject !== stream) audioEl.srcObject = stream;
			audioEl.volume = 1;
			audioEl.muted = this.speakerMuted;
			if (!this.speakerMuted) {
				const playPromise = audioEl.play();
				if (playPromise && typeof playPromise.catch === "function") playPromise.then(() => {
					this.setStage("remoteAudioSubscribed", "ok", `Subscribed uid=${userId}`);
					this.setStage("remoteAudioPlayback", "ok", `Playing audio uid=${userId}`);
				}).catch((err) => {
					const name = String(err?.name || "");
					this.setStage("remoteAudioPlayback", "failed", err?.message || "Remote audio autoplay blocked", "REMOTE_AUDIO_PLAYBACK_FAILED");
					if (name === "NotAllowedError" || /autoplay|gesture|interact/i.test(String(err?.message || ""))) this.callbacks.onAutoplayBlocked?.();
				});
			}
		}
	}
	removeRemoteAudio(userId) {
		const audioEl = this.hiddenAudioElements.get(userId);
		if (audioEl) {
			audioEl.srcObject = null;
			audioEl.remove();
			this.hiddenAudioElements.delete(userId);
		}
	}
	renderLocalVideo() {
		if (!this.localVideoContainer) return;
		this.localVideoContainer.innerHTML = "";
		if (!this.localStream || this.localStream.getVideoTracks().length === 0) return;
		const video = document.createElement("video");
		video.srcObject = this.localStream;
		video.autoplay = true;
		video.muted = true;
		video.playsInline = true;
		video.style.width = "100%";
		video.style.height = "100%";
		video.style.objectFit = "cover";
		this.localVideoContainer.appendChild(video);
		video.play().catch(() => {});
	}
	renderRemoteVideoForUser(userId) {
		const container = this.remoteVideoContainers.get(userId);
		const participant = this.remoteParticipantsMap.get(userId);
		if (!container) return;
		container.innerHTML = "";
		if (!participant?.videoStream) return;
		const video = document.createElement("video");
		video.srcObject = participant.videoStream;
		video.autoplay = true;
		video.playsInline = true;
		video.muted = true;
		video.style.width = "100%";
		video.style.height = "100%";
		video.style.objectFit = "cover";
		container.appendChild(video);
		video.play().catch(() => {});
	}
	emitRemoteParticipants() {
		this.callbacks.onRemoteParticipantsChange?.(this.getRemoteParticipants());
	}
	updateState(state, detail) {
		this.state = state;
		this.callbacks.onConnectionStateChange?.(state, detail);
	}
	stopStreamTracks(stream) {
		if (!stream) return;
		for (const track of stream.getTracks()) try {
			track.stop();
		} catch {}
	}
	stopLocalSendingTracks() {
		for (const transceiver of this.localTransceivers) try {
			transceiver.sender?.replaceTrack(null).catch(() => {});
			transceiver.direction = "inactive";
		} catch {}
		this.localTransceivers = [];
		this.stopStreamTracks(this.localStream);
		this.localStream = null;
		this.localAudioLevel = 0;
	}
	cleanupLocalResourcesSync() {
		if (this.discoveryTimer) {
			clearInterval(this.discoveryTimer);
			this.discoveryTimer = null;
		}
		if (this.statsTimer) {
			clearInterval(this.statsTimer);
			this.statsTimer = null;
		}
		if (this.audioLevelTimer) {
			clearInterval(this.audioLevelTimer);
			this.audioLevelTimer = null;
		}
		if (this.iceWatchdogTimer) {
			clearTimeout(this.iceWatchdogTimer);
			this.iceWatchdogTimer = null;
		}
		this.isNegotiating = false;
		this.localTransceivers = [];
		if (this.pc) {
			try {
				this.pc.oniceconnectionstatechange = null;
				this.pc.onconnectionstatechange = null;
				this.pc.ontrack = null;
				this.pc.close();
			} catch {}
			this.pc = null;
		}
		this.stopStreamTracks(this.localStream);
		this.localStream = null;
		this.localAudioLevel = 0;
		for (const userId of Array.from(this.hiddenAudioElements.keys())) this.removeRemoteAudio(userId);
		this.subscribedTrackKeys.clear();
		this.midToTrackMeta.clear();
		this.trackIdToUserId.clear();
		this.remoteParticipantsMap.clear();
		this.emitRemoteParticipants();
	}
};
var cloudflareRtcService = new CloudflareRtcService();
// src/services/rtc/rtcEngineManager.ts
/**
* Centralized Dual RTC Engine Manager (Client Side)
*
* - Default configuration is ALWAYS Agora RTC (`AGORA`, `cloudflareEnabled=false`, `AGORA_ONLY`).
* - Resolves and enforces room-level sticky engine routing so active rooms NEVER
*   silently switch engines mid-session or on reconnect.
* - Provides authenticated Admin Panel API client methods for RTC Engine Management
*   and Isolated Cloudflare Testing Mode.
*/
async function getAdminAuthHeaders() {
	const headers = { "Content-Type": "application/json" };
	const idToken = await auth.currentUser?.getIdToken(true);
	if (idToken) headers.Authorization = `Bearer ${idToken}`;
	return headers;
}
var RtcEngineManager = class {
	constructor() {
		this.cachedConfig = { ...DEFAULT_RTC_ENGINE_CONFIG };
		this.stickyRoomEngineMap = /* @__PURE__ */ new Map();
	}
	/**
	* Returns the independent RTC provider for the requested engine.
	* Defaults safely to Agora whenever engine is unspecified or unrecognized.
	*/
	getProvider(engine) {
		if (engine === "CLOUDFLARE_SFU") return cloudflareRtcService;
		return agoraRtcProvider;
	}
	getCloudflareService() {
		return cloudflareRtcService;
	}
	getDefaultConfig() {
		return { ...this.cachedConfig };
	}
	/**
	* Records a room's authoritative sticky engine locally once created/loaded.
	*/
	rememberRoomEngine(roomId, engine) {
		if (!roomId) return;
		const normalized = normalizeRtcEngineId(engine, "AGORA");
		if (!this.stickyRoomEngineMap.has(roomId)) this.stickyRoomEngineMap.set(roomId, normalized);
	}
	clearRoomEngine(roomId) {
		if (!roomId) return;
		this.stickyRoomEngineMap.delete(roomId);
	}
	/**
	* Resolves the sticky RTC engine for a room without ever migrating an existing room.
	* Falls back safely to 'AGORA' if offline or room has no explicit Cloudflare binding.
	*/
	async resolveRoomEngine(roomId, explicitHint) {
		try {
			const resp = await apiFetch(`/api/rtc/rooms/${encodeURIComponent(roomId)}/engine`);
			if (resp.ok) {
				const resolved = normalizeRtcEngineId((await resp.json().catch(() => ({})))?.rtcEngine, explicitHint || "AGORA");
				this.stickyRoomEngineMap.set(roomId, resolved);
				return resolved;
			}
		} catch {}
		if (explicitHint === "CLOUDFLARE_SFU" || explicitHint === "AGORA") {
			this.rememberRoomEngine(roomId, explicitHint);
			return explicitHint;
		}
		const cached = this.stickyRoomEngineMap.get(roomId);
		if (cached) return cached;
		return "AGORA";
	}
	async fetchAdminStatus() {
		const resp = await apiFetch("/api/admin/rtc/status", {
			method: "GET",
			headers: await getAdminAuthHeaders()
		});
		const data = await resp.json().catch(() => ({}));
		if (!resp.ok || !data.success) throw new Error(data.error || `Failed to load RTC engine status (HTTP ${resp.status}).`);
		if (data.config) this.cachedConfig = data.config;
		return data;
	}
	async fetchAdminAnalytics() {
		const resp = await apiFetch("/api/admin/rtc/analytics", {
			method: "GET",
			headers: await getAdminAuthHeaders()
		});
		const data = await resp.json().catch(() => ({}));
		if (!resp.ok || !data.success) throw new Error(data.error || `Failed to load RTC analytics (HTTP ${resp.status}).`);
		return data;
	}
	async updateAdminConfig(patch) {
		const resp = await apiFetch("/api/admin/rtc/config", {
			method: "PUT",
			headers: await getAdminAuthHeaders(),
			body: JSON.stringify(patch)
		});
		const data = await resp.json().catch(() => ({}));
		if (!resp.ok || !data.success) throw new Error(data.error || `Failed to update RTC configuration (HTTP ${resp.status}).`);
		if (data.status?.config) this.cachedConfig = data.status.config;
		return data.status;
	}
	async runHealthCheck(engine) {
		const resp = await apiFetch("/api/admin/rtc/health-check", {
			method: "POST",
			headers: await getAdminAuthHeaders(),
			body: JSON.stringify(engine ? { engine } : {})
		});
		const data = await resp.json().catch(() => ({}));
		if (!resp.ok || !data.success) throw new Error(data.error || `Health check failed (HTTP ${resp.status}).`);
		return {
			results: data.results || {},
			status: data.status
		};
	}
	async testRtcConnection(engine) {
		const resp = await apiFetch("/api/admin/rtc/test-connection", {
			method: "POST",
			headers: await getAdminAuthHeaders(),
			body: JSON.stringify({ engine })
		});
		const data = await resp.json().catch(() => ({}));
		if (!resp.ok) throw new Error(data.error || `RTC connection test failed (HTTP ${resp.status}).`);
		return data;
	}
	async activateEngine(params) {
		const resp = await apiFetch("/api/admin/rtc/activate-engine", {
			method: "POST",
			headers: await getAdminAuthHeaders(),
			body: JSON.stringify(params)
		});
		const data = await resp.json().catch(() => ({}));
		if (!resp.ok || !data.success) throw new Error(data.error || `Failed to activate ${params.engine} (HTTP ${resp.status}).`);
		if (data.status?.config) this.cachedConfig = data.status.config;
		return data.status;
	}
	async disableEngine(engine = "CLOUDFLARE_SFU") {
		const resp = await apiFetch("/api/admin/rtc/disable-engine", {
			method: "POST",
			headers: await getAdminAuthHeaders(),
			body: JSON.stringify({ engine })
		});
		const data = await resp.json().catch(() => ({}));
		if (!resp.ok || !data.success) throw new Error(data.error || `Failed to disable ${engine} (HTTP ${resp.status}).`);
		if (data.status?.config) this.cachedConfig = data.status.config;
		return data.status;
	}
	async createIsolatedTestRoom(engine = "CLOUDFLARE_SFU", customRoomId) {
		const resp = await apiFetch("/api/admin/rtc/test-rooms", {
			method: "POST",
			headers: await getAdminAuthHeaders(),
			body: JSON.stringify({
				engine,
				roomId: customRoomId
			})
		});
		const data = await resp.json().catch(() => ({}));
		if (!resp.ok || !data.success || !data.room) throw new Error(data.error || `Could not create isolated test room (HTTP ${resp.status}).`);
		this.rememberRoomEngine(data.room.roomId, data.room.rtcEngine);
		return data.room;
	}
	async deleteIsolatedTestRoom(roomId) {
		await apiFetch(`/api/admin/rtc/test-rooms/${encodeURIComponent(roomId)}`, {
			method: "DELETE",
			headers: await getAdminAuthHeaders()
		}).catch(() => {});
		this.clearRoomEngine(roomId);
	}
};
var rtcEngineManager = new RtcEngineManager();
export { cloudflareRtcService as n, agoraRtcService as r, rtcEngineManager as t };
