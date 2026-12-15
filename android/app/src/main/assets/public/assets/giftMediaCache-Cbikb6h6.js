import { A as collection, h as getDocs } from "./vendor-firebase-HvR1zUzs.js";
import { D as db, g as getEffectiveNetworkTier, h as resolveMediaUrl, u as DEFAULT_BACKEND_API_ORIGIN } from "./adminAuth-C86lXIQk.js";
import { n as PREMIUM_ANIMATED_GIFTS } from "./giftCatalog-CH2GN3zQ.js";
// src/utils/deviceAssetStorage.ts
var DB_NAME = "lenzo_device_asset_cache_v1";
var DB_VERSION = 1;
var STORE_NAME = "assets";
var MAX_CACHE_BYTES = 262144e3;
var dbPromise = null;
var persistenceRequested = false;
function requestPersistentDeviceStorage() {
	if (persistenceRequested || typeof navigator === "undefined") return;
	persistenceRequested = true;
	try {
		const storageApi = navigator.storage;
		if (storageApi && typeof storageApi.persist === "function") storageApi.persist().catch(() => {});
	} catch {}
}
function openAssetCacheDb() {
	if (typeof indexedDB === "undefined") return Promise.resolve(null);
	if (dbPromise) return dbPromise;
	dbPromise = new Promise((resolve) => {
		try {
			const request = indexedDB.open(DB_NAME, DB_VERSION);
			request.onupgradeneeded = () => {
				const db = request.result;
				if (!db.objectStoreNames.contains(STORE_NAME)) {
					const store = db.createObjectStore(STORE_NAME, { keyPath: "key" });
					store.createIndex("lastUsedAt", "lastUsedAt", { unique: false });
					store.createIndex("category", "category", { unique: false });
				}
			};
			request.onsuccess = () => {
				const db = request.result;
				db.onversionchange = () => {
					try {
						db.close();
					} catch {}
					dbPromise = null;
				};
				resolve(db);
			};
			request.onerror = () => {
				dbPromise = null;
				resolve(null);
			};
			request.onblocked = () => {
				resolve(null);
			};
		} catch {
			dbPromise = null;
			resolve(null);
		}
	});
	return dbPromise;
}
async function readAssetFromDeviceCache(key) {
	if (!key) return null;
	const db = await openAssetCacheDb();
	if (!db) return null;
	return new Promise((resolve) => {
		try {
			const req = db.transaction(STORE_NAME, "readonly").objectStore(STORE_NAME).get(key);
			req.onsuccess = () => {
				const rec = req.result;
				if (rec && rec.blob instanceof Blob && rec.blob.size > 0) {
					if (Date.now() - (rec.lastUsedAt || 0) > 36e5) touchAssetLastUsed(key);
					resolve(rec);
				} else resolve(null);
			};
			req.onerror = () => resolve(null);
		} catch {
			resolve(null);
		}
	});
}
async function touchAssetLastUsed(key) {
	const db = await openAssetCacheDb();
	if (!db) return;
	try {
		const store = db.transaction(STORE_NAME, "readwrite").objectStore(STORE_NAME);
		const req = store.get(key);
		req.onsuccess = () => {
			const rec = req.result;
			if (rec) {
				rec.lastUsedAt = Date.now();
				store.put(rec);
			}
		};
	} catch {}
}
async function writeAssetToDeviceCache(record) {
	if (!record.key || !(record.blob instanceof Blob) || record.blob.size === 0) return;
	const db = await openAssetCacheDb();
	if (!db) return;
	const now = Date.now();
	const fullRecord = {
		key: record.key,
		blob: record.blob,
		mimeType: record.mimeType || record.blob.type || "application/octet-stream",
		sizeBytes: record.sizeBytes ?? record.blob.size,
		category: record.category,
		cachedAt: now,
		lastUsedAt: now
	};
	await new Promise((resolve) => {
		try {
			const tx = db.transaction(STORE_NAME, "readwrite");
			tx.objectStore(STORE_NAME).put(fullRecord);
			tx.oncomplete = () => resolve();
			tx.onerror = () => resolve();
			tx.onabort = () => resolve();
		} catch {
			resolve();
		}
	});
	enforceDeviceCacheQuota();
}
var quotaCheckRunning = false;
var writesSinceQuotaCheck = 0;
async function enforceDeviceCacheQuota() {
	writesSinceQuotaCheck += 1;
	if (quotaCheckRunning || writesSinceQuotaCheck < 8) return;
	writesSinceQuotaCheck = 0;
	quotaCheckRunning = true;
	try {
		const db = await openAssetCacheDb();
		if (!db) return;
		const entries = await new Promise((resolve) => {
			const list = [];
			try {
				const cursorReq = db.transaction(STORE_NAME, "readonly").objectStore(STORE_NAME).openCursor();
				cursorReq.onsuccess = () => {
					const cursor = cursorReq.result;
					if (cursor) {
						const val = cursor.value;
						list.push({
							key: val.key,
							sizeBytes: Number(val.sizeBytes || val.blob?.size || 0),
							lastUsedAt: Number(val.lastUsedAt || val.cachedAt || 0)
						});
						cursor.continue();
					} else resolve(list);
				};
				cursorReq.onerror = () => resolve(list);
			} catch {
				resolve(list);
			}
		});
		let totalBytes = entries.reduce((sum, e) => sum + e.sizeBytes, 0);
		if (totalBytes <= MAX_CACHE_BYTES) return;
		const targetBytes = Math.floor(MAX_CACHE_BYTES * .85);
		entries.sort((a, b) => a.lastUsedAt - b.lastUsedAt);
		const keysToDelete = [];
		for (const item of entries) {
			if (totalBytes <= targetBytes) break;
			keysToDelete.push(item.key);
			totalBytes -= item.sizeBytes;
		}
		if (keysToDelete.length > 0) await new Promise((resolve) => {
			try {
				const tx = db.transaction(STORE_NAME, "readwrite");
				const store = tx.objectStore(STORE_NAME);
				for (const k of keysToDelete) store.delete(k);
				tx.oncomplete = () => resolve();
				tx.onerror = () => resolve();
			} catch {
				resolve();
			}
		});
	} finally {
		quotaCheckRunning = false;
	}
}
/**
* Bulk-hydrates all cached gift blobs from Device Storage into RAM on app boot
* so every already-installed gift animation & thumbnail plays at 0ms with zero network I/O.
*/
async function hydrateAllAssetsFromDeviceCache(onEntry) {
	const db = await openAssetCacheDb();
	if (!db) return 0;
	return new Promise((resolve) => {
		let hydratedCount = 0;
		try {
			const req = db.transaction(STORE_NAME, "readonly").objectStore(STORE_NAME).openCursor();
			req.onsuccess = () => {
				const cursor = req.result;
				if (cursor) {
					const rec = cursor.value;
					if (rec && rec.key && rec.blob instanceof Blob && rec.blob.size > 0) try {
						onEntry(rec);
						hydratedCount += 1;
					} catch {}
					cursor.continue();
				} else resolve(hydratedCount);
			};
			req.onerror = () => resolve(hydratedCount);
		} catch {
			resolve(hydratedCount);
		}
	});
}
// src/utils/giftMediaCache.ts
var FIRESTORE_GIFT_MEDIA_PREFIX = "firestore_gift_media://";
/**
* Dual-Tier Gift & Feature Media Cache:
*   Tier 0 (0ms RAM): In-memory `blob:` URL map so `<video>`, `<img>`, and `SVGA.Parser`
*                     render frame 1 immediately when Send is tapped.
*   Tier 1 (Device Storage — IndexedDB): Persists ALL built-in & custom Admin gift animations
*                     (WebM/MP4/SVGA/WebP/GIF/thumbnails) in Android/browser device storage
*                     just like TikTok's automatic background feature & gift installer.
*   Tier 2 (Network / Firestore chunks): Fetched once, persisted automatically to Device Storage.
*/
var videoBlobUrlCache = /* @__PURE__ */ new Map();
var videoBlobMimeCache = /* @__PURE__ */ new Map();
var thumbnailBlobUrlCache = /* @__PURE__ */ new Map();
var inFlightVideoFetches = /* @__PURE__ */ new Map();
var inFlightThumbnailFetches = /* @__PURE__ */ new Map();
var preloadedThumbnails = /* @__PURE__ */ new Set();
var deviceHydrationPromise = null;
var backgroundSyncRunning = false;
var pendingGiftsForBackgroundSync = [];
var onlineListenerRegistered = false;
/**
* Inspects actual file magic bytes so files with mismatched extensions
* (e.g. an MP4 or SVGA or Animated WebP renamed to .webm) still get the exact
* container MIME type required by Chrome / Android WebView decoders.
*/
function detectBinaryMediaFormat(bytes) {
	if (!bytes || bytes.length < 12) return null;
	if (bytes[0] === 26 && bytes[1] === 69 && bytes[2] === 223 && bytes[3] === 163) return {
		ext: "webm",
		mimeType: "video/webm"
	};
	if (bytes[4] === 102 && bytes[5] === 116 && bytes[6] === 121 && bytes[7] === 112) return {
		ext: "mp4",
		mimeType: "video/mp4"
	};
	if (bytes[0] === 82 && bytes[1] === 73 && bytes[2] === 70 && bytes[3] === 70 && bytes[8] === 87 && bytes[9] === 69 && bytes[10] === 66 && bytes[11] === 80) return {
		ext: "webp",
		mimeType: "image/webp"
	};
	if (bytes[0] === 71 && bytes[1] === 73 && bytes[2] === 70 && bytes[3] === 56) return {
		ext: "gif",
		mimeType: "image/gif"
	};
	if (bytes[0] === 80 && bytes[1] === 75 && bytes[2] === 3 && bytes[3] === 4 || bytes[0] === 120 && (bytes[1] === 1 || bytes[1] === 94 || bytes[1] === 156 || bytes[1] === 218)) return {
		ext: "svga",
		mimeType: "application/octet-stream"
	};
	return null;
}
function isAnimatedImageMediaUrl(url) {
	if (!url || typeof url !== "string") return false;
	const normalized = resolveGiftMediaUrl(url) || url.trim();
	const cachedMime = videoBlobMimeCache.get(normalized) || videoBlobMimeCache.get(url);
	if (cachedMime && cachedMime.startsWith("image/")) return true;
	const clean = normalized.toLowerCase().split(/[?#]/)[0];
	return clean.endsWith(".webp") || clean.endsWith(".gif");
}
function isFirestoreGiftMediaUrl(url) {
	return Boolean(url && typeof url === "string" && url.trim().startsWith("firestore_gift_media://"));
}
function parseFirestoreGiftMediaUrl(url) {
	if (!isFirestoreGiftMediaUrl(url)) return null;
	const raw = String(url).trim().slice(23).split(/[?#]/)[0] || "";
	const dotIdx = raw.lastIndexOf(".");
	const assetId = (dotIdx > 0 ? raw.slice(0, dotIdx) : raw).trim();
	const rawExt = (dotIdx > 0 ? raw.slice(dotIdx + 1) : "webm").toLowerCase().trim();
	if (!/^[a-zA-Z0-9_-]{3,128}$/.test(assetId)) return null;
	const ext = rawExt === "svga" ? "svga" : rawExt === "mp4" ? "mp4" : rawExt === "webp" ? "webp" : rawExt === "gif" ? "gif" : "webm";
	return {
		assetId,
		ext,
		mimeType: ext === "svga" ? "application/octet-stream" : ext === "mp4" ? "video/mp4" : ext === "webp" ? "image/webp" : ext === "gif" ? "image/gif" : "video/webm"
	};
}
function resolveGiftMediaUrl(url) {
	if (!url || typeof url !== "string") return void 0;
	const trimmed = url.trim();
	if (!trimmed) return void 0;
	if (isFirestoreGiftMediaUrl(trimmed)) return trimmed;
	return resolveMediaUrl(trimmed) || trimmed;
}
/**
* Returns an alternate production backend URL when a relative `/api/gift-media/*` file
* is missing on the local container (e.g. uploaded on Railway and previewed on AI Studio).
*/
function getGiftMediaFallbackUrl(url) {
	if (!url || typeof url !== "string") return void 0;
	const trimmed = url.trim();
	if (!trimmed) return void 0;
	if (trimmed.startsWith("/api/gift-media/")) return `${DEFAULT_BACKEND_API_ORIGIN}${trimmed}`;
	try {
		const parsed = new URL(trimmed);
		if (parsed.pathname.startsWith("/api/gift-media/") && parsed.origin !== "https://api.lenzoparty.com") return `${DEFAULT_BACKEND_API_ORIGIN}${parsed.pathname}${parsed.search}`;
	} catch {}
}
function registerBlobInRam(key, blob, mimeType, isThumbnail = false, rawAlias) {
	const existing = isThumbnail ? thumbnailBlobUrlCache.get(key) : videoBlobUrlCache.get(key);
	if (existing) return existing;
	const blobUrl = URL.createObjectURL(blob);
	if (isThumbnail) {
		thumbnailBlobUrlCache.set(key, blobUrl);
		if (rawAlias && rawAlias !== key) thumbnailBlobUrlCache.set(rawAlias, blobUrl);
		preloadedThumbnails.add(key);
	} else {
		videoBlobUrlCache.set(key, blobUrl);
		if (mimeType) {
			videoBlobMimeCache.set(key, mimeType);
			videoBlobMimeCache.set(blobUrl, mimeType);
		}
		if (rawAlias && rawAlias !== key) {
			videoBlobUrlCache.set(rawAlias, blobUrl);
			if (mimeType) videoBlobMimeCache.set(rawAlias, mimeType);
		}
	}
	return blobUrl;
}
/**
* Hydrates all previously installed gift animations & thumbnails from persistent Device Storage
* into 0ms RAM Blob URLs right on app startup — ZERO network traffic needed for cached gifts!
*/
function hydrateGiftCacheFromDeviceStorage() {
	if (typeof window === "undefined" || typeof URL === "undefined") return Promise.resolve(0);
	if (deviceHydrationPromise) return deviceHydrationPromise;
	requestPersistentDeviceStorage();
	deviceHydrationPromise = hydrateAllAssetsFromDeviceCache((rec) => {
		const isThumb = rec.category === "gift_thumbnail";
		registerBlobInRam(rec.key, rec.blob, rec.mimeType, isThumb);
	}).catch(() => 0);
	return deviceHydrationPromise;
}
/**
* Synchronously registers a known local File/Blob in RAM cache AND persists it to Device Storage
* (used immediately after Admin upload) so preview & first playback start at 0ms.
*/
function primeGiftMediaCacheFromBlob(url, blob) {
	if (!url || !blob || typeof URL === "undefined" || typeof URL.createObjectURL !== "function") return;
	const normalized = resolveGiftMediaUrl(url) || url.trim();
	const mime = blob.type || "application/octet-stream";
	const blobUrl = registerBlobInRam(normalized, blob, mime, false, url);
	writeAssetToDeviceCache({
		key: normalized,
		blob,
		mimeType: mime,
		category: "gift_animation"
	});
	return blobUrl;
}
/**
* Synchronously returns ONLY an already-cached RAM `blob:` URL (or undefined if not cached yet).
*/
function getCachedGiftBlobUrl(url) {
	const normalized = resolveGiftMediaUrl(url);
	if (!normalized) return void 0;
	return videoBlobUrlCache.get(normalized) || (url ? videoBlobUrlCache.get(url) : void 0);
}
function base64ToUint8Array(base64) {
	const binary = atob(base64);
	const len = binary.length;
	const bytes = new Uint8Array(len);
	for (let i = 0; i < len; i++) bytes[i] = binary.charCodeAt(i);
	return bytes;
}
async function fetchHttpMediaAsBlob(targetUrl, priority) {
	const fetchInit = {
		method: "GET",
		cache: "force-cache",
		...priority === "high" ? { priority: "high" } : { priority: "low" }
	};
	const res = await fetch(targetUrl, fetchInit);
	if (!res.ok) throw new Error(`HTTP ${res.status} fetching gift media (${targetUrl})`);
	const contentType = (res.headers.get("content-type") || "").toLowerCase();
	if (contentType.includes("text/html") || contentType.includes("application/json")) throw new Error(`Unexpected content-type "${contentType}" for gift media (${targetUrl})`);
	const rawBlob = await res.blob();
	if (!rawBlob || rawBlob.size === 0) throw new Error(`Empty response body for gift media (${targetUrl})`);
	let resolvedMime = rawBlob.type || contentType.split(";")[0] || "application/octet-stream";
	try {
		const headerBuf = await rawBlob.slice(0, 16).arrayBuffer();
		const sniffed = detectBinaryMediaFormat(new Uint8Array(headerBuf));
		if (sniffed?.mimeType) resolvedMime = sniffed.mimeType;
	} catch {}
	return {
		blob: rawBlob.type === resolvedMime ? rawBlob : new Blob([rawBlob], { type: resolvedMime }),
		mimeType: resolvedMime
	};
}
async function fetchFirestoreGiftChunksAsBlob(normalized) {
	const parsed = parseFirestoreGiftMediaUrl(normalized);
	if (!parsed) throw new Error("Invalid Firestore gift media reference");
	let lastErr;
	for (let attempt = 1; attempt <= 2; attempt++) try {
		const snap = await getDocs(collection(db, "gift_media_assets", parsed.assetId, "chunks"));
		if (snap.empty) throw new Error("Gift animation chunks not found in Firestore");
		const ordered = snap.docs.map((d) => {
			const data = d.data();
			return {
				index: typeof data.chunkIndex === "number" ? data.chunkIndex : Number.MAX_SAFE_INTEGER,
				data: typeof data.data === "string" ? data.data : "",
				mimeType: typeof data.mimeType === "string" ? data.mimeType : ""
			};
		}).filter((c) => c.data.length > 0).sort((a, b) => a.index - b.index);
		if (ordered.length === 0) throw new Error("Gift animation payload is empty");
		const decodedChunks = ordered.map((c) => base64ToUint8Array(c.data));
		const mimeType = (decodedChunks.length > 0 ? detectBinaryMediaFormat(decodedChunks[0]) : null)?.mimeType || ordered[0].mimeType || parsed.mimeType;
		const parts = decodedChunks.map((bytes) => bytes);
		const blob = new Blob(parts, { type: mimeType });
		if (blob.size === 0) throw new Error("Decoded gift animation blob is empty");
		return {
			blob,
			mimeType
		};
	} catch (err) {
		lastErr = err;
		if (attempt < 2) await new Promise((r) => setTimeout(r, 350));
	}
	throw lastErr || /* @__PURE__ */ new Error("Failed to load Firestore gift chunks");
}
async function fetchGiftMediaBlobStrictly(rawUrl, priority) {
	const normalized = resolveGiftMediaUrl(rawUrl);
	if (!normalized) throw new Error("Empty gift media URL");
	const stored = await readAssetFromDeviceCache(normalized);
	if (stored && stored.blob.size > 0) return {
		blobUrl: registerBlobInRam(normalized, stored.blob, stored.mimeType, false, rawUrl),
		blob: stored.blob,
		mimeType: stored.mimeType
	};
	if (normalized.startsWith("blob:") || normalized.startsWith("data:")) return { blobUrl: normalized };
	if (isFirestoreGiftMediaUrl(normalized)) {
		const { blob, mimeType } = await fetchFirestoreGiftChunksAsBlob(normalized);
		const blobUrl = registerBlobInRam(normalized, blob, mimeType, false, rawUrl);
		writeAssetToDeviceCache({
			key: normalized,
			blob,
			mimeType,
			category: "gift_animation"
		});
		return {
			blobUrl,
			blob,
			mimeType
		};
	}
	try {
		const { blob, mimeType } = await fetchHttpMediaAsBlob(normalized, priority);
		const blobUrl = registerBlobInRam(normalized, blob, mimeType, false, rawUrl);
		writeAssetToDeviceCache({
			key: normalized,
			blob,
			mimeType,
			category: "gift_animation"
		});
		return {
			blobUrl,
			blob,
			mimeType
		};
	} catch (primaryErr) {
		const fallbackUrl = getGiftMediaFallbackUrl(normalized);
		if (fallbackUrl && fallbackUrl !== normalized) {
			const { blob, mimeType } = await fetchHttpMediaAsBlob(fallbackUrl, priority);
			const blobUrl = registerBlobInRam(normalized, blob, mimeType, false, rawUrl);
			writeAssetToDeviceCache({
				key: normalized,
				blob,
				mimeType,
				category: "gift_animation"
			});
			return {
				blobUrl,
				blob,
				mimeType
			};
		}
		throw primaryErr;
	}
}
/**
* Resolves any gift animation URL (Device Cache, Firestore chunked, /api/gift-media/*, /assets/*, or https://*)
* into a validated, in-memory `blob:` URL backed by persistent Device Storage.
*/
async function resolveGiftMediaToBlobUrl(url, priority = "high") {
	const normalized = resolveGiftMediaUrl(url);
	if (!normalized) throw new Error("Missing gift animation URL");
	const existing = videoBlobUrlCache.get(normalized) || (url ? videoBlobUrlCache.get(url) : void 0);
	if (existing) return existing;
	const pending = inFlightVideoFetches.get(normalized);
	if (pending) return pending;
	const task = fetchGiftMediaBlobStrictly(normalized, priority).then(({ blobUrl }) => {
		videoBlobUrlCache.set(normalized, blobUrl);
		if (url && url !== normalized) videoBlobUrlCache.set(url, blobUrl);
		return blobUrl;
	}).finally(() => {
		inFlightVideoFetches.delete(normalized);
	});
	inFlightVideoFetches.set(normalized, task);
	return task;
}
/**
* Returns a cached in-memory `blob:` URL synchronously if available (0ms playback start).
*/
function getInstantGiftVideoSrc(url) {
	const normalized = resolveGiftMediaUrl(url);
	if (!normalized) return void 0;
	const cached = videoBlobUrlCache.get(normalized) || (url ? videoBlobUrlCache.get(url) : void 0);
	if (cached) return cached;
	preloadGiftVideo(normalized, "high");
	if (isFirestoreGiftMediaUrl(normalized)) return;
	return normalized;
}
/**
* Preloads a single gift animation (WebM, MP4, or SVGA) into Device Storage + RAM (deduplicated).
*/
function preloadGiftVideo(url, priority = "low") {
	const normalized = resolveGiftMediaUrl(url);
	if (!normalized || typeof window === "undefined" || typeof fetch === "undefined") return Promise.resolve(normalized || "");
	return resolveGiftMediaToBlobUrl(normalized, priority).catch(() => normalized);
}
/**
* Preloads & persists a PNG/WebP/GIF gift thumbnail into Device Storage + RAM cache.
*/
function preloadGiftThumbnail(url) {
	const normalized = resolveGiftMediaUrl(url);
	if (!normalized || typeof window === "undefined") return;
	if (isFirestoreGiftMediaUrl(normalized)) return;
	if (thumbnailBlobUrlCache.has(normalized) || inFlightThumbnailFetches.has(normalized)) return;
	if (!preloadedThumbnails.has(normalized)) {
		preloadedThumbnails.add(normalized);
		const img = new Image();
		img.decoding = "async";
		img.src = normalized;
	}
	if (normalized.startsWith("blob:") || normalized.startsWith("data:")) return;
	const task = (async () => {
		try {
			const stored = await readAssetFromDeviceCache(normalized);
			if (stored && stored.blob.size > 0) return registerBlobInRam(normalized, stored.blob, stored.mimeType, true, url || void 0);
			if (typeof navigator !== "undefined" && navigator.onLine === false) return normalized;
			const res = await fetch(normalized, {
				method: "GET",
				cache: "force-cache"
			});
			if (!res.ok) return normalized;
			const blob = await res.blob();
			if (!blob || blob.size === 0) return normalized;
			const mime = blob.type || "image/png";
			const blobUrl = registerBlobInRam(normalized, blob, mime, true, url || void 0);
			writeAssetToDeviceCache({
				key: normalized,
				blob,
				mimeType: mime,
				category: "gift_thumbnail"
			});
			return blobUrl;
		} catch {
			return normalized;
		} finally {
			inFlightThumbnailFetches.delete(normalized);
		}
	})();
	inFlightThumbnailFetches.set(normalized, task);
}
/**
* TikTok-Style Background Gift Installer:
* 1) Immediately hydrates all already-cached gifts from Device Storage into RAM (0ms ready).
* 2) Silently installs ALL remaining built-in & custom Admin gift animations + thumbnails
*    into Device Storage in the background with adaptive network pacing (never blocks UI/voice).
* 3) Auto-resumes if the device reconnects after being offline.
*/
function preloadAllGiftAssets(gifts = PREMIUM_ANIMATED_GIFTS, options) {
	if (typeof window === "undefined") return;
	const mergedMap = /* @__PURE__ */ new Map();
	for (const g of pendingGiftsForBackgroundSync) if (g?.id) mergedMap.set(g.id, g);
	for (const g of gifts) if (g?.id) mergedMap.set(g.id, g);
	pendingGiftsForBackgroundSync = Array.from(mergedMap.values());
	if (!onlineListenerRegistered) {
		onlineListenerRegistered = true;
		window.addEventListener("online", () => {
			if (pendingGiftsForBackgroundSync.length > 0 && !backgroundSyncRunning) runBackgroundGiftInstallQueue();
		});
	}
	const startSync = () => {
		hydrateGiftCacheFromDeviceStorage().then(() => {
			pendingGiftsForBackgroundSync.forEach((g) => {
				if (g.thumbnailUrl) preloadGiftThumbnail(g.thumbnailUrl);
			});
			if (!backgroundSyncRunning) runBackgroundGiftInstallQueue();
		});
	};
	const delayMs = typeof options?.delayMs === "number" ? options.delayMs : 300;
	if (delayMs > 0) window.setTimeout(startSync, delayMs);
	else startSync();
}
async function runBackgroundGiftInstallQueue() {
	if (backgroundSyncRunning || typeof window === "undefined") return;
	if (typeof navigator !== "undefined" && navigator.onLine === false) return;
	backgroundSyncRunning = true;
	try {
		let passCount = 0;
		while (passCount < 3) {
			passCount += 1;
			const snapshot = [...pendingGiftsForBackgroundSync];
			const mediaUrls = Array.from(new Set(snapshot.flatMap((g) => [g.svgaUrl, g.videoUrl]).map((u) => resolveGiftMediaUrl(u)).filter((u) => typeof u === "string" && u.length > 0 && !videoBlobUrlCache.has(u) && !inFlightVideoFetches.has(u))));
			if (mediaUrls.length === 0) break;
			const netTier = getEffectiveNetworkTier();
			const concurrency = netTier === "fast" ? 2 : 1;
			const paceMs = netTier === "fast" ? 40 : netTier === "medium" ? 220 : 700;
			let cursor = 0;
			const worker = async () => {
				while (cursor < mediaUrls.length) {
					if (typeof navigator !== "undefined" && navigator.onLine === false) return;
					const nextUrl = mediaUrls[cursor++];
					if (!nextUrl || videoBlobUrlCache.has(nextUrl)) continue;
					await preloadGiftVideo(nextUrl, "low");
					if (paceMs > 0) await new Promise((r) => setTimeout(r, paceMs));
				}
			};
			const workers = Array.from({ length: Math.min(concurrency, mediaUrls.length) }, () => worker());
			await Promise.all(workers);
			if (typeof navigator !== "undefined" && navigator.onLine === false) break;
		}
	} finally {
		backgroundSyncRunning = false;
	}
}
export { getInstantGiftVideoSrc as a, preloadAllGiftAssets as c, resolveGiftMediaToBlobUrl as d, resolveGiftMediaUrl as f, getGiftMediaFallbackUrl as i, preloadGiftVideo as l, detectBinaryMediaFormat as n, isAnimatedImageMediaUrl as o, getCachedGiftBlobUrl as r, isFirestoreGiftMediaUrl as s, FIRESTORE_GIFT_MEDIA_PREFIX as t, primeGiftMediaCacheFromBlob as u };
