import { h as resolveMediaUrl } from "./adminAuth-C86lXIQk.js";
// src/data/giftCatalog.ts
function isSvgaAssetUrl(url) {
	if (!url || typeof url !== "string") return false;
	const clean = url.trim().toLowerCase();
	if (!clean) return false;
	return clean.endsWith(".svga") || clean.includes(".svga?") || clean.includes(".svga#") || clean.includes("ext=svga") || clean.startsWith("data:application/octet-stream;base64,") || clean.startsWith("data:svga/");
}
function detectGiftAnimationFormat(videoUrl, svgaUrl, explicitFormat) {
	const cleanSvga = (svgaUrl || "").trim();
	const cleanVideo = (videoUrl || "").trim();
	if (cleanSvga || isSvgaAssetUrl(cleanVideo)) return "svga";
	if (cleanVideo) {
		const lower = cleanVideo.toLowerCase();
		if (lower.endsWith(".mp4") || lower.includes(".mp4?") || lower.includes("ext=mp4")) return "mp4";
		if (explicitFormat === "mp4" || explicitFormat === "webm") return explicitFormat;
		return "webm";
	}
	return "emoji";
}
/**
* Exclusive Production Full-Screen Animated Gift Catalog (7 matched WebM + PNG thumbnail assets).
* Super Admin can edit any of these or add new WebM / SVGA gifts and categories dynamically.
*/
var PREMIUM_ANIMATED_GIFTS = [
	{
		id: "gift_enchanted_butterfly",
		name: "Enchanted Butterfly",
		category: "Animated",
		coins: 800,
		levelValue: 800,
		icon: "🦋",
		imageColor: "from-violet-500 via-fuchsia-400 to-cyan-400",
		animationType: "glow",
		thumbnailUrl: "/assets/aistudio/Enchanted_Butterfly_thumb_b8149656.png",
		videoUrl: "/assets/aistudio/Enchanted_Butterfly_23644a06.webm",
		animationFormat: "webm",
		isFullScreenVideo: true,
		opacity: .8,
		blendMode: "normal",
		featherEdges: true,
		soundEnabled: true,
		volume: .85,
		hasNativeAlpha: false,
		hasNativeAudio: false
	},
	{
		id: "gift_party_dancer",
		name: "Party Dancer",
		category: "Animated",
		coins: 1500,
		levelValue: 1500,
		icon: "🕺",
		imageColor: "from-fuchsia-500 via-purple-500 to-cyan-400",
		animationType: "blast",
		thumbnailUrl: "/assets/aistudio/Party_Dancer_thumb_10cc0246.png",
		videoUrl: "/assets/aistudio/Party_Dancer_6351e78f.webm",
		animationFormat: "webm",
		isFullScreenVideo: true,
		opacity: .82,
		blendMode: "normal",
		featherEdges: true,
		soundEnabled: true,
		volume: .85,
		hasNativeAlpha: false,
		hasNativeAudio: false
	},
	{
		id: "gift_heart_of_love",
		name: "Heart of Love",
		category: "Animated",
		coins: 3e3,
		levelValue: 3e3,
		icon: "💖",
		imageColor: "from-pink-500 via-rose-400 to-fuchsia-500",
		animationType: "glow",
		thumbnailUrl: "/assets/aistudio/Heart_of_Love_thumb_645f0a2a.png",
		videoUrl: "/assets/aistudio/Heart_of_Love_9f7ce8b3.webm",
		animationFormat: "webm",
		isFullScreenVideo: true,
		opacity: .82,
		blendMode: "normal",
		featherEdges: true,
		soundEnabled: true,
		volume: .85,
		hasNativeAlpha: false,
		hasNativeAudio: false
	},
	{
		id: "gift_neon_supercar",
		name: "Neon Supercar",
		category: "Animated",
		coins: 5e3,
		levelValue: 5e3,
		icon: "🏎️",
		imageColor: "from-cyan-400 via-blue-500 to-indigo-600",
		animationType: "blast",
		thumbnailUrl: "/assets/aistudio/Neon_Supercar_thumb_5911c22a.png",
		videoUrl: "/assets/aistudio/Neon_Supercar_877a0024.webm",
		animationFormat: "webm",
		isFullScreenVideo: true,
		opacity: .88,
		blendMode: "screen",
		featherEdges: true,
		soundEnabled: true,
		volume: .85,
		hasNativeAlpha: false,
		hasNativeAudio: false
	},
	{
		id: "gift_royal_proposal",
		name: "Royal Proposal",
		category: "Animated",
		coins: 1e4,
		levelValue: 1e4,
		icon: "💍",
		imageColor: "from-amber-400 via-rose-500 to-red-600",
		animationType: "blast",
		thumbnailUrl: "/assets/aistudio/Royal_Proposal_thumb_70cf14b6.png",
		videoUrl: "/assets/aistudio/Royal_Proposal_e6cb04c2.webm",
		animationFormat: "webm",
		isFullScreenVideo: true,
		opacity: .82,
		blendMode: "normal",
		featherEdges: true,
		soundEnabled: true,
		volume: .85,
		hasNativeAlpha: false,
		hasNativeAudio: false
	},
	{
		id: "gift_thunder_lion",
		name: "Thunder Lion",
		category: "Animated",
		coins: 15e3,
		levelValue: 15e3,
		icon: "🦁",
		imageColor: "from-amber-400 via-orange-500 to-indigo-600",
		animationType: "blast",
		thumbnailUrl: "/assets/aistudio/Thunder_Lion_thumb_b40b959f.png",
		videoUrl: "/assets/aistudio/Thunder_Lion_31aeca96.webm",
		animationFormat: "webm",
		isFullScreenVideo: true,
		opacity: .88,
		blendMode: "screen",
		featherEdges: true,
		soundEnabled: true,
		volume: .85,
		hasNativeAlpha: false,
		hasNativeAudio: false
	},
	{
		id: "gift_emerald_cobra",
		name: "Emerald Cobra",
		category: "Animated",
		coins: 24e3,
		levelValue: 24e3,
		icon: "🐍",
		imageColor: "from-emerald-400 via-teal-500 to-amber-500",
		animationType: "blast",
		thumbnailUrl: "/assets/aistudio/Emerald_Cobra_thumb_d3545c93.png",
		videoUrl: "/assets/aistudio/Emerald_Cobra_c0e729db.webm",
		animationFormat: "webm",
		isFullScreenVideo: true,
		opacity: .88,
		blendMode: "screen",
		featherEdges: true,
		soundEnabled: true,
		volume: .85,
		hasNativeAlpha: false,
		hasNativeAudio: false
	}
];
var ALL_500_GIFTS = [...PREMIUM_ANIMATED_GIFTS];
var GIFT_LOOKUP_BY_ID = /* @__PURE__ */ new Map();
var GIFT_LOOKUP_BY_NAME = /* @__PURE__ */ new Map();
function rebuildLookupMaps(gifts) {
	GIFT_LOOKUP_BY_ID.clear();
	GIFT_LOOKUP_BY_NAME.clear();
	ALL_500_GIFTS.forEach((g) => {
		GIFT_LOOKUP_BY_ID.set(g.id, g);
		GIFT_LOOKUP_BY_NAME.set(g.name.toLowerCase(), g);
	});
	gifts.forEach((g) => {
		GIFT_LOOKUP_BY_ID.set(g.id, g);
		GIFT_LOOKUP_BY_NAME.set(g.name.toLowerCase(), g);
	});
}
rebuildLookupMaps(ALL_500_GIFTS);
/**
* Synchronizes the in-memory gift lookup registry with live Super Admin overrides & custom gifts
* so WebSocket/Firestore broadcasts always resolve the latest saved name, thumbnail, WebM/SVGA URL, and price.
*/
function syncDynamicGiftCatalog(effectiveGifts) {
	if (!Array.isArray(effectiveGifts)) return;
	rebuildLookupMaps(effectiveGifts);
}
var BUILTIN_SILENT_GIFT_VIDEO_FILENAMES = /* @__PURE__ */ new Set([
	"gift_butterfly.webm",
	"gift_dancer.webm",
	"gift_heart.webm",
	"gift_supercar.webm",
	"gift_proposal.webm",
	"gift_lion.webm",
	"gift_cobra.webm"
]);
/**
* Returns true ONLY for the 7 bundled VP9 video-only catalog WebMs (verified 0 audio tracks).
* All admin-uploaded / custom WebM & MP4 gift videos return false so their real embedded audio plays unmuted.
*/
function isBuiltinSilentGiftVideoUrl(url) {
	if (!url || typeof url !== "string") return false;
	const filename = url.split("?")[0].split("#")[0].trim().toLowerCase().split("/").pop() || "";
	return BUILTIN_SILENT_GIFT_VIDEO_FILENAMES.has(filename);
}
/**
* Hydrates a partial gift payload (e.g. from a WebSocket broadcast) with full catalog metadata
* such as local/uploaded WebM or SVGA animation URL, PNG/WebP thumbnailUrl, opacity, blendMode, levelValue, and audio defaults.
*/
function hydrateGiftMetadata(partial) {
	const byId = partial?.id ? GIFT_LOOKUP_BY_ID.get(partial.id) : void 0;
	const byName = !byId && partial?.name ? GIFT_LOOKUP_BY_NAME.get(partial.name.toLowerCase()) : void 0;
	const base = byId || byName;
	const normalizeGiftUrl = (u) => {
		const trimmed = typeof u === "string" ? u.trim() : "";
		if (!trimmed) return void 0;
		if (trimmed.startsWith("firestore_gift_media://")) return trimmed;
		return resolveMediaUrl(trimmed) || trimmed;
	};
	const rawSvga = partial?.svgaUrl || base?.svgaUrl || (isSvgaAssetUrl(partial?.videoUrl) ? partial?.videoUrl : void 0);
	const rawVideo = partial?.videoUrl || base?.videoUrl;
	const videoUrl = isSvgaAssetUrl(rawVideo) ? void 0 : normalizeGiftUrl(rawVideo);
	const svgaUrl = normalizeGiftUrl(rawSvga || (isSvgaAssetUrl(base?.videoUrl) ? base?.videoUrl : void 0));
	const animationFormat = detectGiftAnimationFormat(videoUrl, svgaUrl, partial?.animationFormat || base?.animationFormat);
	const thumbnailUrl = normalizeGiftUrl(partial?.thumbnailUrl || base?.thumbnailUrl);
	const coins = typeof partial?.coins === "number" && partial.coins > 0 ? partial.coins : base?.coins || 1;
	const levelValue = typeof partial?.levelValue === "number" && partial.levelValue >= 0 ? partial.levelValue : typeof base?.levelValue === "number" && base.levelValue >= 0 ? base.levelValue : coins;
	const resolvedHasNativeAudio = Boolean(videoUrl && !svgaUrl && !isBuiltinSilentGiftVideoUrl(videoUrl)) ? true : partial?.hasNativeAudio ?? base?.hasNativeAudio ?? false;
	return {
		id: partial?.id || base?.id || `gift_${Date.now()}`,
		name: partial?.name || base?.name || "Gift",
		category: partial?.category || base?.category || "Animated",
		coins,
		levelValue,
		icon: partial?.icon || base?.icon || "🎁",
		imageColor: partial?.imageColor || base?.imageColor || "from-[#8B20FF] to-[#F328D5]",
		animationType: partial?.animationType || base?.animationType || "glow",
		thumbnailUrl,
		videoUrl,
		svgaUrl,
		animationFormat,
		isFullScreenVideo: Boolean(partial?.isFullScreenVideo ?? base?.isFullScreenVideo ?? (videoUrl || svgaUrl)),
		opacity: typeof partial?.opacity === "number" ? partial.opacity : base?.opacity ?? .84,
		blendMode: partial?.blendMode || base?.blendMode || "normal",
		featherEdges: partial?.featherEdges ?? base?.featherEdges ?? true,
		soundEnabled: partial?.soundEnabled ?? base?.soundEnabled ?? true,
		volume: typeof partial?.volume === "number" ? partial.volume : base?.volume ?? .85,
		hasNativeAlpha: partial?.hasNativeAlpha ?? base?.hasNativeAlpha ?? false,
		hasNativeAudio: resolvedHasNativeAudio
	};
}
export { isBuiltinSilentGiftVideoUrl as a, hydrateGiftMetadata as i, PREMIUM_ANIMATED_GIFTS as n, isSvgaAssetUrl as o, detectGiftAnimationFormat as r, syncDynamicGiftCatalog as s, ALL_500_GIFTS as t };
