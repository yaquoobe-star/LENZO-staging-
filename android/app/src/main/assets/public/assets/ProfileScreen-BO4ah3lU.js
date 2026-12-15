import { r as __toESM } from "./rolldown-runtime-SbdDWaPq.js";
import { $n as require_react, $t as Flame, An as Check, Bt as History, C as Timer, Dn as ChevronRight, Dt as LockOpen, Et as Lock, Fn as Calendar, Ft as KeyRound, Gn as AtSign, H as ShieldAlert, Hn as Ban, Ht as Heart, In as Building2, It as Image, J as Save, Jn as ArrowRightLeft, K as Send, Kt as Globe, Ln as Bookmark, Mn as ChartColumn, N as Smartphone, Nn as Camera, Q as Receipt, Rn as BookmarkCheck, S as Trash2, Sn as CircleX, Tn as CircleAlert, U as Share2, V as ShieldCheck, W as Settings, Wn as Award, Wt as Hash, Yn as ArrowLeft, Yt as Gem, _ as Upload, _t as MessageSquare, at as Percent, bn as Coins, d as Users, f as User, g as UserCheck, h as UserPlus, hn as Crop, j as Sparkles, jt as LayoutGrid, l as Video, mn as Crown, n as Zap, nn as FileText, nt as Play, o as Wallet, q as Search, qt as Gift, r as X, st as PenLine, t as ZoomIn, tt as Plus, vn as Copy, vt as MessageCircle, w as Target, wn as CircleCheck, xn as Clock, y as Trophy, z as Shield } from "./vendor-icons-BIibHCqH.js";
import { A as subscribeActiveAgencies, B as updateAgencyProfile, C as isValidSecretPin, D as searchUsersForCoinTransfer, E as saveAgencySecretPin, F as subscribeHostAgencyRequestsForOwner, G as LevelBadge, H as ModeratorActionPanel, I as subscribeMyAgencyApplications, Ir as uploadUserImage, J as SuperVipTierBadge, K as LevelEmblemBadge, L as subscribeMyHostRequests, Lr as profileService, M as subscribeAgencyCoinTransfers, Mr as resolveFirestoreChunkedReelUrl, O as sendHostJoinRequest, R as subscribeMyOwnedAgencies, S as confirmCoinOrderAndSendCoins, T as rejectOrRemoveHostRequest, U as StaffRoleTag, V as updateHostDealTerms, W as usePublicStaffBadge, Y as VipTierBadge, Yt as unblockUser, _ as acceptHostRequestWithDeal, b as buildWhatsAppUrl, j as subscribeAgencyCoinOrdersForSeller, jr as isFirestoreChunkedVideoUrl, k as submitAgencyApplication, n as equipAchievementBadges, o as AchievementBadgeEmblem, oi as getUserLevelProgress, q as AvatarWithFrame, qt as blockUser, w as rejectCoinOrder, x as cancelMyPendingHostRequest, z as transferCoinsFromAgency } from "./index-Bmt4YRX6.js";
import { t as VerifiedNameTag } from "./VerifiedBadge-CJaSDkN9.js";
import { o as isCurrentAuthAdmin } from "./adminAuth-C86lXIQk.js";
import { i as ACHIEVEMENT_BADGE_DEFINITIONS, l as SUPER_VIP_TIER_DEFINITIONS, n as calculateLevelProgression, p as evaluateAchievementBadges, t as VIP_FRAME_DEFINITIONS } from "./levelAndVipConfig-BmcVWJre.js";
import { t as require_jsx_runtime } from "./vendor-react-Be9Enso3.js";
import { t as BlockedUsersModal } from "./BlockedUsersModal-CWknNJSl.js";
// src/services/profileModuleService.ts
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var COUNTRY_OPTIONS = [
	{
		name: "Pakistan",
		code: "PK",
		flag: "🇵🇰"
	},
	{
		name: "United Arab Emirates",
		code: "AE",
		flag: "🇦🇪"
	},
	{
		name: "Saudi Arabia",
		code: "SA",
		flag: "🇸🇦"
	},
	{
		name: "United States",
		code: "US",
		flag: "🇺🇸"
	},
	{
		name: "United Kingdom",
		code: "GB",
		flag: "🇬🇧"
	},
	{
		name: "India",
		code: "IN",
		flag: "🇮🇳"
	},
	{
		name: "Turkey",
		code: "TR",
		flag: "🇹🇷"
	},
	{
		name: "Canada",
		code: "CA",
		flag: "🇨🇦"
	},
	{
		name: "Germany",
		code: "DE",
		flag: "🇩🇪"
	},
	{
		name: "Malaysia",
		code: "MY",
		flag: "🇲🇾"
	},
	{
		name: "Indonesia",
		code: "ID",
		flag: "🇮🇩"
	},
	{
		name: "Egypt",
		code: "EG",
		flag: "🇪🇬"
	},
	{
		name: "Qatar",
		code: "QA",
		flag: "🇶🇦"
	},
	{
		name: "Kuwait",
		code: "KW",
		flag: "🇰🇼"
	},
	{
		name: "Australia",
		code: "AU",
		flag: "🇦🇺"
	},
	{
		name: "Global",
		code: "GL",
		flag: "🌍"
	}
];
function getCountryFlag(country) {
	if (!country) return "🌍";
	const lower = country.trim().toLowerCase();
	return COUNTRY_OPTIONS.find((c) => c.name.toLowerCase() === lower || c.code.toLowerCase() === lower)?.flag || "🌍";
}
function calculateAgeFromBirthday(birthday) {
	if (!birthday) return null;
	const parsed = new Date(birthday);
	if (Number.isNaN(parsed.getTime())) return null;
	const today = /* @__PURE__ */ new Date();
	let age = today.getFullYear() - parsed.getFullYear();
	const monthDiff = today.getMonth() - parsed.getMonth();
	if (monthDiff < 0 || monthDiff === 0 && today.getDate() < parsed.getDate()) age -= 1;
	if (age < 13 || age > 120) return null;
	return age;
}
/**
* Computes real Top Achievements progress strictly from user's live data.
*/
function computeUserAchievements(input) {
	const { user, publicVideosCount, totalLikesCount, followersCount, followingCount } = input;
	const hasAgency = Boolean(user.agencyId && user.agencyStatus === "active");
	return [
		{
			id: "ach_first_moment",
			title: "First Spotlight",
			category: "creator",
			description: "Upload your first public video or moment to your Lenzo Party profile.",
			rewardLabel: "+Creator Showcase",
			progressCurrent: Math.min(1, publicVideosCount),
			progressTarget: 1,
			tier: "starter"
		},
		{
			id: "ach_social_butterfly",
			title: "Social Circle",
			category: "social",
			description: "Follow 5 creators or party hosts to build your live feed.",
			rewardLabel: "Community Member",
			progressCurrent: Math.min(5, followingCount),
			progressTarget: 5,
			tier: "starter"
		},
		{
			id: "ach_rising_fans",
			title: "Rising Fanbase",
			category: "social",
			description: "Grow your audience to 25 real followers on Lenzo Party Live.",
			rewardLabel: "Rising Host Recognition",
			progressCurrent: Math.min(25, followersCount),
			progressTarget: 25,
			tier: "rising"
		},
		{
			id: "ach_crowd_favorite",
			title: "Crowd Favorite",
			category: "creator",
			description: "Receive 100 total likes across your published moments.",
			rewardLabel: "Popular Host Progress",
			progressCurrent: Math.min(100, totalLikesCount),
			progressTarget: 100,
			tier: "rising"
		},
		{
			id: "ach_agency_alliance",
			title: "Agency Alliance",
			category: "community",
			description: "Join an official Agency or launch your own Crew in Agency Center.",
			rewardLabel: "Agency Star Badge",
			progressCurrent: hasAgency ? 1 : 0,
			progressTarget: 1,
			tier: "rising"
		},
		{
			id: "ach_level_10",
			title: "Silver Ascendant",
			category: "wealth",
			description: "Reach Level 10 on the Lenzo Party Level & VIP Roadmap.",
			rewardLabel: "Silver Knight Tier",
			progressCurrent: Math.min(10, user.level || 1),
			progressTarget: 10,
			tier: "elite"
		},
		{
			id: "ach_diamond_earner",
			title: "Diamond Collector",
			category: "live",
			description: "Earn 1,000 Diamonds from live streams and party room gifts.",
			rewardLabel: "Diamond Host Badge",
			progressCurrent: Math.min(1e3, user.diamonds || 0),
			progressTarget: 1e3,
			tier: "elite"
		},
		{
			id: "ach_vip_royalty",
			title: "VIP Royalty",
			category: "wealth",
			description: "Activate VIP Tier 1 or higher to unlock exclusive avatar frames.",
			rewardLabel: "VIP Frame Aura",
			progressCurrent: user.isVIP || (user.vipLevel || 0) >= 1 ? 1 : 0,
			progressTarget: 1,
			tier: "legend"
		}
	].map((item) => {
		const percent = Math.min(100, Math.round(item.progressCurrent / Math.max(1, item.progressTarget) * 100));
		return {
			...item,
			progressPercent: percent,
			isUnlocked: item.progressCurrent >= item.progressTarget
		};
	});
}
// src/components/screens/EditProfileModal.tsx
var import_jsx_runtime = require_jsx_runtime();
var AVATAR_PRESETS = [
	{
		id: "preset_1",
		label: "Glamour Star",
		url: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop&q=80"
	},
	{
		id: "preset_2",
		label: "Neon Singer",
		url: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=400&auto=format&fit=crop&q=80"
	},
	{
		id: "preset_3",
		label: "Pink Aura",
		url: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=400&auto=format&fit=crop&q=80"
	},
	{
		id: "preset_4",
		label: "Cyber Host",
		url: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&auto=format&fit=crop&q=80"
	},
	{
		id: "preset_5",
		label: "EDM DJ",
		url: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&auto=format&fit=crop&q=80"
	},
	{
		id: "preset_6",
		label: "Esports Pro",
		url: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=400&auto=format&fit=crop&q=80"
	}
];
var COVER_PRESETS = [
	{
		id: "cov_1",
		label: "Neon Stage",
		url: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=1200&auto=format&fit=crop&q=80"
	},
	{
		id: "cov_2",
		label: "Violet Skyline",
		url: "https://images.unsplash.com/photo-1519501025264-65ba15a82390?w=1200&auto=format&fit=crop&q=80"
	},
	{
		id: "cov_3",
		label: "Studio Lights",
		url: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=1200&auto=format&fit=crop&q=80"
	},
	{
		id: "cov_4",
		label: "Midnight Aura",
		url: "https://images.unsplash.com/photo-1534447677768-be436bb09401?w=1200&auto=format&fit=crop&q=80"
	}
];
var EditProfileModal = ({ isOpen, onClose, currentUser, onSaveProfile }) => {
	const [displayName, setDisplayName] = (0, import_react.useState)(currentUser.name || "");
	const [username, setUsername] = (0, import_react.useState)(currentUser.username || "");
	const [bio, setBio] = (0, import_react.useState)(currentUser.bio || "");
	const [avatarUrl, setAvatarUrl] = (0, import_react.useState)(currentUser.avatar || "");
	const [coverUrl, setCoverUrl] = (0, import_react.useState)(currentUser.coverImage || "");
	const [gender, setGender] = (0, import_react.useState)(currentUser.gender || "unspecified");
	const [country, setCountry] = (0, import_react.useState)(currentUser.country || "Pakistan");
	const [birthday, setBirthday] = (0, import_react.useState)(currentUser.birthday || "");
	const [showGender, setShowGender] = (0, import_react.useState)(currentUser.showGender ?? true);
	const [showAge, setShowAge] = (0, import_react.useState)(currentUser.showAge ?? true);
	const [showOnlineStatus, setShowOnlineStatus] = (0, import_react.useState)(currentUser.showOnlineStatus ?? true);
	const [usernameStatus, setUsernameStatus] = (0, import_react.useState)("idle");
	const [usernameErrorText, setUsernameErrorText] = (0, import_react.useState)(null);
	const [stagedAvatarFile, setStagedAvatarFile] = (0, import_react.useState)(null);
	const [stagedCoverFile, setStagedCoverFile] = (0, import_react.useState)(null);
	const [stagedPhotoUrl, setStagedPhotoUrl] = (0, import_react.useState)(null);
	const [photoZoom, setPhotoZoom] = (0, import_react.useState)(1);
	const [isCroppingOpen, setIsCroppingOpen] = (0, import_react.useState)(false);
	const [isLoading, setIsLoading] = (0, import_react.useState)(false);
	const [uploadProgressText, setUploadProgressText] = (0, import_react.useState)(null);
	const [errorMessage, setErrorMessage] = (0, import_react.useState)(null);
	const [successMessage, setSuccessMessage] = (0, import_react.useState)(null);
	const [showAvatarPresets, setShowAvatarPresets] = (0, import_react.useState)(false);
	const [showCoverPresets, setShowCoverPresets] = (0, import_react.useState)(false);
	const avatarInputRef = (0, import_react.useRef)(null);
	const coverInputRef = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		if (isOpen) {
			setDisplayName(currentUser.name || "");
			setUsername(currentUser.username || "");
			setBio(currentUser.bio || "");
			setAvatarUrl(currentUser.avatar || "");
			setCoverUrl(currentUser.coverImage || "");
			setGender(currentUser.gender || "unspecified");
			setCountry(currentUser.country || "Pakistan");
			setBirthday(currentUser.birthday || "");
			setShowGender(currentUser.showGender ?? true);
			setShowAge(currentUser.showAge ?? true);
			setShowOnlineStatus(currentUser.showOnlineStatus ?? true);
			setStagedAvatarFile(null);
			setStagedCoverFile(null);
			setUsernameStatus("idle");
			setUsernameErrorText(null);
			setErrorMessage(null);
			setSuccessMessage(null);
			setUploadProgressText(null);
		}
	}, [isOpen, currentUser]);
	(0, import_react.useEffect)(() => {
		const clean = username.trim().toLowerCase().replace(/^@/, "");
		if (!clean) {
			setUsernameStatus("idle");
			return;
		}
		if (clean === (currentUser.username || "").toLowerCase().replace(/^@/, "")) {
			setUsernameStatus("available");
			setUsernameErrorText(null);
			return;
		}
		if (!/^[a-z0-9_]{3,20}$/.test(clean)) {
			setUsernameStatus("invalid");
			setUsernameErrorText("Must be 3-20 letters, numbers, or underscores.");
			return;
		}
		setUsernameStatus("checking");
		const timer = setTimeout(async () => {
			const res = await profileService.isUsernameAvailable(clean, currentUser.id);
			if (res.available) {
				setUsernameStatus("available");
				setUsernameErrorText(null);
			} else {
				setUsernameStatus("taken");
				setUsernameErrorText(res.message || "Username already taken");
			}
		}, 350);
		return () => clearTimeout(timer);
	}, [
		username,
		currentUser.id,
		currentUser.username
	]);
	if (!isOpen) return null;
	const calculatedAge = calculateAgeFromBirthday(birthday);
	const handleAvatarFileChange = (e) => {
		const file = e.target.files?.[0];
		if (!file) return;
		if (file.size > 5242880) {
			setErrorMessage("Profile photo must be 5MB or smaller.");
			return;
		}
		if (!file.type.startsWith("image/")) {
			setErrorMessage("Please select a valid image (PNG, JPG, WEBP).");
			return;
		}
		setStagedAvatarFile(file);
		const reader = new FileReader();
		reader.onload = (event) => {
			const dataUrl = event.target?.result;
			if (dataUrl) {
				setStagedPhotoUrl(dataUrl);
				setPhotoZoom(1);
				setIsCroppingOpen(true);
				setErrorMessage(null);
			}
		};
		reader.readAsDataURL(file);
		e.target.value = "";
	};
	const handleCoverFileChange = (e) => {
		const file = e.target.files?.[0];
		if (!file) return;
		if (file.size > 5242880) {
			setErrorMessage("Cover photo must be 5MB or smaller.");
			return;
		}
		if (!file.type.startsWith("image/")) {
			setErrorMessage("Please select a valid image (PNG, JPG, WEBP).");
			return;
		}
		setStagedCoverFile(file);
		const reader = new FileReader();
		reader.onload = (event) => {
			const dataUrl = event.target?.result;
			if (dataUrl) {
				setCoverUrl(dataUrl);
				setErrorMessage(null);
			}
		};
		reader.readAsDataURL(file);
		e.target.value = "";
	};
	const handleConfirmCroppedPhoto = () => {
		if (stagedPhotoUrl) {
			setAvatarUrl(stagedPhotoUrl);
			setIsCroppingOpen(false);
			setStagedPhotoUrl(null);
		}
	};
	const validateInputs = async () => {
		setErrorMessage(null);
		const trimmedName = displayName.trim();
		if (trimmedName.length < 2 || trimmedName.length > 30) {
			setErrorMessage("Display Name must be between 2 and 30 characters.");
			return false;
		}
		const cleanUsername = username.trim().replace(/^@/, "");
		if (!/^[a-zA-Z0-9_]{3,20}$/.test(cleanUsername)) {
			setErrorMessage("Username must be 3-20 characters using only letters, numbers, or underscores.");
			return false;
		}
		const check = await profileService.isUsernameAvailable(cleanUsername, currentUser.id);
		if (!check.available && cleanUsername.toLowerCase() !== (currentUser.username || "").toLowerCase().replace(/^@/, "")) {
			setErrorMessage(check.message || "Username already taken. Please choose another.");
			return false;
		}
		if (bio.length > 200) {
			setErrorMessage("Bio must not exceed 200 characters.");
			return false;
		}
		return true;
	};
	const handleSubmit = async (e) => {
		e.preventDefault();
		if (!await validateInputs()) return;
		setIsLoading(true);
		setErrorMessage(null);
		setUploadProgressText(null);
		try {
			let finalAvatarUrl = avatarUrl || currentUser.avatar;
			let finalCoverUrl = coverUrl;
			if (stagedAvatarFile) {
				setUploadProgressText("Uploading profile photo...");
				finalAvatarUrl = await uploadUserImage(stagedAvatarFile, "avatars", (pct) => {
					setUploadProgressText(`Uploading profile photo (${pct}%)...`);
				});
			}
			if (stagedCoverFile) {
				setUploadProgressText("Uploading cover banner...");
				finalCoverUrl = await uploadUserImage(stagedCoverFile, "covers", (pct) => {
					setUploadProgressText(`Uploading cover banner (${pct}%)...`);
				});
			}
			setUploadProgressText("Saving profile...");
			const cleanHandle = username.trim().replace(/^@/, "");
			await onSaveProfile({
				...currentUser,
				name: displayName.trim(),
				username: `@${cleanHandle}`,
				bio: bio.trim(),
				avatar: finalAvatarUrl,
				coverImage: finalCoverUrl,
				gender,
				country,
				birthday,
				showGender,
				showAge,
				showOnlineStatus
			});
			setIsLoading(false);
			setUploadProgressText(null);
			setSuccessMessage("Profile saved and synced!");
			setTimeout(() => {
				setSuccessMessage(null);
				onClose();
			}, 850);
		} catch (err) {
			setIsLoading(false);
			setUploadProgressText(null);
			setErrorMessage(err?.message || "Failed to save profile changes.");
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:p-4 bg-black/85 backdrop-blur-md animate-fade-in",
		onClick: onClose,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "w-full max-w-lg bg-[#140B24] border border-white/10 rounded-t-3xl sm:rounded-3xl overflow-hidden shadow-2xl relative flex flex-col max-h-[92vh]",
			onClick: (e) => e.stopPropagation(),
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-10 h-1 bg-white/20 rounded-full mx-auto mt-2.5 sm:hidden" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "px-5 py-4 border-b border-white/[0.08] flex items-center justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "text-base font-extrabold text-white",
						children: "Edit Profile"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-[#B9AECF]",
						children: "Update your cover banner, photo, identity & privacy controls"
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: onClose,
						disabled: isLoading,
						"aria-label": "Close Edit Profile",
						className: "min-h-[44px] min-w-[44px] rounded-full bg-white/[0.06] hover:bg-white/[0.12] flex items-center justify-center text-white",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
					})]
				}),
				successMessage && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-5 mt-3 p-3 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs font-bold flex items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-4 h-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: successMessage })]
				}),
				errorMessage && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-5 mt-3 p-3 rounded-xl bg-rose-500/20 border border-rose-500/40 text-rose-300 text-xs font-semibold flex items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, { className: "w-4 h-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: errorMessage })]
				}),
				isCroppingOpen && stagedPhotoUrl && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "absolute inset-0 z-40 bg-black/95 flex flex-col items-center justify-center p-5",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "w-full max-w-xs bg-[#1A0E2E] border border-white/15 rounded-3xl p-5 text-center space-y-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-sm font-bold text-white flex items-center gap-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Crop, { className: "w-4 h-4 text-[#FA26A0]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Preview Photo" })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setIsCroppingOpen(false),
									className: "w-8 h-8 rounded-full bg-white/10 text-white flex items-center justify-center",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "relative w-44 h-44 mx-auto rounded-full overflow-hidden border-4 border-[#FA26A0] bg-black",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: stagedPhotoUrl,
									alt: "Profile preview",
									className: "w-full h-full object-cover",
									style: { transform: `scale(${photoZoom})` }
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between text-xs text-[#B9AECF]",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "flex items-center gap-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ZoomIn, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Zoom" })]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "font-mono",
										children: [Math.round(photoZoom * 100), "%"]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "range",
									min: "1",
									max: "2",
									step: "0.05",
									value: photoZoom,
									onChange: (e) => setPhotoZoom(parseFloat(e.target.value)),
									className: "w-full accent-[#FA26A0]"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setIsCroppingOpen(false),
									className: "flex-1 py-2.5 rounded-xl bg-white/10 text-white text-xs font-bold",
									children: "Cancel"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: handleConfirmCroppedPhoto,
									className: "flex-1 py-2.5 rounded-xl bg-gradient-to-r from-[#8B20FF] to-[#FA26A0] text-white text-xs font-bold",
									children: "Apply Photo"
								})]
							})
						]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					ref: avatarInputRef,
					type: "file",
					accept: "image/*",
					className: "hidden",
					onChange: handleAvatarFileChange
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					ref: coverInputRef,
					type: "file",
					accept: "image/*",
					className: "hidden",
					onChange: handleCoverFileChange
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					onSubmit: handleSubmit,
					className: "p-5 overflow-y-auto flex-1 space-y-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-2xl overflow-hidden border border-white/10 bg-[#1B1030]",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "relative h-32 w-full bg-gradient-to-br from-[#2B1055] via-[#4A147A] to-[#1A0B2E]",
									children: [
										coverUrl && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
											src: coverUrl,
											alt: "Cover preview",
											className: "w-full h-full object-cover"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-t from-[#1B1030] via-black/20 to-black/30" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "absolute top-2.5 right-2.5 flex items-center gap-1.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => coverInputRef.current?.click(),
												className: "px-3 py-1.5 rounded-xl bg-black/65 hover:bg-black/80 backdrop-blur-md border border-white/15 text-white text-[11px] font-bold flex items-center gap-1.5",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Image, { className: "w-3.5 h-3.5 text-[#FA26A0]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Change Cover" })]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => setShowCoverPresets((v) => !v),
												className: "px-2.5 py-1.5 rounded-xl bg-black/65 hover:bg-black/80 backdrop-blur-md border border-white/15 text-[#D7CEEB] text-[11px] font-bold",
												children: "Presets"
											})]
										})
									]
								}),
								showCoverPresets && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "px-4 py-3 border-b border-white/[0.08] bg-[#130A22]",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[11px] font-bold text-[#B9AECF] block mb-2",
										children: "Choose a Cover Banner"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "grid grid-cols-4 gap-2",
										children: COVER_PRESETS.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => {
												setCoverUrl(c.url);
												setStagedCoverFile(null);
												setShowCoverPresets(false);
											},
											className: `h-14 rounded-xl overflow-hidden border relative ${coverUrl === c.url ? "border-[#FA26A0] ring-2 ring-[#FA26A0]" : "border-white/10"}`,
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
												src: c.url,
												alt: c.label,
												className: "w-full h-full object-cover"
											})
										}, c.id))
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "px-4 pb-4 -mt-10 relative flex flex-col items-center",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "relative",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AvatarWithFrame, {
												src: avatarUrl,
												name: displayName,
												level: currentUser.level,
												vipLevel: currentUser.equippedVipFrame || currentUser.vipLevel,
												isVIP: currentUser.isVIP,
												size: "lg",
												showFrame: true,
												showVipBadge: false
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => avatarInputRef.current?.click(),
												className: "absolute -bottom-1 -right-1 w-9 h-9 rounded-full bg-gradient-to-tr from-[#8B20FF] to-[#FA26A0] text-white flex items-center justify-center shadow-lg ring-2 ring-[#1B1030]",
												title: "Upload Profile Picture",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Camera, { className: "w-4 h-4" })
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex flex-wrap items-center justify-center gap-2 mt-3",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => avatarInputRef.current?.click(),
												className: "px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/15 text-white text-xs font-bold flex items-center gap-1.5",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, { className: "w-3.5 h-3.5 text-[#FFC84A]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Upload Avatar" })]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => setShowAvatarPresets((v) => !v),
												className: "px-3 py-1.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 text-[#D7CEEB] text-xs font-bold flex items-center gap-1.5",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-3.5 h-3.5 text-[#FA26A0]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Avatar Presets" })]
											})]
										}),
										showAvatarPresets && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "w-full mt-3 pt-3 border-t border-white/10 grid grid-cols-6 gap-2",
											children: AVATAR_PRESETS.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => {
													setAvatarUrl(p.url);
													setStagedAvatarFile(null);
													setShowAvatarPresets(false);
												},
												className: `aspect-square rounded-xl overflow-hidden border ${avatarUrl === p.url ? "border-[#FA26A0] ring-2 ring-[#FA26A0]" : "border-white/10"}`,
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
													src: p.url,
													alt: p.label,
													className: "w-full h-full object-cover"
												})
											}, p.id))
										})
									]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-3.5 rounded-2xl bg-[#090611] border border-white/10 flex items-center justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "w-4 h-4 text-[#FFC84A]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[10px] text-[#B9AECF] font-bold uppercase tracking-wider block",
									children: "Lenzo Party ID"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-sm font-mono font-bold text-white",
									children: currentUser.displayId
								})] })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[10px] bg-white/10 text-[#D7CEEB] px-2.5 py-1 rounded-lg font-mono",
								children: "Permanent"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "text-xs font-bold text-white mb-1.5 flex items-center gap-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(User, { className: "w-3.5 h-3.5 text-[#FA26A0]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Display Name *" })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "text",
							value: displayName,
							maxLength: 30,
							onChange: (e) => setDisplayName(e.target.value),
							placeholder: "Your public display name",
							className: "w-full bg-[#090611] border border-white/10 focus:border-[#FA26A0] rounded-xl px-4 py-2.5 text-sm text-white outline-none"
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between mb-1.5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: "text-xs font-bold text-white flex items-center gap-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AtSign, { className: "w-3.5 h-3.5 text-[#8B20FF]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Username *" })]
									}),
									usernameStatus === "checking" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[11px] text-cyan-400 font-mono",
										children: "Checking..."
									}),
									usernameStatus === "available" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[11px] text-emerald-400 font-bold",
										children: "Available"
									}),
									(usernameStatus === "taken" || usernameStatus === "invalid") && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[11px] text-rose-400 font-bold",
										children: "Unavailable"
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "text",
								value: username,
								maxLength: 21,
								onChange: (e) => {
									let val = e.target.value;
									if (val && !val.startsWith("@")) val = `@${val}`;
									setUsername(val);
								},
								placeholder: "@username",
								className: "w-full bg-[#090611] border border-white/10 focus:border-[#8B20FF] rounded-xl px-4 py-2.5 text-sm text-white font-mono outline-none"
							}),
							usernameErrorText && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[11px] text-rose-400 mt-1 block",
								children: usernameErrorText
							})
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between mb-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "text-xs font-bold text-white",
								children: "Bio"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-[11px] font-mono text-[#B9AECF] tabular-nums",
								children: [bio.length, "/200"]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
							rows: 3,
							maxLength: 200,
							value: bio,
							onChange: (e) => setBio(e.target.value),
							placeholder: "Tell fans about your music, streams, and party vibes...",
							className: "w-full bg-[#090611] border border-white/10 focus:border-[#FA26A0] rounded-xl p-3 text-xs text-white outline-none resize-none leading-relaxed"
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-1 sm:grid-cols-2 gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "text-xs font-bold text-white mb-1.5 flex items-center gap-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Globe, { className: "w-3.5 h-3.5 text-[#06B6D4]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Country / Location" })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
								value: country,
								onChange: (e) => setCountry(e.target.value),
								className: "w-full bg-[#090611] border border-white/10 focus:border-[#06B6D4] rounded-xl px-3 py-2.5 text-xs text-white outline-none",
								children: COUNTRY_OPTIONS.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
									value: c.name,
									className: "bg-[#140B24]",
									children: [
										c.flag,
										" ",
										c.name
									]
								}, c.code))
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "text-xs font-bold text-white mb-1.5 block",
								children: "Gender"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
								value: gender,
								onChange: (e) => setGender(e.target.value),
								className: "w-full bg-[#090611] border border-white/10 focus:border-[#FA26A0] rounded-xl px-3 py-2.5 text-xs text-white outline-none",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "female",
										className: "bg-[#140B24]",
										children: "Female"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "male",
										className: "bg-[#140B24]",
										children: "Male"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "other",
										className: "bg-[#140B24]",
										children: "Other"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "unspecified",
										className: "bg-[#140B24]",
										children: "Prefer not to say"
									})
								]
							})] })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between mb-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "text-xs font-bold text-white flex items-center gap-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar, { className: "w-3.5 h-3.5 text-[#FFC84A]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Birthday" })]
							}), calculatedAge !== null && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-[11px] font-mono text-[#FFC84A]",
								children: ["Age: ", calculatedAge]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "date",
							value: birthday,
							max: (/* @__PURE__ */ new Date()).toISOString().split("T")[0],
							onChange: (e) => setBirthday(e.target.value),
							className: "w-full bg-[#090611] border border-white/10 focus:border-[#FFC84A] rounded-xl px-3.5 py-2.5 text-xs text-white outline-none"
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-4 rounded-2xl bg-[#0E071B] border border-white/[0.08] space-y-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2 text-xs font-bold text-white",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shield, { className: "w-4 h-4 text-[#A855F7]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Profile Privacy Controls" })]
							}), [
								{
									label: "Show Gender on Profile",
									value: showGender,
									toggle: () => setShowGender((v) => !v)
								},
								{
									label: "Show Age on Profile",
									value: showAge,
									toggle: () => setShowAge((v) => !v)
								},
								{
									label: "Show Online Status Indicator",
									value: showOnlineStatus,
									toggle: () => setShowOnlineStatus((v) => !v)
								}
							].map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs text-[#D7CEEB]",
									children: row.label
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									role: "switch",
									"aria-checked": row.value,
									onClick: row.toggle,
									className: `w-11 h-6 rounded-full transition-colors p-0.5 ${row.value ? "bg-gradient-to-r from-[#8B20FF] to-[#FA26A0]" : "bg-white/15"}`,
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `w-5 h-5 rounded-full bg-white transition-transform ${row.value ? "translate-x-5" : "translate-x-0"}` })
								})]
							}, row.label))]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "p-4 bg-[#140B24] border-t border-white/[0.08] flex items-center justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-[11px] text-[#B9AECF] truncate",
						children: uploadProgressText || "Changes sync instantly to your account"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2 shrink-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: onClose,
							disabled: isLoading,
							className: "px-4 py-2.5 rounded-xl bg-white/[0.08] hover:bg-white/[0.14] text-white text-xs font-bold",
							children: "Cancel"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: handleSubmit,
							disabled: isLoading || usernameStatus === "taken" || usernameStatus === "checking",
							className: "px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#8B20FF] to-[#FA26A0] text-white text-xs font-extrabold shadow-lg shadow-[#8B20FF]/25 active:scale-95 transition-transform flex items-center gap-1.5 disabled:opacity-50",
							children: isLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Saving..." })] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Save Changes" })] })
						})]
					})]
				})
			]
		})
	});
};
// src/components/profile/ShareProfileModal.tsx
var ShareProfileModal = ({ isOpen, onClose, user, conversations = [], onSendInApp }) => {
	const [copiedLink, setCopiedLink] = (0, import_react.useState)(false);
	const [copiedId, setCopiedId] = (0, import_react.useState)(false);
	const [toastMessage, setToastMessage] = (0, import_react.useState)(null);
	if (!isOpen) return null;
	const shareUrl = profileService.generateShareUrl(user);
	const shareText = `Join ${user.name} (${user.username || `@${user.displayId}`} · ID: ${user.displayId}) on Lenzo Party Live!`;
	const showToast = (msg) => {
		setToastMessage(msg);
		setTimeout(() => setToastMessage(null), 2400);
	};
	const handleCopyLink = () => {
		if (navigator.clipboard) {
			navigator.clipboard.writeText(shareUrl);
			setCopiedLink(true);
			showToast("Profile link copied to clipboard");
			setTimeout(() => setCopiedLink(false), 2e3);
		}
	};
	const handleCopyId = () => {
		if (navigator.clipboard) {
			navigator.clipboard.writeText(user.displayId);
			setCopiedId(true);
			showToast(`Lenzo ID ${user.displayId} copied`);
			setTimeout(() => setCopiedId(false), 2e3);
		}
	};
	const handleNativeShare = async () => {
		if (navigator.share) try {
			await navigator.share({
				title: `${user.name} · Lenzo Party Live`,
				text: shareText,
				url: shareUrl
			});
			showToast("Shared successfully");
			onClose();
			return;
		} catch (err) {
			if (err?.name === "AbortError") return;
		}
		handleCopyLink();
	};
	const handleShareTo = (platform) => {
		const encodedUrl = encodeURIComponent(shareUrl);
		const encodedText = encodeURIComponent(shareText);
		let url = "";
		if (platform === "whatsapp") url = `https://api.whatsapp.com/send?text=${encodedText}%20${encodedUrl}`;
		if (platform === "telegram") url = `https://t.me/share/url?url=${encodedUrl}&text=${encodedText}`;
		if (platform === "sms") url = `sms:?body=${encodedText}%20${encodedUrl}`;
		if (platform === "email") url = `mailto:?subject=${encodeURIComponent(`${user.name} on Lenzo Party Live`)}&body=${encodedText}%0A%0A${encodedUrl}`;
		if (url) {
			const a = document.createElement("a");
			a.href = url;
			a.target = "_blank";
			a.rel = "noopener noreferrer";
			document.body.appendChild(a);
			a.click();
			document.body.removeChild(a);
			showToast(`Opening ${platform}...`);
		}
	};
	const handleShareInApp = (conv) => {
		if (onSendInApp) onSendInApp(conv.user, `Shared Lenzo Party Profile: ${user.name} (ID: ${user.displayId}) — ${shareUrl}`);
		showToast(`Sent to ${conv.user.name}`);
		setTimeout(() => onClose(), 900);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:p-4 bg-black/80 backdrop-blur-md animate-fade-in",
		onClick: onClose,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "w-full max-w-md bg-[#140B24] border border-white/10 rounded-t-3xl sm:rounded-3xl overflow-hidden shadow-2xl relative flex flex-col max-h-[88vh]",
			onClick: (e) => e.stopPropagation(),
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-10 h-1 bg-white/20 rounded-full mx-auto mt-2.5 sm:hidden" }),
				toastMessage && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "absolute top-4 left-4 right-4 z-50 bg-[#8B20FF] text-white text-xs font-bold py-2 px-3 rounded-xl shadow-lg text-center",
					children: toastMessage
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "px-5 py-4 border-b border-white/[0.08] flex items-center justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Share2, { className: "w-4 h-4 text-[#FA26A0]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "text-sm font-extrabold text-white",
							children: "Share Lenzo Profile"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: onClose,
						"aria-label": "Close Share Profile",
						className: "min-h-[44px] min-w-[44px] rounded-full bg-white/[0.06] hover:bg-white/[0.12] flex items-center justify-center text-white",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "p-4 border-b border-white/[0.06] bg-gradient-to-br from-[#231042] via-[#150A28] to-[#0E071B]",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-3.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AvatarWithFrame, {
							src: user.avatar,
							name: user.name,
							level: user.level,
							vipLevel: user.equippedVipFrame || user.vipLevel,
							isVIP: user.isVIP,
							size: "md"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex-1 min-w-0",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
									className: "text-sm font-extrabold text-white truncate",
									children: user.name
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-[#FA26A0] font-mono truncate",
									children: user.username || `@${user.displayId}`
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2 mt-1 text-[11px] text-[#B9AECF] font-mono",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["ID: ", user.displayId] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "·" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Lv.", user.level] }),
										user.agencyName && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "·" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "truncate text-[#C084FC]",
											children: user.agencyName
										})] })
									]
								})
							]
						})]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "p-5 space-y-4 overflow-y-auto",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-2 gap-2.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								onClick: handleNativeShare,
								className: "py-3 px-4 rounded-2xl bg-gradient-to-r from-[#8B20FF] to-[#FA26A0] text-white text-xs font-extrabold flex items-center justify-center gap-2 shadow-lg shadow-[#8B20FF]/25 active:scale-95 transition-transform",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Smartphone, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Share Now" })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								onClick: handleCopyId,
								className: "py-3 px-4 rounded-2xl bg-white/[0.07] hover:bg-white/[0.12] border border-white/10 text-white text-xs font-bold flex items-center justify-center gap-2 active:scale-95 transition-all",
								children: [copiedId ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-4 h-4 text-emerald-400" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Hash, { className: "w-4 h-4 text-[#FFC84A]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: copiedId ? "ID Copied" : `Copy ID ${user.displayId}` })]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-[11px] font-bold text-[#B9AECF] uppercase tracking-wider block mb-1.5",
							children: "Shareable Profile Link"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center bg-[#090611] border border-white/10 rounded-2xl p-1.5 pl-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs text-white/80 font-mono truncate flex-1 mr-2",
								children: shareUrl
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								onClick: handleCopyLink,
								className: "px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold flex items-center gap-1.5 transition-colors shrink-0",
								children: [copiedLink ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-3.5 h-3.5 text-emerald-400" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: copiedLink ? "Copied" : "Copy" })]
							})]
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid grid-cols-4 gap-2",
							children: [
								{
									id: "whatsapp",
									label: "WhatsApp",
									glyph: "💬"
								},
								{
									id: "telegram",
									label: "Telegram",
									glyph: "✈️"
								},
								{
									id: "sms",
									label: "Message",
									glyph: "📩"
								},
								{
									id: "email",
									label: "Email",
									glyph: "✉️"
								}
							].map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								onClick: () => handleShareTo(item.id),
								className: "flex flex-col items-center justify-center py-2.5 px-2 rounded-2xl bg-white/[0.04] hover:bg-white/[0.09] border border-white/[0.07] transition-colors",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-lg mb-1",
									children: item.glyph
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[11px] font-semibold text-white",
									children: item.label
								})]
							}, item.id))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-[11px] font-bold text-[#B9AECF] uppercase tracking-wider block mb-2",
							children: "Send in Lenzo Chat"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "space-y-1.5 max-h-36 overflow-y-auto",
							children: conversations.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-[#B9AECF]/70 text-center py-3 rounded-xl bg-white/[0.02] border border-white/[0.05]",
								children: "No recent chats yet. Copy your profile link to invite friends!"
							}) : conversations.map((conv) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								onClick: () => handleShareInApp(conv),
								className: "flex items-center justify-between p-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.09] cursor-pointer border border-white/[0.05] transition-colors",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2.5 min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
										src: conv.user.avatar,
										alt: conv.user.name,
										className: "w-8 h-8 rounded-full object-cover shrink-0"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs font-bold text-white truncate",
											children: conv.user.name
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[10px] text-[#B9AECF] truncate",
											children: conv.user.username || `@${conv.user.displayId}`
										})]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "px-2.5 py-1 rounded-lg bg-[#FA26A0]/20 text-[#FA26A0] text-[11px] font-bold flex items-center gap-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { className: "w-3 h-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Send" })]
								})]
							}, conv.id))
						})] })
					]
				})
			]
		})
	});
};
// src/components/profile/FollowersListModal.tsx
var FollowersListModal = ({ isOpen, onClose, userId, initialTab = "followers", currentUser, userPublishedVideos = [], totalLikesCount = 0, onSelectUser, onSelectVideo, onFollowChange }) => {
	const [activeTab, setActiveTab] = (0, import_react.useState)(initialTab);
	const [searchQuery, setSearchQuery] = (0, import_react.useState)("");
	const [followers, setFollowers] = (0, import_react.useState)([]);
	const [following, setFollowing] = (0, import_react.useState)([]);
	const [isLoading, setIsLoading] = (0, import_react.useState)(true);
	const [toastMessage, setToastMessage] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		setActiveTab(initialTab);
	}, [initialTab]);
	(0, import_react.useEffect)(() => {
		if (!isOpen) return;
		let isSubscribed = true;
		setIsLoading(true);
		const loadData = async () => {
			try {
				const [fList, fgList] = await Promise.all([profileService.getFollowers(userId), profileService.getFollowing(userId)]);
				if (isSubscribed) {
					setFollowers(fList);
					setFollowing(fgList);
				}
			} catch (err) {
				console.warn("Failed to load follow lists:", err);
			} finally {
				if (isSubscribed) setIsLoading(false);
			}
		};
		loadData();
		return () => {
			isSubscribed = false;
		};
	}, [isOpen, userId]);
	if (!isOpen) return null;
	const showToast = (msg) => {
		setToastMessage(msg);
		setTimeout(() => setToastMessage(null), 2400);
	};
	const filteredList = (activeTab === "followers" ? followers : following).filter((m) => m.name.toLowerCase().includes(searchQuery.toLowerCase()) || m.username.toLowerCase().includes(searchQuery.toLowerCase()));
	const sortedLikedContent = [...userPublishedVideos].sort((a, b) => (b.likesCount || 0) - (a.likesCount || 0));
	const handleToggleFollow = async (member, e) => {
		e.stopPropagation();
		try {
			const res = await profileService.toggleFollow(member.id, currentUser.id);
			setFollowers((prev) => prev.map((item) => item.id === member.id ? {
				...item,
				isFollowing: res.isFollowing
			} : item));
			setFollowing((prev) => prev.map((item) => item.id === member.id ? {
				...item,
				isFollowing: res.isFollowing
			} : item));
			showToast(res.isFollowing ? `Followed ${member.name}` : `Unfollowed ${member.name}`);
			if (onFollowChange) onFollowChange(res.isFollowing);
		} catch (err) {
			showToast(err.message || "Action failed");
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:p-4 bg-black/80 backdrop-blur-md animate-fade-in",
		onClick: onClose,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "w-full max-w-md bg-[#140B24] border border-white/10 rounded-t-3xl sm:rounded-3xl overflow-hidden shadow-2xl relative flex flex-col max-h-[86vh]",
			onClick: (e) => e.stopPropagation(),
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-10 h-1 bg-white/20 rounded-full mx-auto mt-2.5 sm:hidden" }),
				toastMessage && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "absolute top-4 left-4 right-4 z-50 bg-[#8B20FF] text-white text-xs font-bold py-2 px-3 rounded-xl shadow-lg text-center",
					children: toastMessage
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "px-5 py-4 border-b border-white/[0.08] flex items-center justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "w-4 h-4 text-[#FA26A0]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "text-sm font-extrabold text-white",
							children: "Profile Connections & Likes"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: onClose,
						"aria-label": "Close Connections",
						className: "min-h-[44px] min-w-[44px] rounded-full bg-white/[0.06] hover:bg-white/[0.12] flex items-center justify-center text-white",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-3 p-2 gap-1.5 bg-[#0E071B] border-b border-white/[0.06]",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							onClick: () => setActiveTab("following"),
							className: `py-2.5 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${activeTab === "following" ? "bg-gradient-to-r from-[#8B20FF] to-[#FA26A0] text-white" : "text-[#B9AECF] hover:text-white"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Following" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-[10px] font-mono tabular-nums opacity-85",
								children: [
									"(",
									following.length,
									")"
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							onClick: () => setActiveTab("followers"),
							className: `py-2.5 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${activeTab === "followers" ? "bg-gradient-to-r from-[#8B20FF] to-[#FA26A0] text-white" : "text-[#B9AECF] hover:text-white"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Followers" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-[10px] font-mono tabular-nums opacity-85",
								children: [
									"(",
									followers.length,
									")"
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							onClick: () => setActiveTab("likes"),
							className: `py-2.5 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${activeTab === "likes" ? "bg-gradient-to-r from-[#8B20FF] to-[#FA26A0] text-white" : "text-[#B9AECF] hover:text-white"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Likes" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-[10px] font-mono tabular-nums opacity-85",
								children: [
									"(",
									totalLikesCount,
									")"
								]
							})]
						})
					]
				}),
				activeTab !== "likes" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "px-4 pt-3 pb-1",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center bg-[#090611] border border-white/10 rounded-xl px-3 py-2.5 text-xs focus-within:border-[#FA26A0]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "w-3.5 h-3.5 text-[#B9AECF] mr-2 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "text",
							placeholder: `Search ${activeTab}...`,
							value: searchQuery,
							onChange: (e) => setSearchQuery(e.target.value),
							className: "bg-transparent text-white placeholder-[#B9AECF]/50 outline-none w-full"
						})]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex-1 overflow-y-auto p-4 space-y-2.5",
					children: activeTab === "likes" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-4 rounded-2xl bg-gradient-to-br from-[#24103E] to-[#160B2A] border border-[#FA26A0]/30 text-center",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "w-11 h-11 rounded-2xl bg-[#FA26A0]/20 text-[#FA26A0] flex items-center justify-center mx-auto mb-2",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, { className: "w-5 h-5 fill-current" })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-2xl font-black text-white font-mono tabular-nums",
									children: totalLikesCount.toLocaleString()
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-xs text-[#B9AECF] mt-0.5",
									children: [
										"Total likes received across ",
										userPublishedVideos.length,
										" published moment",
										userPublishedVideos.length === 1 ? "" : "s"
									]
								})
							]
						}), sortedLikedContent.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "py-8 text-center rounded-2xl bg-white/[0.03] border border-white/[0.06] px-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-bold text-white",
								children: "No likes received yet"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] text-[#B9AECF] mt-1",
								children: "Upload videos or moments from the + tab to earn likes from the community."
							})]
						}) : sortedLikedContent.map((vid) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							onClick: () => {
								if (onSelectVideo) onSelectVideo(vid);
								onClose();
							},
							className: "w-full flex items-center justify-between gap-3 p-2.5 rounded-2xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.06] text-left transition-colors",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-3 min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "relative w-12 h-14 rounded-xl overflow-hidden bg-black shrink-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
										src: vid.thumbnailUrl || vid.videoUrl,
										alt: vid.description,
										className: "w-full h-full object-cover"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "absolute inset-0 bg-black/30 flex items-center justify-center",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "w-3.5 h-3.5 text-white fill-white" })
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs font-semibold text-white line-clamp-2",
										children: vid.description || "Lenzo Party Moment"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[10px] text-[#B9AECF] mt-0.5",
										children: vid.createdAt
									})]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-1 text-xs font-mono font-bold text-[#FA26A0] shrink-0 tabular-nums",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, { className: "w-3.5 h-3.5 fill-current" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: (vid.likesCount || 0).toLocaleString() })]
							})]
						}, vid.id))]
					}) : isLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "py-12 flex flex-col items-center justify-center space-y-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-7 h-7 border-2 border-[#FA26A0] border-t-transparent rounded-full animate-spin" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-xs text-[#B9AECF]",
							children: [
								"Loading ",
								activeTab,
								"..."
							]
						})]
					}) : filteredList.length > 0 ? filteredList.map((member) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						onClick: () => {
							onSelectUser({
								id: member.id,
								displayId: member.id.slice(0, 8).toUpperCase(),
								name: member.name,
								username: member.username,
								avatar: member.avatar,
								bio: member.bio,
								level: member.level,
								vipLevel: member.isVIP ? 1 : 0,
								isVIP: member.isVIP,
								fansCount: "0",
								followingCount: 0,
								likesCount: "0",
								coins: 0,
								diamonds: 0,
								isFollowing: member.isFollowing
							});
							onClose();
						},
						className: "flex items-center justify-between p-2.5 rounded-2xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.06] transition-all cursor-pointer",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2.5 min-w-0 pr-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: member.avatar,
								alt: member.name,
								className: "w-10 h-10 rounded-full object-cover shrink-0 ring-1 ring-white/15"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-col min-w-0",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-xs font-bold text-white truncate",
											children: member.name
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LevelBadge, {
											level: member.level,
											size: "xs"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[11px] text-[#FA26A0] font-mono truncate",
										children: member.username
									}),
									member.bio && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[10px] text-[#B9AECF] line-clamp-1",
										children: member.bio
									})
								]
							})]
						}), member.id !== currentUser.id && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: (e) => handleToggleFollow(member, e),
							className: `px-3 py-1.5 rounded-xl text-[11px] font-bold flex items-center gap-1 transition-all shrink-0 active:scale-95 ${member.isFollowing ? "bg-white/10 hover:bg-white/20 text-white" : "bg-gradient-to-r from-[#8B20FF] to-[#FA26A0] text-white"}`,
							children: member.isFollowing ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserCheck, { className: "w-3 h-3 text-emerald-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Following" })] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserPlus, { className: "w-3 h-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Follow" })] })
						})]
					}, member.id)) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "py-12 text-center flex flex-col items-center justify-center space-y-2 rounded-2xl bg-white/[0.03] border border-white/[0.06] px-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "w-8 h-8 text-[#B9AECF]/50" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h4", {
								className: "text-xs font-bold text-white",
								children: [
									"No ",
									activeTab,
									" yet"
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] text-[#B9AECF] max-w-xs",
								children: searchQuery ? "No users match that search keyword." : "Connect with hosts and creators in Live Streams and Party Rooms!"
							})
						]
					})
				})
			]
		})
	});
};
// src/components/profile/BadgeVaultModal.tsx
function renderBadgeIcon(iconKey, className = "w-5 h-5") {
	switch (iconKey) {
		case "award": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Award, { className });
		case "gem": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gem, { className });
		case "flame": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flame, { className });
		case "zap": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Zap, { className });
		case "crown": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Crown, { className });
		case "heart": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, { className });
		case "shield": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shield, { className });
		default: return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className });
	}
}
var BadgeVaultModal = ({ isOpen, onClose, badges = [], achievementBadges, isOwner, onToggleEquipBadge }) => {
	const [filter, setFilter] = (0, import_react.useState)("all");
	const [busyId, setBusyId] = (0, import_react.useState)(null);
	if (!isOpen) return null;
	const usingUnified = Boolean(achievementBadges && achievementBadges.length > 0);
	const list = usingUnified ? achievementBadges : badges;
	const earnedList = list.filter((b) => b.isEarned);
	const equippedList = list.filter((b) => b.isEquipped);
	const lockedList = list.filter((b) => !b.isEarned);
	const visibleList = filter === "earned" ? earnedList : filter === "locked" ? lockedList : list;
	const handleToggle = async (badgeId, isEarned) => {
		if (!isOwner || !isEarned || busyId) return;
		setBusyId(badgeId);
		try {
			await onToggleEquipBadge(badgeId);
		} finally {
			setBusyId(null);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:p-4 bg-black/80 backdrop-blur-md animate-fade-in",
		onClick: onClose,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "w-full max-w-lg bg-[#140B24] border border-white/10 rounded-t-3xl sm:rounded-3xl overflow-hidden shadow-2xl flex flex-col max-h-[88vh]",
			onClick: (e) => e.stopPropagation(),
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-10 h-1 bg-white/20 rounded-full mx-auto mt-2.5 sm:hidden" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "px-5 py-4 border-b border-white/[0.08] flex items-center justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
						className: "text-base font-extrabold text-white tracking-tight flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Award, { className: "w-5 h-5 text-[#FFC84A]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Achievement Badge Vault" })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-xs text-[#B9AECF] mt-0.5 tabular-nums",
						children: [
							earnedList.length,
							" of ",
							list.length,
							" earned · ",
							equippedList.length,
							"/3 equipped on profile"
						]
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: onClose,
						"aria-label": "Close Badge Vault",
						className: "min-h-[44px] min-w-[44px] rounded-full bg-white/[0.06] hover:bg-white/[0.12] flex items-center justify-center text-white transition-colors",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "px-5 pt-3 pb-2 flex items-center gap-2",
					children: [
						{
							id: "all",
							label: `All (${list.length})`
						},
						{
							id: "earned",
							label: `Earned (${earnedList.length})`
						},
						{
							id: "locked",
							label: `Locked (${lockedList.length})`
						}
					].map((tab) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => setFilter(tab.id),
						className: `px-3.5 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${filter === tab.id ? "bg-gradient-to-r from-[#8B20FF] to-[#FA26A0] text-white shadow-md shadow-[#8B20FF]/25" : "bg-white/[0.05] text-[#B9AECF] hover:text-white"}`,
						children: tab.label
					}, tab.id))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex-1 overflow-y-auto px-5 py-3 space-y-3",
					children: visibleList.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "py-12 text-center rounded-2xl bg-white/[0.03] border border-white/[0.06] px-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "w-8 h-8 text-[#B9AECF]/60 mx-auto mb-2" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm font-bold text-white",
								children: "No badges in this category yet"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-[#B9AECF] mt-1",
								children: "Host live sessions, send gifts, win PK battles, or grow your fanbase to earn independent achievements."
							})
						]
					}) : usingUnified ? visibleList.map((badge) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: `p-3.5 rounded-2xl border transition-all ${badge.isEquipped ? "bg-[#21123B] border-[#FA26A0]/55 shadow-lg shadow-[#8B20FF]/15" : badge.isEarned ? "bg-white/[0.04] border-white/10" : "bg-white/[0.02] border-white/[0.06] opacity-85"}`,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start gap-3.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AchievementBadgeEmblem, {
								shape: badge.shape,
								iconKey: badge.iconKey,
								accentFrom: badge.accentFrom,
								accentTo: badge.accentTo,
								borderHex: badge.borderHex,
								isEarned: badge.isEarned,
								size: "md"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex-1 min-w-0",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-2 min-w-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
												className: "text-sm font-bold text-white truncate",
												children: badge.name
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-white/[0.08] text-[#D7CEEB]",
												children: badge.rarity
											})]
										}), isOwner && badge.isEarned && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											onClick: () => handleToggle(badge.id, badge.isEarned),
											disabled: busyId === badge.id,
											className: `px-3 py-1.5 rounded-xl text-xs font-bold transition-all shrink-0 flex items-center gap-1 ${badge.isEquipped ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 hover:bg-emerald-500/30" : "bg-white/10 hover:bg-white/20 text-white"}`,
											children: badge.isEquipped ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Equipped" })] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Equip" })
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-[#B9AECF] mt-1 leading-relaxed",
										children: badge.description
									}),
									badge.isEarned ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "mt-2 flex items-center gap-1.5 text-[10px] text-emerald-300 font-semibold",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar, { className: "w-3 h-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
											"Earned",
											" ",
											badge.earnedAt ? new Date(badge.earnedAt).toLocaleDateString() : "Verified"
										] })]
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "mt-2.5 space-y-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between text-[11px] text-[#B9AECF]",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "truncate",
												children: badge.unlockConditionText
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "font-mono tabular-nums text-white/80 shrink-0",
												children: [
													badge.progressCurrent.toLocaleString(),
													"/",
													badge.progressTarget.toLocaleString()
												]
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "h-1.5 rounded-full bg-white/[0.08] overflow-hidden",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "h-full rounded-full bg-gradient-to-r from-[#8B20FF] to-[#FA26A0]",
												style: { width: `${Math.max(4, badge.progressPercent)}%` }
											})
										})]
									})
								]
							})]
						})
					}, badge.id)) : visibleList.map((badge) => {
						const pct = Math.min(100, Math.round(badge.progressCurrent / Math.max(1, badge.progressTarget) * 100));
						return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: `p-3.5 rounded-2xl border transition-all ${badge.isEquipped ? "bg-[#21123B] border-[#FA26A0]/50 shadow-lg shadow-[#8B20FF]/10" : badge.isEarned ? "bg-white/[0.04] border-white/10" : "bg-white/[0.02] border-white/[0.06] opacity-80"}`,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-start gap-3.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 text-white shadow-inner relative",
									style: { background: badge.isEarned ? `linear-gradient(135deg, ${badge.accentFrom}, ${badge.accentTo})` : "rgba(255,255,255,0.06)" },
									children: [renderBadgeIcon(badge.iconKey, "w-5 h-5"), !badge.isEarned && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-[#090611] border border-white/15 flex items-center justify-center text-[#B9AECF]",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "w-2.5 h-2.5" })
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex-1 min-w-0",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
												className: "text-sm font-bold text-white truncate",
												children: badge.name
											}), isOwner && badge.isEarned && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												onClick: () => handleToggle(badge.id, badge.isEarned),
												disabled: busyId === badge.id,
												className: `px-3 py-1.5 rounded-xl text-xs font-bold shrink-0 ${badge.isEquipped ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40" : "bg-white/10 text-white"}`,
												children: badge.isEquipped ? "Equipped" : "Equip"
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs text-[#B9AECF] mt-1",
											children: badge.description
										}),
										!badge.isEarned && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "mt-2 h-1.5 rounded-full bg-white/[0.08] overflow-hidden",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "h-full rounded-full bg-gradient-to-r from-[#8B20FF] to-[#FA26A0]",
												style: { width: `${Math.max(4, pct)}%` }
											})
										})
									]
								})]
							})
						}, badge.id);
					})
				})
			]
		})
	});
};
// src/components/profile/AchievementsModal.tsx
var AchievementsModal = ({ isOpen, onClose, achievements }) => {
	const [filter, setFilter] = (0, import_react.useState)("all");
	if (!isOpen) return null;
	const unlockedCount = achievements.filter((a) => a.isUnlocked).length;
	const filtered = achievements.filter((a) => {
		if (filter === "unlocked") return a.isUnlocked;
		if (filter === "in_progress") return !a.isUnlocked;
		return true;
	});
	const tierStyle = (tier) => {
		switch (tier) {
			case "legend": return "text-[#FFC84A] bg-[#FFC84A]/15 border-[#FFC84A]/30";
			case "elite": return "text-[#C084FC] bg-[#8B20FF]/20 border-[#8B20FF]/40";
			case "rising": return "text-[#38BDF8] bg-[#06B6D4]/15 border-[#06B6D4]/30";
			default: return "text-emerald-300 bg-emerald-500/15 border-emerald-500/30";
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:p-4 bg-black/80 backdrop-blur-md animate-fade-in",
		onClick: onClose,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "w-full max-w-lg bg-[#140B24] border border-white/10 rounded-t-3xl sm:rounded-3xl overflow-hidden shadow-2xl flex flex-col max-h-[88vh]",
			onClick: (e) => e.stopPropagation(),
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-10 h-1 bg-white/20 rounded-full mx-auto mt-2.5 sm:hidden" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "px-5 py-4 border-b border-white/[0.08] flex items-center justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
						className: "text-base font-extrabold text-white tracking-tight flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trophy, { className: "w-5 h-5 text-[#FFC84A]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Top Achievements" })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-xs text-[#B9AECF] mt-0.5 tabular-nums",
						children: [
							unlockedCount,
							" of ",
							achievements.length,
							" milestones unlocked from your live account activity"
						]
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: onClose,
						"aria-label": "Close Achievements",
						className: "min-h-[44px] min-w-[44px] rounded-full bg-white/[0.06] hover:bg-white/[0.12] flex items-center justify-center text-white",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "px-5 py-3 bg-[#0E071B] border-b border-white/[0.06]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between text-xs mb-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-[#D7CEEB] font-semibold",
							children: "Overall Completion"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "font-mono font-bold text-[#FFC84A] tabular-nums",
							children: [Math.round(unlockedCount / Math.max(1, achievements.length) * 100), "%"]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "h-2 rounded-full bg-white/[0.08] overflow-hidden",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "h-full rounded-full bg-gradient-to-r from-[#8B20FF] via-[#FA26A0] to-[#FFC84A] transition-all duration-500",
							style: { width: `${Math.max(3, Math.round(unlockedCount / Math.max(1, achievements.length) * 100))}%` }
						})
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "px-5 pt-3 pb-2 flex items-center gap-2",
					children: [
						{
							id: "all",
							label: `All (${achievements.length})`
						},
						{
							id: "unlocked",
							label: `Unlocked (${unlockedCount})`
						},
						{
							id: "in_progress",
							label: `In Progress (${achievements.length - unlockedCount})`
						}
					].map((tab) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => setFilter(tab.id),
						className: `px-3.5 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${filter === tab.id ? "bg-gradient-to-r from-[#8B20FF] to-[#FA26A0] text-white" : "bg-white/[0.05] text-[#B9AECF] hover:text-white"}`,
						children: tab.label
					}, tab.id))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex-1 overflow-y-auto px-5 py-3 space-y-3",
					children: filtered.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "py-12 text-center rounded-2xl bg-white/[0.03] border border-white/[0.06]",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-8 h-8 text-[#B9AECF]/60 mx-auto mb-2" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm font-bold text-white",
								children: "No achievements in this view yet"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-[#B9AECF] mt-1",
								children: "Keep streaming, connecting, and uploading to unlock new milestones."
							})
						]
					}) : filtered.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: `p-4 rounded-2xl border ${item.isUnlocked ? "bg-[#1D1035] border-[#FFC84A]/35" : "bg-white/[0.03] border-white/[0.07]"}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex items-start justify-between gap-3",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-start gap-3 min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: `w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${item.isUnlocked ? "bg-gradient-to-br from-[#FFC84A] to-[#F59E0B] text-black" : "bg-white/[0.06] text-[#B9AECF]"}`,
									children: item.isUnlocked ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-5 h-5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "w-4 h-4" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2 flex-wrap",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
											className: "text-sm font-bold text-white",
											children: item.title
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: `text-[10px] font-bold uppercase px-2 py-0.5 rounded-md border ${tierStyle(item.tier)}`,
											children: item.tier
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-[#B9AECF] mt-1 leading-relaxed",
										children: item.description
									})]
								})]
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-3 space-y-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between text-[11px]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-[#D7CEEB] font-medium",
									children: ["Reward: ", item.rewardLabel]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "font-mono font-bold tabular-nums text-white",
									children: [
										item.progressCurrent.toLocaleString(),
										" / ",
										item.progressTarget.toLocaleString()
									]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "h-1.5 rounded-full bg-white/[0.08] overflow-hidden",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: `h-full rounded-full transition-all duration-500 ${item.isUnlocked ? "bg-gradient-to-r from-emerald-400 to-[#FFC84A]" : "bg-gradient-to-r from-[#8B20FF] to-[#FA26A0]"}`,
									style: { width: `${Math.max(4, item.progressPercent)}%` }
								})
							})]
						})]
					}, item.id))
				})
			]
		})
	});
};
// src/components/profile/AgencyCenterModal.tsx
var AgencyCenterModal = ({ isOpen, onClose, currentUser, onSendMessage }) => {
	const [agencyTypeTab, setAgencyTypeTab] = (0, import_react.useState)("coin_seller");
	const [coinSellerOwnerTab, setCoinSellerOwnerTab] = (0, import_react.useState)("slips");
	const [coinSellerGuestTab, setCoinSellerGuestTab] = (0, import_react.useState)("apply");
	const [hostAgencyOwnerTab, setHostAgencyOwnerTab] = (0, import_react.useState)("pending");
	const [hostAgencyGuestTab, setHostAgencyGuestTab] = (0, import_react.useState)("directory");
	const [ownedAgencies, setOwnedAgencies] = (0, import_react.useState)({
		coinSeller: null,
		hostAgency: null
	});
	const [myApplications, setMyApplications] = (0, import_react.useState)([]);
	const [activeCoinSellers, setActiveCoinSellers] = (0, import_react.useState)([]);
	const [activeHostAgencies, setActiveHostAgencies] = (0, import_react.useState)([]);
	const [myTransfers, setMyTransfers] = (0, import_react.useState)([]);
	const [incomingCoinOrders, setIncomingCoinOrders] = (0, import_react.useState)([]);
	const [incomingHostRequests, setIncomingHostRequests] = (0, import_react.useState)([]);
	const [myHostRequests, setMyHostRequests] = (0, import_react.useState)([]);
	const [confirmingOrderId, setConfirmingOrderId] = (0, import_react.useState)(null);
	const [orderCoinsToSend, setOrderCoinsToSend] = (0, import_react.useState)("");
	const [orderConfirmPin, setOrderConfirmPin] = (0, import_react.useState)("");
	const [orderSellerNote, setOrderSellerNote] = (0, import_react.useState)("");
	const [slipLightboxUrl, setSlipLightboxUrl] = (0, import_react.useState)(null);
	const [statusMessage, setStatusMessage] = (0, import_react.useState)(null);
	const [errorMessage, setErrorMessage] = (0, import_react.useState)(null);
	const [isBusy, setIsBusy] = (0, import_react.useState)(false);
	const [appFullName, setAppFullName] = (0, import_react.useState)(currentUser.name || "");
	const [appUserId, setAppUserId] = (0, import_react.useState)(currentUser.displayId || currentUser.id.slice(0, 8));
	const [appAgencyName, setAppAgencyName] = (0, import_react.useState)("");
	const [appUsername, setAppUsername] = (0, import_react.useState)(currentUser.username || `@${currentUser.displayId}`);
	const [appPhone, setAppPhone] = (0, import_react.useState)("");
	const [appWhatsapp, setAppWhatsapp] = (0, import_react.useState)("");
	const [appIdCard, setAppIdCard] = (0, import_react.useState)("");
	const [appDescription, setAppDescription] = (0, import_react.useState)("");
	const [currentPinInput, setCurrentPinInput] = (0, import_react.useState)("");
	const [newPinInput, setNewPinInput] = (0, import_react.useState)("");
	const [confirmPinInput, setConfirmPinInput] = (0, import_react.useState)("");
	const [csEditName, setCsEditName] = (0, import_react.useState)("");
	const [csEditWhatsapp, setCsEditWhatsapp] = (0, import_react.useState)("");
	const [csEditDesc, setCsEditDesc] = (0, import_react.useState)("");
	const [csEditOnline, setCsEditOnline] = (0, import_react.useState)(true);
	const [recipientQuery, setRecipientQuery] = (0, import_react.useState)("");
	const [searchingUsers, setSearchingUsers] = (0, import_react.useState)(false);
	const [searchResults, setSearchResults] = (0, import_react.useState)([]);
	const [hasSearchedOnce, setHasSearchedOnce] = (0, import_react.useState)(false);
	const [selectedRecipient, setSelectedRecipient] = (0, import_react.useState)(null);
	const [transferAmount, setTransferAmount] = (0, import_react.useState)("");
	const [transferPin, setTransferPin] = (0, import_react.useState)("");
	const [transferNote, setTransferNote] = (0, import_react.useState)("");
	const [haEditName, setHaEditName] = (0, import_react.useState)("");
	const [haEditWhatsapp, setHaEditWhatsapp] = (0, import_react.useState)("");
	const [haEditDesc, setHaEditDesc] = (0, import_react.useState)("");
	const [haEditOnline, setHaEditOnline] = (0, import_react.useState)(true);
	const [dealEditingReqId, setDealEditingReqId] = (0, import_react.useState)(null);
	const [dealPercentInput, setDealPercentInput] = (0, import_react.useState)("15");
	const [dealTargetCoinsInput, setDealTargetCoinsInput] = (0, import_react.useState)("50000");
	const [dealTargetHoursInput, setDealTargetHoursInput] = (0, import_react.useState)("60");
	const [dealNotesInput, setDealNotesInput] = (0, import_react.useState)("");
	const [joiningHostAgency, setJoiningHostAgency] = (0, import_react.useState)(null);
	const [hostJoinWhatsapp, setHostJoinWhatsapp] = (0, import_react.useState)("");
	const [hostJoinMessage, setHostJoinMessage] = (0, import_react.useState)("");
	const showSuccess = (msg) => {
		setErrorMessage(null);
		setStatusMessage(msg);
		setTimeout(() => setStatusMessage(null), 3500);
	};
	const showError = (msg) => {
		setStatusMessage(null);
		setErrorMessage(msg);
		setTimeout(() => setErrorMessage(null), 4500);
	};
	(0, import_react.useEffect)(() => {
		if (!isOpen || !currentUser?.id) return;
		const unsubOwned = subscribeMyOwnedAgencies(currentUser.id, (owned) => {
			setOwnedAgencies(owned);
			if (owned.coinSeller) {
				setCsEditName(owned.coinSeller.name || "");
				setCsEditWhatsapp(owned.coinSeller.whatsappNumber || "");
				setCsEditDesc(owned.coinSeller.description || "");
				setCsEditOnline(owned.coinSeller.isOnline ?? true);
			}
			if (owned.hostAgency) {
				setHaEditName(owned.hostAgency.name || "");
				setHaEditWhatsapp(owned.hostAgency.whatsappNumber || "");
				setHaEditDesc(owned.hostAgency.description || "");
				setHaEditOnline(owned.hostAgency.isOnline ?? true);
			}
		});
		const unsubApps = subscribeMyAgencyApplications(currentUser.id, setMyApplications);
		const unsubCsDir = subscribeActiveAgencies("coin_seller", setActiveCoinSellers);
		const unsubHaDir = subscribeActiveAgencies("host_agency", setActiveHostAgencies);
		const unsubTransfers = subscribeAgencyCoinTransfers(currentUser.id, setMyTransfers);
		const unsubCoinOrders = subscribeAgencyCoinOrdersForSeller(currentUser.id, setIncomingCoinOrders);
		const unsubIncoming = subscribeHostAgencyRequestsForOwner(currentUser.id, setIncomingHostRequests);
		const unsubMyHostReqs = subscribeMyHostRequests(currentUser.id, setMyHostRequests);
		return () => {
			unsubOwned();
			unsubApps();
			unsubCsDir();
			unsubHaDir();
			unsubTransfers();
			unsubCoinOrders();
			unsubIncoming();
			unsubMyHostReqs();
		};
	}, [isOpen, currentUser?.id]);
	const myCoinSeller = ownedAgencies.coinSeller?.status === "active" ? ownedAgencies.coinSeller : null;
	const myHostAgency = ownedAgencies.hostAgency?.status === "active" ? ownedAgencies.hostAgency : null;
	const latestAppForType = (0, import_react.useMemo)(() => myApplications.find((a) => a.agencyType === agencyTypeTab) || null, [myApplications, agencyTypeTab]);
	const pendingCoinOrders = (0, import_react.useMemo)(() => incomingCoinOrders.filter((o) => o.status === "pending"), [incomingCoinOrders]);
	const pendingHostRequests = (0, import_react.useMemo)(() => incomingHostRequests.filter((r) => r.status === "pending"), [incomingHostRequests]);
	const acceptedHosts = (0, import_react.useMemo)(() => incomingHostRequests.filter((r) => r.status === "accepted"), [incomingHostRequests]);
	if (!isOpen) return null;
	const handleInAppContact = (target) => {
		if (!onSendMessage) {
			showError("In-app chat shortcut is unavailable from this view. Use WhatsApp or open the Chat tab.");
			return;
		}
		if (target.uid === currentUser.id) {
			showError("This is your own account.");
			return;
		}
		const stubProfile = {
			id: target.uid,
			displayId: target.displayId || target.uid.slice(0, 8),
			name: target.name || "Agency Partner",
			username: target.username || `@${(target.displayId || target.uid.slice(0, 6)).toLowerCase()}`,
			avatar: target.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(target.name || "User")}&background=8B20FF&color=fff`,
			bio: "",
			level: 1,
			vipLevel: 0,
			isVIP: false,
			coins: 0,
			diamonds: 0,
			followersCount: 0,
			followingCount: 0,
			fansCount: "0",
			likesCount: "0"
		};
		onClose();
		onSendMessage(stubProfile);
	};
	const handleCopyText = (text, label) => {
		if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text);
		showSuccess(`${label} copied: ${text}`);
	};
	const handleSubmitApplication = async (e) => {
		e.preventDefault();
		setIsBusy(true);
		const res = await submitAgencyApplication({
			applicantUid: currentUser.id,
			applicantDisplayId: appUserId,
			agencyType: agencyTypeTab,
			fullName: appFullName,
			agencyName: appAgencyName,
			username: appUsername,
			phoneNumber: appPhone,
			whatsappNumber: appWhatsapp || appPhone,
			idCardNumber: appIdCard,
			description: appDescription
		});
		setIsBusy(false);
		if (res.success) {
			setAppAgencyName("");
			setAppIdCard("");
			setAppDescription("");
			showSuccess(`Your ${agencyTypeTab === "coin_seller" ? "Coin Seller Agency" : "Host Agency"} application has been sent to Admin for approval!`);
		} else showError(res.error || "Could not submit application.");
	};
	const handleSavePin = async (e) => {
		e.preventDefault();
		if (!myCoinSeller) return;
		if (!isValidSecretPin(newPinInput)) {
			showError("PIN must be 4 or 5 digits (numbers only).");
			return;
		}
		if (newPinInput !== confirmPinInput) {
			showError("New PIN and Confirm PIN do not match.");
			return;
		}
		setIsBusy(true);
		const res = await saveAgencySecretPin({
			agencyId: myCoinSeller.id,
			newPin: newPinInput,
			currentPin: myCoinSeller.hasPin ? currentPinInput : void 0
		});
		setIsBusy(false);
		if (res.success) {
			setCurrentPinInput("");
			setNewPinInput("");
			setConfirmPinInput("");
			showSuccess("Personal Secret Transfer PIN saved securely!");
		} else showError(res.error || "Failed to save PIN.");
	};
	const handleSaveAgencySettings = async (type) => {
		const targetAgency = type === "coin_seller" ? myCoinSeller : myHostAgency;
		if (!targetAgency) return;
		setIsBusy(true);
		const res = await updateAgencyProfile(targetAgency.id, {
			name: type === "coin_seller" ? csEditName : haEditName,
			whatsappNumber: type === "coin_seller" ? csEditWhatsapp : haEditWhatsapp,
			description: type === "coin_seller" ? csEditDesc : haEditDesc,
			isOnline: type === "coin_seller" ? csEditOnline : haEditOnline
		});
		setIsBusy(false);
		if (res.success) showSuccess("Agency WhatsApp & details updated!");
		else showError(res.error || "Failed to update agency settings.");
	};
	const handleSearchRecipient = async (e) => {
		if (e) e.preventDefault();
		if (!recipientQuery.trim()) {
			showError("Enter User ID, Username, Name, or Email to search.");
			return;
		}
		setSearchingUsers(true);
		setHasSearchedOnce(true);
		const res = await searchUsersForCoinTransfer(recipientQuery, currentUser.id);
		setSearchingUsers(false);
		if (res.error) {
			showError(res.error);
			setSearchResults([]);
		} else setSearchResults(res.users);
	};
	const handleExecuteCoinTransfer = async (e) => {
		e.preventDefault();
		if (!myCoinSeller || !selectedRecipient) return;
		if (!myCoinSeller.hasPin) {
			showError("Please create your 4 or 5 digit Personal Secret PIN first.");
			setCoinSellerOwnerTab("pin");
			return;
		}
		const amt = Math.floor(Number(transferAmount));
		if (!Number.isFinite(amt) || amt <= 0) {
			showError("Enter a valid coin amount.");
			return;
		}
		if (!isValidSecretPin(transferPin)) {
			showError("Enter your 4 or 5 digit personal secret PIN.");
			return;
		}
		setIsBusy(true);
		const res = await transferCoinsFromAgency({
			agencyId: myCoinSeller.id,
			recipient: selectedRecipient,
			amount: amt,
			pin: transferPin,
			note: transferNote
		});
		setIsBusy(false);
		if (res.success) {
			showSuccess(`Sent ${amt.toLocaleString()} coins to ${selectedRecipient.fullName} (ID: ${selectedRecipient.displayId})!`);
			setTransferAmount("");
			setTransferPin("");
			setTransferNote("");
			setSelectedRecipient(null);
			setSearchResults([]);
			setRecipientQuery("");
			setHasSearchedOnce(false);
		} else showError(res.error || "Coin transfer failed.");
	};
	const openSlipConfirmForm = (order) => {
		setConfirmingOrderId(order.id);
		setOrderCoinsToSend(String(order.coinsRequested));
		setOrderConfirmPin("");
		setOrderSellerNote("");
	};
	const handleConfirmSlipOrder = async (order) => {
		if (!myCoinSeller) return;
		if (!myCoinSeller.hasPin) {
			showError("Please create your 4 or 5 digit Personal Secret PIN first.");
			setCoinSellerOwnerTab("pin");
			return;
		}
		const amt = Math.floor(Number(orderCoinsToSend));
		if (!Number.isFinite(amt) || amt <= 0) {
			showError("Enter a valid coin amount to send.");
			return;
		}
		if (!isValidSecretPin(orderConfirmPin)) {
			showError("Enter your 4 or 5 digit personal secret PIN.");
			return;
		}
		setIsBusy(true);
		const res = await confirmCoinOrderAndSendCoins({
			order,
			coinsToSend: amt,
			pin: orderConfirmPin,
			sellerNote: orderSellerNote
		});
		setIsBusy(false);
		if (res.success) {
			setConfirmingOrderId(null);
			setOrderConfirmPin("");
			setOrderSellerNote("");
			showSuccess(`Order #${order.id.slice(-6).toUpperCase()} confirmed! ${amt.toLocaleString()} coins sent to ${order.buyerName}.`);
		} else showError(res.error || "Could not confirm order & send coins.");
	};
	const handleRejectSlipOrder = async (order) => {
		setIsBusy(true);
		const res = await rejectCoinOrder(order.id, orderSellerNote.trim() || "Payment slip could not be verified. Please contact us on WhatsApp or In-App Chat.");
		setIsBusy(false);
		if (res.success) {
			if (confirmingOrderId === order.id) setConfirmingOrderId(null);
			showSuccess(`Order #${order.id.slice(-6).toUpperCase()} marked rejected.`);
		} else showError(res.error || "Could not reject order.");
	};
	const handleSendHostRequest = async (e) => {
		e.preventDefault();
		if (!joiningHostAgency) return;
		setIsBusy(true);
		const res = await sendHostJoinRequest({
			agency: joiningHostAgency,
			hostUser: currentUser,
			hostWhatsapp: hostJoinWhatsapp,
			message: hostJoinMessage
		});
		setIsBusy(false);
		if (res.success) {
			showSuccess(`Join request sent to ${joiningHostAgency.name}!`);
			setJoiningHostAgency(null);
			setHostJoinMessage("");
			setHostAgencyGuestTab("my_deals");
		} else showError(res.error || "Could not send request.");
	};
	const openDealEditor = (req) => {
		setDealEditingReqId(req.id);
		setDealPercentInput(String(req.dealCommissionPercent || 15));
		setDealTargetCoinsInput(String(req.dealTargetCoins || 5e4));
		setDealTargetHoursInput(String(req.dealTargetHours || 60));
		setDealNotesInput(req.dealNotes || "");
	};
	const handleConfirmHostDeal = async (req) => {
		setIsBusy(true);
		const res = req.status === "pending" ? await acceptHostRequestWithDeal({
			request: req,
			dealCommissionPercent: Number(dealPercentInput || 0),
			dealTargetCoins: Number(dealTargetCoinsInput || 0),
			dealTargetHours: Number(dealTargetHoursInput || 0),
			dealNotes: dealNotesInput
		}) : await updateHostDealTerms({
			requestId: req.id,
			dealCommissionPercent: Number(dealPercentInput || 0),
			dealTargetCoins: Number(dealTargetCoinsInput || 0),
			dealTargetHours: Number(dealTargetHoursInput || 0),
			dealNotes: dealNotesInput
		});
		setIsBusy(false);
		if (res.success) {
			setDealEditingReqId(null);
			showSuccess(req.status === "pending" ? `${req.hostName} accepted! Deal (${dealPercentInput}%, ${Number(dealTargetCoinsInput).toLocaleString()} target, ${dealTargetHoursInput}h) finalized.` : `Updated target & deal terms for ${req.hostName}.`);
		} else showError(res.error || "Failed to save host deal.");
	};
	const handleRejectOrRemoveHost = async (req, nextStatus) => {
		setIsBusy(true);
		const res = await rejectOrRemoveHostRequest({
			request: req,
			nextStatus
		});
		setIsBusy(false);
		if (res.success) showSuccess(nextStatus === "rejected" ? `Request from ${req.hostName} rejected.` : `${req.hostName} removed from active hosts.`);
		else showError(res.error || "Operation failed.");
	};
	const handleCancelMyHostRequest = async (reqId) => {
		setIsBusy(true);
		const res = await cancelMyPendingHostRequest(reqId);
		setIsBusy(false);
		if (res.success) showSuccess("Pending request cancelled.");
		else showError(res.error || "Could not cancel request.");
	};
	const renderApplicationForm = (type) => {
		const isCoinSeller = type === "coin_seller";
		const hasPendingApp = latestAppForType?.status === "pending";
		return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-4",
			children: [latestAppForType && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: `p-3.5 rounded-2xl border space-y-1.5 ${latestAppForType.status === "pending" ? "bg-sky-500/15 border-sky-400/40" : latestAppForType.status === "approved" ? "bg-emerald-500/15 border-emerald-400/40" : "bg-rose-500/15 border-rose-400/40"}`,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-xs font-black text-white flex items-center gap-1.5",
							children: [latestAppForType.status === "pending" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "w-4 h-4 text-sky-300" }) : latestAppForType.status === "approved" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-4 h-4 text-emerald-300" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, { className: "w-4 h-4 text-rose-300" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: latestAppForType.status === "pending" ? "Application Under Admin Review" : latestAppForType.status === "approved" ? "Application Approved!" : "Previous Application Rejected" })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-[10px] font-mono uppercase font-black px-2 py-0.5 rounded bg-black/35 text-white",
							children: latestAppForType.status
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-[11px] text-[#D8CEE8]",
						children: [
							"Agency: ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: latestAppForType.agencyName }),
							" · Submitted by ",
							latestAppForType.fullName
						]
					}),
					latestAppForType.adminNote && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-[11px] text-amber-200",
						children: ["Admin Note: ", latestAppForType.adminNote]
					})
				]
			}), hasPendingApp ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "p-5 rounded-2xl bg-white/[0.03] border border-white/10 text-center space-y-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "w-9 h-9 text-sky-400 mx-auto" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
						className: "text-sm font-black text-white",
						children: "Request Sent to Admin"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-xs text-[#B9AECF] leading-relaxed",
						children: [
							"Your ",
							isCoinSeller ? "Coin Seller Agency" : "Host Agency",
							" application is waiting for Admin verification. Once approved, your full agency panel will activate automatically here."
						]
					})
				]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				onSubmit: handleSubmitApplication,
				className: "space-y-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: `p-3.5 rounded-2xl border ${isCoinSeller ? "bg-amber-500/10 border-amber-400/30" : "bg-fuchsia-500/10 border-fuchsia-400/30"}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h4", {
							className: "text-xs font-black text-white flex items-center gap-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: `w-4 h-4 ${isCoinSeller ? "text-[#FFC84A]" : "text-fuchsia-300"}` }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Apply for ", isCoinSeller ? "Coin Seller Agency" : "Host Agency"] })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] text-[#C5B9DE] mt-1 leading-relaxed",
							children: isCoinSeller ? "Complete your verified details below. Once Admin approves, you will get your Coin Balance, 4–5 digit Secret Transfer PIN, and instant User Search & Coin Transfer panel." : "Complete your verified details below. Once Admin approves, you can recruit hosts, receive host requests, set % commission, coin targets, and monthly hours."
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-1 sm:grid-cols-2 gap-2.5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "text-[11px] font-bold text-[#C5B9DE] block mb-1",
								children: "Full Name *"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "text",
								required: true,
								value: appFullName,
								onChange: (e) => setAppFullName(e.target.value),
								placeholder: "Your legal full name",
								className: "w-full px-3 py-2.5 rounded-xl bg-white/[0.06] border border-white/15 text-xs text-white focus:outline-none focus:border-[#FFC84A]"
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "text-[11px] font-bold text-[#C5B9DE] block mb-1",
								children: "User ID *"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "text",
								required: true,
								value: appUserId,
								onChange: (e) => setAppUserId(e.target.value),
								placeholder: "Your Lenzo User ID",
								className: "w-full px-3 py-2.5 rounded-xl bg-white/[0.06] border border-white/15 text-xs text-white font-mono focus:outline-none focus:border-[#FFC84A]"
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "text-[11px] font-bold text-[#C5B9DE] block mb-1",
								children: "Agency Name *"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "text",
								required: true,
								value: appAgencyName,
								onChange: (e) => setAppAgencyName(e.target.value),
								placeholder: isCoinSeller ? "e.g. Royal Coin Desk" : "e.g. Starlight Host Agency",
								className: "w-full px-3 py-2.5 rounded-xl bg-white/[0.06] border border-white/15 text-xs text-white focus:outline-none focus:border-[#FFC84A]"
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "text-[11px] font-bold text-[#C5B9DE] block mb-1",
								children: "Username *"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "text",
								required: true,
								value: appUsername,
								onChange: (e) => setAppUsername(e.target.value),
								placeholder: "@username",
								className: "w-full px-3 py-2.5 rounded-xl bg-white/[0.06] border border-white/15 text-xs text-white focus:outline-none focus:border-[#FFC84A]"
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "text-[11px] font-bold text-[#C5B9DE] block mb-1",
								children: "Phone Number *"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "tel",
								required: true,
								value: appPhone,
								onChange: (e) => setAppPhone(e.target.value),
								placeholder: "+923001234567",
								className: "w-full px-3 py-2.5 rounded-xl bg-white/[0.06] border border-white/15 text-xs text-white font-mono focus:outline-none focus:border-[#FFC84A]"
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "text-[11px] font-bold text-emerald-300 block mb-1",
								children: "WhatsApp Number *"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "tel",
								required: true,
								value: appWhatsapp,
								onChange: (e) => setAppWhatsapp(e.target.value),
								placeholder: "+923001234567",
								className: "w-full px-3 py-2.5 rounded-xl bg-white/[0.06] border border-emerald-400/30 text-xs text-white font-mono focus:outline-none focus:border-emerald-400"
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "sm:col-span-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "text-[11px] font-bold text-[#C5B9DE] block mb-1",
									children: "ID Card / CNIC Number *"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									required: true,
									value: appIdCard,
									onChange: (e) => setAppIdCard(e.target.value),
									placeholder: "e.g. 35202-1234567-1 (kept private — Admin only)",
									className: "w-full px-3 py-2.5 rounded-xl bg-white/[0.06] border border-white/15 text-xs text-white font-mono focus:outline-none focus:border-[#FFC84A]"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "sm:col-span-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "text-[11px] font-bold text-[#C5B9DE] block mb-1",
									children: "Agency Description *"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
									required: true,
									rows: 3,
									maxLength: 600,
									value: appDescription,
									onChange: (e) => setAppDescription(e.target.value),
									placeholder: isCoinSeller ? "Describe your payment methods, city, hours, and coin selling experience..." : "Describe your host recruitment plan, target support, and agency benefits...",
									className: "w-full px-3 py-2.5 rounded-xl bg-white/[0.06] border border-white/15 text-xs text-white resize-none focus:outline-none focus:border-[#FFC84A]"
								})]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "submit",
						disabled: isBusy,
						className: `w-full py-3 rounded-2xl text-xs sm:text-sm font-black shadow-lg active:scale-[0.98] transition-all disabled:opacity-50 ${isCoinSeller ? "bg-gradient-to-r from-[#FFC84A] to-[#F59E0B] text-[#090611]" : "bg-gradient-to-r from-[#8B20FF] to-[#FA26A0] text-white"}`,
						children: isBusy ? "Submitting to Admin..." : isCoinSeller ? "Apply for Coin Seller Agency" : "Apply for Host Agency"
					})
				]
			})]
		});
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:p-4 bg-black/85 backdrop-blur-md",
		style: {
			paddingTop: "max(0.75rem, var(--app-safe-top))",
			paddingBottom: "max(0.5rem, var(--app-safe-bottom))"
		},
		onClick: onClose,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "w-full max-w-xl bg-[#0E071B] border border-white/12 rounded-t-3xl sm:rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-full",
			onClick: (e) => e.stopPropagation(),
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "px-4 sm:px-5 py-3.5 border-b border-white/10 bg-[#150A28] flex items-center justify-between gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2.5 min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "w-10 h-10 rounded-2xl bg-gradient-to-tr from-[#8B20FF] via-[#FA26A0] to-[#FFC84A] text-white flex items-center justify-center shrink-0 shadow-md",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Building2, { className: "w-5 h-5" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-base font-black text-white truncate",
								children: "Agency Center"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] text-[#B9AECF] truncate",
								children: "Coin Seller Agency & Host Agency Hub"
							})]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: onClose,
						"aria-label": "Close Agency Center",
						className: "w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white shrink-0",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-2 gap-2 p-2.5 bg-[#120822] border-b border-white/[0.08]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => setAgencyTypeTab("coin_seller"),
						className: `py-2.5 px-3 rounded-2xl text-xs font-black flex items-center justify-center gap-1.5 transition-all ${agencyTypeTab === "coin_seller" ? "bg-gradient-to-r from-amber-500/25 to-yellow-500/20 border border-amber-400/55 text-[#FFC84A] shadow-[0_4px_14px_rgba(255,200,74,0.18)]" : "bg-white/[0.04] border border-transparent text-[#B9AECF] hover:text-white"}`,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Coins, { className: "w-4 h-4 shrink-0" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "truncate",
								children: "Coin Seller Agency"
							}),
							myCoinSeller && (pendingCoinOrders.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "px-1.5 py-0.5 rounded-full bg-rose-500 text-white text-[9px] font-black leading-none shrink-0",
								children: pendingCoinOrders.length
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-2 h-2 rounded-full bg-emerald-400 shrink-0" }))
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => setAgencyTypeTab("host_agency"),
						className: `py-2.5 px-3 rounded-2xl text-xs font-black flex items-center justify-center gap-1.5 transition-all ${agencyTypeTab === "host_agency" ? "bg-gradient-to-r from-[#8B20FF]/30 to-[#FA26A0]/25 border border-[#FA26A0]/55 text-[#ff86e8] shadow-[0_4px_14px_rgba(250,38,160,0.2)]" : "bg-white/[0.04] border border-transparent text-[#B9AECF] hover:text-white"}`,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "w-4 h-4 shrink-0" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "truncate",
								children: "Host Agency"
							}),
							myHostAgency && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "px-1.5 py-0.5 rounded-full bg-[#FA26A0] text-white text-[9px] font-black leading-none",
								children: pendingHostRequests.length > 0 ? pendingHostRequests.length : "ON"
							})
						]
					})]
				}),
				statusMessage && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-4 mt-3 px-3.5 py-2.5 rounded-xl bg-emerald-500/20 border border-emerald-400/45 text-emerald-200 text-xs font-bold flex items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-4 h-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: statusMessage })]
				}),
				errorMessage && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-4 mt-3 px-3.5 py-2.5 rounded-xl bg-rose-500/20 border border-rose-400/45 text-rose-200 text-xs font-bold flex items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, { className: "w-4 h-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: errorMessage })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex-1 overflow-y-auto p-4 sm:p-5 space-y-4",
					children: [agencyTypeTab === "coin_seller" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children: myCoinSeller ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "p-4 rounded-3xl bg-gradient-to-br from-[#2B1948] via-[#1C0E34] to-[#120822] border border-amber-400/40 shadow-xl space-y-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-start justify-between gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "min-w-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-1.5 flex-wrap",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "px-2 py-0.5 rounded-md bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 text-[9px] font-black uppercase",
													children: "Active Coin Seller"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													onClick: () => handleCopyText(myCoinSeller.agencyCode, "Agency Code"),
													className: "px-2 py-0.5 rounded-md bg-white/10 text-[#FFC84A] text-[10px] font-mono font-bold flex items-center gap-1",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: myCoinSeller.agencyCode }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "w-2.5 h-2.5" })]
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
												className: "text-base font-black text-white mt-1 truncate",
												children: myCoinSeller.name
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: `px-2 py-1 rounded-lg text-[10px] font-black shrink-0 ${myCoinSeller.hasPin ? "bg-emerald-500/20 text-emerald-300 border border-emerald-400/35" : "bg-rose-500/20 text-rose-300 border border-rose-400/35"}`,
											children: myCoinSeller.hasPin ? "PIN Active" : "Set PIN"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-end justify-between gap-2 pt-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[11px] text-[#C5B9DE] block",
											children: "Agency Coin Balance"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-baseline gap-1.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-3xl font-black font-mono text-[#FFC84A] tabular-nums",
												children: (myCoinSeller.coinBalance || 0).toLocaleString()
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-xs font-bold text-[#B9AECF]",
												children: "Coins"
											})]
										})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "text-right",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[10px] text-[#A59AB8] block",
												children: "Total Transferred"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "text-xs font-mono font-black text-emerald-300 tabular-nums",
												children: [(myCoinSeller.totalTransferredCoins || 0).toLocaleString(), " Coins"]
											})]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between gap-2 pt-2 border-t border-white/10 text-[11px]",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-[#C5B9DE] font-mono truncate",
											children: ["WA: ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
												className: "text-emerald-300",
												children: myCoinSeller.whatsappNumber
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[10px] text-[#A59AB8]",
											children: myCoinSeller.isOnline ? "Online for Buyers" : "Away"
										})]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid grid-cols-4 gap-1 bg-white/[0.04] p-1 rounded-2xl border border-white/10",
								children: [
									{
										id: "slips",
										label: "Slips",
										count: pendingCoinOrders.length,
										icon: Receipt
									},
									{
										id: "transfer",
										label: "Send",
										count: 0,
										icon: Send
									},
									{
										id: "pin",
										label: "PIN",
										count: 0,
										icon: KeyRound
									},
									{
										id: "history",
										label: "Log",
										count: 0,
										icon: History
									}
								].map((t) => {
									const Icon = t.icon;
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => setCoinSellerOwnerTab(t.id),
										className: `py-2 px-1.5 rounded-xl text-[11px] font-extrabold flex items-center justify-center gap-1 transition-all ${coinSellerOwnerTab === t.id ? "bg-[#FFC84A] text-black" : "text-[#C5B9DE] hover:text-white"}`,
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "w-3.5 h-3.5 shrink-0" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "truncate",
												children: t.label
											}),
											t.count > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "px-1.5 py-0.5 rounded-full bg-rose-500 text-white text-[9px] font-black leading-none",
												children: t.count
											})
										]
									}, t.id);
								})
							}),
							coinSellerOwnerTab === "slips" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-3",
								children: [!myCoinSeller.hasPin && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-3 rounded-2xl bg-amber-500/15 border border-amber-400/40 flex items-center justify-between gap-2.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] text-amber-100 font-bold",
										children: "Set your 4–5 digit Secret PIN before confirming payment slips."
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setCoinSellerOwnerTab("pin"),
										className: "px-3 py-1.5 rounded-xl bg-[#FFC84A] text-black text-[11px] font-black shrink-0",
										children: "Set PIN"
									})]
								}), incomingCoinOrders.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "py-10 px-4 text-center rounded-2xl bg-white/[0.03] border border-white/10 space-y-1.5",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Receipt, { className: "w-8 h-8 text-[#FFC84A]/55 mx-auto" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs font-black text-white",
											children: "No Payment Slips Received Yet"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[11px] text-[#A59AB8]",
											children: "When buyers send coin payment slips from your Home Page card, they appear here for instant PIN confirmation."
										})
									]
								}) : incomingCoinOrders.map((order) => {
									const isPending = order.status === "pending";
									const isExpanded = confirmingOrderId === order.id;
									const buyerWaUrl = order.buyerWhatsapp ? buildWhatsAppUrl(order.buyerWhatsapp, `Salam ${order.buyerName}! Regarding your Lenzo coin order #${order.id.slice(-6).toUpperCase()} (${order.coinsRequested.toLocaleString()} coins) with ${myCoinSeller.name}.`) : "";
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: `p-3.5 rounded-2xl border space-y-2.5 ${isPending ? "bg-[#190D30] border-amber-400/45 shadow-lg" : "bg-[#140A24] border-white/10 opacity-90"}`,
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-start justify-between gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "min-w-0",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex items-center gap-1.5 flex-wrap",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "text-xs font-black text-white truncate",
															children: order.buyerName
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
															className: "px-1.5 py-0.5 rounded bg-white/10 text-[10px] font-mono text-[#FFC84A]",
															children: ["ID: ", order.buyerDisplayId]
														})]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
														className: "text-[10px] text-[#B9AECF] truncate mt-0.5",
														children: [
															"#",
															order.id.slice(-6).toUpperCase(),
															" · ",
															order.paymentMethod,
															order.paidAmountText ? ` · ${order.paidAmountText}` : "",
															" ·",
															" ",
															new Date(order.createdAt).toLocaleString()
														]
													})]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: `px-2 py-0.5 rounded-lg text-[10px] font-black uppercase shrink-0 ${order.status === "confirmed" ? "bg-emerald-500/20 text-emerald-300 border border-emerald-400/40" : order.status === "rejected" ? "bg-rose-500/20 text-rose-300 border border-rose-400/40" : order.status === "cancelled" ? "bg-white/10 text-[#B9AECF]" : "bg-amber-500/20 text-[#FFC84A] border border-amber-400/45"}`,
													children: order.status === "confirmed" ? `Sent ${(order.coinsSent || order.coinsRequested).toLocaleString()}` : order.status
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "p-2.5 rounded-xl bg-black/35 border border-white/[0.06] flex items-center justify-between gap-3",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "min-w-0 space-y-0.5",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
															className: "text-sm font-mono font-black text-[#FFC84A] tabular-nums",
															children: [order.coinsRequested.toLocaleString(), " Coins Requested"]
														}),
														order.transactionRef && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
															className: "text-[10px] font-mono text-cyan-200 truncate",
															children: ["TID / Ref: ", order.transactionRef]
														}),
														order.buyerNote && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
															className: "text-[11px] text-[#D8CEE8] line-clamp-2",
															children: ["Note: ", order.buyerNote]
														})
													]
												}), order.paymentSlipUrl && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													onClick: () => setSlipLightboxUrl(order.paymentSlipUrl || null),
													className: "relative w-16 h-16 rounded-xl overflow-hidden border border-amber-400/50 shrink-0 group",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
														src: order.paymentSlipUrl,
														alt: "Buyer Payment Slip",
														className: "w-full h-full object-cover group-hover:scale-105 transition-transform"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "absolute inset-x-0 bottom-0 bg-black/75 text-[9px] font-black text-white py-0.5 text-center",
														children: "View Slip"
													})]
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex flex-wrap items-center gap-1.5",
												children: [
													order.paymentSlipUrl && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
														type: "button",
														onClick: () => setSlipLightboxUrl(order.paymentSlipUrl || null),
														className: "px-2.5 py-1.5 rounded-xl bg-cyan-500/15 border border-cyan-400/35 text-cyan-200 text-[10px] font-bold flex items-center gap-1",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Image, { className: "w-3 h-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Slip" })]
													}),
													buyerWaUrl && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
														href: buyerWaUrl,
														target: "_blank",
														rel: "noopener noreferrer",
														className: "px-2.5 py-1.5 rounded-xl bg-emerald-500/15 border border-emerald-400/35 text-emerald-300 text-[10px] font-bold flex items-center gap-1",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "w-3 h-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "WhatsApp" })]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
														type: "button",
														onClick: () => handleInAppContact({
															uid: order.buyerUid,
															name: order.buyerName,
															username: order.buyerUsername,
															displayId: order.buyerDisplayId,
															avatar: order.buyerAvatar
														}),
														className: "px-2.5 py-1.5 rounded-xl bg-white/10 text-white text-[10px] font-bold flex items-center gap-1",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageSquare, { className: "w-3 h-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "In-App Chat" })]
													}),
													isPending && !isExpanded && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
														type: "button",
														onClick: () => openSlipConfirmForm(order),
														className: "ml-auto px-3 py-1.5 rounded-xl bg-gradient-to-r from-[#FFC84A] to-[#F59E0B] text-black text-[11px] font-black flex items-center gap-1 shadow",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Confirm & Send Coins" })]
													})
												]
											}),
											isPending && isExpanded && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "p-3 rounded-xl bg-black/50 border border-amber-400/40 space-y-2.5",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "grid grid-cols-2 gap-2",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
															className: "text-[10px] font-bold text-[#C5B9DE] block mb-1",
															children: "Coins to Send *"
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
															type: "number",
															min: 1,
															value: orderCoinsToSend,
															onChange: (e) => setOrderCoinsToSend(e.target.value),
															className: "w-full px-2.5 py-2 rounded-lg bg-white/[0.07] border border-white/15 text-xs font-mono font-black text-[#FFC84A]"
														})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
															className: "text-[10px] font-bold text-[#FFC84A] block mb-1",
															children: "Secret PIN (4–5 Digits) *"
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
															type: "password",
															inputMode: "numeric",
															maxLength: 5,
															value: orderConfirmPin,
															onChange: (e) => setOrderConfirmPin(e.target.value.replace(/[^0-9]/g, "").slice(0, 5)),
															placeholder: "••••",
															className: "w-full px-2.5 py-2 rounded-lg bg-white/[0.07] border border-amber-400/45 text-xs font-mono tracking-[0.25em] text-white"
														})] })]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
														className: "text-[10px] font-bold text-[#C5B9DE] block mb-1",
														children: "Confirmation Note (Optional)"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
														type: "text",
														maxLength: 200,
														value: orderSellerNote,
														onChange: (e) => setOrderSellerNote(e.target.value),
														placeholder: "e.g. Slip verified, coins credited!",
														className: "w-full px-2.5 py-2 rounded-lg bg-white/[0.07] border border-white/15 text-xs text-white"
													})] }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex items-center gap-2",
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
																type: "button",
																disabled: isBusy,
																onClick: () => void handleConfirmSlipOrder(order),
																className: "flex-1 py-2 rounded-xl bg-emerald-500 text-black text-xs font-black flex items-center justify-center gap-1 disabled:opacity-50",
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isBusy ? "Sending..." : "Confirm & Send" })]
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
																type: "button",
																disabled: isBusy,
																onClick: () => void handleRejectSlipOrder(order),
																className: "px-3 py-2 rounded-xl bg-rose-500/20 border border-rose-400/40 text-rose-200 text-xs font-bold flex items-center gap-1 disabled:opacity-50",
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleX, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Reject" })]
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
																type: "button",
																onClick: () => setConfirmingOrderId(null),
																className: "px-2.5 py-2 rounded-xl bg-white/10 text-[#C5B9DE] text-xs font-bold",
																children: "Close"
															})
														]
													})
												]
											})
										]
									}, order.id);
								})]
							}),
							coinSellerOwnerTab === "transfer" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-4",
								children: [
									!myCoinSeller.hasPin && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "p-3.5 rounded-2xl bg-amber-500/15 border border-amber-400/40 flex items-center justify-between gap-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "text-xs text-amber-100",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "font-black",
												children: "Create Your 4–5 Digit Transfer PIN First"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-[11px] text-amber-200/85 mt-0.5",
												children: "Set your own personal secret PIN (not OTP) before transferring coins."
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => setCoinSellerOwnerTab("pin"),
											className: "px-3 py-2 rounded-xl bg-[#FFC84A] text-black text-xs font-black shrink-0",
											children: "Set PIN"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
										onSubmit: handleSearchRecipient,
										className: "space-y-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											className: "text-xs font-black text-white block",
											children: "Find Recipient (User ID, Username, Name, or Email)"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "relative flex-1 min-w-0",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "w-4 h-4 text-[#A59AB8] absolute left-3 top-1/2 -translate-y-1/2" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "text",
													value: recipientQuery,
													onChange: (e) => setRecipientQuery(e.target.value),
													placeholder: "Search ID, @username, name, or email...",
													className: "w-full pl-9 pr-3 py-2.5 rounded-xl bg-white/[0.06] border border-white/15 text-xs text-white focus:outline-none focus:border-[#FFC84A]"
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "submit",
												disabled: searchingUsers,
												className: "px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#8B20FF] to-[#FA26A0] text-white text-xs font-black shrink-0 disabled:opacity-50",
												children: searchingUsers ? "..." : "Search"
											})]
										})]
									}),
									hasSearchedOnce && !selectedRecipient && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "space-y-2",
										children: searchResults.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-xs text-[#A59AB8] text-center py-5 rounded-2xl bg-white/[0.03] border border-white/10",
											children: [
												"No user matched “",
												recipientQuery,
												"”. Try exact User ID, username, name, or email."
											]
										}) : searchResults.map((cand) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => setSelectedRecipient(cand),
											className: "w-full p-3 rounded-2xl bg-[#170C2B] hover:bg-[#20113B] border border-white/10 hover:border-[#FFC84A]/50 flex items-center justify-between gap-3 text-left transition-all",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-2.5 min-w-0",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
													src: cand.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(cand.fullName)}&background=8B20FF&color=fff`,
													alt: cand.fullName,
													className: "w-10 h-10 rounded-full object-cover border border-white/15 shrink-0"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "min-w-0",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
															className: "text-xs font-black text-white truncate",
															children: cand.fullName
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
															className: "text-[11px] text-[#C5B9DE] truncate",
															children: [
																cand.username,
																" · ID:",
																" ",
																/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																	className: "font-mono text-[#FFC84A]",
																	children: cand.displayId
																})
															]
														}),
														cand.email && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
															className: "text-[10px] text-[#9A8DB3] truncate",
															children: cand.email
														})
													]
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "px-3 py-1.5 rounded-xl bg-[#FFC84A] text-black text-[11px] font-black shrink-0",
												children: "Select"
											})]
										}, cand.uid))
									}),
									selectedRecipient && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
										onSubmit: handleExecuteCoinTransfer,
										className: "p-4 rounded-2xl bg-[#180C2F] border border-amber-400/40 space-y-3",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center justify-between gap-2 pb-2.5 border-b border-white/10",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center gap-2.5 min-w-0",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
														src: selectedRecipient.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(selectedRecipient.fullName)}&background=8B20FF&color=fff`,
														alt: selectedRecipient.fullName,
														className: "w-10 h-10 rounded-full object-cover border border-amber-400/50 shrink-0"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "min-w-0",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
															className: "text-xs font-black text-white truncate",
															children: selectedRecipient.fullName
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
															className: "text-[11px] text-[#FFC84A] font-mono truncate",
															children: [
																"ID: ",
																selectedRecipient.displayId,
																" · ",
																selectedRecipient.username
															]
														})]
													})]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													onClick: () => setSelectedRecipient(null),
													className: "text-[11px] font-bold text-rose-300 hover:text-white shrink-0",
													children: "Change"
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
													className: "text-[11px] font-bold text-[#C5B9DE] block mb-1",
													children: "Coins to Transfer *"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "number",
													min: "1",
													max: myCoinSeller.coinBalance,
													required: true,
													value: transferAmount,
													onChange: (e) => setTransferAmount(e.target.value),
													placeholder: "Enter coin amount",
													className: "w-full px-3 py-2.5 rounded-xl bg-black/50 border border-white/15 text-sm font-mono font-black text-[#FFC84A] focus:outline-none focus:border-[#FFC84A]"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "flex items-center gap-1.5 flex-wrap mt-2",
													children: [
														500,
														1e3,
														5e3,
														1e4
													].map((preset) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
														type: "button",
														onClick: () => setTransferAmount(String(preset)),
														className: "px-2.5 py-1 rounded-lg bg-white/[0.07] hover:bg-amber-500/25 text-[11px] font-mono font-bold text-white",
														children: ["+", preset.toLocaleString()]
													}, preset))
												})
											] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
												className: "text-[11px] font-bold text-amber-300 flex items-center gap-1 mb-1",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Personal Secret Transfer PIN (4–5 Digits, Not OTP) *" })]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "password",
												inputMode: "numeric",
												maxLength: 5,
												required: true,
												value: transferPin,
												onChange: (e) => setTransferPin(e.target.value.replace(/[^0-9]/g, "").slice(0, 5)),
												placeholder: "Enter your 4 or 5 digit PIN",
												className: "w-full px-3 py-2.5 rounded-xl bg-black/50 border border-amber-400/35 text-sm font-mono tracking-[0.35em] text-white focus:outline-none focus:border-[#FFC84A]"
											})] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
												className: "text-[11px] font-bold text-[#C5B9DE] block mb-1",
												children: "Transfer Note (Optional)"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "text",
												maxLength: 120,
												value: transferNote,
												onChange: (e) => setTransferNote(e.target.value),
												placeholder: "e.g. Paid via JazzCash / EasyPaisa",
												className: "w-full px-3 py-2 rounded-xl bg-black/50 border border-white/15 text-xs text-white focus:outline-none"
											})] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "submit",
												disabled: isBusy,
												className: "w-full py-3 rounded-2xl bg-gradient-to-r from-[#FFC84A] to-[#F59E0B] text-black text-xs sm:text-sm font-black flex items-center justify-center gap-2 shadow-lg disabled:opacity-50",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isBusy ? "Verifying PIN & Sending..." : `Transfer ${Number(transferAmount || 0).toLocaleString()} Coins` })]
											})
										]
									})
								]
							}),
							coinSellerOwnerTab === "pin" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
									onSubmit: handleSavePin,
									className: "p-4 rounded-2xl bg-[#170C2B] border border-amber-400/30 space-y-3",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KeyRound, { className: "w-4 h-4 text-[#FFC84A]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
												className: "text-xs font-black text-white",
												children: myCoinSeller.hasPin ? "Update Personal Transfer PIN" : "Create Personal Secret Transfer PIN"
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-[11px] text-[#B9AECF] leading-relaxed",
											children: [
												"Choose your own secret ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "4 or 5 digit PIN" }),
												". This is your personal PIN (not an OTP) and is required every time you transfer coins to any user."
											]
										}),
										myCoinSeller.hasPin && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											className: "text-[11px] font-bold text-[#C5B9DE] block mb-1",
											children: "Current PIN *"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "password",
											inputMode: "numeric",
											maxLength: 5,
											required: true,
											value: currentPinInput,
											onChange: (e) => setCurrentPinInput(e.target.value.replace(/[^0-9]/g, "").slice(0, 5)),
											placeholder: "Current 4–5 digit PIN",
											className: "w-full px-3 py-2 rounded-xl bg-black/50 border border-white/15 text-xs font-mono tracking-[0.3em] text-white"
										})] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "grid grid-cols-2 gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
												className: "text-[11px] font-bold text-[#C5B9DE] block mb-1",
												children: "New PIN (4–5 Digits) *"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "password",
												inputMode: "numeric",
												maxLength: 5,
												required: true,
												value: newPinInput,
												onChange: (e) => setNewPinInput(e.target.value.replace(/[^0-9]/g, "").slice(0, 5)),
												placeholder: "••••",
												className: "w-full px-3 py-2 rounded-xl bg-black/50 border border-white/15 text-xs font-mono tracking-[0.3em] text-white"
											})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
												className: "text-[11px] font-bold text-[#C5B9DE] block mb-1",
												children: "Confirm PIN *"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "password",
												inputMode: "numeric",
												maxLength: 5,
												required: true,
												value: confirmPinInput,
												onChange: (e) => setConfirmPinInput(e.target.value.replace(/[^0-9]/g, "").slice(0, 5)),
												placeholder: "••••",
												className: "w-full px-3 py-2 rounded-xl bg-black/50 border border-white/15 text-xs font-mono tracking-[0.3em] text-white"
											})] })]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "submit",
											disabled: isBusy,
											className: "w-full py-2.5 rounded-xl bg-[#FFC84A] text-black text-xs font-black flex items-center justify-center gap-1.5 disabled:opacity-50",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: myCoinSeller.hasPin ? "Update Secret PIN" : "Save Secret PIN" })]
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-4 rounded-2xl bg-[#170C2B] border border-white/10 space-y-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h4", {
										className: "text-xs font-black text-emerald-300 flex items-center gap-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "WhatsApp & Agency Contact Profile" })]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-2.5",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
												className: "text-[11px] font-bold text-[#C5B9DE] block mb-1",
												children: "Agency Name"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "text",
												value: csEditName,
												onChange: (e) => setCsEditName(e.target.value),
												className: "w-full px-3 py-2 rounded-xl bg-black/50 border border-white/15 text-xs text-white"
											})] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
												className: "text-[11px] font-bold text-emerald-300 block mb-1",
												children: "WhatsApp Number (with country code)"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "tel",
												value: csEditWhatsapp,
												onChange: (e) => setCsEditWhatsapp(e.target.value),
												placeholder: "+923001234567",
												className: "w-full px-3 py-2 rounded-xl bg-black/50 border border-emerald-400/35 text-xs font-mono text-white"
											})] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
												className: "text-[11px] font-bold text-[#C5B9DE] block mb-1",
												children: "Description"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
												rows: 2,
												value: csEditDesc,
												onChange: (e) => setCsEditDesc(e.target.value),
												className: "w-full px-3 py-2 rounded-xl bg-black/50 border border-white/15 text-xs text-white resize-none"
											})] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
												className: "flex items-center gap-2 text-xs text-white cursor-pointer",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "checkbox",
													checked: csEditOnline,
													onChange: (e) => setCsEditOnline(e.target.checked)
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Show Online & Available to Coin Buyers" })]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												disabled: isBusy,
												onClick: () => void handleSaveAgencySettings("coin_seller"),
												className: "w-full py-2.5 rounded-xl bg-emerald-500 text-black text-xs font-black flex items-center justify-center gap-1.5 disabled:opacity-50",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Save, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Save WhatsApp & Profile" })]
											})
										]
									})]
								})]
							}),
							coinSellerOwnerTab === "history" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "space-y-2.5",
								children: myTransfers.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "py-10 text-center rounded-2xl bg-white/[0.03] border border-white/10",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(History, { className: "w-8 h-8 text-[#B9AECF]/50 mx-auto mb-2" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs font-bold text-white",
											children: "No coin transfers yet"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[11px] text-[#A59AB8]",
											children: "Every verified coin transfer you send will be logged here."
										})
									]
								}) : myTransfers.map((tx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-3 rounded-2xl bg-[#170C2B] border border-white/10 flex items-center justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-xs font-black text-white truncate",
												children: [
													"To: ",
													tx.recipientName,
													" (",
													tx.recipientDisplayId,
													")"
												]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-[10px] text-[#B9AECF] truncate",
												children: [
													tx.recipientUsername,
													" · ",
													new Date(tx.createdAt).toLocaleString()
												]
											}),
											tx.note && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-[10px] text-amber-200/85 truncate mt-0.5",
												children: tx.note
											})
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-right shrink-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-xs font-mono font-black text-[#FFC84A] tabular-nums block",
											children: [
												"-",
												tx.amount.toLocaleString(),
												" 🪙"
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-[10px] font-mono text-[#A59AB8] tabular-nums",
											children: ["Bal: ", tx.balanceAfter.toLocaleString()]
										})]
									})]
								}, tx.id))
							})
						]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-2 gap-1.5 bg-white/[0.04] p-1 rounded-2xl border border-white/10",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setCoinSellerGuestTab("apply"),
								className: `py-2 rounded-xl text-xs font-extrabold flex items-center justify-center gap-1.5 ${coinSellerGuestTab === "apply" ? "bg-[#FFC84A] text-black" : "text-[#C5B9DE] hover:text-white"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Apply for Agency" })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setCoinSellerGuestTab("directory"),
								className: `py-2 rounded-xl text-xs font-extrabold flex items-center justify-center gap-1.5 ${coinSellerGuestTab === "directory" ? "bg-[#FFC84A] text-black" : "text-[#C5B9DE] hover:text-white"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Coins, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
									"Coin Sellers (",
									activeCoinSellers.length,
									")"
								] })]
							})]
						}), coinSellerGuestTab === "apply" ? renderApplicationForm("coin_seller") : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "space-y-3",
							children: activeCoinSellers.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "py-10 text-center rounded-2xl bg-white/[0.03] border border-white/10",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Coins, { className: "w-8 h-8 text-amber-400/60 mx-auto mb-2" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs font-bold text-white",
										children: "No Coin Seller Agencies active yet"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] text-[#B9AECF] mt-0.5",
										children: "Apply now to become an official verified Coin Seller Agency!"
									})
								]
							}) : activeCoinSellers.map((agency) => {
								const waUrl = buildWhatsAppUrl(agency.whatsappNumber, `Assalam-o-Alaikum ${agency.name} (${agency.agencyCode}), I want to buy Lenzo Coins. My Lenzo ID is ${currentUser.displayId}.`);
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-4 rounded-2xl bg-[#170C2B] border border-white/10 space-y-3",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-start justify-between gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "min-w-0",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center gap-1.5 flex-wrap",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
														className: "text-sm font-black text-white truncate",
														children: agency.name
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-[10px] font-mono px-1.5 py-0.5 rounded bg-amber-500/20 text-[#FFC84A]",
														children: agency.agencyCode
													})]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
													className: "text-[11px] text-[#B9AECF]",
													children: [
														"Owner: ",
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
															className: "text-white",
															children: agency.ownerName
														}),
														" ·",
														" ",
														agency.ownerUsername
													]
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: `text-[10px] font-bold px-2 py-0.5 rounded-full shrink-0 ${agency.isOnline ? "bg-emerald-500/20 text-emerald-300" : "bg-white/10 text-gray-400"}`,
												children: agency.isOnline ? "Online" : "Away"
											})]
										}),
										agency.description && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs text-[#D5CBE8] leading-relaxed",
											children: agency.description
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "grid grid-cols-2 gap-2 pt-1",
											children: [waUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
												href: waUrl,
												target: "_blank",
												rel: "noopener noreferrer",
												className: "py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-green-500 text-white text-xs font-black flex items-center justify-center gap-1.5",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "WhatsApp" })]
											}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => handleInAppContact({
													uid: agency.ownerUid,
													name: agency.ownerName,
													username: agency.ownerUsername,
													displayId: agency.ownerDisplayId,
													avatar: agency.ownerAvatar
												}),
												className: "py-2.5 rounded-xl bg-[#8B20FF]/30 hover:bg-[#8B20FF]/45 border border-[#8B20FF]/50 text-white text-xs font-black flex items-center justify-center gap-1.5",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageSquare, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "In-App Chat" })]
											})]
										})
									]
								}, agency.id);
							})
						})]
					}) }), agencyTypeTab === "host_agency" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children: myHostAgency ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "p-4 rounded-3xl bg-gradient-to-br from-[#2E114B] via-[#1C0B35] to-[#120822] border border-[#FA26A0]/40 shadow-xl space-y-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "flex items-start justify-between gap-2",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "min-w-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-1.5 flex-wrap",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "px-2 py-0.5 rounded-md bg-fuchsia-500/20 border border-fuchsia-400/40 text-fuchsia-200 text-[9px] font-black uppercase",
													children: "Active Host Agency"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													onClick: () => handleCopyText(myHostAgency.agencyCode, "Agency Code"),
													className: "px-2 py-0.5 rounded-md bg-white/10 text-[#FFC84A] text-[10px] font-mono font-bold flex items-center gap-1",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: myHostAgency.agencyCode }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "w-2.5 h-2.5" })]
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
												className: "text-base font-black text-white mt-1 truncate",
												children: myHostAgency.name
											})]
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid grid-cols-2 gap-2 pt-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "p-3 rounded-2xl bg-black/35 border border-white/10",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[10px] text-[#C5B9DE] block",
												children: "Total Active Hosts"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-2xl font-black font-mono text-white tabular-nums",
												children: acceptedHosts.length
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "p-3 rounded-2xl bg-black/35 border border-white/10",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[10px] text-[#C5B9DE] block",
												children: "Pending Requests"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-2xl font-black font-mono text-[#ff86e8] tabular-nums",
												children: pendingHostRequests.length
											})]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-[11px] text-[#C5B9DE] font-mono pt-1 border-t border-white/10",
										children: ["WhatsApp: ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
											className: "text-emerald-300",
											children: myHostAgency.whatsappNumber
										})]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid grid-cols-3 gap-1.5 bg-white/[0.04] p-1 rounded-2xl border border-white/10",
								children: [
									{
										id: "pending",
										label: `Pending (${pendingHostRequests.length})`
									},
									{
										id: "hosts",
										label: `Hosts (${acceptedHosts.length})`
									},
									{
										id: "settings",
										label: "WhatsApp"
									}
								].map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setHostAgencyOwnerTab(t.id),
									className: `py-2 px-2 rounded-xl text-[11px] font-extrabold transition-all ${hostAgencyOwnerTab === t.id ? "bg-gradient-to-r from-[#8B20FF] to-[#FA26A0] text-white" : "text-[#C5B9DE] hover:text-white"}`,
									children: t.label
								}, t.id))
							}),
							hostAgencyOwnerTab === "pending" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "space-y-3",
								children: pendingHostRequests.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "py-10 text-center rounded-2xl bg-white/[0.03] border border-white/10",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "w-8 h-8 text-[#B9AECF]/50 mx-auto mb-2" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs font-bold text-white",
											children: "No pending host requests"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[11px] text-[#A59AB8] mt-0.5",
											children: "When hosts apply to join your agency, they appear here for contact & deal confirmation."
										})
									]
								}) : pendingHostRequests.map((req) => {
									const waUrl = buildWhatsAppUrl(req.hostWhatsapp, `Assalam-o-Alaikum ${req.hostName}, this is ${myHostAgency.name} (${myHostAgency.agencyCode}). Let's finalize your host deal & monthly target!`);
									const isEditingThis = dealEditingReqId === req.id;
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "p-4 rounded-2xl bg-[#170C2B] border border-fuchsia-400/25 space-y-3",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-start justify-between gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center gap-2.5 min-w-0",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
														src: req.hostAvatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(req.hostName)}&background=FA26A0&color=fff`,
														alt: req.hostName,
														className: "w-10 h-10 rounded-full object-cover border border-white/15 shrink-0"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "min-w-0",
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
																className: "text-xs font-black text-white truncate",
																children: req.hostName
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
																className: "text-[11px] text-[#C5B9DE] truncate",
																children: [
																	req.hostUsername,
																	" · ID: ",
																	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																		className: "font-mono text-[#FFC84A]",
																		children: req.hostDisplayId
																	})
																]
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
																className: "text-[10px] font-mono text-emerald-300",
																children: req.hostWhatsapp
															})
														]
													})]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "px-2 py-0.5 rounded bg-sky-500/20 text-sky-300 text-[10px] font-black uppercase shrink-0",
													children: "Pending"
												})]
											}),
											req.message && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-xs text-[#D8CEE8] bg-black/30 rounded-xl p-2.5 border border-white/5",
												children: [
													"“",
													req.message,
													"”"
												]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "grid grid-cols-2 gap-2",
												children: [waUrl && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
													href: waUrl,
													target: "_blank",
													rel: "noopener noreferrer",
													className: "py-2 rounded-xl bg-emerald-600/25 border border-emerald-400/40 text-emerald-200 text-[11px] font-extrabold flex items-center justify-center gap-1.5",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "WhatsApp Host" })]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													onClick: () => handleInAppContact({
														uid: req.hostUid,
														name: req.hostName,
														username: req.hostUsername,
														displayId: req.hostDisplayId,
														avatar: req.hostAvatar
													}),
													className: "py-2 rounded-xl bg-white/10 hover:bg-white/15 text-white text-[11px] font-extrabold flex items-center justify-center gap-1.5",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageSquare, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "In-App Chat" })]
												})]
											}),
											isEditingThis ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "p-3 rounded-xl bg-black/45 border border-[#FFC84A]/35 space-y-2.5",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "text-[11px] font-black text-[#FFC84A]",
														children: "Finalize Host Deal & Target"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "grid grid-cols-3 gap-2",
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
																className: "text-[10px] text-[#C5B9DE] block mb-1",
																children: "Commission %"
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
																type: "number",
																min: "0",
																max: "100",
																value: dealPercentInput,
																onChange: (e) => setDealPercentInput(e.target.value),
																className: "w-full px-2.5 py-2 rounded-lg bg-black/60 border border-white/15 text-xs font-mono text-white"
															})] }),
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
																className: "text-[10px] text-[#C5B9DE] block mb-1",
																children: "Target Coins"
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
																type: "number",
																min: "0",
																value: dealTargetCoinsInput,
																onChange: (e) => setDealTargetCoinsInput(e.target.value),
																className: "w-full px-2.5 py-2 rounded-lg bg-black/60 border border-white/15 text-xs font-mono text-white"
															})] }),
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
																className: "text-[10px] text-[#C5B9DE] block mb-1",
																children: "Hours / Mo"
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
																type: "number",
																min: "0",
																max: "744",
																value: dealTargetHoursInput,
																onChange: (e) => setDealTargetHoursInput(e.target.value),
																className: "w-full px-2.5 py-2 rounded-lg bg-black/60 border border-white/15 text-xs font-mono text-white"
															})] })
														]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
														type: "text",
														value: dealNotesInput,
														onChange: (e) => setDealNotesInput(e.target.value),
														placeholder: "Deal notes (e.g. Live 2 hrs daily, payout on 1st of month)",
														className: "w-full px-2.5 py-2 rounded-lg bg-black/60 border border-white/15 text-xs text-white"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex gap-2",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
															type: "button",
															disabled: isBusy,
															onClick: () => void handleConfirmHostDeal(req),
															className: "flex-1 py-2 rounded-xl bg-emerald-500 text-black text-xs font-black",
															children: isBusy ? "Saving..." : "Accept & Confirm Deal"
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
															type: "button",
															onClick: () => setDealEditingReqId(null),
															className: "px-3 py-2 rounded-xl bg-white/10 text-white text-xs font-bold",
															children: "Cancel"
														})]
													})
												]
											}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-2 pt-1",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													onClick: () => openDealEditor(req),
													className: "flex-1 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-black text-xs font-black",
													children: "Accept & Set Deal"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													disabled: isBusy,
													onClick: () => void handleRejectOrRemoveHost(req, "rejected"),
													className: "px-4 py-2.5 rounded-xl bg-rose-600/25 border border-rose-400/35 text-rose-200 text-xs font-black",
													children: "Reject"
												})]
											})
										]
									}, req.id);
								})
							}),
							hostAgencyOwnerTab === "hosts" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "space-y-3",
								children: acceptedHosts.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "py-10 text-center rounded-2xl bg-white/[0.03] border border-white/10",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "w-8 h-8 text-[#B9AECF]/50 mx-auto mb-2" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs font-bold text-white",
											children: "No active hosts yet"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[11px] text-[#A59AB8]",
											children: "Accept incoming host requests to build your roster and assign monthly targets."
										})
									]
								}) : acceptedHosts.map((host) => {
									const waUrl = buildWhatsAppUrl(host.hostWhatsapp, `Hello ${host.hostName}, checking in from ${myHostAgency.name} regarding your target (${host.dealTargetCoins.toLocaleString()} coins / ${host.dealTargetHours} hrs).`);
									const isEditingThis = dealEditingReqId === host.id;
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "p-4 rounded-2xl bg-[#170C2B] border border-white/10 space-y-3",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-start justify-between gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center gap-2.5 min-w-0",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
														src: host.hostAvatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(host.hostName)}&background=8B20FF&color=fff`,
														alt: host.hostName,
														className: "w-10 h-10 rounded-full object-cover border border-emerald-400/40 shrink-0"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "min-w-0",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
															className: "text-xs font-black text-white truncate",
															children: host.hostName
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
															className: "text-[11px] text-[#C5B9DE] truncate",
															children: [
																host.hostUsername,
																" · ID: ",
																/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																	className: "font-mono text-[#FFC84A]",
																	children: host.hostDisplayId
																})
															]
														})]
													})]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 text-[10px] font-black uppercase shrink-0",
													children: "Active Host"
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "grid grid-cols-3 gap-2 p-2.5 rounded-xl bg-black/35 border border-white/5 text-center",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "text-[10px] text-[#A59AB8] flex items-center justify-center gap-1",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Percent, { className: "w-3 h-3 text-fuchsia-300" }), "Share"]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "text-xs font-mono font-black text-white tabular-nums",
														children: [host.dealCommissionPercent, "%"]
													})] }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "text-[10px] text-[#A59AB8] flex items-center justify-center gap-1",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Target, { className: "w-3 h-3 text-[#FFC84A]" }), "Target"]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-xs font-mono font-black text-[#FFC84A] tabular-nums",
														children: host.dealTargetCoins.toLocaleString()
													})] }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "text-[10px] text-[#A59AB8] flex items-center justify-center gap-1",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Timer, { className: "w-3 h-3 text-sky-300" }), "Time"]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "text-xs font-mono font-black text-sky-300 tabular-nums",
														children: [host.dealTargetHours, " hrs"]
													})] })
												]
											}),
											host.dealNotes && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-[11px] text-[#C5B9DE]",
												children: ["Deal Note: ", host.dealNotes]
											}),
											isEditingThis ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "p-3 rounded-xl bg-black/45 border border-[#FFC84A]/35 space-y-2.5",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "grid grid-cols-3 gap-2",
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
																className: "text-[10px] text-[#C5B9DE] block mb-1",
																children: "Commission %"
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
																type: "number",
																min: "0",
																max: "100",
																value: dealPercentInput,
																onChange: (e) => setDealPercentInput(e.target.value),
																className: "w-full px-2.5 py-2 rounded-lg bg-black/60 border border-white/15 text-xs font-mono text-white"
															})] }),
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
																className: "text-[10px] text-[#C5B9DE] block mb-1",
																children: "Target Coins"
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
																type: "number",
																min: "0",
																value: dealTargetCoinsInput,
																onChange: (e) => setDealTargetCoinsInput(e.target.value),
																className: "w-full px-2.5 py-2 rounded-lg bg-black/60 border border-white/15 text-xs font-mono text-white"
															})] }),
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
																className: "text-[10px] text-[#C5B9DE] block mb-1",
																children: "Hours / Mo"
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
																type: "number",
																min: "0",
																max: "744",
																value: dealTargetHoursInput,
																onChange: (e) => setDealTargetHoursInput(e.target.value),
																className: "w-full px-2.5 py-2 rounded-lg bg-black/60 border border-white/15 text-xs font-mono text-white"
															})] })
														]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
														type: "text",
														value: dealNotesInput,
														onChange: (e) => setDealNotesInput(e.target.value),
														placeholder: "Deal notes",
														className: "w-full px-2.5 py-2 rounded-lg bg-black/60 border border-white/15 text-xs text-white"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex gap-2",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
															type: "button",
															disabled: isBusy,
															onClick: () => void handleConfirmHostDeal(host),
															className: "flex-1 py-2 rounded-xl bg-[#FFC84A] text-black text-xs font-black",
															children: "Save Target & Deal"
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
															type: "button",
															onClick: () => setDealEditingReqId(null),
															className: "px-3 py-2 rounded-xl bg-white/10 text-white text-xs font-bold",
															children: "Cancel"
														})]
													})
												]
											}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-1.5 flex-wrap",
												children: [
													waUrl && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
														href: waUrl,
														target: "_blank",
														rel: "noopener noreferrer",
														className: "px-3 py-2 rounded-xl bg-emerald-600/25 border border-emerald-400/40 text-emerald-200 text-[11px] font-bold flex items-center gap-1",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "WA" })]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
														type: "button",
														onClick: () => handleInAppContact({
															uid: host.hostUid,
															name: host.hostName,
															username: host.hostUsername,
															displayId: host.hostDisplayId,
															avatar: host.hostAvatar
														}),
														className: "px-3 py-2 rounded-xl bg-white/10 text-white text-[11px] font-bold flex items-center gap-1",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageSquare, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Chat" })]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
														type: "button",
														onClick: () => openDealEditor(host),
														className: "flex-1 py-2 rounded-xl bg-[#8B20FF]/30 border border-[#8B20FF]/50 text-white text-[11px] font-black flex items-center justify-center gap-1",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PenLine, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Edit Target" })]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
														type: "button",
														disabled: isBusy,
														onClick: () => void handleRejectOrRemoveHost(host, "removed"),
														className: "p-2 rounded-xl bg-rose-500/20 text-rose-300",
														title: "Remove Host",
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-3.5 h-3.5" })
													})
												]
											})
										]
									}, host.id);
								})
							}),
							hostAgencyOwnerTab === "settings" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "p-4 rounded-2xl bg-[#170C2B] border border-white/10 space-y-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h4", {
									className: "text-xs font-black text-emerald-300 flex items-center gap-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Host Agency WhatsApp & Contact Settings" })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-2.5",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											className: "text-[11px] font-bold text-[#C5B9DE] block mb-1",
											children: "Agency Name"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "text",
											value: haEditName,
											onChange: (e) => setHaEditName(e.target.value),
											className: "w-full px-3 py-2 rounded-xl bg-black/50 border border-white/15 text-xs text-white"
										})] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											className: "text-[11px] font-bold text-emerald-300 block mb-1",
											children: "WhatsApp Number (for Host Recruitment)"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "tel",
											value: haEditWhatsapp,
											onChange: (e) => setHaEditWhatsapp(e.target.value),
											placeholder: "+923001234567",
											className: "w-full px-3 py-2 rounded-xl bg-black/50 border border-emerald-400/35 text-xs font-mono text-white"
										})] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											className: "text-[11px] font-bold text-[#C5B9DE] block mb-1",
											children: "Description"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
											rows: 2,
											value: haEditDesc,
											onChange: (e) => setHaEditDesc(e.target.value),
											className: "w-full px-3 py-2 rounded-xl bg-black/50 border border-white/15 text-xs text-white resize-none"
										})] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
											className: "flex items-center gap-2 text-xs text-white cursor-pointer",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "checkbox",
												checked: haEditOnline,
												onChange: (e) => setHaEditOnline(e.target.checked)
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Accepting New Host Requests" })]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											disabled: isBusy,
											onClick: () => void handleSaveAgencySettings("host_agency"),
											className: "w-full py-2.5 rounded-xl bg-emerald-500 text-black text-xs font-black flex items-center justify-center gap-1.5 disabled:opacity-50",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Save, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Save Host Agency Settings" })]
										})
									]
								})]
							})
						]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid grid-cols-3 gap-1.5 bg-white/[0.04] p-1 rounded-2xl border border-white/10",
								children: [
									{
										id: "directory",
										label: `Agencies (${activeHostAgencies.length})`
									},
									{
										id: "my_deals",
										label: `My Deals (${myHostRequests.length})`
									},
									{
										id: "apply",
										label: "Apply Agency"
									}
								].map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setHostAgencyGuestTab(t.id),
									className: `py-2 px-2 rounded-xl text-[11px] font-extrabold transition-all ${hostAgencyGuestTab === t.id ? "bg-gradient-to-r from-[#8B20FF] to-[#FA26A0] text-white" : "text-[#C5B9DE] hover:text-white"}`,
									children: t.label
								}, t.id))
							}),
							hostAgencyGuestTab === "directory" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-3",
								children: [joiningHostAgency && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
									onSubmit: handleSendHostRequest,
									className: "p-4 rounded-2xl bg-[#1D0E36] border border-[#FA26A0]/50 space-y-3",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h4", {
												className: "text-xs font-black text-white",
												children: ["Join Request → ", joiningHostAgency.name]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => setJoiningHostAgency(null),
												className: "text-[11px] font-bold text-rose-300",
												children: "Cancel"
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											className: "text-[11px] font-bold text-emerald-300 block mb-1",
											children: "Your WhatsApp Number *"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "tel",
											required: true,
											value: hostJoinWhatsapp,
											onChange: (e) => setHostJoinWhatsapp(e.target.value),
											placeholder: "+923001234567",
											className: "w-full px-3 py-2 rounded-xl bg-black/50 border border-emerald-400/35 text-xs font-mono text-white"
										})] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											className: "text-[11px] font-bold text-[#C5B9DE] block mb-1",
											children: "Message / Hosting Schedule"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
											rows: 2,
											value: hostJoinMessage,
											onChange: (e) => setHostJoinMessage(e.target.value),
											placeholder: "Introduce yourself and share how many hours you can host...",
											className: "w-full px-3 py-2 rounded-xl bg-black/50 border border-white/15 text-xs text-white resize-none"
										})] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "submit",
											disabled: isBusy,
											className: "w-full py-2.5 rounded-xl bg-gradient-to-r from-[#8B20FF] to-[#FA26A0] text-white text-xs font-black",
											children: isBusy ? "Sending Request..." : "Send Host Join Request"
										})
									]
								}), activeHostAgencies.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "py-10 text-center rounded-2xl bg-white/[0.03] border border-white/10",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "w-8 h-8 text-fuchsia-400/60 mx-auto mb-2" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs font-bold text-white",
											children: "No Host Agencies active yet"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[11px] text-[#B9AECF] mt-0.5",
											children: "Tap “Apply Agency” to launch your own verified Host Agency!"
										})
									]
								}) : activeHostAgencies.map((agency) => {
									const waUrl = buildWhatsAppUrl(agency.whatsappNumber, `Assalam-o-Alaikum ${agency.name} (${agency.agencyCode}), I want to join your Host Agency on Lenzo Party. My ID is ${currentUser.displayId}.`);
									const existingReq = myHostRequests.find((r) => r.agencyId === agency.id && (r.status === "pending" || r.status === "accepted"));
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "p-4 rounded-2xl bg-[#170C2B] border border-white/10 space-y-3",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "flex items-start justify-between gap-2",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "min-w-0",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex items-center gap-1.5 flex-wrap",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
															className: "text-sm font-black text-white truncate",
															children: agency.name
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "text-[10px] font-mono px-1.5 py-0.5 rounded bg-fuchsia-500/20 text-fuchsia-200",
															children: agency.agencyCode
														})]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
														className: "text-[11px] text-[#B9AECF]",
														children: [
															"Holder: ",
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
																className: "text-white",
																children: agency.ownerName
															}),
															" ·",
															" ",
															agency.totalHosts || 0,
															" Active Hosts"
														]
													})]
												})
											}),
											agency.description && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs text-[#D5CBE8] leading-relaxed",
												children: agency.description
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-2 flex-wrap",
												children: [
													waUrl && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
														href: waUrl,
														target: "_blank",
														rel: "noopener noreferrer",
														className: "px-3 py-2 rounded-xl bg-emerald-600/25 border border-emerald-400/40 text-emerald-200 text-[11px] font-black flex items-center gap-1",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "WhatsApp" })]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
														type: "button",
														onClick: () => handleInAppContact({
															uid: agency.ownerUid,
															name: agency.ownerName,
															username: agency.ownerUsername,
															displayId: agency.ownerDisplayId,
															avatar: agency.ownerAvatar
														}),
														className: "px-3 py-2 rounded-xl bg-white/10 text-white text-[11px] font-bold flex items-center gap-1",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageSquare, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "In-App" })]
													}),
													existingReq ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: `flex-1 py-2 rounded-xl text-center text-[11px] font-black ${existingReq.status === "accepted" ? "bg-emerald-500/20 text-emerald-300 border border-emerald-400/35" : "bg-sky-500/20 text-sky-300 border border-sky-400/35"}`,
														children: existingReq.status === "accepted" ? "Joined ✓" : "Request Pending"
													}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
														type: "button",
														onClick: () => setJoiningHostAgency(agency),
														className: "flex-1 py-2 rounded-xl bg-gradient-to-r from-[#8B20FF] to-[#FA26A0] text-white text-[11px] font-black flex items-center justify-center gap-1",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserPlus, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Request to Join" })]
													})
												]
											})
										]
									}, agency.id);
								})]
							}),
							hostAgencyGuestTab === "my_deals" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "space-y-3",
								children: myHostRequests.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "py-10 text-center rounded-2xl bg-white/[0.03] border border-white/10",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "w-8 h-8 text-[#B9AECF]/50 mx-auto mb-2" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs font-bold text-white",
											children: "No host agency requests yet"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[11px] text-[#A59AB8] mt-0.5",
											children: "Browse Host Agencies and send a request to negotiate your target & commission deal."
										})
									]
								}) : myHostRequests.map((req) => {
									const waUrl = buildWhatsAppUrl(req.agencyWhatsapp, `Hello ${req.agencyName}, this is ${currentUser.name} (ID: ${currentUser.displayId}) regarding my host agency request.`);
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "p-4 rounded-2xl bg-[#170C2B] border border-white/10 space-y-3",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center justify-between gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
													className: "text-sm font-black text-white truncate",
													children: req.agencyName
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: `px-2 py-0.5 rounded text-[10px] font-black uppercase ${req.status === "accepted" ? "bg-emerald-500/20 text-emerald-300" : req.status === "pending" ? "bg-sky-500/20 text-sky-300" : "bg-rose-500/20 text-rose-300"}`,
													children: req.status
												})]
											}),
											req.status === "accepted" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "grid grid-cols-3 gap-2 p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-400/30 text-center",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-[10px] text-emerald-200/80 block",
														children: "Commission"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "text-xs font-mono font-black text-white",
														children: [req.dealCommissionPercent, "%"]
													})] }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-[10px] text-emerald-200/80 block",
														children: "Target"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-xs font-mono font-black text-[#FFC84A]",
														children: req.dealTargetCoins.toLocaleString()
													})] }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-[10px] text-emerald-200/80 block",
														children: "Monthly Time"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "text-xs font-mono font-black text-sky-300",
														children: [req.dealTargetHours, " hrs"]
													})] })
												]
											}),
											req.dealNotes && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-[11px] text-[#D8CEE8]",
												children: ["Deal Notes: ", req.dealNotes]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-2",
												children: [
													waUrl && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
														href: waUrl,
														target: "_blank",
														rel: "noopener noreferrer",
														className: "px-3 py-2 rounded-xl bg-emerald-600/25 border border-emerald-400/40 text-emerald-200 text-[11px] font-bold flex items-center gap-1",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "WhatsApp" })]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
														type: "button",
														onClick: () => handleInAppContact({
															uid: req.agencyOwnerUid,
															name: req.agencyName
														}),
														className: "px-3 py-2 rounded-xl bg-white/10 text-white text-[11px] font-bold flex items-center gap-1",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageSquare, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "In-App Chat" })]
													}),
													req.status === "pending" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
														type: "button",
														disabled: isBusy,
														onClick: () => void handleCancelMyHostRequest(req.id),
														className: "ml-auto px-3 py-2 rounded-xl bg-rose-500/20 text-rose-300 text-[11px] font-bold",
														children: "Cancel"
													})
												]
											})
										]
									}, req.id);
								})
							}),
							hostAgencyGuestTab === "apply" && renderApplicationForm("host_agency")
						]
					}) })]
				})
			]
		}), slipLightboxUrl && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "fixed inset-0 z-[60] bg-black/95 flex flex-col items-center justify-center p-4",
			onClick: () => setSlipLightboxUrl(null),
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: () => setSlipLightboxUrl(null),
				"aria-label": "Close Slip Preview",
				className: "absolute top-6 right-5 w-10 h-10 rounded-full bg-white/15 text-white flex items-center justify-center",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-5 h-5" })
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: slipLightboxUrl,
				alt: "Buyer Payment Slip",
				className: "max-w-full max-h-[82vh] rounded-2xl object-contain border border-white/15 shadow-2xl",
				onClick: (e) => e.stopPropagation()
			})]
		})]
	});
};
// src/components/screens/ProfileScreen.tsx
var ProfileScreen = ({ currentUser, viewingUser, conversations = [], blockedUsers = [], blockedByUserIds = [], onBlockUser, onUnblockUser, onUpdateProfile, onNavigate, onOpenWallet, onOpenVIP, onOpenLevelVIP, isAdmin = false, onOpenAdminPanel, canModeratePlatform = false, canBanId = true, canDropBroadcast = true, staffRoleLabel = "Moderator", onOpenModeratorHub, userVideos = [], onOpenUploadVideo, onDeleteVideo, onBack, onSelectUser, onSendMessage, onSendGift, onOpenAccountSwitcher }) => {
	const isOwner = !viewingUser || viewingUser.id === currentUser.id;
	const activeUser = isOwner ? currentUser : viewingUser;
	const activeUserPublicBadge = usePublicStaffBadge(activeUser.id, activeUser.publicStaffBadge);
	const isActiveUserProtectedVisibly = activeUserPublicBadge === "official_moderator" || activeUserPublicBadge === "official_id";
	const canOpenAdminPanel = Boolean(isOwner && onOpenAdminPanel && (isAdmin || isCurrentAuthAdmin(currentUser.email)));
	const [activeTab, setActiveTab] = (0, import_react.useState)("public");
	const [isEditModalOpen, setIsEditModalOpen] = (0, import_react.useState)(false);
	const [isShareModalOpen, setIsShareModalOpen] = (0, import_react.useState)(false);
	const [isFollowersModalOpen, setIsFollowersModalOpen] = (0, import_react.useState)(false);
	const [followersModalTab, setFollowersModalTab] = (0, import_react.useState)("followers");
	const [isBadgeVaultOpen, setIsBadgeVaultOpen] = (0, import_react.useState)(false);
	const [isAchievementsOpen, setIsAchievementsOpen] = (0, import_react.useState)(false);
	const [isAgencyModalOpen, setIsAgencyModalOpen] = (0, import_react.useState)(false);
	const [agencyModalMode, setAgencyModalMode] = (0, import_react.useState)("center");
	const [isBlockedUsersModalOpen, setIsBlockedUsersModalOpen] = (0, import_react.useState)(false);
	const [showBlockConfirmModal, setShowBlockConfirmModal] = (0, import_react.useState)(false);
	const [isBlockBusy, setIsBlockBusy] = (0, import_react.useState)(false);
	const isTargetBlockedByMe = (0, import_react.useMemo)(() => !isOwner && blockedUsers.some((b) => b.blockedUserId === activeUser.id), [
		isOwner,
		blockedUsers,
		activeUser.id
	]);
	const isCurrentUserBlockedByTarget = (0, import_react.useMemo)(() => !isOwner && blockedByUserIds.includes(activeUser.id), [
		isOwner,
		blockedByUserIds,
		activeUser.id
	]);
	const isInteractionBlocked = isTargetBlockedByMe || isCurrentUserBlockedByTarget;
	const [uploadingMedia, setUploadingMedia] = (0, import_react.useState)(null);
	const quickAvatarInputRef = (0, import_react.useRef)(null);
	const quickCoverInputRef = (0, import_react.useRef)(null);
	const [playingVideo, setPlayingVideo] = (0, import_react.useState)(null);
	const [resolvedPlayingVideoUrl, setResolvedPlayingVideoUrl] = (0, import_react.useState)("");
	const [videoToDelete, setVideoToDelete] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		let cancelled = false;
		if (!playingVideo) {
			setResolvedPlayingVideoUrl("");
			return;
		}
		if (isFirestoreChunkedVideoUrl(playingVideo.videoUrl)) {
			setResolvedPlayingVideoUrl("");
			resolveFirestoreChunkedReelUrl(playingVideo.videoUrl, playingVideo.videoMimeType).then((blobUrl) => {
				if (!cancelled) setResolvedPlayingVideoUrl(blobUrl);
			}).catch(() => {
				if (!cancelled) setResolvedPlayingVideoUrl("");
			});
		} else setResolvedPlayingVideoUrl(playingVideo.videoUrl);
		return () => {
			cancelled = true;
		};
	}, [
		playingVideo?.id,
		playingVideo?.videoUrl,
		playingVideo?.videoMimeType
	]);
	const [publicVideos, setPublicVideos] = (0, import_react.useState)([]);
	const [privateVideos, setPrivateVideos] = (0, import_react.useState)([]);
	const [savedVideos, setSavedVideos] = (0, import_react.useState)([]);
	const [postsList, setPostsList] = (0, import_react.useState)([]);
	const [likedVideos, setLikedVideos] = (0, import_react.useState)([]);
	const [isLoadingContent, setIsLoadingContent] = (0, import_react.useState)(true);
	const [isFollowingTarget, setIsFollowingTarget] = (0, import_react.useState)(activeUser.isFollowing || profileService.isFollowingLocally(activeUser.id));
	const [followersCount, setFollowersCount] = (0, import_react.useState)(activeUser.followersCount || 0);
	const [followingCount, setFollowingCount] = (0, import_react.useState)(activeUser.followingCount || 0);
	const [totalLikesCount, setTotalLikesCount] = (0, import_react.useState)(activeUser.totalLikes || 0);
	const [copiedId, setCopiedId] = (0, import_react.useState)(false);
	const [toastMessage, setToastMessage] = (0, import_react.useState)(null);
	const showToast = (msg) => {
		setToastMessage(msg);
		setTimeout(() => setToastMessage(null), 2600);
	};
	const loadProfileData = async () => {
		if (!isOwner && isCurrentUserBlockedByTarget) {
			setPublicVideos([]);
			setPrivateVideos([]);
			setSavedVideos([]);
			setPostsList([]);
			setLikedVideos([]);
			setIsLoadingContent(false);
			return;
		}
		setIsLoadingContent(true);
		try {
			const [tabs, followersList, followingList] = await Promise.all([
				profileService.getUserContentTabs(activeUser.id, currentUser.id, userVideos, currentUser.savedVideoIds || [], currentUser.likedVideoIds || []),
				profileService.getFollowers(activeUser.id),
				profileService.getFollowing(activeUser.id)
			]);
			setPublicVideos(tabs.publicVideos);
			setPrivateVideos(tabs.privateVideos);
			setSavedVideos(tabs.savedVideos);
			setPostsList(tabs.posts);
			setLikedVideos(tabs.likedVideos);
			setTotalLikesCount(Math.max(tabs.totalLikesReceived, activeUser.totalLikes || 0));
			if (followersList.length > 0 || typeof activeUser.followersCount !== "number") setFollowersCount(Math.max(followersList.length, activeUser.followersCount || 0));
			else setFollowersCount(activeUser.followersCount || 0);
			if (followingList.length > 0 || typeof activeUser.followingCount !== "number") setFollowingCount(Math.max(followingList.length, activeUser.followingCount || 0));
			else setFollowingCount(activeUser.followingCount || 0);
		} catch (err) {
			console.warn("Profile data refresh notice:", err);
		} finally {
			setIsLoadingContent(false);
		}
	};
	(0, import_react.useEffect)(() => {
		loadProfileData();
		setIsFollowingTarget(activeUser.isFollowing || profileService.isFollowingLocally(activeUser.id));
		if (!isOwner && (activeTab === "private" || activeTab === "saved")) setActiveTab("public");
	}, [
		activeUser.id,
		currentUser.id,
		userVideos.length
	]);
	(0, import_react.useEffect)(() => {
		const handleGlobalRefresh = () => {
			loadProfileData();
		};
		window.addEventListener("lenzo:app-refresh", handleGlobalRefresh);
		return () => {
			window.removeEventListener("lenzo:app-refresh", handleGlobalRefresh);
		};
	}, [
		activeUser.id,
		currentUser.id,
		userVideos.length
	]);
	const levelProgress = (0, import_react.useMemo)(() => getUserLevelProgress(activeUser), [activeUser]);
	const fullProgression = (0, import_react.useMemo)(() => calculateLevelProgression(levelProgress.totalQualifyingCoinsSpent, activeUser.id, activeUser.equippedVipFrame ?? 0, {
		activeFrameType: activeUser.activeFrameType,
		equippedSuperVipFrame: activeUser.equippedSuperVipFrame ?? 0,
		earnedAchievements: activeUser.earnedAchievements ?? [],
		equippedAchievementBadges: activeUser.equippedBadges ?? []
	}), [levelProgress.totalQualifyingCoinsSpent, activeUser]);
	const achievementBadges = (0, import_react.useMemo)(() => {
		const profileCompletedSteps = (activeUser.name && activeUser.name.trim().length >= 2 ? 1 : 0) + (activeUser.bio && activeUser.bio.trim().length >= 5 ? 1 : 0) + (activeUser.country && activeUser.country.trim().length > 0 ? 1 : 0);
		return evaluateAchievementBadges({
			totalQualifyingCoinsSpent: fullProgression.totalQualifyingCoinsSpent,
			diamondsEarned: activeUser.diamonds || 0,
			publicVideosCount: publicVideos.length,
			liveSessionsHosted: activeUser.liveSessionsHosted || 0,
			loginStreakDays: activeUser.loginStreakDays || 1,
			giftsSentCount: activeUser.giftsSentCount || 0,
			followersCount,
			followingCount,
			totalLikesCount,
			hasAgency: Boolean(activeUser.agencyId && activeUser.agencyStatus === "active"),
			pkWinsCount: activeUser.pkWinsCount || 0,
			eventsWonCount: activeUser.eventsWonCount || 0,
			profileCompletedSteps
		}, activeUser.earnedAchievements || [], activeUser.equippedBadges || [], ACHIEVEMENT_BADGE_DEFINITIONS);
	}, [
		activeUser,
		fullProgression.totalQualifyingCoinsSpent,
		publicVideos.length,
		totalLikesCount,
		followersCount,
		followingCount
	]);
	const achievements = (0, import_react.useMemo)(() => computeUserAchievements({
		user: activeUser,
		publicVideosCount: publicVideos.length,
		totalLikesCount,
		followersCount,
		followingCount
	}), [
		activeUser,
		publicVideos.length,
		totalLikesCount,
		followersCount,
		followingCount
	]);
	const earnedBadges = (0, import_react.useMemo)(() => achievementBadges.filter((b) => b.isEarned), [achievementBadges]);
	const equippedBadges = (0, import_react.useMemo)(() => achievementBadges.filter((b) => b.isEquipped).slice(0, 3), [achievementBadges]);
	const unlockedAchievementsCount = (0, import_react.useMemo)(() => achievements.filter((a) => a.isUnlocked).length, [achievements]);
	const openProgressionHub = (tab) => {
		if (onOpenLevelVIP) onOpenLevelVIP(tab);
		else onOpenVIP();
	};
	const handleCopyId = () => {
		if (navigator.clipboard) {
			navigator.clipboard.writeText(activeUser.displayId);
			setCopiedId(true);
			showToast(`Lenzo ID ${activeUser.displayId} copied`);
			setTimeout(() => setCopiedId(false), 1800);
		}
	};
	const handleQuickImageUpload = async (e, kind) => {
		const file = e.target.files?.[0];
		e.target.value = "";
		if (!file || !isOwner) return;
		if (file.size > 5242880) {
			showToast("Image must be 5MB or smaller.");
			return;
		}
		if (!file.type.startsWith("image/")) {
			showToast("Please select a PNG, JPG, or WEBP image.");
			return;
		}
		setUploadingMedia({
			type: kind,
			progress: 15
		});
		try {
			const uploadedUrl = await uploadUserImage(file, kind === "cover" ? "covers" : "avatars", (pct) => setUploadingMedia({
				type: kind,
				progress: Math.max(15, pct)
			}));
			await onUpdateProfile(await profileService.updateProfile(currentUser.id, kind === "cover" ? { coverImage: uploadedUrl } : { avatar: uploadedUrl }));
			showToast(kind === "cover" ? "Cover photo saved permanently" : "Profile picture saved permanently");
		} catch (err) {
			showToast(err?.message || "Upload failed. Please try again.");
		} finally {
			setUploadingMedia(null);
		}
	};
	const handleToggleFollow = async () => {
		if (isOwner) return;
		if (isInteractionBlocked) {
			showToast(isTargetBlockedByMe ? `Unblock ${activeUser.name} first to follow them.` : "You cannot interact with this profile.");
			return;
		}
		try {
			const res = await profileService.toggleFollow(activeUser.id, currentUser.id);
			setIsFollowingTarget(res.isFollowing);
			setFollowersCount((prev) => res.targetFollowersCount > 0 ? res.targetFollowersCount : Math.max(0, prev + (res.isFollowing ? 1 : -1)));
			showToast(res.isFollowing ? `Following ${activeUser.name}` : `Unfollowed ${activeUser.name}`);
		} catch (err) {
			showToast(err?.message || "Could not update follow status.");
		}
	};
	const handleConfirmBlockTarget = async () => {
		if (isOwner || isBlockBusy) return;
		if (isActiveUserProtectedVisibly) {
			setShowBlockConfirmModal(false);
			showToast("Official Moderators and Official IDs cannot be blocked.");
			return;
		}
		setIsBlockBusy(true);
		try {
			const result = onBlockUser ? await onBlockUser(activeUser) : await blockUser({
				blockerId: currentUser.id,
				targetUser: activeUser
			});
			if (result && result.success === false) {
				setShowBlockConfirmModal(false);
				showToast(result.error || "This account is protected and cannot be blocked.");
				return;
			}
			setIsFollowingTarget(false);
			setShowBlockConfirmModal(false);
			showToast(`${activeUser.name} has been blocked. They can no longer join your streams, rooms, or message you.`);
		} catch {
			showToast("Could not block user right now.");
		} finally {
			setIsBlockBusy(false);
		}
	};
	const handleUnblockTarget = async (targetId, targetName) => {
		if (isBlockBusy) return;
		setIsBlockBusy(true);
		try {
			if (onUnblockUser) await onUnblockUser(targetId, targetName);
			else await unblockUser({
				blockerId: currentUser.id,
				targetUserId: targetId
			});
			showToast(`${targetName} has been unblocked.`);
		} catch {
			showToast("Could not unblock user right now.");
		} finally {
			setIsBlockBusy(false);
		}
	};
	const handleToggleEquipBadge = async (badgeId) => {
		if (!isOwner) return;
		const current = new Set(currentUser.equippedBadges || []);
		if (current.has(badgeId)) current.delete(badgeId);
		else {
			if (current.size >= 3) {
				showToast("Max 3 achievement badges equipped. Unequip one first.");
				return;
			}
			current.add(badgeId);
		}
		const nextBadges = Array.from(current).slice(0, 3);
		await equipAchievementBadges(currentUser.id, nextBadges).catch(() => {});
		onUpdateProfile(await profileService.updateProfile(currentUser.id, { equippedBadges: nextBadges }));
		showToast(current.has(badgeId) ? "Achievement badge equipped to profile" : "Badge unequipped");
	};
	const handleDeleteVideo = async (videoId) => {
		if (!isOwner) return;
		await profileService.deleteUserVideo(videoId, currentUser.id);
		setPublicVideos((prev) => prev.filter((v) => v.id !== videoId));
		setPrivateVideos((prev) => prev.filter((v) => v.id !== videoId));
		setSavedVideos((prev) => prev.filter((v) => v.id !== videoId));
		setPostsList((prev) => prev.filter((v) => v.id !== videoId));
		setLikedVideos((prev) => prev.filter((v) => v.id !== videoId));
		if (onDeleteVideo) onDeleteVideo(videoId);
		if (playingVideo?.id === videoId) setPlayingVideo(null);
		setVideoToDelete(null);
		showToast("Content removed from profile");
	};
	const handleToggleVideoPrivacy = async (video) => {
		if (!isOwner) return;
		const nextPrivacy = video.privacy === "private" || video.isPrivate === true ? "public" : "private";
		await profileService.toggleVideoPrivacy(video.id, currentUser.id, nextPrivacy);
		setPlayingVideo({
			...video,
			privacy: nextPrivacy,
			isPrivate: nextPrivacy === "private"
		});
		await loadProfileData();
		showToast(nextPrivacy === "private" ? "Moved to Private tab" : "Published to Public tab");
	};
	const handleToggleLikeInPlayer = async (video) => {
		const res = await profileService.toggleLikeVideo(video.id, currentUser.id);
		setPlayingVideo({
			...video,
			isLiked: res.isLiked,
			likesCount: res.newCount
		});
		await loadProfileData();
		showToast(res.isLiked ? "Added to Liked" : "Removed like");
	};
	const handleToggleSaveInPlayer = async (video) => {
		const isNowSaved = await profileService.toggleSaveVideo(video.id, currentUser.id);
		setPlayingVideo({
			...video,
			isSaved: isNowSaved
		});
		await loadProfileData();
		showToast(isNowSaved ? "Saved to bookmarks" : "Removed from Saved");
	};
	const getTabItems = () => {
		switch (activeTab) {
			case "public": return publicVideos;
			case "private": return isOwner ? privateVideos : [];
			case "saved": return isOwner ? savedVideos : [];
			case "posts": return postsList;
			case "liked": return likedVideos;
			default: return publicVideos;
		}
	};
	const currentTabItems = getTabItems();
	const displayAge = activeUser.showAge !== false ? calculateAgeFromBirthday(activeUser.birthday) : null;
	const displayGender = activeUser.showGender !== false && activeUser.gender && activeUser.gender !== "unspecified" ? activeUser.gender.charAt(0).toUpperCase() + activeUser.gender.slice(1) : null;
	const showOnline = activeUser.showOnlineStatus !== false;
	const isOnlineNow = isOwner ? true : activeUser.isOnline ?? true;
	const hasAgency = Boolean(activeUser.agencyId && activeUser.agencyStatus === "active");
	const vipTier = Math.max(fullProgression.highestUnlockedVipTier, activeUser.vipLevel || 0);
	const superVipTier = Math.max(fullProgression.highestUnlockedSuperVipTier, activeUser.superVipLevel || 0);
	const isVipMember = Boolean(activeUser.isVIP || vipTier > 0);
	const nextVipDef = VIP_FRAME_DEFINITIONS.find((v) => v.unlockLevel > fullProgression.currentLevel);
	const nextSuperVipDef = SUPER_VIP_TIER_DEFINITIONS.find((sv) => sv.unlockLevel > fullProgression.currentLevel);
	const openStatsModal = (tab) => {
		setFollowersModalTab(tab);
		setIsFollowersModalOpen(true);
	};
	const openAgencyCenter = (mode) => {
		setAgencyModalMode(mode);
		setIsAgencyModalOpen(true);
	};
	const formatCompact = (n) => {
		if (n >= 1e6) return `${(n / 1e6).toFixed(1)}M`;
		if (n >= 1e3) return `${(n / 1e3).toFixed(1)}K`;
		return n.toLocaleString();
	};
	const isVideoSource = (url) => {
		if (!url) return false;
		const lower = url.toLowerCase();
		return isFirestoreChunkedVideoUrl(url) || lower.startsWith("blob:") || lower.startsWith("data:video/") || /\.(mp4|webm|mov|m4v|ogv|ogg|3gp|mkv|m3u8)(\?|$)/i.test(lower) || lower.includes("/api/reels/media/") && !/\.(jpg|jpeg|png|webp|gif)(\?|$)/i.test(lower) || lower.includes("firebasestorage") && !/\.(jpg|jpeg|png|webp|gif)(\?|$)/i.test(lower) || lower.includes("/videos%2f");
	};
	const emptyStateCopy = {
		public: {
			title: "No public videos yet",
			subtitle: isOwner ? "Upload moments from the + tab to showcase your talent!" : `${activeUser.name} has not published public videos yet.`,
			showUploadCta: isOwner
		},
		private: {
			title: "No private videos yet",
			subtitle: "Videos marked Private stay visible only to you and never appear on public feeds.",
			showUploadCta: isOwner
		},
		saved: {
			title: "No saved moments yet",
			subtitle: "Tap Save on any video or moment to keep it handy in your personal collection.",
			showUploadCta: false
		},
		posts: {
			title: "No uploaded posts yet",
			subtitle: isOwner ? "Share your highlights, song clips, and party room moments from the + tab." : `${activeUser.name} has not shared any posts yet.`,
			showUploadCta: isOwner
		},
		liked: {
			title: "No liked content yet",
			subtitle: "Videos and moments you like across Lenzo Party will appear here.",
			showUploadCta: false
		}
	};
	if (!isOwner && isCurrentUserBlockedByTarget) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "w-full min-h-dvh-screen bg-[#090611] text-white font-sans flex flex-col",
		style: { paddingBottom: "calc(7.5rem + var(--safe-bottom, 0px))" },
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "sticky top-0 z-20 flex items-center gap-3 px-4 py-3.5 bg-[#090611]/90 backdrop-blur-md border-b border-white/[0.06]",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: () => {
					if (onBack) onBack();
					else onNavigate("home");
				},
				className: "w-9 h-9 rounded-full bg-white/10 hover:bg-white/15 flex items-center justify-center text-white transition-colors",
				"aria-label": "Back",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "w-4 h-4" })
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-sm font-bold text-white",
				children: "Account Unavailable"
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex-1 flex flex-col items-center justify-center px-6 text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "w-16 h-16 rounded-2xl bg-rose-500/15 border border-rose-500/35 flex items-center justify-center mb-4",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ban, { className: "w-8 h-8 text-rose-400" })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-lg font-extrabold text-white mb-2",
					children: "Account Unavailable"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-[#B9AECF] max-w-xs leading-relaxed mb-6",
					children: "You cannot view this user's ID, profile, videos, or interact with them."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => {
						if (onBack) onBack();
						else onNavigate("home");
					},
					className: "px-6 py-2.5 rounded-xl bg-gradient-to-r from-[#8B20FF] to-[#F328D5] text-white text-xs font-bold shadow-lg active:scale-95 transition-transform",
					children: "Return to Home"
				})
			]
		})]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "w-full min-h-dvh-screen bg-[#090611] text-white sm:pb-16 font-sans",
		style: { paddingBottom: "calc(7.5rem + var(--safe-bottom, 0px))" },
		children: [
			isOwner && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				ref: quickAvatarInputRef,
				type: "file",
				accept: "image/*",
				className: "hidden",
				onChange: (e) => handleQuickImageUpload(e, "avatar")
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				ref: quickCoverInputRef,
				type: "file",
				accept: "image/*",
				className: "hidden",
				onChange: (e) => handleQuickImageUpload(e, "cover")
			})] }),
			toastMessage && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed safe-top-offset-16 left-1/2 -translate-x-1/2 z-50 px-5 py-2.5 rounded-full bg-[#241145] border border-[#FA26A0]/50 text-white text-xs font-bold shadow-2xl shadow-[#8B20FF]/30 pointer-events-none max-w-[90vw] text-center",
				children: toastMessage
			}),
			isOwner && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditProfileModal, {
				isOpen: isEditModalOpen,
				onClose: () => setIsEditModalOpen(false),
				currentUser,
				onSaveProfile: async (updated) => {
					await onUpdateProfile(await profileService.updateProfile(currentUser.id, updated));
					showToast("Profile saved permanently");
				}
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShareProfileModal, {
				isOpen: isShareModalOpen,
				onClose: () => setIsShareModalOpen(false),
				user: activeUser,
				currentUser,
				conversations,
				onSendInApp: (target) => {
					if (onSendMessage) onSendMessage(target);
				}
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FollowersListModal, {
				isOpen: isFollowersModalOpen,
				onClose: () => setIsFollowersModalOpen(false),
				userId: activeUser.id,
				initialTab: followersModalTab,
				currentUser,
				userPublishedVideos: postsList,
				totalLikesCount,
				onSelectUser: (u) => {
					if (onSelectUser) onSelectUser(u);
				},
				onSelectVideo: (vid) => setPlayingVideo(vid),
				onFollowChange: () => loadProfileData()
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BadgeVaultModal, {
				isOpen: isBadgeVaultOpen,
				onClose: () => setIsBadgeVaultOpen(false),
				achievementBadges,
				isOwner,
				onToggleEquipBadge: handleToggleEquipBadge
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AchievementsModal, {
				isOpen: isAchievementsOpen,
				onClose: () => setIsAchievementsOpen(false),
				achievements
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AgencyCenterModal, {
				isOpen: isAgencyModalOpen,
				onClose: () => setIsAgencyModalOpen(false),
				currentUser,
				initialMode: agencyModalMode,
				onSendMessage,
				onProfileUpdated: (updated) => {
					onUpdateProfile(updated);
					showToast(updated.agencyName ? `Agency synced: ${updated.agencyName}` : "Agency membership updated");
				}
			}),
			isOwner && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BlockedUsersModal, {
				isOpen: isBlockedUsersModalOpen,
				onClose: () => setIsBlockedUsersModalOpen(false),
				blockedUsers,
				onUnblock: (uid, uname) => handleUnblockTarget(uid, uname)
			}),
			!isOwner && showBlockConfirmModal && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm",
				onClick: () => !isBlockBusy && setShowBlockConfirmModal(false),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "w-full max-w-xs bg-[#140B24] border border-rose-500/35 rounded-3xl p-5 text-center space-y-3.5 shadow-2xl",
					onClick: (e) => e.stopPropagation(),
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "w-12 h-12 rounded-2xl bg-rose-500/15 border border-rose-500/35 text-rose-400 flex items-center justify-center mx-auto",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ban, { className: "w-5 h-5" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h4", {
							className: "text-base font-extrabold text-white",
							children: [
								"Block ",
								activeUser.name,
								"?"
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-[#C4B8DE] leading-relaxed",
							children: "They will be immediately removed and prevented from joining your live streams, entering your party rooms, commenting, gifting, or sending you direct messages."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex gap-2 pt-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								disabled: isBlockBusy,
								onClick: () => setShowBlockConfirmModal(false),
								className: "flex-1 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-white text-xs font-bold disabled:opacity-50",
								children: "Cancel"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								disabled: isBlockBusy,
								onClick: () => void handleConfirmBlockTarget(),
								className: "flex-1 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-extrabold disabled:opacity-50",
								children: isBlockBusy ? "Blocking..." : "Block User"
							})]
						})
					]
				})
			}),
			videoToDelete && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm",
				onClick: () => setVideoToDelete(null),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "w-full max-w-xs bg-[#140B24] border border-white/10 rounded-3xl p-5 text-center space-y-3 shadow-2xl",
					onClick: (e) => e.stopPropagation(),
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "w-12 h-12 rounded-2xl bg-rose-500/15 text-rose-400 flex items-center justify-center mx-auto",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-5 h-5" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
							className: "text-sm font-bold text-white",
							children: "Delete this moment?"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-[#B9AECF]",
							children: "This permanently deletes the item from your profile."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex gap-2 pt-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: () => setVideoToDelete(null),
								className: "flex-1 py-2.5 rounded-xl bg-white/10 text-white text-xs font-bold",
								children: "Cancel"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: () => handleDeleteVideo(videoToDelete),
								className: "flex-1 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold",
								children: "Delete"
							})]
						})
					]
				})
			}),
			playingVideo && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/90 backdrop-blur-md",
				onClick: () => setPlayingVideo(null),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative w-full max-w-sm bg-[#140B24] border border-white/15 rounded-3xl overflow-hidden shadow-2xl flex flex-col",
					onClick: (e) => e.stopPropagation(),
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "absolute top-3 left-3 right-3 z-20 flex items-center justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[11px] font-bold text-white px-3 py-1 rounded-full bg-black/65 backdrop-blur-md border border-white/10 flex items-center gap-1.5",
								children: playingVideo.privacy === "private" || playingVideo.isPrivate ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "w-3 h-3 text-[#FFC84A]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[#FFC84A]",
									children: "Private"
								})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Public · ", playingVideo.createdAt] })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-1.5",
								children: [isOwner && playingVideo.creator?.id === currentUser.id && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									onClick: () => handleToggleVideoPrivacy(playingVideo),
									className: "px-2.5 h-8 rounded-full bg-black/65 hover:bg-black/85 border border-white/15 text-white text-[11px] font-bold flex items-center gap-1",
									title: "Toggle Public / Private",
									children: playingVideo.privacy === "private" || playingVideo.isPrivate ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LockOpen, { className: "w-3 h-3 text-emerald-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Make Public" })] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "w-3 h-3 text-[#FFC84A]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Private" })] })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									onClick: () => setVideoToDelete(playingVideo.id),
									className: "w-8 h-8 rounded-full bg-rose-600/85 hover:bg-rose-600 flex items-center justify-center text-white",
									title: "Delete",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-4 h-4" })
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									onClick: () => setPlayingVideo(null),
									className: "w-8 h-8 rounded-full bg-black/65 hover:bg-black/85 flex items-center justify-center text-white",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "relative aspect-[9/14] w-full bg-black flex items-center justify-center overflow-hidden",
							children: isVideoSource(playingVideo.videoUrl) ? resolvedPlayingVideoUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("video", {
								src: resolvedPlayingVideoUrl,
								poster: playingVideo.thumbnailUrl && !isFirestoreChunkedVideoUrl(playingVideo.thumbnailUrl) ? playingVideo.thumbnailUrl : void 0,
								controls: true,
								autoPlay: true,
								playsInline: true,
								className: "w-full h-full object-cover"
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-col items-center gap-2 text-xs text-[#B9AECF]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-8 h-8 border-2 border-[#FA26A0] border-t-transparent rounded-full animate-spin" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Loading video..." })]
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: playingVideo.thumbnailUrl || playingVideo.videoUrl,
								alt: playingVideo.description,
								className: "w-full h-full object-cover"
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-4 bg-[#140B24] space-y-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-white leading-relaxed font-medium",
								children: playingVideo.description || "Lenzo Party Moment"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between pt-2 border-t border-white/10 text-xs",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										onClick: () => handleToggleLikeInPlayer(playingVideo),
										className: `flex items-center gap-1.5 font-bold ${playingVideo.isLiked ? "text-[#FA26A0]" : "text-white/80 hover:text-white"}`,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, { className: `w-4 h-4 ${playingVideo.isLiked ? "fill-current" : ""}` }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "tabular-nums",
											children: (playingVideo.likesCount || 0).toLocaleString()
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										onClick: () => handleToggleSaveInPlayer(playingVideo),
										className: `flex items-center gap-1.5 font-bold ${playingVideo.isSaved ? "text-[#FFC84A]" : "text-white/80 hover:text-white"}`,
										children: [playingVideo.isSaved ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookmarkCheck, { className: "w-4 h-4 fill-current" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bookmark, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: playingVideo.isSaved ? "Saved" : "Save" })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "flex items-center gap-1.5 text-[#B9AECF] tabular-nums",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageSquare, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: (playingVideo.commentsCount || 0).toLocaleString() })]
									})
								]
							})]
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "max-w-5xl mx-auto",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "relative",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative h-44 sm:h-56 w-full overflow-hidden sm:rounded-b-3xl bg-gradient-to-br from-[#2B1055] via-[#4C1784] to-[#170929] border-b border-white/[0.08]",
							children: [
								activeUser.coverImage ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: activeUser.coverImage,
									alt: `${activeUser.name} cover`,
									className: "w-full h-full object-cover"
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "absolute inset-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute -top-24 -right-24 w-80 h-80 rounded-full bg-[#FA26A0]/20 blur-3xl" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute -bottom-24 -left-16 w-72 h-72 rounded-full bg-[#8B20FF]/25 blur-3xl" })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-t from-[#090611] via-[#090611]/35 to-black/35" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "absolute safe-top-offset-3 left-3 right-3 z-20 flex items-center justify-between gap-1.5 sm:gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "flex items-center gap-1.5 min-w-0",
										children: !isOwner && onBack ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											onClick: onBack,
											"aria-label": "Go Back",
											className: "w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-black/45 hover:bg-black/65 backdrop-blur-md border border-white/15 flex items-center justify-center text-white active:scale-95 transition-transform shrink-0",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "w-4 h-4" })
										}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "px-2.5 sm:px-3 py-1.5 rounded-full bg-black/40 backdrop-blur-md border border-white/10 text-[10px] sm:text-xs font-extrabold tracking-wide text-white truncate",
											children: "LENZO"
										})
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-1.5 sm:gap-2 shrink-0",
										children: [
											isOwner && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												onClick: () => quickCoverInputRef.current?.click(),
												className: "h-9 sm:h-10 px-2.5 sm:px-3.5 rounded-full bg-black/50 hover:bg-black/70 backdrop-blur-md border border-white/15 text-white text-[11px] sm:text-xs font-bold flex items-center gap-1.5 active:scale-95 transition-all shrink-0",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Image, { className: "w-3.5 h-3.5 text-[#FA26A0] shrink-0" }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "hidden sm:inline",
														children: "Change Cover"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "sm:hidden",
														children: "Cover"
													})
												]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												onClick: () => setIsShareModalOpen(true),
												"aria-label": "Share Profile",
												className: "w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-black/50 hover:bg-black/70 backdrop-blur-md border border-white/15 flex items-center justify-center text-white active:scale-95 transition-all shrink-0",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Share2, { className: "w-4 h-4" })
											}),
											isOwner && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												onClick: () => setIsBlockedUsersModalOpen(true),
												"aria-label": "Blocked Users",
												title: "Manage Blocked Users",
												className: "relative w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-black/50 hover:bg-rose-500/25 backdrop-blur-md border border-white/15 hover:border-rose-400/45 flex items-center justify-center text-white active:scale-95 transition-all shrink-0",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ban, { className: "w-4 h-4 text-rose-300" }), blockedUsers.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "absolute -top-0.5 -right-0.5 min-w-[17px] h-[17px] px-1 rounded-full bg-rose-600 text-[9px] font-black text-white flex items-center justify-center border border-[#090611]",
													children: blockedUsers.length > 99 ? "99+" : blockedUsers.length
												})]
											}),
											isOwner && onOpenAccountSwitcher && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												onClick: onOpenAccountSwitcher,
												"aria-label": "Switch Account",
												title: "Switch Account",
												className: "w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-black/50 hover:bg-[#fe2c55]/30 backdrop-blur-md border border-white/15 hover:border-[#fe2c55]/50 flex items-center justify-center text-white active:scale-95 transition-all shrink-0",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRightLeft, { className: "w-4 h-4 text-[#25f4ee]" })
											}),
											canOpenAdminPanel && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: onOpenAdminPanel,
												"aria-label": "Open Super Admin Panel",
												title: "Super Admin Panel",
												className: "h-9 sm:h-10 px-2.5 sm:px-3 rounded-full bg-gradient-to-r from-[#FFC84A] to-[#F59E0B] text-[#090611] border border-amber-300/60 shadow-md shadow-amber-500/30 flex items-center gap-1.5 text-xs font-black active:scale-95 transition-all shrink-0",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Admin" })]
											}),
											isOwner && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												onClick: () => onNavigate("settings"),
												"aria-label": "Settings",
												className: "w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-black/50 hover:bg-black/70 backdrop-blur-md border border-white/15 flex items-center justify-center text-white active:scale-95 transition-all shrink-0",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Settings, { className: "w-4 h-4" })
											})
										]
									})]
								}),
								uploadingMedia?.type === "cover" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "absolute inset-0 z-30 bg-black/70 backdrop-blur-sm flex flex-col items-center justify-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "w-44 h-2 rounded-full bg-white/15 overflow-hidden",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "h-full bg-gradient-to-r from-[#8B20FF] to-[#FA26A0] transition-all",
											style: { width: `${uploadingMedia.progress}%` }
										})
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-xs font-bold text-white tabular-nums",
										children: [
											"Uploading cover (",
											uploadingMedia.progress,
											"%)"
										]
									})]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "px-4 sm:px-6 -mt-12 sm:-mt-14 relative z-20 flex items-end justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "relative shrink-0",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "rounded-full p-1 bg-[#090611]",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AvatarWithFrame, {
											src: activeUser.avatar,
											name: activeUser.name,
											level: fullProgression.currentLevel,
											vipLevel: fullProgression.equippedVipFrame,
											superVipLevel: fullProgression.equippedSuperVipFrame,
											activeFrameType: fullProgression.activeFrameType,
											isVIP: isVipMember,
											size: "xl",
											showFrame: true,
											showVipBadge: false,
											onClick: () => {
												if (isOwner) quickAvatarInputRef.current?.click();
											}
										})
									}),
									showOnline && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										title: isOnlineNow ? "Online" : "Offline",
										className: `absolute top-2 right-2 w-3.5 h-3.5 rounded-full ring-2 ring-[#090611] ${isOnlineNow ? "bg-emerald-400" : "bg-slate-500"}`
									}),
									isOwner && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										onClick: () => quickAvatarInputRef.current?.click(),
										"aria-label": "Change Profile Picture",
										className: "absolute bottom-0 right-0 w-9 h-9 rounded-full bg-gradient-to-tr from-[#8B20FF] to-[#FA26A0] text-white flex items-center justify-center shadow-lg ring-2 ring-[#090611] hover:scale-105 active:scale-95 transition-transform",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Camera, { className: "w-4 h-4" })
									}),
									uploadingMedia?.type === "avatar" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "absolute inset-0 rounded-full bg-black/75 flex items-center justify-center",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-xs font-mono font-bold text-white tabular-nums",
											children: [uploadingMedia.progress, "%"]
										})
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex items-center gap-2 pb-1 flex-wrap justify-end",
								children: isOwner ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [canOpenAdminPanel && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: onOpenAdminPanel,
									className: "h-10 px-3.5 rounded-xl bg-gradient-to-r from-[#FFC84A] to-[#F59E0B] hover:opacity-95 text-[#090611] text-xs font-black flex items-center gap-1.5 shadow-lg shadow-amber-500/25 whitespace-nowrap active:scale-95 transition-all",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Super Admin" })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									onClick: () => setIsEditModalOpen(true),
									className: "h-10 px-4 rounded-xl bg-gradient-to-r from-[#8B20FF] to-[#FA26A0] hover:opacity-95 text-white text-xs font-extrabold flex items-center gap-1.5 shadow-lg shadow-[#8B20FF]/25 whitespace-nowrap active:scale-95 transition-all",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PenLine, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Edit Profile" })]
								})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
									!isInteractionBlocked && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										onClick: handleToggleFollow,
										className: `h-10 px-4 rounded-xl text-xs font-extrabold flex items-center gap-1.5 active:scale-95 transition-all ${isFollowingTarget ? "bg-white/12 hover:bg-white/20 text-white border border-white/15" : "bg-gradient-to-r from-[#8B20FF] to-[#FA26A0] text-white shadow-lg shadow-[#8B20FF]/25"}`,
										children: isFollowingTarget ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserCheck, { className: "w-4 h-4 text-emerald-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Following" })] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserPlus, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Follow" })] })
									}),
									onSendMessage && !isInteractionBlocked && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										onClick: () => onSendMessage(activeUser),
										"aria-label": "Message",
										className: "h-10 w-10 rounded-xl bg-[#1B1030] hover:bg-[#271645] border border-white/10 flex items-center justify-center text-[#06B6D4]",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "w-4 h-4" })
									}),
									onSendGift && !isInteractionBlocked && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										onClick: () => onSendGift(activeUser),
										"aria-label": "Send Gift",
										className: "h-10 w-10 rounded-xl bg-[#1B1030] hover:bg-[#271645] border border-white/10 flex items-center justify-center text-[#FA26A0]",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gift, { className: "w-4 h-4" })
									}),
									isTargetBlockedByMe ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										disabled: isBlockBusy,
										onClick: () => void handleUnblockTarget(activeUser.id, activeUser.name),
										className: "h-10 px-3.5 rounded-xl bg-rose-500/20 hover:bg-emerald-500/20 border border-rose-400/50 hover:border-emerald-400/50 text-rose-200 hover:text-emerald-200 text-xs font-extrabold flex items-center gap-1.5 active:scale-95 transition-all disabled:opacity-50",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LockOpen, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isBlockBusy ? "Updating..." : "Unblock" })]
									}) : !isActiveUserProtectedVisibly ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => setShowBlockConfirmModal(true),
										"aria-label": "Block User",
										title: `Block ${activeUser.name}`,
										className: "h-10 px-3 rounded-xl bg-[#1B1030] hover:bg-rose-600/25 border border-white/10 hover:border-rose-400/50 text-rose-300 text-xs font-bold flex items-center gap-1.5 active:scale-95 transition-all",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ban, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Block" })]
									}) : null
								] })
							})]
						}),
						!isOwner && isInteractionBlocked && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "px-4 sm:px-6 mt-3",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-2xl bg-rose-950/50 border border-rose-500/40 px-4 py-3 flex items-center justify-between gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2.5 min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, { className: "w-4 h-4 text-rose-400 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-rose-100 leading-snug",
										children: isTargetBlockedByMe ? `You have blocked ${activeUser.name}. They cannot interact with your streams, party rooms, or messages.` : `You cannot follow, message, or interact with ${activeUser.name}.`
									})]
								}), isTargetBlockedByMe && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									disabled: isBlockBusy,
									onClick: () => void handleUnblockTarget(activeUser.id, activeUser.name),
									className: "px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-[11px] font-bold shrink-0",
									children: "Unblock"
								})]
							})
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "px-4 sm:px-6 pt-4 grid grid-cols-1 lg:grid-cols-12 gap-5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "lg:col-span-5 space-y-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "p-4 sm:p-5 rounded-3xl bg-[#140B24] border border-white/[0.08] flex flex-col gap-3.5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid grid-cols-[minmax(0,1fr)_auto] items-start sm:items-center gap-x-3 sm:gap-x-4 gap-y-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "min-w-0 flex flex-col gap-2.5",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex flex-wrap items-center gap-x-2 gap-y-1.5 min-w-0",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
															className: "text-xl sm:text-2xl font-black text-white tracking-tight leading-tight truncate max-w-full",
															children: activeUser.name
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StaffRoleTag, {
															userId: activeUser.id,
															badge: activeUser.publicStaffBadge,
															size: "md"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)(VerifiedNameTag, {
															user: activeUser,
															level: fullProgression.currentLevel,
															vipLevel: vipTier,
															superVipLevel: superVipTier,
															showUnverifiedHint: isOwner
														})
													]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex flex-wrap items-center gap-x-2 gap-y-1.5 text-xs",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "text-[#FA26A0] font-mono font-bold truncate max-w-[165px]",
															children: activeUser.username || `@${activeUser.displayId.toLowerCase()}`
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "text-white/25 select-none",
															children: "·"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
															type: "button",
															onClick: handleCopyId,
															className: "inline-flex items-center gap-1.5 h-6 px-2.5 rounded-lg bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.08] text-[#D7CEEB] font-mono text-[11px] transition-colors",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["ID: ", activeUser.displayId] }), copiedId ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-3 h-3 text-emerald-400 shrink-0" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "w-3 h-3 text-[#B9AECF] shrink-0" })]
														})
													]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex flex-wrap items-center gap-2",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LevelBadge, {
															level: fullProgression.currentLevel,
															size: "profile",
															progressPercent: fullProgression.percentage,
															onClick: () => openProgressionHub("roadmap")
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)(VipTierBadge, {
															tier: vipTier,
															size: "md",
															onClick: () => openProgressionHub("vip")
														}),
														superVipTier > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SuperVipTierBadge, {
															tier: superVipTier,
															size: "md",
															onClick: () => openProgressionHub("super_vip")
														})
													]
												})
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => openProgressionHub("roadmap"),
											"aria-label": `Level ${fullProgression.currentLevel} Emblem — Tap to view all levels 0 to 100`,
											className: "group shrink-0 self-start sm:self-center flex flex-col items-center justify-center px-2.5 py-2 rounded-2xl bg-white/[0.03] hover:bg-white/[0.06] border border-white/[0.07] transition-all duration-200 hover:scale-[1.03] active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FA26A0]",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LevelEmblemBadge, {
												level: fullProgression.currentLevel,
												size: "hero"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "mt-1.5 text-[10px] font-black tracking-wider uppercase text-[#E9D5FF] group-hover:text-[#FFC84A] transition-colors whitespace-nowrap tabular-nums",
												children: [
													"LV.",
													fullProgression.currentLevel,
													" · ",
													fullProgression.currentTierName
												]
											})]
										})]
									}),
									equippedBadges.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "flex flex-wrap items-center gap-2",
										children: equippedBadges.map((b) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => setIsBadgeVaultOpen(true),
											className: "inline-flex items-center gap-1.5 h-7 px-2.5 rounded-lg bg-[#1D0F38] hover:bg-[#29154E] border border-white/10 text-[10px] font-bold text-white transition-colors",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AchievementBadgeEmblem, {
												shape: b.shape,
												iconKey: b.iconKey,
												accentFrom: b.accentFrom,
												accentTo: b.accentTo,
												borderHex: b.borderHex,
												isEarned: true,
												size: "xs"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: b.name })]
										}, b.id))
									}),
									(activeUser.country || displayGender || displayAge !== null || showOnline || activeUser.crewBadge) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap items-center gap-2 pt-2.5 border-t border-white/[0.06] text-[11px] text-[#D7CEEB]",
										children: [
											activeUser.country && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "inline-flex items-center gap-1.5 h-7 px-2.5 rounded-lg bg-white/[0.05] border border-white/[0.07]",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "leading-none",
													children: getCountryFlag(activeUser.country)
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "font-medium leading-none",
													children: activeUser.country
												})]
											}),
											(displayGender || displayAge !== null) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "inline-flex items-center gap-1.5 h-7 px-2.5 rounded-lg bg-white/[0.05] border border-white/[0.07]",
												children: [
													displayGender && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "leading-none",
														children: displayGender
													}),
													displayGender && displayAge !== null && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-white/30 leading-none",
														children: "·"
													}),
													displayAge !== null && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "tabular-nums leading-none",
														children: [displayAge, " yrs"]
													})
												]
											}),
											showOnline && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "inline-flex items-center gap-1.5 h-7 px-2.5 rounded-lg bg-white/[0.05] border border-white/[0.07]",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `w-2 h-2 rounded-full shrink-0 ${isOnlineNow ? "bg-emerald-400 shadow-[0_0_6px_rgba(52,211,153,0.75)]" : "bg-slate-400"}` }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "font-medium leading-none",
													children: isOnlineNow ? "Online" : "Offline"
												})]
											}),
											activeUser.crewBadge && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "inline-flex items-center gap-1.5 h-7 px-2.5 rounded-lg bg-[#8B20FF]/20 border border-[#8B20FF]/40 text-[#E9D5FF] font-bold",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "w-3.5 h-3.5 text-[#C084FC] shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "leading-none",
													children: activeUser.crewBadge
												})]
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-[#D7CEEB] leading-relaxed pt-2 border-t border-white/[0.07]",
										children: activeUser.bio ? activeUser.bio : isOwner ? "No bio yet. Tap Edit Profile to introduce yourself to your audience." : "Member of Lenzo Party Live."
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid grid-cols-3 rounded-2xl bg-[#0E071B] border border-white/[0.07] divide-x divide-white/[0.08]",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												onClick: () => openStatsModal("following"),
												className: "py-3 px-2 flex flex-col items-center hover:bg-white/[0.04] rounded-l-2xl transition-colors",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-base sm:text-lg font-black text-white font-mono tabular-nums",
													children: formatCompact(followingCount)
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-[11px] font-semibold text-[#B9AECF]",
													children: "Following"
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												onClick: () => openStatsModal("followers"),
												className: "py-3 px-2 flex flex-col items-center hover:bg-white/[0.04] transition-colors",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-base sm:text-lg font-black text-white font-mono tabular-nums",
													children: formatCompact(followersCount)
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-[11px] font-semibold text-[#B9AECF]",
													children: "Followers"
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												onClick: () => openStatsModal("likes"),
												className: "py-3 px-2 flex flex-col items-center hover:bg-white/[0.04] rounded-r-2xl transition-colors",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-base sm:text-lg font-black text-[#FFC84A] font-mono tabular-nums",
													children: formatCompact(totalLikesCount)
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-[11px] font-semibold text-[#B9AECF]",
													children: "Likes"
												})]
											})
										]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										onClick: () => openProgressionHub("roadmap"),
										className: "p-4 rounded-3xl bg-gradient-to-br from-[#1E0F3A] via-[#140B24] to-[#110820] border border-white/12 hover:border-[#FA26A0]/50 transition-all cursor-pointer space-y-3 group",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-2.5 min-w-0",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LevelEmblemBadge, {
													level: fullProgression.currentLevel,
													size: "sm",
													className: "shrink-0"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "min-w-0",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
														className: "text-sm font-black text-white truncate",
														children: [
															fullProgression.currentTierName,
															" Tier · Lv.",
															fullProgression.currentLevel,
															"/100"
														]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "text-[11px] text-[#B9AECF] truncate font-mono tabular-nums",
														children: fullProgression.isMaxMastery ? "1.33B Coin Legend Mastery Complete" : `Need ${fullProgression.remainingCoinsNeeded.toLocaleString()} coins for Lv.${Math.min(100, fullProgression.currentLevel + 1)}`
													})]
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-1.5 shrink-0",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "text-xs font-mono font-black text-[#FFC84A] tabular-nums",
													children: [fullProgression.percentage, "%"]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "w-4 h-4 text-[#B9AECF] group-hover:translate-x-0.5 transition-transform" })]
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "h-2 rounded-full bg-black/55 border border-white/[0.08] overflow-hidden",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "h-full rounded-full bg-gradient-to-r from-[#8B20FF] via-[#FA26A0] to-[#FFC84A] transition-all duration-500",
													style: { width: `${Math.max(4, fullProgression.percentage)}%` }
												})
											}), !fullProgression.isMaxMastery && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center justify-between text-[10px] font-mono text-[#B9AECF] tabular-nums",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Spent: ", fullProgression.totalQualifyingCoinsSpent.toLocaleString()] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "text-[#FFC84A]",
													children: [
														fullProgression.coinsInCurrentLevel.toLocaleString(),
														" / ",
														fullProgression.coinsNeededForNextLevel.toLocaleString()
													]
												})]
											})]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-3xl bg-gradient-to-br from-[#28152C] via-[#170C27] to-[#120820] border border-[#FFC84A]/30 overflow-hidden shadow-[0_10px_28px_rgba(0,0,0,0.35)]",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => openProgressionHub("vip"),
												className: "w-full p-4 hover:bg-white/[0.04] text-left transition-colors active:bg-white/[0.06] flex items-center justify-between gap-3",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center gap-3 min-w-0",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "w-10 h-10 rounded-xl bg-[#FFC84A]/15 border border-[#FFC84A]/40 text-[#FFC84A] flex items-center justify-center shrink-0",
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Crown, { className: "w-4.5 h-4.5" })
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "min-w-0",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "flex items-center gap-2",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
																className: "text-xs font-black text-white truncate",
																children: "VIP Member"
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VipTierBadge, {
																tier: vipTier,
																size: "xs"
															})]
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
															className: "text-[11px] text-[#D7CEEB] mt-0.5 truncate tabular-nums",
															children: [
																fullProgression.unlockedVipTiers.length,
																"/12 Frames ·",
																" ",
																/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																	className: "text-[#FFC84A] font-semibold",
																	children: nextVipDef ? `Next ${nextVipDef.code} (Lv.${nextVipDef.unlockLevel})` : "All 12 Unlocked"
																})
															]
														})]
													})]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "w-4 h-4 text-[#FFC84A]/80 shrink-0" })]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-px bg-white/[0.08] mx-4" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => openProgressionHub("super_vip"),
												className: "w-full p-4 hover:bg-white/[0.04] text-left transition-colors active:bg-white/[0.06] flex items-center justify-between gap-3",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center gap-3 min-w-0",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "w-10 h-10 rounded-xl bg-fuchsia-500/20 border border-fuchsia-400/45 text-fuchsia-300 flex items-center justify-center shrink-0",
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-4.5 h-4.5" })
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "min-w-0",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "flex items-center gap-2",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
																className: "text-xs font-black text-white truncate",
																children: "Super VIP"
															}), superVipTier > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SuperVipTierBadge, {
																tier: superVipTier,
																size: "xs"
															}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: "text-[10px] font-bold text-fuchsia-200 tabular-nums",
																children: "SVIP 0/6"
															})]
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
															className: "text-[11px] text-[#D7CEEB] mt-0.5 truncate tabular-nums",
															children: [
																fullProgression.unlockedSuperVipTiers.length,
																"/6 Animated ·",
																" ",
																/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																	className: "text-fuchsia-300 font-semibold",
																	children: nextSuperVipDef ? `Next ${nextSuperVipDef.code} (Lv.${nextSuperVipDef.unlockLevel})` : "Max Cosmic Gold"
																})
															]
														})]
													})]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "w-4 h-4 text-fuchsia-300/80 shrink-0" })]
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "p-4 rounded-3xl bg-[#140B24] border border-white/[0.1] space-y-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
												className: "text-xs font-extrabold uppercase tracking-wider text-[#B9AECF] flex items-center gap-1.5",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Award, { className: "w-4 h-4 text-[#FFC84A]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Achievement Badges" })]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-[11px] text-[#B9AECF] mt-0.5 tabular-nums",
												children: [
													earnedBadges.length,
													"/",
													achievementBadges.length,
													" earned · ",
													equippedBadges.length,
													"/3 equipped"
												]
											})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												onClick: () => openProgressionHub("achievements"),
												className: "px-3 py-1.5 rounded-xl bg-white/[0.07] hover:bg-white/[0.14] border border-white/10 text-white text-xs font-bold flex items-center gap-1 transition-colors",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Badge Vault" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "w-3.5 h-3.5" })]
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "grid grid-cols-4 gap-2",
											children: (equippedBadges.length > 0 ? equippedBadges : achievementBadges.slice(0, 4)).slice(0, 4).map((badge) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												onClick: () => setIsBadgeVaultOpen(true),
												className: `p-2.5 rounded-2xl border flex flex-col items-center text-center gap-1.5 transition-all ${badge.isEarned ? "bg-[#1D1036] border-white/15 hover:border-[#FA26A0]/55" : "bg-white/[0.02] border-white/[0.06] opacity-70"}`,
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AchievementBadgeEmblem, {
													shape: badge.shape,
													iconKey: badge.iconKey,
													accentFrom: badge.accentFrom,
													accentTo: badge.accentTo,
													borderHex: badge.borderHex,
													isEarned: badge.isEarned,
													size: "sm"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-[10px] font-bold text-white line-clamp-1",
													children: badge.name
												})]
											}, badge.id))
										})]
									})
								]
							}),
							!isOwner && canModeratePlatform && (canBanId || canDropBroadcast) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ModeratorActionPanel, {
								targetUser: {
									id: activeUser.id,
									name: activeUser.name,
									displayId: activeUser.displayId
								},
								currentUserId: currentUser.id,
								canBanId,
								canDropBroadcast,
								onToast: showToast
							}),
							isOwner && canModeratePlatform && onOpenModeratorHub && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: onOpenModeratorHub,
								className: "w-full p-3.5 rounded-2xl bg-gradient-to-r from-emerald-500/15 via-[#131D2E] to-cyan-500/15 border border-emerald-400/50 hover:border-emerald-300 flex items-center justify-between gap-3 text-left transition-all",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-3 min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "w-9 h-9 rounded-xl bg-emerald-500/20 text-emerald-300 flex items-center justify-center shrink-0",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "w-5 h-5" })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs font-black text-white",
											children: "Moderation Control Hub"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-[10px] text-emerald-200/80 truncate",
											children: [staffRoleLabel, " · Recent bans, 24h Live/Party unbans & active protection"]
										})]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "w-4 h-4 text-emerald-300 shrink-0" })]
							}),
							canOpenAdminPanel && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: onOpenAdminPanel,
								className: "w-full p-3.5 rounded-2xl bg-gradient-to-r from-amber-500/15 via-[#24103F] to-fuchsia-500/15 border border-[#FFC84A]/50 hover:border-[#FFC84A] flex items-center justify-between gap-3 text-left transition-all",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-3 min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "w-9 h-9 rounded-xl bg-[#FFC84A]/20 text-[#FFC84A] flex items-center justify-center shrink-0",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "w-5 h-5" })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs font-black text-white",
											children: "Lenzo Administration Panel"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[10px] text-[#C5B9DE] truncate",
											children: "Live users, Official Moderators, Official IDs, agencies, coins & VIP"
										})]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "w-4 h-4 text-[#FFC84A] shrink-0" })]
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "lg:col-span-7 space-y-5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
							className: "rounded-3xl bg-[#130921] border border-white/[0.09] px-3 py-4 sm:px-5 sm:py-5 shadow-[0_12px_32px_rgba(0,0,0,0.45)]",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-4 gap-2 sm:gap-4 items-start",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => setIsAchievementsOpen(true),
										className: "group flex flex-col items-center text-center focus:outline-none active:scale-95 transition-transform",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "relative w-14 h-14 sm:w-16 sm:h-16 rounded-2xl p-[2px] bg-gradient-to-br from-[#F43F9E] via-[#C026D3] to-[#F59E0B] shadow-[0_0_20px_rgba(236,72,153,0.42)] group-hover:shadow-[0_0_24px_rgba(245,158,11,0.55)] transition-shadow",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "w-full h-full rounded-[14px] bg-gradient-to-b from-[#2A103E] to-[#170826] flex items-center justify-center",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trophy, { className: "w-6 h-6 sm:w-7 sm:h-7 text-[#FBBF24] drop-shadow-[0_0_8px_rgba(251,191,36,0.55)]" })
												}), unlockedAchievementsCount > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													"aria-hidden": "true",
													className: "absolute -top-1 -right-1 w-3 h-3 rounded-full bg-[#F59E0B] ring-2 ring-[#130921] shadow-[0_0_8px_rgba(245,158,11,0.85)]"
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "mt-2 text-[11px] sm:text-xs font-extrabold leading-tight text-[#FBBF24]",
												children: [
													"Top",
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
													"Achievements"
												]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "mt-0.5 text-[9.5px] sm:text-[10px] text-[#9E93B8] leading-tight line-clamp-1 tabular-nums",
												children: unlockedAchievementsCount > 0 ? `${unlockedAchievementsCount}/${achievements.length} Earned` : "Milestones"
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => openAgencyCenter(hasAgency ? "center" : "join"),
										className: "group flex flex-col items-center text-center focus:outline-none active:scale-95 transition-transform",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "w-14 h-14 sm:w-16 sm:h-16 rounded-2xl border-2 border-[#3B82F6] bg-gradient-to-b from-[#132852] to-[#0C1633] shadow-[0_0_18px_rgba(59,130,246,0.4),inset_0_0_12px_rgba(59,130,246,0.18)] group-hover:shadow-[0_0_24px_rgba(59,130,246,0.6)] flex items-center justify-center transition-shadow",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Building2, { className: "w-6 h-6 sm:w-7 sm:h-7 text-[#60A5FA]" })
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "mt-2 text-[11px] sm:text-xs font-extrabold leading-tight text-white",
											children: "Agency"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: onOpenWallet,
										className: "group flex flex-col items-center text-center focus:outline-none active:scale-95 transition-transform",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "w-14 h-14 sm:w-16 sm:h-16 rounded-2xl border-2 border-[#D97706] bg-gradient-to-b from-[#36200B] to-[#1D1109] shadow-[0_0_18px_rgba(245,158,11,0.38),inset_0_0_12px_rgba(245,158,11,0.16)] group-hover:shadow-[0_0_24px_rgba(245,158,11,0.58)] flex items-center justify-center transition-shadow",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wallet, { className: "w-6 h-6 sm:w-7 sm:h-7 text-[#FBBF24]" })
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "mt-2 text-[11px] sm:text-xs font-extrabold leading-tight text-white",
											children: "Wallet"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => onNavigate("rankings"),
										className: "group flex flex-col items-center text-center focus:outline-none active:scale-95 transition-transform",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "w-14 h-14 sm:w-16 sm:h-16 rounded-2xl border-2 border-[#C026D3] bg-gradient-to-b from-[#321149] to-[#1A092B] shadow-[0_0_18px_rgba(192,38,211,0.42),inset_0_0_12px_rgba(192,38,211,0.18)] group-hover:shadow-[0_0_24px_rgba(192,38,211,0.62)] flex items-center justify-center transition-shadow",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChartColumn, { className: "w-6 h-6 sm:w-7 sm:h-7 text-[#E879F9]" })
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "mt-2 text-[11px] sm:text-xs font-extrabold leading-tight text-white",
											children: "Rankings"
										})]
									})
								]
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
							className: "rounded-3xl bg-[#140B24] border border-white/[0.08] p-4 sm:p-5 space-y-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1",
									children: [
										{
											id: "public",
											label: "Public",
											count: publicVideos.length,
											icon: Video
										},
										{
											id: "private",
											label: "Private",
											count: isOwner ? privateVideos.length : null,
											icon: Lock
										},
										{
											id: "saved",
											label: "Saved",
											count: isOwner ? savedVideos.length : null,
											icon: Bookmark
										},
										{
											id: "posts",
											label: "Posts",
											count: postsList.length,
											icon: LayoutGrid
										},
										{
											id: "liked",
											label: "Liked",
											count: likedVideos.length,
											icon: Heart
										}
									].map((tab) => {
										const Icon = tab.icon;
										const isActive = activeTab === tab.id;
										return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											onClick: () => setActiveTab(tab.id),
											className: `min-h-[40px] px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 shrink-0 whitespace-nowrap transition-all ${isActive ? "bg-gradient-to-r from-[#8B20FF] to-[#FA26A0] text-white shadow-md shadow-[#8B20FF]/25" : "bg-white/[0.04] text-[#B9AECF] hover:text-white hover:bg-white/[0.08]"}`,
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "w-3.5 h-3.5" }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: tab.label }),
												tab.count !== null && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "text-[10px] font-mono tabular-nums opacity-85",
													children: [
														"(",
														tab.count,
														")"
													]
												})
											]
										}, tab.id);
									})
								}),
								isOwner && onOpenUploadVideo && (activeTab === "public" || activeTab === "posts") && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between gap-2 px-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xs text-[#B9AECF]",
										children: activeTab === "public" ? "Your Public Showcase" : "All Uploaded Moments"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										onClick: onOpenUploadVideo,
										className: "px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-[#8B20FF] to-[#FA26A0] text-white text-xs font-bold flex items-center gap-1 active:scale-95 transition-transform",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Upload" })]
									})]
								}),
								isLoadingContent ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "py-16 flex flex-col items-center justify-center gap-2.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-8 h-8 border-2 border-[#FA26A0] border-t-transparent rounded-full animate-spin" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xs text-[#B9AECF]",
										children: "Loading content..."
									})]
								}) : (activeTab === "private" || activeTab === "saved") && !isOwner ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "py-12 px-4 rounded-2xl bg-[#0E071B] border border-white/[0.07] text-center flex flex-col items-center space-y-2.5",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "w-12 h-12 rounded-2xl bg-[#FFC84A]/15 border border-[#FFC84A]/30 text-[#FFC84A] flex items-center justify-center",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "w-5 h-5" })
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
											className: "text-sm font-bold text-white",
											children: activeTab === "private" ? "Private content is protected" : "Saved items are private"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-xs text-[#B9AECF] max-w-xs",
											children: [
												"Only the authorized profile owner can view ",
												activeTab,
												" items."
											]
										})
									]
								}) : currentTabItems.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "grid grid-cols-2 sm:grid-cols-3 gap-2.5",
									children: currentTabItems.map((item) => {
										const isPriv = item.privacy === "private" || item.isPrivate === true;
										return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											onClick: () => setPlayingVideo(item),
											className: "group relative aspect-[3/4] rounded-2xl overflow-hidden bg-[#0E071B] border border-white/10 hover:border-[#FA26A0]/60 cursor-pointer transition-all flex flex-col justify-between p-2.5",
											children: [
												item.thumbnailUrl && !isFirestoreChunkedVideoUrl(item.thumbnailUrl) ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
													src: item.thumbnailUrl,
													alt: item.description || "Lenzo moment",
													referrerPolicy: "no-referrer",
													className: "absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
												}) : !isFirestoreChunkedVideoUrl(item.videoUrl) && !isVideoSource(item.videoUrl) ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
													src: item.videoUrl,
													alt: item.description || "Lenzo moment",
													referrerPolicy: "no-referrer",
													className: "absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
												}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "absolute inset-0 bg-gradient-to-br from-[#1C0F33] via-[#120922] to-[#260D3B] flex items-center justify-center",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "w-8 h-8 text-[#FA26A0]/80 fill-[#FA26A0]/30" })
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-black/35 pointer-events-none" }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "relative z-10 flex items-center justify-between gap-1",
													children: [isPriv ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "px-2 py-0.5 rounded-md bg-black/70 border border-[#FFC84A]/40 text-[#FFC84A] text-[10px] font-bold flex items-center gap-1",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "w-2.5 h-2.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Private" })]
													}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {}), isOwner && item.creator?.id === currentUser.id && activeTab !== "liked" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
														onClick: (e) => {
															e.stopPropagation();
															setVideoToDelete(item.id);
														},
														"aria-label": "Delete item",
														className: "w-7 h-7 rounded-full bg-black/65 hover:bg-rose-600 text-white flex items-center justify-center transition-colors",
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-3.5 h-3.5" })
													})]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "relative z-10 flex items-center justify-between text-[11px] font-mono font-bold text-white tabular-nums",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "flex items-center gap-1",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "w-3 h-3 fill-white" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: formatCompact(item.viewsCount || 0) })]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "flex items-center gap-1 text-pink-300",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, { className: "w-3 h-3 fill-current" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: formatCompact(item.likesCount || 0) })]
													})]
												})
											]
										}, item.id);
									})
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "py-12 px-4 rounded-2xl bg-[#0E071B] border border-white/[0.07] text-center flex flex-col items-center space-y-3",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "w-12 h-12 rounded-2xl bg-white/[0.05] text-[#C084FC] flex items-center justify-center",
											children: [
												activeTab === "public" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Video, { className: "w-5 h-5" }),
												activeTab === "private" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "w-5 h-5 text-[#FFC84A]" }),
												activeTab === "saved" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bookmark, { className: "w-5 h-5 text-[#06B6D4]" }),
												activeTab === "posts" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutGrid, { className: "w-5 h-5" }),
												activeTab === "liked" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, { className: "w-5 h-5 text-[#FA26A0]" })
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
												className: "text-sm font-bold text-white",
												children: emptyStateCopy[activeTab].title
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs text-[#B9AECF] max-w-xs mx-auto leading-relaxed",
												children: emptyStateCopy[activeTab].subtitle
											})]
										}),
										emptyStateCopy[activeTab].showUploadCta && onOpenUploadVideo && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											onClick: onOpenUploadVideo,
											className: "px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#8B20FF] to-[#FA26A0] text-white text-xs font-extrabold flex items-center gap-1.5 shadow-lg shadow-[#8B20FF]/25 active:scale-95 transition-transform",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Upload First Moment" })]
										})
									]
								})
							]
						})]
					})]
				})]
			})
		]
	});
};
export { ProfileScreen };
