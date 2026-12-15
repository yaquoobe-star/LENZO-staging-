import { r as __toESM } from "./rolldown-runtime-SbdDWaPq.js";
import { $n as require_react, Ht as Heart, Ot as LoaderCircle, S as Trash2, U as Share2, X as Repeat2, Z as RefreshCw, an as Eye, en as Flag, nt as Play, qt as Gift, r as X, tt as Plus, ut as Music, vt as MessageCircle } from "./vendor-icons-BIibHCqH.js";
import { Ar as toggleReelLike, Dr as recordReelView, Er as incrementReelShare, Mr as resolveFirestoreChunkedReelUrl, Or as submitContentReport, Sr as addReelComment, jr as isFirestoreChunkedVideoUrl, kr as subscribeReelComments, q as AvatarWithFrame, si as FullScreenGiftOverlay, wr as deleteOwnReel } from "./index-Bmt4YRX6.js";
import { t as require_jsx_runtime } from "./vendor-react-Be9Enso3.js";
// src/components/screens/VideoFeedScreen.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
function isPlayableVideoUrl(url) {
	if (!url) return false;
	const lower = url.toLowerCase();
	if (isFirestoreChunkedVideoUrl(url)) return true;
	if (lower.startsWith("blob:") || lower.startsWith("data:video/")) return true;
	if (/\.(mp4|webm|mov|m4v|ogg|ogv|3gp|mkv|m3u8)(\?|$)/i.test(lower)) return true;
	if (lower.includes("/api/reels/media/")) return !/\.(jpg|jpeg|png|webp|gif)(\?|$)/i.test(lower);
	if (lower.includes("firebasestorage") && !/\.(jpg|jpeg|png|webp|gif)(\?|$)/i.test(lower)) return true;
	return false;
}
function formatCompactCount(num) {
	if (num >= 1e6) return `${(num / 1e6).toFixed(1)}M`;
	if (num >= 1e3) return `${(num / 1e3).toFixed(1)}K`;
	return String(Math.max(0, num));
}
var VideoFeedScreen = ({ videos, currentUser, onOpenGiftShop, onSelectUser, onUploadClick, onUpdateVideo, onDeleteVideo, hasMoreVideos = false, isLoadingMore = false, onLoadMoreVideos, activeGiftCelebration, onGiftCelebrationFinished }) => {
	const [feedVideos, setFeedVideos] = (0, import_react.useState)(videos);
	const [activeTab, setActiveTab] = (0, import_react.useState)("foryou");
	const [activeVideoIndex, setActiveVideoIndex] = (0, import_react.useState)(0);
	(0, import_react.useEffect)(() => {
		setFeedVideos((prev) => {
			const prevIds = new Set(prev.map((v) => v.id));
			const newestTopId = videos[0]?.id;
			if (Boolean(newestTopId && prev.length > 0 && !prevIds.has(newestTopId))) {
				setIsEndOfFeed(false);
				setActiveVideoIndex(0);
				return videos;
			}
			const currentId = prev[activeVideoIndex]?.id;
			if (currentId) {
				const nextIdx = videos.findIndex((v) => v.id === currentId);
				if (nextIdx >= 0 && nextIdx !== activeVideoIndex) setActiveVideoIndex(nextIdx);
				else if (nextIdx === -1 && activeVideoIndex >= videos.length) setActiveVideoIndex(Math.max(0, videos.length - 1));
			} else if (videos.length > 0) setActiveVideoIndex(0);
			return videos;
		});
	}, [videos]);
	const [floatingHearts, setFloatingHearts] = (0, import_react.useState)([]);
	const [showComments, setShowComments] = (0, import_react.useState)(false);
	const [comments, setComments] = (0, import_react.useState)([]);
	const [commentInput, setCommentInput] = (0, import_react.useState)("");
	const [isPostingComment, setIsPostingComment] = (0, import_react.useState)(false);
	const [showDeleteConfirm, setShowDeleteConfirm] = (0, import_react.useState)(false);
	const [isDeleting, setIsDeleting] = (0, import_react.useState)(false);
	const [showReportModal, setShowReportModal] = (0, import_react.useState)(false);
	const [reportReason, setReportReason] = (0, import_react.useState)("Inappropriate content");
	const [reportDetails, setReportDetails] = (0, import_react.useState)("");
	const [isSubmittingReport, setIsSubmittingReport] = (0, import_react.useState)(false);
	const [toastMessage, setToastMessage] = (0, import_react.useState)(null);
	const lastTapRef = (0, import_react.useRef)(0);
	const videoRef = (0, import_react.useRef)(null);
	const touchStartY = (0, import_react.useRef)(null);
	const touchStartX = (0, import_react.useRef)(null);
	const wheelLockUntilRef = (0, import_react.useRef)(0);
	const viewedIdsRef = (0, import_react.useRef)(/* @__PURE__ */ new Set());
	const currentVideo = feedVideos[activeVideoIndex] || feedVideos[0];
	const isCurrentVideoPlayable = isPlayableVideoUrl(currentVideo?.videoUrl);
	const isOwnVideo = Boolean(currentVideo && (currentVideo.creatorUid === currentUser.id || currentVideo.creator?.id === currentUser.id));
	const [isPlaying, setIsPlaying] = (0, import_react.useState)(true);
	const [playbackProgress, setPlaybackProgress] = (0, import_react.useState)(0);
	const [isEndOfFeed, setIsEndOfFeed] = (0, import_react.useState)(false);
	const [resolvedVideoSrc, setResolvedVideoSrc] = (0, import_react.useState)("");
	const [isVideoLoading, setIsVideoLoading] = (0, import_react.useState)(false);
	const [videoLoadError, setVideoLoadError] = (0, import_react.useState)(null);
	const [videoRetryNonce, setVideoRetryNonce] = (0, import_react.useState)(0);
	const showToast = (msg) => {
		setToastMessage(msg);
		setTimeout(() => setToastMessage(null), 2600);
	};
	(0, import_react.useEffect)(() => {
		if (!currentVideo || isEndOfFeed) return;
		if (!viewedIdsRef.current.has(currentVideo.id)) {
			viewedIdsRef.current.add(currentVideo.id);
			recordReelView(currentVideo.id, currentUser.id, currentVideo.sourceCollection);
		}
		setPlaybackProgress(0);
		setIsPlaying(true);
	}, [
		currentVideo?.id,
		currentUser.id,
		isEndOfFeed
	]);
	(0, import_react.useEffect)(() => {
		if (!showComments || !currentVideo) return;
		const unsub = subscribeReelComments(currentVideo.id, (list) => {
			setComments(list);
		});
		return () => unsub();
	}, [showComments, currentVideo?.id]);
	(0, import_react.useEffect)(() => {
		let cancelled = false;
		setVideoLoadError(null);
		if (!currentVideo || isEndOfFeed || !isCurrentVideoPlayable) {
			setResolvedVideoSrc("");
			setIsVideoLoading(false);
			return;
		}
		const rawUrl = currentVideo.videoUrl;
		if (isFirestoreChunkedVideoUrl(rawUrl)) {
			setResolvedVideoSrc("");
			setIsVideoLoading(true);
			resolveFirestoreChunkedReelUrl(rawUrl, currentVideo.videoMimeType).then((blobUrl) => {
				if (cancelled) return;
				setResolvedVideoSrc(blobUrl);
				setIsVideoLoading(false);
			}).catch((err) => {
				if (cancelled) return;
				console.warn("[VideoFeed] Chunked reel load failed:", err);
				setIsVideoLoading(false);
				setVideoLoadError("Unable to load video right now. Tap to retry.");
			});
		} else {
			setResolvedVideoSrc(rawUrl);
			setIsVideoLoading(true);
		}
		const nextVideo = feedVideos[activeVideoIndex + 1];
		if (nextVideo && isFirestoreChunkedVideoUrl(nextVideo.videoUrl)) resolveFirestoreChunkedReelUrl(nextVideo.videoUrl, nextVideo.videoMimeType).catch(() => {});
		return () => {
			cancelled = true;
		};
	}, [
		currentVideo?.id,
		currentVideo?.videoUrl,
		currentVideo?.videoMimeType,
		isCurrentVideoPlayable,
		isEndOfFeed,
		videoRetryNonce,
		activeVideoIndex,
		feedVideos
	]);
	(0, import_react.useEffect)(() => {
		const el = videoRef.current;
		if (!el || !isCurrentVideoPlayable || !resolvedVideoSrc || isEndOfFeed) return;
		let unlockCleanup = null;
		if (isPlaying) {
			el.muted = false;
			el.volume = 1;
			el.play().catch(() => {
				el.muted = true;
				el.play().catch(() => {});
				const unlockAudio = () => {
					const v = videoRef.current;
					if (v) {
						v.muted = false;
						v.volume = 1;
						v.play().catch(() => {});
					}
					cleanupUnlock();
				};
				const cleanupUnlock = () => {
					window.removeEventListener("pointerdown", unlockAudio, true);
					window.removeEventListener("touchstart", unlockAudio, true);
					window.removeEventListener("click", unlockAudio, true);
					window.removeEventListener("keydown", unlockAudio, true);
				};
				window.addEventListener("pointerdown", unlockAudio, {
					capture: true,
					passive: true
				});
				window.addEventListener("touchstart", unlockAudio, {
					capture: true,
					passive: true
				});
				window.addEventListener("click", unlockAudio, {
					capture: true,
					passive: true
				});
				window.addEventListener("keydown", unlockAudio, {
					capture: true,
					passive: true
				});
				unlockCleanup = cleanupUnlock;
			});
		} else el.pause();
		return () => {
			if (unlockCleanup) unlockCleanup();
		};
	}, [
		isPlaying,
		currentVideo?.id,
		resolvedVideoSrc,
		isCurrentVideoPlayable,
		isEndOfFeed
	]);
	(0, import_react.useEffect)(() => {
		if (!currentVideo || !isPlaying || isEndOfFeed || isCurrentVideoPlayable) return;
		setPlaybackProgress(0);
		const progressInterval = setInterval(() => {
			setPlaybackProgress((prev) => {
				if (prev >= 100) {
					if (activeVideoIndex < feedVideos.length - 1) {
						setActiveVideoIndex((i) => i + 1);
						return 0;
					} else {
						setIsEndOfFeed(true);
						return 100;
					}
				}
				return prev + 2.5;
			});
		}, 200);
		return () => clearInterval(progressInterval);
	}, [
		activeVideoIndex,
		isPlaying,
		isEndOfFeed,
		feedVideos.length,
		isCurrentVideoPlayable
	]);
	const triggerHeartAtCoord = (x, y) => {
		const id = Date.now() + Math.random();
		setFloatingHearts((prev) => [...prev, {
			id,
			x,
			y
		}]);
		setTimeout(() => {
			setFloatingHearts((prev) => prev.filter((h) => h.id !== id));
		}, 1800);
	};
	const handleVideoSurfaceTap = (e) => {
		const now = Date.now();
		if (now - lastTapRef.current < 320) {
			const rect = e.currentTarget.getBoundingClientRect();
			const x = (e.clientX - rect.left) / rect.width * 100;
			const y = (e.clientY - rect.top) / rect.height * 100;
			triggerHeartAtCoord(x, y);
			if (currentVideo && !currentVideo.isLiked) toggleLike();
			lastTapRef.current = 0;
		} else {
			lastTapRef.current = now;
			setTimeout(() => {
				if (Date.now() - lastTapRef.current >= 310) setIsPlaying((p) => !p);
			}, 320);
		}
	};
	const handleTouchStart = (e) => {
		if (showComments || showDeleteConfirm || showReportModal) return;
		touchStartY.current = e.touches[0].clientY;
		touchStartX.current = e.touches[0].clientX;
	};
	const handleTouchEnd = (e) => {
		if (touchStartY.current === null || showComments || showDeleteConfirm || showReportModal) {
			touchStartY.current = null;
			touchStartX.current = null;
			return;
		}
		const diffY = touchStartY.current - e.changedTouches[0].clientY;
		const diffX = touchStartX.current !== null ? Math.abs(touchStartX.current - e.changedTouches[0].clientX) : 0;
		if (Math.abs(diffY) > 40 && Math.abs(diffY) > diffX * 1.15) {
			if (diffY > 0) handleScrollNext();
			else handleScrollPrev();
		}
		touchStartY.current = null;
		touchStartX.current = null;
	};
	const handleWheel = (e) => {
		if (showComments || showDeleteConfirm || showReportModal) return;
		const now = Date.now();
		if (now < wheelLockUntilRef.current) return;
		if (Math.abs(e.deltaY) < 28) return;
		wheelLockUntilRef.current = now + 420;
		if (e.deltaY > 0) handleScrollNext();
		else handleScrollPrev();
	};
	const toggleLike = async () => {
		const v = currentVideo;
		if (!v) return;
		const optimisticLiked = !v.isLiked;
		const optimisticCount = optimisticLiked ? v.likesCount + 1 : Math.max(0, v.likesCount - 1);
		const optimisticVideo = {
			...v,
			isLiked: optimisticLiked,
			likesCount: optimisticCount
		};
		setFeedVideos((prev) => prev.map((item) => item.id === v.id ? optimisticVideo : item));
		onUpdateVideo?.(optimisticVideo);
		try {
			const result = await toggleReelLike(v, currentUser.id);
			const syncedVideo = {
				...v,
				isLiked: result.liked,
				likesCount: typeof result.likesCount === "number" ? result.likesCount : optimisticCount
			};
			setFeedVideos((prev) => prev.map((item) => item.id === v.id ? syncedVideo : item));
			onUpdateVideo?.(syncedVideo);
		} catch {
			showToast("Could not sync like right now.");
		}
	};
	const toggleRepost = () => {
		const v = currentVideo;
		if (!v) return;
		const isNowReposted = !v.isReposted;
		const updatedCount = isNowReposted ? v.repostsCount + 1 : Math.max(0, v.repostsCount - 1);
		const updatedVideo = {
			...v,
			isReposted: isNowReposted,
			repostsCount: updatedCount
		};
		setFeedVideos((prev) => prev.map((item) => item.id === v.id ? updatedVideo : item));
		onUpdateVideo?.(updatedVideo);
		showToast(isNowReposted ? "Reel reposted!" : "Repost removed");
	};
	const handleShareReel = async () => {
		if (!currentVideo) return;
		const shareUrl = `${window.location.origin}/?reel=${currentVideo.id}`;
		try {
			if (navigator.share) await navigator.share({
				title: `${currentVideo.creator.name} on Lenzo Party`,
				text: currentVideo.description,
				url: shareUrl
			});
			else if (navigator.clipboard) {
				await navigator.clipboard.writeText(shareUrl);
				showToast("Reel link copied to clipboard!");
			}
			await incrementReelShare(currentVideo.id, currentVideo.sourceCollection);
			setFeedVideos((prev) => prev.map((item) => item.id === currentVideo.id ? {
				...item,
				sharesCount: (item.sharesCount || 0) + 1
			} : item));
		} catch {}
	};
	const handleAddComment = async (e) => {
		if (e) e.preventDefault();
		if (!commentInput.trim() || !currentVideo || isPostingComment) return;
		setIsPostingComment(true);
		try {
			await addReelComment({
				reelId: currentVideo.id,
				user: currentUser,
				text: commentInput.trim(),
				sourceCollection: currentVideo.sourceCollection
			});
			setCommentInput("");
			setFeedVideos((prev) => prev.map((v) => v.id === currentVideo.id ? {
				...v,
				commentsCount: (v.commentsCount || 0) + 1
			} : v));
		} catch (err) {
			showToast(err?.message || "Failed to post comment.");
		} finally {
			setIsPostingComment(false);
		}
	};
	const handleConfirmDeleteReel = async () => {
		if (!currentVideo || !isOwnVideo || isDeleting) return;
		setIsDeleting(true);
		try {
			await deleteOwnReel(currentVideo);
			const deletedId = currentVideo.id;
			setFeedVideos((prev) => prev.filter((item) => item.id !== deletedId));
			onDeleteVideo?.(deletedId);
			setShowDeleteConfirm(false);
			setActiveVideoIndex((idx) => Math.max(0, Math.min(idx, feedVideos.length - 2)));
			showToast("Reel permanently deleted from Storage & Feed.");
		} catch (err) {
			showToast(err?.message || "Failed to delete reel.");
		} finally {
			setIsDeleting(false);
		}
	};
	const handleSubmitReport = async (e) => {
		e.preventDefault();
		if (!currentVideo || isSubmittingReport) return;
		setIsSubmittingReport(true);
		try {
			await submitContentReport({
				targetType: "reel",
				targetId: currentVideo.id,
				targetOwnerUid: currentVideo.creatorUid || currentVideo.creator.id,
				reason: reportReason,
				details: reportDetails
			});
			setShowReportModal(false);
			setReportDetails("");
			showToast("Report submitted. Thank you for keeping Lenzo Party safe.");
		} catch (err) {
			showToast(err?.message || "Could not submit report.");
		} finally {
			setIsSubmittingReport(false);
		}
	};
	const handleScrollNext = () => {
		if (isEndOfFeed) {
			setIsEndOfFeed(false);
			setActiveVideoIndex(0);
			return;
		}
		if (activeVideoIndex < feedVideos.length - 1) setActiveVideoIndex(activeVideoIndex + 1);
		else if (hasMoreVideos && onLoadMoreVideos) onLoadMoreVideos();
		else setIsEndOfFeed(true);
	};
	const handleScrollPrev = () => {
		if (isEndOfFeed) {
			setIsEndOfFeed(false);
			return;
		}
		if (activeVideoIndex > 0) setActiveVideoIndex(activeVideoIndex - 1);
	};
	if (!currentVideo) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "relative w-full h-[calc(100dvh-64px-var(--safe-bottom))] md:h-dvh-screen bg-[#090611] overflow-hidden select-none animate-fade-in flex flex-col items-center justify-center p-6 safe-pt-4 text-center",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "w-16 h-16 rounded-2xl bg-[#160C25] border border-white/10 flex items-center justify-center mb-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "w-7 h-7 text-[#F328D5]" })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "text-lg font-extrabold text-white font-display",
				children: "No Reels Yet"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs text-[#B9AECF] mt-1 max-w-xs",
				children: "Reels uploaded by creators to Firebase Storage appear here in real time."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				onClick: onUploadClick,
				className: "mt-5 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#8B20FF] to-[#F328D5] text-white text-xs font-extrabold shadow-lg active:scale-95 transition-transform flex items-center gap-1.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "w-4 h-4" }), "Upload Reel"]
			})
		]
	});
	if (isEndOfFeed) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		onTouchStart: handleTouchStart,
		onTouchEnd: handleTouchEnd,
		onWheel: handleWheel,
		className: "relative w-full h-[calc(100dvh-64px-var(--safe-bottom))] md:h-dvh-screen bg-[#090611] overflow-hidden select-none animate-fade-in flex flex-col justify-between px-4 pb-6 safe-pt-3 text-center",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative z-30 flex items-center justify-between gap-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => setIsEndOfFeed(false),
						className: "w-9 h-9 rounded-full bg-black/40 backdrop-blur-md border border-white/10 flex items-center justify-center text-white",
						children: "‹"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center bg-black/40 backdrop-blur-md border border-white/15 rounded-full p-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "px-4 py-1.5 rounded-full text-xs font-black bg-gradient-to-r from-[#8B20FF] to-[#F328D5] text-white",
							children: "For You"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "px-4 py-1.5 rounded-full text-xs font-black text-[#B9AECF]",
							children: "Following"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-9 h-9" })
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative z-20 flex flex-col items-center my-auto space-y-5 max-w-sm mx-auto",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "relative w-28 h-28 rounded-3xl bg-gradient-to-tr from-[#3B82F6]/20 via-[#8B20FF]/30 to-[#F328D5]/20 border-2 border-[#8B20FF] p-4 flex flex-col items-center justify-center text-white shadow-[0_0_35px_rgba(139,32,255,0.45)]",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "w-12 h-12 rounded-2xl bg-gradient-to-tr from-[#8B20FF] to-[#F328D5] flex items-center justify-center text-white shadow-lg",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "w-6 h-6 fill-white ml-0.5" })
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-2xl font-black text-white font-display tracking-tight mb-2",
						children: "You're All Caught Up"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-[#B9AECF] leading-relaxed",
						children: "Load more reels or replay from the top."
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "w-full space-y-2.5",
						children: [hasMoreVideos && onLoadMoreVideos && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							onClick: () => {
								setIsEndOfFeed(false);
								onLoadMoreVideos();
							},
							disabled: isLoadingMore,
							className: "w-full py-3 rounded-full bg-white/10 hover:bg-white/15 border border-white/15 text-white font-extrabold text-sm flex items-center justify-center gap-2",
							children: [isLoadingMore && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-4 h-4 animate-spin" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Load More Reels" })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: () => {
								setIsEndOfFeed(false);
								setActiveVideoIndex(0);
							},
							className: "w-full py-3 rounded-full bg-gradient-to-r from-[#8B20FF] via-[#a825e6] to-[#F328D5] hover:opacity-95 text-white font-extrabold text-sm shadow-lg shadow-[#8B20FF]/30 active:scale-95 transition-all",
							children: "Replay Feed"
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "pb-4" })
		]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		"data-ptr-block": activeVideoIndex > 0 ? "true" : void 0,
		onTouchStart: handleTouchStart,
		onTouchEnd: handleTouchEnd,
		onWheel: handleWheel,
		className: "relative w-full h-[calc(100dvh-64px-var(--safe-bottom))] md:h-dvh-screen bg-black overflow-hidden select-none animate-fade-in flex flex-col justify-between",
		children: [
			toastMessage && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "absolute safe-top-offset-16 left-1/2 -translate-x-1/2 z-50 bg-[#8B20FF] text-white text-xs font-bold py-2 px-4 rounded-full shadow-lg shadow-[#8B20FF]/50 animate-fade-in pointer-events-none whitespace-nowrap",
				children: toastMessage
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FullScreenGiftOverlay, {
				latestEvent: activeGiftCelebration || null,
				positionMode: "absolute",
				scopeId: "videos",
				onEventFinished: onGiftCelebrationFinished
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "absolute top-0 left-0 right-0 z-30 flex items-center justify-between gap-2 px-3 sm:px-4 pb-3 safe-pt-3 pointer-events-auto",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: handleScrollPrev,
						disabled: activeVideoIndex === 0,
						className: `w-8 h-8 sm:w-9 sm:h-9 shrink-0 rounded-full bg-black/40 backdrop-blur-md border border-white/10 flex items-center justify-center text-white transition-opacity ${activeVideoIndex === 0 ? "opacity-30 cursor-not-allowed" : "hover:bg-black/60"}`,
						title: "Previous Reel",
						children: "‹"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center bg-black/40 backdrop-blur-md border border-white/15 rounded-full p-1 shadow-lg shrink-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: () => setActiveTab("foryou"),
							className: `px-3 sm:px-4 py-1 sm:py-1.5 rounded-full text-xs font-black transition-all ${activeTab === "foryou" ? "bg-gradient-to-r from-[#8B20FF] to-[#F328D5] text-white shadow-md shadow-[#F328D5]/30" : "text-[#B9AECF] hover:text-white"}`,
							children: "For You"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: () => setActiveTab("following"),
							className: `px-3 sm:px-4 py-1 sm:py-1.5 rounded-full text-xs font-black transition-all ${activeTab === "following" ? "bg-gradient-to-r from-[#8B20FF] to-[#F328D5] text-white shadow-md shadow-[#F328D5]/30" : "text-[#B9AECF] hover:text-white"}`,
							children: "Following"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex items-center gap-1.5 shrink-0",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: onUploadClick,
							className: "w-9 h-9 rounded-full bg-gradient-to-r from-[#8B20FF] to-[#F328D5] flex items-center justify-center text-white shadow-md active:scale-95 transition-transform",
							title: "Upload Reel",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "w-4 h-4 stroke-[3]" })
						})
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				onClick: handleVideoSurfaceTap,
				className: "relative flex-1 w-full h-full flex items-center justify-center overflow-hidden cursor-pointer bg-black",
				children: [
					isCurrentVideoPlayable ? resolvedVideoSrc ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("video", {
						ref: videoRef,
						src: resolvedVideoSrc,
						poster: currentVideo.thumbnailUrl && currentVideo.thumbnailUrl !== currentVideo.videoUrl && !isFirestoreChunkedVideoUrl(currentVideo.thumbnailUrl) ? currentVideo.thumbnailUrl : void 0,
						autoPlay: true,
						loop: true,
						playsInline: true,
						preload: "auto",
						onLoadStart: () => setIsVideoLoading(true),
						onLoadedData: () => {
							setIsVideoLoading(false);
							setVideoLoadError(null);
						},
						onCanPlay: (e) => {
							setIsVideoLoading(false);
							setVideoLoadError(null);
							if (isPlaying && e.currentTarget.paused) e.currentTarget.play().catch(() => {
								e.currentTarget.muted = true;
								e.currentTarget.play().catch(() => {});
							});
						},
						onWaiting: () => setIsVideoLoading(true),
						onPlaying: () => {
							setIsVideoLoading(false);
							setVideoLoadError(null);
						},
						onError: () => {
							setIsVideoLoading(false);
							setVideoLoadError("Video playback error. Tap to retry.");
						},
						onTimeUpdate: (e) => {
							const el = e.currentTarget;
							if (el.duration && Number.isFinite(el.duration) && el.duration > 0) setPlaybackProgress(Math.min(100, el.currentTime / el.duration * 100));
						},
						className: "w-full h-full object-cover"
					}, `${currentVideo.id}_${videoRetryNonce}`) : currentVideo.thumbnailUrl && !isFirestoreChunkedVideoUrl(currentVideo.thumbnailUrl) ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: currentVideo.thumbnailUrl,
						alt: currentVideo.description,
						className: "w-full h-full object-cover filter brightness-90"
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-full h-full bg-[#090611]" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: currentVideo.thumbnailUrl && !isFirestoreChunkedVideoUrl(currentVideo.thumbnailUrl) ? currentVideo.thumbnailUrl : currentVideo.videoUrl,
						alt: currentVideo.description,
						className: "w-full h-full object-cover filter brightness-95"
					}),
					isCurrentVideoPlayable && isVideoLoading && !videoLoadError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "absolute inset-0 flex items-center justify-center pointer-events-none z-20",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "w-12 h-12 rounded-full bg-black/55 backdrop-blur-md border border-white/15 flex items-center justify-center",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-6 h-6 text-[#FA26A0] animate-spin" })
						})
					}),
					videoLoadError && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						onClick: (e) => {
							e.stopPropagation();
							setVideoLoadError(null);
							setVideoRetryNonce((n) => n + 1);
						},
						className: "absolute inset-0 flex flex-col items-center justify-center gap-3 bg-black/70 backdrop-blur-sm z-25 px-6 text-center",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "w-14 h-14 rounded-full bg-[#FA26A0]/20 border border-[#FA26A0]/50 flex items-center justify-center text-[#FA26A0]",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: "w-6 h-6" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-bold text-white max-w-xs",
								children: videoLoadError
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "px-4 py-1.5 rounded-full bg-[#FA26A0] text-white text-xs font-extrabold",
								children: "Retry Video"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-b from-black/55 via-transparent to-black/85 pointer-events-none" }),
					!isPlaying && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "absolute inset-0 flex items-center justify-center pointer-events-none z-20",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "w-16 h-16 rounded-full bg-black/50 backdrop-blur-md flex items-center justify-center text-white border border-white/20",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "w-8 h-8 fill-white ml-1" })
						})
					}),
					floatingHearts.map((h) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "absolute pointer-events-none text-4xl animate-float-heart drop-shadow-[0_0_12px_#F328D5] z-30",
						style: {
							left: `${h.x}%`,
							top: `${h.y}%`
						},
						children: "💖"
					}, h.id)),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "hidden md:flex flex-col gap-2 absolute right-24 top-1/2 -translate-y-1/2 z-30",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: (e) => {
								e.stopPropagation();
								handleScrollPrev();
							},
							disabled: activeVideoIndex === 0,
							className: "w-10 h-10 rounded-full bg-black/60 border border-white/15 flex items-center justify-center text-white hover:bg-[#8B20FF] disabled:opacity-35",
							children: "▲"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: (e) => {
								e.stopPropagation();
								handleScrollNext();
							},
							className: "w-10 h-10 rounded-full bg-black/60 border border-white/15 flex items-center justify-center text-white hover:bg-[#F328D5]",
							children: "▼"
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "absolute right-3.5 bottom-24 sm:bottom-28 z-30 flex flex-col items-center gap-3.5 pointer-events-auto",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "relative mb-1",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							onClick: () => onSelectUser(currentVideo.creator),
							className: "cursor-pointer hover:scale-105 transition-transform",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AvatarWithFrame, {
								avatar: currentVideo.creator.avatar,
								name: currentVideo.creator.name,
								level: currentVideo.creator.level || 0,
								size: "md"
							})
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						onClick: () => void toggleLike(),
						className: "flex flex-col items-center group active:scale-75 transition-transform",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: `w-11 h-11 rounded-full bg-black/45 backdrop-blur-md border border-white/15 flex items-center justify-center transition-colors ${currentVideo.isLiked ? "text-rose-500" : "text-white"}`,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, { className: `w-6 h-6 ${currentVideo.isLiked ? "fill-rose-500 stroke-rose-500" : "stroke-[2]"}` })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-[11px] font-bold text-white mt-1 font-mono",
							children: formatCompactCount(currentVideo.likesCount)
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						onClick: () => setShowComments(true),
						className: "flex flex-col items-center group active:scale-75 transition-transform",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "w-11 h-11 rounded-full bg-black/45 backdrop-blur-md border border-white/15 flex items-center justify-center text-white",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "w-6 h-6 stroke-[2]" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-[11px] font-bold text-white mt-1 font-mono",
							children: formatCompactCount(currentVideo.commentsCount)
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						onClick: toggleRepost,
						className: "flex flex-col items-center group active:scale-75 transition-transform",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: `w-11 h-11 rounded-full bg-black/45 backdrop-blur-md border border-white/15 flex items-center justify-center transition-colors ${currentVideo.isReposted ? "text-[#06B6D4]" : "text-white"}`,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Repeat2, { className: "w-6 h-6 stroke-[2]" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-[11px] font-bold text-white mt-1 font-mono",
							children: formatCompactCount(currentVideo.repostsCount)
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						onClick: () => onOpenGiftShop(currentVideo.creator),
						className: "flex flex-col items-center group active:scale-75 transition-transform",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "w-11 h-11 rounded-full bg-gradient-to-tr from-[#8B20FF] via-[#F328D5] to-[#FFC84A] flex items-center justify-center text-white shadow-lg shadow-[#F328D5]/40",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gift, { className: "w-5 h-5 stroke-[2.2]" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-[11px] font-bold text-[#FFC84A] mt-1",
							children: "Gift"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						onClick: () => void handleShareReel(),
						className: "flex flex-col items-center group active:scale-75 transition-transform",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "w-11 h-11 rounded-full bg-black/45 backdrop-blur-md border border-white/15 flex items-center justify-center text-white",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Share2, { className: "w-5 h-5 stroke-[2]" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-[11px] font-bold text-white mt-1 font-mono",
							children: formatCompactCount(currentVideo.sharesCount || 0)
						})]
					}),
					isOwnVideo ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						onClick: () => setShowDeleteConfirm(true),
						className: "flex flex-col items-center group active:scale-75 transition-transform",
						title: "Delete Your Reel",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "w-10 h-10 rounded-full bg-rose-600/35 hover:bg-rose-600/60 backdrop-blur-md border border-rose-400/40 flex items-center justify-center text-rose-200",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-4 h-4" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-[10px] font-bold text-rose-300 mt-1",
							children: "Delete"
						})]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						onClick: () => setShowReportModal(true),
						className: "flex flex-col items-center group active:scale-75 transition-transform",
						title: "Report Reel",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "w-10 h-10 rounded-full bg-black/45 hover:bg-amber-500/25 backdrop-blur-md border border-white/15 flex items-center justify-center text-white/75 hover:text-amber-300",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flag, { className: "w-4 h-4" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-[10px] font-bold text-white/70 mt-1",
							children: "Report"
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative z-30 p-4 pb-6 pr-20 max-w-lg pointer-events-auto",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2 mb-2 flex-wrap",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								onClick: () => onSelectUser(currentVideo.creator),
								className: "text-sm font-black text-white hover:underline cursor-pointer",
								children: currentVideo.creator.name
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs text-[#B9AECF] font-mono",
								children: currentVideo.creator.username
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "inline-flex items-center gap-1 text-[10px] text-white/70 bg-black/40 px-2 py-0.5 rounded-full border border-white/10",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "w-3 h-3" }), formatCompactCount(currentVideo.viewsCount || 0)]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-white/95 line-clamp-2 leading-relaxed mb-2 drop-shadow",
						children: currentVideo.description
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex flex-wrap gap-1.5 mb-2.5",
						children: currentVideo.hashtags.map((tag) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-xs font-bold text-[#FFC84A]",
							children: tag
						}, tag))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between gap-2 text-xs text-white/80",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2 min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Music, { className: "w-3.5 h-3.5 text-[#F328D5] shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[11px] font-mono truncate",
								children: currentVideo.musicTitle
							})]
						}), hasMoreVideos && onLoadMoreVideos && activeVideoIndex >= feedVideos.length - 2 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: onLoadMoreVideos,
							disabled: isLoadingMore,
							className: "shrink-0 px-2.5 py-1 rounded-full bg-white/15 hover:bg-white/25 text-[10px] font-bold text-white",
							children: isLoadingMore ? "Loading..." : "Load More"
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "absolute bottom-0 left-0 right-0 z-30 h-1 bg-white/20",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "h-full bg-gradient-to-r from-[#8B20FF] via-[#F328D5] to-[#FFC84A] transition-all duration-150 shadow-[0_0_8px_#F328D5]",
					style: { width: `${playbackProgress}%` }
				})
			}),
			showComments && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				role: "dialog",
				"aria-modal": "true",
				className: "fixed inset-0 z-50 flex items-end justify-center bg-black/70 backdrop-blur-sm animate-fade-in",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "w-full max-w-lg bg-[#160C25] border-t border-white/15 rounded-t-3xl p-4 sm:p-5 h-[65vh] flex flex-col justify-between shadow-2xl",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between pb-3 border-b border-white/[0.08]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-sm font-bold text-white flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "w-4 h-4 text-[#F328D5]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
									"Comments (",
									comments.length,
									")"
								] })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: () => setShowComments(false),
								className: "text-[#B9AECF] hover:text-white",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex-1 overflow-y-auto space-y-3 py-3 pr-1 no-scrollbar",
							children: comments.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "h-full flex flex-col items-center justify-center text-center text-xs text-[#B9AECF]",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "No comments yet. Be the first to share a thought!" })
							}) : comments.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-start gap-3 text-xs",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: c.user.avatar || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80",
									alt: c.user.name,
									className: "w-8 h-8 rounded-full object-cover shrink-0 border border-white/10"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex-1 min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-bold text-white truncate",
											children: c.user.name
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[10px] text-[#B9AECF]",
											children: c.timestamp
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-white/90 mt-0.5 break-words",
										children: c.text
									})]
								})]
							}, c.id))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
							onSubmit: (e) => void handleAddComment(e),
							className: "flex items-center gap-2 pt-2 border-t border-white/[0.08]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "text",
								placeholder: "Add a comment...",
								value: commentInput,
								onChange: (e) => setCommentInput(e.target.value),
								maxLength: 400,
								className: "flex-1 bg-black/50 border border-white/15 rounded-full px-4 py-2 text-xs text-white placeholder-[#B9AECF] outline-none focus:border-[#F328D5]"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "submit",
								disabled: !commentInput.trim() || isPostingComment,
								className: "px-4 py-2 rounded-full bg-gradient-to-r from-[#8B20FF] to-[#F328D5] text-white text-xs font-bold disabled:opacity-40",
								children: isPostingComment ? "..." : "Post"
							})]
						})
					]
				})
			}),
			showDeleteConfirm && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				role: "dialog",
				"aria-modal": "true",
				className: "fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "w-full max-w-xs bg-[#160C25] border border-rose-500/35 rounded-3xl p-5 text-center space-y-3.5 shadow-2xl",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "w-12 h-12 rounded-2xl bg-rose-500/15 text-rose-400 flex items-center justify-center mx-auto",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-5 h-5" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
							className: "text-base font-extrabold text-white",
							children: "Delete This Reel?"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-[#B9AECF] leading-relaxed",
							children: "This will permanently remove the video and thumbnail from Firebase Storage and Firestore."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex gap-2 pt-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								disabled: isDeleting,
								onClick: () => setShowDeleteConfirm(false),
								className: "flex-1 py-2.5 rounded-xl bg-white/10 text-white text-xs font-bold",
								children: "Cancel"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								disabled: isDeleting,
								onClick: () => void handleConfirmDeleteReel(),
								className: "flex-1 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-extrabold disabled:opacity-50",
								children: isDeleting ? "Deleting..." : "Delete"
							})]
						})
					]
				})
			}),
			showReportModal && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				role: "dialog",
				"aria-modal": "true",
				className: "fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					onSubmit: (e) => void handleSubmitReport(e),
					className: "w-full max-w-sm bg-[#160C25] border border-white/15 rounded-3xl p-5 space-y-3.5 shadow-2xl",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h4", {
								className: "text-base font-extrabold text-white flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flag, { className: "w-4 h-4 text-amber-400" }), "Report Reel"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setShowReportModal(false),
								className: "text-white/60 hover:text-white",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "space-y-1.5",
							children: [
								"Inappropriate content",
								"Spam or scam",
								"Harassment or hate speech",
								"Copyright violation"
							].map((reason) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setReportReason(reason),
								className: `w-full text-left px-3 py-2 rounded-xl text-xs font-semibold border transition-colors ${reportReason === reason ? "bg-[#8B20FF]/30 border-[#F328D5] text-white" : "bg-white/[0.04] border-white/10 text-[#B9AECF]"}`,
								children: reason
							}, reason))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
							rows: 2,
							placeholder: "Optional details...",
							value: reportDetails,
							onChange: (e) => setReportDetails(e.target.value),
							maxLength: 300,
							className: "w-full bg-black/40 border border-white/10 rounded-xl p-2.5 text-xs text-white placeholder-[#B9AECF]/50 outline-none"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setShowReportModal(false),
								className: "flex-1 py-2.5 rounded-xl bg-white/10 text-white text-xs font-bold",
								children: "Cancel"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "submit",
								disabled: isSubmittingReport,
								className: "flex-1 py-2.5 rounded-xl bg-gradient-to-r from-[#8B20FF] to-[#F328D5] text-white text-xs font-extrabold disabled:opacity-50",
								children: isSubmittingReport ? "Submitting..." : "Submit Report"
							})]
						})
					]
				})
			})
		]
	});
};
export { VideoFeedScreen };
