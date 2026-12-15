import { a as App, l as Capacitor } from "./vendor-capacitor-CH__3YIQ.js";
import { vr as setNativeKeepScreenOn } from "./index-Bmt4YRX6.js";
// src/utils/screenWakeLock.ts
/**
* Lenzo Party Live — Permanent Screen Awake Manager
*
* Keeps the screen permanently ON during active Live Party Room sessions for:
*  - Party Host
*  - Seated Party Participants
*  - Non-seated Party Listeners
*
* Uses reference-counted ownership to prevent duplicate/conflicting Wake Lock calls:
*  1. Android Native (Capacitor): WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON
*     (never modifies global Android display timeout settings).
*  2. Web / Mobile Browser: Screen Wake Lock API (navigator.wakeLock.request('screen'))
*     with automatic lifecycle re-acquisition on visibility/appState resume.
*
* Releases automatically when the user leaves the Party Room, closes the session,
* or the screen unmounts / unloads.
*/
var ScreenWakeLockManager = class {
	constructor() {
		this.activeOwners = /* @__PURE__ */ new Set();
		this.nativeFlagApplied = false;
		this.webSentinel = null;
		this.lifecycleBound = false;
		this.acquiringWebLock = false;
		this.gestureRetryBound = false;
		this.appStateRemove = null;
		this.handleUserGestureRetry = () => {
			if (this.activeOwners.size === 0) {
				this.unbindGestureRetry();
				return;
			}
			if (!this.webSentinel || this.webSentinel.released) this.requestWebWakeLock();
			else this.unbindGestureRetry();
		};
		this.handleVisibilityChange = () => {
			if (typeof document === "undefined") return;
			if (document.visibilityState === "visible" && this.activeOwners.size > 0) this.applyKeepAwake(true);
			else if (document.visibilityState === "hidden" && (this.nativeFlagApplied || this.webSentinel)) this.applyKeepAwake(false);
		};
		this.handlePageTeardown = () => {
			if (this.activeOwners.size > 0 || this.nativeFlagApplied || this.webSentinel) {
				this.activeOwners.clear();
				this.unbindGestureRetry();
				this.applyKeepAwake(false);
			}
		};
	}
	bindLifecycleListeners() {
		if (this.lifecycleBound || typeof window === "undefined") return;
		this.lifecycleBound = true;
		if (typeof document !== "undefined") document.addEventListener("visibilitychange", this.handleVisibilityChange);
		window.addEventListener("pagehide", this.handlePageTeardown);
		window.addEventListener("beforeunload", this.handlePageTeardown);
		if (Capacitor.isNativePlatform()) App.addListener("appStateChange", ({ isActive }) => {
			if (isActive && this.activeOwners.size > 0) {
				this.nativeFlagApplied = false;
				this.applyKeepAwake(true);
			} else if (!isActive && (this.nativeFlagApplied || this.webSentinel)) this.applyKeepAwake(false);
		}).then((handle) => {
			this.appStateRemove = () => handle.remove();
		}).catch(() => {});
	}
	bindGestureRetry() {
		if (this.gestureRetryBound || typeof window === "undefined") return;
		this.gestureRetryBound = true;
		window.addEventListener("pointerdown", this.handleUserGestureRetry, { passive: true });
		window.addEventListener("touchstart", this.handleUserGestureRetry, { passive: true });
		window.addEventListener("keydown", this.handleUserGestureRetry, { passive: true });
	}
	unbindGestureRetry() {
		if (!this.gestureRetryBound || typeof window === "undefined") return;
		this.gestureRetryBound = false;
		window.removeEventListener("pointerdown", this.handleUserGestureRetry);
		window.removeEventListener("touchstart", this.handleUserGestureRetry);
		window.removeEventListener("keydown", this.handleUserGestureRetry);
	}
	async requestWebWakeLock() {
		if (typeof navigator === "undefined" || this.acquiringWebLock) return;
		const navAny = navigator;
		if (!navAny.wakeLock || typeof navAny.wakeLock.request !== "function") return;
		if (this.webSentinel && !this.webSentinel.released) return;
		if (typeof document !== "undefined" && document.visibilityState !== "visible") return;
		this.acquiringWebLock = true;
		try {
			const sentinel = await navAny.wakeLock.request("screen");
			if (this.activeOwners.size === 0) {
				await sentinel.release().catch(() => {});
				return;
			}
			this.webSentinel = sentinel;
			this.unbindGestureRetry();
			sentinel.addEventListener?.("release", () => {
				if (this.webSentinel === sentinel) {
					this.webSentinel = null;
					if (this.activeOwners.size > 0 && typeof document !== "undefined" && document.visibilityState === "visible") this.bindGestureRetry();
				}
			});
		} catch {
			if (this.activeOwners.size > 0) this.bindGestureRetry();
		} finally {
			this.acquiringWebLock = false;
		}
	}
	async releaseWebWakeLock() {
		this.unbindGestureRetry();
		const sentinel = this.webSentinel;
		this.webSentinel = null;
		if (sentinel && !sentinel.released) try {
			await sentinel.release();
		} catch {}
	}
	async applyKeepAwake(enabled) {
		if (enabled) {
			if (Capacitor.isNativePlatform() && !this.nativeFlagApplied) {
				this.nativeFlagApplied = true;
				await setNativeKeepScreenOn(true);
			}
			await this.requestWebWakeLock();
		} else {
			if (this.nativeFlagApplied) {
				this.nativeFlagApplied = false;
				await setNativeKeepScreenOn(false);
			}
			await this.releaseWebWakeLock();
		}
	}
	/**
	* Acquire screen awake lock for a specific room/session owner ID.
	* Safe to call repeatedly with the same ownerId (idempotent, no duplicates).
	*/
	async acquire(ownerId) {
		if (!ownerId) return;
		this.bindLifecycleListeners();
		const hadOwners = this.activeOwners.size > 0;
		this.activeOwners.add(ownerId);
		if (!hadOwners || !this.nativeFlagApplied || !this.webSentinel) await this.applyKeepAwake(true);
	}
	/**
	* Release screen awake lock for a specific owner ID.
	* Restores normal system screen timeout as soon as no active rooms remain.
	*/
	async release(ownerId) {
		if (!ownerId) return;
		this.activeOwners.delete(ownerId);
		if (this.activeOwners.size === 0) await this.applyKeepAwake(false);
	}
	/**
	* Force-release all locks (e.g., on logout or fatal termination).
	*/
	async releaseAll() {
		this.activeOwners.clear();
		await this.applyKeepAwake(false);
	}
	isActive() {
		return this.activeOwners.size > 0;
	}
	dispose() {
		this.unbindGestureRetry();
		if (typeof document !== "undefined") document.removeEventListener("visibilitychange", this.handleVisibilityChange);
		if (typeof window !== "undefined") {
			window.removeEventListener("pagehide", this.handlePageTeardown);
			window.removeEventListener("beforeunload", this.handlePageTeardown);
		}
		if (this.appStateRemove) {
			this.appStateRemove().catch(() => {});
			this.appStateRemove = null;
		}
		this.lifecycleBound = false;
		this.releaseAll();
	}
};
var screenWakeLockManager = new ScreenWakeLockManager();
var acquirePartyScreenWakeLock = (ownerId) => screenWakeLockManager.acquire(ownerId);
var releasePartyScreenWakeLock = (ownerId) => screenWakeLockManager.release(ownerId);
export { releasePartyScreenWakeLock as n, acquirePartyScreenWakeLock as t };
