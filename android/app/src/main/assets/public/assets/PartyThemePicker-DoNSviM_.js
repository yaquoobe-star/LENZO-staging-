import { r as __toESM } from "./rolldown-runtime-SbdDWaPq.js";
import { $n as require_react, An as Check, At as Link2, Lt as ImagePlus, Ot as LoaderCircle, S as Trash2, _ as Upload } from "./vendor-icons-BIibHCqH.js";
import { Pr as uploadPartyBackgroundImage } from "./index-Bmt4YRX6.js";
import { t as require_jsx_runtime } from "./vendor-react-Be9Enso3.js";
// src/assets/images/party_bg_sunset_1796800834956.jpg
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var party_bg_sunset_1796800834956_default = "/assets/party_bg_sunset_1796800834956-C_F_x3o1.jpg";
// src/assets/images/party_bg_late_night_1796800835117.jpg
var party_bg_late_night_1796800835117_default = "/assets/party_bg_late_night_1796800835117-B5YPnPPN.jpg";
// src/assets/images/party_bg_sea_view_1796800837442.jpg
var party_bg_sea_view_1796800837442_default = "/assets/party_bg_sea_view_1796800837442-BMMB_9n6.jpg";
// src/assets/images/party_bg_garden_1796800838560.jpg
var party_bg_garden_1796800838560_default = "/assets/party_bg_garden_1796800838560-D-ISi4p1.jpg";
// src/assets/images/party_bg_buildings_1796800837375.jpg
var party_bg_buildings_1796800837375_default = "/assets/party_bg_buildings_1796800837375-FjrzfEWc.jpg";
// src/assets/images/party_bg_taj_mahal_1796800838143.jpg
var party_bg_taj_mahal_1796800838143_default = "/assets/party_bg_taj_mahal_1796800838143-C5EPoBfc.jpg";
// src/config/partyRoomThemes.ts
var DEFAULT_PARTY_THEME_ID = "royal_violet";
var PARTY_ROOM_THEMES = [
	{
		id: "sunset",
		name: "Sunset",
		subtitle: "Golden horizon & lanterns",
		image: party_bg_sunset_1796800834956_default,
		backdropStyle: "radial-gradient(ellipse at top, rgba(251,146,60,0.42) 0%, rgba(124,45,18,0.88) 45%, rgba(18,7,28,1) 100%)",
		scrimClass: "bg-gradient-to-b from-black/28 via-black/14 to-black/24",
		accentGlowClass: "bg-amber-500/15"
	},
	{
		id: "late_night",
		name: "Late Night",
		subtitle: "Starry moon & fireflies",
		image: party_bg_late_night_1796800835117_default,
		backdropStyle: "radial-gradient(ellipse at top, rgba(99,102,241,0.38) 0%, rgba(23,18,58,0.92) 48%, rgba(8,6,22,1) 100%)",
		scrimClass: "bg-gradient-to-b from-black/26 via-black/12 to-black/22",
		accentGlowClass: "bg-indigo-500/15"
	},
	{
		id: "sea_view",
		name: "Sea View",
		subtitle: "Moonlit ocean & pier",
		image: party_bg_sea_view_1796800837442_default,
		backdropStyle: "radial-gradient(ellipse at top, rgba(14,165,233,0.36) 0%, rgba(12,45,72,0.90) 48%, rgba(6,15,32,1) 100%)",
		scrimClass: "bg-gradient-to-b from-black/28 via-black/14 to-black/24",
		accentGlowClass: "bg-sky-500/15"
	},
	{
		id: "garden",
		name: "Garden",
		subtitle: "Rose arch & warm lights",
		image: party_bg_garden_1796800838560_default,
		backdropStyle: "radial-gradient(ellipse at top, rgba(16,185,129,0.32) 0%, rgba(19,42,36,0.92) 48%, rgba(9,16,18,1) 100%)",
		scrimClass: "bg-gradient-to-b from-black/26 via-black/14 to-black/24",
		accentGlowClass: "bg-emerald-500/15"
	},
	{
		id: "buildings",
		name: "Buildings",
		subtitle: "Night city skyline",
		image: party_bg_buildings_1796800837375_default,
		backdropStyle: "radial-gradient(ellipse at top, rgba(245,158,11,0.28) 0%, rgba(24,20,46,0.92) 48%, rgba(9,9,18,1) 100%)",
		scrimClass: "bg-gradient-to-b from-black/28 via-black/15 to-black/26",
		accentGlowClass: "bg-amber-400/15"
	},
	{
		id: "taj_mahal",
		name: "Taj Mahal",
		subtitle: "Moonlit royal marble",
		image: party_bg_taj_mahal_1796800838143_default,
		backdropStyle: "radial-gradient(ellipse at top, rgba(251,191,36,0.30) 0%, rgba(30,27,75,0.92) 48%, rgba(11,9,28,1) 100%)",
		scrimClass: "bg-gradient-to-b from-black/26 via-black/14 to-black/24",
		accentGlowClass: "bg-amber-400/15"
	},
	{
		id: "royal_violet",
		name: "Royal Violet",
		subtitle: "Classic Lenzo lounge",
		backdropStyle: "radial-gradient(ellipse at top, rgba(139,92,246,0.38) 0%, rgba(37,15,74,0.94) 44%, rgba(11,5,24,1) 100%)",
		scrimClass: "bg-transparent",
		accentGlowClass: "bg-purple-500/15"
	},
	{
		id: "aurora_sky",
		name: "Aurora Sky",
		subtitle: "Northern lights glow",
		backdropStyle: "radial-gradient(ellipse at 25% 10%, rgba(45,212,191,0.36) 0%, transparent 50%), radial-gradient(ellipse at 80% 25%, rgba(168,85,247,0.34) 0%, transparent 52%), linear-gradient(180deg, #071926 0%, #0D1030 55%, #060614 100%)",
		scrimClass: "bg-transparent",
		accentGlowClass: "bg-teal-400/15"
	},
	{
		id: "desert_moon",
		name: "Desert Moon",
		subtitle: "Arabian velvet gold",
		backdropStyle: "radial-gradient(ellipse at 50% 8%, rgba(251,191,36,0.32) 0%, transparent 45%), radial-gradient(ellipse at 20% 85%, rgba(180,83,9,0.35) 0%, transparent 55%), linear-gradient(180deg, #16102B 0%, #241428 52%, #120912 100%)",
		scrimClass: "bg-transparent",
		accentGlowClass: "bg-amber-400/15"
	},
	{
		id: "sakura_night",
		name: "Sakura Night",
		subtitle: "Twilight rose petals",
		backdropStyle: "radial-gradient(ellipse at 75% 12%, rgba(244,114,182,0.38) 0%, transparent 48%), radial-gradient(ellipse at 20% 35%, rgba(192,132,252,0.28) 0%, transparent 50%), linear-gradient(180deg, #1E0B29 0%, #2B0F30 52%, #110618 100%)",
		scrimClass: "bg-transparent",
		accentGlowClass: "bg-pink-500/15"
	}
];
function resolvePartyRoomTheme(themeId, customBackgroundImage) {
	const cleanCustom = typeof customBackgroundImage === "string" ? customBackgroundImage.trim() : "";
	if (themeId === "custom" && cleanCustom) return {
		isCustom: true,
		theme: PARTY_ROOM_THEMES[6],
		backgroundImageUrl: cleanCustom
	};
	const found = PARTY_ROOM_THEMES.find((t) => t.id === themeId) || PARTY_ROOM_THEMES.find((t) => t.id === "royal_violet") || PARTY_ROOM_THEMES[0];
	return {
		isCustom: false,
		theme: found,
		backgroundImageUrl: found.image || null
	};
}
// src/components/party/PartyThemePicker.tsx
var import_jsx_runtime = require_jsx_runtime();
var PartyThemePicker = ({ selectedThemeId, customBackgroundImage, busy = false, compact = false, onSelectTheme }) => {
	const fileInputRef = (0, import_react.useRef)(null);
	const [uploading, setUploading] = (0, import_react.useState)(false);
	const [uploadProgress, setUploadProgress] = (0, import_react.useState)(0);
	const [urlInput, setUrlInput] = (0, import_react.useState)("");
	const [showUrlInput, setShowUrlInput] = (0, import_react.useState)(false);
	const [errorMsg, setErrorMsg] = (0, import_react.useState)(null);
	const handleFileChange = async (e) => {
		const file = e.target.files?.[0];
		e.target.value = "";
		if (!file) return;
		if (!file.type.startsWith("image/")) {
			setErrorMsg("Please choose a valid image file (JPG, PNG, or WebP).");
			return;
		}
		setUploading(true);
		setUploadProgress(10);
		setErrorMsg(null);
		try {
			const uploadedUrl = await uploadPartyBackgroundImage(file, (pct) => {
				setUploadProgress(Math.max(10, Math.min(100, Math.round(pct))));
			});
			if (!uploadedUrl) throw new Error("Could not process image.");
			await onSelectTheme("custom", uploadedUrl);
		} catch (err) {
			setErrorMsg(err?.message || "Could not upload custom background. Try a smaller photo.");
		} finally {
			setUploading(false);
			setUploadProgress(0);
		}
	};
	const handleApplyUrl = async () => {
		const clean = urlInput.trim();
		if (!clean) return;
		if (!/^https?:\/\//i.test(clean)) {
			setErrorMsg("Please enter a valid https:// image link.");
			return;
		}
		setErrorMsg(null);
		await onSelectTheme("custom", clean);
		setUrlInput("");
		setShowUrlInput(false);
	};
	const isCustomActive = selectedThemeId === "custom" && Boolean(customBackgroundImage);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-4",
		"data-testid": "party-theme-picker",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "p-3 rounded-2xl bg-white/[0.06] border border-purple-300/20 space-y-2.5",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h4", {
							className: "text-xs font-extrabold text-white flex items-center gap-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ImagePlus, { className: "w-3.5 h-3.5 text-amber-300 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Custom Background" })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] text-purple-200/70 mt-0.5",
							children: "Upload a photo from your device or paste an image link"
						})]
					}), isCustomActive && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						disabled: busy || uploading,
						onClick: () => void onSelectTheme("royal_violet", ""),
						"data-testid": "party-theme-clear-custom",
						className: "px-2.5 py-1.5 rounded-xl bg-rose-500/20 hover:bg-rose-500/35 text-[11px] font-bold text-rose-100 flex items-center gap-1 shrink-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-3 h-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Reset" })]
					})]
				}),
				isCustomActive && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative h-20 rounded-xl overflow-hidden border border-amber-300/50",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: customBackgroundImage,
						alt: "Custom room background",
						referrerPolicy: "no-referrer",
						className: "w-full h-full object-cover"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent flex items-end justify-between p-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-[11px] font-bold text-white",
							children: "Active Custom Photo"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "w-5 h-5 rounded-full bg-emerald-400 text-slate-950 flex items-center justify-center",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-3 h-3" })
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					ref: fileInputRef,
					type: "file",
					accept: "image/*",
					onChange: handleFileChange,
					"data-testid": "party-custom-bg-file-input",
					className: "hidden"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						disabled: busy || uploading,
						"data-testid": "party-custom-bg-upload-btn",
						onClick: () => fileInputRef.current?.click(),
						className: "flex-1 min-h-[40px] px-3 rounded-xl bg-gradient-to-r from-[#8B20FF] to-[#FA26A0] hover:brightness-110 disabled:opacity-60 text-white text-xs font-bold flex items-center justify-center gap-1.5 transition-all",
						children: uploading ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-3.5 h-3.5 animate-spin" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
							"Uploading ",
							uploadProgress,
							"%"
						] })] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Upload Photo" })] })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						disabled: busy || uploading,
						"data-testid": "party-custom-bg-url-toggle",
						onClick: () => setShowUrlInput((v) => !v),
						className: "min-h-[40px] px-3 rounded-xl bg-white/[0.08] hover:bg-white/[0.14] border border-purple-300/20 text-purple-100 text-xs font-bold flex items-center gap-1.5 shrink-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link2, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "URL" })]
					})]
				}),
				showUrlInput && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-1.5 pt-0.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "url",
						value: urlInput,
						onChange: (e) => setUrlInput(e.target.value),
						placeholder: "https://example.com/background.jpg",
						"data-testid": "party-custom-bg-url-input",
						className: "flex-1 min-w-0 h-9 px-3 rounded-xl bg-black/35 border border-purple-300/25 text-xs text-white placeholder:text-purple-200/45 focus:outline-none focus:border-purple-400"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						disabled: !urlInput.trim() || busy || uploading,
						"data-testid": "party-custom-bg-url-apply",
						onClick: () => void handleApplyUrl(),
						className: "h-9 px-3 rounded-xl bg-[#8B20FF] disabled:opacity-40 text-white text-xs font-bold shrink-0",
						children: "Apply"
					})]
				}),
				errorMsg && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-[11px] text-rose-300 font-medium",
					children: errorMsg
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h4", {
					className: "text-xs font-bold text-white",
					children: [
						"Room Themes (",
						PARTY_ROOM_THEMES.length,
						")"
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-[10px] text-purple-200/65",
					children: "Updates live for everyone"
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: `grid ${compact ? "grid-cols-2 sm:grid-cols-3" : "grid-cols-2"} gap-2.5`,
				children: PARTY_ROOM_THEMES.map((theme) => {
					const active = !isCustomActive && selectedThemeId === theme.id;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						disabled: busy || uploading,
						"data-testid": `party-theme-${theme.id}`,
						onClick: () => void onSelectTheme(theme.id, ""),
						className: `group relative overflow-hidden rounded-2xl border text-left transition-all active:scale-[0.98] ${compact ? "h-24" : "h-28"} ${active ? "border-amber-300 ring-2 ring-amber-300/45 shadow-[0_0_18px_rgba(251,191,36,0.3)]" : "border-purple-300/20 hover:border-purple-300/50"}`,
						style: { background: theme.backdropStyle },
						children: [
							theme.image && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: theme.image,
								alt: theme.name,
								referrerPolicy: "no-referrer",
								className: "absolute inset-0 w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-black/15" }),
							active && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "absolute top-2 right-2 w-5 h-5 rounded-full bg-emerald-400 text-slate-950 flex items-center justify-center shadow",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-3 h-3 stroke-[3]" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "relative z-10 h-full flex flex-col justify-end p-2.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs font-extrabold text-white drop-shadow truncate",
									children: theme.name
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[10px] text-white/75 truncate leading-tight",
									children: theme.subtitle
								})]
							})
						]
					}, theme.id);
				})
			})]
		})]
	});
};
export { DEFAULT_PARTY_THEME_ID as n, resolvePartyRoomTheme as r, PartyThemePicker as t };
