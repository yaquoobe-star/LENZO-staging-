import { r as __toESM } from "./rolldown-runtime-SbdDWaPq.js";
import { $ as Radio, $n as require_react, $t as Flame, E as Swords, Ht as Heart, K as Send, M as Smile, Nn as Camera, Pn as CameraOff, U as Share2, V as ShieldCheck, Z as RefreshCw, a as WifiOff, an as Eye, c as Volume2, en as Flag, g as UserCheck, gt as MicOff, h as UserPlus, ht as Mic, j as Sparkles, mn as Crown, mt as Minimize2, qt as Gift, r as X, s as VolumeX, xn as Clock, y as Trophy } from "./vendor-icons-BIibHCqH.js";
import { $n as joinFirestoreLiveViewer, G as LevelBadge, Lr as profileService, Qn as heartbeatFirestoreLiveViewer, U as StaffRoleTag, Xn as PARTY_EMPTY_ROOM_CLEANUP_MS, Yn as EMPTY_ROOM_CLEANUP_MS, Zn as liveAndRoomService, _r as openNativeAppSettings, ai as pkService, ar as subscribeFirestoreLiveViewers, cr as updateFirestoreLiveViewerCount, dr as acquireRealDeviceCamera, er as leaveFirestoreLiveViewer, gr as isNativeAndroidApp, in as isGhostModeActive, ir as subscribeFirestoreLiveViewerDoc, lr as writeFirestoreLiveHostSignal, mr as createAudioAnalyser, nr as subscribeFirestoreLiveComments, oi as getUserLevelProgress, or as syncFirestoreLiveStreamLifecycle, pr as consumeStagedLiveStream, q as AvatarWithFrame, rr as subscribeFirestoreLiveStreamDoc, si as FullScreenGiftOverlay, sr as updateFirestoreLiveLikes, tr as sendFirestoreLiveComment, ur as writeFirestoreLiveViewerSignal, xr as stopMediaStream, yr as setNativeLiveAudioMode } from "./index-Bmt4YRX6.js";
import { n as VerifiedTick, r as resolveVerificationStatus } from "./VerifiedBadge-CJaSDkN9.js";
import { t as require_jsx_runtime } from "./vendor-react-Be9Enso3.js";
import { i as hydrateGiftMetadata } from "./giftCatalog-CH2GN3zQ.js";
import { c as preloadAllGiftAssets } from "./giftMediaCache-Cbikb6h6.js";
import { n as cloudflareRtcService, r as agoraRtcService, t as rtcEngineManager } from "./rtcEngineManager-U2LFHSA6.js";
import { d as apiFetch } from "./adminAuth-C86lXIQk.js";
import { n as releasePartyScreenWakeLock, t as acquirePartyScreenWakeLock } from "./screenWakeLock-BHEzzo7F.js";
// src/components/common/LiveLeaderboardModal.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var PERIOD_OPTIONS = [
	{
		id: "hourly",
		label: "Hourly"
	},
	{
		id: "daily",
		label: "Daily"
	},
	{
		id: "weekly",
		label: "Weekly"
	},
	{
		id: "monthly",
		label: "Monthly"
	},
	{
		id: "all_time",
		label: "All-Time"
	}
];
var CATEGORY_OPTIONS = [
	{
		id: "all",
		label: "All",
		icon: Trophy
	},
	{
		id: "host",
		label: "Host",
		icon: Crown
	},
	{
		id: "gifter",
		label: "Gifter",
		icon: Gift
	},
	{
		id: "viewer",
		label: "Top Viewer",
		icon: Eye
	}
];
function formatCountdown(resetAt) {
	if (!resetAt) return "All-Time";
	const diffMs = Math.max(0, resetAt - Date.now());
	const totalMins = Math.floor(diffMs / 6e4);
	const days = Math.floor(totalMins / 1440);
	const hours = Math.floor(totalMins % 1440 / 60);
	const mins = totalMins % 60;
	if (days > 0) return `Resets ${days}d ${hours}h`;
	if (hours > 0) return `Resets ${hours}h ${mins}m`;
	return `Resets ${Math.max(1, mins)}m`;
}
function formatCompact(n) {
	if (n >= 1e6) return `${(n / 1e6).toFixed(1)}M`;
	if (n >= 1e3) return `${(n / 1e3).toFixed(1)}K`;
	return String(Math.round(n));
}
function renderMetricsSummary(entry, category) {
	const m = entry.metrics;
	if (!m) return entry.roleLabel || "";
	if (category === "gifter") return `${m.giftsCount.toLocaleString()} gifts sent`;
	if (category === "viewer") {
		const parts = [];
		if (m.giftsCoins > 0) parts.push(`🎁 ${formatCompact(m.giftsCoins)}`);
		if (m.commentsCount > 0) parts.push(`💬 ${m.commentsCount}`);
		if (m.likesCount > 0) parts.push(`❤️ ${formatCompact(m.likesCount)}`);
		if (m.watchMinutes > 0) parts.push(`⏱ ${m.watchMinutes}m`);
		return parts.length > 0 ? parts.join(" · ") : `${m.sessionsCount} joined`;
	}
	if (category === "host") {
		const parts = [];
		if (m.giftsCoins > 0) parts.push(`🎁 ${formatCompact(m.giftsCoins)}`);
		if (m.uniqueViewers > 0) parts.push(`👁 ${m.uniqueViewers}`);
		if (m.likesCount > 0) parts.push(`❤️ ${formatCompact(m.likesCount)}`);
		return parts.length > 0 ? parts.join(" · ") : entry.isLive ? "Live Now" : "Active Host";
	}
	const parts = [];
	if (entry.roleLabel) parts.push(entry.roleLabel);
	if (m.giftsCoins > 0) parts.push(`🎁 ${formatCompact(m.giftsCoins)}`);
	if (m.uniqueViewers > 0) parts.push(`👁 ${m.uniqueViewers}`);
	else if (m.commentsCount > 0) parts.push(`💬 ${m.commentsCount}`);
	return parts.join(" · ");
}
var LiveLeaderboardModal = ({ isOpen, onClose, mode, contextId, contextTitle, currentUser, onSelectUser, initialScopeTab = "this_room", initialCategory = "all" }) => {
	const [scopeTab, setScopeTab] = (0, import_react.useState)(initialScopeTab);
	const [category, setCategory] = (0, import_react.useState)(initialCategory);
	const [period, setPeriod] = (0, import_react.useState)("hourly");
	const [rankings, setRankings] = (0, import_react.useState)([]);
	const [myRank, setMyRank] = (0, import_react.useState)(null);
	const [myEntry, setMyEntry] = (0, import_react.useState)(null);
	const [resetAt, setResetAt] = (0, import_react.useState)(null);
	const [isLoading, setIsLoading] = (0, import_react.useState)(true);
	const [followedMap, setFollowedMap] = (0, import_react.useState)({});
	const refreshTimerRef = (0, import_react.useRef)(null);
	const loadBoard = (0, import_react.useCallback)(async (silent = false) => {
		if (!silent) setIsLoading(true);
		try {
			const scope = scopeTab === "global" ? "global" : mode === "solo" ? "solo" : "party";
			const data = await liveAndRoomService.fetchLeaderboard({
				scope,
				category,
				period,
				contextId: scopeTab === "this_room" ? contextId : void 0,
				userId: currentUser.id,
				limit: 50
			});
			setRankings(data.rankings);
			setMyRank(data.myRank);
			setMyEntry(data.myEntry || null);
			setResetAt(data.resetAt ?? null);
		} finally {
			if (!silent) setIsLoading(false);
		}
	}, [
		scopeTab,
		mode,
		category,
		period,
		contextId,
		currentUser.id
	]);
	(0, import_react.useEffect)(() => {
		if (!isOpen) return;
		loadBoard(false);
	}, [isOpen, loadBoard]);
	(0, import_react.useEffect)(() => {
		if (!isOpen) return;
		const unsubscribe = liveAndRoomService.addEventListener((event) => {
			if (event === "rankings:updated" || event === "rankings:config_updated" || event === "live:gift" || event === "room:gift" || event === "live:viewer_joined" || event === "room:participant_joined") {
				if (refreshTimerRef.current) clearTimeout(refreshTimerRef.current);
				refreshTimerRef.current = setTimeout(() => {
					loadBoard(true);
				}, 350);
			}
		});
		return () => {
			unsubscribe();
			if (refreshTimerRef.current) clearTimeout(refreshTimerRef.current);
		};
	}, [isOpen, loadBoard]);
	if (!isOpen) return null;
	const toggleFollow = async (userId) => {
		if (!currentUser.id || currentUser.id === "guest" || userId === currentUser.id) return;
		try {
			const res = await profileService.toggleFollow(userId, currentUser.id);
			setFollowedMap((prev) => ({
				...prev,
				[userId]: res.isFollowing
			}));
		} catch {}
	};
	const topThree = rankings.length >= 3 ? rankings.slice(0, 3) : [];
	const listEntries = rankings.length >= 3 ? rankings.slice(3) : rankings;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		onClick: onClose,
		className: "fixed inset-0 z-[70] flex items-end sm:items-center justify-center bg-black/80 backdrop-blur-md p-0 sm:p-4 animate-fade-in",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			onClick: (e) => e.stopPropagation(),
			className: "w-full max-w-lg bg-[#120722] border-t sm:border border-[#FFC84A]/35 rounded-t-3xl sm:rounded-3xl shadow-2xl flex flex-col max-h-[86vh] overflow-hidden text-white",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "px-4 pt-4 pb-3 bg-gradient-to-r from-[#281048] via-[#1C0B36] to-[#120722] border-b border-white/10 space-y-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2.5 min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "w-9 h-9 rounded-2xl bg-gradient-to-br from-[#FFC84A] to-[#F59E0B] text-[#090611] flex items-center justify-center shadow-lg shadow-[#FFC84A]/25 shrink-0",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trophy, { className: "w-5 h-5" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "text-sm sm:text-base font-black text-white truncate",
											children: scopeTab === "this_room" ? mode === "solo" ? "Live Stream Leaderboard" : "Party Room Leaderboard" : scopeTab === "mode_global" ? mode === "solo" ? "Solo Live Rankings" : "Party Rooms Rankings" : "Global App Rankings"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 text-[9px] font-black uppercase shrink-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" }), "LIVE"]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] text-[#C5B9DE] truncate",
										children: scopeTab === "this_room" && contextTitle ? contextTitle : "Real-time scores · Hosts, Gifters & Top Viewers"
									})]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-1.5 shrink-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => loadBoard(false),
									className: "w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors",
									title: "Refresh Leaderboard",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: `w-3.5 h-3.5 ${isLoading ? "animate-spin" : ""}` })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: onClose,
									className: "w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-3 gap-1 p-1 rounded-2xl bg-black/40 border border-white/10",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setScopeTab("this_room"),
									className: `py-1.5 rounded-xl text-[11px] font-extrabold transition-all ${scopeTab === "this_room" ? "bg-gradient-to-r from-[#FFC84A] to-[#F59E0B] text-[#090611] shadow" : "text-[#C5B9DE] hover:text-white"}`,
									children: mode === "solo" ? "This Live" : "This Party"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setScopeTab("mode_global"),
									className: `py-1.5 rounded-xl text-[11px] font-extrabold transition-all ${scopeTab === "mode_global" ? "bg-gradient-to-r from-[#8B20FF] to-[#F328D5] text-white shadow" : "text-[#C5B9DE] hover:text-white"}`,
									children: mode === "solo" ? "All Solo Live" : "All Parties"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setScopeTab("global"),
									className: `py-1.5 rounded-xl text-[11px] font-extrabold transition-all ${scopeTab === "global" ? "bg-gradient-to-r from-[#06B6D4] to-[#8B20FF] text-white shadow" : "text-[#C5B9DE] hover:text-white"}`,
									children: "Global App"
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid grid-cols-4 gap-1.5",
							children: CATEGORY_OPTIONS.map((cat) => {
								const Icon = cat.icon;
								const active = category === cat.id;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => setCategory(cat.id),
									className: `py-1.5 px-2 rounded-xl text-[11px] font-bold flex items-center justify-center gap-1 border transition-all ${active ? "bg-[#FA26A0]/20 border-[#FA26A0]/70 text-white shadow-sm" : "bg-white/[0.04] border-white/[0.08] text-[#B9AECF] hover:text-white"}`,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: `w-3 h-3 shrink-0 ${active ? "text-[#FFC84A]" : ""}` }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "truncate",
										children: cat.label
									})]
								}, cat.id);
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex items-center gap-1 overflow-x-auto no-scrollbar",
								children: PERIOD_OPTIONS.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setPeriod(p.id),
									className: `px-2.5 py-1 rounded-lg text-[10px] font-bold whitespace-nowrap transition-all ${period === p.id ? "bg-white text-[#120722]" : "bg-white/[0.06] text-[#C5B9DE] hover:text-white"}`,
									children: p.label
								}, p.id))
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "inline-flex items-center gap-1 text-[10px] font-mono text-[#FFC84A] shrink-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "w-3 h-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: formatCountdown(resetAt) })]
							})]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex-1 overflow-y-auto no-scrollbar p-4 space-y-3",
					children: isLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "py-14 flex flex-col items-center gap-2 text-xs text-[#B9AECF]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-7 h-7 border-2 border-[#FFC84A] border-t-transparent rounded-full animate-spin" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Loading real-time rankings..." })]
					}) : rankings.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "py-12 px-4 rounded-2xl bg-white/[0.03] border border-white/10 text-center space-y-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-9 h-9 text-[#FFC84A]/60 mx-auto" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm font-extrabold text-white",
								children: "No Ranked Activity in This Window"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-[#B9AECF] max-w-xs mx-auto leading-relaxed",
								children: "Send gifts, tap hearts, chat, or stay watching to claim the #1 spot on this live leaderboard!"
							})
						]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [topThree.length === 3 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid grid-cols-3 gap-2 items-end pt-3 pb-1",
						children: [
							topThree[1],
							topThree[0],
							topThree[2]
						].map((entry) => {
							const isFirst = entry.rank === 1;
							const verified = resolveVerificationStatus({
								user: entry.user,
								level: entry.user.level,
								vipLevel: entry.user.vipLevel,
								superVipLevel: entry.user.superVipLevel
							});
							const borderCls = isFirst ? "border-[#FFC84A]/60 bg-gradient-to-b from-[#331B0E] via-[#210E36] to-[#170928]" : entry.rank === 2 ? "border-slate-300/35 bg-[#1B0D31]" : "border-amber-600/40 bg-[#1B0D31]";
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								onClick: () => {
									onClose();
									onSelectUser(entry.user);
								},
								className: `rounded-2xl border p-2.5 flex flex-col items-center text-center cursor-pointer transition-transform hover:scale-[1.02] ${borderCls} ${isFirst ? "-mt-3 pb-3.5 shadow-lg shadow-[#FFC84A]/15" : ""}`,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: `text-[10px] font-black px-2 py-0.5 rounded-full mb-1.5 ${isFirst ? "bg-[#FFC84A] text-[#090611]" : entry.rank === 2 ? "bg-slate-200 text-[#090611]" : "bg-amber-600 text-white"}`,
										children: ["#", entry.rank]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "relative",
										children: [entry.user.avatar ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
											src: entry.user.avatar,
											alt: entry.user.name,
											referrerPolicy: "no-referrer",
											className: `rounded-full object-cover ring-2 ${isFirst ? "w-14 h-14 ring-[#FFC84A]" : "w-11 h-11 ring-white/25"}`
										}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: `rounded-full bg-[#2A1548] flex items-center justify-center font-black text-white ring-2 ${isFirst ? "w-14 h-14 text-lg ring-[#FFC84A]" : "w-11 h-11 text-sm ring-white/25"}`,
											children: (entry.user.name || "U").charAt(0).toUpperCase()
										}), entry.isLive && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "absolute -bottom-1 left-1/2 -translate-x-1/2 px-1.5 py-[1px] rounded bg-rose-600 text-[8px] font-black text-white uppercase",
											children: "LIVE"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-center gap-1 mt-2 max-w-full",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[11px] font-extrabold text-white truncate",
											children: entry.user.name
										}), verified.tier !== "none" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VerifiedTick, {
											tier: verified.tier,
											size: "xs"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[10px] font-mono font-black text-[#FFC84A] mt-0.5 tabular-nums",
										children: entry.score
									})
								]
							}, entry.user.id);
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "space-y-2",
						children: listEntries.map((entry) => {
							const isFollowed = followedMap[entry.user.id] ?? entry.user.isFollowing;
							const verified = resolveVerificationStatus({
								user: entry.user,
								level: entry.user.level,
								vipLevel: entry.user.vipLevel,
								superVipLevel: entry.user.superVipLevel
							});
							const badgeCls = entry.rank === 1 ? "bg-[#FFC84A] text-[#090611] border-[#FFC84A]" : entry.rank === 2 ? "bg-slate-200 text-[#090611] border-slate-200" : entry.rank === 3 ? "bg-amber-600 text-white border-amber-500" : "bg-white/[0.06] text-[#D7CEEB] border-white/10";
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								onClick: () => {
									onClose();
									onSelectUser(entry.user);
								},
								className: `p-2.5 rounded-2xl border flex items-center justify-between gap-2.5 cursor-pointer transition-all ${entry.user.id === currentUser.id ? "bg-[#281249] border-[#FA26A0]/50" : "bg-white/[0.04] hover:bg-white/[0.08] border-white/[0.08]"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2.5 min-w-0",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: `w-7 h-7 rounded-full border flex items-center justify-center font-mono text-xs font-black shrink-0 ${badgeCls}`,
											children: entry.rank
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "relative shrink-0",
											children: [entry.user.avatar ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
												src: entry.user.avatar,
												alt: entry.user.name,
												referrerPolicy: "no-referrer",
												className: "w-10 h-10 rounded-full object-cover ring-1 ring-white/20"
											}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "w-10 h-10 rounded-full bg-[#2A1548] flex items-center justify-center text-xs font-black text-white",
												children: (entry.user.name || "U").charAt(0).toUpperCase()
											}), entry.isLive && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-rose-500 ring-2 ring-[#120722]" })]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "min-w-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-1.5",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-xs font-extrabold text-white truncate",
														children: entry.user.name
													}),
													verified.tier !== "none" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VerifiedTick, {
														tier: verified.tier,
														size: "xs"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LevelBadge, {
														level: entry.user.level || 0,
														size: "xs"
													})
												]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-[10px] text-[#B9AECF] truncate mt-0.5",
												children: renderMetricsSummary(entry, category)
											})]
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2 shrink-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xs font-mono font-black text-[#FFC84A] tabular-nums",
										children: entry.score
									}), entry.user.id !== currentUser.id && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: (e) => {
											e.stopPropagation();
											toggleFollow(entry.user.id);
										},
										className: `w-7 h-7 rounded-full flex items-center justify-center transition-all ${isFollowed ? "bg-white/10 text-[#C5B9DE]" : "bg-gradient-to-r from-[#8B20FF] to-[#F328D5] text-white"}`,
										title: isFollowed ? "Following" : "Follow",
										children: isFollowed ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserCheck, { className: "w-3.5 h-3.5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserPlus, { className: "w-3.5 h-3.5" })
									})]
								})]
							}, entry.user.id);
						})
					})] })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "px-4 py-3 bg-[#1A0B30] border-t border-white/10 flex items-center justify-between gap-2 text-xs",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2 min-w-0",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flame, { className: "w-4 h-4 text-[#FA26A0] shrink-0" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[#C5B9DE] font-semibold",
								children: "Your Rank:"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-mono font-black text-[#FFC84A]",
								children: myRank ? `#${myRank}` : "Unranked"
							}),
							myEntry && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-[11px] font-mono text-white/80 truncate",
								children: ["· ", myEntry.score]
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "inline-flex items-center gap-1 text-[10px] text-[#B9AECF] shrink-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Radio, { className: "w-3 h-3 text-emerald-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Auto-sync" })]
					})]
				})
			]
		})
	});
};
// src/components/common/PingLatencyIndicator.tsx
function getQualityPresentation(ping) {
	if (!ping) return {
		label: "Checking",
		activeBars: 0,
		iconColorClass: "text-white/65",
		buttonToneClass: "text-white/80 border-white/15 bg-black/55 hover:bg-black/75",
		labelToneClass: "text-white/75"
	};
	switch (ping.status) {
		case "good": return {
			label: "Good",
			activeBars: 3,
			iconColorClass: "text-emerald-400",
			buttonToneClass: "text-emerald-300 border-emerald-400/35 bg-black/60 hover:bg-black/75",
			labelToneClass: "text-emerald-300"
		};
		case "moderate": return {
			label: "Fair",
			activeBars: 2,
			iconColorClass: "text-amber-400",
			buttonToneClass: "text-amber-300 border-amber-400/40 bg-amber-950/65 hover:bg-amber-950/80",
			labelToneClass: "text-amber-300"
		};
		case "high": return {
			label: "Poor",
			activeBars: 1,
			iconColorClass: "text-rose-400",
			buttonToneClass: "text-rose-300 border-rose-400/45 bg-rose-950/75 hover:bg-rose-950/90",
			labelToneClass: "text-rose-300"
		};
		default: return {
			label: "Offline",
			activeBars: 0,
			iconColorClass: "text-rose-400",
			buttonToneClass: "text-rose-300 border-rose-500/50 bg-rose-950/80 hover:bg-rose-950/95",
			labelToneClass: "text-rose-400"
		};
	}
}
var SignalBarsIcon = ({ activeBars, colorClass, isProbing }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
	viewBox: "0 0 14 12",
	fill: "none",
	"aria-hidden": "true",
	className: `w-3.5 h-3 shrink-0 transition-opacity duration-150 ${isProbing ? "opacity-65" : "opacity-100"}`,
	children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
			x: "1",
			y: "7.5",
			width: "2.6",
			height: "3.5",
			rx: "0.9",
			className: activeBars >= 1 ? `fill-current ${colorClass}` : "fill-white/25"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
			x: "5.7",
			y: "4.5",
			width: "2.6",
			height: "6.5",
			rx: "0.9",
			className: activeBars >= 2 ? `fill-current ${colorClass}` : "fill-white/25"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
			x: "10.4",
			y: "1",
			width: "2.6",
			height: "10",
			rx: "0.9",
			className: activeBars >= 3 ? `fill-current ${colorClass}` : "fill-white/25"
		})
	]
});
/**
* Header connection quality & live RTT latency indicator powered by `liveAndRoomService`.
* Displays a color-coded signal icon (green/yellow/red) and live ping in ms, with an
* expandable diagnostics popover on tap.
*/
var PingLatencyIndicator = ({ intervalMs = 8e3, className = "" }) => {
	const [ping, setPing] = (0, import_react.useState)(() => liveAndRoomService.getLastPing());
	const [isProbing, setIsProbing] = (0, import_react.useState)(false);
	const [isPopoverOpen, setIsPopoverOpen] = (0, import_react.useState)(false);
	const containerRef = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		const unsubscribe = liveAndRoomService.subscribeLatency((measurement) => {
			setPing(measurement);
		});
		const stopMonitor = liveAndRoomService.startPingMonitor(intervalMs);
		return () => {
			unsubscribe();
			stopMonitor();
		};
	}, [intervalMs]);
	(0, import_react.useEffect)(() => {
		if (!isPopoverOpen) return;
		const handlePointerDown = (event) => {
			if (containerRef.current && event.target instanceof Node && !containerRef.current.contains(event.target)) setIsPopoverOpen(false);
		};
		const handleKeyDown = (event) => {
			if (event.key === "Escape") setIsPopoverOpen(false);
		};
		document.addEventListener("mousedown", handlePointerDown);
		document.addEventListener("touchstart", handlePointerDown);
		document.addEventListener("keydown", handleKeyDown);
		return () => {
			document.removeEventListener("mousedown", handlePointerDown);
			document.removeEventListener("touchstart", handlePointerDown);
			document.removeEventListener("keydown", handleKeyDown);
		};
	}, [isPopoverOpen]);
	const runProbe = async () => {
		if (isProbing) return;
		setIsProbing(true);
		try {
			const latest = await liveAndRoomService.ping({ logToConsole: true });
			setPing(latest);
		} finally {
			setIsProbing(false);
		}
	};
	const handleToggle = (e) => {
		e.stopPropagation();
		const nextOpen = !isPopoverOpen;
		setIsPopoverOpen(nextOpen);
		if (nextOpen) runProbe();
	};
	const quality = getQualityPresentation(ping);
	const isOffline = ping?.status === "offline";
	const rttDisplay = ping === null ? "--" : ping.rttMs !== null ? `${ping.rttMs}ms` : "OFF";
	const ariaSummary = ping ? `Connection ${quality.label}: ${ping.rttMs !== null ? `${ping.rttMs}ms` : "Offline"} via ${ping.transport.toUpperCase()}${ping.avgRttMs !== null ? `, average ${ping.avgRttMs}ms` : ""}${ping.jitterMs !== null ? `, jitter ${ping.jitterMs}ms` : ""}` : "Checking connection quality";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		ref: containerRef,
		className: `relative shrink-0 ${className}`,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
			type: "button",
			onClick: handleToggle,
			title: ariaSummary,
			"aria-label": ariaSummary,
			"aria-expanded": isPopoverOpen,
			className: `flex items-center gap-1.5 px-2 h-7 sm:h-8 rounded-full border backdrop-blur-md text-[10px] sm:text-[11px] font-mono font-bold tabular-nums whitespace-nowrap shrink-0 transition-colors duration-150 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 ${quality.buttonToneClass}`,
			children: [isOffline ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WifiOff, {
				className: `w-3.5 h-3.5 shrink-0 ${quality.iconColorClass}`,
				"aria-hidden": "true"
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SignalBarsIcon, {
				activeBars: quality.activeBars,
				colorClass: quality.iconColorClass,
				isProbing
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "leading-none tracking-tight",
				children: rttDisplay
			})]
		}), isPopoverOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			role: "dialog",
			"aria-label": "Connection Quality Details",
			onClick: (e) => e.stopPropagation(),
			className: "absolute right-0 top-full mt-1.5 z-50 w-56 p-3 rounded-2xl bg-[#120722]/95 backdrop-blur-xl border border-white/15 shadow-2xl text-left text-xs text-white",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between gap-2 pb-2 mb-2 border-b border-white/10",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-1.5 min-w-0",
						children: [isOffline ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WifiOff, { className: `w-3.5 h-3.5 shrink-0 ${quality.iconColorClass}` }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SignalBarsIcon, {
							activeBars: quality.activeBars,
							colorClass: quality.iconColorClass,
							isProbing
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: `font-bold truncate ${quality.labelToneClass}`,
							children: [quality.label, " Connection"]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-[10px] font-mono uppercase text-white/60 shrink-0",
						children: ping?.transport?.toUpperCase() || "WS"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-3 gap-1.5 font-mono tabular-nums text-center",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "bg-white/5 rounded-lg py-1.5 px-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "block text-[9px] text-white/60",
								children: "RTT"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-bold text-[11px] text-white",
								children: rttDisplay
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "bg-white/5 rounded-lg py-1.5 px-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "block text-[9px] text-white/60",
								children: "AVG"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-bold text-[11px] text-white",
								children: ping?.avgRttMs != null ? `${ping.avgRttMs}ms` : "--"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "bg-white/5 rounded-lg py-1.5 px-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "block text-[9px] text-white/60",
								children: "JITTER"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-bold text-[11px] text-white",
								children: ping?.jitterMs != null ? `${ping.jitterMs}ms` : "--"
							})]
						})
					]
				}),
				(ping?.status === "high" || ping?.status === "offline") && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-[11px] leading-snug text-rose-300 font-medium",
					children: ping.status === "offline" ? "Server unreachable. Reconnecting automatically." : "High latency (>300ms) may slow gift delivery."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-2.5 pt-2 border-t border-white/10 flex items-center justify-between gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-[10px] text-white/55 font-mono",
						children: "lenzoPing()"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => void runProbe(),
						disabled: isProbing,
						className: "inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 disabled:opacity-50 text-[11px] font-semibold text-white whitespace-nowrap transition-colors",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: `w-3 h-3 ${isProbing ? "animate-spin" : ""}` }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isProbing ? "Testing" : "Test Ping" })]
					})]
				})
			]
		})]
	});
};
// src/utils/webrtcMediaService.ts
var DEFAULT_ICE_SERVERS = [
	{ urls: "stun:stun.l.google.com:19302" },
	{ urls: "stun:stun1.l.google.com:19302" },
	{ urls: "stun:stun2.l.google.com:19302" },
	{ urls: "stun:openrelay.metered.ca:80" },
	{
		urls: [
			"turn:openrelay.metered.ca:80",
			"turn:openrelay.metered.ca:80?transport=tcp",
			"turn:openrelay.metered.ca:443",
			"turn:openrelay.metered.ca:443?transport=tcp",
			"turns:openrelay.metered.ca:443?transport=tcp"
		],
		username: "openrelayproject",
		credential: "openrelayproject"
	}
];
function makeSessionId(prefix = "rtc") {
	return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
}
function iceKey(c) {
	return `${c.candidate || ""}|${c.sdpMid || ""}|${c.sdpMLineIndex ?? ""}`;
}
/**
* Dual-Transport Real-Time WebRTC Media Engine:
* - Primary signaling over Lenzo WebSocket (/ws)
* - Automatic parallel failover over Cloud Firestore subcollections
*   (works 24/7 even if the Railway HTTP/WS backend is down/502)
* - Full STUN + TURN relay configuration for real mobile 4G/5G CGNAT devices
*/
var WebRtcMediaService = class {
	constructor() {
		this.cachedIceServers = DEFAULT_ICE_SERVERS;
		this.iceFetchAttempted = false;
		this.liveMode = "idle";
		this.liveStreamId = null;
		this.liveUserId = null;
		this.liveHostUserId = null;
		this.liveViewerUser = null;
		this.liveLocalStream = null;
		this.liveHostPeers = /* @__PURE__ */ new Map();
		this.liveHostPendingIce = /* @__PURE__ */ new Map();
		this.liveHostSeenViewerIce = /* @__PURE__ */ new Map();
		this.liveHostOutboundIce = /* @__PURE__ */ new Map();
		this.liveHostIceFlushTimers = /* @__PURE__ */ new Map();
		this.liveHostAnsweredSessions = /* @__PURE__ */ new Map();
		this.liveHostOfferedSessions = /* @__PURE__ */ new Map();
		this.liveWaitingViewers = /* @__PURE__ */ new Set();
		this.liveViewerPc = null;
		this.liveViewerPendingIce = [];
		this.liveViewerSeenHostIce = /* @__PURE__ */ new Set();
		this.liveViewerOutboundIce = [];
		this.liveViewerIceFlushTimer = null;
		this.liveViewerSessionId = "";
		this.liveViewerHandledOfferSession = "";
		this.liveViewerCallbacks = null;
		this.liveViewerRetryTimer = null;
		this.liveViewerRetryCount = 0;
		this.liveStartedAt = 0;
		this.liveViewerLastOfferAt = 0;
		this.liveUnsubscribeWs = null;
		this.liveUnsubscribeFs = null;
	}
	getRtcConfig() {
		return {
			iceServers: this.cachedIceServers,
			iceCandidatePoolSize: 8,
			bundlePolicy: "max-bundle",
			rtcpMuxPolicy: "require"
		};
	}
	async refreshIceServers() {
		if (this.iceFetchAttempted) return;
		this.iceFetchAttempted = true;
		const controller = new AbortController();
		const timeoutId = setTimeout(() => controller.abort(), 2500);
		try {
			const res = await apiFetch("/api/rtc/ice-servers", { signal: controller.signal });
			if (res.ok && res.headers.get("content-type")?.includes("application/json")) {
				const data = await res.json();
				if (Array.isArray(data.iceServers) && data.iceServers.length > 0) this.cachedIceServers = data.iceServers;
			}
		} catch {} finally {
			clearTimeout(timeoutId);
		}
	}
	hasLiveMediaTracks(stream) {
		if (!stream) return false;
		return stream.getTracks().some((t) => t.readyState === "live");
	}
	isLiveHostActive(streamId) {
		if (this.liveMode !== "host") return false;
		return streamId ? this.liveStreamId === streamId : Boolean(this.liveStreamId);
	}
	isLiveViewerActive(streamId) {
		if (this.liveMode !== "viewer") return false;
		return streamId ? this.liveStreamId === streamId : Boolean(this.liveStreamId);
	}
	startLiveHost(streamId, hostUserId, localStream) {
		this.stopLive();
		if (typeof RTCPeerConnection === "undefined") return;
		this.refreshIceServers();
		this.liveMode = "host";
		this.liveStreamId = streamId;
		this.liveUserId = hostUserId;
		this.liveHostUserId = hostUserId;
		this.liveLocalStream = localStream;
		this.liveStartedAt = Date.now();
		this.liveUnsubscribeWs = liveAndRoomService.addEventListener((event, payload) => {
			if (this.liveMode !== "host" || !payload || payload.streamId !== this.liveStreamId) return;
			const fromUserId = String(payload.fromUserId || "");
			if (!fromUserId || fromUserId === this.liveUserId) return;
			if (event === "webrtc:viewer_ready") {
				const sessionId = String(payload.sessionId || makeSessionId("ws"));
				this.handleViewerReadyOnHost(fromUserId, sessionId);
			} else if (event === "webrtc:answer" && payload.sdp) this.handleLiveHostAnswer(fromUserId, payload.sdp, payload.sessionId);
			else if (event === "webrtc:ice" && payload.candidate) this.handleLiveHostIce(fromUserId, payload.candidate);
			else if (event === "webrtc:peer_left") {
				this.liveWaitingViewers.delete(fromUserId);
				this.closeLiveHostPeer(fromUserId);
			}
		});
		this.liveUnsubscribeFs = subscribeFirestoreLiveViewers(streamId, (_viewers, rawDocs) => {
			if (this.liveMode !== "host" || this.liveStreamId !== streamId) return;
			const activeIds = /* @__PURE__ */ new Set();
			rawDocs.forEach((vDoc, docId) => {
				const viewerId = String(vDoc.userId || docId);
				if (!viewerId || viewerId === this.liveUserId || vDoc.isHost) return;
				activeIds.add(viewerId);
				const reqSession = vDoc.rtcSessionId || "";
				const offeredSession = this.liveHostOfferedSessions.get(viewerId) || "";
				const existingPc = this.liveHostPeers.get(viewerId);
				const existingHealthy = Boolean(existingPc && (existingPc.connectionState === "connected" || existingPc.iceConnectionState === "connected" || existingPc.iceConnectionState === "completed"));
				if (reqSession && reqSession !== offeredSession && !existingHealthy) this.handleViewerReadyOnHost(viewerId, reqSession);
				else if (!reqSession && !existingPc && !this.liveWaitingViewers.has(viewerId)) this.handleViewerReadyOnHost(viewerId, makeSessionId("fs_auto"));
				const activeOffered = this.liveHostOfferedSessions.get(viewerId);
				if (vDoc.rtcAnswer && vDoc.rtcAnswer.sdp && activeOffered && (!vDoc.rtcAnswerSessionId || vDoc.rtcAnswerSessionId === activeOffered)) {
					const ansKey = vDoc.rtcAnswerSessionId || activeOffered;
					if (this.liveHostAnsweredSessions.get(viewerId) !== ansKey) this.handleLiveHostAnswer(viewerId, vDoc.rtcAnswer, ansKey);
				}
				if (Array.isArray(vDoc.rtcViewerIce) && vDoc.rtcViewerIce.length > 0) for (const cand of vDoc.rtcViewerIce) this.handleLiveHostIce(viewerId, cand);
			});
			Array.from(this.liveHostPeers.keys()).forEach((peerId) => {
				const pc = this.liveHostPeers.get(peerId);
				if (!activeIds.has(peerId) && pc && (pc.connectionState === "disconnected" || pc.connectionState === "failed")) this.closeLiveHostPeer(peerId);
			});
		});
		liveAndRoomService.sendSignal({
			signalType: "webrtc:host_ready",
			fromUserId: hostUserId,
			streamId,
			payload: { hasStream: this.hasLiveMediaTracks(localStream) }
		});
	}
	async handleViewerReadyOnHost(viewerId, sessionId) {
		if (this.liveMode !== "host" || !viewerId || viewerId === this.liveUserId) return;
		if (!this.hasLiveMediaTracks(this.liveLocalStream)) {
			this.liveWaitingViewers.add(viewerId);
			return;
		}
		this.liveWaitingViewers.delete(viewerId);
		await this.createLiveHostOffer(viewerId, sessionId);
	}
	sendOfferToViewer(viewerId) {
		if (this.liveMode !== "host" || !viewerId || viewerId === this.liveUserId) return;
		const existing = this.liveHostPeers.get(viewerId);
		if (existing && (existing.connectionState === "connected" || existing.connectionState === "connecting")) return;
		this.handleViewerReadyOnHost(viewerId, makeSessionId("host_push"));
	}
	updateLiveHostStream(newStream) {
		if (this.liveMode !== "host") return;
		this.liveLocalStream = newStream;
		if (!this.hasLiveMediaTracks(newStream)) return;
		const newVideoTrack = newStream?.getVideoTracks().find((t) => t.readyState === "live") || null;
		const newAudioTrack = newStream?.getAudioTracks().find((t) => t.readyState === "live") || null;
		this.liveHostPeers.forEach((pc, viewerId) => {
			const transceivers = pc.getTransceivers();
			const videoSender = pc.getSenders().find((s) => s.track?.kind === "video") || transceivers.find((t) => t.receiver.track?.kind === "video")?.sender;
			const audioSender = pc.getSenders().find((s) => s.track?.kind === "audio") || transceivers.find((t) => t.receiver.track?.kind === "audio")?.sender;
			let needsRenegotiate = false;
			if (newVideoTrack) {
				if (videoSender) videoSender.replaceTrack(newVideoTrack).catch(() => {
					this.createLiveHostOffer(viewerId, makeSessionId("reneg"));
				});
				else needsRenegotiate = true;
			}
			if (newAudioTrack) {
				if (audioSender) audioSender.replaceTrack(newAudioTrack).catch(() => {
					this.createLiveHostOffer(viewerId, makeSessionId("reneg"));
				});
				else needsRenegotiate = true;
			}
			if (needsRenegotiate || !videoSender && !audioSender) this.createLiveHostOffer(viewerId, makeSessionId("reneg"));
		});
		if (this.liveWaitingViewers.size > 0) {
			const queued = Array.from(this.liveWaitingViewers);
			this.liveWaitingViewers.clear();
			queued.forEach((viewerId) => {
				this.createLiveHostOffer(viewerId, makeSessionId("ready_push"));
			});
		}
		if (this.liveStreamId && this.liveUserId) liveAndRoomService.sendSignal({
			signalType: "webrtc:host_ready",
			fromUserId: this.liveUserId,
			streamId: this.liveStreamId,
			payload: { hasStream: true }
		});
	}
	scheduleHostIceFlush(viewerId, offerSessionId) {
		if (this.liveHostIceFlushTimers.has(viewerId)) return;
		const timer = setTimeout(() => {
			this.liveHostIceFlushTimers.delete(viewerId);
			if (this.liveMode !== "host" || !this.liveStreamId) return;
			if (this.liveHostOfferedSessions.get(viewerId) !== offerSessionId) return;
			const batch = this.liveHostOutboundIce.get(viewerId);
			if (!batch || batch.length === 0) return;
			writeFirestoreLiveHostSignal(this.liveStreamId, viewerId, {
				rtcOfferSessionId: offerSessionId,
				rtcHostIce: batch.slice(0, 32)
			});
		}, 260);
		this.liveHostIceFlushTimers.set(viewerId, timer);
	}
	async createLiveHostOffer(viewerId, offerSessionId) {
		if (!this.liveStreamId || !this.liveUserId || !this.hasLiveMediaTracks(this.liveLocalStream)) {
			this.liveWaitingViewers.add(viewerId);
			return;
		}
		this.closeLiveHostPeer(viewerId);
		this.liveHostOfferedSessions.set(viewerId, offerSessionId);
		this.liveHostAnsweredSessions.delete(viewerId);
		this.liveHostOutboundIce.set(viewerId, []);
		this.liveHostSeenViewerIce.set(viewerId, /* @__PURE__ */ new Set());
		const pc = new RTCPeerConnection(this.getRtcConfig());
		this.liveHostPeers.set(viewerId, pc);
		this.liveHostPendingIce.set(viewerId, []);
		const stream = this.liveLocalStream;
		stream.getTracks().forEach((track) => {
			if (track.readyState === "live") pc.addTrack(track, stream);
		});
		pc.onicecandidate = (ev) => {
			if (ev.candidate && this.liveStreamId && this.liveUserId) {
				const candJson = ev.candidate.toJSON();
				liveAndRoomService.sendSignal({
					signalType: "webrtc:ice",
					fromUserId: this.liveUserId,
					targetUserId: viewerId,
					streamId: this.liveStreamId,
					payload: {
						candidate: candJson,
						sessionId: offerSessionId
					}
				});
				const out = this.liveHostOutboundIce.get(viewerId) || [];
				out.push(candJson);
				this.liveHostOutboundIce.set(viewerId, out);
				this.scheduleHostIceFlush(viewerId, offerSessionId);
			}
		};
		pc.onconnectionstatechange = () => {
			if (pc.connectionState === "failed" || pc.connectionState === "closed") this.closeLiveHostPeer(viewerId);
		};
		try {
			const offer = await pc.createOffer();
			await pc.setLocalDescription(offer);
			const localSdp = {
				type: pc.localDescription?.type || offer.type,
				sdp: pc.localDescription?.sdp || offer.sdp
			};
			liveAndRoomService.sendSignal({
				signalType: "webrtc:offer",
				fromUserId: this.liveUserId,
				targetUserId: viewerId,
				streamId: this.liveStreamId,
				payload: {
					sdp: localSdp,
					sessionId: offerSessionId
				}
			});
			writeFirestoreLiveHostSignal(this.liveStreamId, viewerId, {
				rtcOffer: localSdp,
				rtcOfferSessionId: offerSessionId,
				rtcHostIce: [],
				rtcHostCameraOn: stream.getVideoTracks().some((t) => t.readyState === "live" && t.enabled)
			});
		} catch (err) {
			console.warn("[WebRTC Live Host] Offer creation error:", err);
			this.closeLiveHostPeer(viewerId);
		}
	}
	async handleLiveHostAnswer(viewerId, sdp, sessionKey) {
		const pc = this.liveHostPeers.get(viewerId);
		if (!pc) return;
		const expectedSession = this.liveHostOfferedSessions.get(viewerId);
		if (sessionKey && expectedSession && sessionKey !== expectedSession) return;
		try {
			if (pc.signalingState === "have-local-offer") {
				await pc.setRemoteDescription(new RTCSessionDescription(sdp));
				if (sessionKey) this.liveHostAnsweredSessions.set(viewerId, sessionKey);
				const queued = this.liveHostPendingIce.get(viewerId) || [];
				this.liveHostPendingIce.set(viewerId, []);
				for (const cand of queued) await pc.addIceCandidate(new RTCIceCandidate(cand)).catch(() => {});
			}
		} catch (err) {
			console.warn("[WebRTC Live Host] Answer error:", err);
		}
	}
	async handleLiveHostIce(viewerId, candidate) {
		const pc = this.liveHostPeers.get(viewerId);
		if (!pc || !candidate?.candidate) return;
		const seen = this.liveHostSeenViewerIce.get(viewerId) || /* @__PURE__ */ new Set();
		const key = iceKey(candidate);
		if (seen.has(key)) return;
		seen.add(key);
		this.liveHostSeenViewerIce.set(viewerId, seen);
		if (pc.remoteDescription && pc.remoteDescription.type) await pc.addIceCandidate(new RTCIceCandidate(candidate)).catch(() => {});
		else {
			const list = this.liveHostPendingIce.get(viewerId) || [];
			list.push(candidate);
			this.liveHostPendingIce.set(viewerId, list);
		}
	}
	closeLiveHostPeer(viewerId) {
		const timer = this.liveHostIceFlushTimers.get(viewerId);
		if (timer) {
			clearTimeout(timer);
			this.liveHostIceFlushTimers.delete(viewerId);
		}
		const pc = this.liveHostPeers.get(viewerId);
		if (pc) {
			try {
				pc.onicecandidate = null;
				pc.onconnectionstatechange = null;
				pc.close();
			} catch {}
			this.liveHostPeers.delete(viewerId);
		}
		this.liveHostPendingIce.delete(viewerId);
		this.liveHostOutboundIce.delete(viewerId);
		this.liveHostSeenViewerIce.delete(viewerId);
	}
	startLiveViewer(streamId, viewerUserId, hostUserId, callbacks, viewerUser) {
		this.stopLive();
		if (typeof RTCPeerConnection === "undefined") {
			callbacks.onStatusChange?.("failed");
			return;
		}
		this.refreshIceServers();
		this.liveMode = "viewer";
		this.liveStreamId = streamId;
		this.liveUserId = viewerUserId;
		this.liveHostUserId = hostUserId;
		this.liveViewerUser = viewerUser || null;
		this.liveViewerCallbacks = callbacks;
		this.liveViewerRetryCount = 0;
		this.liveViewerSessionId = makeSessionId("vw");
		this.liveViewerHandledOfferSession = "";
		this.liveStartedAt = Date.now();
		this.liveViewerLastOfferAt = 0;
		callbacks.onStatusChange?.("connecting");
		this.liveUnsubscribeWs = liveAndRoomService.addEventListener((event, payload) => {
			if (this.liveMode !== "viewer" || !payload || payload.streamId !== this.liveStreamId) return;
			const fromUserId = String(payload.fromUserId || "");
			if (!fromUserId || fromUserId === this.liveUserId) return;
			if (event === "webrtc:host_ready") {
				if (!Boolean(this.liveViewerPc && (this.liveViewerPc.connectionState === "connected" || this.liveViewerPc.iceConnectionState === "connected" || this.liveViewerPc.iceConnectionState === "completed"))) this.requestOfferFromHost();
			} else if (event === "webrtc:offer" && payload.sdp) {
				const offerSession = String(payload.sessionId || `ws_${Date.now()}`);
				this.handleLiveViewerOffer(fromUserId, payload.sdp, offerSession);
			} else if (event === "webrtc:ice" && payload.candidate) this.handleLiveViewerIce(payload.candidate);
		});
		this.liveUnsubscribeFs = subscribeFirestoreLiveViewerDoc(streamId, viewerUserId, (vDoc) => {
			if (this.liveMode !== "viewer" || this.liveStreamId !== streamId || !vDoc) return;
			if (vDoc.rtcHostUpdatedAt && vDoc.rtcHostUpdatedAt < this.liveStartedAt - 15e3) return;
			const offerSession = vDoc.rtcOfferSessionId || "";
			if (vDoc.rtcOffer && vDoc.rtcOffer.sdp && offerSession && offerSession !== this.liveViewerHandledOfferSession) this.handleLiveViewerOffer(hostUserId, vDoc.rtcOffer, offerSession);
			if (Array.isArray(vDoc.rtcHostIce) && vDoc.rtcHostIce.length > 0) for (const cand of vDoc.rtcHostIce) this.handleLiveViewerIce(cand);
		});
		this.requestOfferFromHost();
		this.liveViewerRetryTimer = setInterval(() => {
			if (this.liveMode !== "viewer") {
				this.clearLiveViewerRetry();
				return;
			}
			const pc = this.liveViewerPc;
			if (pc && (pc.connectionState === "connected" || pc.iceConnectionState === "connected" || pc.iceConnectionState === "completed")) {
				this.clearLiveViewerRetry();
				return;
			}
			if (pc && (pc.connectionState === "connecting" || pc.iceConnectionState === "checking") && Date.now() - this.liveViewerLastOfferAt < 1e4) return;
			this.liveViewerRetryCount += 1;
			if (this.liveViewerRetryCount > 10) {
				this.clearLiveViewerRetry();
				return;
			}
			this.requestOfferFromHost();
		}, 5e3);
	}
	requestOfferFromHost() {
		if (this.liveMode !== "viewer" || !this.liveStreamId || !this.liveUserId) return;
		this.liveViewerSessionId = makeSessionId("vw");
		this.liveViewerHandledOfferSession = "";
		this.liveViewerLastOfferAt = 0;
		liveAndRoomService.sendSignal({
			signalType: "webrtc:viewer_ready",
			fromUserId: this.liveUserId,
			targetUserId: this.liveHostUserId || void 0,
			streamId: this.liveStreamId,
			payload: {
				ready: true,
				sessionId: this.liveViewerSessionId
			}
		});
		writeFirestoreLiveViewerSignal(this.liveStreamId, this.liveViewerUser, {
			rtcSessionId: this.liveViewerSessionId,
			rtcReadyAt: Date.now(),
			rtcAnswer: null,
			rtcAnswerSessionId: "",
			rtcViewerIce: []
		});
	}
	scheduleViewerIceFlush(answerSessionId) {
		if (this.liveViewerIceFlushTimer) return;
		this.liveViewerIceFlushTimer = setTimeout(() => {
			this.liveViewerIceFlushTimer = null;
			if (this.liveMode !== "viewer" || !this.liveStreamId) return;
			if (this.liveViewerOutboundIce.length === 0) return;
			writeFirestoreLiveViewerSignal(this.liveStreamId, this.liveViewerUser, {
				rtcAnswerSessionId: answerSessionId,
				rtcViewerIce: this.liveViewerOutboundIce.slice(0, 32)
			});
		}, 260);
	}
	async handleLiveViewerOffer(hostId, sdp, offerSessionId) {
		if (!this.liveStreamId || !this.liveUserId) return;
		if (offerSessionId && this.liveViewerHandledOfferSession === offerSessionId) return;
		this.liveViewerHandledOfferSession = offerSessionId;
		this.liveViewerLastOfferAt = Date.now();
		if (this.liveViewerIceFlushTimer) {
			clearTimeout(this.liveViewerIceFlushTimer);
			this.liveViewerIceFlushTimer = null;
		}
		if (this.liveViewerPc) {
			try {
				this.liveViewerPc.onicecandidate = null;
				this.liveViewerPc.ontrack = null;
				this.liveViewerPc.onconnectionstatechange = null;
				this.liveViewerPc.oniceconnectionstatechange = null;
				this.liveViewerPc.close();
			} catch {}
			this.liveViewerPc = null;
		}
		const pc = new RTCPeerConnection(this.getRtcConfig());
		this.liveViewerPc = pc;
		this.liveViewerPendingIce = [];
		this.liveViewerSeenHostIce = /* @__PURE__ */ new Set();
		this.liveViewerOutboundIce = [];
		const remoteStream = new MediaStream();
		const emitRemoteSnapshot = () => {
			pc.getReceivers().forEach((r) => {
				if (r.track && r.track.readyState === "live" && !remoteStream.getTracks().some((t) => t.id === r.track.id)) remoteStream.addTrack(r.track);
			});
			if (remoteStream.getTracks().some((t) => t.readyState === "live")) {
				const snapshotStream = new MediaStream(remoteStream.getTracks());
				this.liveViewerCallbacks?.onRemoteStream(snapshotStream);
				this.liveViewerCallbacks?.onStatusChange?.("connected");
				this.clearLiveViewerRetry();
			}
		};
		pc.ontrack = (ev) => {
			if (ev.track && ev.track.readyState !== "ended") {
				if (!remoteStream.getTracks().some((t) => t.id === ev.track.id)) remoteStream.addTrack(ev.track);
			}
			if (ev.streams && ev.streams[0]) ev.streams[0].getTracks().forEach((t) => {
				if (t.readyState !== "ended" && !remoteStream.getTracks().some((x) => x.id === t.id)) remoteStream.addTrack(t);
			});
			emitRemoteSnapshot();
		};
		pc.onicecandidate = (ev) => {
			if (ev.candidate && this.liveStreamId && this.liveUserId) {
				const candJson = ev.candidate.toJSON();
				liveAndRoomService.sendSignal({
					signalType: "webrtc:ice",
					fromUserId: this.liveUserId,
					targetUserId: hostId,
					streamId: this.liveStreamId,
					payload: {
						candidate: candJson,
						sessionId: offerSessionId
					}
				});
				this.liveViewerOutboundIce.push(candJson);
				this.scheduleViewerIceFlush(offerSessionId);
			}
		};
		pc.oniceconnectionstatechange = () => {
			const iceState = pc.iceConnectionState;
			if (iceState === "connected" || iceState === "completed") emitRemoteSnapshot();
			else if (iceState === "failed") this.liveViewerCallbacks?.onStatusChange?.("failed");
		};
		pc.onconnectionstatechange = () => {
			const state = pc.connectionState;
			if (state === "connected") emitRemoteSnapshot();
			else if (state === "connecting") this.liveViewerCallbacks?.onStatusChange?.("connecting");
			else if (state === "disconnected") this.liveViewerCallbacks?.onStatusChange?.("reconnecting");
			else if (state === "failed") this.liveViewerCallbacks?.onStatusChange?.("failed");
		};
		try {
			await pc.setRemoteDescription(new RTCSessionDescription(sdp));
			for (const cand of this.liveViewerPendingIce) await pc.addIceCandidate(new RTCIceCandidate(cand)).catch(() => {});
			this.liveViewerPendingIce = [];
			const answer = await pc.createAnswer();
			await pc.setLocalDescription(answer);
			const localAnswer = {
				type: pc.localDescription?.type || answer.type,
				sdp: pc.localDescription?.sdp || answer.sdp
			};
			liveAndRoomService.sendSignal({
				signalType: "webrtc:answer",
				fromUserId: this.liveUserId,
				targetUserId: hostId,
				streamId: this.liveStreamId,
				payload: {
					sdp: localAnswer,
					sessionId: offerSessionId
				}
			});
			writeFirestoreLiveViewerSignal(this.liveStreamId, this.liveViewerUser, {
				rtcAnswer: localAnswer,
				rtcAnswerSessionId: offerSessionId
			});
		} catch (err) {
			console.warn("[WebRTC Live Viewer] Answer error:", err);
			this.liveViewerCallbacks?.onStatusChange?.("failed");
		}
	}
	async handleLiveViewerIce(candidate) {
		if (!candidate?.candidate) return;
		const key = iceKey(candidate);
		if (this.liveViewerSeenHostIce.has(key)) return;
		this.liveViewerSeenHostIce.add(key);
		if (this.liveViewerPc && this.liveViewerPc.remoteDescription?.type) await this.liveViewerPc.addIceCandidate(new RTCIceCandidate(candidate)).catch(() => {});
		else this.liveViewerPendingIce.push(candidate);
	}
	clearLiveViewerRetry() {
		if (this.liveViewerRetryTimer) {
			clearInterval(this.liveViewerRetryTimer);
			this.liveViewerRetryTimer = null;
		}
	}
	stopLive() {
		this.clearLiveViewerRetry();
		if (this.liveViewerIceFlushTimer) {
			clearTimeout(this.liveViewerIceFlushTimer);
			this.liveViewerIceFlushTimer = null;
		}
		this.liveHostIceFlushTimers.forEach((t) => clearTimeout(t));
		this.liveHostIceFlushTimers.clear();
		if (this.liveUnsubscribeWs) {
			this.liveUnsubscribeWs();
			this.liveUnsubscribeWs = null;
		}
		if (this.liveUnsubscribeFs) {
			this.liveUnsubscribeFs();
			this.liveUnsubscribeFs = null;
		}
		if (this.liveStreamId && this.liveUserId) liveAndRoomService.sendSignal({
			signalType: "webrtc:peer_left",
			fromUserId: this.liveUserId,
			streamId: this.liveStreamId
		});
		this.liveHostPeers.forEach((pc) => {
			try {
				pc.onicecandidate = null;
				pc.onconnectionstatechange = null;
				pc.close();
			} catch {}
		});
		this.liveHostPeers.clear();
		this.liveHostPendingIce.clear();
		this.liveHostOutboundIce.clear();
		this.liveHostSeenViewerIce.clear();
		this.liveHostOfferedSessions.clear();
		this.liveHostAnsweredSessions.clear();
		this.liveWaitingViewers.clear();
		if (this.liveViewerPc) {
			try {
				this.liveViewerPc.onicecandidate = null;
				this.liveViewerPc.ontrack = null;
				this.liveViewerPc.onconnectionstatechange = null;
				this.liveViewerPc.close();
			} catch {}
			this.liveViewerPc = null;
		}
		this.liveViewerPendingIce = [];
		this.liveViewerSeenHostIce.clear();
		this.liveViewerOutboundIce = [];
		this.liveViewerCallbacks = null;
		this.liveViewerUser = null;
		this.liveLocalStream = null;
		this.liveMode = "idle";
		this.liveStreamId = null;
		this.liveUserId = null;
		this.liveHostUserId = null;
		this.liveViewerSessionId = "";
		this.liveViewerHandledOfferSession = "";
	}
};
var webrtcMediaService = new WebRtcMediaService();
// src/components/screens/ActiveLiveScreen.tsx
var VIDEO_FILTERS = {
	normal: {
		label: "Normal",
		icon: "✨",
		css: ""
	},
	beauty: {
		label: "Beauty Glow",
		icon: "💖",
		css: "contrast-[1.08] brightness-[1.12] saturate-[1.15]"
	},
	golden: {
		label: "Golden Hour",
		icon: "🌅",
		css: "sepia-[0.22] saturate-[1.3] contrast-[1.08]"
	},
	neon: {
		label: "Neon Glow",
		icon: "🟣",
		css: "saturate-[1.5] contrast-[1.25] hue-rotate-[15deg]"
	},
	cyber: {
		label: "Cyberpunk",
		icon: "⚡",
		css: "contrast-[1.3] brightness-[1.05] hue-rotate-[180deg] saturate-[1.35]"
	}
};
var ActiveLiveScreen = ({ stream, currentUser, onClose, onEndLive, onUpdateStream, onToggleFollow, onOpenGiftShop, onOpenPK, onSelectUser, activeGiftCelebration, onGiftCelebrationFinished, activePKSession, onForfeitPK, blockedUserIds = [], blockedByUserIds = [], isMinimized = false, onMinimize, exitSignal = 0, canModeratePlatform = false, myPlatformStaff = null }) => {
	const isActualHost = currentUser.id === stream.host.id;
	const isSilentGhostLive = !isActualHost && isGhostModeActive(myPlatformStaff);
	const isSilentGhostLiveRef = (0, import_react.useRef)(isSilentGhostLive);
	isSilentGhostLiveRef.current = isSilentGhostLive;
	const blockedUserIdsRef = (0, import_react.useRef)(new Set(blockedUserIds));
	const blockedByUserIdsRef = (0, import_react.useRef)(new Set(blockedByUserIds));
	(0, import_react.useEffect)(() => {
		blockedUserIdsRef.current = new Set(blockedUserIds);
		if (isActualHost && blockedUserIds.length > 0) {
			const blockedSet = blockedUserIdsRef.current;
			setViewersList((prev) => {
				const filtered = prev.filter((v) => !blockedSet.has(v.userId));
				if (filtered.length !== prev.length) {
					setViewersTotalCount(filtered.length);
					setLiveViewerCount(filtered.length);
				}
				return filtered;
			});
			setMessages((prev) => prev.filter((m) => !blockedSet.has(m.senderId)));
		}
	}, [blockedUserIds, isActualHost]);
	(0, import_react.useEffect)(() => {
		blockedByUserIdsRef.current = new Set(blockedByUserIds);
		if (!isActualHost && blockedByUserIds.includes(stream.host.id)) {
			releasePartyScreenWakeLock(`live_stream_${stream.id}_${currentUser.id}`);
			webrtcMediaService.stopLive();
			agoraRtcService.leaveChannel().catch(() => {});
			leaveFirestoreLiveViewer(stream.id);
			onClose();
		}
	}, [
		blockedByUserIds,
		isActualHost,
		stream.host.id,
		stream.id,
		currentUser.id,
		onClose
	]);
	(0, import_react.useEffect)(() => {
		const wakeOwnerId = `live_stream_${stream.id}_${currentUser.id}`;
		acquirePartyScreenWakeLock(wakeOwnerId);
		return () => {
			releasePartyScreenWakeLock(wakeOwnerId);
		};
	}, [stream.id, currentUser.id]);
	const [isHostMode, setIsHostMode] = (0, import_react.useState)(isActualHost);
	const [isCameraOn, setIsCameraOn] = (0, import_react.useState)(true);
	const [isFrontCamera, setIsFrontCamera] = (0, import_react.useState)(true);
	const [isMicMuted, setIsMicMuted] = (0, import_react.useState)(false);
	const [activeFilter, setActiveFilter] = (0, import_react.useState)("normal");
	const [showFilterPicker, setShowFilterPicker] = (0, import_react.useState)(false);
	const [showEndLiveConfirm, setShowEndLiveConfirm] = (0, import_react.useState)(false);
	const [hasWebcamStream, setHasWebcamStream] = (0, import_react.useState)(false);
	const [isFlippingCamera, setIsFlippingCamera] = (0, import_react.useState)(false);
	const [streamSeconds, setStreamSeconds] = (0, import_react.useState)(() => stream.startTime ? Math.max(0, Math.floor((Date.now() - stream.startTime) / 1e3)) : 0);
	const [pinnedMessage, setPinnedMessage] = (0, import_react.useState)(stream.announcement || null);
	const [messages, setMessages] = (0, import_react.useState)([]);
	const [liveViewerCount, setLiveViewerCount] = (0, import_react.useState)(stream.numericViewers ?? 0);
	const [entryNotice, setEntryNotice] = (0, import_react.useState)(null);
	const [showViewersModal, setShowViewersModal] = (0, import_react.useState)(false);
	const [viewersList, setViewersList] = (0, import_react.useState)([]);
	const [viewersTotalCount, setViewersTotalCount] = (0, import_react.useState)(0);
	const [viewersPage, setViewersPage] = (0, import_react.useState)(1);
	const [viewersHasMore, setViewersHasMore] = (0, import_react.useState)(false);
	const [viewersLoading, setViewersLoading] = (0, import_react.useState)(false);
	const [inputMessage, setInputMessage] = (0, import_react.useState)("");
	const [burstHearts, setBurstHearts] = (0, import_react.useState)([]);
	const [showEmojiPicker, setShowEmojiPicker] = (0, import_react.useState)(false);
	const [isMuted, setIsMuted] = (0, import_react.useState)(false);
	const [liveGiftEvents, setLiveGiftEvents] = (0, import_react.useState)([]);
	const [toastMessage, setToastMessage] = (0, import_react.useState)(null);
	const [showForfeitConfirm, setShowForfeitConfirm] = (0, import_react.useState)(false);
	const [showLeaderboardModal, setShowLeaderboardModal] = (0, import_react.useState)(false);
	const [isFollowing, setIsFollowing] = (0, import_react.useState)(stream.host.isFollowing || false);
	const [streamLikes, setStreamLikes] = (0, import_react.useState)(stream.likesCount || 0);
	const hostLevelProgress = getUserLevelProgress(stream.host);
	const [secondsRemaining, setSecondsRemaining] = (0, import_react.useState)(300);
	const [audioVolumeLevel, setAudioVolumeLevel] = (0, import_react.useState)(0);
	const [, setCameraLabel] = (0, import_react.useState)("Front Camera");
	const [, setIsRealBackCamera] = (0, import_react.useState)(false);
	const [cameraPermissionDenied, setCameraPermissionDenied] = (0, import_react.useState)(false);
	const [hasRemoteAgoraStream, setHasRemoteAgoraStream] = (0, import_react.useState)(false);
	const [remoteHostIsCameraOn, setRemoteHostIsCameraOn] = (0, import_react.useState)(true);
	const [agoraConnectionState, setAgoraConnectionState] = (0, import_react.useState)("connecting");
	const [mediaTransport, setMediaTransport] = (0, import_react.useState)("connecting");
	const [viewerSoundMuted, setViewerSoundMuted] = (0, import_react.useState)(false);
	const [autoplayBlocked, setAutoplayBlocked] = (0, import_react.useState)(false);
	const [remoteWebRtcStream, setRemoteWebRtcStream] = (0, import_react.useState)(null);
	const remotePlayerContainerRef = (0, import_react.useRef)(null);
	const remoteWebRtcVideoRef = (0, import_react.useRef)(null);
	const localPlayerContainerRef = (0, import_react.useRef)(null);
	const [agoraConfig, setAgoraConfig] = (0, import_react.useState)({
		configured: false,
		appId: ""
	});
	const [, setAgoraConnected] = (0, import_react.useState)(false);
	const [hasAgoraLocalVideo, setHasAgoraLocalVideo] = (0, import_react.useState)(false);
	const [, setAgoraRole] = (0, import_react.useState)("audience");
	const videoElementRef = (0, import_react.useRef)(null);
	const mediaStreamRef = (0, import_react.useRef)(null);
	const mediaTransportRef = (0, import_react.useRef)("connecting");
	mediaTransportRef.current = mediaTransport;
	const isMutedRef = (0, import_react.useRef)(false);
	isMutedRef.current = isMuted;
	const audioAnalyserControllerRef = (0, import_react.useRef)(null);
	const audioVolumeRafRef = (0, import_react.useRef)(null);
	const isAcquiringRef = (0, import_react.useRef)(false);
	const lastTapRef = (0, import_react.useRef)({
		time: 0,
		x: 0,
		y: 0,
		side: ""
	});
	const messagesEndRef = (0, import_react.useRef)(null);
	const entryTimerRef = (0, import_react.useRef)(null);
	const seenEntriesRef = (0, import_react.useRef)(/* @__PURE__ */ new Map());
	(0, import_react.useEffect)(() => {
		const timer = setInterval(() => {
			setStreamSeconds((prev) => prev + 1);
		}, 1e3);
		return () => clearInterval(timer);
	}, []);
	const loadLiveViewers = async (page = 1, _append = false) => {
		setViewersLoading(true);
		try {
			const res = await liveAndRoomService.fetchLiveViewers(stream.id, page, 20);
			if (Array.isArray(res.viewers) && res.viewers.length > 0) setViewersList((prev) => {
				const byId = /* @__PURE__ */ new Map();
				prev.forEach((v) => byId.set(v.userId, v));
				res.viewers.forEach((v) => byId.set(v.userId, v));
				const merged = Array.from(byId.values());
				setViewersTotalCount(Math.max(res.totalCount || 0, merged.length));
				return merged;
			});
			setViewersHasMore(res.hasMore);
			setViewersPage(page);
		} finally {
			setViewersLoading(false);
		}
	};
	const hasExplicitlyLeftLiveRef = (0, import_react.useRef)(false);
	const liveViewerCountRef = (0, import_react.useRef)(liveViewerCount);
	(0, import_react.useEffect)(() => {
		liveViewerCountRef.current = liveViewerCount;
	}, [liveViewerCount]);
	const handleCleanLeaveLive = async () => {
		setShowEndLiveConfirm(false);
		hasExplicitlyLeftLiveRef.current = true;
		if (audioAnalyserControllerRef.current) {
			audioAnalyserControllerRef.current.cleanup();
			audioAnalyserControllerRef.current = null;
		}
		if (mediaStreamRef.current) {
			stopMediaStream(mediaStreamRef.current);
			mediaStreamRef.current = null;
		}
		webrtcMediaService.stopLive();
		await agoraRtcService.leaveChannel().catch(() => {});
		setNativeLiveAudioMode(false);
		const remainingViewers = isActualHost ? Math.max(0, liveViewerCountRef.current) : Math.max(0, liveViewerCountRef.current - 1);
		const nextHostPresent = isActualHost ? false : stream.hostPresent !== false;
		const totalActive = (nextHostPresent ? 1 : 0) + remainingViewers;
		const now = Date.now();
		const shouldAutoClose = isActualHost || totalActive === 0;
		const nextStatus = shouldAutoClose ? "empty" : "active";
		const nextEmptySince = shouldAutoClose ? now : null;
		const nextClosesAt = shouldAutoClose ? now + PARTY_EMPTY_ROOM_CLEANUP_MS : null;
		if (!isSilentGhostLiveRef.current) onUpdateStream?.({
			...stream,
			numericViewers: remainingViewers,
			viewerCount: String(remainingViewers),
			hostPresent: nextHostPresent,
			status: nextStatus,
			emptySince: nextEmptySince,
			closesAt: nextClosesAt
		});
		const [serverUpdatedStream] = await Promise.all([
			liveAndRoomService.leaveLiveStream(stream.id, currentUser.id).catch(() => null),
			isSilentGhostLiveRef.current ? Promise.resolve() : leaveFirestoreLiveViewer(stream.id).catch(() => {}),
			isSilentGhostLiveRef.current ? Promise.resolve() : syncFirestoreLiveStreamLifecycle(stream.id, {
				numericViewers: remainingViewers,
				...isActualHost ? { hostPresent: false } : {},
				status: nextStatus,
				emptySince: nextEmptySince,
				closesAt: nextClosesAt
			}).catch(() => {})
		]);
		releasePartyScreenWakeLock(`live_stream_${stream.id}_${currentUser.id}`);
		if (serverUpdatedStream) onUpdateStream?.(serverUpdatedStream);
		onClose();
	};
	(0, import_react.useEffect)(() => {
		let active = true;
		hasExplicitlyLeftLiveRef.current = false;
		let streamDocEverExisted = false;
		const initialKnownViewerIds = /* @__PURE__ */ new Set([currentUser.id]);
		let fsViewersInitialized = false;
		const streamMeta = {
			host: stream.host,
			title: stream.title,
			category: stream.category
		};
		liveAndRoomService.setCurrentUser(currentUser.id);
		liveAndRoomService.subscribeLive(stream.id, currentUser.id);
		const silentGhostOnEnter = isSilentGhostLiveRef.current;
		if (!silentGhostOnEnter) {
			joinFirestoreLiveViewer(stream.id, currentUser, isActualHost);
			const enterNow = Date.now();
			syncFirestoreLiveStreamLifecycle(stream.id, {
				status: "active",
				emptySince: null,
				closesAt: null,
				...isActualHost ? {
					hostPresent: true,
					hostLastSeen: enterNow,
					updatedAt: enterNow
				} : {}
			});
		}
		liveAndRoomService.joinLiveStream(stream.id, currentUser, streamMeta, { silentGhost: silentGhostOnEnter }).then((res) => {
			if (!active) return;
			if (res.stream) {
				setLiveViewerCount(res.stream.numericViewers ?? 0);
				onUpdateStream?.(res.stream);
				if (typeof res.stream.likesCount === "number") setStreamLikes((prev) => Math.max(prev, res.stream.likesCount || 0));
			}
			if (Array.isArray(res.viewers) && res.viewers.length > 0) setViewersList((prev) => {
				const byId = /* @__PURE__ */ new Map();
				prev.forEach((v) => byId.set(v.userId, v));
				res.viewers.forEach((v) => byId.set(v.userId, v));
				const merged = Array.from(byId.values());
				setViewersTotalCount(merged.length);
				return merged;
			});
			if (Array.isArray(res.comments) && res.comments.length > 0) setMessages((prev) => {
				const seen = new Set(prev.map((m) => m.id));
				const next = [...prev];
				res.comments.forEach((m) => {
					if (!seen.has(m.id)) {
						seen.add(m.id);
						next.push(m);
					}
				});
				return next.slice(-80);
			});
		}).catch((err) => {
			const msg = String(err?.message || err || "");
			if (!isActualHost && /block|403|forbidden/i.test(msg)) {
				showToast("You cannot join or interact with this live stream.");
				webrtcMediaService.stopLive();
				agoraRtcService.leaveChannel().catch(() => {});
				leaveFirestoreLiveViewer(stream.id);
				setTimeout(() => {
					if (active) onClose();
				}, 900);
				return;
			}
			console.warn("[ActiveLive] Backend join fallback to Firestore:", msg);
		});
		const unsubFsViewers = subscribeFirestoreLiveViewers(stream.id, (rawFsViewers) => {
			if (!active) return;
			const fsViewers = isActualHost ? rawFsViewers.filter((v) => !blockedUserIdsRef.current.has(v.userId)) : rawFsViewers;
			if (!fsViewersInitialized) {
				fsViewersInitialized = true;
				fsViewers.forEach((v) => initialKnownViewerIds.add(v.userId));
			} else fsViewers.forEach((v) => {
				if (!initialKnownViewerIds.has(v.userId) && v.userId !== currentUser.id) {
					initialKnownViewerIds.add(v.userId);
					const now = Date.now();
					if (now - (seenEntriesRef.current.get(v.userId) || 0) > 1e4) {
						seenEntriesRef.current.set(v.userId, now);
						const viewerLevel = typeof v.level === "number" ? v.level : 0;
						setEntryNotice({
							id: `${v.userId}_${now}`,
							name: v.name || "Viewer",
							level: viewerLevel
						});
						setMessages((prev) => [...prev.slice(-79), {
							id: `join_fs_${v.userId}_${now}`,
							senderId: v.userId,
							senderName: v.name || "Viewer",
							senderAvatar: v.avatar || "",
							senderLevel: viewerLevel,
							text: "joined the live",
							timestamp: "Now",
							isSystem: true
						}]);
						if (entryTimerRef.current) clearTimeout(entryTimerRef.current);
						entryTimerRef.current = setTimeout(() => setEntryNotice(null), 3500);
					}
					if (isActualHost && webrtcMediaService.isLiveHostActive(stream.id)) webrtcMediaService.sendOfferToViewer(v.userId);
				}
			});
			setViewersList(fsViewers);
			setViewersTotalCount(fsViewers.length);
			setLiveViewerCount(fsViewers.length);
			if (isActualHost) updateFirestoreLiveViewerCount(stream.id, fsViewers.length);
		});
		const streamEnteredAt = Date.now();
		let fsCommentsBaselineCaptured = false;
		const preEntryCommentIds = /* @__PURE__ */ new Set();
		setLiveGiftEvents([]);
		preloadAllGiftAssets(void 0, { delayMs: 800 });
		const unsubFsComments = subscribeFirestoreLiveComments(stream.id, (fsComments) => {
			if (!active) return;
			if (!fsCommentsBaselineCaptured) {
				fsCommentsBaselineCaptured = true;
				fsComments.forEach((m) => preEntryCommentIds.add(m.id));
				if (fsComments.length > 0) setMessages((prev) => {
					const seen = new Set(prev.map((m) => m.id));
					const merged = [...prev];
					let changed = false;
					fsComments.forEach((m) => {
						if (isActualHost && blockedUserIdsRef.current.has(m.senderId)) return;
						if (!seen.has(m.id)) {
							seen.add(m.id);
							merged.push(m);
							changed = true;
						}
					});
					return changed ? merged.slice(-80) : prev;
				});
				return;
			}
			if (fsComments.length === 0) return;
			const newFsGiftEvents = [];
			fsComments.forEach((m) => {
				if (isActualHost && blockedUserIdsRef.current.has(m.senderId)) return;
				if (m.gift && !preEntryCommentIds.has(m.id) && (!m.createdAtMillis || m.createdAtMillis >= streamEnteredAt - 5e3)) {
					preEntryCommentIds.add(m.id);
					const giftEvtId = m.gift.eventId || m.id;
					newFsGiftEvents.push({
						id: giftEvtId,
						streamId: stream.id,
						screenScope: "live_stream",
						gift: hydrateGiftMetadata({
							id: m.gift.id,
							name: m.gift.name,
							icon: m.gift.icon,
							coins: m.gift.coins,
							levelValue: m.gift.levelValue,
							thumbnailUrl: m.gift.thumbnailUrl,
							videoUrl: m.gift.videoUrl,
							svgaUrl: m.gift.svgaUrl,
							animationFormat: m.gift.animationFormat
						}),
						sender: m.senderName || "Viewer",
						senderId: m.senderId,
						senderAvatar: m.senderAvatar,
						recipient: m.gift.recipientName || stream.host.name,
						recipientId: m.gift.recipientId,
						quantity: Math.max(1, Number(m.gift.quantity || 1)),
						timestamp: m.createdAtMillis || Date.now()
					});
				}
			});
			if (newFsGiftEvents.length > 0) setLiveGiftEvents((prev) => {
				const existing = new Set(prev.map((e) => e.id));
				const toAdd = newFsGiftEvents.filter((e) => !existing.has(e.id));
				if (!toAdd.length) return prev;
				return [...prev, ...toAdd].slice(-20);
			});
			setMessages((prev) => {
				const seen = new Set(prev.map((m) => m.id));
				const merged = [...prev];
				let changed = false;
				fsComments.forEach((m) => {
					if (isActualHost && blockedUserIdsRef.current.has(m.senderId)) return;
					if (!seen.has(m.id)) {
						seen.add(m.id);
						merged.push(m);
						changed = true;
					}
				});
				return changed ? merged.slice(-80) : prev;
			});
		});
		const unsubFsStreamDoc = subscribeFirestoreLiveStreamDoc(stream.id, (exists, data) => {
			if (!active) return;
			if (exists) {
				streamDocEverExisted = true;
				if (typeof data?.likesCount === "number") setStreamLikes((prev) => Math.max(prev, data.likesCount));
			} else if (streamDocEverExisted && !isActualHost) {
				showToast("Live broadcast has ended");
				webrtcMediaService.stopLive();
				agoraRtcService.leaveChannel().catch(() => {});
				setTimeout(() => {
					if (active) onClose();
				}, 1500);
			}
		});
		let liveHeartbeatTick = 0;
		const fireLiveHeartbeat = (forceDocSync = false) => {
			if (!active || hasExplicitlyLeftLiveRef.current) return;
			liveHeartbeatTick += 1;
			liveAndRoomService.sendLiveHeartbeat(stream.id, currentUser.id);
			if (!isSilentGhostLiveRef.current) heartbeatFirestoreLiveViewer(stream.id, currentUser, isActualHost);
			if (isActualHost && document.visibilityState === "visible" && (forceDocSync || liveHeartbeatTick % 2 === 1)) {
				const nowTs = Date.now();
				syncFirestoreLiveStreamLifecycle(stream.id, {
					hostPresent: true,
					status: "active",
					emptySince: null,
					closesAt: null,
					hostLastSeen: nowTs,
					updatedAt: nowTs
				});
			}
		};
		const heartbeat = setInterval(() => fireLiveHeartbeat(false), 15e3);
		const unsubscribeWs = liveAndRoomService.addEventListener((event, payload) => {
			if (!active) return;
			if (event === "user:blocked_by" && !isActualHost && payload?.blockerId === stream.host.id) {
				showToast("You have been blocked by the host.");
				webrtcMediaService.stopLive();
				agoraRtcService.leaveChannel().catch(() => {});
				leaveFirestoreLiveViewer(stream.id);
				setTimeout(() => {
					if (active) onClose();
				}, 700);
				return;
			}
			if (payload?.streamId !== stream.id) return;
			if (event === "live:sync_state") {
				if (payload.stream && typeof payload.stream.numericViewers === "number") setLiveViewerCount(payload.stream.numericViewers);
				if (Array.isArray(payload.viewers)) {
					const filtered = isActualHost ? payload.viewers.filter((v) => !blockedUserIdsRef.current.has(v.userId)) : payload.viewers;
					setViewersList(filtered);
					setViewersTotalCount(filtered.length);
				}
				if (Array.isArray(payload.comments)) {
					const filteredComments = isActualHost ? payload.comments.filter((m) => !blockedUserIdsRef.current.has(m.senderId)) : payload.comments;
					setMessages(filteredComments);
				}
			} else if (event === "live:viewer_joined") {
				if (typeof payload.numericViewers === "number") setLiveViewerCount(payload.numericViewers);
				const joinedViewer = payload.viewer;
				if (isActualHost && joinedViewer?.userId && blockedUserIdsRef.current.has(joinedViewer.userId)) return;
				if (Array.isArray(payload.viewers)) {
					const filtered = isActualHost ? payload.viewers.filter((v) => !blockedUserIdsRef.current.has(v.userId)) : payload.viewers;
					setViewersList(filtered);
					setViewersTotalCount(filtered.length);
				} else if (joinedViewer?.userId) setViewersList((prev) => {
					const next = [...prev.filter((v) => v.userId !== joinedViewer.userId), joinedViewer];
					setViewersTotalCount(next.length);
					return next;
				});
				if (isActualHost && webrtcMediaService.isLiveHostActive(stream.id) && joinedViewer?.userId && joinedViewer.userId !== currentUser.id) webrtcMediaService.sendOfferToViewer(joinedViewer.userId);
				if (joinedViewer && joinedViewer.userId !== currentUser.id) {
					const now = Date.now();
					if (now - (seenEntriesRef.current.get(joinedViewer.userId) || 0) > 1e4) {
						seenEntriesRef.current.set(joinedViewer.userId, now);
						const joinedLevel = typeof joinedViewer.level === "number" ? joinedViewer.level : 0;
						setEntryNotice({
							id: `${joinedViewer.userId}_${now}`,
							name: joinedViewer.name || "Viewer",
							level: joinedLevel
						});
						setMessages((prev) => [...prev.slice(-79), {
							id: `join_${joinedViewer.userId}_${now}`,
							senderId: joinedViewer.userId,
							senderName: joinedViewer.name || "Viewer",
							senderAvatar: joinedViewer.avatar || "",
							senderLevel: joinedLevel,
							text: "joined the live",
							timestamp: "Now",
							isSystem: true
						}]);
						if (entryTimerRef.current) clearTimeout(entryTimerRef.current);
						entryTimerRef.current = setTimeout(() => setEntryNotice(null), 3500);
					}
				}
			} else if (event === "live:viewer_left" || event === "live:viewer_count_updated") {
				if (event === "live:viewer_left" && !isActualHost && payload.reason === "blocked" && payload.userId === currentUser.id) {
					showToast("You have been blocked by the host.");
					webrtcMediaService.stopLive();
					agoraRtcService.leaveChannel().catch(() => {});
					leaveFirestoreLiveViewer(stream.id);
					setTimeout(() => {
						if (active) onClose();
					}, 700);
					return;
				}
				if (typeof payload.numericViewers === "number") setLiveViewerCount(payload.numericViewers);
				if (Array.isArray(payload.viewers)) {
					setViewersList(payload.viewers);
					setViewersTotalCount(payload.viewers.length);
				} else if (event === "live:viewer_left" && payload.userId) setViewersList((prev) => {
					const next = prev.filter((v) => v.userId !== payload.userId);
					setViewersTotalCount(next.length);
					return next;
				});
			} else if (event === "live:comment" && payload.message) {
				const incoming = payload.message;
				if (isActualHost && blockedUserIdsRef.current.has(incoming.senderId)) return;
				setMessages((prev) => prev.some((m) => m.id === incoming.id) ? prev : [...prev, incoming]);
			} else if ((event === "live:like" || event === "live:heart") && typeof payload.likesCount === "number") setStreamLikes(payload.likesCount);
			else if (event === "live:media_state") {
				if (!isActualHost && typeof payload.isCameraOn === "boolean") setRemoteHostIsCameraOn(payload.isCameraOn);
			} else if (event === "live:gift") {
				if (payload.streamId && payload.streamId !== stream.id) return;
				if (payload.gift) {
					const giftEvtId = typeof payload.eventId === "string" && payload.eventId ? payload.eventId : `ws_live_gift_${payload.timestamp || Date.now()}_${payload.sender?.id || "u"}_${payload.gift?.id || "g"}`;
					const senderName = payload.sender?.name || "Viewer";
					const recipientName = payload.recipient?.name || stream.host.name;
					const qty = Math.max(1, Number(payload.quantity || 1));
					setLiveGiftEvents((prev) => {
						if (prev.some((e) => e.id === giftEvtId)) return prev;
						return [...prev.slice(-19), {
							id: giftEvtId,
							streamId: stream.id,
							screenScope: "live_stream",
							gift: hydrateGiftMetadata(payload.gift),
							sender: senderName,
							senderId: payload.sender?.id,
							senderAvatar: payload.sender?.avatar,
							recipient: recipientName,
							recipientId: payload.recipient?.id,
							quantity: qty,
							timestamp: typeof payload.timestamp === "number" ? payload.timestamp : Date.now()
						}];
					});
				}
				if (payload.message) {
					const giftMsg = payload.message;
					setMessages((prev) => prev.some((m) => m.id === giftMsg.id) ? prev : [...prev, giftMsg]);
				}
			} else if (event === "live:host_left") {
				if (!isActualHost) showToast("Host stepped out of the live room");
				if (payload.stream) onUpdateStream?.(payload.stream);
			} else if (event === "live:empty_countdown_started" || event === "live:reactivated") {
				if (payload.stream) onUpdateStream?.(payload.stream);
			} else if (event === "live:ended") {
				if (!isActualHost || payload.autoClosed) {
					showToast(payload.autoClosed ? "Live room closed automatically after 5 minutes of inactivity" : "Live broadcast has ended");
					if (audioAnalyserControllerRef.current) {
						audioAnalyserControllerRef.current.cleanup();
						audioAnalyserControllerRef.current = null;
					}
					if (mediaStreamRef.current) {
						stopMediaStream(mediaStreamRef.current);
						mediaStreamRef.current = null;
					}
					webrtcMediaService.stopLive();
					agoraRtcService.leaveChannel().catch(() => {});
					setTimeout(() => {
						if (active) onClose();
					}, 1500);
				}
			}
		});
		const cleanupOnUnexpectedLiveExit = () => {
			if (hasExplicitlyLeftLiveRef.current) return;
			hasExplicitlyLeftLiveRef.current = true;
			const remainingViewers = isActualHost ? Math.max(0, liveViewerCountRef.current) : Math.max(0, liveViewerCountRef.current - 1);
			const nextHostPresent = isActualHost ? false : stream.hostPresent !== false;
			const totalActive = (nextHostPresent ? 1 : 0) + remainingViewers;
			const now = Date.now();
			const shouldAutoClose = isActualHost || totalActive === 0;
			const nextStatus = shouldAutoClose ? "empty" : "active";
			const nextEmptySince = shouldAutoClose ? now : null;
			const nextClosesAt = shouldAutoClose ? now + PARTY_EMPTY_ROOM_CLEANUP_MS : null;
			if (!isSilentGhostLiveRef.current) onUpdateStream?.({
				...stream,
				numericViewers: remainingViewers,
				viewerCount: String(remainingViewers),
				hostPresent: nextHostPresent,
				status: nextStatus,
				emptySince: nextEmptySince,
				closesAt: nextClosesAt
			});
			liveAndRoomService.leaveLiveStream(stream.id, currentUser.id).catch(() => {});
			if (!isSilentGhostLiveRef.current) {
				leaveFirestoreLiveViewer(stream.id).catch(() => {});
				syncFirestoreLiveStreamLifecycle(stream.id, {
					numericViewers: remainingViewers,
					...isActualHost ? { hostPresent: false } : {},
					status: nextStatus,
					emptySince: nextEmptySince,
					closesAt: nextClosesAt
				}).catch(() => {});
			}
		};
		const handleLivePageHide = (ev) => {
			if (ev.persisted) return;
			cleanupOnUnexpectedLiveExit();
		};
		let liveHiddenSinceMs = null;
		let liveBackgroundCloseTimer = null;
		const autoCloseLiveAfterBackgroundTimeout = () => {
			if (!active || hasExplicitlyLeftLiveRef.current || !isActualHost) return;
			hasExplicitlyLeftLiveRef.current = true;
			if (audioAnalyserControllerRef.current) {
				audioAnalyserControllerRef.current.cleanup();
				audioAnalyserControllerRef.current = null;
			}
			if (mediaStreamRef.current) {
				stopMediaStream(mediaStreamRef.current);
				mediaStreamRef.current = null;
			}
			webrtcMediaService.stopLive();
			agoraRtcService.leaveChannel().catch(() => {});
			if (cloudflareRtcService.getCurrentRoomId() === stream.id) cloudflareRtcService.leaveRoom(stream.id).catch(() => {});
			releasePartyScreenWakeLock(`live_stream_${stream.id}_${currentUser.id}`);
			setNativeLiveAudioMode(false);
			leaveFirestoreLiveViewer(stream.id).catch(() => {});
			liveAndRoomService.endLiveStream(stream.id, currentUser.id).catch(() => {});
			showToast("Live closed automatically after 5 minutes away");
			onEndLive?.(stream.id);
			onClose();
		};
		const handleLiveVisibilityChange = () => {
			if (hasExplicitlyLeftLiveRef.current) return;
			if (document.visibilityState === "hidden") {
				liveHiddenSinceMs = Date.now();
				if (isActualHost && !liveBackgroundCloseTimer) liveBackgroundCloseTimer = setTimeout(() => {
					liveBackgroundCloseTimer = null;
					if (document.visibilityState === "hidden") autoCloseLiveAfterBackgroundTimeout();
				}, EMPTY_ROOM_CLEANUP_MS);
			} else if (document.visibilityState === "visible") {
				if (liveBackgroundCloseTimer) {
					clearTimeout(liveBackgroundCloseTimer);
					liveBackgroundCloseTimer = null;
				}
				const awayMs = liveHiddenSinceMs ? Date.now() - liveHiddenSinceMs : 0;
				liveHiddenSinceMs = null;
				if (isActualHost && awayMs >= 3e5) {
					autoCloseLiveAfterBackgroundTimeout();
					return;
				}
				fireLiveHeartbeat(true);
			}
		};
		window.addEventListener("beforeunload", cleanupOnUnexpectedLiveExit);
		window.addEventListener("pagehide", handleLivePageHide);
		document.addEventListener("visibilitychange", handleLiveVisibilityChange);
		return () => {
			active = false;
			window.removeEventListener("beforeunload", cleanupOnUnexpectedLiveExit);
			window.removeEventListener("pagehide", handleLivePageHide);
			document.removeEventListener("visibilitychange", handleLiveVisibilityChange);
			if (liveBackgroundCloseTimer) {
				clearTimeout(liveBackgroundCloseTimer);
				liveBackgroundCloseTimer = null;
			}
			clearInterval(heartbeat);
			if (entryTimerRef.current) clearTimeout(entryTimerRef.current);
			unsubscribeWs();
			unsubFsViewers();
			unsubFsComments();
			unsubFsStreamDoc();
			liveAndRoomService.unsubscribeLive();
			cleanupOnUnexpectedLiveExit();
		};
	}, [
		stream.id,
		currentUser.id,
		isActualHost
	]);
	const lastLiveExitSignalRef = (0, import_react.useRef)(exitSignal);
	(0, import_react.useEffect)(() => {
		if (exitSignal > 0 && exitSignal !== lastLiveExitSignalRef.current) {
			lastLiveExitSignalRef.current = exitSignal;
			if (isActualHost) {
				hasExplicitlyLeftLiveRef.current = true;
				if (audioAnalyserControllerRef.current) {
					audioAnalyserControllerRef.current.cleanup();
					audioAnalyserControllerRef.current = null;
				}
				if (mediaStreamRef.current) {
					stopMediaStream(mediaStreamRef.current);
					mediaStreamRef.current = null;
				}
				webrtcMediaService.stopLive();
				agoraRtcService.leaveChannel().catch(() => {});
				releasePartyScreenWakeLock(`live_stream_${stream.id}_${currentUser.id}`);
				setNativeLiveAudioMode(false);
				Promise.all([leaveFirestoreLiveViewer(stream.id).catch(() => {}), liveAndRoomService.endLiveStream(stream.id, currentUser.id).catch(() => {})]).finally(() => {
					onEndLive?.(stream.id);
					onClose();
				});
			} else handleCleanLeaveLive();
		}
	}, [
		exitSignal,
		isActualHost,
		stream.id,
		currentUser.id
	]);
	(0, import_react.useEffect)(() => {
		if (isActualHost || isMuted) return;
		const unlockLiveAudio = () => {
			agoraRtcService.resumeRemoteAudio();
		};
		window.addEventListener("pointerdown", unlockLiveAudio, { passive: true });
		window.addEventListener("touchstart", unlockLiveAudio, { passive: true });
		return () => {
			window.removeEventListener("pointerdown", unlockLiveAudio);
			window.removeEventListener("touchstart", unlockLiveAudio);
		};
	}, [isActualHost, isMuted]);
	const startCamera = async (front = isFrontCamera) => {
		if (isAcquiringRef.current) return mediaStreamRef.current;
		isAcquiringRef.current = true;
		if (audioAnalyserControllerRef.current) {
			audioAnalyserControllerRef.current.cleanup();
			audioAnalyserControllerRef.current = null;
		}
		if (mediaStreamRef.current) {
			stopMediaStream(mediaStreamRef.current);
			mediaStreamRef.current = null;
		}
		try {
			const result = await acquireRealDeviceCamera({
				isFront: front,
				enableAudio: true,
				idealWidth: 1280,
				idealHeight: 720
			});
			mediaStreamRef.current = result.stream;
			setIsRealBackCamera(result.isRealBackCamera);
			setCameraLabel(result.label);
			result.stream.getAudioTracks().forEach((track) => {
				track.enabled = !isMicMuted;
			});
			if (videoElementRef.current) {
				videoElementRef.current.srcObject = result.stream;
				videoElementRef.current.play().catch(() => {});
			}
			if (result.hasAudio) {
				const controller = createAudioAnalyser(result.stream);
				audioAnalyserControllerRef.current = controller;
			}
			setHasWebcamStream(true);
			setCameraPermissionDenied(false);
			webrtcMediaService.updateLiveHostStream(result.stream);
			agoraRtcService.replaceLocalVideoFromStream(result.stream).then((replaced) => {
				if (replaced && localPlayerContainerRef.current) {
					agoraRtcService.playLocalVideo(localPlayerContainerRef.current);
					setHasAgoraLocalVideo(true);
				}
			});
			liveAndRoomService.sendLiveMediaState(stream.id, currentUser.id, {
				isCameraOn: true,
				isMicMuted,
				isFrontCamera: front
			});
			if (localPlayerContainerRef.current && agoraRtcService.getLocalVideoTrack()) agoraRtcService.playLocalVideo(localPlayerContainerRef.current);
			return result.stream;
		} catch (err) {
			console.warn("Real camera/mic acquisition error:", err);
			setHasWebcamStream(false);
			if (err?.name === "NotAllowedError" || err?.message?.includes("Permission denied")) setCameraPermissionDenied(true);
			return null;
		} finally {
			isAcquiringRef.current = false;
		}
	};
	(0, import_react.useEffect)(() => {
		let isSubscribed = true;
		const pollVolume = () => {
			if (!isSubscribed) return;
			if (audioAnalyserControllerRef.current && !isMicMuted) {
				const level = audioAnalyserControllerRef.current.getVolumeLevel();
				setAudioVolumeLevel(level);
			} else setAudioVolumeLevel(0);
			audioVolumeRafRef.current = requestAnimationFrame(pollVolume);
		};
		audioVolumeRafRef.current = requestAnimationFrame(pollVolume);
		return () => {
			isSubscribed = false;
			if (audioVolumeRafRef.current) cancelAnimationFrame(audioVolumeRafRef.current);
		};
	}, [isMicMuted]);
	(0, import_react.useEffect)(() => {
		if (videoElementRef.current && mediaStreamRef.current) {
			videoElementRef.current.srcObject = mediaStreamRef.current;
			videoElementRef.current.play().catch(() => {});
		}
	}, [
		hasWebcamStream,
		isCameraOn,
		isFrontCamera
	]);
	(0, import_react.useEffect)(() => {
		const videoEl = remoteWebRtcVideoRef.current;
		if (!videoEl || !remoteWebRtcStream) return;
		if (videoEl.srcObject !== remoteWebRtcStream) videoEl.srcObject = remoteWebRtcStream;
		videoEl.muted = isMutedRef.current;
		videoEl.play().catch(() => {
			videoEl.muted = true;
			setAutoplayBlocked(true);
			setViewerSoundMuted(true);
			videoEl.play().catch(() => {});
		});
	}, [
		remoteWebRtcStream,
		mediaTransport,
		hasRemoteAgoraStream,
		remoteHostIsCameraOn
	]);
	(0, import_react.useEffect)(() => {
		if (isActualHost || !remoteHostIsCameraOn) return;
		const container = remotePlayerContainerRef.current;
		if (!container) return;
		if (mediaTransport === "agora") {
			const remoteHost = agoraRtcService.getRemoteHosts().find((h) => Boolean(h.videoTrack));
			if (remoteHost?.videoTrack) agoraRtcService.playRemoteVideo(remoteHost.uid, container);
		} else if (mediaTransport === "cloudflare_sfu") {
			const participants = cloudflareRtcService.getRemoteParticipants();
			const hostParticipant = participants.find((p) => p.userId === stream.host.id) || participants.find((p) => p.hasVideo) || participants[0];
			if (hostParticipant?.hasVideo) cloudflareRtcService.attachRemoteVideo(hostParticipant.userId, container);
		}
	}, [
		isActualHost,
		mediaTransport,
		hasRemoteAgoraStream,
		remoteHostIsCameraOn,
		stream.host.id
	]);
	(0, import_react.useEffect)(() => {
		if (isActualHost) return;
		const unlockOnGesture = () => {
			if (isMutedRef.current && !autoplayBlocked) return;
			if (autoplayBlocked) {
				setIsMuted(false);
				setViewerSoundMuted(false);
				setAutoplayBlocked(false);
			}
			agoraRtcService.setSpeakerMuted(false);
			agoraRtcService.resumeRemoteAudio();
			cloudflareRtcService.setSpeakerMuted(false);
			cloudflareRtcService.resumeRemoteAudio();
			const videoEl = remoteWebRtcVideoRef.current;
			if (videoEl && videoEl.srcObject) {
				videoEl.muted = false;
				videoEl.play().catch(() => {});
			}
		};
		window.addEventListener("pointerdown", unlockOnGesture, { passive: true });
		window.addEventListener("touchstart", unlockOnGesture, { passive: true });
		return () => {
			window.removeEventListener("pointerdown", unlockOnGesture);
			window.removeEventListener("touchstart", unlockOnGesture);
		};
	}, [isActualHost, autoplayBlocked]);
	const handleToggleCamera = () => {
		if (isCameraOn) {
			if (mediaStreamRef.current) mediaStreamRef.current.getVideoTracks().forEach((t) => {
				t.enabled = false;
			});
			setIsCameraOn(false);
			setHasWebcamStream(false);
			if (mediaTransportRef.current === "cloudflare_sfu") cloudflareRtcService.setCameraEnabled(false);
			else agoraRtcService.setCameraEnabled(false);
			liveAndRoomService.sendLiveMediaState(stream.id, currentUser.id, {
				isCameraOn: false,
				isMicMuted,
				isFrontCamera
			});
			showToast("📷 Camera turned OFF (Audio Mode)");
		} else {
			setIsCameraOn(true);
			if (mediaTransportRef.current === "cloudflare_sfu") cloudflareRtcService.setCameraEnabled(true).then((ok) => {
				if (ok && localPlayerContainerRef.current) {
					cloudflareRtcService.attachLocalVideo(localPlayerContainerRef.current);
					setHasAgoraLocalVideo(true);
					setHasWebcamStream(true);
				}
			});
			else agoraRtcService.setCameraEnabled(true);
			if (mediaStreamRef.current && mediaStreamRef.current.getVideoTracks().length > 0) {
				mediaStreamRef.current.getVideoTracks().forEach((t) => {
					t.enabled = true;
				});
				setHasWebcamStream(true);
				if (videoElementRef.current) {
					videoElementRef.current.srcObject = mediaStreamRef.current;
					videoElementRef.current.play().catch(() => {});
				}
				liveAndRoomService.sendLiveMediaState(stream.id, currentUser.id, {
					isCameraOn: true,
					isMicMuted,
					isFrontCamera
				});
			} else if (mediaTransportRef.current !== "cloudflare_sfu") startCamera(isFrontCamera);
			showToast("📹 Camera turned ON");
		}
	};
	const handleToggleMic = () => {
		const nextMuted = !isMicMuted;
		setIsMicMuted(nextMuted);
		if (mediaStreamRef.current) mediaStreamRef.current.getAudioTracks().forEach((track) => {
			track.enabled = !nextMuted;
		});
		if (mediaTransportRef.current === "cloudflare_sfu") cloudflareRtcService.setMicrophoneMuted(nextMuted);
		else agoraRtcService.setMicrophoneMuted(nextMuted);
		liveAndRoomService.sendLiveMediaState(stream.id, currentUser.id, {
			isCameraOn,
			isMicMuted: nextMuted,
			isFrontCamera
		});
		if (nextMuted) {
			setAudioVolumeLevel(0);
			showToast("🔇 Microphone Muted (Realtime Off)");
		} else showToast("🎙️ Microphone Active (Realtime On)");
	};
	const handleToggleViewerSound = () => {
		const nextMuted = !isMuted;
		setIsMuted(nextMuted);
		setViewerSoundMuted(nextMuted);
		if (!nextMuted) setAutoplayBlocked(false);
		agoraRtcService.setSpeakerMuted(nextMuted);
		cloudflareRtcService.setSpeakerMuted(nextMuted);
		if (!nextMuted) {
			agoraRtcService.resumeRemoteAudio();
			cloudflareRtcService.resumeRemoteAudio();
		}
		if (remoteWebRtcVideoRef.current) {
			remoteWebRtcVideoRef.current.muted = nextMuted;
			if (!nextMuted) remoteWebRtcVideoRef.current.play().catch(() => {});
		}
		showToast(nextMuted ? "🔇 Stream sound muted" : "🔊 Stream sound active");
	};
	const handleUnlockViewerAudio = () => {
		setIsMuted(false);
		setViewerSoundMuted(false);
		setAutoplayBlocked(false);
		agoraRtcService.setSpeakerMuted(false);
		agoraRtcService.resumeRemoteAudio();
		cloudflareRtcService.setSpeakerMuted(false);
		cloudflareRtcService.resumeRemoteAudio();
		if (remoteWebRtcVideoRef.current) {
			remoteWebRtcVideoRef.current.muted = false;
			remoteWebRtcVideoRef.current.play().catch(() => {});
		}
		showToast("🔊 Live stream audio enabled");
	};
	const handleFlipCamera = async () => {
		if (isFlippingCamera || isAcquiringRef.current) return;
		setIsFlippingCamera(true);
		const nextFront = !isFrontCamera;
		setIsFrontCamera(nextFront);
		if (mediaTransportRef.current === "cloudflare_sfu") {
			await cloudflareRtcService.switchCamera();
			if (localPlayerContainerRef.current) cloudflareRtcService.attachLocalVideo(localPlayerContainerRef.current);
		} else {
			await startCamera(nextFront);
			await agoraRtcService.flipCamera();
			if (localPlayerContainerRef.current) agoraRtcService.playLocalVideo(localPlayerContainerRef.current);
		}
		showToast(nextFront ? "🤳 Switched to Front Camera (Selfie)" : "📷 Switched to Back Camera (Rear)");
		setTimeout(() => setIsFlippingCamera(false), 500);
	};
	const handleRetryHostCamera = async () => {
		setCameraPermissionDenied(false);
		agoraRtcService.resetPermissionDeniedFlags();
		const newStream = await startCamera(isFrontCamera);
		if (!newStream) {
			showToast("Please allow Camera & Microphone permissions in settings");
			return;
		}
		webrtcMediaService.updateLiveHostStream(newStream);
		if (mediaTransportRef.current === "cloudflare_sfu") try {
			if (await cloudflareRtcService.setCameraEnabled(true) && localPlayerContainerRef.current) {
				cloudflareRtcService.attachLocalVideo(localPlayerContainerRef.current);
				setHasAgoraLocalVideo(true);
			}
		} catch (err) {
			console.warn("[Live Media] Cloudflare SFU camera republish notice:", err);
		}
		else if (mediaTransportRef.current === "agora") try {
			await agoraRtcService.switchRole("host", {
				enableVideo: true,
				enableAudio: !isMicMuted,
				mediaStream: newStream
			});
			if (localPlayerContainerRef.current && agoraRtcService.getLocalVideoTrack()) {
				agoraRtcService.playLocalVideo(localPlayerContainerRef.current);
				setHasAgoraLocalVideo(true);
			}
		} catch (err) {
			console.warn("[Live Media] Agora camera republish notice:", err);
			setHasAgoraLocalVideo(false);
		}
		else setHasAgoraLocalVideo(false);
		showToast("Camera & microphone are now live");
	};
	(0, import_react.useEffect)(() => {
		let isSubscribed = true;
		let hasAgoraTrack = false;
		let webrtcFallbackStarted = false;
		let agoraFallbackTimer = null;
		const role = isActualHost && isHostMode ? "host" : "audience";
		setAgoraRole(role);
		setHasRemoteAgoraStream(false);
		setHasAgoraLocalVideo(false);
		setRemoteWebRtcStream(null);
		setAutoplayBlocked(false);
		const startWebRtcViewerFallback = () => {
			if (!isSubscribed || webrtcFallbackStarted || hasAgoraTrack) return;
			webrtcFallbackStarted = true;
			webrtcMediaService.startLiveViewer(stream.id, currentUser.id, stream.host.id, {
				onRemoteStream: (remoteStream) => {
					if (!isSubscribed) return;
					if (agoraFallbackTimer) {
						clearTimeout(agoraFallbackTimer);
						agoraFallbackTimer = null;
					}
					setMediaTransport("webrtc");
					setRemoteWebRtcStream(remoteStream);
					setHasRemoteAgoraStream(true);
					const hasActiveVideo = remoteStream.getVideoTracks().some((t) => t.readyState === "live" && t.enabled);
					setRemoteHostIsCameraOn(hasActiveVideo || remoteStream.getVideoTracks().length > 0);
					setAgoraConnected(true);
					setAgoraConnectionState("connected");
					agoraRtcService.leaveChannel().catch(() => {});
				},
				onStatusChange: (status) => {
					if (!isSubscribed || hasAgoraTrack) return;
					if (status === "connected") {
						setAgoraConnected(true);
						setAgoraConnectionState("connected");
					} else if (status === "connecting" || status === "reconnecting") setAgoraConnectionState("connecting");
					else if (status === "failed") setAgoraConnectionState("error");
				},
				onAutoplayBlocked: () => {
					if (!isSubscribed) return;
					setAutoplayBlocked(true);
					setViewerSoundMuted(true);
				}
			}, currentUser);
		};
		const setupLiveMedia = async () => {
			try {
				setAgoraConnectionState("connecting");
				setMediaTransport("connecting");
				setNativeLiveAudioMode(true);
				let acquiredStream = mediaStreamRef.current;
				let effectiveCameraOn = isCameraOn;
				let effectiveFront = isFrontCamera;
				let effectiveMicMuted = isMicMuted;
				if (role === "host" && !acquiredStream) {
					const staged = consumeStagedLiveStream();
					if (staged && staged.stream.getTracks().some((t) => t.readyState === "live")) {
						acquiredStream = staged.stream;
						mediaStreamRef.current = staged.stream;
						effectiveCameraOn = staged.isCameraOn;
						effectiveFront = staged.isFront;
						effectiveMicMuted = !staged.isMicOn;
						setIsCameraOn(staged.isCameraOn);
						setIsFrontCamera(staged.isFront);
						setIsMicMuted(!staged.isMicOn);
						setCameraLabel(staged.label);
						setIsRealBackCamera(staged.isRealBackCamera);
						setHasWebcamStream(staged.isCameraOn && staged.stream.getVideoTracks().length > 0);
						setCameraPermissionDenied(false);
						if (videoElementRef.current && staged.isCameraOn) {
							videoElementRef.current.srcObject = staged.stream;
							videoElementRef.current.play().catch(() => {});
						}
						if (staged.hasAudio) audioAnalyserControllerRef.current = createAudioAnalyser(staged.stream);
					} else if (isCameraOn) {
						acquiredStream = await startCamera(isFrontCamera);
						if (!isSubscribed) return;
					}
				}
				const stickyStreamEngine = await rtcEngineManager.resolveRoomEngine(stream.id, stream.rtcEngine);
				if (!isSubscribed) return;
				if (stickyStreamEngine === "CLOUDFLARE_SFU") {
					setMediaTransport("cloudflare_sfu");
					const cfJoin = await cloudflareRtcService.joinRoom({
						roomId: stream.id,
						userId: currentUser.id,
						userName: currentUser.name,
						role: role === "host" ? "host" : "audience",
						enableAudio: role === "host" ? !effectiveMicMuted : false,
						enableVideo: role === "host" ? effectiveCameraOn : false,
						roomKind: "live",
						cameraFacing: effectiveFront ? "user" : "environment",
						mediaStream: role === "host" ? acquiredStream : null
					}, {
						onConnectionStateChange: (state) => {
							if (!isSubscribed) return;
							if (state === "connected") {
								setAgoraConnected(true);
								setAgoraConnectionState("connected");
							} else if (state === "connecting" || state === "reconnecting") setAgoraConnectionState("connecting");
							else setAgoraConnected(false);
						},
						onRemoteParticipantsChange: (participants) => {
							if (!isSubscribed || role !== "audience") return;
							const hostParticipant = participants.find((p) => p.userId === stream.host.id) || participants.find((p) => p.hasVideo || p.hasAudio) || participants[0];
							if (hostParticipant) {
								setHasRemoteAgoraStream(true);
								if (hostParticipant.hasVideo && remotePlayerContainerRef.current) cloudflareRtcService.attachRemoteVideo(hostParticipant.userId, remotePlayerContainerRef.current);
								cloudflareRtcService.setSpeakerMuted(isMutedRef.current);
							}
						},
						onAutoplayBlocked: () => {
							if (isSubscribed) setAutoplayBlocked(true);
						}
					});
					if (!isSubscribed) {
						cloudflareRtcService.leaveRoom(stream.id).catch(() => {});
						return;
					}
					if (cfJoin.success) {
						setMediaTransport("cloudflare_sfu");
						setAgoraConnected(true);
						setAgoraConnectionState("connected");
						if (role === "host") {
							if (audioAnalyserControllerRef.current) {
								audioAnalyserControllerRef.current.cleanup();
								audioAnalyserControllerRef.current = null;
							}
							if (localPlayerContainerRef.current && effectiveCameraOn) {
								cloudflareRtcService.attachLocalVideo(localPlayerContainerRef.current);
								setHasAgoraLocalVideo(true);
								setHasWebcamStream(true);
							}
						}
						return;
					}
					console.warn("[Live Media] Cloudflare SFU live stream join failed:", cfJoin.error);
				}
				const config = await agoraRtcService.getAgoraConfig();
				if (!isSubscribed) return;
				setAgoraConfig(config);
				if (config.configured && config.appId) try {
					const tokenData = await agoraRtcService.requestRtcToken(stream.id, currentUser.id, role === "host" ? "broadcaster" : "audience");
					if (!isSubscribed) return;
					if (Boolean(tokenData.token) || tokenData.configured && tokenData.tokenRequired === false) {
						setMediaTransport("agora");
						await agoraRtcService.joinChannel({
							appId: config.appId,
							channelName: stream.id,
							userAccount: currentUser.id,
							role,
							token: tokenData.token,
							enableVideo: effectiveCameraOn && Boolean(acquiredStream || !cameraPermissionDenied),
							enableAudio: !effectiveMicMuted,
							isFront: effectiveFront,
							mediaStream: acquiredStream
						});
						if (!isSubscribed) return;
						setAgoraConnected(true);
						setAgoraConnectionState("connected");
						if (agoraRtcService.getIsCameraPermissionDenied()) setCameraPermissionDenied(true);
						if (role === "host") {
							if (localPlayerContainerRef.current && agoraRtcService.getLocalVideoTrack()) {
								agoraRtcService.playLocalVideo(localPlayerContainerRef.current);
								setHasAgoraLocalVideo(true);
							}
							webrtcMediaService.startLiveHost(stream.id, currentUser.id, acquiredStream);
						} else if (role === "audience") {
							const existingHost = agoraRtcService.getRemoteHosts().find((h) => String(h.uid) === String(stream.host.id)) || agoraRtcService.getRemoteHosts()[0];
							if (existingHost && (existingHost.videoTrack || existingHost.audioTrack)) {
								hasAgoraTrack = true;
								if (existingHost.videoTrack && remotePlayerContainerRef.current) {
									agoraRtcService.playRemoteVideo(existingHost.uid, remotePlayerContainerRef.current);
									setHasRemoteAgoraStream(true);
								}
								if (existingHost.audioTrack) {
									setHasRemoteAgoraStream(true);
									if (!isMutedRef.current) try {
										existingHost.audioTrack.play();
									} catch {
										setAutoplayBlocked(true);
										setViewerSoundMuted(true);
									}
								}
								setRemoteHostIsCameraOn(existingHost.hasVideo);
							} else agoraFallbackTimer = setTimeout(() => {
								if (isSubscribed && !hasAgoraTrack) startWebRtcViewerFallback();
							}, 4e3);
						}
						return;
					}
				} catch (agoraErr) {
					if (agoraErr?.message === "AGORA_JOIN_SUPERSEDED" || !isSubscribed) return;
					console.warn("[Live Media] Agora connection failed, falling back to real-time WebRTC:", agoraErr?.message || agoraErr);
					await agoraRtcService.leaveChannel(stream.id).catch(() => {});
				}
				if (!isSubscribed) return;
				setHasAgoraLocalVideo(false);
				setMediaTransport("webrtc");
				if (role === "host") {
					webrtcMediaService.startLiveHost(stream.id, currentUser.id, acquiredStream);
					setAgoraConnected(true);
					setAgoraConnectionState("connected");
				} else startWebRtcViewerFallback();
			} catch (err) {
				console.warn("[Live Media] Connection notice:", err?.message || err);
				if (isSubscribed) setAgoraConnectionState("error");
			}
		};
		setupLiveMedia();
		const unsubAgoraStatus = agoraRtcService.onStatusChange((status) => {
			if (!isSubscribed || mediaTransportRef.current !== "agora") return;
			if (status.channelName && status.channelName !== stream.id) return;
			if (status.state === "CONNECTED") {
				setAgoraConnected(true);
				setAgoraConnectionState("connected");
			} else if (status.state === "CONNECTING" || status.state === "RECONNECTING") setAgoraConnectionState("connecting");
			else if (status.state === "DISCONNECTED" || status.state === "DISCONNECTING") {
				setAgoraConnected(false);
				setAgoraConnectionState("idle");
			}
		});
		const unsubRemote = agoraRtcService.onRemoteTrack((remoteHost) => {
			if (!isSubscribed || agoraRtcService.getCurrentChannel() !== stream.id) return;
			try {
				if (remoteHost.videoTrack || remoteHost.audioTrack) {
					hasAgoraTrack = true;
					if (agoraFallbackTimer) {
						clearTimeout(agoraFallbackTimer);
						agoraFallbackTimer = null;
					}
					if (webrtcFallbackStarted) {
						webrtcMediaService.stopLive();
						webrtcFallbackStarted = false;
					}
					setMediaTransport("agora");
					setAgoraConnected(true);
					setAgoraConnectionState("connected");
				}
				if (remoteHost.videoTrack && remotePlayerContainerRef.current) {
					agoraRtcService.playRemoteVideo(remoteHost.uid, remotePlayerContainerRef.current);
					setHasRemoteAgoraStream(true);
				}
				if (remoteHost.audioTrack) {
					setHasRemoteAgoraStream(true);
					if (!isMutedRef.current) try {
						remoteHost.audioTrack.play();
					} catch {
						setAutoplayBlocked(true);
						setViewerSoundMuted(true);
					}
				}
				setRemoteHostIsCameraOn(remoteHost.hasVideo);
			} catch (e) {
				console.warn("[Agora Solo Live] Play remote track warning:", e);
			}
		});
		const unsubAutoplay = agoraRtcService.onAutoplayBlocked(() => {
			if (!isSubscribed) return;
			setAutoplayBlocked(true);
			setViewerSoundMuted(true);
		});
		const unsubUserLeft = agoraRtcService.onUserLeft((leftUid) => {
			if (!isSubscribed) return;
			if (String(leftUid) === String(stream.host.id) && !isActualHost && mediaTransportRef.current === "agora") {
				hasAgoraTrack = false;
				setHasRemoteAgoraStream(false);
				showToast("Host temporarily disconnected from media stream");
			}
		});
		return () => {
			isSubscribed = false;
			if (agoraFallbackTimer) {
				clearTimeout(agoraFallbackTimer);
				agoraFallbackTimer = null;
			}
			unsubAgoraStatus();
			unsubRemote();
			unsubAutoplay();
			unsubUserLeft();
			webrtcMediaService.stopLive();
			agoraRtcService.leaveChannel(stream.id).catch(() => {});
			setNativeLiveAudioMode(false);
			if (audioAnalyserControllerRef.current) {
				audioAnalyserControllerRef.current.cleanup();
				audioAnalyserControllerRef.current = null;
			}
			if (mediaStreamRef.current) {
				stopMediaStream(mediaStreamRef.current);
				mediaStreamRef.current = null;
			}
		};
	}, [
		stream.id,
		currentUser.id,
		isActualHost,
		isHostMode
	]);
	(0, import_react.useEffect)(() => {
		if (!activePKSession) return;
		pkService.subscribeToMatch(activePKSession.id);
		const updateTimer = () => {
			const now = Date.now();
			const left = Math.max(0, Math.ceil((activePKSession.endTime - now) / 1e3));
			setSecondsRemaining(left);
		};
		updateTimer();
		const timerInterval = setInterval(updateTimer, 1e3);
		const unsubscribe = pkService.addEventListener((event, payload) => {
			if (event === "pk:likes_updated" && payload?.likeEvent) triggerHeartAnimation(payload.likeEvent.x || 50, payload.likeEvent.y || 50, payload.likeEvent.recipientId === activePKSession.host1.user.id ? "left" : "right");
			else if (event === "pk:gift_dropped" && payload?.giftEvent) showToast(`🎁 ${payload.giftEvent.sender.name} sent ${payload.giftEvent.quantity}x ${payload.giftEvent.gift.name} (+${payload.giftEvent.points} pts)!`);
		});
		return () => {
			clearInterval(timerInterval);
			unsubscribe();
			pkService.unsubscribeFromMatch();
		};
	}, [activePKSession?.id, activePKSession?.endTime]);
	(0, import_react.useEffect)(() => {
		messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
	}, [messages]);
	const showToast = (msg) => {
		setToastMessage(msg);
		setTimeout(() => setToastMessage(null), 2500);
	};
	const triggerHeartAnimation = (xPercent, yPercent, side) => {
		const id = Date.now() + Math.random();
		const colors = [
			"#F328D5",
			"#8B20FF",
			"#FFC84A",
			"#EC4899",
			"#06B6D4",
			"#EF4444"
		];
		const randomColor = colors[Math.floor(Math.random() * colors.length)];
		const rotation = (Math.random() - .5) * 28;
		const particles = Array.from({ length: 6 }).map((_, i) => {
			const angle = (i * 60 + (Math.random() - .5) * 25) * (Math.PI / 180);
			const dist = 35 + Math.random() * 32;
			return {
				id: i,
				burstX: Math.cos(angle) * dist,
				burstY: Math.sin(angle) * dist,
				color: colors[i % colors.length],
				size: 4 + Math.random() * 4
			};
		});
		setBurstHearts((prev) => [...prev, {
			id,
			x: xPercent,
			y: yPercent,
			color: randomColor,
			hostSide: side,
			rotation,
			particles
		}]);
		setTimeout(() => {
			setBurstHearts((prev) => prev.filter((h) => h.id !== id));
		}, 1300);
	};
	const handleAreaPointerDown = (e, side = "left") => {
		const target = e.target;
		if (target.closest("button") || target.closest("input") || target.closest("form")) return;
		const now = Date.now();
		const rect = e.currentTarget.getBoundingClientRect();
		const clientX = e.clientX;
		const clientY = e.clientY;
		const prev = lastTapRef.current;
		const dist = Math.hypot(clientX - prev.x, clientY - prev.y);
		if (now - prev.time < 380 && dist < 70 && prev.side === side) {
			lastTapRef.current = {
				time: 0,
				x: 0,
				y: 0,
				side: ""
			};
			const xPercent = Math.max(8, Math.min(92, (clientX - rect.left) / rect.width * 100));
			const yPercent = Math.max(10, Math.min(88, (clientY - rect.top) / rect.height * 100));
			triggerHeartAnimation(xPercent, yPercent, side);
			const nextLikesOptimistic = streamLikes + 1;
			setStreamLikes(nextLikesOptimistic);
			updateFirestoreLiveLikes(stream.id, nextLikesOptimistic);
			liveAndRoomService.sendLiveHeart(stream.id, currentUser.id, 1, {
				host: stream.host,
				title: stream.title,
				category: stream.category
			}).then((nextTotal) => {
				if (nextTotal > 0) setStreamLikes((prev) => Math.max(prev, nextTotal));
			});
			if (activePKSession) {
				const targetHostId = side === "left" ? activePKSession.host1.user.id : activePKSession.host2.user.id;
				pkService.sendPKLike(activePKSession.id, targetHostId, 1, xPercent, yPercent);
			}
		} else lastTapRef.current = {
			time: now,
			x: clientX,
			y: clientY,
			side
		};
	};
	const handleQuickHeart = () => {
		if (!isActualHost && blockedByUserIdsRef.current.has(stream.host.id)) {
			showToast("You cannot interact with this live stream.");
			return;
		}
		const xPercent = 65 + Math.random() * 20;
		const yPercent = 58 + Math.random() * 18;
		triggerHeartAnimation(xPercent, yPercent, "left");
		const nextLikesOptimistic = streamLikes + 1;
		setStreamLikes(nextLikesOptimistic);
		updateFirestoreLiveLikes(stream.id, nextLikesOptimistic);
		liveAndRoomService.sendLiveHeart(stream.id, currentUser.id, 1, {
			host: stream.host,
			title: stream.title,
			category: stream.category
		}).then((nextTotal) => {
			if (nextTotal > 0) setStreamLikes((prev) => Math.max(prev, nextTotal));
		});
		if (activePKSession) pkService.sendPKLike(activePKSession.id, activePKSession.host1.user.id, 1, xPercent, yPercent);
	};
	const handleSendMessage = async (e, customText) => {
		if (e) e.preventDefault();
		const textToSend = (customText || inputMessage).trim();
		if (!textToSend) return;
		if (!isActualHost && blockedByUserIdsRef.current.has(stream.host.id)) {
			showToast("You cannot interact with this live stream.");
			return;
		}
		setInputMessage("");
		setShowEmojiPicker(false);
		const msgId = `cm_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
		const optimisticMsg = {
			id: msgId,
			senderId: currentUser.id,
			senderName: currentUser.name,
			senderAvatar: currentUser.avatar,
			text: textToSend,
			timestamp: "Now",
			isHost: isActualHost
		};
		setMessages((prev) => prev.some((m) => m.id === msgId) ? prev : [...prev.slice(-79), optimisticMsg]);
		const streamMeta = {
			host: stream.host,
			title: stream.title,
			category: stream.category
		};
		const [fsResult, backendResult] = await Promise.all([sendFirestoreLiveComment(stream.id, currentUser, textToSend, isActualHost, msgId).catch(() => null), liveAndRoomService.sendLiveComment(stream.id, currentUser, textToSend, msgId, streamMeta).catch((err) => {
			const errMsg = String(err?.message || err || "");
			if (/block|403|forbidden/i.test(errMsg)) return { blocked: true };
			return null;
		})]);
		if (backendResult && "blocked" in backendResult) {
			setMessages((prev) => prev.filter((m) => m.id !== msgId));
			showToast("You are blocked from commenting in this live stream.");
			return;
		}
		if (!fsResult && !backendResult) {
			setMessages((prev) => prev.filter((m) => m.id !== msgId));
			showToast("Could not send message. Please check your connection.");
			setInputMessage(textToSend);
		}
	};
	const handlePinMessage = (text) => {
		setPinnedMessage(text);
		showToast("Pinned to live chat");
	};
	const handleSendEmoji = (emoji) => {
		setInputMessage((prev) => prev + emoji);
		setShowEmojiPicker(false);
	};
	const formatDuration = (totalSeconds) => {
		const mins = Math.floor(totalSeconds / 60);
		const secs = totalSeconds % 60;
		return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
	};
	const host1 = activePKSession?.host1;
	const host2 = activePKSession?.host2;
	const totalScore = (host1?.score || 0) + (host2?.score || 0) || 1;
	const percent1 = Math.round((host1?.score || 0) / totalScore * 100);
	const percent2 = 100 - percent1;
	const leadingSide = (host1?.score || 0) > (host2?.score || 0) ? "left" : (host2?.score || 0) > (host1?.score || 0) ? "right" : "tie";
	const minutes = Math.floor(secondsRemaining / 60);
	const seconds = secondsRemaining % 60;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "relative w-full h-dvh-screen bg-black overflow-hidden flex flex-col justify-between select-none animate-fade-in font-sans",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FullScreenGiftOverlay, {
				latestEvent: activeGiftCelebration && (!activeGiftCelebration.streamId || activeGiftCelebration.streamId === stream.id) ? activeGiftCelebration : null,
				incomingEvents: liveGiftEvents,
				isAppMuted: isMuted,
				positionMode: "absolute",
				scopeId: stream.id,
				isVisible: !isMinimized,
				voiceSafeAudio: true,
				onPlaybackStateChange: () => {
					agoraRtcService.keepVoiceAlive();
					window.setTimeout(() => {
						agoraRtcService.keepVoiceAlive();
					}, 220);
				},
				onEventFinished: onGiftCelebrationFinished
			}),
			toastMessage && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "absolute top-[calc(var(--safe-top)+6.25rem)] left-1/2 -translate-x-1/2 z-50 bg-[#8B20FF] text-white text-xs font-bold py-2 px-4 rounded-full shadow-lg shadow-[#8B20FF]/50 animate-fade-in pointer-events-none flex items-center gap-1.5 border border-white/20 max-w-[90vw] text-center",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: toastMessage })
			}),
			showForfeitConfirm && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "absolute inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "w-full max-w-sm bg-[#160C25] border border-red-500/30 p-5 rounded-3xl text-center space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
							className: "text-base font-bold text-white",
							children: "Forfeit PK Battle?"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-[#B9AECF]",
							children: "Forfeiting will immediately award victory to the opposing host. Are you sure?"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: () => setShowForfeitConfirm(false),
								className: "flex-1 py-2.5 rounded-xl bg-white/10 text-white text-xs font-bold",
								children: "Cancel"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: () => {
									setShowForfeitConfirm(false);
									onForfeitPK?.();
								},
								className: "flex-1 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold",
								children: "Confirm Forfeit"
							})]
						})
					]
				})
			}),
			showEndLiveConfirm && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "absolute inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "w-full max-w-sm bg-[#160C25] border border-white/15 p-6 rounded-3xl text-center space-y-4 shadow-2xl",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "w-14 h-14 rounded-full bg-rose-500/20 border border-rose-500/35 text-rose-400 flex items-center justify-center mx-auto",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-7 h-7 stroke-[2.5]" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
							className: "text-lg font-black text-white font-display",
							children: "End Live Broadcast?"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-[#B9AECF]",
							children: "Your camera & mic will turn off, your live card will be removed immediately, and viewers will be returned home."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-3 gap-2 bg-[#090611] p-3 rounded-2xl border border-white/10 text-left",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[10px] text-[#B9AECF]",
									children: "Duration"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs font-bold text-white font-mono",
									children: formatDuration(streamSeconds)
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[10px] text-[#B9AECF]",
									children: "Viewers"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs font-bold text-[#06B6D4] font-mono",
									children: liveViewerCount.toLocaleString()
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[10px] text-[#B9AECF]",
									children: "Likes"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs font-bold text-rose-400 font-mono",
									children: streamLikes.toLocaleString()
								})] })
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-col gap-2 pt-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: async () => {
										setShowEndLiveConfirm(false);
										hasExplicitlyLeftLiveRef.current = true;
										if (audioAnalyserControllerRef.current) {
											audioAnalyserControllerRef.current.cleanup();
											audioAnalyserControllerRef.current = null;
										}
										if (mediaStreamRef.current) {
											stopMediaStream(mediaStreamRef.current);
											mediaStreamRef.current = null;
										}
										webrtcMediaService.stopLive();
										await agoraRtcService.leaveChannel().catch(() => {});
										setNativeLiveAudioMode(false);
										await Promise.all([leaveFirestoreLiveViewer(stream.id).catch(() => {}), liveAndRoomService.endLiveStream(stream.id, currentUser.id).catch(() => {})]);
										onEndLive?.(stream.id);
										onClose();
									},
									className: "w-full py-3 rounded-xl bg-gradient-to-r from-red-600 to-rose-700 hover:opacity-90 text-white text-xs font-extrabold shadow-lg shadow-red-600/30 transition-all",
									children: "End Broadcast Now"
								}),
								onMinimize && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => {
										setShowEndLiveConfirm(false);
										onMinimize();
									},
									className: "w-full py-2.5 rounded-xl bg-[#00D4FF]/15 hover:bg-[#00D4FF]/25 border border-[#00D4FF]/40 text-cyan-200 text-xs font-bold transition-colors flex items-center justify-center gap-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Minimize2, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Minimize Live (Stay Connected)" })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setShowEndLiveConfirm(false),
									className: "w-full py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold transition-colors",
									children: "Continue Live"
								})
							]
						})
					]
				})
			}),
			showViewersModal && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				onClick: () => setShowViewersModal(false),
				className: "fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/75 backdrop-blur-sm p-0 sm:p-4 animate-fade-in",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					onClick: (e) => e.stopPropagation(),
					className: "w-full max-w-md bg-[#160C25] border-t sm:border border-white/15 rounded-t-3xl sm:rounded-3xl p-5 shadow-2xl flex flex-col max-h-[75vh]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between pb-3 border-b border-white/10 mb-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
							className: "text-sm font-black text-white flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "w-4 h-4 text-cyan-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
								"Live Viewers (",
								viewersTotalCount.toLocaleString(),
								")"
							] })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[10px] text-[#B9AECF]",
							children: "Real-time connected audience & host"
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: () => setShowViewersModal(false),
							className: "w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2 overflow-y-auto no-scrollbar flex-1 py-1",
						children: [viewersLoading && viewersList.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "py-10 text-center text-xs text-[#B9AECF]",
							children: "Loading live viewers..."
						}) : viewersList.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "py-10 text-center text-xs text-[#B9AECF]",
							children: "No active viewers right now."
						}) : viewersList.map((viewer) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							onClick: () => {
								setShowViewersModal(false);
								onSelectUser({
									id: viewer.userId,
									displayId: viewer.userId.slice(-6).toUpperCase(),
									name: viewer.name,
									username: viewer.username || `@${viewer.name.toLowerCase().replace(/\s+/g, "")}`,
									avatar: viewer.avatar,
									bio: "",
									level: typeof viewer.level === "number" ? viewer.level : 0,
									vipLevel: viewer.vipLevel || 0,
									isVIP: Boolean(viewer.isVIP),
									fansCount: "0",
									followingCount: 0,
									likesCount: "0",
									coins: 0,
									diamonds: 0
								});
							},
							className: "flex items-center justify-between p-2.5 rounded-2xl bg-[#201136] border border-white/5 hover:border-[#F328D5]/40 cursor-pointer transition-colors",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2.5 min-w-0",
								children: [viewer.avatar ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: viewer.avatar,
									alt: viewer.name,
									className: "w-9 h-9 rounded-full object-cover ring-1 ring-white/20 shrink-0"
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "w-9 h-9 rounded-full bg-[#8B20FF] text-white text-xs font-black flex items-center justify-center shrink-0",
									children: (viewer.name || "V").charAt(0).toUpperCase()
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-1.5 flex-wrap",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-xs font-bold text-white truncate",
												children: viewer.name
											}),
											viewer.isHost && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "px-1.5 py-0.2 rounded bg-[#FFC84A] text-black text-[9px] font-black",
												children: "HOST"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StaffRoleTag, {
												userId: viewer.userId,
												size: "xs"
											})
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[10px] text-[#B9AECF] truncate block",
										children: viewer.username || `@${viewer.userId.slice(0, 8)}`
									})]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LevelBadge, {
								level: typeof viewer.level === "number" ? viewer.level : 0,
								size: "sm"
							})]
						}, viewer.userId)), viewersHasMore && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: () => loadLiveViewers(viewersPage + 1, true),
							disabled: viewersLoading,
							className: "w-full py-2 rounded-xl bg-white/10 hover:bg-white/15 text-xs font-bold text-white",
							children: viewersLoading ? "Loading..." : "Load More Viewers"
						})]
					})]
				})
			}),
			activePKSession && host1 && host2 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "absolute inset-0 z-0 flex flex-row bg-[#090611] overflow-hidden select-none",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-[2px] bg-gradient-to-b from-transparent via-[#FF0050] to-[#00F2FE] z-20 shadow-[0_0_12px_#FF0050]" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						onPointerDown: (e) => handleAreaPointerDown(e, "left"),
						className: "relative w-1/2 h-full overflow-hidden border-r border-[#00F2FE]/30 cursor-pointer group select-none touch-manipulation",
						children: [
							isCameraOn && hasWebcamStream ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("video", {
								ref: videoElementRef,
								autoPlay: true,
								playsInline: true,
								muted: true,
								className: `w-full h-full object-cover ${isFrontCamera ? "-scale-x-100" : ""} ${VIDEO_FILTERS[activeFilter].css}`
							}) : !isCameraOn ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "w-full h-full flex flex-col items-center justify-center bg-[#130924] p-4 text-center",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AvatarWithFrame, {
									avatar: host1.user.avatar,
									name: host1.user.name,
									level: host1.user.level || 40,
									size: "lg"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "mt-2 text-xs font-bold text-rose-400 flex items-center gap-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CameraOff, { className: "w-3.5 h-3.5" }), " Camera OFF"]
								})]
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: host1.user.coverImage || stream.coverImage,
								alt: host1.user.name,
								referrerPolicy: "no-referrer",
								className: `w-full h-full object-cover filter brightness-95 pointer-events-none ${VIDEO_FILTERS[activeFilter].css}`
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-black/60 pointer-events-none" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "absolute top-24 left-2.5 z-20 flex flex-col pointer-events-none",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-1.5 bg-black/60 backdrop-blur-md px-2 py-1 rounded-full border border-[#00F2FE]/40 w-fit",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "w-6 h-6 rounded-full overflow-hidden border border-[#00F2FE]",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
													src: host1.user.avatar,
													alt: host1.user.name,
													className: "w-full h-full object-cover"
												})
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[11px] font-black text-white truncate max-w-[70px]",
												children: host1.user.name.split(" ")[0]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[11px] text-[#00F2FE] font-mono font-black",
												children: host1.score.toLocaleString()
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "mt-1",
										children: leadingSide === "left" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "px-2 py-0.5 rounded-full bg-gradient-to-r from-[#FFC84A] to-[#F59E0B] text-black text-[9px] font-black uppercase tracking-wider shadow-md animate-pulse",
											children: [
												"🔥 WINNING (+",
												Math.abs(host1.score - host2.score).toLocaleString(),
												")"
											]
										}) : leadingSide === "right" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "px-2 py-0.5 rounded-full bg-black/60 border border-white/20 text-white/70 text-[9px] font-bold uppercase tracking-wider",
											children: "DEFEND 🛡️"
										}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "px-2 py-0.5 rounded-full bg-white/20 text-white text-[9px] font-bold uppercase",
											children: "TIED ⚔️"
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "mt-1",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "px-2 py-0.5 rounded-full bg-[#00F2FE]/15 border border-[#00F2FE]/40 text-[#00F2FE] text-[9px] font-bold",
											children: "Team Blue"
										})
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "absolute bottom-20 left-2.5 z-20",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: (e) => {
										e.stopPropagation();
										pkService.sendPKGift(activePKSession.id, currentUser, host1.user.id, {
											id: "gift_rose",
											name: "Rose",
											icon: "🌹",
											coins: 5,
											category: "Popular",
											imageColor: "from-rose-500 to-red-600",
											animationType: "pop"
										}, 1);
										showToast(`Sent Rose to ${host1.user.name}! 🌹`);
									},
									className: "px-2.5 py-1 rounded-full bg-[#00F2FE]/25 hover:bg-[#00F2FE]/40 border border-[#00F2FE]/60 text-[#00F2FE] hover:text-white text-[10px] font-black flex items-center gap-1 shadow-md backdrop-blur-md active:scale-95 transition-all",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "🌹" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Support" })]
								})
							}),
							burstHearts.filter((h) => h.hostSide === "left").map((heart) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "absolute pointer-events-none z-30 select-none animate-double-tap-heart",
								style: {
									left: `${heart.x}%`,
									top: `${heart.y}%`
								},
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "relative flex items-center justify-center",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
										viewBox: "0 0 24 24",
										className: "w-14 h-14 filter drop-shadow-[0_0_15px_#00F2FE]",
										style: { transform: `rotate(${heart.rotation}deg)` },
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
											d: "M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z",
											fill: "#00F2FE",
											stroke: "#FFFFFF",
											strokeWidth: "0.8"
										})
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "absolute -top-1 -right-2 px-1.5 py-0.2 rounded-full bg-[#00F2FE] text-black text-[9px] font-black font-mono shadow-md",
										children: "+1"
									})]
								})
							}, heart.id))
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						onPointerDown: (e) => handleAreaPointerDown(e, "right"),
						className: "relative w-1/2 h-full overflow-hidden border-l border-[#FE2C55]/30 cursor-pointer group select-none touch-manipulation",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: host2.user.coverImage || host2.user.avatar,
								alt: host2.user.name,
								referrerPolicy: "no-referrer",
								className: "w-full h-full object-cover filter brightness-95 pointer-events-none"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-black/60 pointer-events-none" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "absolute top-24 right-2.5 z-20 flex flex-col items-end pointer-events-none",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-1.5 bg-black/60 backdrop-blur-md px-2 py-1 rounded-full border border-[#FE2C55]/40 w-fit",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[11px] text-[#FE2C55] font-mono font-black",
												children: host2.score.toLocaleString()
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[11px] font-black text-white truncate max-w-[70px]",
												children: host2.user.name.split(" ")[0]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "w-6 h-6 rounded-full overflow-hidden border border-[#FE2C55]",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
													src: host2.user.avatar,
													alt: host2.user.name,
													className: "w-full h-full object-cover"
												})
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "mt-1",
										children: leadingSide === "right" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "px-2 py-0.5 rounded-full bg-gradient-to-r from-[#FFC84A] to-[#F59E0B] text-black text-[9px] font-black uppercase tracking-wider shadow-md animate-pulse",
											children: [
												"🔥 WINNING (+",
												Math.abs(host2.score - host1.score).toLocaleString(),
												")"
											]
										}) : leadingSide === "left" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "px-2 py-0.5 rounded-full bg-black/60 border border-white/20 text-white/70 text-[9px] font-bold uppercase tracking-wider",
											children: "DEFEND 🛡️"
										}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "px-2 py-0.5 rounded-full bg-white/20 text-white text-[9px] font-bold uppercase",
											children: "TIED ⚔️"
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "mt-1",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "px-2 py-0.5 rounded-full bg-[#FE2C55]/15 border border-[#FE2C55]/40 text-[#FE2C55] text-[9px] font-bold",
											children: "Team Red"
										})
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "absolute bottom-20 right-2.5 z-20",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: (e) => {
										e.stopPropagation();
										pkService.sendPKGift(activePKSession.id, currentUser, host2.user.id, {
											id: "gift_rose",
											name: "Rose",
											icon: "🌹",
											coins: 5,
											category: "Popular",
											imageColor: "from-rose-500 to-red-600",
											animationType: "pop"
										}, 1);
										showToast(`Sent Rose to ${host2.user.name}! 🌹`);
									},
									className: "px-2.5 py-1 rounded-full bg-[#FE2C55]/25 hover:bg-[#FE2C55]/40 border border-[#FE2C55]/60 text-[#FE2C55] hover:text-white text-[10px] font-black flex items-center gap-1 shadow-md backdrop-blur-md active:scale-95 transition-all",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "🌹" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Support" })]
								})
							}),
							burstHearts.filter((h) => h.hostSide === "right").map((heart) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "absolute pointer-events-none z-30 select-none animate-double-tap-heart",
								style: {
									left: `${heart.x}%`,
									top: `${heart.y}%`
								},
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "relative flex items-center justify-center",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
										viewBox: "0 0 24 24",
										className: "w-14 h-14 filter drop-shadow-[0_0_15px_#FE2C55]",
										style: { transform: `rotate(${heart.rotation}deg)` },
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
											d: "M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z",
											fill: "#FE2C55",
											stroke: "#FFFFFF",
											strokeWidth: "0.8"
										})
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "absolute -top-1 -right-2 px-1.5 py-0.2 rounded-full bg-[#FE2C55] text-white text-[9px] font-black font-mono shadow-md",
										children: "+1"
									})]
								})
							}, heart.id))
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "absolute top-[calc(var(--safe-top)+6.5rem)] left-3 right-3 z-30 pointer-events-none",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex items-center justify-center mb-1",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-black/80 backdrop-blur-md border border-white/20 text-white font-mono text-[11px] font-black shadow-xl",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-2 h-2 rounded-full bg-red-500 animate-ping" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-red-400",
											children: "PK ⏱️"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
											minutes,
											":",
											seconds < 10 ? `0${seconds}` : seconds
										] })
									]
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "relative w-full h-3.5 rounded-full bg-black/70 p-[2px] border border-white/20 flex shadow-2xl overflow-hidden",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "h-full bg-gradient-to-r from-[#00F2FE] via-[#06B6D4] to-[#2563EB] rounded-l-full transition-all duration-300 ease-out shadow-[0_0_12px_#00F2FE]",
										style: { width: `${percent1}%` }
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "h-full bg-gradient-to-r from-[#F59E0B] via-[#FE2C55] to-[#EF4444] rounded-r-full transition-all duration-300 ease-out shadow-[0_0_12px_#FE2C55]",
										style: { width: `${percent2}%` }
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "absolute top-0 bottom-0 w-3 -ml-1.5 bg-white rounded-full shadow-[0_0_8px_#FFFFFF] z-10 animate-pulse",
										style: { left: `${percent1}%` }
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex justify-between items-center text-[10px] font-mono font-black mt-0.5 px-1",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-[#00F2FE]",
										children: [percent1, "%"]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-white/60 text-[9px] uppercase tracking-widest font-display",
										children: "⚔️ TikTok Live Battle ⚔️"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-[#FE2C55]",
										children: [percent2, "%"]
									})
								]
							})
						]
					})
				]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				onPointerDown: (e) => handleAreaPointerDown(e, "left"),
				className: "absolute inset-0 z-0 cursor-pointer overflow-hidden select-none touch-manipulation",
				children: [
					isActualHost && isHostMode ? isCameraOn ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative w-full h-full",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								ref: localPlayerContainerRef,
								className: `w-full h-full object-cover [&>div]:w-full [&>div]:h-full [&_video]:w-full [&_video]:h-full [&_video]:object-cover ${(mediaTransport === "agora" || mediaTransport === "cloudflare_sfu") && hasAgoraLocalVideo ? "opacity-100" : "opacity-0 pointer-events-none"}`
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("video", {
								ref: videoElementRef,
								autoPlay: true,
								playsInline: true,
								muted: true,
								className: `w-full h-full object-cover transition-all absolute inset-0 ${isFrontCamera ? "-scale-x-100" : "scale-x-100"} ${VIDEO_FILTERS[activeFilter].css} ${hasWebcamStream && !((mediaTransport === "agora" || mediaTransport === "cloudflare_sfu") && hasAgoraLocalVideo) ? "opacity-100" : "opacity-0 pointer-events-none"}`
							}),
							hasWebcamStream && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "absolute top-[calc(var(--safe-top)+6.75rem)] right-3 sm:right-4 z-20 flex flex-col items-end gap-1.5 pointer-events-auto",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/75 backdrop-blur-md border border-emerald-500/40 text-emerald-400 text-[11px] font-bold shadow-lg",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-2 h-2 rounded-full bg-emerald-400 animate-ping" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: mediaTransport === "agora" || mediaTransport === "cloudflare_sfu" ? "Live HD" : isFrontCamera ? "Front Camera" : "Back Camera" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: (e) => {
												e.stopPropagation();
												handleFlipCamera();
											},
											disabled: isFlippingCamera,
											className: "ml-1 p-1 rounded-full bg-white/20 hover:bg-white/30 text-white transition-transform active:scale-90",
											title: "Rotate between Front and Back Camera",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: `w-3.5 h-3.5 ${isFlippingCamera ? "animate-spin" : ""}` })
										}),
										activeFilter !== "normal" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-[#FFC84A] font-mono ml-0.5",
											children: [
												"[",
												VIDEO_FILTERS[activeFilter].label,
												"]"
											]
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: `flex items-center gap-2 px-3 py-1 rounded-full backdrop-blur-md border text-[11px] font-bold shadow-lg transition-all ${isMicMuted ? "bg-rose-950/80 border-rose-500/40 text-rose-300" : audioVolumeLevel > 8 ? "bg-black/80 border-emerald-400 text-emerald-300 shadow-[0_0_12px_rgba(52,211,153,0.4)]" : "bg-black/70 border-white/15 text-white/90"}`,
									children: isMicMuted ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MicOff, { className: "w-3.5 h-3.5 text-rose-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Mic Muted" })] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mic, { className: `w-3.5 h-3.5 ${audioVolumeLevel > 8 ? "text-emerald-400 animate-pulse" : "text-emerald-400/80"}` }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-end gap-0.5 h-3",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "w-1 bg-emerald-400 rounded-full transition-all duration-75",
													style: { height: `${Math.max(3, Math.min(12, 3 + audioVolumeLevel * .12))}px` }
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "w-1 bg-emerald-400 rounded-full transition-all duration-75",
													style: { height: `${Math.max(4, Math.min(12, 4 + audioVolumeLevel * .18))}px` }
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "w-1 bg-emerald-400 rounded-full transition-all duration-75",
													style: { height: `${Math.max(5, Math.min(12, 5 + audioVolumeLevel * .22))}px` }
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "w-1 bg-emerald-400 rounded-full transition-all duration-75",
													style: { height: `${Math.max(3, Math.min(12, 3 + audioVolumeLevel * .14))}px` }
												})
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-mono text-[10px] text-emerald-400",
											children: audioVolumeLevel > 8 ? "Speaking..." : "Realtime Mic ON"
										}),
										audioVolumeLevel > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "font-mono text-[9px] text-[#FFC84A]",
											children: [audioVolumeLevel, "%"]
										})
									] })
								})]
							}),
							!hasWebcamStream && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "relative w-full h-full flex flex-col items-center justify-center p-6 bg-gradient-to-b from-[#140D24] via-[#090611] to-[#040208] z-10",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "w-20 h-20 rounded-full bg-[#FA26A0]/20 border-2 border-[#FA26A0] flex items-center justify-center text-4xl mb-4 shadow-[0_0_35px_rgba(250,38,160,0.6)] animate-pulse",
										children: cameraPermissionDenied ? "🎙️" : "📹"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "text-lg font-black text-white text-center font-display",
										children: cameraPermissionDenied ? "Live in Audio Mode (Camera Blocked)" : "Device Camera Studio"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-[#9E97AA] text-center max-w-xs mt-1.5 mb-5 leading-relaxed",
										children: cameraPermissionDenied ? "Camera access was blocked in browser settings. Your stream is active with real microphone audio & avatar. Tap below to retry or allow camera." : "Your real camera and microphone will be broadcast to all viewers in real time via Agora RTC."
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-col sm:flex-row items-center gap-3",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: (e) => {
													e.stopPropagation();
													handleRetryHostCamera();
												},
												className: "px-6 py-3 rounded-full bg-gradient-to-r from-[#FA26A0] via-[#F328D5] to-[#8B20FF] text-white text-xs font-black shadow-xl shadow-pink-900/60 flex items-center gap-2 active:scale-95 transition-all",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Camera, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: cameraPermissionDenied ? "Allow Camera & Mic" : "Activate Camera & Mic" })]
											}),
											cameraPermissionDenied && isNativeAndroidApp() && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: (e) => {
													e.stopPropagation();
													openNativeAppSettings();
												},
												className: "px-4 py-2.5 rounded-full bg-amber-500/25 hover:bg-amber-500/35 border border-amber-400/40 text-amber-200 text-xs font-bold transition-all",
												children: "Open Phone Settings"
											}),
											cameraPermissionDenied && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: (e) => {
													e.stopPropagation();
													setIsCameraOn(false);
													if (mediaTransportRef.current === "cloudflare_sfu") cloudflareRtcService.setCameraEnabled(false);
													else agoraRtcService.setCameraEnabled(false);
												},
												className: "px-4 py-2.5 rounded-full bg-white/10 hover:bg-white/15 text-white text-xs font-bold transition-all",
												children: "Stay in Audio Mode 🎙️"
											})
										]
									})
								]
							})
						]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative w-full h-full flex flex-col items-center justify-center bg-[#090611] overflow-hidden",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-t from-black via-[#140827]/80 to-transparent" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative z-10 flex flex-col items-center text-center p-6 max-w-sm",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "relative mb-5 flex items-center justify-center",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute w-36 h-36 rounded-full border border-[#8B20FF]/30 animate-ping" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute w-44 h-44 rounded-full border border-[#F328D5]/20 animate-pulse" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AvatarWithFrame, {
											avatar: stream.host.avatar,
											name: stream.host.name,
											level: stream.host.level || 42,
											size: "xl"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "absolute -bottom-1 -right-1 w-8 h-8 rounded-full bg-rose-600 border-2 border-[#090611] flex items-center justify-center text-white shadow-lg",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CameraOff, { className: "w-4 h-4" })
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "px-3.5 py-1 rounded-full bg-black/70 border border-rose-500/40 text-rose-300 text-xs font-bold mb-2 flex items-center gap-1.5 shadow-lg",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-2 h-2 rounded-full bg-rose-500 animate-pulse" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Your Camera is OFF (Audio Broadcast Active)" })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-[#B9AECF] mb-4",
									children: "Viewers hear your live voice in real time. Tap below to turn video back on."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									onClick: handleToggleCamera,
									className: "px-5 py-2.5 rounded-2xl bg-gradient-to-r from-[#8B20FF] to-[#F328D5] text-white text-xs font-extrabold shadow-lg shadow-pink-500/30 flex items-center gap-2 active:scale-95 transition-all",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Camera, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Turn Camera ON" })]
								})
							]
						})]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative w-full h-full",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								ref: remotePlayerContainerRef,
								className: `w-full h-full overflow-hidden [&>div]:w-full [&>div]:h-full [&_video]:w-full [&_video]:h-full [&_video]:object-cover ${(mediaTransport === "agora" || mediaTransport === "cloudflare_sfu") && hasRemoteAgoraStream && remoteHostIsCameraOn ? "opacity-100" : "opacity-0 absolute inset-0 pointer-events-none"}`
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("video", {
								ref: remoteWebRtcVideoRef,
								autoPlay: true,
								playsInline: true,
								className: `w-full h-full object-cover ${mediaTransport === "webrtc" && hasRemoteAgoraStream && remoteHostIsCameraOn ? "opacity-100" : "opacity-0 absolute inset-0 pointer-events-none"}`
							}),
							hasRemoteAgoraStream && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "absolute top-[calc(var(--safe-top)+6.75rem)] right-3 sm:right-4 z-20 flex flex-col items-end gap-1.5 pointer-events-auto",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/75 backdrop-blur-md border border-emerald-500/40 text-emerald-400 text-[11px] font-bold shadow-lg",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-2 h-2 rounded-full bg-emerald-400 animate-ping" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "LIVE • Real-Time Stream" })]
								}), (viewerSoundMuted || autoplayBlocked) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: (e) => {
										e.stopPropagation();
										handleUnlockViewerAudio();
									},
									className: "px-3 py-1.5 rounded-full bg-[#FA26A0] text-white text-[11px] font-bold shadow-lg shadow-pink-900/50 flex items-center gap-1.5 animate-pulse",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(VolumeX, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Tap to Enable Host Audio" })]
								})]
							}),
							hasRemoteAgoraStream && !remoteHostIsCameraOn && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "relative w-full h-full flex flex-col items-center justify-center bg-[#090611] overflow-hidden",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-t from-black via-[#160A2A]/80 to-transparent" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "relative z-10 flex flex-col items-center text-center p-6 max-w-sm",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "relative mb-5 flex items-center justify-center",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute w-36 h-36 rounded-full border border-pink-500/30 animate-ping" }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute w-44 h-44 rounded-full border border-cyan-400/20 animate-pulse" }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AvatarWithFrame, {
													avatar: stream.host.avatar,
													name: stream.host.name,
													level: stream.host.level || 42,
													size: "xl"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "absolute -bottom-1 -right-1 w-8 h-8 rounded-full bg-rose-600 border-2 border-[#090611] flex items-center justify-center text-white shadow-lg",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CameraOff, { className: "w-4 h-4" })
												})
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "px-3.5 py-1 rounded-full bg-black/70 border border-emerald-500/40 text-emerald-300 text-xs font-bold mb-2 flex items-center gap-1.5 shadow-lg",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-2 h-2 rounded-full bg-emerald-400 animate-ping" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Host Audio Broadcast (Camera Off)" })]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-xs text-[#B9AECF] max-w-xs",
											children: [stream.host.name, " is broadcasting live audio in real time."]
										})
									]
								})]
							}),
							!hasRemoteAgoraStream && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "relative w-full h-full flex flex-col items-center justify-center p-6 bg-gradient-to-b from-[#160B29] via-[#090513] to-[#030107]",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "relative mb-5 flex items-center justify-center",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute w-32 h-32 rounded-full border-2 border-[#FA26A0]/40 border-t-transparent animate-spin" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AvatarWithFrame, {
											avatar: stream.host.avatar,
											name: stream.host.name,
											level: stream.host.level || 42,
											size: "xl"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2 px-4 py-1.5 rounded-full bg-black/70 border border-white/15 text-white text-xs font-bold shadow-lg mb-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-2 h-2 rounded-full bg-cyan-400 animate-ping" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: agoraConnectionState === "connecting" ? "Connecting to Live Stream..." : "Waiting for Host Video Feed..." })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-xs text-[#9E97AA] text-center max-w-xs mb-4",
										children: [
											"Real-time video & audio from ",
											stream.host.name,
											" will appear as soon as the host feed links."
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: async (e) => {
											e.stopPropagation();
											setIsMuted(false);
											setViewerSoundMuted(false);
											setAutoplayBlocked(false);
											setAgoraConnectionState("connecting");
											showToast("Reconnecting real-time live feed...");
											const existing = agoraRtcService.getRemoteHosts().find((h) => String(h.uid) === String(stream.host.id)) || agoraRtcService.getRemoteHosts()[0];
											if (existing && (existing.videoTrack || existing.audioTrack)) {
												setMediaTransport("agora");
												if (existing.videoTrack && remotePlayerContainerRef.current) {
													agoraRtcService.playRemoteVideo(existing.uid, remotePlayerContainerRef.current);
													setHasRemoteAgoraStream(true);
													setRemoteHostIsCameraOn(true);
												}
												if (existing.audioTrack) setHasRemoteAgoraStream(true);
												agoraRtcService.setSpeakerMuted(false);
												agoraRtcService.resumeRemoteAudio();
												setAgoraConnected(true);
												setAgoraConnectionState("connected");
												return;
											}
											if (agoraConfig?.configured && agoraConfig.appId && agoraRtcService.getConnectionState() !== "CONNECTED") try {
												const tokenRes = await agoraRtcService.requestRtcToken(stream.id, currentUser.id, "audience", true);
												if (Boolean(tokenRes.token) || tokenRes.configured && tokenRes.tokenRequired === false) {
													setMediaTransport("agora");
													await agoraRtcService.joinChannel({
														appId: agoraConfig.appId,
														channelName: stream.id,
														userAccount: currentUser.id,
														role: "audience",
														token: tokenRes.token,
														enableVideo: false,
														enableAudio: false
													});
													setAgoraConnected(true);
													setAgoraConnectionState("connected");
													return;
												}
											} catch (rejoinErr) {
												console.warn("[Live Viewer] Agora manual reconnect fallback:", rejoinErr);
											}
											if (webrtcMediaService.isLiveViewerActive(stream.id)) webrtcMediaService.requestOfferFromHost();
											else webrtcMediaService.startLiveViewer(stream.id, currentUser.id, stream.host.id, {
												onRemoteStream: (remoteStream) => {
													setMediaTransport("webrtc");
													setRemoteWebRtcStream(remoteStream);
													setHasRemoteAgoraStream(true);
													const hasActiveVideo = remoteStream.getVideoTracks().some((t) => t.readyState === "live" && t.enabled);
													setRemoteHostIsCameraOn(hasActiveVideo || remoteStream.getVideoTracks().length > 0);
													setAgoraConnected(true);
													setAgoraConnectionState("connected");
													agoraRtcService.leaveChannel().catch(() => {});
												},
												onStatusChange: (status) => {
													if (status === "connected") {
														setAgoraConnected(true);
														setAgoraConnectionState("connected");
													} else if (status === "connecting" || status === "reconnecting") setAgoraConnectionState("connecting");
												},
												onAutoplayBlocked: () => {
													setAutoplayBlocked(true);
													setViewerSoundMuted(true);
												}
											}, currentUser);
											if (remoteWebRtcVideoRef.current) {
												remoteWebRtcVideoRef.current.muted = false;
												remoteWebRtcVideoRef.current.play().catch(() => {});
											}
										},
										className: "px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-white text-xs font-bold flex items-center gap-1.5 transition-all active:scale-95",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Reconnect Feed" })]
									})
								]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-b from-black/75 via-transparent to-black/90 pointer-events-none" }),
					burstHearts.map((heart) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "absolute pointer-events-none z-30 select-none animate-double-tap-heart",
						style: {
							left: `${heart.x}%`,
							top: `${heart.y}%`
						},
						children: [heart.particles.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "absolute pointer-events-none rounded-full animate-particle-sparkle",
							style: {
								left: "50%",
								top: "50%",
								width: `${p.size}px`,
								height: `${p.size}px`,
								backgroundColor: p.color,
								boxShadow: `0 0 10px ${p.color}`,
								"--burst-x": `${p.burstX}px`,
								"--burst-y": `${p.burstY}px`
							}
						}, p.id)), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative flex flex-col items-center justify-center animate-double-tap-heart",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
									viewBox: "0 0 24 24",
									className: "w-24 h-24 sm:w-28 sm:h-28 filter drop-shadow-[0_0_25px_#F328D5] drop-shadow-[0_0_40px_#FFC84A]",
									style: { transform: `rotate(${heart.rotation}deg)` },
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
										d: "M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z",
										fill: "#F328D5",
										stroke: "#FFFFFF",
										strokeWidth: "0.8"
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mt-1 px-4 py-1 rounded-full bg-black/60 backdrop-blur-md border border-[#F328D5]/60 shadow-[0_0_20px_rgba(243,40,213,0.8)]",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-sm font-black text-white tracking-wider drop-shadow-[0_0_10px_#F328D5]",
										children: "Double Tap!"
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "absolute -top-1 -right-2 px-2 py-0.5 rounded-full bg-gradient-to-r from-[#FFC84A] to-[#F328D5] text-[#090611] text-[11px] font-black font-mono shadow-lg shadow-[#F328D5]/60 animate-pulse",
									children: "+1"
								})
							]
						})]
					}, heart.id))
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative z-30 flex flex-col px-3 sm:px-5 safe-pt-3 pb-1.5 gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between gap-1.5 sm:gap-2 min-w-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						onClick: () => onSelectUser(stream.host),
						className: "flex items-center gap-1.5 flex-1 min-w-0 max-w-[58%] sm:max-w-[54%] bg-black/55 backdrop-blur-md border border-white/10 rounded-full pl-1 pr-2 py-1 cursor-pointer hover:bg-black/70 transition-colors shadow-lg",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "shrink-0",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AvatarWithFrame, {
									avatar: stream.host.avatar,
									name: stream.host.name,
									level: stream.host.level || 0,
									size: "sm"
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-col min-w-0 flex-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-xs font-bold text-white leading-tight flex items-center gap-1 min-w-0 flex-wrap",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "truncate",
											children: stream.host.name
										}),
										isActualHost && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "shrink-0 text-[8px] bg-gradient-to-r from-[#FFC84A] to-[#F59E0B] text-[#090611] font-black px-1 py-0.2 rounded-sm uppercase",
											children: "HOST"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StaffRoleTag, {
											userId: stream.host.id,
											badge: stream.host.publicStaffBadge,
											size: "xs"
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-[10px] text-[#FFC84A] font-bold leading-tight flex items-center gap-0.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "🔥" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: stream.host.fansCount || "0" })]
								})]
							}),
							!isActualHost && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: (e) => {
									e.stopPropagation();
									const nextFollow = !isFollowing;
									setIsFollowing(nextFollow);
									onToggleFollow?.(stream.host.id);
									showToast(nextFollow ? `Followed ${stream.host.name}` : `Unfollowed ${stream.host.name}`);
								},
								className: `ml-0.5 px-2 sm:px-2.5 py-1 rounded-full text-[10px] font-bold transition-all active:scale-95 shrink-0 ${isFollowing ? "bg-white/20 text-white" : "bg-gradient-to-r from-[#8B20FF] to-[#F328D5] text-white shadow-md shadow-[#F328D5]/30"}`,
								children: isFollowing ? "Following" : "Follow"
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-1 sm:gap-1.5 shrink-0",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-1",
								children: [viewersList.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => {
										setShowViewersModal(true);
										loadLiveViewers(1, false);
									},
									className: "hidden sm:flex items-center -space-x-2 pr-0.5 cursor-pointer",
									title: "Real-Time Viewers",
									children: viewersList.slice(0, 3).map((v) => v.avatar ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
										src: v.avatar,
										alt: v.name,
										className: "w-6 h-6 rounded-full object-cover border border-[#160C25] ring-1 ring-white/30"
									}, v.userId) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "w-6 h-6 rounded-full bg-[#8B20FF] text-white text-[10px] font-black flex items-center justify-center border border-[#160C25] ring-1 ring-white/30",
										children: (v.name || "V").charAt(0).toUpperCase()
									}, v.userId))
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => {
										setShowViewersModal(true);
										loadLiveViewers(1, false);
									},
									className: "flex items-center gap-1 px-2 py-1 rounded-full bg-black/55 backdrop-blur-md text-white text-xs font-bold border border-white/10 shadow hover:bg-black/75 transition-colors",
									title: "View Live Audience List",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "w-3.5 h-3.5 text-cyan-300" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-mono text-[11px]",
										children: liveViewerCount.toLocaleString()
									})]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PingLatencyIndicator, {}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setShowLeaderboardModal(true),
								className: "w-8 h-8 sm:w-auto sm:px-2.5 rounded-full bg-gradient-to-r from-[#3A2208]/90 to-[#241136]/90 hover:from-[#4E2E0B] hover:to-[#32174A] backdrop-blur-md border border-[#FFC84A]/50 text-[#FFC84A] text-[11px] font-black shadow-lg flex items-center justify-center gap-1 transition-all active:scale-95 shrink-0",
								title: "Open Live Leaderboard (Hourly, Daily, Weekly, Monthly)",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trophy, { className: "w-3.5 h-3.5 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "hidden sm:inline",
									children: "Rank"
								})]
							}),
							canModeratePlatform && !isActualHost && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => onSelectUser(stream.host),
								className: "w-8 h-8 sm:w-auto sm:px-2.5 rounded-full bg-emerald-600/80 hover:bg-emerald-500 backdrop-blur-md border border-emerald-300/60 text-white text-[11px] font-black shadow-lg flex items-center justify-center gap-1 transition-all active:scale-95 shrink-0",
								title: "Moderator Controls (End Live / Ban 24h / Suspend / Block ID)",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "w-3.5 h-3.5 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "hidden sm:inline",
									children: "Mod"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: handleToggleViewerSound,
								className: "w-8 h-8 rounded-full bg-black/55 backdrop-blur-md border border-white/10 flex items-center justify-center text-white hover:bg-black/75 transition-colors shrink-0",
								title: isMuted ? "Unmute" : "Mute",
								children: isMuted ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VolumeX, { className: "w-4 h-4 text-rose-400" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "w-4 h-4" })
							}),
							onMinimize && !isMinimized && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: onMinimize,
								"aria-label": "Minimize Live Broadcast",
								className: "w-8 h-8 rounded-full bg-[#071A38]/85 hover:bg-[#0D2B59] backdrop-blur-md border border-[#00D4FF]/55 flex items-center justify-center text-cyan-300 shadow-[0_0_12px_rgba(0,212,255,0.35)] transition-all active:scale-95 shrink-0",
								title: "Minimize Live (Stay Connected)",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Minimize2, { className: "w-4 h-4" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => {
									if (isActualHost) setShowEndLiveConfirm(true);
									else handleCleanLeaveLive();
								},
								"aria-label": isActualHost ? "End Broadcast / Exit Live" : "Exit Live Stream",
								className: `w-9 h-9 rounded-full backdrop-blur-md border flex items-center justify-center transition-all active:scale-95 shrink-0 shadow-lg ${isActualHost ? "bg-rose-600/90 hover:bg-rose-600 border-white/25 text-white shadow-rose-900/40" : "bg-black/65 hover:bg-black/85 border-white/15 text-white"}`,
								title: isActualHost ? "End Broadcast / Exit Live" : "Exit Stream",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4 stroke-[2.5]" })
							})
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between gap-2 pt-0.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-1.5 min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-1.5 bg-black/60 backdrop-blur-md px-2 py-1 rounded-full border border-white/10 shadow",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "px-1.5 py-0.2 rounded-md bg-[#FFC84A] text-[#090611] text-[10px] font-black",
									children: ["Lv.", hostLevelProgress.currentLevel]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "w-14 sm:w-24 h-2 rounded-full bg-white/20 overflow-hidden",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "h-full bg-gradient-to-r from-[#FFC84A] to-[#F59E0B] rounded-full shadow-[0_0_8px_#FFC84A]",
										style: { width: `${hostLevelProgress.progressPercent}%` }
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-[10px] font-mono font-bold text-white/90",
									children: [hostLevelProgress.progressPercent, "%"]
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-1 px-2 py-0.5 rounded-full bg-gradient-to-r from-[#FF2E93] to-[#FF007A] text-white text-[10px] font-black shadow-md shadow-pink-500/30 shrink-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-1.5 h-1.5 rounded-full bg-white animate-pulse" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "LIVE" })]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-1.5 shrink-0",
						children: [isActualHost && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => {
								const nextMode = !isHostMode;
								setIsHostMode(nextMode);
								showToast(nextMode ? "Switched to Host Control Mode" : "Switched to Viewer Mode");
							},
							className: `px-2 py-1 rounded-full text-[10px] font-extrabold flex items-center gap-1 border transition-all active:scale-95 shadow ${isHostMode ? "bg-[#FFC84A] text-[#090611] border-[#FFC84A] shadow-[#FFC84A]/30" : "bg-black/60 text-white border-white/20 hover:bg-black/80"}`,
							title: "Toggle between Host Controls and Viewer View",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Crown, { className: "w-3 h-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isHostMode ? "Host" : "Viewer" })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "px-2 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/10 text-white font-mono text-[10px] font-bold flex items-center gap-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-1.5 h-1.5 rounded-full bg-red-500 animate-ping" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: formatDuration(streamSeconds) })]
						})]
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex-1 flex flex-col justify-end px-3 sm:px-5 pb-2 pointer-events-none",
				children: [entryNotice && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mb-2 w-fit max-w-[85%] px-3 py-1.5 rounded-full bg-gradient-to-r from-[#8B20FF]/90 to-[#F328D5]/90 backdrop-blur-md border border-white/20 text-white text-xs font-bold shadow-lg animate-fade-in inline-flex items-center gap-1.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LevelBadge, {
						level: entryNotice.level,
						size: "xs",
						className: "shrink-0"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "truncate",
						children: [entryNotice.name, " entered the live."]
					})]
				}), (pinnedMessage || messages.length > 0) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "w-full max-w-sm space-y-1.5 pointer-events-auto",
					children: [pinnedMessage && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "px-3 py-1.5 rounded-xl bg-amber-500/20 border border-amber-400/40 backdrop-blur-md text-[11px] text-amber-200 font-semibold",
						children: pinnedMessage
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "max-h-40 overflow-y-auto no-scrollbar space-y-1 pr-1",
						children: [messages.map((msg) => {
							const liveMatchedViewer = msg.senderId ? viewersList.find((v) => v.userId === msg.senderId) : void 0;
							const msgLevel = msg.senderId === currentUser.id ? currentUser.level || 0 : msg.senderId === stream.host.id ? hostLevelProgress.currentLevel : typeof liveMatchedViewer?.level === "number" ? Math.max(liveMatchedViewer.level, typeof msg.senderLevel === "number" ? msg.senderLevel : 0) : typeof msg.senderLevel === "number" ? msg.senderLevel : 0;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								onClick: () => {
									if (msg.isSystem) return;
									if (canModeratePlatform && msg.senderId && msg.senderId !== currentUser.id) {
										onSelectUser({
											id: msg.senderId,
											displayId: msg.senderId.slice(-6).toUpperCase(),
											name: msg.senderName,
											username: `@${msg.senderName.toLowerCase().replace(/\s+/g, "")}`,
											avatar: msg.senderAvatar || "",
											bio: "",
											level: msgLevel,
											vipLevel: 0,
											isVIP: false,
											fansCount: "0",
											followingCount: 0,
											likesCount: "0",
											coins: 0,
											diamonds: 0
										});
										return;
									}
									if (isActualHost) handlePinMessage(`${msg.senderName}: ${msg.text}`);
									else if (msg.senderId && msg.senderId !== currentUser.id) onSelectUser({
										id: msg.senderId,
										displayId: msg.senderId.slice(-6).toUpperCase(),
										name: msg.senderName,
										username: `@${msg.senderName.toLowerCase().replace(/\s+/g, "")}`,
										avatar: msg.senderAvatar || "",
										bio: "",
										level: msgLevel,
										vipLevel: 0,
										isVIP: false,
										fansCount: "0",
										followingCount: 0,
										likesCount: "0",
										coins: 0,
										diamonds: 0
									});
								},
								className: `px-3 py-1.5 rounded-2xl backdrop-blur-md border text-xs w-fit max-w-full ${msg.isSystem ? "bg-[#8B20FF]/35 border-[#F328D5]/40 text-white" : "bg-black/50 border-white/10 cursor-pointer"}`,
								children: [
									msg.senderId && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LevelBadge, {
										level: msgLevel,
										size: "xs",
										className: "mr-1.5 align-middle shrink-0"
									}),
									msg.isHost && !msg.isSystem && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "mr-1.5 px-1.5 py-0.2 rounded bg-[#FFC84A] text-black text-[9px] font-black",
										children: "HOST"
									}),
									!msg.isSystem && msg.senderId && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StaffRoleTag, {
										userId: msg.senderId,
										size: "xs",
										className: "mr-1 align-middle"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: `font-bold mr-1.5 ${msg.isSystem ? "text-[#FFE28A]" : "text-[#FFC84A]"}`,
										children: [msg.senderName, msg.isSystem ? "" : ":"]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-white/95 break-words",
										children: msg.text
									})
								]
							}, msg.id);
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { ref: messagesEndRef })]
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative z-30 px-3 sm:px-4 pt-3 safe-pb-3 bg-gradient-to-t from-black via-black/90 to-transparent",
				children: [
					activePKSession && host1 && host2 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between gap-3 mb-3 max-w-xl mx-auto",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							onClick: () => onOpenGiftShop(host1.user),
							className: "flex-1 py-2 rounded-xl bg-gradient-to-r from-[#06B6D4] to-[#3B82F6] text-white text-xs font-bold shadow-lg shadow-cyan-500/20 active:scale-95 transition-all flex items-center justify-center gap-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gift, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Gift ", host1.user.name.split(" ")[0]] })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							onClick: () => onOpenGiftShop(host2.user),
							className: "flex-1 py-2 rounded-xl bg-gradient-to-r from-[#EF4444] to-[#F59E0B] text-white text-xs font-bold shadow-lg shadow-red-500/20 active:scale-95 transition-all flex items-center justify-center gap-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gift, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Gift ", host2.user.name.split(" ")[0]] })]
						})]
					}),
					showFilterPicker && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2 mb-3 bg-[#160C25]/95 backdrop-blur-md p-2 px-3 rounded-2xl border border-white/15 max-w-xl mx-auto animate-fade-in shadow-2xl overflow-x-auto no-scrollbar",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-[11px] font-black text-[#FFC84A] shrink-0 mr-1",
							children: "Filters:"
						}), Object.keys(VIDEO_FILTERS).map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							onClick: () => {
								setActiveFilter(f);
								showToast(`Filter applied: ${VIDEO_FILTERS[f].label}`);
							},
							className: `px-3 py-1.5 rounded-xl text-xs font-bold shrink-0 transition-all flex items-center gap-1.5 ${activeFilter === f ? "bg-gradient-to-r from-[#8B20FF] to-[#F328D5] text-white shadow-md" : "bg-white/10 hover:bg-white/20 text-[#B9AECF]"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: VIDEO_FILTERS[f].icon }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: VIDEO_FILTERS[f].label })]
						}, f))]
					}),
					isActualHost && isHostMode && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between gap-1.5 p-2 px-3 rounded-2xl bg-[#160C25]/90 backdrop-blur-md border border-[#F328D5]/35 mb-2.5 max-w-xl mx-auto shadow-2xl",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-1.5 overflow-x-auto no-scrollbar py-0.5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									onClick: handleToggleCamera,
									className: `px-3 py-1.5 rounded-xl text-xs font-extrabold flex items-center gap-1.5 transition-all active:scale-95 shadow ${isCameraOn ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 hover:bg-emerald-500/30" : "bg-rose-500/20 text-rose-300 border border-rose-500/40 hover:bg-rose-500/30"}`,
									title: isCameraOn ? "Turn Camera Off" : "Turn Camera On",
									children: [isCameraOn ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Camera, { className: "w-3.5 h-3.5 stroke-[2.2]" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CameraOff, { className: "w-3.5 h-3.5 stroke-[2.2]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isCameraOn ? "Camera ON" : "Camera OFF" })]
								}),
								isCameraOn && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									onClick: handleFlipCamera,
									disabled: isFlippingCamera,
									className: `px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all active:scale-95 border ${!isFrontCamera ? "bg-[#00F2FE]/20 text-[#00F2FE] border-[#00F2FE]/50 shadow-[0_0_12px_rgba(0,242,254,0.3)]" : "bg-white/10 hover:bg-white/20 text-white border-white/10"}`,
									title: "Rotate Camera (Switch to Back / Front Camera)",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: `w-3.5 h-3.5 ${isFlippingCamera ? "animate-spin" : ""}` }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[11px] font-extrabold",
										children: isFrontCamera ? "Front Cam" : "📷 Back Cam"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									onClick: handleToggleMic,
									className: `px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all active:scale-95 border ${isMicMuted ? "bg-rose-500/20 text-rose-300 border-rose-500/40" : audioVolumeLevel > 8 ? "bg-emerald-500/25 border-emerald-400 text-emerald-300 shadow-[0_0_12px_rgba(52,211,153,0.35)]" : "bg-white/10 hover:bg-white/20 text-white border-white/10"}`,
									title: isMicMuted ? "Unmute Host Microphone" : "Mute Host Microphone",
									children: [
										isMicMuted ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MicOff, { className: "w-3.5 h-3.5 text-rose-400" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mic, { className: `w-3.5 h-3.5 ${audioVolumeLevel > 8 ? "text-emerald-400 animate-pulse" : "text-emerald-400"}` }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[11px]",
											children: isMicMuted ? "Muted" : audioVolumeLevel > 8 ? "Speaking 🔊" : "Mic Live"
										}),
										!isMicMuted && audioVolumeLevel > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-[10px] font-mono text-emerald-400 font-black",
											children: [audioVolumeLevel, "%"]
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									onClick: () => setShowFilterPicker(!showFilterPicker),
									className: `px-2.5 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1 transition-all active:scale-95 ${showFilterPicker ? "bg-[#F328D5] text-white shadow-md" : "bg-white/10 hover:bg-white/20 text-white"}`,
									title: "Camera Beauty & Color Filters",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-3.5 h-3.5 text-[#FFC84A]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[11px]",
										children: "Filters"
									})]
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex items-center gap-1.5 shrink-0",
							children: activePKSession ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								onClick: () => setShowForfeitConfirm(true),
								className: "px-2.5 py-1.5 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-black flex items-center gap-1 shadow active:scale-95",
								title: "Forfeit PK Battle",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flag, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Forfeit" })]
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								onClick: onOpenPK,
								className: "px-2.5 py-1.5 rounded-xl bg-gradient-to-r from-[#F59E0B] to-[#EF4444] text-white text-xs font-black flex items-center gap-1 shadow active:scale-95",
								title: "Challenge Host to PK Battle",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Swords, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "PK" })]
							})
						})]
					}),
					showEmojiPicker && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex items-center gap-2 mb-3 bg-[#160C25]/90 backdrop-blur-md p-2 rounded-2xl border border-white/10 w-fit animate-fade-in shadow-xl mx-auto",
						children: [
							"😍",
							"🔥",
							"👑",
							"💖",
							"👏",
							"🎉",
							"🌹",
							"💎"
						].map((em) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: () => handleSendEmoji(em),
							className: "text-xl hover:scale-125 transition-transform p-1",
							children: em
						}, em))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between gap-2 max-w-xl mx-auto",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
								onSubmit: handleSendMessage,
								className: "flex-1 flex items-center bg-black/55 backdrop-blur-md border border-white/15 rounded-full px-4 py-2.5 focus-within:border-[#F328D5] transition-colors shadow-lg",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									placeholder: isActualHost ? "Say something as Host 👑..." : "Say something...",
									value: inputMessage,
									onChange: (e) => setInputMessage(e.target.value),
									className: "w-full bg-transparent text-xs text-white placeholder-white/50 outline-none"
								}), inputMessage ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "submit",
									className: "w-6 h-6 rounded-full bg-[#F328D5] text-white flex items-center justify-center shrink-0 ml-1 shadow",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { className: "w-3 h-3" })
								}) : null]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: handleQuickHeart,
								className: "relative w-10 h-10 rounded-full bg-gradient-to-tr from-[#FF2E93] to-[#F328D5] flex items-center justify-center text-white shadow-lg shadow-pink-500/40 active:scale-90 transition-all shrink-0",
								title: "Send Heart",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, { className: "w-4.5 h-4.5 fill-white text-white" }), streamLikes > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "absolute -top-1.5 -right-1 px-1.5 py-0.2 rounded-full bg-black/80 border border-pink-400/50 text-[9px] font-black text-pink-200 font-mono",
									children: streamLikes > 999 ? `${(streamLikes / 1e3).toFixed(1)}k` : streamLikes
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: () => onOpenGiftShop(stream.host),
								className: "w-11 h-11 rounded-2xl bg-gradient-to-tr from-[#8B20FF] via-[#F328D5] to-[#FFC84A] flex items-center justify-center text-white shadow-lg shadow-[#F328D5]/50 active:scale-95 transition-all animate-pulse shrink-0",
								title: "Send Gift",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gift, { className: "w-5 h-5 text-white stroke-[2.2]" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: () => {
									const shareUrl = `https://lenzoparty.com/live/${encodeURIComponent(stream.id)}`;
									navigator.clipboard?.writeText(shareUrl).catch(() => {});
									showToast("Live stream link copied to clipboard");
								},
								className: "w-10 h-10 rounded-full bg-black/50 backdrop-blur-md border border-white/10 flex items-center justify-center text-white hover:text-[#06B6D4] transition-colors active:scale-95 shadow",
								title: "Share Stream",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Share2, { className: "w-4 h-4" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: () => setShowEmojiPicker(!showEmojiPicker),
								className: "w-10 h-10 rounded-full bg-black/50 backdrop-blur-md border border-white/10 flex items-center justify-center text-white hover:text-[#FFC84A] transition-colors active:scale-95 shadow",
								title: "Emojis & Presets",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Smile, { className: "w-4 h-4" })
							})
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LiveLeaderboardModal, {
				isOpen: showLeaderboardModal,
				onClose: () => setShowLeaderboardModal(false),
				mode: "solo",
				contextId: stream.id,
				contextTitle: stream.title,
				currentUser,
				onSelectUser
			})
		]
	});
};
export { ActiveLiveScreen };
