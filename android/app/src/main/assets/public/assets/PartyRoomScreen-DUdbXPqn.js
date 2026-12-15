import { r as __toESM } from "./rolldown-runtime-SbdDWaPq.js";
import { $n as require_react, $t as Flame, A as Square, An as Check, B as ShieldOff, Ct as Mail, Dt as LockOpen, Et as Lock, Gn as AtSign, Gt as Hand, Hn as Ban, I as SkipForward, Jn as ArrowRightLeft, K as Send, L as SkipBack, M as Smile, Ot as LoaderCircle, P as SlidersHorizontal, S as Trash2, Tn as CircleAlert, Tt as LogIn, U as Share2, V as ShieldCheck, W as Settings, Yn as ArrowLeft, _n as CornerUpLeft, b as TriangleAlert, c as Volume2, ct as Pause, d as Users, dt as Music2, en as Flag, fn as Disc3, g as UserCheck, gt as MicOff, h as UserPlus, ht as Mic, j as Sparkles, kn as ChevronDown, kt as ListMusic, m as UserMinus, mn as Crown, nt as Play, ot as Pencil, p as UserX, q as Search, qt as Gift, r as X, s as VolumeX, tt as Plus, vn as Copy, vt as MessageCircle, wt as LogOut, xn as Clock } from "./vendor-icons-BIibHCqH.js";
import { $r as sendChatMessage, Bt as formatRemainingKickTime, G as LevelBadge, Gr as buildDirectChatId, Gt as subscribeMyActiveRoomKicks, H as ModeratorActionPanel, Ht as kickUserFromRoom, Kt as unkickUserFromRoom, Lr as profileService, Lt as ROOM_KICK_OPTIONS, Or as submitContentReport, Rt as assignHostModerator, U as StaffRoleTag, Ut as removeHostModerator, Vt as getActiveKickForRoom, Wt as subscribeHostModerators, Yr as markDirectChatRead, c as partyRoomAudioEngine, d as SELECTABLE_PARTY_SEAT_COUNTS, f as getRequiredLevelForGuestSeats, h as sanitizeUserLevel, in as isGhostModeActive, l as PartyRoomSocketClient, m as normalizeGuestSeatCount, ni as subscribeChatMessages, nn as hasGhostSeatBypass, on as isVisiblyProtectedStaff, p as isGuestSeatLayoutUnlocked, ri as subscribeUserDirectConversations, s as GiftShopModal, si as FullScreenGiftOverlay, u as partyRoomService, zt as formatKickDurationLabel } from "./index-Bmt4YRX6.js";
import { E as auth } from "./adminAuth-C86lXIQk.js";
import { t as require_jsx_runtime } from "./vendor-react-Be9Enso3.js";
import { r as resolvePartyRoomTheme, t as PartyThemePicker } from "./PartyThemePicker-DoNSviM_.js";
import { n as releasePartyScreenWakeLock, t as acquirePartyScreenWakeLock } from "./screenWakeLock-BHEzzo7F.js";
import { c as preloadAllGiftAssets } from "./giftMediaCache-Cbikb6h6.js";
// src/components/party/PartyInboxDrawer.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
function getInitial$3(name) {
	const clean = (name || "U").trim();
	return clean ? clean.charAt(0).toUpperCase() : "U";
}
var PartyInboxDrawer = ({ isOpen, onClose, currentUser, conversations, participants, initialTargetUser = null }) => {
	const [activeTab, setActiveTab] = (0, import_react.useState)("chats");
	const [selectedUser, setSelectedUser] = (0, import_react.useState)(initialTargetUser);
	const [threadMessages, setThreadMessages] = (0, import_react.useState)([]);
	const [draftText, setDraftText] = (0, import_react.useState)("");
	const [sending, setSending] = (0, import_react.useState)(false);
	const [sendError, setSendError] = (0, import_react.useState)(null);
	const threadScrollRef = (0, import_react.useRef)(null);
	const isSignedIn = Boolean(auth.currentUser && auth.currentUser.uid === currentUser.id);
	(0, import_react.useEffect)(() => {
		if (isOpen) {
			if (initialTargetUser && initialTargetUser.id !== currentUser.id) setSelectedUser(initialTargetUser);
			else setSelectedUser(null);
			setSendError(null);
		}
	}, [
		isOpen,
		initialTargetUser,
		currentUser.id
	]);
	const activeChatId = (0, import_react.useMemo)(() => {
		if (!selectedUser) return null;
		return buildDirectChatId(currentUser.id, selectedUser.id);
	}, [currentUser.id, selectedUser]);
	(0, import_react.useEffect)(() => {
		if (!isOpen || !activeChatId || !selectedUser || !isSignedIn) {
			setThreadMessages([]);
			return;
		}
		const unsub = subscribeChatMessages(activeChatId, (msgs) => {
			setThreadMessages(msgs.filter((m) => !m.deletedForEveryone && !(Array.isArray(m.deletedForUsers) && m.deletedForUsers.includes(currentUser.id))));
		});
		markDirectChatRead(activeChatId, currentUser.id);
		return () => {
			unsub();
		};
	}, [
		isOpen,
		activeChatId,
		selectedUser,
		isSignedIn,
		currentUser.id
	]);
	(0, import_react.useEffect)(() => {
		const el = threadScrollRef.current;
		if (el) el.scrollTop = el.scrollHeight;
	}, [threadMessages.length, selectedUser?.id]);
	const roomPeers = (0, import_react.useMemo)(() => participants.filter((p) => p.user.id && p.user.id !== currentUser.id), [participants, currentUser.id]);
	const directConversations = (0, import_react.useMemo)(() => conversations.filter((c) => c.type !== "group" && c.user.id !== currentUser.id), [conversations, currentUser.id]);
	const handleSendDirectMessage = async (e) => {
		e.preventDefault();
		const clean = draftText.trim();
		if (!clean || !selectedUser || !activeChatId || sending) return;
		if (!isSignedIn) {
			setSendError("Sign in to your account to send private Inbox messages.");
			return;
		}
		setSending(true);
		setSendError(null);
		setDraftText("");
		try {
			if (!await sendChatMessage(activeChatId, {
				text: clean,
				senderId: currentUser.id,
				senderName: currentUser.name,
				senderAvatar: currentUser.avatar || "",
				senderDisplayId: currentUser.displayId || `LP${currentUser.id.slice(0, 6).toUpperCase()}`,
				senderVip: currentUser.vipLevel || 0,
				recipientId: selectedUser.id,
				recipientName: selectedUser.name,
				recipientAvatar: selectedUser.avatar || "",
				recipientDisplayId: selectedUser.displayId || `LP${selectedUser.id.slice(0, 6).toUpperCase()}`,
				type: "text"
			})) {
				setSendError("Could not deliver message. Please try again.");
				setDraftText(clean);
			}
		} catch {
			setSendError("Could not deliver message. Please try again.");
			setDraftText(clean);
		} finally {
			setSending(false);
		}
	};
	if (!isOpen) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fixed inset-0 z-50 bg-black/65 backdrop-blur-sm flex items-end sm:items-center justify-center",
		onClick: onClose,
		"data-testid": "party-inbox-backdrop",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			"data-testid": "party-inbox-drawer",
			className: "w-full max-w-md h-[78dvh] max-h-[640px] bg-[#160A2D]/95 backdrop-blur-xl border-t sm:border border-purple-300/25 rounded-t-3xl sm:rounded-3xl flex flex-col overflow-hidden shadow-2xl",
			onClick: (e) => e.stopPropagation(),
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "pt-2.5 pb-1 flex justify-center sm:hidden shrink-0",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-10 h-1 rounded-full bg-purple-200/25" })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "px-4 py-3 border-b border-purple-300/15 flex items-center justify-between gap-2 shrink-0",
					children: [selectedUser ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2.5 min-w-0 flex-1",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => {
									setSelectedUser(null);
									setSendError(null);
								},
								"data-testid": "party-inbox-back-btn",
								"aria-label": "Back to Inbox",
								className: "min-h-[38px] min-w-[38px] rounded-xl bg-white/[0.08] hover:bg-white/[0.14] flex items-center justify-center text-white shrink-0",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "w-4 h-4" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "w-9 h-9 rounded-full overflow-hidden bg-gradient-to-br from-[#8B20FF] to-[#FA26A0] flex items-center justify-center text-xs font-black shrink-0 ring-1 ring-purple-300/40",
								children: selectedUser.avatar ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: selectedUser.avatar,
									alt: selectedUser.name,
									referrerPolicy: "no-referrer",
									className: "w-full h-full object-cover"
								}) : getInitial$3(selectedUser.name)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0 flex-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm font-extrabold text-white truncate",
									children: selectedUser.name
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-[10px] text-emerald-300/90 flex items-center gap-1 truncate",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "w-2.5 h-2.5 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Private Inbox · Hidden from room chat" })]
								})]
							})
						]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2 min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "w-8 h-8 rounded-xl bg-gradient-to-br from-[#8B20FF] to-[#FA26A0] flex items-center justify-center shrink-0",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, { className: "w-4 h-4 text-white" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-sm font-extrabold text-white",
								children: "Private Inbox"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[10px] text-purple-200/70",
								children: "Direct messages stay in Inbox, not in room comments"
							})]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: onClose,
						"data-testid": "party-inbox-close-btn",
						"aria-label": "Close Inbox",
						className: "min-h-[38px] min-w-[38px] rounded-xl bg-white/[0.08] hover:bg-white/[0.14] flex items-center justify-center text-white/85 shrink-0",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
					})]
				}),
				!selectedUser ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "px-4 pt-2.5 pb-2 border-b border-purple-300/15 flex items-center gap-2 shrink-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						"data-testid": "party-inbox-tab-chats",
						onClick: () => setActiveTab("chats"),
						className: `flex-1 min-h-[38px] rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-colors ${activeTab === "chats" ? "bg-[#8B20FF] text-white shadow" : "bg-white/[0.06] text-purple-200/80 hover:bg-white/[0.11]"}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
							"Inbox (",
							directConversations.length,
							")"
						] })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						"data-testid": "party-inbox-tab-room",
						onClick: () => setActiveTab("room"),
						className: `flex-1 min-h-[38px] rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-colors ${activeTab === "room" ? "bg-[#8B20FF] text-white shadow" : "bg-white/[0.06] text-purple-200/80 hover:bg-white/[0.11]"}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
							"In Room (",
							roomPeers.length,
							")"
						] })]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex-1 overflow-y-auto p-3.5 space-y-2",
					children: [!isSignedIn && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "p-3 rounded-2xl bg-amber-500/15 border border-amber-400/35 text-xs text-amber-100",
						children: "Sign in with your Lenzo Party account to send and sync private Inbox messages."
					}), activeTab === "chats" ? directConversations.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "py-10 text-center space-y-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, { className: "w-8 h-8 text-purple-300/45 mx-auto" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-bold text-white/85",
								children: "No Inbox chats yet"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] text-purple-200/65 max-w-[240px] mx-auto",
								children: "Switch to “In Room” to message anyone currently in this Party Room privately."
							}),
							roomPeers.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setActiveTab("room"),
								className: "mt-2 px-4 py-2 rounded-xl bg-gradient-to-r from-[#8B20FF] to-[#FA26A0] text-xs font-bold text-white",
								children: "Message Someone in Room"
							})
						]
					}) : directConversations.map((conv) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => setSelectedUser(conv.user),
						className: "w-full flex items-center justify-between gap-2.5 p-2.5 rounded-2xl bg-white/[0.05] hover:bg-white/[0.10] border border-purple-300/15 text-left transition-colors",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2.5 min-w-0 flex-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "w-10 h-10 rounded-full overflow-hidden bg-gradient-to-br from-[#8B20FF] to-[#FA26A0] flex items-center justify-center text-xs font-black shrink-0",
								children: conv.user.avatar ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: conv.user.avatar,
									alt: conv.user.name,
									referrerPolicy: "no-referrer",
									className: "w-full h-full object-cover"
								}) : getInitial$3(conv.user.name)
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0 flex-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs font-bold text-white truncate",
										children: conv.user.name
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[10px] text-purple-200/55 shrink-0 tabular-nums",
										children: conv.timestamp
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[11px] text-purple-200/75 truncate mt-0.5",
									children: conv.lastMessage
								})]
							})]
						}), conv.unreadCount > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "min-w-[20px] h-5 px-1.5 rounded-full bg-[#FA26A0] text-[10px] font-black text-white flex items-center justify-center shrink-0 tabular-nums",
							children: conv.unreadCount > 99 ? "99+" : conv.unreadCount
						})]
					}, conv.id)) : roomPeers.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-purple-200/65 text-center py-10",
						children: "No other participants in this Party Room right now."
					}) : roomPeers.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between gap-2.5 p-2.5 rounded-2xl bg-white/[0.05] border border-purple-300/15",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2.5 min-w-0 flex-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "w-10 h-10 rounded-full overflow-hidden bg-gradient-to-br from-[#8B20FF] to-[#FA26A0] flex items-center justify-center text-xs font-black shrink-0",
								children: p.user.avatar ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: p.user.avatar,
									alt: p.user.name,
									referrerPolicy: "no-referrer",
									className: "w-full h-full object-cover"
								}) : getInitial$3(p.user.name)
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0 flex-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs font-bold text-white truncate",
									children: p.user.name
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-[10px] text-purple-200/70",
									children: [p.role === "host" ? "Host" : p.role === "vip" ? "VIP Speaker" : p.role === "guest" && p.seatIndex !== null ? `Seat #${p.seatIndex + 1}` : "Listener", typeof p.user.level === "number" ? ` · LV.${p.user.level}` : ""]
								})]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							"data-testid": `party-inbox-dm-${p.user.id}`,
							onClick: () => setSelectedUser(p.user),
							className: "min-h-[36px] px-3 rounded-xl bg-gradient-to-r from-[#8B20FF] to-[#FA26A0] text-white text-[11px] font-bold flex items-center gap-1 shrink-0 active:scale-95 transition-transform",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Inbox" })]
						})]
					}, p.user.id))]
				})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						ref: threadScrollRef,
						"data-testid": "party-inbox-thread",
						className: "flex-1 overflow-y-auto px-3.5 py-3 space-y-2.5",
						children: !isSignedIn ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-3.5 rounded-2xl bg-amber-500/15 border border-amber-400/35 text-xs text-amber-100 text-center",
							children: [
								"Sign in with your account to send and read private Inbox messages with",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: selectedUser.name }),
								"."
							]
						}) : threadMessages.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "py-10 text-center space-y-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs font-bold text-white/85",
								children: ["Start a private Inbox chat with ", selectedUser.name]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] text-purple-200/65",
								children: "Messages sent here go straight to Inbox and never appear in the Party Room chat."
							})]
						}) : threadMessages.map((msg) => {
							const isMine = msg.senderId === currentUser.id;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: `flex ${isMine ? "justify-end" : "justify-start"}`,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: `max-w-[82%] rounded-2xl px-3 py-2 text-xs leading-snug break-words ${isMine ? "bg-gradient-to-br from-[#8B20FF] to-[#C026D3] text-white rounded-br-sm" : "bg-white/[0.10] border border-purple-300/20 text-white/95 rounded-bl-sm"}`,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: msg.text }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: `text-[9px] mt-1 tabular-nums ${isMine ? "text-white/70 text-right" : "text-purple-200/60"}`,
										children: msg.timestamp
									})]
								})
							}, msg.id);
						})
					}),
					sendError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "px-4 py-1.5 bg-rose-500/20 border-t border-rose-400/30 text-[11px] text-rose-100",
						children: sendError
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("form", {
						onSubmit: handleSendDirectMessage,
						className: "p-3 border-t border-purple-300/15 bg-[#120726]/90 shrink-0",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center rounded-2xl bg-white/[0.08] border border-purple-300/25 focus-within:border-purple-300/60 transition-colors pl-3.5 pr-1 py-1 gap-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "text",
								maxLength: 1e3,
								value: draftText,
								onChange: (e) => setDraftText(e.target.value),
								placeholder: `Message ${selectedUser.name} in Inbox...`,
								"data-testid": "party-inbox-input",
								className: "flex-1 min-w-0 h-9 bg-transparent text-xs text-white placeholder:text-purple-200/50 focus:outline-none"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "submit",
								disabled: !draftText.trim() || sending,
								"data-testid": "party-inbox-send-btn",
								"aria-label": "Send Inbox Message",
								className: "min-h-[38px] min-w-[38px] rounded-xl bg-gradient-to-br from-[#8B20FF] to-[#FA26A0] disabled:opacity-40 text-white flex items-center justify-center shrink-0 transition-opacity",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { className: "w-4 h-4" })
							})]
						})
					})
				] })
			]
		})
	});
};
// src/components/party/PartyYouTubeMusicPlayer.tsx
var ytApiPromise = null;
function loadYouTubeIframeApi() {
	if (typeof window === "undefined") return Promise.resolve();
	if (window.YT?.Player) return Promise.resolve();
	if (ytApiPromise) return ytApiPromise;
	ytApiPromise = new Promise((resolve) => {
		const finish = () => resolve();
		const prevReady = window.onYouTubeIframeAPIReady;
		window.onYouTubeIframeAPIReady = () => {
			try {
				prevReady?.();
			} catch {}
			finish();
		};
		if (!document.querySelector("script[src*=\"youtube.com/iframe_api\"]")) {
			const script = document.createElement("script");
			script.src = "https://www.youtube.com/iframe_api";
			script.async = true;
			script.onerror = () => {
				ytApiPromise = null;
				finish();
			};
			document.head.appendChild(script);
		}
		const poll = window.setInterval(() => {
			if (window.YT?.Player) {
				window.clearInterval(poll);
				finish();
			}
		}, 200);
		window.setTimeout(() => window.clearInterval(poll), 12e3);
	});
	return ytApiPromise;
}
function formatMusicTime(sec) {
	if (!Number.isFinite(sec) || sec <= 0) return "0:00";
	const total = Math.floor(sec);
	const hrs = Math.floor(total / 3600);
	const mins = Math.floor(total % 3600 / 60);
	const secs = total % 60;
	if (hrs > 0) return `${hrs}:${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
	return `${mins}:${String(secs).padStart(2, "0")}`;
}
function computeExpectedMusicPosition(musicState, clockOffsetMs = 0) {
	if (!musicState || !musicState.activeTrack) return 0;
	let pos = Number.isFinite(musicState.positionSec) ? Math.max(0, musicState.positionSec) : 0;
	if (musicState.status === "playing") {
		const refTime = musicState.serverTime || musicState.updatedAt || Date.now();
		const localNowAdjusted = Date.now() + clockOffsetMs;
		const elapsedSec = Math.max(0, (localNowAdjusted - refTime) / 1e3);
		pos += elapsedSec;
		if (musicState.activeTrack.durationSec > 0) pos = Math.min(musicState.activeTrack.durationSec, pos);
	}
	return pos;
}
var PartyYouTubeAudioSync = (0, import_react.forwardRef)(({ musicState, isSpeakerMuted, isLocalMusicMuted, localVolumePercent, canManage, onAutoplayBlockedChange, onTrackEnded, onProgressUpdate }, ref) => {
	const hostDivRef = (0, import_react.useRef)(null);
	const playerRef = (0, import_react.useRef)(null);
	const playerReadyRef = (0, import_react.useRef)(false);
	const loadedVideoIdRef = (0, import_react.useRef)(null);
	const clockOffsetMsRef = (0, import_react.useRef)(0);
	const latestStateRef = (0, import_react.useRef)(musicState);
	const endedGuardRef = (0, import_react.useRef)("");
	const autoplayTimerRef = (0, import_react.useRef)(null);
	const onAutoplayBlockedRef = (0, import_react.useRef)(onAutoplayBlockedChange);
	const onTrackEndedRef = (0, import_react.useRef)(onTrackEnded);
	const onProgressUpdateRef = (0, import_react.useRef)(onProgressUpdate);
	const canManageRef = (0, import_react.useRef)(canManage);
	(0, import_react.useEffect)(() => {
		onAutoplayBlockedRef.current = onAutoplayBlockedChange;
	}, [onAutoplayBlockedChange]);
	(0, import_react.useEffect)(() => {
		onTrackEndedRef.current = onTrackEnded;
	}, [onTrackEnded]);
	(0, import_react.useEffect)(() => {
		onProgressUpdateRef.current = onProgressUpdate;
	}, [onProgressUpdate]);
	(0, import_react.useEffect)(() => {
		canManageRef.current = canManage;
	}, [canManage]);
	(0, import_react.useEffect)(() => {
		latestStateRef.current = musicState;
		if (musicState?.serverTime && Number.isFinite(musicState.serverTime)) clockOffsetMsRef.current = musicState.serverTime - Date.now();
	}, [musicState]);
	const effectiveVolume = isSpeakerMuted || isLocalMusicMuted ? 0 : Math.max(0, Math.min(100, Math.round((musicState?.volume ?? 55) * localVolumePercent / 100)));
	const effectiveVolumeRef = (0, import_react.useRef)(effectiveVolume);
	effectiveVolumeRef.current = effectiveVolume;
	const applyVolumeToPlayer = (0, import_react.useCallback)(() => {
		const player = playerRef.current;
		if (!player || !playerReadyRef.current) return;
		try {
			const vol = effectiveVolumeRef.current;
			if (vol <= 0) {
				player.mute?.();
				player.setVolume?.(0);
			} else {
				player.unMute?.();
				player.setVolume?.(vol);
			}
		} catch {}
	}, []);
	const syncPlayerToState = (0, import_react.useCallback)((forceSeek = false) => {
		const player = playerRef.current;
		const ms = latestStateRef.current;
		if (!player || !playerReadyRef.current) return;
		const videoId = ms?.activeTrack?.youtubeVideoId || null;
		if (!ms || !videoId || ms.status === "idle" || ms.status === "stopped") {
			if (autoplayTimerRef.current) {
				clearTimeout(autoplayTimerRef.current);
				autoplayTimerRef.current = null;
			}
			onAutoplayBlockedRef.current?.(false);
			if (loadedVideoIdRef.current) {
				try {
					player.stopVideo?.();
				} catch {}
				loadedVideoIdRef.current = null;
			}
			return;
		}
		const targetPos = computeExpectedMusicPosition(ms, clockOffsetMsRef.current);
		applyVolumeToPlayer();
		try {
			if (loadedVideoIdRef.current !== videoId) {
				loadedVideoIdRef.current = videoId;
				endedGuardRef.current = "";
				if (ms.status === "playing") player.loadVideoById?.({
					videoId,
					startSeconds: Math.max(0, Math.floor(targetPos))
				});
				else player.cueVideoById?.({
					videoId,
					startSeconds: Math.max(0, Math.floor(targetPos))
				});
			} else {
				const currentPos = Number(player.getCurrentTime?.() || 0);
				const drift = Math.abs(currentPos - targetPos);
				if (forceSeek || drift > 2.4) player.seekTo?.(Math.max(0, targetPos), true);
				const ytState = player.getPlayerState?.();
				if (ms.status === "playing" && ytState !== 1 && ytState !== 3) player.playVideo?.();
				else if (ms.status === "paused" && ytState === 1) player.pauseVideo?.();
			}
			if (autoplayTimerRef.current) clearTimeout(autoplayTimerRef.current);
			if (ms.status === "playing") autoplayTimerRef.current = setTimeout(() => {
				const p = playerRef.current;
				const currentMs = latestStateRef.current;
				if (!p || !playerReadyRef.current || currentMs?.status !== "playing") return;
				const st = p.getPlayerState?.();
				if (st !== 1 && st !== 3) onAutoplayBlockedRef.current?.(true);
			}, 1800);
			else onAutoplayBlockedRef.current?.(false);
		} catch {}
	}, [applyVolumeToPlayer]);
	(0, import_react.useImperativeHandle)(ref, () => ({ unlockPlayback: () => {
		const player = playerRef.current;
		onAutoplayBlockedRef.current?.(false);
		if (!player || !playerReadyRef.current) return;
		try {
			applyVolumeToPlayer();
			const ms = latestStateRef.current;
			if (ms?.status === "playing" && ms.activeTrack?.youtubeVideoId) {
				const targetPos = computeExpectedMusicPosition(ms, clockOffsetMsRef.current);
				player.seekTo?.(Math.max(0, targetPos), true);
				player.playVideo?.();
			}
		} catch {}
	} }), [applyVolumeToPlayer]);
	const activeVideoId = musicState?.activeTrack?.youtubeVideoId || null;
	(0, import_react.useEffect)(() => {
		if (!activeVideoId) return;
		if (playerRef.current) {
			syncPlayerToState(false);
			return;
		}
		let cancelled = false;
		loadYouTubeIframeApi().then(() => {
			if (cancelled || !hostDivRef.current || !window.YT?.Player || playerRef.current) return;
			const mountEl = document.createElement("div");
			hostDivRef.current.innerHTML = "";
			hostDivRef.current.appendChild(mountEl);
			const initialMs = latestStateRef.current;
			const startSec = Math.max(0, Math.floor(computeExpectedMusicPosition(initialMs, clockOffsetMsRef.current)));
			const startVid = initialMs?.activeTrack?.youtubeVideoId || activeVideoId;
			loadedVideoIdRef.current = startVid;
			playerRef.current = new window.YT.Player(mountEl, {
				width: "200",
				height: "112",
				videoId: startVid,
				playerVars: {
					autoplay: initialMs?.status === "playing" ? 1 : 0,
					controls: 0,
					disablekb: 1,
					fs: 0,
					iv_load_policy: 3,
					modestbranding: 1,
					playsinline: 1,
					rel: 0,
					start: startSec,
					origin: window.location.origin
				},
				events: {
					onReady: () => {
						if (cancelled) return;
						playerReadyRef.current = true;
						applyVolumeToPlayer();
						syncPlayerToState(true);
					},
					onStateChange: (event) => {
						if (cancelled) return;
						const st = event?.data;
						if (st === 1) onAutoplayBlockedRef.current?.(false);
						else if (st === 0) {
							const curMs = latestStateRef.current;
							const key = `${curMs?.activeTrack?.youtubeVideoId || ""}:${curMs?.updatedAt || 0}`;
							if (canManageRef.current && curMs?.status === "playing" && endedGuardRef.current !== key) {
								endedGuardRef.current = key;
								onTrackEndedRef.current?.();
							}
						}
					},
					onError: () => {
						const curMs = latestStateRef.current;
						if (canManageRef.current && curMs?.status === "playing" && (curMs.queue?.length || 0) > 1) onTrackEndedRef.current?.();
					}
				}
			});
		});
		return () => {
			cancelled = true;
		};
	}, [
		activeVideoId,
		applyVolumeToPlayer,
		syncPlayerToState
	]);
	(0, import_react.useEffect)(() => {
		syncPlayerToState(false);
	}, [
		musicState?.status,
		musicState?.activeTrack?.youtubeVideoId,
		musicState?.positionSec,
		musicState?.updatedAt,
		musicState?.volume,
		syncPlayerToState
	]);
	(0, import_react.useEffect)(() => {
		applyVolumeToPlayer();
	}, [effectiveVolume, applyVolumeToPlayer]);
	(0, import_react.useEffect)(() => {
		const timer = setInterval(() => {
			const ms = latestStateRef.current;
			if (!ms || !ms.activeTrack || ms.status === "idle" || ms.status === "stopped") {
				onProgressUpdateRef.current?.(0, 0);
				return;
			}
			let pos = computeExpectedMusicPosition(ms, clockOffsetMsRef.current);
			let dur = ms.activeTrack.durationSec || 0;
			const p = playerRef.current;
			if (p && playerReadyRef.current) try {
				const ytDur = Number(p.getDuration?.() || 0);
				if (Number.isFinite(ytDur) && ytDur > 0) dur = ytDur;
				const ytCur = Number(p.getCurrentTime?.() || 0);
				if (p.getPlayerState?.() === 1 && Number.isFinite(ytCur) && ytCur >= 0) pos = ytCur;
			} catch {}
			onProgressUpdateRef.current?.(pos, dur);
		}, 500);
		return () => clearInterval(timer);
	}, []);
	(0, import_react.useEffect)(() => {
		return () => {
			if (autoplayTimerRef.current) clearTimeout(autoplayTimerRef.current);
			try {
				playerRef.current?.destroy?.();
			} catch {}
			playerRef.current = null;
			playerReadyRef.current = false;
			loadedVideoIdRef.current = null;
		};
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		"aria-hidden": "true",
		className: "pointer-events-none fixed -left-[9999px] -top-[9999px] w-[200px] h-[112px] opacity-0 overflow-hidden",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { ref: hostDivRef })
	});
});
PartyYouTubeAudioSync.displayName = "PartyYouTubeAudioSync";
var QUICK_GENRE_CHIPS = [
	{
		label: "Bollywood Hits",
		query: "Bollywood party hits songs"
	},
	{
		label: "Punjabi Beats",
		query: "Punjabi hits songs 2025"
	},
	{
		label: "Coke Studio",
		query: "Coke Studio Pakistan best songs"
	},
	{
		label: "Atif & Arijit",
		query: "Atif Aslam Arijit Singh songs"
	},
	{
		label: "Lofi Chill",
		query: "Lofi Hindi chill beats"
	},
	{
		label: "Sufi Night",
		query: "Qawwali Sufi songs Nusrat Fateh Ali Khan"
	},
	{
		label: "English Pop",
		query: "Top English pop party hits"
	}
];
var PartyYouTubeMusicDrawer = ({ isOpen, onClose, canManage, musicState, livePositionSec, liveDurationSec, isLocalMusicMuted, localVolumePercent, autoplayBlocked, onToggleLocalMusicMute, onChangeLocalVolume, onUnlockAutoplay, onMusicControl, onToast }) => {
	const [activeTab, setActiveTab] = (0, import_react.useState)("search");
	const [query, setQuery] = (0, import_react.useState)("");
	const [results, setResults] = (0, import_react.useState)([]);
	const [searching, setSearching] = (0, import_react.useState)(false);
	const [searchError, setSearchError] = (0, import_react.useState)(null);
	const [hasSearched, setHasSearched] = (0, import_react.useState)(false);
	const [busyAction, setBusyAction] = (0, import_react.useState)(null);
	const [draggingSeek, setDraggingSeek] = (0, import_react.useState)(null);
	const [roomVolDraft, setRoomVolDraft] = (0, import_react.useState)(musicState?.volume ?? 55);
	(0, import_react.useEffect)(() => {
		if (typeof musicState?.volume === "number") setRoomVolDraft(musicState.volume);
	}, [musicState?.volume]);
	const runSearch = (0, import_react.useCallback)(async (searchText) => {
		const clean = searchText.trim();
		if (!clean) return;
		setSearching(true);
		setSearchError(null);
		setHasSearched(true);
		try {
			const items = await partyRoomService.searchYouTube(clean);
			setResults(items);
			if (items.length === 0) setSearchError("No YouTube tracks found. Try another song name or paste a YouTube link.");
		} catch (err) {
			setSearchError(err?.message || "Could not reach YouTube search right now.");
		} finally {
			setSearching(false);
		}
	}, []);
	(0, import_react.useEffect)(() => {
		if (isOpen && !hasSearched && results.length === 0 && canManage) runSearch("Coke Studio Bollywood top songs");
	}, [
		isOpen,
		hasSearched,
		results.length,
		canManage,
		runSearch
	]);
	if (!isOpen) return null;
	const activeTrack = musicState?.activeTrack || null;
	const queue = musicState?.queue || [];
	const isPlaying = musicState?.status === "playing" && Boolean(activeTrack);
	const isPaused = musicState?.status === "paused" && Boolean(activeTrack);
	const effectiveDuration = Math.max(liveDurationSec, activeTrack?.durationSec || 0);
	const displayPos = draggingSeek !== null ? draggingSeek : livePositionSec;
	const execControl = async (key, payload, successMsg) => {
		if (busyAction) return;
		setBusyAction(key);
		try {
			await onMusicControl(payload);
			if (successMsg) onToast(successMsg);
		} catch (err) {
			onToast(err?.message || "Could not update room music.");
		} finally {
			setBusyAction(null);
		}
	};
	const handlePlayItem = (item) => {
		if (!canManage) {
			onToast("Only the Host can play or change room music.");
			return;
		}
		execControl(`play_${item.videoId}`, {
			action: "play_track",
			track: {
				id: `yt_${item.videoId}`,
				title: item.title,
				artist: item.artist,
				durationSec: item.durationSec,
				youtubeVideoId: item.videoId,
				thumbnailUrl: item.thumbnailUrl
			}
		}, `Now playing: ${item.title}`);
	};
	const handleEnqueueItem = (item) => {
		if (!canManage) {
			onToast("Only the Host can add songs to the queue.");
			return;
		}
		execControl(`queue_${item.videoId}`, {
			action: "enqueue",
			track: {
				id: `yt_${item.videoId}`,
				title: item.title,
				artist: item.artist,
				durationSec: item.durationSec,
				youtubeVideoId: item.videoId,
				thumbnailUrl: item.thumbnailUrl
			}
		}, `Added to queue: ${item.title}`);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fixed inset-0 z-50 bg-black/65 backdrop-blur-sm flex items-end sm:items-center justify-center",
		onClick: onClose,
		"data-testid": "party-music-drawer",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "w-full max-w-lg max-h-[86vh] flex flex-col bg-[#160A2D]/95 backdrop-blur-xl border-t sm:border border-purple-300/25 rounded-t-3xl sm:rounded-3xl overflow-hidden shadow-2xl",
			onClick: (e) => e.stopPropagation(),
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "shrink-0 flex items-center justify-between px-4 py-3.5 border-b border-purple-300/15 bg-gradient-to-r from-[#2A1154]/80 via-[#1C0B3B]/80 to-[#2F104A]/80",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2.5 min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "w-9 h-9 rounded-2xl bg-gradient-to-br from-rose-500 to-fuchsia-600 flex items-center justify-center shadow-lg shadow-rose-500/25 shrink-0",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Music2, { className: "w-4 h-4 text-white" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-sm font-extrabold text-white truncate",
								children: "YouTube Party Music"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[10px] text-purple-200/75 truncate",
								children: canManage ? "Search songs or paste any YouTube link · Synced for everyone" : "Live room music synced with the Host · Voice audio stays clear"
							})]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: onClose,
						"data-testid": "party-music-close-btn",
						className: "w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white/90 transition-colors",
						"aria-label": "Close Music Drawer",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
					})]
				}),
				autoplayBlocked && isPlaying && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: onUnlockAutoplay,
					className: "shrink-0 mx-4 mt-3 py-2 px-3 rounded-2xl bg-amber-500/20 border border-amber-300/40 text-amber-100 text-xs font-bold flex items-center justify-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Tap to Hear Synced YouTube Music" })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "shrink-0 px-4 pt-3 pb-2.5 border-b border-purple-300/15 bg-white/[0.03]",
					children: activeTrack ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2.5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "relative w-14 h-14 rounded-2xl overflow-hidden bg-black/50 border border-purple-300/25 shrink-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
										src: activeTrack.thumbnailUrl || `https://i.ytimg.com/vi/${activeTrack.youtubeVideoId}/hqdefault.jpg`,
										alt: activeTrack.title,
										referrerPolicy: "no-referrer",
										className: "w-full h-full object-cover"
									}), isPlaying && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "absolute bottom-1 right-1 px-1.5 py-0.5 rounded-md bg-rose-600/95 text-[8px] font-black tracking-wider uppercase text-white",
										children: "LIVE"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0 flex-1",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											"data-testid": "party-music-now-playing-title",
											className: "text-xs sm:text-sm font-extrabold text-white truncate",
											children: activeTrack.title
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[11px] text-purple-200/75 truncate",
											children: activeTrack.artist || "YouTube"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "mt-1 flex items-center gap-1.5 text-[10px] font-bold",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: `inline-flex items-center gap-1 ${isPlaying ? "text-emerald-300" : "text-amber-300"}`,
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Disc3, { className: `w-3 h-3 ${isPlaying ? "animate-spin" : ""}` }), isPlaying ? "Playing for all" : isPaused ? "Paused" : "Ready"]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-white/30",
													children: "·"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "text-purple-200/70 tabular-nums",
													children: [formatMusicTime(displayPos), effectiveDuration > 0 ? ` / ${formatMusicTime(effectiveDuration)}` : ""]
												})
											]
										})
									]
								})]
							}),
							effectiveDuration > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[10px] text-purple-200/70 tabular-nums w-9 text-right",
										children: formatMusicTime(displayPos)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "range",
										min: 0,
										max: Math.max(1, Math.floor(effectiveDuration)),
										value: Math.min(Math.floor(effectiveDuration), Math.floor(displayPos)),
										disabled: !canManage,
										onChange: (e) => setDraggingSeek(Number(e.target.value)),
										onMouseUp: (e) => {
											const val = Number(e.target.value);
											setDraggingSeek(null);
											if (canManage) execControl("seek", {
												action: "seek",
												positionSec: val
											});
										},
										onTouchEnd: (e) => {
											const val = Number(e.target.value);
											setDraggingSeek(null);
											if (canManage) execControl("seek", {
												action: "seek",
												positionSec: val
											});
										},
										className: "flex-1 h-1.5 accent-pink-500 cursor-pointer disabled:cursor-default",
										"aria-label": "Seek music position"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[10px] text-purple-200/70 tabular-nums w-9",
										children: formatMusicTime(effectiveDuration)
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between gap-2 pt-0.5",
								children: [canManage ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-1.5",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											disabled: Boolean(busyAction) || queue.length === 0,
											onClick: () => void execControl("prev", { action: "previous" }),
											className: "w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 disabled:opacity-40 flex items-center justify-center text-white transition-colors",
											"aria-label": "Previous track",
											title: "Previous",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SkipBack, { className: "w-4 h-4" })
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											disabled: Boolean(busyAction),
											"data-testid": "party-music-playpause-btn",
											onClick: () => void execControl("playpause", { action: isPlaying ? "pause" : "play" }),
											className: "w-10 h-10 rounded-full bg-gradient-to-r from-[#8B20FF] to-[#FA26A0] hover:brightness-110 disabled:opacity-50 flex items-center justify-center text-white shadow-lg shadow-fuchsia-600/30 transition-all",
											"aria-label": isPlaying ? "Pause music" : "Play music",
											children: isPlaying ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pause, { className: "w-4 h-4 fill-current" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "w-4 h-4 fill-current ml-0.5" })
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											disabled: Boolean(busyAction) || queue.length === 0,
											onClick: () => void execControl("next", { action: "next" }),
											className: "w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 disabled:opacity-40 flex items-center justify-center text-white transition-colors",
											"aria-label": "Next track",
											title: "Next",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SkipForward, { className: "w-4 h-4" })
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											disabled: Boolean(busyAction),
											"data-testid": "party-music-stop-btn",
											onClick: () => void execControl("stop", { action: "stop" }, "Music stopped."),
											className: "w-9 h-9 rounded-full bg-rose-500/20 hover:bg-rose-500/35 border border-rose-400/30 disabled:opacity-40 flex items-center justify-center text-rose-200 transition-colors",
											"aria-label": "Stop music",
											title: "Stop Music",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Square, { className: "w-3.5 h-3.5 fill-current" })
										})
									]
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[11px] font-semibold text-purple-200/75",
									children: "Host controls playback"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2 min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: onToggleLocalMusicMute,
										"data-testid": "party-music-local-mute-btn",
										className: `w-8 h-8 rounded-full flex items-center justify-center border transition-colors shrink-0 ${isLocalMusicMuted ? "bg-rose-500/25 border-rose-400/40 text-rose-200" : "bg-white/10 border-purple-300/25 text-purple-100 hover:bg-white/20"}`,
										title: isLocalMusicMuted ? "Unmute Music for Me" : "Mute Music for Me",
										"aria-label": isLocalMusicMuted ? "Unmute Music" : "Mute Music",
										children: isLocalMusicMuted ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VolumeX, { className: "w-4 h-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "w-4 h-4" })
									}), canManage ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-1.5",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[10px] font-bold text-purple-200/70 hidden sm:inline",
												children: "Room"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "range",
												min: 0,
												max: 100,
												value: roomVolDraft,
												onChange: (e) => setRoomVolDraft(Number(e.target.value)),
												onMouseUp: (e) => {
													const v = Number(e.target.value);
													execControl("vol", {
														action: "volume",
														volume: v
													});
												},
												onTouchEnd: (e) => {
													const v = Number(e.target.value);
													execControl("vol", {
														action: "volume",
														volume: v
													});
												},
												className: "w-20 sm:w-24 h-1.5 accent-purple-400 cursor-pointer",
												"aria-label": "Room music volume"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "text-[10px] font-bold text-purple-200/80 tabular-nums w-7 text-right",
												children: [roomVolDraft, "%"]
											})
										]
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "range",
											min: 0,
											max: 100,
											value: isLocalMusicMuted ? 0 : localVolumePercent,
											onChange: (e) => onChangeLocalVolume(Number(e.target.value)),
											className: "w-20 sm:w-24 h-1.5 accent-pink-400 cursor-pointer",
											"aria-label": "My music volume"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-[10px] font-bold text-purple-200/80 tabular-nums w-7 text-right",
											children: [isLocalMusicMuted ? 0 : localVolumePercent, "%"]
										})]
									})]
								})]
							})
						]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex items-center justify-between gap-3 py-1",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2.5 min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "w-11 h-11 rounded-2xl bg-white/[0.06] border border-purple-300/20 flex items-center justify-center shrink-0",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Music2, { className: "w-5 h-5 text-purple-300/75" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs font-bold text-white",
									children: "No Music Playing"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[11px] text-purple-200/65 truncate",
									children: canManage ? "Search YouTube below or paste a YouTube link to play for the room." : "When the Host plays a YouTube song, you will hear it live here."
								})]
							})]
						})
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "shrink-0 flex items-center gap-2 px-4 pt-2.5 pb-2 border-b border-purple-300/10",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => setActiveTab("search"),
						"data-testid": "party-music-tab-search",
						className: `flex-1 h-9 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-colors ${activeTab === "search" ? "bg-gradient-to-r from-[#8B20FF] to-[#FA26A0] text-white shadow" : "bg-white/[0.06] text-purple-200/80 hover:bg-white/[0.12]"}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "YouTube Search" })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => setActiveTab("queue"),
						"data-testid": "party-music-tab-queue",
						className: `flex-1 h-9 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-colors ${activeTab === "queue" ? "bg-gradient-to-r from-[#8B20FF] to-[#FA26A0] text-white shadow" : "bg-white/[0.06] text-purple-200/80 hover:bg-white/[0.12]"}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ListMusic, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
							"Queue (",
							queue.length,
							")"
						] })]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex-1 min-h-0 overflow-y-auto px-4 py-3 space-y-3",
					children: activeTab === "search" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
							onSubmit: (e) => {
								e.preventDefault();
								runSearch(query);
							},
							className: "flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "relative flex-1 min-w-0",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "w-4 h-4 text-purple-300/70 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										value: query,
										onChange: (e) => setQuery(e.target.value),
										"data-testid": "party-music-search-input",
										placeholder: "Search YouTube song or paste YouTube link...",
										className: "w-full h-10 pl-9 pr-8 rounded-xl bg-white/[0.08] border border-purple-300/25 text-xs text-white placeholder:text-purple-200/50 focus:outline-none focus:border-pink-400/70"
									}),
									query && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setQuery(""),
										className: "absolute right-2.5 top-1/2 -translate-y-1/2 text-purple-200/60 hover:text-white",
										"aria-label": "Clear search",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-3.5 h-3.5" })
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "submit",
								disabled: searching || !query.trim(),
								"data-testid": "party-music-search-submit",
								className: "h-10 px-4 rounded-xl bg-gradient-to-r from-[#8B20FF] to-[#FA26A0] disabled:opacity-45 text-xs font-extrabold text-white shrink-0 flex items-center gap-1.5",
								children: searching ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-3.5 h-3.5 animate-spin" }) : "Search"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar",
							children: QUICK_GENRE_CHIPS.map((chip) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => {
									setQuery(chip.label);
									runSearch(chip.query);
								},
								className: "shrink-0 px-2.5 py-1 rounded-lg bg-white/[0.07] hover:bg-white/[0.15] border border-purple-300/20 text-[11px] font-semibold text-purple-100 transition-colors",
								children: chip.label
							}, chip.label))
						}),
						searching ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "py-10 flex flex-col items-center justify-center gap-2 text-purple-200/70",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-6 h-6 animate-spin text-pink-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-semibold",
								children: "Searching YouTube..."
							})]
						}) : searchError ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "py-8 text-center text-xs text-purple-200/75",
							children: searchError
						}) : results.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "py-8 text-center text-xs text-purple-200/65",
							children: "Search any song, artist, or paste a YouTube URL to play live in your Party Room."
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "space-y-2",
							"data-testid": "party-music-search-results",
							children: results.map((item) => {
								const isCurrent = activeTrack?.youtubeVideoId === item.videoId;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									"data-testid": `party-music-result-${item.videoId}`,
									className: `flex items-center gap-2.5 p-2 rounded-2xl border transition-colors ${isCurrent ? "bg-fuchsia-500/20 border-fuchsia-400/45" : "bg-white/[0.05] border-purple-300/15 hover:bg-white/[0.09]"}`,
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "relative w-16 h-11 rounded-xl overflow-hidden bg-black/50 shrink-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
												src: item.thumbnailUrl,
												alt: item.title,
												referrerPolicy: "no-referrer",
												className: "w-full h-full object-cover"
											}), item.durationLabel && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "absolute bottom-0.5 right-0.5 px-1 py-0.2 rounded bg-black/80 text-[9px] font-bold text-white tabular-nums",
												children: item.durationLabel
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "min-w-0 flex-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs font-bold text-white line-clamp-1",
												children: item.title
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-[10px] text-purple-200/70 truncate",
												children: item.artist
											})]
										}),
										canManage && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-1 shrink-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												disabled: Boolean(busyAction),
												onClick: () => handleEnqueueItem(item),
												className: "w-8 h-8 rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center text-purple-100 transition-colors",
												title: "Add to Queue",
												"aria-label": `Add ${item.title} to queue`,
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "w-4 h-4" })
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												disabled: Boolean(busyAction),
												onClick: () => handlePlayItem(item),
												"data-testid": "party-music-result-play-btn",
												className: "h-8 px-2.5 rounded-xl bg-gradient-to-r from-[#8B20FF] to-[#FA26A0] hover:brightness-110 text-[11px] font-extrabold text-white flex items-center gap-1 transition-all",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "w-3 h-3 fill-current" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isCurrent && isPlaying ? "Playing" : "Play" })]
											})]
										})
									]
								}, item.videoId);
							})
						})
					] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2.5",
						children: [canManage && queue.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-[11px] font-bold text-purple-200/75",
								children: [
									queue.length,
									" track",
									queue.length === 1 ? "" : "s",
									" in room playlist"
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								disabled: Boolean(busyAction),
								onClick: () => void execControl("clear", { action: "clear_queue" }, "Playlist cleared."),
								className: "px-2.5 py-1 rounded-lg bg-rose-500/20 hover:bg-rose-500/35 text-[11px] font-bold text-rose-200 flex items-center gap-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-3 h-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Clear All" })]
							})]
						}), queue.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "py-10 text-center space-y-1.5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ListMusic, { className: "w-8 h-8 text-purple-300/40 mx-auto" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs font-bold text-white/85",
									children: "Queue is Empty"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[11px] text-purple-200/65",
									children: "Switch to YouTube Search to play or queue songs for the room."
								})
							]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "space-y-2",
							"data-testid": "party-music-queue-list",
							children: queue.map((track, idx) => {
								const isCurrent = idx === musicState?.currentIndex;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: `flex items-center gap-2.5 p-2 rounded-2xl border transition-colors ${isCurrent ? "bg-fuchsia-500/20 border-fuchsia-400/45" : "bg-white/[0.05] border-purple-300/15"}`,
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "w-5 text-center text-[11px] font-extrabold text-purple-200/70 tabular-nums shrink-0",
											children: idx + 1
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
											src: track.thumbnailUrl || `https://i.ytimg.com/vi/${track.youtubeVideoId}/hqdefault.jpg`,
											alt: track.title,
											referrerPolicy: "no-referrer",
											className: "w-12 h-9 rounded-lg object-cover bg-black/40 shrink-0"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "min-w-0 flex-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs font-bold text-white truncate",
												children: track.title
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-[10px] text-purple-200/70 truncate",
												children: [track.artist || "YouTube", track.durationSec > 0 ? ` · ${formatMusicTime(track.durationSec)}` : ""]
											})]
										}),
										canManage && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-1 shrink-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												disabled: Boolean(busyAction),
												onClick: () => void execControl(`playIdx_${idx}`, {
													action: "play_index",
													index: idx
												}),
												className: "w-8 h-8 rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center text-white",
												title: "Play this track",
												"aria-label": `Play ${track.title}`,
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "w-3.5 h-3.5 fill-current" })
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												disabled: Boolean(busyAction),
												onClick: () => void execControl(`rm_${idx}`, {
													action: "remove_from_queue",
													index: idx
												}),
												className: "w-8 h-8 rounded-xl bg-rose-500/15 hover:bg-rose-500/30 flex items-center justify-center text-rose-200",
												title: "Remove from queue",
												"aria-label": `Remove ${track.title}`,
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-3.5 h-3.5" })
											})]
										})
									]
								}, `${track.youtubeVideoId || track.id}_${idx}`);
							})
						})]
					})
				})
			]
		})
	});
};
// src/components/party/PartySeatEmblems.tsx
/**
* Concentric GPU-composited sound wave ripples radiating outward from an active speaker's seat.
*/
var SpeakingWaveRings = ({ tone = "emerald", level = 40, compact = false }) => {
	const intensity = Math.max(0, Math.min(100, level)) / 100;
	const maxScale = compact ? (1.36 + intensity * .14).toFixed(2) : (1.46 + intensity * .16).toFixed(2);
	const ringStyles = tone === "gold" ? {
		ring1: "border-emerald-300/95 shadow-[0_0_12px_rgba(52,211,153,0.75)]",
		ring2: "border-amber-300/85 shadow-[0_0_10px_rgba(251,191,36,0.55)]",
		ring3: "border-emerald-200/70"
	} : tone === "vip" ? {
		ring1: "border-emerald-300/95 shadow-[0_0_12px_rgba(52,211,153,0.75)]",
		ring2: "border-fuchsia-300/85 shadow-[0_0_10px_rgba(232,121,249,0.55)]",
		ring3: "border-emerald-200/70"
	} : {
		ring1: "border-emerald-300/95 shadow-[0_0_11px_rgba(52,211,153,0.75)]",
		ring2: "border-cyan-300/80 shadow-[0_0_8px_rgba(34,211,238,0.5)]",
		ring3: "border-emerald-200/65"
	};
	const ringInset = compact ? "inset-[10%]" : "inset-[8%]";
	const borderWidth = compact ? "border-[1.8px]" : "border-[2.2px]";
	const waveVar = { "--wave-max-scale": maxScale };
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
		"aria-hidden": "true",
		"data-testid": "seat-speaking-waves",
		className: "pointer-events-none absolute inset-0 flex items-center justify-center",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				style: {
					...waveVar,
					animationDelay: "0ms"
				},
				className: `absolute ${ringInset} rounded-full ${borderWidth} ${ringStyles.ring1} animate-speaker-wave-ring`
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				style: {
					...waveVar,
					animationDelay: "410ms"
				},
				className: `absolute ${ringInset} rounded-full ${borderWidth} ${ringStyles.ring2} animate-speaker-wave-ring`
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				style: {
					...waveVar,
					animationDelay: "820ms"
				},
				className: `absolute ${ringInset} rounded-full ${borderWidth} ${ringStyles.ring3} animate-speaker-wave-ring`
			})
		]
	});
};
/**
* Compact 3-bar live voice equalizer wave indicator shown next to an active speaker's name.
*/
var SpeakingWaveBars = ({ size = "xs", colorClass = "bg-emerald-300" }) => {
	const heightClass = size === "sm" ? "h-3" : "h-2.5";
	const barWidth = size === "sm" ? "w-[2.5px]" : "w-[2px]";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
		"aria-label": "Talking",
		"data-testid": "seat-speaking-bars",
		className: `inline-flex items-end gap-[1.5px] ${heightClass} shrink-0`,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				style: { animationDelay: "0ms" },
				className: `${barWidth} h-full rounded-full ${colorClass} animate-voice-wave-bar`
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				style: { animationDelay: "160ms" },
				className: `${barWidth} h-full rounded-full ${colorClass} animate-voice-wave-bar`
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				style: { animationDelay: "320ms" },
				className: `${barWidth} h-full rounded-full ${colorClass} animate-voice-wave-bar`
			})
		]
	});
};
/**
* Golden starburst / sun-crown halo frame matching the Host & VIP stage aesthetic.
*/
var StarburstAvatarFrame = ({ variant, speaking = false, speakingLevel = 0, sizeClass = "w-[74px] h-[74px] sm:w-[82px] sm:h-[82px]", children }) => {
	const gradId = `sb-grad-${variant}-${speaking ? "sp" : "idle"}`;
	const rays = 16;
	const cx = 50;
	const cy = 50;
	const outerR = 47;
	const innerR = 39.5;
	const pts = [];
	for (let i = 0; i < 32; i++) {
		const r = i % 2 === 0 ? outerR : innerR;
		const angle = Math.PI * i / rays - Math.PI / 2;
		pts.push(`${(cx + r * Math.cos(angle)).toFixed(2)},${(cy + r * Math.sin(angle)).toFixed(2)}`);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		"data-speaking": speaking ? "true" : "false",
		className: `relative ${sizeClass} flex items-center justify-center shrink-0`,
		children: [
			speaking && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SpeakingWaveRings, {
				tone: variant === "host" ? "gold" : "vip",
				level: speakingLevel
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `pointer-events-none absolute inset-0 rounded-full blur-md transition-opacity duration-200 ${speaking ? "bg-emerald-400/50 opacity-100 scale-110" : variant === "host" ? "bg-amber-400/30 opacity-90" : "bg-fuchsia-400/28 opacity-85"}` }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
				viewBox: "0 0 100 100",
				"aria-hidden": "true",
				className: `pointer-events-none absolute inset-0 w-full h-full transition-transform duration-200 ${speaking ? "scale-[1.05]" : ""}`,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("defs", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("linearGradient", {
						id: gradId,
						x1: "0%",
						y1: "0%",
						x2: "100%",
						y2: "100%",
						children: speaking ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
								offset: "0%",
								stopColor: "#6EE7B7"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
								offset: "50%",
								stopColor: "#FDE047"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
								offset: "100%",
								stopColor: "#34D399"
							})
						] }) : variant === "host" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
								offset: "0%",
								stopColor: "#FEF08A"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
								offset: "50%",
								stopColor: "#F59E0B"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
								offset: "100%",
								stopColor: "#D97706"
							})
						] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
								offset: "0%",
								stopColor: "#FDE68A"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
								offset: "50%",
								stopColor: "#E879F9"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
								offset: "100%",
								stopColor: "#9333EA"
							})
						] })
					}) }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("polygon", {
						points: pts.join(" "),
						fill: `url(#${gradId})`,
						fillOpacity: .28,
						stroke: `url(#${gradId})`,
						strokeWidth: 2.2,
						strokeLinejoin: "round"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
						cx: "50",
						cy: "50",
						r: "37",
						fill: "none",
						stroke: `url(#${gradId})`,
						strokeWidth: 2,
						strokeOpacity: .9
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: `relative z-10 w-[72%] h-[72%] rounded-full overflow-hidden flex items-center justify-center bg-[#180C32] shadow-inner transition-shadow duration-200 ${speaking ? "ring-2 ring-emerald-300/95 shadow-[0_0_14px_rgba(52,211,153,0.75)]" : ""}`,
				children
			})
		]
	});
};
/**
* Smooth rounded 5-point Star-type glassmorphism seat emblem (NOT square).
* Renders a luminous translucent star badge for empty seats and a star-framed halo with
* expanding sound waves for actively talking seated users.
*/
var StarSeatEmblem = ({ idKey, sizeClass, occupied = false, speaking = false, speakingLevel = 0, locked = false, accent = "gold", children }) => {
	const fillId = `star-fill-${idKey}`;
	const strokeId = `star-stroke-${idKey}`;
	const sheenId = `star-sheen-${idKey}`;
	const starPath = "M 50 7 L 62.6 33.4 L 91.8 37.3 L 70.4 57.6 L 75.8 86.6 L 50 72.6 L 24.2 86.6 L 29.6 57.6 L 8.2 37.3 L 37.4 33.4 Z";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		"data-speaking": speaking ? "true" : "false",
		className: `relative ${sizeClass} flex items-center justify-center shrink-0`,
		children: [
			speaking && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SpeakingWaveRings, {
				tone: accent === "vip" ? "vip" : "emerald",
				level: speakingLevel,
				compact: true
			}),
			speaking && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "pointer-events-none absolute inset-0 rounded-full bg-emerald-400/40 blur-md scale-110" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
				viewBox: "0 0 100 100",
				"aria-hidden": "true",
				className: `pointer-events-none absolute inset-0 w-full h-full drop-shadow-[0_4px_10px_rgba(12,4,28,0.55)] transition-transform duration-150 ${speaking ? "scale-[1.06]" : "group-hover:scale-[1.04]"}`,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("defs", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("linearGradient", {
							id: fillId,
							x1: "0%",
							y1: "0%",
							x2: "100%",
							y2: "100%",
							children: locked ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
								offset: "0%",
								stopColor: "#FFFFFF",
								stopOpacity: "0.08"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
								offset: "100%",
								stopColor: "#1E1038",
								stopOpacity: "0.45"
							})] }) : accent === "vip" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
									offset: "0%",
									stopColor: "#FDE68A",
									stopOpacity: "0.28"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
									offset: "50%",
									stopColor: "#C084FC",
									stopOpacity: "0.24"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
									offset: "100%",
									stopColor: "#4C1D95",
									stopOpacity: "0.48"
								})
							] }) : occupied ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
									offset: "0%",
									stopColor: "#FDE68A",
									stopOpacity: "0.34"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
									offset: "55%",
									stopColor: "#9333EA",
									stopOpacity: "0.28"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
									offset: "100%",
									stopColor: "#1E0B3B",
									stopOpacity: "0.55"
								})
							] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
									offset: "0%",
									stopColor: "#FEF08A",
									stopOpacity: "0.24"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
									offset: "48%",
									stopColor: "#A855F7",
									stopOpacity: "0.18"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
									offset: "100%",
									stopColor: "#1A0B33",
									stopOpacity: "0.52"
								})
							] })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("linearGradient", {
							id: strokeId,
							x1: "0%",
							y1: "0%",
							x2: "100%",
							y2: "100%",
							children: speaking ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
								offset: "0%",
								stopColor: "#6EE7B7"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
								offset: "100%",
								stopColor: "#34D399"
							})] }) : locked ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
								offset: "0%",
								stopColor: "#E9D5FF",
								stopOpacity: "0.3"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
								offset: "100%",
								stopColor: "#9333EA",
								stopOpacity: "0.2"
							})] }) : accent === "vip" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
								offset: "0%",
								stopColor: "#FDE047",
								stopOpacity: "0.92"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
								offset: "100%",
								stopColor: "#E879F9",
								stopOpacity: "0.85"
							})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
									offset: "0%",
									stopColor: "#FDE68A",
									stopOpacity: "0.85"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
									offset: "55%",
									stopColor: "#E9D5FF",
									stopOpacity: "0.55"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
									offset: "100%",
									stopColor: "#F59E0B",
									stopOpacity: "0.72"
								})
							] })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
							id: sheenId,
							x1: "0%",
							y1: "0%",
							x2: "0%",
							y2: "100%",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
									offset: "0%",
									stopColor: "#FFFFFF",
									stopOpacity: "0.36"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
									offset: "55%",
									stopColor: "#FFFFFF",
									stopOpacity: "0.04"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
									offset: "100%",
									stopColor: "#FFFFFF",
									stopOpacity: "0"
								})
							]
						})
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
						d: starPath,
						fill: `url(#${fillId})`,
						stroke: `url(#${strokeId})`,
						strokeWidth: speaking ? 4 : 3.2,
						strokeLinejoin: "round",
						strokeLinecap: "round"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
						d: starPath,
						fill: `url(#${sheenId})`
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "relative z-10 flex items-center justify-center w-full h-full",
				children
			})
		]
	});
};
// src/components/party/PartyJoinEntryBanner.tsx
var PartyJoinEntryBanner = ({ currentEntry, onComplete }) => {
	(0, import_react.useEffect)(() => {
		if (!currentEntry) return;
		const timer = window.setTimeout(() => {
			onComplete(currentEntry.id);
		}, 3200);
		return () => window.clearTimeout(timer);
	}, [currentEntry, onComplete]);
	if (!currentEntry) return null;
	const isVip = (currentEntry.vipLevel || 0) > 0;
	const isMod = Boolean(currentEntry.isModerator);
	const ribbonStyle = Boolean(currentEntry.isHost) ? "from-amber-500/85 via-yellow-500/75 to-orange-500/55 border-amber-300/60 shadow-[0_6px_24px_rgba(245,158,11,0.45)]" : isVip ? "from-fuchsia-600/85 via-amber-500/80 to-pink-500/55 border-amber-300/65 shadow-[0_6px_26px_rgba(236,72,153,0.48)]" : isMod ? "from-cyan-600/85 via-sky-500/75 to-indigo-500/55 border-cyan-300/60 shadow-[0_6px_24px_rgba(6,182,212,0.45)]" : "from-violet-600/80 via-fuchsia-600/65 to-indigo-600/45 border-white/30 shadow-[0_6px_20px_rgba(139,92,246,0.35)]";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		"data-testid": "party-join-entry-banner",
		className: "pointer-events-none px-3 pt-1 pb-0.5 z-30 flex justify-start",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: `inline-flex items-center gap-2 max-w-[92%] pl-1.5 pr-3.5 py-1 rounded-full bg-gradient-to-r ${ribbonStyle} border backdrop-blur-md animate-[slideInLeft_0.35s_cubic-bezier(0.22,1,0.36,1)_forwards]`,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative shrink-0",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: currentEntry.userAvatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(currentEntry.userName)}`,
					alt: currentEntry.userName,
					className: "w-7 h-7 rounded-full object-cover border border-white/70 bg-black/30"
				}), isVip && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full bg-amber-400 text-black flex items-center justify-center shadow",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Crown, { className: "w-2 h-2 fill-current" })
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "min-w-0 flex items-center gap-1.5 flex-wrap",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "px-1.5 py-0.5 rounded-full bg-black/45 border border-white/20 text-[9px] font-black text-cyan-200 leading-none shrink-0",
						children: ["LV.", currentEntry.userLevel || 1]
					}),
					isVip && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "px-1.5 py-0.5 rounded-full bg-gradient-to-r from-amber-300 to-yellow-400 text-black text-[9px] font-black leading-none shrink-0 flex items-center gap-0.5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Crown, { className: "w-2.5 h-2.5 fill-current" }),
							"VIP ",
							currentEntry.vipLevel
						]
					}),
					isMod && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "px-1.5 py-0.5 rounded-full bg-cyan-400/95 text-slate-950 text-[9px] font-black leading-none shrink-0 flex items-center gap-0.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "w-2.5 h-2.5" }), "MOD"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-[11px] font-black text-white truncate max-w-[130px] drop-shadow",
						children: currentEntry.userName
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "text-[10px] font-semibold text-white/90 whitespace-nowrap flex items-center gap-1",
						children: ["joined the room.", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-3 h-3 text-amber-200 shrink-0" })]
					})
				]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("style", { children: `
        @keyframes slideInLeft {
          0% { opacity: 0; transform: translateX(-28px) scale(0.95); }
          100% { opacity: 1; transform: translateX(0) scale(1); }
        }
      ` })]
	}, currentEntry.id);
};
// src/components/party/PartyModerationModals.tsx
var ModBadge = ({ size = "xs", className = "" }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
	"data-testid": "mod-badge",
	className: `inline-flex items-center gap-0.5 rounded-full bg-gradient-to-r from-cyan-400 to-sky-400 text-slate-950 font-black uppercase tracking-wide shrink-0 shadow-sm ${size === "sm" ? "px-1.5 py-0.5 text-[9px]" : "px-1.5 py-[1px] text-[8px]"} ${className}`,
	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: size === "sm" ? "w-2.5 h-2.5" : "w-2 h-2" }), "MOD"]
});
var PartyKickDurationModal = ({ target, isSubmitting = false, onClose, onConfirmKick }) => {
	const [selectedDuration, setSelectedDuration] = (0, import_react.useState)("session");
	const [reason, setReason] = (0, import_react.useState)("");
	if (!target) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fixed inset-0 z-[130] bg-black/70 backdrop-blur-sm flex items-end sm:items-center justify-center p-3",
		onClick: onClose,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			"data-testid": "party-kick-modal",
			className: "w-full max-w-sm rounded-3xl bg-[#110c21]/95 border border-white/20 backdrop-blur-2xl shadow-2xl overflow-hidden text-white",
			onClick: (e) => e.stopPropagation(),
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "px-4 py-3.5 border-b border-white/10 flex items-center justify-between bg-gradient-to-r from-rose-500/20 via-transparent to-amber-500/15",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2.5 min-w-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: target.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(target.name)}`,
						alt: target.name,
						className: "w-10 h-10 rounded-full object-cover border border-rose-400/50 shrink-0"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ban, { className: "w-3.5 h-3.5 text-rose-400 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
								className: "text-sm font-black truncate",
								children: ["Kick ", target.name]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] text-white/65",
							children: "Choose how long they are barred from entering"
						})]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: onClose,
					className: "w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center",
					"aria-label": "Close kick modal",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "p-4 space-y-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid grid-cols-1 gap-2",
						children: ROOM_KICK_OPTIONS.map((opt) => {
							const active = selectedDuration === opt.type;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								"data-testid": `kick-duration-${opt.type}`,
								onClick: () => setSelectedDuration(opt.type),
								className: `w-full text-left px-3.5 py-2.5 rounded-2xl border transition-all flex items-center justify-between gap-2 ${active ? "bg-rose-500/25 border-rose-400/70 shadow-[0_0_16px_rgba(244,63,94,0.28)]" : "bg-white/[0.05] border-white/10 hover:bg-white/10"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: `w-3.5 h-3.5 ${active ? "text-rose-300" : "text-white/55"}` }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-xs font-extrabold text-white",
											children: opt.label
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[10px] text-white/60 mt-0.5",
										children: opt.description
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: `w-4 h-4 rounded-full border-2 shrink-0 flex items-center justify-center ${active ? "border-rose-400 bg-rose-500" : "border-white/30"}`,
									children: active && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-1.5 h-1.5 rounded-full bg-white" })
								})]
							}, opt.type);
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
						className: "block text-[10px] font-bold uppercase tracking-wider text-white/55 mb-1",
						children: "Reason (Optional)"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "text",
						value: reason,
						onChange: (e) => setReason(e.target.value),
						maxLength: 120,
						placeholder: "e.g. Disrupting the party room",
						className: "w-full px-3 py-2 rounded-xl bg-white/[0.08] border border-white/15 text-xs text-white placeholder:text-white/40 outline-none focus:border-rose-400/60"
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-1.5 px-3 py-2 rounded-xl bg-amber-500/10 border border-amber-400/25 text-[10px] text-amber-200/90",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "w-3.5 h-3.5 shrink-0 text-amber-300" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: selectedDuration === "session" ? "User will be removed from this broadcast and may join your next stream." : "User will be removed immediately and blocked from entering your rooms until the timer expires." })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex gap-2 pt-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: onClose,
							disabled: isSubmitting,
							className: "flex-1 py-2.5 rounded-2xl bg-white/10 hover:bg-white/15 text-xs font-bold text-white/85",
							children: "Cancel"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							"data-testid": "confirm-kick-btn",
							disabled: isSubmitting,
							onClick: () => onConfirmKick(selectedDuration, reason.trim()),
							className: "flex-1 py-2.5 rounded-2xl bg-gradient-to-r from-rose-600 to-red-600 hover:from-rose-500 hover:to-red-500 text-xs font-black text-white shadow-lg flex items-center justify-center gap-1.5 disabled:opacity-60",
							children: [isSubmitting ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-3.5 h-3.5 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ban, { className: "w-3.5 h-3.5" }), "Kick User"]
						})]
					})
				]
			})]
		})
	});
};
var REPORT_REASONS = [
	"Harassment or Abuse",
	"Inappropriate Voice / Audio",
	"Spam or Scam",
	"Hate Speech",
	"Impersonation",
	"Other Violation"
];
var PartyReportUserModal = ({ target, isSubmitting = false, onClose, onSubmitReport }) => {
	const [selectedReason, setSelectedReason] = (0, import_react.useState)(REPORT_REASONS[0]);
	const [details, setDetails] = (0, import_react.useState)("");
	if (!target) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fixed inset-0 z-[130] bg-black/70 backdrop-blur-sm flex items-end sm:items-center justify-center p-3",
		onClick: onClose,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			"data-testid": "party-report-modal",
			className: "w-full max-w-sm rounded-3xl bg-[#110c21]/95 border border-white/20 backdrop-blur-2xl shadow-2xl overflow-hidden text-white",
			onClick: (e) => e.stopPropagation(),
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "px-4 py-3.5 border-b border-white/10 flex items-center justify-between bg-gradient-to-r from-amber-500/20 via-transparent to-rose-500/15",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2.5 min-w-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: target.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(target.name)}`,
						alt: target.name,
						className: "w-10 h-10 rounded-full object-cover border border-amber-400/50 shrink-0"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flag, { className: "w-3.5 h-3.5 text-amber-300 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
								className: "text-sm font-black truncate",
								children: ["Report ", target.name]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] text-white/65",
							children: "Help keep Lenzo Party safe"
						})]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: onClose,
					className: "w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center",
					"aria-label": "Close report modal",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "p-4 space-y-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid grid-cols-1 gap-1.5",
						children: REPORT_REASONS.map((reason) => {
							const active = selectedReason === reason;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setSelectedReason(reason),
								className: `w-full text-left px-3 py-2 rounded-xl border text-xs font-bold transition-all flex items-center justify-between ${active ? "bg-amber-500/20 border-amber-400/65 text-amber-100" : "bg-white/[0.05] border-white/10 text-white/80 hover:bg-white/10"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: reason }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: `w-3.5 h-3.5 rounded-full border-2 shrink-0 flex items-center justify-center ${active ? "border-amber-400 bg-amber-400" : "border-white/30"}`,
									children: active && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-1.5 h-1.5 rounded-full bg-slate-950" })
								})]
							}, reason);
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
						className: "block text-[10px] font-bold uppercase tracking-wider text-white/55 mb-1",
						children: "Details (Optional)"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
						rows: 2,
						value: details,
						onChange: (e) => setDetails(e.target.value),
						maxLength: 240,
						placeholder: "Describe what happened...",
						className: "w-full px-3 py-2 rounded-xl bg-white/[0.08] border border-white/15 text-xs text-white placeholder:text-white/40 outline-none focus:border-amber-400/60 resize-none"
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex gap-2 pt-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: onClose,
							disabled: isSubmitting,
							className: "flex-1 py-2.5 rounded-2xl bg-white/10 hover:bg-white/15 text-xs font-bold text-white/85",
							children: "Cancel"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							"data-testid": "confirm-report-btn",
							disabled: isSubmitting,
							onClick: () => {
								onSubmitReport(selectedReason, details.trim());
								setDetails("");
							},
							className: "flex-1 py-2.5 rounded-2xl bg-gradient-to-r from-amber-500 to-rose-500 hover:brightness-110 text-xs font-black text-white shadow-lg flex items-center justify-center gap-1.5 disabled:opacity-60",
							children: [isSubmitting ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-3.5 h-3.5 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flag, { className: "w-3.5 h-3.5" }), "Submit Report"]
						})]
					})
				]
			})]
		})
	});
};
// src/components/party/PartyChatFeed.tsx
var READABLE_TEXT_SHADOW = "[text-shadow:0_1px_4px_rgba(0,0,0,0.95),0_0_2px_rgba(0,0,0,0.92)]";
function getInitial$2(name) {
	const clean = (name || "U").trim();
	return clean ? clean.charAt(0).toUpperCase() : "U";
}
function formatMessageTime(ts) {
	if (!ts || !Number.isFinite(ts)) return "";
	try {
		return new Date(ts).toLocaleTimeString([], {
			hour: "2-digit",
			minute: "2-digit"
		});
	} catch {
		return "";
	}
}
function renderMessageTextWithMentions(text) {
	return text.split(/(@[A-Za-z0-9_\u0600-\u06FF.\-]+)/g).map((part, idx) => part.startsWith("@") && part.length > 1 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: `text-cyan-300 font-extrabold ${READABLE_TEXT_SHADOW}`,
		children: part
	}, idx) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_react.Fragment, { children: part }, idx));
}
var SwipeableChatItem = ({ message, resolvedLevel, isHostAuthor, isVipAuthor, isModAuthor, isMine, canDelete, isSelected, onToggleSelect, onReply, onMention, onEdit, onDelete, onTapAuthor }) => {
	const touchStartX = (0, import_react.useRef)(null);
	const touchStartY = (0, import_react.useRef)(null);
	const [swipeX, setSwipeX] = (0, import_react.useState)(0);
	const handleTouchStart = (e) => {
		const t = e.touches[0];
		if (!t) return;
		touchStartX.current = t.clientX;
		touchStartY.current = t.clientY;
	};
	const handleTouchMove = (e) => {
		if (touchStartX.current === null || touchStartY.current === null) return;
		const t = e.touches[0];
		if (!t) return;
		const dx = t.clientX - touchStartX.current;
		if (Math.abs(t.clientY - touchStartY.current) > 28 && dx < 24) return;
		if (dx > 0) setSwipeX(Math.min(72, dx * .72));
	};
	const handleTouchEnd = () => {
		if (swipeX >= 42) onReply();
		setSwipeX(0);
		touchStartX.current = null;
		touchStartY.current = null;
	};
	const timeLabel = formatMessageTime(message.timestamp);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		"data-testid": `party-chat-msg-${message.id}`,
		className: "relative group",
		onTouchStart: handleTouchStart,
		onTouchMove: handleTouchMove,
		onTouchEnd: handleTouchEnd,
		children: [swipeX > 10 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: `absolute left-0 top-1/2 -translate-y-1/2 flex items-center gap-1 text-cyan-300 text-[10px] font-bold pointer-events-none ${READABLE_TEXT_SHADOW}`,
			style: { opacity: Math.min(1, swipeX / 42) },
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CornerUpLeft, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Reply" })]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-start gap-2 transition-transform duration-150",
			style: { transform: swipeX > 0 ? `translateX(${swipeX}px)` : void 0 },
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: onTapAuthor,
				className: "shrink-0 mt-0.5 rounded-full focus:outline-none drop-shadow-[0_1px_3px_rgba(0,0,0,0.85)]",
				title: `View ${message.userName}`,
				children: message.userAvatar ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: message.userAvatar,
					alt: message.userName,
					referrerPolicy: "no-referrer",
					className: "w-6 h-6 rounded-full object-cover ring-1 ring-white/55"
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "w-6 h-6 rounded-full bg-gradient-to-br from-[#8B20FF] to-[#FA26A0] flex items-center justify-center text-[10px] font-bold text-white ring-1 ring-white/50",
					children: getInitial$2(message.userName)
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				onClick: onToggleSelect,
				className: `min-w-0 flex-1 py-0.5 px-1 rounded-xl cursor-pointer transition-colors ${isSelected ? "bg-black/25" : "bg-transparent"}`,
				children: [
					message.replyTo && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						"data-testid": `party-chat-reply-quote-${message.id}`,
						className: `mb-0.5 pl-2 border-l-2 border-cyan-300 text-[10px] text-white/90 truncate ${READABLE_TEXT_SHADOW}`,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "font-bold text-cyan-300",
								children: ["@", message.replyTo.userName]
							}),
							":",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-white/85",
								children: message.replyTo.text
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-1 flex-wrap",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LevelBadge, {
								level: resolvedLevel,
								size: "xs",
								className: "shrink-0"
							}),
							(message.vipLevel || 0) > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: `inline-flex items-center gap-0.5 text-[9px] font-black text-amber-200 shrink-0 ${READABLE_TEXT_SHADOW}`,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Crown, { className: "w-2.5 h-2.5 fill-current" }),
									"VIP",
									message.vipLevel
								]
							}),
							isHostAuthor && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: `text-[9px] font-black uppercase text-amber-300 shrink-0 ${READABLE_TEXT_SHADOW}`,
								children: "HOST"
							}),
							isModAuthor && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ModBadge, { size: "xs" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StaffRoleTag, {
								userId: message.userId,
								size: "xs"
							}),
							isVipAuthor && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: `text-[9px] font-extrabold uppercase text-fuchsia-300 shrink-0 ${READABLE_TEXT_SHADOW}`,
								children: "VIP SEAT"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: `font-extrabold text-amber-100 text-[11.5px] truncate max-w-[150px] ${READABLE_TEXT_SHADOW}`,
								children: message.userName
							}),
							timeLabel && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: `text-[9px] font-medium text-white/65 tabular-nums ml-auto shrink-0 ${READABLE_TEXT_SHADOW}`,
								children: timeLabel
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: `text-white text-[12.5px] font-medium mt-0.5 whitespace-pre-wrap break-words leading-snug ${READABLE_TEXT_SHADOW}`,
						children: [renderMessageTextWithMentions(message.text), message.isEdited && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							"data-testid": `party-chat-edited-${message.id}`,
							className: "ml-1.5 text-[9.5px] italic text-white/75",
							children: "(edited)"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: `mt-1 pt-1 flex items-center gap-1.5 flex-wrap ${isSelected ? "flex" : "hidden sm:group-hover:flex"}`,
						onClick: (e) => e.stopPropagation(),
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								"data-testid": `chat-reply-btn-${message.id}`,
								onClick: onReply,
								className: "inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-black/45 hover:bg-black/65 text-[10px] font-bold text-cyan-200",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CornerUpLeft, { className: "w-2.5 h-2.5" }), "Reply"]
							}),
							!isMine && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								"data-testid": `chat-mention-btn-${message.id}`,
								onClick: onMention,
								className: "inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-black/45 hover:bg-black/65 text-[10px] font-bold text-purple-200",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AtSign, { className: "w-2.5 h-2.5" }), "Tag"]
							}),
							isMine && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								"data-testid": `chat-edit-btn-${message.id}`,
								onClick: onEdit,
								className: "inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-amber-600/65 hover:bg-amber-600/85 text-[10px] font-bold text-white",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, { className: "w-2.5 h-2.5" }), "Edit"]
							}),
							canDelete && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								"data-testid": `chat-delete-btn-${message.id}`,
								onClick: onDelete,
								className: "inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-rose-600/65 hover:bg-rose-600/85 text-[10px] font-bold text-white",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-2.5 h-2.5" }), "Delete"]
							})
						]
					})
				]
			})]
		})]
	});
};
var PartyChatFeed = ({ messages, announcement, hostId, vipUserId, currentUserId, moderatorIds, participantLevels, canManage, isHost, scrollRef, onReply, onMentionUser, onStartEdit, onDeleteMessage, onClearHistory, onSelectUserFromMessage }) => {
	const [selectedMsgId, setSelectedMsgId] = (0, import_react.useState)(null);
	const resolveUserLevel = (userId, msgLevel) => {
		const live = userId ? participantLevels?.get(userId) : void 0;
		return Math.max(0, Math.min(100, Math.floor(typeof live === "number" && Number.isFinite(live) ? Math.max(live, typeof msgLevel === "number" && Number.isFinite(msgLevel) ? msgLevel : 0) : typeof msgLevel === "number" && Number.isFinite(msgLevel) ? msgLevel : 0)));
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		"aria-label": "Room Chat",
		"data-testid": "party-chat-section",
		className: "flex-1 min-h-[104px] flex flex-col bg-transparent overflow-hidden",
		children: [(announcement || canManage) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "shrink-0 px-1.5 py-1 bg-transparent flex items-center justify-between gap-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: `min-w-0 flex-1 text-[11px] font-semibold text-white/95 truncate ${READABLE_TEXT_SHADOW}`,
				children: announcement ? `📢 ${announcement}` : "💬 Live Room Chat · Swipe right on any comment to reply"
			}), canManage && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				"data-testid": "party-clear-chat-btn",
				onClick: onClearHistory,
				title: "Clear Chat History",
				className: `shrink-0 inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-black/30 hover:bg-rose-600/50 text-[10px] font-bold text-rose-200 transition-colors ${READABLE_TEXT_SHADOW}`,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-2.5 h-2.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Clear" })]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			ref: scrollRef,
			"data-testid": "party-chat-feed",
			className: "flex-1 overflow-y-auto px-1.5 py-1 space-y-1.5 text-xs bg-transparent",
			children: messages.map((m) => {
				const timeLabel = formatMessageTime(m.timestamp);
				if (m.type === "system") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "leading-snug break-words px-0.5",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: `text-[11px] font-semibold text-purple-100/95 ${READABLE_TEXT_SHADOW}`,
						children: m.text
					})
				}, m.id);
				if (m.type === "join") {
					const joinIsMod = Boolean(m.isModerator || moderatorIds.has(m.userId));
					const joinLevel = resolveUserLevel(m.userId, m.userLevel);
					return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						"data-testid": `party-join-feed-${m.userId}`,
						className: "leading-snug break-words px-0.5",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: `inline-flex items-center gap-1.5 flex-wrap text-[11.5px] ${READABLE_TEXT_SHADOW}`,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogIn, { className: "w-3 h-3 text-emerald-300 shrink-0 drop-shadow" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LevelBadge, {
									level: joinLevel,
									size: "xs",
									className: "shrink-0"
								}),
								(m.vipLevel || 0) > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "inline-flex items-center gap-0.5 text-[9px] font-black text-amber-300",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Crown, { className: "w-2.5 h-2.5 fill-current" }),
										"VIP",
										m.vipLevel
									]
								}),
								joinIsMod && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ModBadge, { size: "xs" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StaffRoleTag, {
									userId: m.userId,
									size: "xs"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
									className: "font-extrabold text-white",
									children: m.userName
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-emerald-200 font-semibold",
									children: "joined the room."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-3 h-3 text-amber-300 shrink-0" }),
								timeLabel && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[9px] text-white/60 tabular-nums",
									children: timeLabel
								})
							]
						})
					}, m.id);
				}
				if (m.type === "leave") {
					const leaveIsMod = Boolean(m.isModerator || moderatorIds.has(m.userId));
					const leaveLevel = resolveUserLevel(m.userId, m.userLevel);
					return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						"data-testid": `party-leave-feed-${m.userId}`,
						className: "leading-snug break-words px-0.5",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: `inline-flex items-center gap-1.5 flex-wrap text-[11.5px] ${READABLE_TEXT_SHADOW}`,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogOut, { className: "w-3 h-3 text-rose-300 shrink-0 drop-shadow" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LevelBadge, {
									level: leaveLevel,
									size: "xs",
									className: "shrink-0"
								}),
								(m.vipLevel || 0) > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "inline-flex items-center gap-0.5 text-[9px] font-black text-amber-200/85",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Crown, { className: "w-2.5 h-2.5 fill-current" }),
										"VIP",
										m.vipLevel
									]
								}),
								leaveIsMod && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ModBadge, { size: "xs" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StaffRoleTag, {
									userId: m.userId,
									size: "xs"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
									className: "font-extrabold text-white/95",
									children: m.userName
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-rose-200/95 font-semibold",
									children: "left the room."
								}),
								timeLabel && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[9px] text-white/60 tabular-nums",
									children: timeLabel
								})
							]
						})
					}, m.id);
				}
				if (m.type === "gift") {
					const giftSenderLevel = resolveUserLevel(m.userId, m.userLevel);
					return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "leading-snug break-words px-0.5",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: `inline-flex items-center gap-1.5 flex-wrap text-xs font-semibold text-amber-200 ${READABLE_TEXT_SHADOW}`,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "🎁" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LevelBadge, {
									level: giftSenderLevel,
									size: "xs",
									className: "shrink-0"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
									className: "font-extrabold text-white",
									children: m.userName
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: m.text })
							]
						})
					}, m.id);
				}
				const isHostAuthor = m.userId === hostId;
				const isVipAuthor = Boolean(vipUserId && m.userId === vipUserId);
				const isModAuthor = Boolean(m.isModerator || moderatorIds.has(m.userId));
				const isMine = m.userId === currentUserId;
				const canDelete = isMine || isHost || canManage && !isHostAuthor;
				const msgResolvedLevel = resolveUserLevel(m.userId, m.userLevel);
				return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SwipeableChatItem, {
					message: m,
					resolvedLevel: msgResolvedLevel,
					isHostAuthor,
					isVipAuthor,
					isModAuthor,
					isMine,
					canDelete,
					isSelected: selectedMsgId === m.id,
					onToggleSelect: () => setSelectedMsgId((prev) => prev === m.id ? null : m.id),
					onReply: () => {
						setSelectedMsgId(null);
						onReply(m);
					},
					onMention: () => {
						setSelectedMsgId(null);
						onMentionUser(m.userId, m.userName);
					},
					onEdit: () => {
						setSelectedMsgId(null);
						onStartEdit(m);
					},
					onDelete: () => {
						setSelectedMsgId(null);
						onDeleteMessage(m);
					},
					onTapAuthor: () => onSelectUserFromMessage?.(m)
				}, m.id);
			})
		})]
	});
};
// src/components/party/PartyConcurrentGiftBanners.tsx
function getInitial$1(name) {
	return (name || "U").trim().charAt(0).toUpperCase() || "U";
}
/**
* Concurrent Multi-Sender Gift Combo Stack
*
* Renders up to 6+ simultaneous independent gift combo banners side-by-side in a
* lightweight vertical stack so 6 different senders gifting 6 different recipients
* NEVER overwrite or drop one another. Each sender+recipient+gift+comboGroupId stream
* owns its own independent live combo counter and expiration lifecycle.
*/
var PartyConcurrentGiftBanners = import_react.memo(({ banners, maxVisible = 6 }) => {
	if (!banners || banners.length === 0) return null;
	const visible = banners.slice(0, maxVisible);
	const overflowCount = Math.max(0, banners.length - visible.length);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		"data-testid": "party-concurrent-gift-stack",
		className: "pointer-events-none shrink-0 flex flex-col gap-1.5 w-full",
		"aria-live": "polite",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "grid grid-cols-1 sm:grid-cols-2 gap-1.5 w-full",
			children: visible.map((item) => {
				const isHighValue = item.totalCoinsInCombo >= 1e3;
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					"data-testid": "party-gift-combo-banner",
					"data-combo-stream": item.streamKey,
					"data-combo-count": item.comboCount,
					className: `flex items-center gap-2 px-2.5 py-1.5 rounded-2xl border backdrop-blur-md shadow-lg transition-transform duration-150 ${isHighValue ? "bg-gradient-to-r from-[#2D0E52]/88 via-[#5A1268]/84 to-[#8A1B61]/80 border-amber-300/50 shadow-fuchsia-900/40" : "bg-gradient-to-r from-[#1D0B3A]/86 via-[#3A125C]/80 to-[#63185A]/76 border-pink-300/35 shadow-black/40"}`,
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "relative w-7 h-7 rounded-full overflow-hidden shrink-0 ring-1 ring-amber-300/75 bg-gradient-to-br from-[#8B20FF] to-[#FA26A0] flex items-center justify-center",
							children: item.senderAvatar ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: item.senderAvatar,
								alt: item.senderName,
								referrerPolicy: "no-referrer",
								className: "w-full h-full object-cover"
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[11px] font-black text-white",
								children: getInitial$1(item.senderName)
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0 flex-1 leading-tight",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-1 min-w-0 text-[11px]",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-extrabold text-white truncate max-w-[46%]",
										children: item.senderName
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-pink-200/75 shrink-0",
										children: "→"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-bold text-amber-200 truncate",
										children: item.recipientLabel
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-1 text-[10px] text-purple-100/90 truncate",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-2.5 h-2.5 text-amber-300 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "truncate font-semibold",
									children: [item.quantity > 1 ? `${item.quantity}× ` : "", item.giftName]
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "w-7 h-7 rounded-xl bg-black/30 border border-white/15 flex items-center justify-center shrink-0 overflow-hidden",
							children: item.giftThumbnailUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: item.giftThumbnailUrl,
								alt: item.giftName,
								referrerPolicy: "no-referrer",
								className: "w-6 h-6 object-contain"
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-sm leading-none",
								children: item.giftIcon || "🎁"
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "shrink-0 flex items-center gap-0.5 px-2 py-0.5 rounded-xl bg-gradient-to-r from-amber-400 via-pink-500 to-fuchsia-600 text-white shadow-md shadow-pink-500/35 animate-bounce-once",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flame, { className: "w-3 h-3 text-[#FFE87C] fill-[#FFE87C] shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-[11px] font-black font-mono tabular-nums tracking-tight leading-none",
								children: ["×", item.comboCount]
							})]
						}, `${item.streamKey}-p-${item.pulseKey}`)
					]
				}, item.streamKey);
			})
		}), overflowCount > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "self-end px-2 py-0.5 rounded-full bg-black/50 border border-white/15 text-[10px] font-bold text-amber-200",
			children: [
				"+",
				overflowCount,
				" more live gift",
				overflowCount === 1 ? "" : "s"
			]
		})]
	});
});
PartyConcurrentGiftBanners.displayName = "PartyConcurrentGiftBanners";
// src/components/screens/PartyRoomScreen.tsx
var QUICK_EMOJIS = [
	"🔥",
	"❤️",
	"😂",
	"👏",
	"🎉",
	"😍",
	"👑",
	"💎",
	"🎤",
	"🎶",
	"✨",
	"🙌",
	"💜",
	"🥳",
	"💯",
	"🚀",
	"🌹",
	"😎",
	"🫶",
	"⚡",
	"💫",
	"🥂",
	"🎵",
	"👍"
];
function getInitial(name) {
	const clean = (name || "U").trim();
	return clean ? clean.charAt(0).toUpperCase() : "U";
}
var PartyRoomScreen = ({ initialRoom, initialJoinPayload = null, currentUser, isAdmin = false, canModeratePlatform = false, canBanId = true, canDropBroadcast = true, myPlatformStaff = null, isMinimized = false, exitSignal = 0, onMinimize, onClose, onRoomUpdated, onAudioStateChange, onSelectUser, onToggleFollow, onOpenWallet, onBlockUser, onKickedOut, onSendGift }) => {
	const canGhostDirectSeat = hasGhostSeatBypass(myPlatformStaff);
	const isGhostSilentParty = isGhostModeActive(myPlatformStaff);
	const isGhostSilentPartyRef = (0, import_react.useRef)(isGhostSilentParty);
	isGhostSilentPartyRef.current = isGhostSilentParty;
	const [room, setRoom] = (0, import_react.useState)(initialJoinPayload?.room || initialRoom);
	const [participants, setParticipants] = (0, import_react.useState)(initialJoinPayload?.participants || []);
	const [messages, setMessages] = (0, import_react.useState)(initialJoinPayload?.messages || []);
	const [audioSnap, setAudioSnap] = (0, import_react.useState)(() => partyRoomAudioEngine.getSnapshot());
	const [remoteSpeakingMap, setRemoteSpeakingMap] = (0, import_react.useState)({});
	const [chatInput, setChatInput] = (0, import_react.useState)("");
	const [isEmojiOpen, setIsEmojiOpen] = (0, import_react.useState)(false);
	const [toastMsg, setToastMsg] = (0, import_react.useState)(null);
	const [copiedId, setCopiedId] = (0, import_react.useState)(false);
	const [pendingInvite, setPendingInvite] = (0, import_react.useState)(null);
	const [isParticipantsOpen, setIsParticipantsOpen] = (0, import_react.useState)(false);
	const [isManageOpen, setIsManageOpen] = (0, import_react.useState)(false);
	const [manageTab, setManageTab] = (0, import_react.useState)("layout");
	const [isInviteOpen, setIsInviteOpen] = (0, import_react.useState)(false);
	const [inviteTab, setInviteTab] = (0, import_react.useState)("requests");
	const [inviteSeatIndex, setInviteSeatIndex] = (0, import_react.useState)(null);
	const [inviteClockNow, setInviteClockNow] = (0, import_react.useState)(() => Date.now());
	const [isSettingsOpen, setIsSettingsOpen] = (0, import_react.useState)(false);
	const [isGiftShopOpen, setIsGiftShopOpen] = (0, import_react.useState)(false);
	const [giftTargetUser, setGiftTargetUser] = (0, import_react.useState)(null);
	const [isInboxOpen, setIsInboxOpen] = (0, import_react.useState)(false);
	const [inboxTargetUser, setInboxTargetUser] = (0, import_react.useState)(null);
	const [inboxConversations, setInboxConversations] = (0, import_react.useState)([]);
	const [isMusicOpen, setIsMusicOpen] = (0, import_react.useState)(false);
	const [isLocalMusicMuted, setIsLocalMusicMuted] = (0, import_react.useState)(false);
	const [localMusicVolume, setLocalMusicVolume] = (0, import_react.useState)(100);
	const [musicAutoplayBlocked, setMusicAutoplayBlocked] = (0, import_react.useState)(false);
	const [musicProgress, setMusicProgress] = (0, import_react.useState)({
		pos: 0,
		dur: 0
	});
	const [selectedSeatModal, setSelectedSeatModal] = (0, import_react.useState)(null);
	const [movingUserId, setMovingUserId] = (0, import_react.useState)(null);
	const [isExitConfirmOpen, setIsExitConfirmOpen] = (0, import_react.useState)(false);
	const [layoutConflict, setLayoutConflict] = (0, import_react.useState)(null);
	const [layoutBusy, setLayoutBusy] = (0, import_react.useState)(false);
	const [themeBusy, setThemeBusy] = (0, import_react.useState)(false);
	const [editTitle, setEditTitle] = (0, import_react.useState)(room.title);
	const [editAnnouncement, setEditAnnouncement] = (0, import_react.useState)(room.announcement || "");
	const [editAllowJoin, setEditAllowJoin] = (0, import_react.useState)(room.allowJoin !== false);
	const [editIsLocked, setEditIsLocked] = (0, import_react.useState)(Boolean(room.isLocked));
	const [savingSettings, setSavingSettings] = (0, import_react.useState)(false);
	const [joinEntryQueue, setJoinEntryQueue] = (0, import_react.useState)([]);
	const [replyTarget, setReplyTarget] = (0, import_react.useState)(null);
	const [editingMessage, setEditingMessage] = (0, import_react.useState)(null);
	const [activeMentions, setActiveMentions] = (0, import_react.useState)([]);
	const [isMentionPickerOpen, setIsMentionPickerOpen] = (0, import_react.useState)(false);
	const [mentionQuery, setMentionQuery] = (0, import_react.useState)("");
	const [firestoreModerators, setFirestoreModerators] = (0, import_react.useState)([]);
	const [kickTarget, setKickTarget] = (0, import_react.useState)(null);
	const [isKickSubmitting, setIsKickSubmitting] = (0, import_react.useState)(false);
	const [reportTarget, setReportTarget] = (0, import_react.useState)(null);
	const [isReportSubmitting, setIsReportSubmitting] = (0, import_react.useState)(false);
	const [followingMap, setFollowingMap] = (0, import_react.useState)({});
	const [selectedUserModal, setSelectedUserModal] = (0, import_react.useState)(null);
	const [giftCelebrationQueue, setGiftCelebrationQueue] = (0, import_react.useState)([]);
	const optimisticGiftEventIdsRef = (0, import_react.useRef)(/* @__PURE__ */ new Set());
	const [activeGiftBanners, setActiveGiftBanners] = (0, import_react.useState)([]);
	const socketRef = (0, import_react.useRef)(null);
	const ytAudioRef = (0, import_react.useRef)(null);
	const chatScrollRef = (0, import_react.useRef)(null);
	const chatInputRef = (0, import_react.useRef)(null);
	const exitingRef = (0, import_react.useRef)(false);
	const toastTimerRef = (0, import_react.useRef)(null);
	const giftBannerTimersRef = (0, import_react.useRef)(/* @__PURE__ */ new Map());
	const lastRoleRef = (0, import_react.useRef)("listener");
	const lastExitSignalRef = (0, import_react.useRef)(exitSignal);
	const lastAppliedStateVersionRef = (0, import_react.useRef)(0);
	const lastParentRoomSigRef = (0, import_react.useRef)("");
	const wasSocketConnectedRef = (0, import_react.useRef)(false);
	const roleSyncQueueRef = (0, import_react.useRef)(Promise.resolve());
	const onRoomUpdatedRef = (0, import_react.useRef)(onRoomUpdated);
	const onAudioStateChangeRef = (0, import_react.useRef)(onAudioStateChange);
	const onCloseRef = (0, import_react.useRef)(onClose);
	const onKickedOutRef = (0, import_react.useRef)(onKickedOut);
	(0, import_react.useEffect)(() => {
		onRoomUpdatedRef.current = onRoomUpdated;
	}, [onRoomUpdated]);
	(0, import_react.useEffect)(() => {
		onAudioStateChangeRef.current = onAudioStateChange;
	}, [onAudioStateChange]);
	(0, import_react.useEffect)(() => {
		onCloseRef.current = onClose;
	}, [onClose]);
	(0, import_react.useEffect)(() => {
		onKickedOutRef.current = onKickedOut;
	}, [onKickedOut]);
	const showToast = (0, import_react.useCallback)((msg) => {
		setToastMsg(msg);
		if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
		toastTimerRef.current = setTimeout(() => setToastMsg(null), 2600);
	}, []);
	const roomId = room.id;
	const roomCode = room.roomCode || room.displayId || room.id.slice(-6).toUpperCase();
	const isHost = room.host?.id === currentUser.id;
	const roomModerators = (0, import_react.useMemo)(() => {
		const byId = /* @__PURE__ */ new Map();
		for (const m of room.moderators || []) if (m?.moderatorUserId) byId.set(m.moderatorUserId, m);
		for (const m of firestoreModerators) if (m?.moderatorUserId && !byId.has(m.moderatorUserId)) byId.set(m.moderatorUserId, m);
		return Array.from(byId.values()).slice(0, 10);
	}, [room.moderators, firestoreModerators]);
	const moderatorIdsSet = (0, import_react.useMemo)(() => {
		const ids = new Set(room.moderatorIds || []);
		for (const m of roomModerators) if (m.moderatorUserId) ids.add(m.moderatorUserId);
		return ids;
	}, [room.moderatorIds, roomModerators]);
	const isLocalModerator = !isHost && moderatorIdsSet.has(currentUser.id);
	const canManage = isHost || isLocalModerator || Boolean(isAdmin);
	const canModerateUser = (0, import_react.useCallback)((targetUserId) => {
		if (!canManage || !targetUserId) return false;
		if (targetUserId === room.host?.id || targetUserId === currentUser.id) return false;
		if (isVisiblyProtectedStaff(targetUserId)) return false;
		if (isLocalModerator && !isHost && !isAdmin && moderatorIdsSet.has(targetUserId)) return false;
		return true;
	}, [
		canManage,
		room.host?.id,
		currentUser.id,
		isLocalModerator,
		isHost,
		isAdmin,
		moderatorIdsSet
	]);
	(0, import_react.useEffect)(() => {
		const wakeOwnerId = `party_room_${roomId}_${currentUser.id}`;
		acquirePartyScreenWakeLock(wakeOwnerId);
		return () => {
			releasePartyScreenWakeLock(wakeOwnerId);
		};
	}, [roomId, currentUser.id]);
	(0, import_react.useEffect)(() => {
		preloadAllGiftAssets(void 0, { delayMs: 800 });
	}, [roomId]);
	(0, import_react.useEffect)(() => {
		if (!room.host?.id) return;
		let unsub = null;
		const timer = setTimeout(() => {
			unsub = subscribeHostModerators(room.host.id, (mods) => {
				setFirestoreModerators(mods);
				if (room.host.id === currentUser.id && mods.length > 0) partyRoomService.syncHostModerators(room.host.id, mods).catch(() => {});
			});
		}, 140);
		return () => {
			clearTimeout(timer);
			unsub?.();
		};
	}, [room.host?.id, currentUser.id]);
	(0, import_react.useEffect)(() => {
		if (isHost) return;
		let unsub = null;
		const timer = setTimeout(() => {
			unsub = subscribeMyActiveRoomKicks(currentUser.id, (kicks) => {
				if (exitingRef.current) return;
				const activeKick = getActiveKickForRoom(kicks, roomId, room.host?.id, Date.now(), currentUser.id);
				if (activeKick) {
					exitingRef.current = true;
					const msg = `You were removed from this room (${formatKickDurationLabel(activeKick.durationType)} · ${formatRemainingKickTime(activeKick)}).`;
					releasePartyScreenWakeLock(`party_room_${roomId}_${currentUser.id}`);
					socketRef.current?.disconnect();
					socketRef.current = null;
					partyRoomAudioEngine.disconnect().catch(() => {});
					onKickedOutRef.current?.(msg);
					showToast(msg);
					setTimeout(() => onCloseRef.current(), 350);
				}
			});
		}, 180);
		return () => {
			clearTimeout(timer);
			unsub?.();
		};
	}, [
		isHost,
		currentUser.id,
		roomId,
		room.host?.id,
		showToast
	]);
	const hostLevel = (0, import_react.useMemo)(() => sanitizeUserLevel(isHost ? Math.max(room.host?.level || 0, currentUser.level || 0) : room.host?.level), [
		isHost,
		room.host?.level,
		currentUser.level
	]);
	const guestSeatCount = (0, import_react.useMemo)(() => normalizeGuestSeatCount(room.guestSeatCount ?? room.maxSeats ?? 8), [room.guestSeatCount, room.maxSeats]);
	const guestSeats = (0, import_react.useMemo)(() => {
		const out = Array(guestSeatCount).fill(null);
		if (Array.isArray(room.guestSeats)) for (let i = 0; i < Math.min(guestSeatCount, room.guestSeats.length); i++) out[i] = room.guestSeats[i] || null;
		return out;
	}, [room.guestSeats, guestSeatCount]);
	const vipUser = room.vipSeat || null;
	const myGuestSeatIndex = (0, import_react.useMemo)(() => guestSeats.findIndex((s) => s?.id === currentUser.id), [guestSeats, currentUser.id]);
	const isLocalVip = Boolean(vipUser && vipUser.id === currentUser.id);
	const myRole = isHost ? "host" : isLocalVip ? "vip" : myGuestSeatIndex >= 0 ? "guest" : "listener";
	const isLocalSpeaker = myRole === "host" || myRole === "vip" || myRole === "guest";
	const isLocalHostMuted = Boolean(room.hostMutedUserIds?.includes(currentUser.id));
	const lockedSeatsSet = (0, import_react.useMemo)(() => new Set(room.lockedSeatIndices || []), [room.lockedSeatIndices]);
	const participantMuteMap = (0, import_react.useMemo)(() => {
		const map = /* @__PURE__ */ new Map();
		for (const p of participants) map.set(p.user.id, {
			isMuted: p.isMuted,
			hostMuted: p.hostMuted
		});
		return map;
	}, [participants]);
	const myPendingSeatRequest = (0, import_react.useMemo)(() => room.seatRequests?.find((r) => r.user?.id === currentUser.id) || null, [room.seatRequests, currentUser.id]);
	const hasPendingSeatRequest = Boolean(myPendingSeatRequest);
	const activeOutgoingInvites = (0, import_react.useMemo)(() => (room.seatInvites || []).filter((inv) => inv.expiresAt > inviteClockNow), [room.seatInvites, inviteClockNow]);
	const activeIncomingInvite = (0, import_react.useMemo)(() => {
		const fromRoom = (room.seatInvites || []).find((inv) => inv.toUserId === currentUser.id && inv.expiresAt > inviteClockNow);
		if (fromRoom) return fromRoom;
		if (pendingInvite && pendingInvite.expiresAt > inviteClockNow) return pendingInvite;
		return null;
	}, [
		room.seatInvites,
		currentUser.id,
		pendingInvite,
		inviteClockNow
	]);
	(0, import_react.useEffect)(() => {
		if (!pendingInvite) return;
		if (!(room.seatInvites || []).some((inv) => inv.toUserId === currentUser.id && inv.expiresAt > Date.now()) || pendingInvite.expiresAt <= Date.now()) setPendingInvite(null);
	}, [
		room.seatInvites,
		currentUser.id,
		pendingInvite
	]);
	(0, import_react.useEffect)(() => {
		if (!isInviteOpen && !activeIncomingInvite) return;
		setInviteClockNow(Date.now());
		const id = setInterval(() => setInviteClockNow(Date.now()), 1e3);
		return () => clearInterval(id);
	}, [isInviteOpen, Boolean(activeIncomingInvite)]);
	const pendingRequestsCount = room.seatRequests?.length || 0;
	const topInviteBadgeCount = canManage ? pendingRequestsCount : (activeIncomingInvite ? 1 : 0) + (hasPendingSeatRequest ? 1 : 0);
	const openInviteDrawer = (0, import_react.useCallback)((tab, seatIdx) => {
		setInviteSeatIndex(typeof seatIdx === "number" ? seatIdx : null);
		if (tab) setInviteTab(tab);
		else if (canManage) setInviteTab((room.seatRequests?.length || 0) > 0 ? "requests" : (room.seatInvites || []).some((inv) => inv.expiresAt > Date.now()) ? "outgoing" : "audience");
		setIsInviteOpen(true);
	}, [
		canManage,
		room.seatRequests,
		room.seatInvites
	]);
	const onlineCount = Math.max(participants.length, room.numericParticipants || 1);
	const listenersList = (0, import_react.useMemo)(() => participants.filter((p) => p.user.id !== room.host.id && p.user.id !== vipUser?.id && !guestSeats.some((g) => g?.id === p.user.id)), [
		participants,
		room.host.id,
		vipUser?.id,
		guestSeats
	]);
	const occupiedGuests = (0, import_react.useMemo)(() => {
		const out = [];
		guestSeats.forEach((u, idx) => {
			if (u) out.push({
				seatIndex: idx,
				seatNumber: idx + 1,
				user: u
			});
		});
		return out;
	}, [guestSeats]);
	const seatedRecipients = (0, import_react.useMemo)(() => {
		const list = [];
		const seen = /* @__PURE__ */ new Set();
		if (room.host?.id) {
			seen.add(room.host.id);
			list.push({
				seatIndex: 0,
				user: room.host,
				isHost: true
			});
		}
		if (vipUser?.id && !seen.has(vipUser.id)) {
			seen.add(vipUser.id);
			list.push({
				seatIndex: 1,
				user: vipUser,
				isHost: false
			});
		}
		guestSeats.forEach((u, idx) => {
			if (u && !seen.has(u.id)) {
				seen.add(u.id);
				list.push({
					seatIndex: idx + 2,
					user: u,
					isHost: false
				});
			}
		});
		return list;
	}, [
		room.host,
		vipUser,
		guestSeats
	]);
	(0, import_react.useEffect)(() => {
		const seatsSig = (room.guestSeats || []).map((s) => s?.id || "").join(",");
		const sig = `${room.id}|${room.title}|${room.numericParticipants}|${room.status}|${room.guestSeatCount}|${room.vipSeat?.id || ""}|${seatsSig}|${room.musicState?.status || ""}|${room.themeId || ""}`;
		if (sig === lastParentRoomSigRef.current) return;
		lastParentRoomSigRef.current = sig;
		onRoomUpdatedRef.current?.(room);
	}, [room]);
	(0, import_react.useEffect)(() => {
		if (isSettingsOpen) {
			setEditTitle(room.title);
			setEditAnnouncement(room.announcement || "");
			setEditAllowJoin(room.allowJoin !== false);
			setEditIsLocked(Boolean(room.isLocked));
		}
	}, [
		isSettingsOpen,
		room.title,
		room.announcement,
		room.allowJoin,
		room.isLocked
	]);
	(0, import_react.useEffect)(() => {
		if (!layoutConflict) return;
		const count = occupiedGuests.length;
		if (count <= layoutConflict.targetCapacity) setLayoutConflict((prev) => prev ? {
			...prev,
			occupiedCount: count,
			excessCount: 0,
			occupiedGuests
		} : null);
		else setLayoutConflict((prev) => prev ? {
			...prev,
			occupiedCount: count,
			excessCount: count - prev.targetCapacity,
			occupiedGuests
		} : null);
	}, [occupiedGuests, layoutConflict?.targetCapacity]);
	const latestMessageId = messages.length > 0 ? messages[messages.length - 1]?.id : "";
	(0, import_react.useEffect)(() => {
		const el = chatScrollRef.current;
		if (el) el.scrollTop = el.scrollHeight;
	}, [messages.length, latestMessageId]);
	const handleCleanExit = (0, import_react.useCallback)(async (closeRoomForAll = false) => {
		if (exitingRef.current) return;
		exitingRef.current = true;
		setIsExitConfirmOpen(false);
		releasePartyScreenWakeLock(`party_room_${roomId}_${currentUser.id}`);
		socketRef.current?.disconnect();
		socketRef.current = null;
		await partyRoomAudioEngine.disconnect().catch(() => {});
		partyRoomService.leaveRoom(roomId, currentUser.id, closeRoomForAll);
		onCloseRef.current();
	}, [roomId, currentUser.id]);
	(0, import_react.useEffect)(() => {
		if (exitSignal !== lastExitSignalRef.current) {
			lastExitSignalRef.current = exitSignal;
			handleCleanExit(false);
		}
	}, [exitSignal, handleCleanExit]);
	(0, import_react.useEffect)(() => {
		return partyRoomAudioEngine.subscribe((snap) => {
			setAudioSnap(snap);
			onAudioStateChangeRef.current?.(snap);
		});
	}, []);
	(0, import_react.useEffect)(() => {
		let unsub = null;
		const timer = setTimeout(() => {
			unsub = subscribeUserDirectConversations(currentUser.id, (convs) => {
				setInboxConversations(convs);
			});
		}, 220);
		return () => {
			clearTimeout(timer);
			unsub?.();
		};
	}, [currentUser.id]);
	const totalInboxUnread = (0, import_react.useMemo)(() => inboxConversations.reduce((sum, c) => sum + (c.unreadCount || 0), 0), [inboxConversations]);
	const openInboxForUser = (0, import_react.useCallback)((user) => {
		setIsEmojiOpen(false);
		setSelectedSeatModal(null);
		setIsParticipantsOpen(false);
		setInboxTargetUser(user && user.id !== currentUser.id ? user : null);
		setIsInboxOpen(true);
	}, [currentUser.id]);
	(0, import_react.useEffect)(() => {
		let cancelled = false;
		exitingRef.current = false;
		const boot = async () => {
			try {
				let payload = initialJoinPayload && initialJoinPayload.room.id === initialRoom.id ? initialJoinPayload : null;
				if (!payload) payload = await partyRoomService.joinRoom(initialRoom.id, currentUser, { silentGhost: isGhostSilentPartyRef.current });
				if (cancelled) return;
				setRoom(payload.room);
				setParticipants(payload.participants || []);
				setMessages(payload.messages || []);
				const initialRole = payload.room.host.id === currentUser.id ? "host" : payload.room.vipSeat?.id === currentUser.id ? "vip" : (payload.room.guestSeats || []).some((s) => s?.id === currentUser.id) ? "guest" : "listener";
				lastRoleRef.current = initialRole;
				lastAppliedStateVersionRef.current = 0;
				wasSocketConnectedRef.current = false;
				const socket = new PartyRoomSocketClient(payload.room.id, currentUser.id, {
					onSocketStatus: (connected) => {
						if (cancelled) return;
						if (connected) {
							if (wasSocketConnectedRef.current) {
								const snap = partyRoomAudioEngine.getSnapshot();
								if (snap.connectionState !== "connected" && snap.connectionState !== "connecting") partyRoomAudioEngine.forceReconnect().catch(() => {});
							}
							wasSocketConnectedRef.current = true;
						}
					},
					onSyncState: ({ room: nextRoom, participants: nextParts, messages: nextMsgs, stateVersion }) => {
						if (cancelled) return;
						if (typeof stateVersion === "number" && stateVersion > 0) {
							if (stateVersion < lastAppliedStateVersionRef.current) return;
							lastAppliedStateVersionRef.current = stateVersion;
						}
						setRoom(nextRoom);
						setParticipants(nextParts || []);
						if (Array.isArray(nextMsgs) && nextMsgs.length > 0) setMessages(nextMsgs);
					},
					onState: ({ room: nextRoom, participants: nextParts, stateVersion }) => {
						if (cancelled) return;
						if (typeof stateVersion === "number" && stateVersion > 0) {
							if (stateVersion < lastAppliedStateVersionRef.current) return;
							lastAppliedStateVersionRef.current = stateVersion;
						}
						setRoom(nextRoom);
						if (Array.isArray(nextParts)) setParticipants(nextParts);
					},
					onParticipantJoined: ({ participant, isFreshJoin, isModerator, joinMessage }) => {
						if (cancelled || !participant?.user?.id) return;
						setParticipants((prev) => {
							return [...prev.filter((p) => p.user.id !== participant.user.id), participant];
						});
						if (joinMessage) setMessages((prev) => {
							if (prev.some((m) => m.id === joinMessage.id)) return prev;
							return [...prev.slice(-119), joinMessage];
						});
						if (isFreshJoin !== false) {
							const entry = {
								id: `join_${participant.user.id}_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
								userId: participant.user.id,
								userName: participant.user.name,
								userAvatar: participant.user.avatar || "",
								userLevel: typeof participant.user.level === "number" ? participant.user.level : 0,
								vipLevel: Number(participant.user.vipLevel || 0),
								isModerator: Boolean(isModerator || participant.isModerator),
								isHost: participant.role === "host",
								timestamp: Date.now()
							};
							setJoinEntryQueue((prev) => [...prev.slice(-10), entry]);
						}
					},
					onParticipantLeft: ({ userId, leaveMessage }) => {
						if (cancelled || !userId) return;
						setParticipants((prev) => prev.filter((p) => p.user.id !== userId));
						if (leaveMessage) setMessages((prev) => {
							if (prev.some((m) => m.id === leaveMessage.id)) return prev;
							return [...prev.slice(-119), leaveMessage];
						});
					},
					onChat: (msg) => {
						if (cancelled) return;
						setMessages((prev) => {
							if (prev.some((m) => m.id === msg.id)) return prev;
							return [...prev.slice(-119), msg];
						});
					},
					onChatUpdated: (updatedMsg) => {
						if (cancelled) return;
						setMessages((prev) => prev.map((m) => m.id === updatedMsg.id ? {
							...m,
							...updatedMsg
						} : m));
					},
					onChatDeleted: ({ messageId }) => {
						if (cancelled) return;
						setMessages((prev) => prev.filter((m) => m.id !== messageId));
					},
					onChatCleared: ({ systemMessage }) => {
						if (cancelled) return;
						setMessages(systemMessage ? [systemMessage] : []);
					},
					onModeratorsUpdated: ({ moderatorIds, moderators }) => {
						if (cancelled) return;
						setRoom((prev) => ({
							...prev,
							moderatorIds: moderatorIds || [],
							moderators: moderators || []
						}));
						setParticipants((prev) => prev.map((p) => ({
							...p,
							isModerator: (moderatorIds || []).includes(p.user.id)
						})));
					},
					onKicked: ({ reason }) => {
						if (cancelled || exitingRef.current) return;
						exitingRef.current = true;
						const msg = reason || "You were removed from this Party Room.";
						releasePartyScreenWakeLock(`party_room_${payload.room.id}_${currentUser.id}`);
						socketRef.current?.disconnect();
						socketRef.current = null;
						partyRoomAudioEngine.disconnect().catch(() => {});
						onKickedOutRef.current?.(msg);
						showToast(msg);
						setTimeout(() => onCloseRef.current(), 400);
					},
					onGift: (evt) => {
						if (cancelled) return;
						if (evt.chatMessage) setMessages((prev) => {
							if (prev.some((m) => m.id === evt.chatMessage.id)) return prev;
							return [...prev.slice(-119), evt.chatMessage];
						});
						const now = Date.now();
						const recipientKey = evt.recipients.length > 1 ? "all_seated" : evt.recipient?.id || "host";
						const recipientLabel = evt.recipients.length > 1 ? `All Seated (${evt.recipients.length})` : evt.recipient?.name || "Host";
						const comboGroupId = evt.comboGroupId || `cg_${evt.sender.id}_${recipientKey}_${evt.gift.id}`;
						const streamKey = `${evt.sender.id}:${recipientKey}:${evt.gift.id}:${comboGroupId}`;
						const qty = Math.max(1, Number(evt.quantity) || 1);
						const eventCoins = Number(evt.gift?.coins || 0) * qty * Math.max(1, evt.recipients.length);
						if (evt.eventId && optimisticGiftEventIdsRef.current.has(evt.eventId)) {
							optimisticGiftEventIdsRef.current.delete(evt.eventId);
							return;
						}
						setActiveGiftBanners((prev) => {
							const existingIdx = prev.findIndex((b) => b.streamKey === streamKey);
							if (existingIdx >= 0) {
								const existing = prev[existingIdx];
								const updated = {
									...existing,
									eventId: evt.eventId,
									quantity: qty,
									comboCount: Math.max(existing.comboCount + 1, Number(evt.comboCount) || 1),
									totalGiftsInCombo: existing.totalGiftsInCombo + qty,
									totalCoinsInCombo: existing.totalCoinsInCombo + eventCoins,
									pulseKey: existing.pulseKey + 1,
									updatedAt: now,
									expiresAt: now + 4500
								};
								const next = [...prev];
								next[existingIdx] = updated;
								return next;
							}
							return [{
								streamKey,
								eventId: evt.eventId,
								comboGroupId,
								senderId: evt.sender.id,
								senderName: evt.sender.name,
								senderAvatar: evt.sender.avatar,
								recipientLabel,
								giftId: evt.gift.id,
								giftName: evt.gift.name,
								giftIcon: evt.gift.icon,
								giftThumbnailUrl: evt.gift.thumbnailUrl,
								quantity: qty,
								comboCount: Math.max(1, Number(evt.comboCount) || 1),
								totalGiftsInCombo: qty,
								totalCoinsInCombo: eventCoins,
								pulseKey: 1,
								updatedAt: now,
								expiresAt: now + 4500
							}, ...prev].slice(0, 12);
						});
						const prevTimer = giftBannerTimersRef.current.get(streamKey);
						if (prevTimer) clearTimeout(prevTimer);
						const expiryTimer = setTimeout(() => {
							giftBannerTimersRef.current.delete(streamKey);
							setActiveGiftBanners((prev) => prev.filter((b) => b.streamKey !== streamKey));
						}, 4500);
						giftBannerTimersRef.current.set(streamKey, expiryTimer);
						const resolvedRecipientNames = evt.recipients.map((r) => r?.name).filter((n) => Boolean(n && n.trim()));
						const totalRepeatPlays = qty * Math.max(1, evt.recipients.length);
						const celebrationEvent = {
							id: evt.eventId,
							gift: evt.gift,
							quantity: totalRepeatPlays,
							repeatCount: totalRepeatPlays,
							sender: evt.sender.name,
							senderId: evt.sender.id,
							senderAvatar: evt.sender.avatar,
							recipient: recipientLabel,
							recipientId: evt.recipient?.id,
							...resolvedRecipientNames.length > 0 ? { recipientNames: resolvedRecipientNames } : {},
							...evt.recipients.length > 1 ? {
								recipientCount: evt.recipients.length,
								isSendToAll: true
							} : {},
							comboCount: Math.max(1, Number(evt.comboCount) || 1),
							comboGroupId,
							timestamp: evt.timestamp || now
						};
						setGiftCelebrationQueue((prev) => {
							if (prev.some((item) => item.id === celebrationEvent.id)) return prev;
							return [...prev.slice(-47), celebrationEvent];
						});
					},
					onSpeaking: ({ userId, level }) => {
						if (cancelled || userId === currentUser.id) return;
						setRemoteSpeakingMap((prev) => ({
							...prev,
							[userId]: level
						}));
					},
					onMicUpdated: ({ userId, isMuted, hostMuted, byHost }) => {
						if (cancelled) return;
						if (isMuted) setRemoteSpeakingMap((prev) => {
							if (!prev[userId]) return prev;
							const next = { ...prev };
							delete next[userId];
							return next;
						});
						if (userId !== currentUser.id) return;
						partyRoomAudioEngine.setMicMuted(isMuted);
						if (byHost) showToast(hostMuted ? "Host muted your microphone." : "Host unmuted your microphone.");
					},
					onSeatInvite: (invite) => {
						if (cancelled) return;
						setPendingInvite(invite);
						showToast(`${invite.fromHost.name} invited you to Guest Seat #${invite.seatIndex + 1}.`);
					},
					onSeatInviteResult: ({ userName, accepted, seatIndex }) => {
						if (cancelled) return;
						if (accepted) showToast(`${userName} accepted your invite and joined Seat #${(seatIndex ?? 0) + 1}.`);
						else showToast(`${userName} declined your seat invitation.`);
					},
					onSeatRequest: (req) => {
						if (cancelled) return;
						showToast(req.seatIndex >= 0 ? `${req.user.name} requested Guest Seat #${req.seatIndex + 1}.` : `${req.user.name} requested a guest seat.`);
					},
					onSeatRequestResult: ({ accepted, seatIndex }) => {
						if (cancelled) return;
						if (accepted) showToast(`Seat request approved! You are on Seat #${(seatIndex ?? 0) + 1}.`);
						else showToast("Host declined your seat request.");
					},
					onSeatRemoved: ({ targetUserId, reason }) => {
						if (cancelled || targetUserId !== currentUser.id) return;
						showToast(reason === "seat_locked" ? "That seat was locked. You are now listening." : reason === "vip_cleared" || reason === "vip_reassigned" ? "VIP seat updated. You are now listening." : "Host moved you to Listener.");
					},
					onVipUpdated: ({ vipSeat }) => {
						if (cancelled) return;
						if (vipSeat?.id === currentUser.id) showToast("You have been assigned to the VIP seat!");
					},
					onLayoutUpdated: ({ guestSeatCount: nextCount }) => {
						if (cancelled) return;
						showToast(`Guest seat layout updated to ${nextCount} seats.`);
					},
					onMusicUpdated: (musicState) => {
						if (cancelled) return;
						setRoom((prev) => ({
							...prev,
							musicState
						}));
					},
					onSfuTrackPublished: () => {
						if (cancelled) return;
						partyRoomAudioEngine.notifyRemoteSfuTrackAvailable();
					},
					onClosed: (reason) => {
						if (cancelled || exitingRef.current) return;
						exitingRef.current = true;
						releasePartyScreenWakeLock(`party_room_${payload.room.id}_${currentUser.id}`);
						showToast(reason || "Party room ended.");
						socketRef.current?.disconnect();
						partyRoomAudioEngine.disconnect().catch(() => {});
						setTimeout(() => onCloseRef.current(), 600);
					}
				});
				socketRef.current = socket;
				await partyRoomAudioEngine.connect({
					roomId: payload.room.id,
					userId: currentUser.id,
					userName: currentUser.name,
					role: initialRole,
					credentials: payload.rtcCredentials,
					initialMuted: payload.room.hostMutedUserIds?.includes(currentUser.id) || false,
					onLocalSpeakingLevel: (level) => {
						socketRef.current?.sendSpeakingLevel(level);
					},
					onSfuTrackPublished: (sessionId, trackName) => {
						socketRef.current?.notifySfuTrackPublished(sessionId, trackName);
					}
				});
			} catch (err) {
				if (!cancelled) showToast(err?.message || "Could not connect to Party Room.");
			}
		};
		boot();
		return () => {
			cancelled = true;
			if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
			for (const timer of giftBannerTimersRef.current.values()) clearTimeout(timer);
			giftBannerTimersRef.current.clear();
			socketRef.current?.disconnect();
			socketRef.current = null;
			if (!exitingRef.current) {
				releasePartyScreenWakeLock(`party_room_${initialRoom.id}_${currentUser.id}`);
				partyRoomAudioEngine.disconnect().catch(() => {});
				partyRoomService.leaveRoom(initialRoom.id, currentUser.id, false);
			}
		};
	}, [
		initialRoom.id,
		currentUser.id,
		showToast
	]);
	(0, import_react.useEffect)(() => {
		const prevWasSpeaker = lastRoleRef.current === "host" || lastRoleRef.current === "vip" || lastRoleRef.current === "guest";
		const nowIsSpeaker = isLocalSpeaker;
		lastRoleRef.current = myRole;
		if (prevWasSpeaker === nowIsSpeaker) return;
		const targetRole = nowIsSpeaker ? myRole : "listener";
		const muted = nowIsSpeaker ? isLocalHostMuted : true;
		roleSyncQueueRef.current = roleSyncQueueRef.current.then(async () => {
			const creds = await partyRoomService.fetchRtcCredentials(roomId, currentUser.id);
			await partyRoomAudioEngine.updateRole(targetRole, creds, { muted });
		}).catch(() => {});
	}, [
		myRole,
		isLocalSpeaker,
		isLocalHostMuted,
		roomId,
		currentUser.id
	]);
	(0, import_react.useEffect)(() => {
		const id = setInterval(() => {
			setRemoteSpeakingMap((prev) => {
				const keys = Object.keys(prev);
				if (keys.length === 0) return prev;
				let changed = false;
				const next = {};
				for (const k of keys) {
					const v = prev[k] || 0;
					if (v > 4) {
						next[k] = Math.floor(v * .55);
						changed = true;
					} else if (v > 0) changed = true;
				}
				return changed ? next : prev;
			});
		}, 350);
		return () => clearInterval(id);
	}, []);
	const handleCopyRoomId = async () => {
		try {
			await navigator.clipboard.writeText(roomCode);
			setCopiedId(true);
			showToast(`Room ID ${roomCode} copied!`);
			setTimeout(() => setCopiedId(false), 1800);
		} catch {
			showToast(`Room ID: ${roomCode}`);
		}
	};
	const handleShareRoom = async () => {
		const shareUrl = `${window.location.origin}/?party=${encodeURIComponent(roomId)}`;
		const shareText = `Join "${room.title}" on Lenzo Party (Room ID: ${roomCode})`;
		try {
			if (navigator.share) {
				await navigator.share({
					title: `Lenzo Party — ${room.title}`,
					text: shareText,
					url: shareUrl
				});
				return;
			}
			await navigator.clipboard.writeText(`${shareText}\n${shareUrl}`);
			showToast("Room invite link copied!");
		} catch {
			showToast(`Share Room ID: ${roomCode}`);
		}
	};
	const handleToggleMic = async () => {
		if (!isLocalSpeaker) {
			showToast("Take an open seat to use your microphone.");
			return;
		}
		const nextMuted = !audioSnap.isMicMuted;
		if (!nextMuted && isLocalHostMuted) {
			showToast("Your microphone is muted by the Host.");
			return;
		}
		try {
			await partyRoomAudioEngine.setMicMuted(nextMuted);
		} catch (err) {
			showToast(err?.message || "Could not update microphone.");
			return;
		}
		try {
			await partyRoomService.setSelfMicMuted(roomId, currentUser.id, nextMuted);
		} catch (err) {
			await partyRoomAudioEngine.setMicMuted(!nextMuted).catch(() => {});
			showToast(err?.message || "Could not update microphone.");
		}
	};
	const handleToggleSpeaker = () => {
		partyRoomAudioEngine.setSpeakerMuted(!audioSnap.isSpeakerMuted);
	};
	const handleTakeSeat = async (seatIndex) => {
		try {
			const res = await partyRoomService.takeSeat(roomId, currentUser, seatIndex);
			lastRoleRef.current = "guest";
			setRoom(res.room);
			setParticipants(res.participants);
			await partyRoomAudioEngine.updateRole("guest", res.rtcCredentials, { muted: Boolean(res.room.hostMutedUserIds?.includes(currentUser.id)) });
			showToast(`Joined Guest Seat #${res.seatIndex + 1}.`);
		} catch (err) {
			showToast(err?.message || "Could not take seat.");
		}
	};
	const handleLeaveSeat = async () => {
		try {
			const res = await partyRoomService.leaveSeat(roomId, currentUser.id);
			lastRoleRef.current = "listener";
			setRoom(res.room);
			setParticipants(res.participants);
			await partyRoomAudioEngine.updateRole("listener", res.rtcCredentials);
			showToast("You stepped down to Listener.");
		} catch (err) {
			showToast(err?.message || "Could not leave seat.");
		}
	};
	const handleRequestSeat = async (seatIndex, forceCancel = false) => {
		const shouldCancel = forceCancel || seatIndex === void 0 && hasPendingSeatRequest || typeof seatIndex === "number" && myPendingSeatRequest?.seatIndex === seatIndex;
		try {
			const res = await partyRoomService.requestSeat(roomId, currentUser, seatIndex, shouldCancel);
			setRoom(res.room);
			showToast(shouldCancel ? "Seat request cancelled." : typeof seatIndex === "number" ? `Requested Guest Seat #${seatIndex + 1}. Waiting for Host approval.` : "Seat request sent to Host.");
		} catch (err) {
			showToast(err?.message || "Could not send seat request.");
		}
	};
	const handleRespondInvite = async (accept) => {
		if (!activeIncomingInvite) return;
		setPendingInvite(null);
		try {
			const res = await partyRoomService.respondSeat(roomId, currentUser, accept ? "accept_invite" : "decline_invite");
			if (accept && res.rtcCredentials) lastRoleRef.current = "guest";
			setRoom(res.room);
			if (accept && res.rtcCredentials) {
				await partyRoomAudioEngine.updateRole("guest", res.rtcCredentials, { muted: Boolean(res.room.hostMutedUserIds?.includes(currentUser.id)) });
				showToast(`Joined Guest Seat #${(res.seatIndex ?? 0) + 1}!`);
				setIsInviteOpen(false);
			} else if (!accept) showToast("Seat invitation declined.");
		} catch (err) {
			showToast(err?.message || "Could not respond to invitation.");
		}
	};
	const handleCancelInvite = async (targetUserId) => {
		try {
			const res = await partyRoomService.inviteToSeat(roomId, currentUser.id, targetUserId, void 0, true);
			setRoom(res.room);
			showToast("Seat invitation cancelled.");
		} catch (err) {
			showToast(err?.message || "Could not cancel invitation.");
		}
	};
	const handleRespondRequest = async (targetUserId, accept) => {
		try {
			const res = await partyRoomService.respondSeat(roomId, currentUser, accept ? "accept_request" : "decline_request", targetUserId);
			setRoom(res.room);
			showToast(accept ? "Guest seated." : "Request declined.");
		} catch (err) {
			showToast(err?.message || "Action failed.");
		}
	};
	const handleHostMuteAll = async () => {
		const nextMuted = !room.allMuted;
		try {
			const res = await partyRoomService.muteAllSpeakers(roomId, currentUser.id, nextMuted);
			setRoom(res.room);
			if (res.participants) setParticipants(res.participants);
			showToast(nextMuted ? `Muted all speakers (${res.affectedCount}).` : `Unmuted all speakers (${res.affectedCount}).`);
		} catch (err) {
			showToast(err?.message || "Could not toggle Mute All.");
		}
	};
	const handleChangeSeatLayout = async (targetCount) => {
		if (layoutBusy) return;
		if (!isGuestSeatLayoutUnlocked(targetCount, hostLevel, isAdmin)) {
			const reqLvl = getRequiredLevelForGuestSeats(targetCount);
			showToast(`${targetCount} Guest Seats auto-unlocks at Host Level ${reqLvl} (Current: LV.${hostLevel}).`);
			return;
		}
		if (targetCount === guestSeatCount && !layoutConflict) return;
		setLayoutBusy(true);
		try {
			const res = await partyRoomService.changeSeatLayout(roomId, currentUser.id, targetCount);
			if ("error" in res) {
				if (res.conflict) {
					setLayoutConflict(res.conflict);
					showToast(res.error);
				} else showToast(res.error);
				return;
			}
			setLayoutConflict(null);
			setRoom(res.room);
			if (res.participants) setParticipants(res.participants);
			showToast(res.relocatedCount > 0 ? `Layout changed to ${targetCount} Guest Seats (${res.relocatedCount} guest${res.relocatedCount === 1 ? "" : "s"} preserved in open slots).` : `Layout updated to ${targetCount} Guest Seats.`);
		} finally {
			setLayoutBusy(false);
		}
	};
	const handleAssignVip = async (targetUserId) => {
		try {
			const res = await partyRoomService.assignVip(roomId, currentUser.id, targetUserId);
			setRoom(res.room);
			if (res.participants) setParticipants(res.participants);
			showToast(res.vipSeat ? `${res.vipSeat.name} assigned as VIP!` : "VIP seat cleared.");
			setSelectedSeatModal(null);
		} catch (err) {
			showToast(err?.message || "Could not update VIP seat.");
		}
	};
	const handleMoveGuest = async (targetUserId, toSeatIndex) => {
		try {
			const res = await partyRoomService.moveGuestSeat(roomId, currentUser.id, targetUserId, toSeatIndex);
			setRoom(res.room);
			if (res.participants) setParticipants(res.participants);
			setMovingUserId(null);
			setSelectedSeatModal(null);
			showToast(`Moved guest to Seat #${toSeatIndex + 1}.`);
		} catch (err) {
			showToast(err?.message || "Could not move guest.");
		}
	};
	const handleHostMuteSpeaker = async (targetUserId, muted) => {
		try {
			const res = await partyRoomService.hostMuteGuest(roomId, currentUser.id, targetUserId, muted);
			setRoom(res.room);
			setSelectedSeatModal(null);
			showToast(muted ? "Speaker muted." : "Speaker unmuted.");
		} catch (err) {
			showToast(err?.message || "Could not update mic.");
		}
	};
	const handleHostRemoveSpeaker = async (targetUserId) => {
		try {
			const res = await partyRoomService.removeGuestFromSeat(roomId, currentUser.id, targetUserId);
			setRoom(res.room);
			setParticipants(res.participants);
			setSelectedSeatModal(null);
			showToast("Moved speaker to Listener.");
		} catch (err) {
			showToast(err?.message || "Could not remove speaker.");
		}
	};
	const handleHostToggleLockSeat = async (seatIndex, locked) => {
		try {
			const res = await partyRoomService.lockSeat(roomId, currentUser.id, seatIndex, locked);
			setRoom(res.room);
			setSelectedSeatModal(null);
			showToast(locked ? `Seat #${seatIndex + 1} locked.` : `Seat #${seatIndex + 1} unlocked.`);
		} catch (err) {
			showToast(err?.message || "Could not update seat lock.");
		}
	};
	const handleHostInvite = async (targetUserId, seatIndex) => {
		const resolvedSeat = typeof seatIndex === "number" ? seatIndex : inviteSeatIndex ?? void 0;
		try {
			const res = await partyRoomService.inviteToSeat(roomId, currentUser.id, targetUserId, resolvedSeat);
			setRoom(res.room);
			setInviteSeatIndex(null);
			showToast(res.invite ? `Invitation sent for Seat #${res.invite.seatIndex + 1}.` : "Seat invitation sent.");
		} catch (err) {
			showToast(err?.message || "Could not send invitation.");
		}
	};
	const handleToggleAllowJoin = async (allow) => {
		try {
			const res = await partyRoomService.updateSettings(roomId, currentUser.id, { allowJoin: allow });
			setRoom(res.room);
			showToast(allow ? "Open seating enabled." : "Host approval enabled.");
		} catch (err) {
			showToast(err?.message || "Could not update permissions.");
		}
	};
	const handleToggleRoomLock = async (locked) => {
		try {
			const res = await partyRoomService.updateSettings(roomId, currentUser.id, { isLocked: locked });
			setRoom(res.room);
			showToast(locked ? "Guest seating locked." : "Guest seating unlocked.");
		} catch (err) {
			showToast(err?.message || "Could not update room lock.");
		}
	};
	const handleSaveSettings = async (e) => {
		e.preventDefault();
		if (savingSettings) return;
		setSavingSettings(true);
		try {
			const res = await partyRoomService.updateSettings(roomId, currentUser.id, {
				title: editTitle.trim() || room.title,
				announcement: editAnnouncement.trim(),
				allowJoin: editAllowJoin,
				isLocked: editIsLocked
			});
			setRoom(res.room);
			setIsSettingsOpen(false);
			showToast("Room settings saved.");
		} catch (err) {
			showToast(err?.message || "Could not save settings.");
		} finally {
			setSavingSettings(false);
		}
	};
	const handleUpdateRoomTheme = async (themeId, customImageUrl) => {
		if (themeBusy) return;
		setThemeBusy(true);
		try {
			const res = await partyRoomService.updateSettings(roomId, currentUser.id, {
				themeId,
				customBackgroundImage: themeId === "custom" ? customImageUrl || "" : ""
			});
			setRoom(res.room);
			showToast(themeId === "custom" ? "Custom room background applied!" : "Room theme updated for everyone!");
		} catch (err) {
			showToast(err?.message || "Could not update room theme.");
		} finally {
			setThemeBusy(false);
		}
	};
	const handleMusicControl = (0, import_react.useCallback)(async (payload) => {
		const res = await partyRoomService.controlMusic(roomId, currentUser.id, payload);
		setRoom(res.room);
	}, [roomId, currentUser.id]);
	const handleMusicTrackEnded = (0, import_react.useCallback)(() => {
		if (!canManage) return;
		handleMusicControl({
			action: "next",
			autoFromEnded: true
		}).catch(() => {});
	}, [canManage, handleMusicControl]);
	const handleMusicProgressUpdate = (0, import_react.useCallback)((pos, dur) => {
		setMusicProgress((prev) => {
			if (Math.abs(prev.pos - pos) < .4 && Math.abs(prev.dur - dur) < .5) return prev;
			return {
				pos,
				dur
			};
		});
	}, []);
	const handleDismissJoinEntry = (0, import_react.useCallback)((entryId) => {
		setJoinEntryQueue((prev) => prev.filter((item) => item.id !== entryId));
	}, []);
	const handleChatInputChange = (nextVal) => {
		setChatInput(nextVal);
		const atMatch = nextVal.match(/(?:^|\s)@([^\s@]{0,24})$/);
		if (atMatch) {
			setMentionQuery(atMatch[1].toLowerCase());
			setIsMentionPickerOpen(true);
		} else if (isMentionPickerOpen) {
			setIsMentionPickerOpen(false);
			setMentionQuery("");
		}
	};
	const handleInsertMention = (userId, userName) => {
		const cleanTag = userName.trim().replace(/\s+/g, "");
		setActiveMentions((prev) => prev.some((m) => m.userId === userId) ? prev : [...prev, {
			userId,
			userName
		}]);
		setChatInput((prev) => {
			const replaced = prev.replace(/(^|\s)@([^\s@]{0,24})$/, `$1@${cleanTag} `);
			if (replaced !== prev) return replaced.slice(0, 300);
			return `${prev}${prev.length > 0 && !prev.endsWith(" ") ? " " : ""}@${cleanTag} `.slice(0, 300);
		});
		setIsMentionPickerOpen(false);
		setMentionQuery("");
		chatInputRef.current?.focus();
	};
	const handleStartReply = (msg) => {
		setEditingMessage(null);
		setReplyTarget({
			messageId: msg.id,
			userId: msg.userId,
			userName: msg.userName,
			text: msg.text.slice(0, 120)
		});
		chatInputRef.current?.focus();
	};
	const handleStartEdit = (msg) => {
		setReplyTarget(null);
		setEditingMessage(msg);
		setChatInput(msg.text);
		setIsEmojiOpen(false);
		chatInputRef.current?.focus();
	};
	const handleDeleteChatMessage = async (msg) => {
		try {
			await partyRoomService.deleteChatMessage(roomId, currentUser.id, msg.id);
			setMessages((prev) => prev.filter((m) => m.id !== msg.id));
			if (editingMessage?.id === msg.id) {
				setEditingMessage(null);
				setChatInput("");
			}
		} catch (err) {
			showToast(err?.message || "Could not delete comment.");
		}
	};
	const handleClearChatHistory = async () => {
		if (!canManage) return;
		try {
			const res = await partyRoomService.clearChatHistory(roomId, currentUser.id);
			setMessages(res.systemMessage ? [res.systemMessage] : []);
			showToast("Chat history cleared.");
		} catch (err) {
			showToast(err?.message || "Could not clear chat history.");
		}
	};
	const handleToggleModerator = async (targetUser) => {
		if (!isHost) {
			showToast("Only the Room Host can appoint or remove Moderators.");
			return;
		}
		if (targetUser.id === room.host.id) return;
		const currentlyMod = moderatorIdsSet.has(targetUser.id);
		try {
			if (currentlyMod) {
				const res = await partyRoomService.removeRoomModerator(roomId, currentUser.id, targetUser.id);
				setRoom(res.room);
				if (auth.currentUser?.uid === room.host.id) removeHostModerator({
					hostId: room.host.id,
					moderatorUserId: targetUser.id
				});
				showToast(`${targetUser.name} removed from Moderators.`);
			} else {
				if (roomModerators.length >= 10) {
					showToast(`Maximum 10 permanent moderators reached.`);
					return;
				}
				const res = await partyRoomService.addRoomModerator(roomId, currentUser.id, targetUser);
				setRoom(res.room);
				if (auth.currentUser?.uid === room.host.id) assignHostModerator({
					hostId: room.host.id,
					hostName: room.host.name,
					targetUser
				});
				showToast(`${targetUser.name} is now a Permanent Moderator! 🛡️`);
			}
			setSelectedSeatModal(null);
			setSelectedUserModal(null);
		} catch (err) {
			showToast(err?.message || "Could not update Moderator status.");
		}
	};
	const handleConfirmKick = async (duration) => {
		if (!kickTarget || isKickSubmitting) return;
		setIsKickSubmitting(true);
		try {
			const res = await partyRoomService.kickParticipant(roomId, currentUser.id, kickTarget, duration);
			setRoom(res.room);
			if (res.participants) setParticipants(res.participants);
			if (auth.currentUser) kickUserFromRoom({
				roomId,
				roomTitle: room.title,
				hostId: room.host.id,
				targetUser: kickTarget,
				durationType: duration
			});
			showToast(`Kicked ${kickTarget.name} (${formatKickDurationLabel(duration)}).`);
			setKickTarget(null);
			setSelectedSeatModal(null);
			setSelectedUserModal(null);
		} catch (err) {
			showToast(err?.message || "Could not kick user.");
		} finally {
			setIsKickSubmitting(false);
		}
	};
	const handleUnkickUser = async (targetUserId, targetName) => {
		try {
			const res = await partyRoomService.unkickParticipant(roomId, currentUser.id, targetUserId);
			setRoom(res.room);
			if (auth.currentUser) unkickUserFromRoom(roomId, targetUserId);
			showToast(`Lifted kick for ${targetName || "user"}.`);
		} catch (err) {
			showToast(err?.message || "Could not lift kick.");
		}
	};
	const handleBlockFromRoom = async (targetUser) => {
		if (isVisiblyProtectedStaff(targetUser.id)) {
			showToast("Official Moderators and Official IDs cannot be blocked.");
			return;
		}
		if (!canModerateUser(targetUser.id)) {
			showToast("You do not have permission to block this user.");
			return;
		}
		try {
			const res = await partyRoomService.blockParticipantFromRoom(roomId, currentUser.id, targetUser);
			setRoom(res.room);
			if (res.participants) setParticipants(res.participants);
			if (onBlockUser) {
				const blockRes = await onBlockUser(targetUser);
				if (blockRes && blockRes.success === false) {
					showToast(blockRes.error || "This account is protected and cannot be blocked.");
					return;
				}
			}
			showToast(`${targetUser.name} blocked from your Party Room.`);
			setSelectedSeatModal(null);
			setSelectedUserModal(null);
		} catch (err) {
			showToast(err?.message || "Could not block user.");
		}
	};
	const isFollowingTarget = (0, import_react.useCallback)((target) => {
		if (Object.prototype.hasOwnProperty.call(followingMap, target.id)) return Boolean(followingMap[target.id]);
		if (typeof target.isFollowing === "boolean") return target.isFollowing;
		return profileService.isFollowingLocally(target.id);
	}, [followingMap]);
	const handleFollowToggle = async (targetUser) => {
		if (!targetUser?.id || targetUser.id === currentUser.id) return;
		const prev = isFollowingTarget(targetUser);
		setFollowingMap((m) => ({
			...m,
			[targetUser.id]: !prev
		}));
		try {
			let nextFollowing;
			if (onToggleFollow) {
				const res = await onToggleFollow(targetUser.id);
				if (typeof res === "boolean") nextFollowing = res;
			} else nextFollowing = (await profileService.toggleFollow(targetUser.id, currentUser.id)).isFollowing;
			const resolved = typeof nextFollowing === "boolean" ? nextFollowing : !prev;
			setFollowingMap((m) => ({
				...m,
				[targetUser.id]: resolved
			}));
			showToast(resolved ? `Following ${targetUser.name}` : `Unfollowed ${targetUser.name}`);
		} catch (err) {
			setFollowingMap((m) => ({
				...m,
				[targetUser.id]: prev
			}));
			showToast(err?.message || "Could not update follow status.");
		}
	};
	const handlePersonalBlockUser = async (targetUser) => {
		if (!targetUser?.id || targetUser.id === currentUser.id) return;
		if (isVisiblyProtectedStaff(targetUser.id)) {
			showToast("Official Moderators and Official IDs cannot be blocked.");
			return;
		}
		try {
			if (onBlockUser) {
				const blockRes = await onBlockUser(targetUser);
				if (blockRes && blockRes.success === false) {
					showToast(blockRes.error || "This account is protected and cannot be blocked.");
					return;
				}
			}
			showToast(`Blocked ${targetUser.name}.`);
			setSelectedSeatModal(null);
			setSelectedUserModal(null);
		} catch (err) {
			showToast(err?.message || "Could not block user.");
		}
	};
	const handleSubmitReport = async (reason, details) => {
		if (!reportTarget || isReportSubmitting) return;
		setIsReportSubmitting(true);
		try {
			if (auth.currentUser) await submitContentReport({
				targetType: "user",
				targetId: reportTarget.id,
				targetOwnerUid: reportTarget.id,
				reason,
				details: `[Party Room ${room.roomCode || roomId}] ${details}`.trim()
			});
			showToast(`Report submitted for ${reportTarget.name}. Thank you for keeping Lenzo Party safe.`);
			setReportTarget(null);
			setSelectedSeatModal(null);
			setSelectedUserModal(null);
		} catch (err) {
			showToast(err?.message || "Could not submit report right now.");
		} finally {
			setIsReportSubmitting(false);
		}
	};
	const handleSendChat = async (e) => {
		e.preventDefault();
		const clean = chatInput.trim();
		if (!clean) return;
		setChatInput("");
		setIsEmojiOpen(false);
		setIsMentionPickerOpen(false);
		setMentionQuery("");
		if (editingMessage) {
			const targetMsg = editingMessage;
			setEditingMessage(null);
			try {
				const res = await partyRoomService.editChatMessage(roomId, currentUser.id, targetMsg.id, clean);
				setMessages((prev) => prev.map((m) => m.id === targetMsg.id ? {
					...m,
					...res.message
				} : m));
			} catch (err) {
				showToast(err?.message || "Could not edit comment.");
			}
			return;
		}
		const resolvedMentions = [...activeMentions];
		for (const p of participants) {
			const tag = `@${p.user.name.trim().replace(/\s+/g, "")}`.toLowerCase();
			if (clean.toLowerCase().includes(tag) && !resolvedMentions.some((m) => m.userId === p.user.id)) resolvedMentions.push({
				userId: p.user.id,
				userName: p.user.name
			});
		}
		const currentReply = replyTarget;
		setReplyTarget(null);
		setActiveMentions([]);
		try {
			await partyRoomService.sendChat(roomId, currentUser, clean, {
				...currentReply ? { replyTo: currentReply } : {},
				...resolvedMentions.length > 0 ? { mentions: resolvedMentions } : {}
			});
		} catch (err) {
			showToast(err?.message || "Could not send message.");
		}
	};
	const handleGiftCelebrationFinished = (0, import_react.useCallback)((finishedEventId) => {
		setGiftCelebrationQueue((prev) => prev.filter((item) => item.id !== finishedEventId));
	}, []);
	const handleSendRoomGift = async (gift, quantity, recipients, options) => {
		const recipientKey = recipients.length > 1 ? "all_seated" : recipients[0]?.id || room.host.id;
		const recipientLabel = recipients.length > 1 ? `All Seated (${recipients.length})` : recipients[0]?.name || room.host.name || "Host";
		const resolvedComboGroupId = options?.comboGroupId || `cg_${currentUser.id}_${recipientKey}_${gift.id}_${Date.now()}`;
		const result = await onSendGift(gift, quantity, recipients, {
			...options,
			comboGroupId: resolvedComboGroupId,
			roomId,
			onOptimisticStart: ({ eventId, actualRoundsSent, actualGiftsSent }) => {
				const now = Date.now();
				optimisticGiftEventIdsRef.current.add(eventId);
				if (optimisticGiftEventIdsRef.current.size > 200) {
					const oldest = optimisticGiftEventIdsRef.current.values().next().value;
					if (oldest) optimisticGiftEventIdsRef.current.delete(oldest);
				}
				const qty = Math.max(1, actualRoundsSent || quantity);
				const eventCoins = Number(gift?.coins || 0) * qty * Math.max(1, recipients.length);
				const streamKey = `${currentUser.id}:${recipientKey}:${gift.id}:${resolvedComboGroupId}`;
				setActiveGiftBanners((prev) => {
					const existingIdx = prev.findIndex((b) => b.streamKey === streamKey);
					if (existingIdx >= 0) {
						const existing = prev[existingIdx];
						const updated = {
							...existing,
							eventId,
							quantity: qty,
							comboCount: Math.max(existing.comboCount + 1, Number(options?.comboCount) || 1),
							totalGiftsInCombo: existing.totalGiftsInCombo + qty,
							totalCoinsInCombo: existing.totalCoinsInCombo + eventCoins,
							pulseKey: existing.pulseKey + 1,
							updatedAt: now,
							expiresAt: now + 4500
						};
						const next = [...prev];
						next[existingIdx] = updated;
						return next;
					}
					return [{
						streamKey,
						eventId,
						comboGroupId: resolvedComboGroupId,
						senderId: currentUser.id,
						senderName: currentUser.name,
						senderAvatar: currentUser.avatar,
						recipientLabel,
						giftId: gift.id,
						giftName: gift.name,
						giftIcon: gift.icon,
						giftThumbnailUrl: gift.thumbnailUrl,
						quantity: qty,
						comboCount: Math.max(1, Number(options?.comboCount) || 1),
						totalGiftsInCombo: qty,
						totalCoinsInCombo: eventCoins,
						pulseKey: 1,
						updatedAt: now,
						expiresAt: now + 4500
					}, ...prev].slice(0, 12);
				});
				const prevTimer = giftBannerTimersRef.current.get(streamKey);
				if (prevTimer) clearTimeout(prevTimer);
				const expiryTimer = setTimeout(() => {
					giftBannerTimersRef.current.delete(streamKey);
					setActiveGiftBanners((prev) => prev.filter((b) => b.streamKey !== streamKey));
				}, 4500);
				giftBannerTimersRef.current.set(streamKey, expiryTimer);
				const resolvedRecipientNames = recipients.map((r) => r?.name).filter((n) => Boolean(n && n.trim()));
				const totalRepeatPlays = Math.max(1, actualGiftsSent || qty * Math.max(1, recipients.length));
				const celebrationEvent = {
					id: eventId,
					gift,
					quantity: totalRepeatPlays,
					repeatCount: totalRepeatPlays,
					sender: currentUser.name,
					senderId: currentUser.id,
					senderAvatar: currentUser.avatar,
					recipient: recipientLabel,
					recipientId: recipients[0]?.id,
					...resolvedRecipientNames.length > 0 ? { recipientNames: resolvedRecipientNames } : {},
					...recipients.length > 1 ? {
						recipientCount: recipients.length,
						isSendToAll: true
					} : {},
					comboCount: Math.max(1, Number(options?.comboCount) || 1),
					comboGroupId: resolvedComboGroupId,
					timestamp: now
				};
				setGiftCelebrationQueue((prev) => {
					if (prev.some((item) => item.id === celebrationEvent.id)) return prev;
					return [...prev.slice(-47), celebrationEvent];
				});
			}
		});
		if (result && result.success) {
			const eventId = result.transactionId || `pgift_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
			partyRoomService.broadcastGift(roomId, {
				eventId,
				sender: currentUser,
				recipients,
				gift,
				quantity: Math.max(1, result.actualRoundsSent || quantity),
				comboCount: options?.comboCount || 1,
				comboGroupId: resolvedComboGroupId,
				comboSequence: options?.comboCount || 1
			}).catch(() => {});
		}
		return result;
	};
	const getSpeakingLevel = (userId) => {
		const engineLevel = audioSnap.speakingLevels?.[userId] || 0;
		if (userId === currentUser.id) return audioSnap.isMicMuted ? 0 : engineLevel;
		return Math.max(engineLevel, remoteSpeakingMap[userId] || 0);
	};
	const isUserMuted = (userId) => {
		if (userId === currentUser.id) return audioSnap.isMicMuted || isLocalHostMuted;
		const rec = participantMuteMap.get(userId);
		if (rec) return rec.isMuted || rec.hostMuted;
		return Boolean(room.hostMutedUserIds?.includes(userId));
	};
	const isUserHostMuted = (userId) => Boolean(room.hostMutedUserIds?.includes(userId));
	const seatDensity = (0, import_react.useMemo)(() => {
		if (guestSeatCount === 4) return {
			gap: "gap-x-3 gap-y-2.5",
			starSize: "w-[66px] h-[66px] sm:w-[74px] sm:h-[74px]",
			avatarSize: "w-[34px] h-[34px] sm:w-[38px] sm:h-[38px]",
			plusIcon: "w-5 h-5",
			nameText: "text-[11px]"
		};
		if (guestSeatCount === 8) return {
			gap: "gap-x-2.5 gap-y-2",
			starSize: "w-[58px] h-[58px] sm:w-[64px] sm:h-[64px]",
			avatarSize: "w-[30px] h-[30px] sm:w-[34px] sm:h-[34px]",
			plusIcon: "w-4 h-4",
			nameText: "text-[10px]"
		};
		if (guestSeatCount === 12) return {
			gap: "gap-x-2 gap-y-1.5",
			starSize: "w-[50px] h-[50px] sm:w-[56px] sm:h-[56px]",
			avatarSize: "w-[26px] h-[26px] sm:w-[30px] sm:h-[30px]",
			plusIcon: "w-4 h-4",
			nameText: "text-[10px]"
		};
		return {
			gap: "gap-x-1.5 gap-y-1",
			starSize: "w-[44px] h-[44px] sm:w-[48px] sm:h-[48px]",
			avatarSize: "w-[22px] h-[22px] sm:w-[25px] sm:h-[25px]",
			plusIcon: "w-3.5 h-3.5",
			nameText: "text-[9px]"
		};
	}, [guestSeatCount]);
	const musicState = room.musicState || null;
	const activeMusicTrack = musicState && (musicState.status === "playing" || musicState.status === "paused") ? musicState.activeTrack : null;
	const isMusicPlaying = Boolean(activeMusicTrack && musicState?.status === "playing");
	const youtubeAudioSyncNode = /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PartyYouTubeAudioSync, {
		ref: ytAudioRef,
		musicState,
		isSpeakerMuted: audioSnap.isSpeakerMuted,
		isLocalMusicMuted,
		localVolumePercent: localMusicVolume,
		canManage,
		onAutoplayBlockedChange: setMusicAutoplayBlocked,
		onTrackEnded: handleMusicTrackEnded,
		onProgressUpdate: handleMusicProgressUpdate
	});
	if (isMinimized) return youtubeAudioSyncNode;
	const hostMuted = isUserMuted(room.host.id);
	const hostSpeakingLevel = hostMuted ? 0 : getSpeakingLevel(room.host.id);
	const hostSpeaking = !hostMuted && hostSpeakingLevel > 5;
	const hostCoins = room.seatCoinsReceived?.[room.host.id] || 0;
	const hostVipLevel = Number(room.host.vipLevel || 0);
	const vipMuted = vipUser ? isUserMuted(vipUser.id) : false;
	const vipHostMuted = vipUser ? isUserHostMuted(vipUser.id) : false;
	const vipSpeakingLevel = vipUser && !vipMuted ? getSpeakingLevel(vipUser.id) : 0;
	const vipSpeaking = Boolean(vipUser && !vipMuted && vipSpeakingLevel > 5);
	const vipCoins = vipUser ? room.seatCoinsReceived?.[vipUser.id] || 0 : 0;
	const vipUserLevel = typeof vipUser?.level === "number" ? vipUser.level : 1;
	const vipUserTier = Number(vipUser?.vipLevel || 0);
	const occupiedStageCount = 1 + (vipUser ? 1 : 0) + occupiedGuests.length;
	const totalStageSeats = 2 + guestSeatCount;
	const activeLiveSpeakersCount = (!hostMuted ? 1 : 0) + (vipUser && !vipMuted ? 1 : 0) + occupiedGuests.filter((g) => !isUserMuted(g.user.id)).length;
	const activeThemeState = resolvePartyRoomTheme(room.themeId, room.customBackgroundImage);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "h-dvh-screen w-full overflow-hidden flex flex-col relative text-white select-none bg-[#0B0518]",
		style: { background: activeThemeState.theme.backdropStyle },
		"data-testid": "party-room-screen",
		"data-theme-id": activeThemeState.isCustom ? "custom" : activeThemeState.theme.id,
		children: [
			activeThemeState.backgroundImageUrl && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: activeThemeState.backgroundImageUrl,
				alt: activeThemeState.isCustom ? "Custom Party Room Background" : activeThemeState.theme.name,
				referrerPolicy: "no-referrer",
				"data-testid": "party-room-bg-image",
				className: "pointer-events-none absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-300"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `pointer-events-none absolute inset-0 ${activeThemeState.isCustom ? "bg-gradient-to-b from-black/28 via-black/14 to-black/24" : activeThemeState.theme.scrimClass}` }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[520px] h-[220px] rounded-full ${activeThemeState.theme.accentGlowClass} blur-3xl` }),
			youtubeAudioSyncNode,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FullScreenGiftOverlay, {
				incomingEvents: giftCelebrationQueue,
				scopeId: roomId,
				isVisible: !isMinimized,
				isAppMuted: audioSnap.isSpeakerMuted,
				positionMode: "absolute",
				voiceSafeAudio: true,
				onEventFinished: handleGiftCelebrationFinished
			}),
			toastMsg && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				role: "status",
				className: "fixed top-16 left-1/2 -translate-x-1/2 z-[70] max-w-[90vw] px-4 py-2 rounded-2xl bg-[#1C0F36]/95 border border-purple-300/30 text-xs font-semibold text-white shadow-xl backdrop-blur-md",
				children: toastMsg
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
				className: "relative z-30 shrink-0 px-2.5 sm:px-3 pt-[max(0.5rem,env(safe-area-inset-top))] pb-2 bg-[#140829]/70 backdrop-blur-md border-b border-purple-300/15",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "max-w-3xl lg:max-w-4xl mx-auto flex items-center justify-between gap-1.5 sm:gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-1.5 sm:gap-2 min-w-0 flex-1 overflow-hidden bg-white/[0.06] border border-purple-300/20 rounded-full pl-1 pr-2.5 py-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => onSelectUser?.(room.host),
							className: "relative shrink-0 rounded-full focus:outline-none",
							"aria-label": "View Host Profile",
							title: "View Host Profile",
							children: room.host.avatar ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: room.host.avatar,
								alt: room.host.name,
								referrerPolicy: "no-referrer",
								className: "w-8 h-8 sm:w-9 sm:h-9 rounded-full object-cover ring-2 ring-amber-300/85"
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-gradient-to-br from-[#8B20FF] to-[#FA26A0] flex items-center justify-center text-xs sm:text-sm font-black ring-2 ring-amber-300/85",
								children: getInitial(room.host.name)
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0 flex-1 overflow-hidden",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-1 min-w-0",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
										className: "text-[11px] sm:text-sm font-extrabold tracking-tight text-white truncate",
										children: room.title
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-[9px] sm:text-[10px] font-extrabold text-amber-300 shrink-0 tabular-nums",
										children: ["LV.", hostLevel]
									}),
									hostVipLevel > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-[9px] sm:text-[10px] font-extrabold text-fuchsia-300 shrink-0 tabular-nums",
										children: ["VIP", hostVipLevel]
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-1 text-[9.5px] sm:text-[10px] text-purple-200/80 min-w-0 max-w-full overflow-hidden",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "hidden sm:inline truncate font-medium max-w-[120px]",
										children: room.host.name
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StaffRoleTag, {
										userId: room.host.id,
										badge: room.host.publicStaffBadge,
										size: "xs"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "hidden sm:inline text-purple-300/40",
										children: "·"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => void handleCopyRoomId(),
										"data-testid": "party-copy-room-id",
										className: "flex items-center gap-1 text-purple-100/90 hover:text-white transition-colors font-semibold tabular-nums min-w-0 max-w-full overflow-hidden",
										title: "Copy Room ID",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "truncate",
											children: ["ID:", roomCode]
										}), copiedId ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-2.5 h-2.5 text-emerald-400 shrink-0" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "w-2.5 h-2.5 text-purple-300/80 shrink-0" })]
									})
								]
							})]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-1 sm:gap-1.5 shrink-0",
						children: [
							canModeratePlatform && !isHost && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setSelectedUserModal(room.host),
								className: "h-8 sm:h-9 px-2 sm:px-2.5 rounded-full bg-emerald-600/80 hover:bg-emerald-500 border border-emerald-300/60 flex items-center gap-1 text-[11px] sm:text-xs font-black text-white shadow-md transition-colors",
								title: "Moderator Controls (Drop Party / Ban 24h / Suspend / Block ID)",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "w-3.5 h-3.5 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "hidden sm:inline",
									children: "Mod"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setIsParticipantsOpen(true),
								"data-testid": "party-viewers-btn",
								className: "h-8 sm:h-9 px-2 sm:px-2.5 rounded-full bg-white/[0.08] hover:bg-white/[0.14] border border-purple-300/20 flex items-center gap-1 text-[11px] sm:text-xs font-bold tabular-nums transition-colors",
								"aria-label": "Online viewers",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "w-3.5 h-3.5 text-amber-200" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: onlineCount })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => openInviteDrawer(),
								"data-testid": "party-top-invite-btn",
								className: `relative h-8 sm:h-9 px-2 sm:px-2.5 rounded-full border flex items-center gap-1 text-[11px] sm:text-xs font-bold transition-colors ${topInviteBadgeCount > 0 ? "bg-gradient-to-r from-[#8B20FF]/85 to-[#FA26A0]/85 border-pink-300/60 text-white shadow-md shadow-fuchsia-600/30" : "bg-white/[0.08] hover:bg-white/[0.14] border-purple-300/20 text-purple-100"}`,
								"aria-label": canManage ? "Invitations and Seat Requests" : "Seat Invites and Requests",
								title: canManage ? "Invitations & Seat Requests" : "Seat Invites & Requests",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserPlus, { className: "w-3.5 h-3.5 shrink-0" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "hidden xs:inline sm:inline",
										children: "Invite"
									}),
									topInviteBadgeCount > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										"data-testid": "party-top-invite-badge",
										className: "min-w-[16px] h-4 px-1 rounded-full bg-white text-[#6B12C9] text-[10px] font-black flex items-center justify-center tabular-nums leading-none",
										children: topInviteBadgeCount
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setIsMusicOpen(true),
								"data-testid": "party-music-btn",
								className: `h-8 w-8 sm:h-9 sm:w-9 rounded-full border flex items-center justify-center transition-all ${isMusicPlaying ? "bg-gradient-to-r from-rose-500/85 to-fuchsia-600/85 border-pink-300/55 text-white shadow-md shadow-fuchsia-600/35" : "bg-white/[0.08] hover:bg-white/[0.14] border-purple-300/20 text-purple-100"}`,
								"aria-label": "YouTube Party Music",
								title: "YouTube Party Music",
								children: isMusicPlaying ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Disc3, { className: "w-4 h-4 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Music2, { className: "w-4 h-4" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => void handleShareRoom(),
								"data-testid": "party-share-btn",
								className: "h-8 w-8 sm:h-9 sm:w-9 rounded-full bg-white/[0.08] hover:bg-white/[0.14] border border-purple-300/20 flex items-center justify-center text-purple-100 transition-colors",
								"aria-label": "Share Room",
								title: "Share Room",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Share2, { className: "w-3.5 h-3.5 sm:w-4 sm:h-4" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: onMinimize,
								"data-testid": "party-minimize-btn",
								className: "h-8 w-8 sm:h-9 sm:w-9 rounded-full bg-white/[0.08] hover:bg-white/[0.14] border border-purple-300/20 flex items-center justify-center text-purple-100 transition-colors",
								"aria-label": "Minimize Room",
								title: "Minimize",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "w-3.5 h-3.5 sm:w-4 sm:h-4" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => {
									if (isHost) setIsExitConfirmOpen(true);
									else handleCleanExit(false);
								},
								"data-testid": "party-exit-btn",
								className: "h-8 w-8 sm:h-9 sm:w-9 rounded-full bg-rose-500/20 hover:bg-rose-500/35 border border-rose-400/30 flex items-center justify-center text-rose-100 transition-colors",
								"aria-label": "Leave Room",
								title: isHost ? "End or Minimize Room" : "Leave Room",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-3.5 h-3.5 sm:w-4 sm:h-4" })
							})
						]
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
				className: "relative z-10 flex-1 min-h-0 w-full max-w-3xl lg:max-w-4xl mx-auto px-3 pt-2.5 pb-2 flex flex-col gap-2.5 overflow-hidden",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PartyJoinEntryBanner, {
						currentEntry: joinEntryQueue[0] || null,
						onComplete: handleDismissJoinEntry
					}),
					activeIncomingInvite && !isLocalSpeaker && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						"data-testid": "party-incoming-invite-banner",
						className: "shrink-0 flex items-center justify-between gap-2 px-3 py-2 rounded-2xl bg-purple-600/35 border border-fuchsia-300/45 backdrop-blur-md shadow-lg",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0 text-xs",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "font-bold text-white truncate",
								children: [
									activeIncomingInvite.fromHost.name,
									" invited you to Guest Seat #",
									activeIncomingInvite.seatIndex + 1
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-[10px] text-purple-100/80",
								children: [
									"Tap Accept to join · Expires in ",
									Math.max(0, Math.ceil((activeIncomingInvite.expiresAt - inviteClockNow) / 1e3)),
									"s"
								]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-1.5 shrink-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								"data-testid": "party-banner-decline-invite",
								onClick: () => void handleRespondInvite(false),
								className: "px-2.5 py-1.5 rounded-xl bg-white/15 hover:bg-white/25 text-xs font-semibold text-white",
								children: "Reject"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								"data-testid": "party-banner-accept-invite",
								onClick: () => void handleRespondInvite(true),
								className: "px-3 py-1.5 rounded-xl bg-gradient-to-r from-[#8B20FF] to-[#FA26A0] text-xs font-bold text-white shadow",
								children: "Accept"
							})]
						})]
					}),
					audioSnap.autoplayBlocked && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => partyRoomAudioEngine.unlockAudio(),
						className: "shrink-0 w-full py-2 px-3 rounded-2xl bg-amber-500/20 border border-amber-300/40 text-amber-100 text-xs font-bold flex items-center justify-center gap-2 backdrop-blur-md",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Tap to Hear Live Room Audio" })]
					}),
					isLocalSpeaker && audioSnap.micPermissionDenied && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "shrink-0 flex items-center justify-between gap-2 px-3 py-2 rounded-2xl bg-rose-500/20 border border-rose-400/40 backdrop-blur-md text-xs",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2 min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MicOff, { className: "w-4 h-4 text-rose-300 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-rose-100 font-semibold truncate",
								children: "Microphone permission blocked — allow mic access to speak"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => void partyRoomAudioEngine.retryMicrophone(),
							className: "px-3 py-1 rounded-xl bg-white/15 hover:bg-white/25 text-white font-bold text-[11px] shrink-0 transition-colors",
							children: "Retry Mic"
						})]
					}),
					audioSnap.connectionState === "error" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "shrink-0 flex items-center justify-between gap-2 px-3 py-2 rounded-2xl bg-amber-500/20 border border-amber-400/40 backdrop-blur-md text-xs",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2 min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, { className: "w-4 h-4 text-amber-300 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-amber-100 font-semibold truncate",
								children: audioSnap.lastError || "Voice connection interrupted — tap to reconnect"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => void partyRoomAudioEngine.forceReconnect(),
							className: "px-3 py-1 rounded-xl bg-white/15 hover:bg-white/25 text-white font-bold text-[11px] shrink-0 transition-colors",
							children: "Reconnect"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PartyConcurrentGiftBanners, {
						banners: activeGiftBanners,
						maxVisible: 6
					}),
					activeMusicTrack && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						"data-testid": "party-music-mini-bar",
						className: "shrink-0 flex items-center gap-2 px-2.5 py-1.5 rounded-2xl bg-[#180B32]/82 border border-fuchsia-300/30 backdrop-blur-md shadow-lg",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setIsMusicOpen(true),
							className: "flex items-center gap-2 min-w-0 flex-1 text-left focus:outline-none",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "relative w-8 h-8 rounded-xl overflow-hidden bg-black/50 border border-fuchsia-300/30 shrink-0",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: activeMusicTrack.thumbnailUrl || `https://i.ytimg.com/vi/${activeMusicTrack.youtubeVideoId}/hqdefault.jpg`,
									alt: activeMusicTrack.title,
									referrerPolicy: "no-referrer",
									className: "w-full h-full object-cover"
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0 flex-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[11px] font-extrabold text-white truncate",
									children: activeMusicTrack.title
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-[10px] text-purple-200/75 truncate tabular-nums",
									children: [
										activeMusicTrack.artist || "YouTube",
										" ·",
										" ",
										isMusicPlaying ? formatMusicTime(musicProgress.pos) : "Paused"
									]
								})]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-1 shrink-0",
							children: [
								musicAutoplayBlocked && isMusicPlaying && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => ytAudioRef.current?.unlockPlayback(),
									className: "px-2 py-1 rounded-xl bg-amber-500/25 border border-amber-300/45 text-[10px] font-extrabold text-amber-100",
									children: "Hear"
								}),
								canManage && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => void handleMusicControl({ action: isMusicPlaying ? "pause" : "play" }).catch(() => {}),
									className: "w-7 h-7 rounded-full bg-gradient-to-r from-[#8B20FF] to-[#FA26A0] flex items-center justify-center text-white",
									"aria-label": isMusicPlaying ? "Pause music" : "Play music",
									children: isMusicPlaying ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pause, { className: "w-3.5 h-3.5 fill-current" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "w-3.5 h-3.5 fill-current ml-0.5" })
								}), (musicState?.queue?.length || 0) > 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => void handleMusicControl({ action: "next" }).catch(() => {}),
									className: "w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white",
									"aria-label": "Next song",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SkipForward, { className: "w-3.5 h-3.5" })
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setIsLocalMusicMuted((m) => !m),
									className: `w-7 h-7 rounded-full flex items-center justify-center border transition-colors ${isLocalMusicMuted ? "bg-rose-500/25 border-rose-400/40 text-rose-200" : "bg-white/10 border-purple-300/25 text-purple-100 hover:bg-white/20"}`,
									title: isLocalMusicMuted ? "Unmute Music" : "Mute Music",
									"aria-label": isLocalMusicMuted ? "Unmute Music" : "Mute Music",
									children: isLocalMusicMuted ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VolumeX, { className: "w-3.5 h-3.5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "w-3.5 h-3.5" })
								})
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "shrink-0 flex items-center justify-center gap-2 text-[11px] text-purple-100/80 font-semibold tabular-nums",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Lenzo Party · Live Voice Stage" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-purple-300/45",
								children: "·"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-emerald-300",
								children: [activeLiveSpeakersCount, " Live"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-purple-300/45",
								children: "·"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
								occupiedStageCount,
								"/",
								totalStageSeats
							] })
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						"aria-label": "Host and VIP Stage",
						"data-testid": "party-host-vip-section",
						className: "shrink-0 grid grid-cols-2 gap-3 max-w-md mx-auto w-full px-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							"data-testid": "party-host-card",
							onClick: () => setSelectedSeatModal({ kind: "host" }),
							className: "group flex flex-col items-center text-center focus:outline-none active:scale-[0.98] transition-transform",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "relative",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StarburstAvatarFrame, {
											variant: "host",
											speaking: hostSpeaking,
											speakingLevel: hostSpeakingLevel,
											sizeClass: "w-[74px] h-[74px] sm:w-[82px] sm:h-[82px]",
											children: room.host.avatar ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
												src: room.host.avatar,
												alt: room.host.name,
												referrerPolicy: "no-referrer",
												className: "w-full h-full object-cover"
											}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "w-full h-full bg-gradient-to-br from-[#8B20FF] to-[#FA26A0] flex items-center justify-center text-lg font-black",
												children: getInitial(room.host.name)
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "absolute bottom-1 right-1 z-20 w-5 h-5 rounded-full bg-gradient-to-br from-amber-300 to-amber-500 text-slate-950 border border-[#120726] flex items-center justify-center shadow",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Crown, { className: "w-3 h-3 fill-current" })
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: `absolute bottom-1 left-1 z-20 w-5 h-5 rounded-full border border-[#120726] flex items-center justify-center shadow ${hostMuted ? "bg-slate-800 text-rose-300" : hostSpeaking ? "bg-emerald-400 text-slate-950 shadow-[0_0_10px_rgba(52,211,153,0.8)]" : "bg-[#8B20FF] text-white"}`,
											children: hostMuted ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MicOff, { className: "w-2.5 h-2.5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mic, { className: "w-2.5 h-2.5" })
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: `mt-1 inline-flex items-center justify-center gap-1.5 text-xs sm:text-sm font-extrabold truncate max-w-[144px] drop-shadow transition-colors ${hostSpeaking ? "text-emerald-200" : "text-white"}`,
									children: [hostSpeaking && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SpeakingWaveBars, {
										size: "sm",
										colorClass: "bg-emerald-300"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "truncate",
										children: room.host.name
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									"data-testid": "party-host-meta",
									className: "mt-0.5 inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-black/45 border border-amber-300/25 text-[10px] font-bold text-white/95 tabular-nums max-w-full",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-amber-300",
											children: "HOST"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-white/35",
											children: "·"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-purple-100",
											children: ["LV.", hostLevel]
										}),
										hostVipLevel > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-white/35",
											children: "·"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-fuchsia-300",
											children: ["VIP", hostVipLevel]
										})] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-white/35",
											children: "·"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "inline-flex items-center gap-0.5 text-amber-200",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gift, { className: "w-2.5 h-2.5 text-amber-300 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: hostCoins.toLocaleString() })]
										})
									]
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							"data-testid": "party-vip-card",
							onClick: () => {
								if (vipUser) setSelectedSeatModal({ kind: "vip" });
								else if (canGhostDirectSeat && !isHost) handleAssignVip(currentUser.id);
								else if (canManage) {
									setManageTab("vip");
									setIsManageOpen(true);
								} else showToast("VIP seat is assigned by the Host.");
							},
							className: "group flex flex-col items-center text-center focus:outline-none active:scale-[0.98] transition-transform",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "relative",
									children: [
										vipUser ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StarburstAvatarFrame, {
											variant: "vip",
											speaking: vipSpeaking,
											speakingLevel: vipSpeakingLevel,
											sizeClass: "w-[74px] h-[74px] sm:w-[82px] sm:h-[82px]",
											children: vipUser.avatar ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
												src: vipUser.avatar,
												alt: vipUser.name,
												referrerPolicy: "no-referrer",
												className: "w-full h-full object-cover"
											}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "w-full h-full bg-gradient-to-br from-amber-400 to-fuchsia-600 flex items-center justify-center text-lg font-black",
												children: getInitial(vipUser.name)
											})
										}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StarSeatEmblem, {
											idKey: "vip-open",
											sizeClass: "w-[74px] h-[74px] sm:w-[82px] sm:h-[82px]",
											accent: "vip",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "w-6 h-6 text-amber-200 group-hover:text-white transition-colors" })
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "absolute bottom-1 right-1 z-20 w-5 h-5 rounded-full bg-gradient-to-br from-fuchsia-400 to-purple-600 text-white border border-[#120726] flex items-center justify-center shadow",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-3 h-3" })
										}),
										vipUser && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: `absolute bottom-1 left-1 z-20 w-5 h-5 rounded-full border border-[#120726] flex items-center justify-center shadow ${vipHostMuted ? "bg-rose-600 text-white" : vipMuted ? "bg-slate-800 text-white/80" : vipSpeaking ? "bg-emerald-400 text-slate-950 shadow-[0_0_10px_rgba(52,211,153,0.8)]" : "bg-[#8B20FF] text-white"}`,
											children: vipMuted ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MicOff, { className: "w-2.5 h-2.5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mic, { className: "w-2.5 h-2.5" })
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: `mt-1 inline-flex items-center justify-center gap-1.5 text-xs sm:text-sm font-extrabold truncate max-w-[144px] drop-shadow transition-colors ${vipSpeaking ? "text-emerald-200" : "text-white"}`,
									children: [vipSpeaking && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SpeakingWaveBars, {
										size: "sm",
										colorClass: "bg-emerald-300"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "truncate",
										children: vipUser ? vipUser.name : canManage ? "Assign VIP" : "VIP Seat"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									"data-testid": "party-vip-meta",
									className: "mt-0.5 inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-black/45 border border-fuchsia-300/25 text-[10px] font-bold text-white/95 tabular-nums max-w-full",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-fuchsia-300",
											children: "VIP"
										}),
										vipUser && moderatorIdsSet.has(vipUser.id) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ModBadge, { size: "xs" }),
										vipUser ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-white/35",
												children: "·"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "text-purple-100",
												children: ["LV.", vipUserLevel]
											}),
											vipUserTier > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-white/35",
												children: "·"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "text-amber-300",
												children: ["V", vipUserTier]
											})] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-white/35",
												children: "·"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "inline-flex items-center gap-0.5 text-amber-200",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gift, { className: "w-2.5 h-2.5 text-amber-300 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: vipCoins.toLocaleString() })]
											})
										] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-white/35",
											children: "·"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-purple-200/75",
											children: canManage ? "Tap to set" : "Reserved"
										})] })
									]
								})
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						"aria-label": "Guest Seats",
						"data-testid": "party-guest-seat-grid",
						"data-seat-count": guestSeatCount,
						"data-seat-shape": "star",
						className: `shrink-0 grid grid-cols-4 ${seatDensity.gap} px-1`,
						children: guestSeats.map((occupant, idx) => {
							const seatNumber = idx + 1;
							const isSeatLocked = lockedSeatsSet.has(idx);
							const muted = occupant ? isUserMuted(occupant.id) : false;
							const hostMuted = occupant ? isUserHostMuted(occupant.id) : false;
							const speakingLevel = occupant && !muted ? getSpeakingLevel(occupant.id) : 0;
							const speaking = Boolean(occupant && !muted && speakingLevel > 5);
							const seatCoins = occupant ? room.seatCoinsReceived?.[occupant.id] || 0 : 0;
							const isMyRequestedSeat = !occupant && myPendingSeatRequest?.seatIndex === idx;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								"data-testid": `party-guest-seat-${idx}`,
								onClick: () => {
									if (occupant) setSelectedSeatModal({
										kind: "guest",
										index: idx
									});
									else if (canGhostDirectSeat && !isHost) handleTakeSeat(idx);
									else if (isSeatLocked) {
										if (canManage) setSelectedSeatModal({
											kind: "guest",
											index: idx
										});
										else showToast(`Seat #${seatNumber} is locked by the Host.`);
									} else if (isLocalModerator && !isHost) {
										if (!isLocalSpeaker) handleTakeSeat(idx);
										else setSelectedSeatModal({
											kind: "guest",
											index: idx
										});
									} else if (canManage) setSelectedSeatModal({
										kind: "guest",
										index: idx
									});
									else if (isLocalSpeaker) showToast("You are already on stage. Step down or ask the Host to move seats.");
									else handleRequestSeat(idx);
								},
								className: "group relative flex flex-col items-center justify-center transition-transform duration-150 active:scale-[0.95] focus:outline-none",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "relative",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StarSeatEmblem, {
											idKey: `guest-${idx}`,
											sizeClass: seatDensity.starSize,
											occupied: Boolean(occupant),
											speaking,
											speakingLevel,
											locked: isSeatLocked,
											children: occupant ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: `${seatDensity.avatarSize} rounded-full overflow-hidden flex items-center justify-center ring-[1.5px] transition-shadow duration-200 ${speaking ? "ring-emerald-300 shadow-[0_0_12px_rgba(52,211,153,0.85)]" : "ring-amber-200/90 shadow-md"}`,
												children: occupant.avatar ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
													src: occupant.avatar,
													alt: occupant.name,
													referrerPolicy: "no-referrer",
													className: "w-full h-full object-cover"
												}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "w-full h-full bg-gradient-to-br from-[#8B20FF] to-[#FA26A0] flex items-center justify-center text-[11px] font-black",
													children: getInitial(occupant.name)
												})
											}) : isSeatLocked ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: `${seatDensity.plusIcon} text-purple-200/60` }) : !canManage ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Hand, { className: `${seatDensity.plusIcon} ${isMyRequestedSeat ? "text-emerald-300 animate-pulse" : "text-amber-200/90 group-hover:text-white"}` }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: `${seatDensity.plusIcon} text-amber-100 group-hover:text-white` })
										}), occupant && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: `absolute bottom-0 right-0 z-20 w-4 h-4 rounded-full border border-[#120726] flex items-center justify-center shadow ${hostMuted ? "bg-rose-600 text-white" : muted ? "bg-slate-800 text-white/85" : speaking ? "bg-emerald-400 text-slate-950 shadow-[0_0_8px_rgba(52,211,153,0.85)]" : "bg-[#8B20FF] text-white"}`,
											children: muted ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MicOff, { className: "w-2.5 h-2.5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mic, { className: "w-2.5 h-2.5" })
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: `mt-0.5 px-2 py-0.5 rounded-full border transition-colors ${seatDensity.nameText} font-semibold truncate max-w-[92px] leading-tight inline-flex items-center gap-1 ${speaking ? "bg-emerald-950/75 border-emerald-400/75 text-emerald-100 shadow-[0_0_10px_rgba(16,185,129,0.45)]" : "bg-black/45 border-white/10 text-white/95"}`,
										children: [
											speaking && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SpeakingWaveBars, {
												size: "xs",
												colorClass: "bg-emerald-300"
											}),
											occupant && moderatorIdsSet.has(occupant.id) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "w-2.5 h-2.5 text-cyan-300 shrink-0" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "truncate",
												children: occupant ? occupant.name : isSeatLocked ? "Locked" : `Seat ${seatNumber}`
											})
										]
									}),
									seatCoins > 0 && guestSeatCount < 16 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-[9px] font-bold text-amber-300 tabular-nums leading-none mt-0.5 inline-flex items-center gap-0.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gift, { className: "w-2.5 h-2.5" }), seatCoins.toLocaleString()]
									})
								]
							}, `guest-seat-${idx}`);
						})
					}),
					canManage ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						"aria-label": "Host Controls",
						"data-testid": "party-host-controls",
						className: "shrink-0 grid grid-cols-4 gap-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								"data-testid": "host-ctrl-mute-all",
								onClick: () => void handleHostMuteAll(),
								className: `min-h-[42px] px-2 rounded-2xl backdrop-blur-md border flex items-center justify-center gap-1.5 text-[11px] font-bold transition-all active:scale-[0.97] ${room.allMuted ? "bg-rose-500/25 border-rose-400/50 text-rose-100" : "bg-white/[0.08] hover:bg-white/[0.13] border-purple-300/20 text-white/90"}`,
								children: [room.allMuted ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MicOff, { className: "w-3.5 h-3.5 shrink-0" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mic, { className: "w-3.5 h-3.5 shrink-0 text-purple-200" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "truncate",
									children: room.allMuted ? "Unmute All" : "Mute All"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								"data-testid": "host-ctrl-manage",
								onClick: () => {
									setManageTab("layout");
									setIsManageOpen(true);
								},
								className: "relative min-h-[42px] px-2 rounded-2xl bg-white/[0.08] hover:bg-white/[0.13] backdrop-blur-md border border-purple-300/20 flex items-center justify-center gap-1.5 text-[11px] font-bold text-white/90 transition-all active:scale-[0.97]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SlidersHorizontal, { className: "w-3.5 h-3.5 shrink-0 text-purple-200" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "truncate",
									children: "Manage"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								"data-testid": "host-ctrl-invite",
								onClick: () => openInviteDrawer(),
								className: "relative min-h-[42px] px-2 rounded-2xl bg-white/[0.08] hover:bg-white/[0.13] backdrop-blur-md border border-purple-300/20 flex items-center justify-center gap-1.5 text-[11px] font-bold text-white/90 transition-all active:scale-[0.97]",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserPlus, { className: "w-3.5 h-3.5 shrink-0 text-purple-200" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "truncate",
										children: "Invite"
									}),
									pendingRequestsCount > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "min-w-[16px] h-4 px-1 rounded-full bg-[#FA26A0] text-white text-[10px] font-black flex items-center justify-center tabular-nums leading-none shrink-0",
										children: pendingRequestsCount
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								"data-testid": "host-ctrl-settings",
								onClick: () => setIsSettingsOpen(true),
								className: "min-h-[42px] px-2 rounded-2xl bg-white/[0.08] hover:bg-white/[0.13] backdrop-blur-md border border-purple-300/20 flex items-center justify-center gap-1.5 text-[11px] font-bold text-white/90 transition-all active:scale-[0.97]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Settings, { className: "w-3.5 h-3.5 shrink-0 text-purple-200" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "truncate",
									children: "Settings"
								})]
							})
						]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						"aria-label": "Voice Controls",
						"data-testid": "party-participant-controls",
						className: "shrink-0 flex items-center gap-2",
						children: [isLocalSpeaker ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => void handleToggleMic(),
							className: `flex-1 min-h-[42px] px-3 rounded-2xl backdrop-blur-md border flex items-center justify-center gap-2 text-xs font-bold transition-all active:scale-[0.98] ${isLocalHostMuted ? "bg-rose-500/25 border-rose-400/50 text-rose-100" : audioSnap.isMicMuted ? "bg-white/[0.07] border-purple-300/20 text-white/80" : "bg-emerald-500/20 border-emerald-400/50 text-emerald-100"}`,
							children: [audioSnap.isMicMuted || isLocalHostMuted ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MicOff, { className: "w-4 h-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mic, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isLocalHostMuted ? "Muted by Host" : audioSnap.isMicMuted ? "Mic Muted" : "Mic Live" })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => void handleLeaveSeat(),
							"data-testid": "party-step-down-btn",
							className: "min-h-[42px] px-3.5 rounded-2xl bg-white/[0.07] hover:bg-white/[0.12] backdrop-blur-md border border-purple-300/20 text-xs font-bold text-purple-100 transition-colors",
							children: "Step Down"
						})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => {
								if (canGhostDirectSeat && !isHost) handleTakeSeat();
								else handleRequestSeat(void 0, hasPendingSeatRequest);
							},
							"data-testid": "party-join-seat-btn",
							className: `flex-1 min-h-[42px] px-3 rounded-2xl backdrop-blur-md border flex items-center justify-center gap-2 text-xs font-bold text-white transition-all active:scale-[0.98] ${hasPendingSeatRequest && !canGhostDirectSeat ? "bg-amber-500/25 hover:bg-amber-500/35 border-amber-300/50" : "bg-purple-600/30 hover:bg-purple-600/45 border-purple-300/35"}`,
							children: canGhostDirectSeat && !isHost ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mic, { className: "w-4 h-4 text-fuchsia-300" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Take Seat Directly" })] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Hand, { className: "w-4 h-4 text-amber-300" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: hasPendingSeatRequest ? myPendingSeatRequest && myPendingSeatRequest.seatIndex >= 0 ? `Requested Seat #${myPendingSeatRequest.seatIndex + 1} · Cancel` : "Seat Requested · Cancel" : "Request Seat" })] })
						}), activeIncomingInvite && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => openInviteDrawer(),
							className: "min-h-[42px] px-3 rounded-2xl bg-gradient-to-r from-[#8B20FF] to-[#FA26A0] text-xs font-extrabold text-white shadow-md shrink-0",
							children: "View Invite"
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: handleToggleSpeaker,
							"data-testid": "party-speaker-toggle-btn",
							className: `min-h-[42px] min-w-[44px] px-3 rounded-2xl backdrop-blur-md border flex items-center justify-center transition-colors ${audioSnap.isSpeakerMuted ? "bg-rose-500/20 border-rose-400/40 text-rose-200" : "bg-white/[0.07] border-purple-300/20 text-purple-100"}`,
							"aria-label": audioSnap.isSpeakerMuted ? "Unmute room audio" : "Mute room audio",
							children: audioSnap.isSpeakerMuted ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VolumeX, { className: "w-4 h-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "w-4 h-4" })
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PartyChatFeed, {
						messages,
						announcement: room.announcement,
						hostId: room.host.id,
						vipUserId: vipUser?.id,
						currentUserId: currentUser.id,
						moderatorIds: moderatorIdsSet,
						participantLevels: (() => {
							const map = /* @__PURE__ */ new Map();
							if (typeof room.host.level === "number") map.set(room.host.id, room.host.level);
							if (typeof currentUser.level === "number") map.set(currentUser.id, currentUser.level);
							for (const p of participants) if (p?.user?.id && typeof p.user.level === "number") map.set(p.user.id, p.user.level);
							return map;
						})(),
						canManage,
						isHost,
						scrollRef: chatScrollRef,
						onReply: handleStartReply,
						onMentionUser: handleInsertMention,
						onStartEdit: handleStartEdit,
						onDeleteMessage: (msg) => void handleDeleteChatMessage(msg),
						onClearHistory: () => void handleClearChatHistory(),
						onSelectUserFromMessage: (msg) => {
							const target = participants.find((p) => p.user.id === msg.userId)?.user || {
								id: msg.userId,
								displayId: msg.userId.slice(-6).toUpperCase(),
								name: msg.userName,
								username: `@${msg.userName.toLowerCase().replace(/\s+/g, "")}`,
								avatar: msg.userAvatar || "",
								bio: "",
								level: typeof msg.userLevel === "number" ? msg.userLevel : 0,
								vipLevel: msg.vipLevel || 0,
								isVIP: (msg.vipLevel || 0) > 0,
								fansCount: "0",
								followingCount: 0,
								likesCount: "0",
								coins: 0,
								diamonds: 0,
								country: "Global"
							};
							if (target.id === currentUser.id) onSelectUser?.(target);
							else setSelectedUserModal(target);
						}
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", {
						className: "relative shrink-0 pb-[max(0.25rem,env(safe-area-inset-bottom))]",
						children: [
							(replyTarget || editingMessage) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								"data-testid": editingMessage ? "party-chat-editing-bar" : "party-chat-replying-bar",
								className: "mb-1.5 px-3 py-1.5 rounded-2xl bg-[#1C0D38]/95 border border-cyan-400/35 backdrop-blur-md flex items-center justify-between gap-2 text-[11px]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "min-w-0 flex items-center gap-1.5",
									children: editingMessage ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, { className: "w-3 h-3 text-amber-300 shrink-0" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-bold text-amber-200 shrink-0",
											children: "Editing comment"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-white/65 truncate",
											children: editingMessage.text
										})
									] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CornerUpLeft, { className: "w-3 h-3 text-cyan-300 shrink-0" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "font-bold text-cyan-200 shrink-0",
											children: ["Replying to @", replyTarget?.userName]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-white/65 truncate",
											children: replyTarget?.text
										})
									] })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => {
										if (editingMessage) {
											setEditingMessage(null);
											setChatInput("");
										}
										setReplyTarget(null);
									},
									className: "w-6 h-6 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center shrink-0",
									"aria-label": "Cancel reply or edit",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-3 h-3" })
								})]
							}),
							isMentionPickerOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								"data-testid": "party-mention-popover",
								className: "absolute bottom-full left-0 right-0 mb-2 p-2 rounded-2xl bg-[#180B30]/95 backdrop-blur-xl border border-cyan-400/35 shadow-2xl max-h-44 overflow-y-auto z-30 space-y-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-cyan-200/80 flex items-center justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Tag someone in this room" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setIsMentionPickerOpen(false),
										className: "text-white/60 hover:text-white",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-3 h-3" })
									})]
								}), participants.filter((p) => {
									if (!mentionQuery) return true;
									return p.user.name.toLowerCase().includes(mentionQuery) || (p.user.username || "").toLowerCase().includes(mentionQuery);
								}).slice(0, 12).map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									"data-testid": `mention-option-${p.user.id}`,
									onClick: () => handleInsertMention(p.user.id, p.user.name),
									className: "w-full flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-xl hover:bg-white/10 text-left transition-colors",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2 min-w-0",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
												src: p.user.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(p.user.name)}`,
												alt: p.user.name,
												className: "w-6 h-6 rounded-full object-cover shrink-0"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-xs font-bold text-white truncate",
												children: p.user.name
											}),
											moderatorIdsSet.has(p.user.id) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ModBadge, { size: "xs" })
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[10px] text-purple-200/70 capitalize shrink-0",
										children: p.role
									})]
								}, p.user.id))]
							}),
							isEmojiOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								"data-testid": "party-emoji-popover",
								className: "absolute bottom-full left-0 right-0 mb-2 p-2.5 rounded-2xl bg-[#180B30]/95 backdrop-blur-xl border border-purple-300/25 shadow-2xl grid grid-cols-8 gap-1 z-30",
								children: QUICK_EMOJIS.map((emoji) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setChatInput((prev) => `${prev}${emoji}`.slice(0, 300)),
									className: "h-9 rounded-xl hover:bg-white/10 active:scale-90 flex items-center justify-center text-lg transition-transform",
									children: emoji
								}, emoji))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
								onSubmit: handleSendChat,
								className: "flex items-center gap-1.5",
								children: [
									isLocalSpeaker && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => void handleToggleMic(),
										"data-testid": "party-mic-toggle-btn",
										"aria-label": audioSnap.isMicMuted ? "Unmute microphone" : "Mute microphone",
										className: `min-h-[44px] min-w-[44px] rounded-full backdrop-blur-md border flex items-center justify-center shrink-0 transition-all active:scale-95 ${isLocalHostMuted ? "bg-rose-500/25 border-rose-400/50 text-rose-200" : audioSnap.isMicMuted ? "bg-white/[0.08] border-purple-300/20 text-white/75" : "bg-emerald-500/25 border-emerald-400/55 text-emerald-200 shadow-[0_0_12px_rgba(52,211,153,0.28)]"}`,
										children: audioSnap.isMicMuted || isLocalHostMuted ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MicOff, { className: "w-4 h-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mic, { className: "w-4 h-4" })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										"data-testid": "party-comment-box",
										className: "flex-1 min-w-0 flex items-center rounded-full bg-white/[0.08] backdrop-blur-md border border-purple-300/25 focus-within:border-purple-300/60 transition-colors pl-3.5 pr-1 py-1 gap-0.5",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												ref: chatInputRef,
												type: "text",
												maxLength: 300,
												value: chatInput,
												onChange: (e) => handleChatInputChange(e.target.value),
												onFocus: () => setIsEmojiOpen(false),
												placeholder: editingMessage ? "Edit your comment..." : replyTarget ? `Reply to ${replyTarget.userName}...` : "Say something... (type @ to tag)",
												"data-testid": "party-chat-input",
												className: "flex-1 min-w-0 h-9 bg-transparent pr-1 text-xs sm:text-sm text-white placeholder:text-purple-200/55 focus:outline-none"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => {
													setIsEmojiOpen(false);
													setIsMentionPickerOpen((v) => !v);
													setMentionQuery("");
												},
												"data-testid": "party-mention-btn",
												"aria-label": "Mention user",
												title: "Mention someone (@)",
												className: `min-h-[36px] min-w-[30px] flex items-center justify-center rounded-full transition-colors shrink-0 ${isMentionPickerOpen ? "text-cyan-300" : "text-purple-200/80 hover:text-white"}`,
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AtSign, { className: "w-3.5 h-3.5" })
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => {
													setIsMentionPickerOpen(false);
													setIsEmojiOpen((v) => !v);
												},
												"data-testid": "party-emoji-btn",
												"aria-label": "Emoji picker",
												className: `min-h-[36px] min-w-[32px] flex items-center justify-center rounded-full transition-colors shrink-0 ${isEmojiOpen ? "text-amber-300" : "text-purple-200/80 hover:text-white"}`,
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Smile, { className: "w-4 h-4" })
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "submit",
												disabled: !chatInput.trim(),
												"data-testid": "party-chat-send-btn",
												"aria-label": editingMessage ? "Save Edit" : "Send Comment",
												title: editingMessage ? "Save Edit" : "Send Comment",
												className: `min-h-[36px] min-w-[36px] rounded-full hover:brightness-110 disabled:opacity-35 text-white flex items-center justify-center shrink-0 transition-all active:scale-95 ${editingMessage ? "bg-gradient-to-br from-amber-500 to-orange-600" : "bg-gradient-to-br from-[#3B82F6] to-[#8B20FF]"}`,
												children: editingMessage ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-3.5 h-3.5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { className: "w-3.5 h-3.5" })
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => {
											setGiftTargetUser(room.host);
											setIsGiftShopOpen(true);
										},
										"data-testid": "party-gift-btn",
										"aria-label": "Send Gift",
										title: "Send Gift",
										className: "min-h-[44px] min-w-[44px] rounded-full bg-gradient-to-br from-[#F59E0B] via-[#EC4899] to-[#9333EA] hover:brightness-110 active:scale-95 text-white flex items-center justify-center shadow-lg shadow-pink-600/30 shrink-0 transition-all",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gift, { className: "w-4 h-4" })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => openInboxForUser(null),
										"data-testid": "party-inbox-btn",
										"aria-label": "Private Inbox",
										title: "Private Inbox",
										className: "relative min-h-[44px] min-w-[44px] rounded-full bg-white/[0.10] hover:bg-white/[0.18] active:scale-95 border border-purple-300/25 text-purple-100 flex items-center justify-center shrink-0 transition-all",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, { className: "w-4 h-4" }), totalInboxUnread > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											"data-testid": "party-inbox-unread-badge",
											className: "absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-[#FA26A0] text-[9px] font-black text-white flex items-center justify-center shadow tabular-nums",
											children: totalInboxUnread > 99 ? "99+" : totalInboxUnread
										})]
									})
								]
							})
						]
					})
				]
			}),
			isManageOpen && canManage && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-50 bg-black/65 backdrop-blur-sm flex items-end sm:items-center justify-center",
				onClick: () => {
					setIsManageOpen(false);
					setMovingUserId(null);
				},
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					"data-testid": "party-manage-drawer",
					className: "w-full max-w-lg max-h-[84dvh] bg-[#160A2D]/95 backdrop-blur-xl border-t sm:border border-purple-300/25 rounded-t-3xl sm:rounded-3xl flex flex-col overflow-hidden shadow-2xl",
					onClick: (e) => e.stopPropagation(),
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "pt-2.5 pb-1 flex justify-center sm:hidden",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-10 h-1 rounded-full bg-purple-200/25" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "px-4 py-3 border-b border-purple-300/15 flex items-center justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-sm font-extrabold text-white",
								children: "Room Management"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-[11px] text-purple-200/70",
								children: [
									"Host + VIP + ",
									guestSeatCount,
									" Guest Seats (",
									occupiedGuests.length,
									" seated)"
								]
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => {
									setIsManageOpen(false);
									setMovingUserId(null);
								},
								className: "min-h-[40px] min-w-[40px] rounded-xl bg-white/[0.08] flex items-center justify-center text-white/80 hover:text-white",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "px-3 pt-2.5 pb-2 border-b border-purple-300/15 flex items-center gap-1.5 overflow-x-auto",
							children: [
								{
									id: "layout",
									label: "Seat Layout"
								},
								{
									id: "themes",
									label: "Themes"
								},
								{
									id: "seats",
									label: `Seats (${occupiedGuests.length}/${guestSeatCount})`
								},
								{
									id: "vip",
									label: "VIP"
								},
								{
									id: "moderation",
									label: `Moderation (${roomModerators.length}/10)`
								},
								{
									id: "permissions",
									label: "Permissions"
								}
							].map((tab) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								"data-testid": `manage-tab-${tab.id}`,
								onClick: () => {
									setManageTab(tab.id);
									setMovingUserId(null);
								},
								className: `min-h-[36px] px-3 rounded-xl text-xs font-bold whitespace-nowrap transition-colors ${manageTab === tab.id ? "bg-[#8B20FF] text-white shadow" : "bg-white/[0.06] text-purple-200/80 hover:bg-white/[0.11]"}`,
								children: tab.label
							}, tab.id))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex-1 overflow-y-auto p-4 space-y-4",
							children: [
								manageTab === "themes" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PartyThemePicker, {
									selectedThemeId: room.themeId || "royal_violet",
									customBackgroundImage: room.customBackgroundImage || "",
									busy: themeBusy,
									onSelectTheme: handleUpdateRoomTheme
								}),
								manageTab === "layout" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-4",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
												className: "text-xs font-bold text-white",
												children: "Guest Seat Layout"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "px-2 py-0.5 rounded-full bg-purple-500/25 border border-purple-300/30 text-[10px] font-extrabold text-purple-100 tabular-nums",
												children: ["Host LV.", hostLevel]
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-[11px] text-purple-200/70 mt-0.5",
											children: [
												"Host and VIP stay fixed at top. 12 Seats auto-unlocks at ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-amber-300 font-bold",
													children: "LV.10"
												}),
												" and 16 Seats at ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-amber-300 font-bold",
													children: "LV.15"
												}),
												"."
											]
										})] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "grid grid-cols-2 gap-2.5",
											children: SELECTABLE_PARTY_SEAT_COUNTS.map((count) => {
												const active = guestSeatCount === count;
												const requiredLevel = getRequiredLevelForGuestSeats(count);
												const unlocked = isGuestSeatLayoutUnlocked(count, hostLevel, isAdmin);
												const wouldConflict = unlocked && occupiedGuests.length > count;
												return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													disabled: layoutBusy,
													"data-testid": `manage-layout-${count}`,
													onClick: () => void handleChangeSeatLayout(count),
													className: `relative min-h-[72px] p-3 rounded-2xl border text-left transition-all active:scale-[0.98] ${!unlocked ? "bg-white/[0.03] border-white/10 text-white/50" : active ? "bg-[#8B20FF]/35 border-[#C084FC] text-white shadow-[0_0_16px_rgba(192,132,252,0.28)]" : wouldConflict ? "bg-amber-500/10 border-amber-400/35 text-amber-100 hover:bg-amber-500/15" : "bg-white/[0.06] border-purple-300/20 text-white/90 hover:bg-white/[0.11]"}`,
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex items-center justify-between gap-1.5",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
															className: "text-sm font-black tabular-nums",
															children: [count, " Seats"]
														}), !unlocked ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
															className: "inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-full bg-amber-500/20 border border-amber-400/45 text-[9px] font-black text-amber-200",
															children: [
																/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "w-2.5 h-2.5" }),
																"LV.",
																requiredLevel
															]
														}) : active ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-4 h-4 text-emerald-300" }) : requiredLevel > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "px-1.5 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-[9px] font-bold text-emerald-200",
															children: "Unlocked"
														}) : null]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "text-[10px] text-purple-200/75 mt-1",
														children: !unlocked ? `Auto-unlocks at Level ${requiredLevel}` : `${count / 4} ${count === 4 ? "row" : "rows"} × 4 columns${wouldConflict ? ` · ${occupiedGuests.length - count} over capacity` : ""}`
													})]
												}, count);
											})
										}),
										layoutConflict && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											"data-testid": "seat-layout-conflict-panel",
											className: "p-3.5 rounded-2xl bg-amber-500/15 border border-amber-400/45 space-y-3",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-start gap-2",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, { className: "w-4 h-4 text-amber-300 shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "min-w-0",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
															className: "text-xs font-bold text-amber-100",
															children: layoutConflict.excessCount > 0 ? `Resolve ${layoutConflict.excessCount} extra seated guest${layoutConflict.excessCount === 1 ? "" : "s"} first` : `Ready to apply ${layoutConflict.targetCapacity} Guest Seats!`
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
															className: "text-[11px] text-amber-100/80 mt-0.5",
															children: layoutConflict.excessCount > 0 ? `Guests are never removed automatically. Move a guest to VIP or remove ${layoutConflict.excessCount} guest${layoutConflict.excessCount === 1 ? "" : "s"} before switching to ${layoutConflict.targetCapacity} seats.` : `All currently seated guests now fit in ${layoutConflict.targetCapacity} guest seats.`
														})]
													})]
												}),
												layoutConflict.excessCount > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "space-y-1.5 max-h-48 overflow-y-auto",
													children: layoutConflict.occupiedGuests.map((entry) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex items-center justify-between gap-2 p-2 rounded-xl bg-black/25 border border-white/10",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "flex items-center gap-2 min-w-0",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																className: "text-[10px] font-bold text-purple-200/75 w-7 shrink-0",
																children: ["#", entry.seatNumber]
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: "text-xs font-semibold text-white truncate",
																children: entry.user.name
															})]
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "flex items-center gap-1.5 shrink-0",
															children: [!vipUser && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
																type: "button",
																onClick: () => void handleAssignVip(entry.user.id),
																className: "px-2 py-1 rounded-lg bg-amber-400/20 hover:bg-amber-400/35 text-[10px] font-bold text-amber-200",
																children: "Move to VIP"
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
																type: "button",
																"data-testid": `conflict-remove-${entry.user.id}`,
																onClick: () => void handleHostRemoveSpeaker(entry.user.id),
																className: "px-2 py-1 rounded-lg bg-rose-500/25 hover:bg-rose-500/40 text-[10px] font-bold text-rose-100",
																children: "Remove"
															})]
														})]
													}, entry.user.id))
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center gap-2",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
														type: "button",
														onClick: () => setLayoutConflict(null),
														className: "flex-1 h-9 rounded-xl bg-white/10 text-xs font-semibold text-white/80",
														children: "Cancel"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
														type: "button",
														disabled: layoutConflict.excessCount > 0 || layoutBusy,
														"data-testid": "conflict-apply-layout-btn",
														onClick: () => void handleChangeSeatLayout(layoutConflict.targetCapacity),
														className: "flex-1 h-9 rounded-xl bg-gradient-to-r from-[#8B20FF] to-[#FA26A0] disabled:opacity-40 text-xs font-bold text-white",
														children: [
															"Apply ",
															layoutConflict.targetCapacity,
															" Seats"
														]
													})]
												})
											]
										})
									]
								}),
								manageTab === "seats" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "space-y-2",
									children: guestSeats.map((occ, idx) => {
										const locked = lockedSeatsSet.has(idx);
										const isMovingThis = Boolean(occ && movingUserId === occ.id);
										const muted = occ ? isUserMuted(occ.id) : false;
										return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "p-2.5 rounded-2xl bg-white/[0.05] border border-purple-300/15 space-y-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center justify-between gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center gap-2.5 min-w-0",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "w-7 h-7 rounded-xl bg-purple-500/20 border border-purple-300/25 text-[11px] font-black text-purple-100 flex items-center justify-center shrink-0 tabular-nums",
														children: idx + 1
													}), occ ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "min-w-0",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
															className: "text-xs font-bold text-white truncate",
															children: occ.name
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
															className: "text-[10px] text-purple-200/65",
															children: muted ? "Muted" : "Speaking enabled"
														})]
													}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "text-xs font-semibold text-purple-200/60",
														children: locked ? "Locked Seat" : "Open Seat"
													})]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "flex items-center gap-1.5 shrink-0",
													children: occ ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
															type: "button",
															onClick: () => void handleHostMuteSpeaker(occ.id, !muted),
															className: "px-2.5 py-1.5 rounded-xl bg-white/[0.08] hover:bg-white/[0.14] text-[11px] font-bold text-white",
															children: muted ? "Unmute" : "Mute"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
															type: "button",
															"data-testid": `manage-move-btn-${occ.id}`,
															onClick: () => setMovingUserId(isMovingThis ? null : occ.id),
															className: "px-2.5 py-1.5 rounded-xl bg-purple-500/25 hover:bg-purple-500/40 text-[11px] font-bold text-purple-100",
															children: "Move"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
															type: "button",
															onClick: () => void handleHostRemoveSpeaker(occ.id),
															className: "px-2.5 py-1.5 rounded-xl bg-rose-500/20 hover:bg-rose-500/35 text-[11px] font-bold text-rose-200",
															children: "Remove"
														})
													] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
														type: "button",
														onClick: () => void handleHostToggleLockSeat(idx, !locked),
														className: "px-3 py-1.5 rounded-xl bg-white/[0.08] hover:bg-white/[0.14] text-[11px] font-bold text-white flex items-center gap-1",
														children: [locked ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LockOpen, { className: "w-3 h-3" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "w-3 h-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: locked ? "Unlock" : "Lock" })]
													})
												})]
											}), isMovingThis && occ && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "pt-2 border-t border-white/10 space-y-1.5",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
													className: "text-[10px] font-semibold text-purple-200/80",
													children: [
														"Select open seat for ",
														occ.name,
														":"
													]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "flex flex-wrap gap-1.5",
													children: guestSeats.map((slot, targetIdx) => {
														if (slot || lockedSeatsSet.has(targetIdx)) return null;
														return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
															type: "button",
															"data-testid": `move-to-seat-${targetIdx}`,
															onClick: () => void handleMoveGuest(occ.id, targetIdx),
															className: "px-2.5 py-1 rounded-lg bg-[#8B20FF]/40 hover:bg-[#8B20FF]/65 border border-purple-300/35 text-[11px] font-bold text-white tabular-nums",
															children: ["Seat #", targetIdx + 1]
														}, `move-target-${targetIdx}`);
													})
												})]
											})]
										}, `manage-seat-${idx}`);
									})
								}),
								manageTab === "vip" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "p-3 rounded-2xl bg-amber-400/10 border border-amber-300/30 flex items-center justify-between gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "min-w-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-[10px] font-extrabold uppercase tracking-wider text-amber-200",
												children: "Current VIP Seat"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-sm font-bold text-white truncate mt-0.5",
												children: vipUser ? vipUser.name : "Vacant"
											})]
										}), vipUser && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-1.5 shrink-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => void handleHostMuteSpeaker(vipUser.id, !vipMuted),
												className: "px-2.5 py-1.5 rounded-xl bg-white/10 text-[11px] font-bold text-white",
												children: vipMuted ? "Unmute" : "Mute"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												"data-testid": "manage-clear-vip-btn",
												onClick: () => void handleAssignVip(null),
												className: "px-2.5 py-1.5 rounded-xl bg-rose-500/25 text-[11px] font-bold text-rose-100",
												children: "Clear VIP"
											})]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
											className: "text-[11px] font-bold uppercase tracking-wider text-purple-200/70",
											children: "Assign Participant as VIP"
										}), participants.filter((p) => p.user.id !== room.host.id).length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs text-purple-200/60 py-4 text-center",
											children: "No other participants in the room yet."
										}) : participants.filter((p) => p.user.id !== room.host.id).map((p) => {
											const isCurrentVip = vipUser?.id === p.user.id;
											return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center justify-between gap-2 p-2.5 rounded-2xl bg-white/[0.05] border border-purple-300/15",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center gap-2.5 min-w-0",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "w-8 h-8 rounded-full bg-purple-600/40 overflow-hidden flex items-center justify-center text-xs font-bold shrink-0",
														children: p.user.avatar ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
															src: p.user.avatar,
															alt: p.user.name,
															className: "w-full h-full object-cover"
														}) : getInitial(p.user.name)
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "min-w-0",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
															className: "text-xs font-bold text-white truncate",
															children: p.user.name
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
															className: "text-[10px] text-purple-200/65 capitalize",
															children: p.role === "guest" && p.seatIndex !== null ? `Guest Seat #${p.seatIndex + 1}` : p.role
														})]
													})]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													disabled: isCurrentVip,
													"data-testid": `assign-vip-${p.user.id}`,
													onClick: () => void handleAssignVip(p.user.id),
													className: `px-3 py-1.5 rounded-xl text-[11px] font-bold shrink-0 ${isCurrentVip ? "bg-amber-400/25 text-amber-200" : "bg-[#8B20FF] hover:bg-[#9D40FF] text-white"}`,
													children: isCurrentVip ? "Active VIP" : "Set VIP"
												})]
											}, p.user.id);
										})]
									})]
								}),
								manageTab === "moderation" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-4",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "p-3 rounded-2xl bg-white/[0.05] border border-purple-300/20 flex items-center justify-between gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs font-bold text-white",
												children: "Room Comment History"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-[10.5px] text-purple-200/70",
												children: "Clear all messages in this room for every participant"
											})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => void handleClearChatHistory(),
												className: "px-3 py-1.5 rounded-xl bg-rose-500/20 hover:bg-rose-500/35 border border-rose-400/35 text-[11px] font-bold text-rose-200 shrink-0 flex items-center gap-1",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-3 h-3" }), "Clear Chat"]
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-2",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "flex items-center justify-between",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h4", {
														className: "text-[11px] font-bold uppercase tracking-wider text-cyan-300 flex items-center gap-1.5",
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "w-3.5 h-3.5" }),
															"Permanent Moderators (",
															roomModerators.length,
															"/",
															10,
															")"
														]
													})
												}),
												roomModerators.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
													className: "text-xs text-purple-200/65 py-2",
													children: ["No permanent moderators assigned yet. ", isHost ? "Appoint up to 10 trusted users below or in Settings → Moderation." : ""]
												}) : roomModerators.map((mod) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center justify-between gap-2 p-2.5 rounded-2xl bg-cyan-500/10 border border-cyan-400/25",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex items-center gap-2 min-w-0",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
															src: mod.moderatorAvatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(mod.moderatorName)}`,
															alt: mod.moderatorName,
															className: "w-8 h-8 rounded-full object-cover border border-cyan-300/60 shrink-0"
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "min-w-0",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																className: "flex items-center gap-1.5",
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																	className: "text-xs font-bold text-white truncate",
																	children: mod.moderatorName
																}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ModBadge, { size: "xs" })]
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
																className: "text-[10px] text-cyan-200/75",
																children: "Permanent across all your rooms"
															})]
														})]
													}), isHost && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
														type: "button",
														onClick: () => void handleToggleModerator({
															id: mod.moderatorUserId,
															displayId: mod.moderatorDisplayId || "",
															name: mod.moderatorName,
															username: mod.moderatorUsername || "",
															avatar: mod.moderatorAvatar || "",
															bio: "",
															level: 1,
															vipLevel: 0,
															isVIP: false,
															fansCount: "0",
															followingCount: 0,
															likesCount: "0",
															coins: 0,
															diamonds: 0,
															country: "Global"
														}),
														className: "px-2.5 py-1.5 rounded-xl bg-rose-500/20 hover:bg-rose-500/35 text-[11px] font-bold text-rose-200 shrink-0",
														children: "Remove"
													})]
												}, mod.moderatorUserId)),
												isHost && roomModerators.length < 10 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "pt-1 space-y-1.5",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "text-[10px] font-bold uppercase tracking-wider text-purple-200/65",
														children: "Appoint from Room Participants"
													}), participants.filter((p) => p.user.id !== room.host.id && !moderatorIdsSet.has(p.user.id)).map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex items-center justify-between gap-2 p-2 rounded-xl bg-white/[0.04] border border-white/10",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "flex items-center gap-2 min-w-0",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
																src: p.user.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(p.user.name)}`,
																alt: p.user.name,
																className: "w-7 h-7 rounded-full object-cover shrink-0"
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: "text-xs font-bold text-white truncate",
																children: p.user.name
															})]
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
															type: "button",
															"data-testid": `manage-make-mod-${p.user.id}`,
															onClick: () => void handleToggleModerator(p.user),
															className: "px-2.5 py-1 rounded-lg bg-cyan-500/25 hover:bg-cyan-500/40 border border-cyan-400/40 text-[10px] font-bold text-cyan-100 shrink-0",
															children: "+ Make Mod"
														})]
													}, p.user.id))]
												})
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h4", {
												className: "text-[11px] font-bold uppercase tracking-wider text-rose-300 flex items-center gap-1.5",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ban, { className: "w-3.5 h-3.5" }),
													"Active Kicked Users (",
													(room.activeKicks || []).length,
													")"
												]
											}), (room.activeKicks || []).length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs text-purple-200/60 py-1",
												children: "No users are currently kicked."
											}) : (room.activeKicks || []).map((k) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center justify-between gap-2 p-2.5 rounded-2xl bg-rose-500/10 border border-rose-400/25",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "min-w-0",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "text-xs font-bold text-white truncate",
														children: k.targetUserName
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
														className: "text-[10px] text-rose-200/80",
														children: [
															formatKickDurationLabel(k.durationType),
															" · ",
															formatRemainingKickTime(k)
														]
													})]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													onClick: () => void handleUnkickUser(k.targetUserId, k.targetUserName),
													className: "px-2.5 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-[11px] font-bold text-white shrink-0",
													children: "Unkick"
												})]
											}, k.id))]
										})
									]
								}),
								manageTab === "permissions" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between gap-3 p-3.5 rounded-2xl bg-white/[0.06] border border-purple-300/20",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs font-bold text-white",
											children: "Open Guest Seating"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[11px] text-purple-200/70",
											children: "Listeners can tap any open + seat to speak immediately"
										})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => void handleToggleAllowJoin(!(room.allowJoin !== false)),
											className: `w-12 h-7 rounded-full p-1 transition-colors shrink-0 ${room.allowJoin !== false ? "bg-emerald-500" : "bg-white/20"}`,
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `w-5 h-5 rounded-full bg-white transition-transform ${room.allowJoin !== false ? "translate-x-5" : "translate-x-0"}` })
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between gap-3 p-3.5 rounded-2xl bg-white/[0.06] border border-purple-300/20",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs font-bold text-white",
											children: "Lock All New Seating"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[11px] text-purple-200/70",
											children: "Prevent new guests from taking seats without an invite"
										})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => void handleToggleRoomLock(!room.isLocked),
											className: `w-12 h-7 rounded-full p-1 transition-colors shrink-0 ${room.isLocked ? "bg-rose-500" : "bg-white/20"}`,
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `w-5 h-5 rounded-full bg-white transition-transform ${room.isLocked ? "translate-x-5" : "translate-x-0"}` })
										})]
									})]
								})
							]
						})
					]
				})
			}),
			isInviteOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-50 bg-black/65 backdrop-blur-sm flex items-end sm:items-center justify-center",
				onClick: () => {
					setIsInviteOpen(false);
					setInviteSeatIndex(null);
				},
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					"data-testid": "party-unified-invite-drawer",
					className: "w-full max-w-md max-h-[80dvh] bg-[#160A2D]/95 backdrop-blur-xl border-t sm:border border-purple-300/25 rounded-t-3xl sm:rounded-3xl flex flex-col overflow-hidden",
					onClick: (e) => e.stopPropagation(),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "px-4 py-3 border-b border-purple-300/15 flex items-center justify-between gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-sm font-extrabold text-white truncate",
								children: canManage ? "Seat Requests & Invitations" : "Seat Invitations & Requests"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] text-purple-200/70 truncate",
								children: canManage ? `${pendingRequestsCount} incoming request${pendingRequestsCount === 1 ? "" : "s"} · ${activeOutgoingInvites.length} pending invite${activeOutgoingInvites.length === 1 ? "" : "s"}` : activeIncomingInvite ? `You have an invitation for Seat #${activeIncomingInvite.seatIndex + 1}` : hasPendingSeatRequest ? "Waiting for Host approval" : "Tap any open seat to request joining stage"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => {
								setIsInviteOpen(false);
								setInviteSeatIndex(null);
							},
							className: "min-h-[38px] min-w-[38px] rounded-xl bg-white/[0.08] hover:bg-white/[0.15] flex items-center justify-center shrink-0",
							"aria-label": "Close",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
						})]
					}), canManage ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "px-3 pt-2.5 pb-2 border-b border-purple-300/15 grid grid-cols-3 gap-1.5",
						children: [
							{
								id: "requests",
								label: "Requests",
								count: pendingRequestsCount
							},
							{
								id: "outgoing",
								label: "Outgoing",
								count: activeOutgoingInvites.length
							},
							{
								id: "audience",
								label: "Invite",
								count: listenersList.length
							}
						].map((tab) => {
							const active = inviteTab === tab.id;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								"data-testid": `invite-drawer-tab-${tab.id}`,
								onClick: () => setInviteTab(tab.id),
								className: `min-h-[36px] px-2 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-colors ${active ? "bg-gradient-to-r from-[#8B20FF] to-[#FA26A0] text-white shadow" : "bg-white/[0.06] text-purple-200/80 hover:bg-white/[0.12]"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: tab.label }), tab.count > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: `px-1.5 py-[1px] rounded-full text-[10px] font-black tabular-nums ${active ? "bg-white/25 text-white" : "bg-white/10 text-purple-100"}`,
									children: tab.count
								})]
							}, tab.id);
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex-1 overflow-y-auto p-3.5 space-y-3",
						children: [
							inviteTab === "requests" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-[10.5px] font-bold uppercase tracking-wider text-purple-200/75",
										children: [
											"Pending Incoming Requests (",
											pendingRequestsCount,
											")"
										]
									}), (room.seatRequests || []).length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-purple-200/60 text-center py-5 rounded-2xl bg-white/[0.03] border border-white/10",
										children: "No pending seat requests right now."
									}) : (room.seatRequests || []).map((req) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										"data-testid": `incoming-request-row-${req.user.id}`,
										className: "flex items-center justify-between gap-2 p-2.5 rounded-2xl bg-white/[0.07] border border-fuchsia-300/25",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-2.5 min-w-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "w-10 h-10 rounded-full bg-purple-600/40 overflow-hidden flex items-center justify-center text-xs font-bold shrink-0 ring-2 ring-fuchsia-400/50",
												children: req.user.avatar ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
													src: req.user.avatar,
													alt: req.user.name,
													referrerPolicy: "no-referrer",
													className: "w-full h-full object-cover"
												}) : getInitial(req.user.name)
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "min-w-0",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center gap-1.5",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "text-xs font-bold text-white truncate",
														children: req.user.name
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "text-[10px] font-bold text-amber-300 shrink-0 tabular-nums",
														children: ["LV.", typeof req.user.level === "number" ? req.user.level : 1]
													})]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-[10.5px] text-purple-200/75 truncate",
													children: req.seatIndex >= 0 ? `Requested Seat #${req.seatIndex + 1}` : "Requested any open seat"
												})]
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-1.5 shrink-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												"data-testid": `reject-request-${req.user.id}`,
												onClick: () => void handleRespondRequest(req.user.id, false),
												className: "px-2.5 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-[11px] font-bold text-white/85",
												children: "Reject"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												"data-testid": `accept-request-${req.user.id}`,
												onClick: () => void handleRespondRequest(req.user.id, true),
												className: "px-3 py-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-[11px] font-extrabold",
												children: "Accept"
											})]
										})]
									}, req.id))]
								}), (room.seatRequestHistory || []).length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-1.5 pt-2 border-t border-white/10",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[10.5px] font-bold uppercase tracking-wider text-purple-200/65",
										children: "Recent Request Activity"
									}), (room.seatRequestHistory || []).slice(0, 8).map((entry) => {
										const status = entry.status || "rejected";
										const badgeClass = status === "accepted" ? "bg-emerald-500/20 text-emerald-200 border-emerald-400/35" : status === "cancelled" ? "bg-slate-500/25 text-slate-200 border-slate-400/30" : "bg-rose-500/20 text-rose-200 border-rose-400/35";
										return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between gap-2 px-2.5 py-2 rounded-xl bg-white/[0.04] border border-white/10",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-2 min-w-0",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "w-7 h-7 rounded-full bg-purple-600/30 overflow-hidden flex items-center justify-center text-[10px] font-bold shrink-0",
													children: entry.user.avatar ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
														src: entry.user.avatar,
														alt: entry.user.name,
														referrerPolicy: "no-referrer",
														className: "w-full h-full object-cover"
													}) : getInitial(entry.user.name)
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "min-w-0",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "text-[11px] font-bold text-white truncate",
														children: entry.user.name
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "text-[10px] text-purple-200/65 truncate",
														children: status === "accepted" && typeof entry.assignedSeatIndex === "number" ? `Seated at Seat #${entry.assignedSeatIndex + 1}` : entry.seatIndex >= 0 ? `Seat #${entry.seatIndex + 1}` : "Open seat"
													})]
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: `px-2 py-0.5 rounded-full border text-[9.5px] font-extrabold uppercase tracking-wide shrink-0 ${badgeClass}`,
												children: status
											})]
										}, `${entry.id}_${entry.resolvedAt || entry.requestedAt}`);
									})]
								})]
							}),
							inviteTab === "outgoing" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-[10.5px] font-bold uppercase tracking-wider text-purple-200/75",
										children: [
											"Pending Outgoing Invitations (",
											activeOutgoingInvites.length,
											")"
										]
									}), activeOutgoingInvites.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-purple-200/60 text-center py-5 rounded-2xl bg-white/[0.03] border border-white/10",
										children: "No pending invitations sent. Switch to Invite to invite audience members."
									}) : activeOutgoingInvites.map((inv) => {
										const secsLeft = Math.max(0, Math.ceil((inv.expiresAt - inviteClockNow) / 1e3));
										const matchedUser = participants.find((p) => p.user.id === inv.toUserId)?.user;
										const targetName = inv.toUserName || matchedUser?.name || "Audience Member";
										const targetAvatar = inv.toUserAvatar || matchedUser?.avatar || "";
										return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											"data-testid": `outgoing-invite-row-${inv.toUserId}`,
											className: "flex items-center justify-between gap-2 p-2.5 rounded-2xl bg-white/[0.07] border border-purple-300/25",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-2.5 min-w-0",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "w-9 h-9 rounded-full bg-purple-600/40 overflow-hidden flex items-center justify-center text-xs font-bold shrink-0",
													children: targetAvatar ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
														src: targetAvatar,
														alt: targetName,
														referrerPolicy: "no-referrer",
														className: "w-full h-full object-cover"
													}) : getInitial(targetName)
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "min-w-0",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "text-xs font-bold text-white truncate",
														children: targetName
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
														className: "text-[10px] text-amber-200/90 flex items-center gap-1 tabular-nums",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "w-2.5 h-2.5 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
															"Seat #",
															inv.seatIndex + 1,
															" · Pending (",
															secsLeft,
															"s)"
														] })]
													})]
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												"data-testid": `cancel-invite-${inv.toUserId}`,
												onClick: () => void handleCancelInvite(inv.toUserId),
												className: "px-2.5 py-1.5 rounded-xl bg-rose-500/20 hover:bg-rose-500/35 border border-rose-400/35 text-[11px] font-bold text-rose-100 shrink-0",
												children: "Cancel"
											})]
										}, `${inv.toUserId}_${inv.createdAt}`);
									})]
								}), (room.seatInviteHistory || []).length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-1.5 pt-2 border-t border-white/10",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[10.5px] font-bold uppercase tracking-wider text-purple-200/65",
										children: "Recent Invitations"
									}), (room.seatInviteHistory || []).slice(0, 8).map((entry) => {
										const status = entry.status || "expired";
										const badgeClass = status === "accepted" ? "bg-emerald-500/20 text-emerald-200 border-emerald-400/35" : status === "expired" ? "bg-amber-500/20 text-amber-200 border-amber-400/35" : status === "cancelled" ? "bg-slate-500/25 text-slate-200 border-slate-400/30" : "bg-rose-500/20 text-rose-200 border-rose-400/35";
										const displayName = entry.toUserName || "Audience Member";
										return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between gap-2 px-2.5 py-2 rounded-xl bg-white/[0.04] border border-white/10",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-2 min-w-0",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "w-7 h-7 rounded-full bg-purple-600/30 overflow-hidden flex items-center justify-center text-[10px] font-bold shrink-0",
													children: entry.toUserAvatar ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
														src: entry.toUserAvatar,
														alt: displayName,
														referrerPolicy: "no-referrer",
														className: "w-full h-full object-cover"
													}) : getInitial(displayName)
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "min-w-0",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "text-[11px] font-bold text-white truncate",
														children: displayName
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
														className: "text-[10px] text-purple-200/65",
														children: ["Seat #", (entry.assignedSeatIndex ?? entry.seatIndex) + 1]
													})]
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: `px-2 py-0.5 rounded-full border text-[9.5px] font-extrabold uppercase tracking-wide shrink-0 ${badgeClass}`,
												children: status
											})]
										}, `${entry.toUserId}_${entry.resolvedAt || entry.createdAt}`);
									})]
								})]
							}),
							inviteTab === "audience" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-2.5",
								children: [typeof inviteSeatIndex === "number" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-[#8B20FF]/25 border border-purple-300/35 text-xs",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "font-bold text-purple-100",
										children: ["Inviting to Guest Seat #", inviteSeatIndex + 1]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setInviteSeatIndex(null),
										className: "text-[11px] font-semibold text-purple-200 hover:text-white underline",
										children: "Any Seat"
									})]
								}), listenersList.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-purple-200/65 text-center py-8",
									children: "All participants are already on stage or no audience members have joined yet."
								}) : listenersList.map((p) => {
									const existingInvite = activeOutgoingInvites.find((inv) => inv.toUserId === p.user.id);
									const existingRequest = (room.seatRequests || []).find((r) => r.user.id === p.user.id);
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										"data-testid": `invite-audience-row-${p.user.id}`,
										className: "flex items-center justify-between gap-2 p-2.5 rounded-2xl bg-white/[0.06] border border-purple-300/15",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-2.5 min-w-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "w-9 h-9 rounded-full bg-purple-600/40 overflow-hidden flex items-center justify-center text-xs font-bold shrink-0",
												children: p.user.avatar ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
													src: p.user.avatar,
													alt: p.user.name,
													referrerPolicy: "no-referrer",
													className: "w-full h-full object-cover"
												}) : getInitial(p.user.name)
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "min-w-0",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center gap-1.5",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "text-xs font-bold text-white truncate",
														children: p.user.name
													}), moderatorIdsSet.has(p.user.id) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ModBadge, { size: "xs" })]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
													className: "text-[10px] text-purple-200/70",
													children: [
														"LV.",
														typeof p.user.level === "number" ? p.user.level : 1,
														existingRequest ? " · Requested Seat" : existingInvite ? ` · Invited (Seat #${existingInvite.seatIndex + 1})` : " · Audience"
													]
												})]
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-1.5 shrink-0",
											children: [!vipUser && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => void handleAssignVip(p.user.id),
												className: "px-2.5 py-1.5 rounded-xl bg-amber-400/20 hover:bg-amber-400/30 text-amber-200 text-[11px] font-bold",
												children: "VIP"
											}), existingRequest ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => void handleRespondRequest(p.user.id, true),
												className: "px-3 py-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-[11px] font-extrabold",
												children: "Approve"
											}) : existingInvite ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => void handleCancelInvite(p.user.id),
												className: "px-2.5 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-purple-100 text-[11px] font-bold",
												children: "Invited · Cancel"
											}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												"data-testid": `send-invite-${p.user.id}`,
												onClick: () => void handleHostInvite(p.user.id),
												className: "px-3 py-1.5 rounded-xl bg-[#8B20FF] hover:bg-[#9D40FF] text-white text-[11px] font-bold",
												children: typeof inviteSeatIndex === "number" ? `Seat #${inviteSeatIndex + 1}` : "Invite"
											})]
										})]
									}, p.user.id);
								})]
							})
						]
					})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex-1 overflow-y-auto p-3.5 space-y-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[10.5px] font-bold uppercase tracking-wider text-fuchsia-200/85",
									children: "Incoming Seat Invitations"
								}), activeIncomingInvite ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									"data-testid": "audience-incoming-invite-card",
									className: "p-3 rounded-2xl bg-gradient-to-br from-purple-600/30 to-fuchsia-600/20 border border-fuchsia-300/45 space-y-2.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "w-10 h-10 rounded-full bg-purple-600/50 overflow-hidden flex items-center justify-center text-xs font-black shrink-0 ring-2 ring-amber-300/75",
											children: activeIncomingInvite.fromHost.avatar ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
												src: activeIncomingInvite.fromHost.avatar,
												alt: activeIncomingInvite.fromHost.name,
												referrerPolicy: "no-referrer",
												className: "w-full h-full object-cover"
											}) : getInitial(activeIncomingInvite.fromHost.name)
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "min-w-0 flex-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-xs font-extrabold text-white truncate",
												children: [activeIncomingInvite.fromHost.name, " invited you to join stage"]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-[11px] text-purple-100/85 flex items-center gap-1 tabular-nums",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "w-3 h-3 text-amber-300 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
													"Guest Seat #",
													activeIncomingInvite.seatIndex + 1,
													" ·",
													" ",
													Math.max(0, Math.ceil((activeIncomingInvite.expiresAt - inviteClockNow) / 1e3)),
													"s remaining"
												] })]
											})]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid grid-cols-2 gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											"data-testid": "drawer-decline-invite",
											onClick: () => void handleRespondInvite(false),
											className: "h-10 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-bold text-white",
											children: "Reject"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											"data-testid": "drawer-accept-invite",
											onClick: () => void handleRespondInvite(true),
											className: "h-10 rounded-xl bg-gradient-to-r from-[#8B20FF] to-[#FA26A0] text-xs font-extrabold text-white shadow",
											children: "Accept & Join"
										})]
									})]
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-purple-200/60 text-center py-4 rounded-2xl bg-white/[0.03] border border-white/10",
									children: "No active invitations from the Host."
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[10.5px] font-bold uppercase tracking-wider text-purple-200/75",
									children: "My Seat Request"
								}), isLocalSpeaker ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-3 rounded-2xl bg-emerald-500/15 border border-emerald-400/35 text-xs text-emerald-100 font-semibold",
									children: [
										"You are currently seated on stage",
										myGuestSeatIndex >= 0 ? ` (Guest Seat #${myGuestSeatIndex + 1})` : isLocalVip ? " (VIP Seat)" : "",
										"."
									]
								}) : myPendingSeatRequest ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									"data-testid": "audience-pending-request-card",
									className: "flex items-center justify-between gap-2 p-3 rounded-2xl bg-amber-500/15 border border-amber-300/40",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs font-bold text-amber-100",
											children: myPendingSeatRequest.seatIndex >= 0 ? `Pending request for Seat #${myPendingSeatRequest.seatIndex + 1}` : "Pending request for any open seat"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[10.5px] text-amber-100/75",
											children: "Waiting for Host approval..."
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => void handleRequestSeat(void 0, true),
										className: "px-3 py-1.5 rounded-xl bg-white/15 hover:bg-white/25 text-xs font-bold text-white shrink-0",
										children: "Cancel"
									})]
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-3 rounded-2xl bg-white/[0.04] border border-white/10 flex items-center justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-purple-100/80",
										children: "Tap any open seat or request joining stage."
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => void handleRequestSeat(void 0, false),
										className: "px-3 py-1.5 rounded-xl bg-[#8B20FF] hover:bg-[#9D40FF] text-xs font-bold text-white shrink-0",
										children: "Request Seat"
									})]
								})]
							}),
							(() => {
								const myHistory = [...(room.seatRequestHistory || []).filter((r) => r.user?.id === currentUser.id).map((r) => ({
									id: `req_${r.id}_${r.resolvedAt || r.requestedAt}`,
									label: r.seatIndex >= 0 ? `Seat #${r.seatIndex + 1} request` : "Seat request",
									status: r.status || "rejected",
									ts: r.resolvedAt || r.requestedAt
								})), ...(room.seatInviteHistory || []).filter((i) => i.toUserId === currentUser.id).map((i) => ({
									id: `inv_${i.toUserId}_${i.resolvedAt || i.createdAt}`,
									label: `Host invite for Seat #${i.seatIndex + 1}`,
									status: i.status || "expired",
									ts: i.resolvedAt || i.createdAt
								}))].sort((a, b) => b.ts - a.ts).slice(0, 8);
								if (myHistory.length === 0) return null;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-1.5 pt-2 border-t border-white/10",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[10.5px] font-bold uppercase tracking-wider text-purple-200/65",
										children: "Recent Status"
									}), myHistory.map((item) => {
										const badgeClass = item.status === "accepted" ? "bg-emerald-500/20 text-emerald-200 border-emerald-400/35" : item.status === "expired" ? "bg-amber-500/20 text-amber-200 border-amber-400/35" : item.status === "cancelled" ? "bg-slate-500/25 text-slate-200 border-slate-400/30" : "bg-rose-500/20 text-rose-200 border-rose-400/35";
										return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between gap-2 px-2.5 py-2 rounded-xl bg-white/[0.04] border border-white/10",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[11px] font-semibold text-white/90 truncate",
												children: item.label
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: `px-2 py-0.5 rounded-full border text-[9.5px] font-extrabold uppercase tracking-wide shrink-0 ${badgeClass}`,
												children: item.status
											})]
										}, item.id);
									})]
								});
							})()
						]
					})]
				})
			}),
			isSettingsOpen && canManage && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-50 bg-black/65 backdrop-blur-sm flex items-end sm:items-center justify-center",
				onClick: () => setIsSettingsOpen(false),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					onSubmit: handleSaveSettings,
					className: "w-full max-w-md bg-[#160A2D]/95 backdrop-blur-xl border-t sm:border border-purple-300/25 rounded-t-3xl sm:rounded-3xl p-4 space-y-4",
					onClick: (e) => e.stopPropagation(),
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-sm font-extrabold text-white",
								children: "Room Settings"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setIsSettingsOpen(false),
								className: "min-h-[38px] min-w-[38px] rounded-xl bg-white/[0.08] flex items-center justify-center",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "text-[11px] font-semibold text-purple-200/75",
								children: "Room Title"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "text",
								maxLength: 70,
								value: editTitle,
								onChange: (e) => setEditTitle(e.target.value),
								className: "w-full h-11 px-3.5 rounded-xl bg-white/[0.07] border border-purple-300/20 text-sm text-white focus:outline-none focus:border-purple-400"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "text-[11px] font-semibold text-purple-200/75",
								children: "Announcement"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "text",
								maxLength: 240,
								value: editAnnouncement,
								onChange: (e) => setEditAnnouncement(e.target.value),
								placeholder: "Welcome notice for participants...",
								className: "w-full h-11 px-3.5 rounded-xl bg-white/[0.07] border border-purple-300/20 text-sm text-white focus:outline-none focus:border-purple-400"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between p-3 rounded-2xl bg-white/[0.05] border border-purple-300/15",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-xs font-bold text-white",
								children: "Open Guest Seats"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-[11px] text-purple-200/65",
								children: "Allow direct tap-to-join seating"
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setEditAllowJoin((v) => !v),
								className: `w-12 h-7 rounded-full p-1 transition-colors ${editAllowJoin ? "bg-emerald-500" : "bg-white/20"}`,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `w-5 h-5 rounded-full bg-white transition-transform ${editAllowJoin ? "translate-x-5" : "translate-x-0"}` })
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between p-3 rounded-2xl bg-white/[0.05] border border-purple-300/15",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-xs font-bold text-white",
								children: "Lock Room Seating"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-[11px] text-purple-200/65",
								children: "Only invited users can join seats"
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setEditIsLocked((v) => !v),
								className: `w-12 h-7 rounded-full p-1 transition-colors ${editIsLocked ? "bg-rose-500" : "bg-white/20"}`,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `w-5 h-5 rounded-full bg-white transition-transform ${editIsLocked ? "translate-x-5" : "translate-x-0"}` })
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2 pt-1",
							children: [isHost && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => void handleCleanExit(true),
								className: "flex-1 h-11 rounded-xl bg-rose-500/20 hover:bg-rose-500/35 border border-rose-400/40 text-rose-100 text-xs font-bold",
								children: "End Room"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "submit",
								disabled: savingSettings,
								className: "flex-1 h-11 rounded-xl bg-gradient-to-r from-[#8B20FF] to-[#FA26A0] text-white text-xs font-bold disabled:opacity-60",
								children: savingSettings ? "Saving..." : "Save Settings"
							})]
						})
					]
				})
			}),
			selectedSeatModal && (() => {
				const isGuestSeat = selectedSeatModal.kind === "guest";
				const seatIdx = isGuestSeat ? selectedSeatModal.index : -1;
				const targetUser = selectedSeatModal.kind === "host" ? room.host : selectedSeatModal.kind === "vip" ? vipUser : guestSeats[seatIdx] || null;
				const isLocked = isGuestSeat ? lockedSeatsSet.has(seatIdx) : false;
				const isSelf = Boolean(targetUser && targetUser.id === currentUser.id);
				const targetMuted = targetUser ? isUserMuted(targetUser.id) : false;
				return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "fixed inset-0 z-50 bg-black/65 backdrop-blur-sm flex items-end sm:items-center justify-center",
					onClick: () => setSelectedSeatModal(null),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "w-full max-w-sm bg-[#160A2D]/95 backdrop-blur-xl border-t sm:border border-purple-300/25 rounded-t-3xl sm:rounded-3xl p-4 space-y-3",
						onClick: (e) => e.stopPropagation(),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2.5 min-w-0",
								children: [targetUser && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "w-10 h-10 rounded-full overflow-hidden bg-gradient-to-br from-[#8B20FF] to-[#FA26A0] flex items-center justify-center text-xs font-black shrink-0 ring-2 ring-amber-300/70",
									children: targetUser.avatar ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
										src: targetUser.avatar,
										alt: targetUser.name,
										referrerPolicy: "no-referrer",
										className: "w-full h-full object-cover"
									}) : getInitial(targetUser.name)
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-1.5 flex-wrap",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "text-sm font-extrabold text-white truncate",
											children: targetUser ? targetUser.name : isGuestSeat ? `Guest Seat #${seatIdx + 1}` : "VIP Seat"
										}), targetUser && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StaffRoleTag, {
											userId: targetUser.id,
											badge: targetUser.publicStaffBadge,
											size: "xs"
										})]
									}), targetUser && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-[11px] text-purple-200/80 flex items-center gap-1.5 tabular-nums",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: selectedSeatModal.kind === "host" ? "HOST" : selectedSeatModal.kind === "vip" ? "VIP" : `Seat #${seatIdx + 1}` }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "·" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["LV.", typeof targetUser.level === "number" ? targetUser.level : 0] }),
											Number(targetUser.vipLevel || 0) > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "·" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "text-fuchsia-300 font-bold",
												children: ["VIP", Number(targetUser.vipLevel)]
											})] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "·" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "text-amber-300 font-bold",
												children: ["🎁 ", (room.seatCoinsReceived?.[targetUser.id] || 0).toLocaleString()]
											})
										]
									})]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setSelectedSeatModal(null),
								className: "min-h-[36px] min-w-[36px] rounded-xl bg-white/[0.08] flex items-center justify-center shrink-0",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
							})]
						}), targetUser ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2 max-h-[68dvh] overflow-y-auto pr-0.5",
							children: [
								!isSelf && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid grid-cols-2 gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										"data-testid": "seat-modal-follow-btn",
										onClick: () => void handleFollowToggle(targetUser),
										className: `h-11 rounded-xl border text-xs font-bold flex items-center justify-center gap-1.5 transition-colors ${isFollowingTarget(targetUser) ? "bg-emerald-500/20 border-emerald-400/45 text-emerald-200 hover:bg-emerald-500/30" : "bg-[#8B20FF]/30 border-[#C084FC]/50 text-white hover:bg-[#8B20FF]/45"}`,
										children: isFollowingTarget(targetUser) ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserCheck, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Following" })] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserPlus, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Follow" })] })
									}), onSelectUser && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										"data-testid": "seat-modal-profile-btn",
										onClick: () => {
											setSelectedSeatModal(null);
											onSelectUser(targetUser);
										},
										className: "h-11 rounded-xl bg-white/[0.08] hover:bg-white/[0.14] border border-white/10 text-white text-xs font-bold flex items-center justify-center gap-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "w-3.5 h-3.5 text-purple-200" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Visit Profile" })]
									})]
								}),
								!isSelf && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid grid-cols-2 gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => {
											setSelectedSeatModal(null);
											setGiftTargetUser(targetUser);
											setIsGiftShopOpen(true);
										},
										className: "h-11 rounded-xl bg-gradient-to-r from-[#8B20FF] to-[#FA26A0] text-white text-xs font-bold flex items-center justify-center gap-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gift, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Send Gift" })]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										"data-testid": "seat-modal-inbox-btn",
										onClick: () => openInboxForUser(targetUser),
										className: "h-11 rounded-xl bg-purple-500/25 hover:bg-purple-500/40 border border-purple-300/30 text-white text-xs font-bold flex items-center justify-center gap-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, { className: "w-4 h-4 text-purple-200" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "DM / Inbox" })]
									})]
								}),
								isSelf && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => {
										setSelectedSeatModal(null);
										handleToggleMic();
									},
									className: "w-full h-11 rounded-xl bg-white/[0.10] hover:bg-white/[0.16] text-white text-xs font-bold flex items-center justify-center gap-2",
									children: [audioSnap.isMicMuted ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mic, { className: "w-4 h-4 text-emerald-300" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MicOff, { className: "w-4 h-4 text-rose-300" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: audioSnap.isMicMuted ? "Unmute My Microphone" : "Mute My Microphone" })]
								}),
								isSelf && onSelectUser && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => {
										setSelectedSeatModal(null);
										onSelectUser(targetUser);
									},
									className: "w-full h-11 rounded-xl bg-white/[0.08] hover:bg-white/[0.14] text-white text-xs font-bold",
									children: "View My Profile"
								}),
								isSelf && !isHost && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => {
										setSelectedSeatModal(null);
										handleLeaveSeat();
									},
									className: "w-full h-11 rounded-xl bg-white/[0.08] hover:bg-white/[0.14] text-white text-xs font-bold",
									children: "Step Down to Listener"
								}),
								isHost && targetUser.id !== room.host.id && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									"data-testid": `seat-modal-mod-btn-${targetUser.id}`,
									onClick: () => void handleToggleModerator(targetUser),
									className: `w-full h-11 rounded-xl border text-xs font-bold flex items-center justify-center gap-2 ${moderatorIdsSet.has(targetUser.id) ? "bg-cyan-500/15 hover:bg-cyan-500/25 border-cyan-400/40 text-cyan-200" : "bg-cyan-500/20 hover:bg-cyan-500/35 border-cyan-400/50 text-cyan-100"}`,
									children: moderatorIdsSet.has(targetUser.id) ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldOff, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Remove Permanent Moderator" })] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
										"Make Permanent Moderator (",
										roomModerators.length,
										"/",
										10,
										")"
									] })] })
								}),
								canModerateUser(targetUser.id) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										"data-testid": `seat-modal-remove-btn-${targetUser.id}`,
										onClick: () => void handleHostRemoveSpeaker(targetUser.id),
										className: "w-full h-11 rounded-xl bg-amber-500/20 hover:bg-amber-500/35 border border-amber-400/35 text-amber-100 text-xs font-bold flex items-center justify-center gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserMinus, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Remove from Seat" })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => void handleHostMuteSpeaker(targetUser.id, !targetMuted),
										className: "w-full h-11 rounded-xl bg-white/[0.08] hover:bg-white/[0.14] text-white text-xs font-bold flex items-center justify-center gap-2",
										children: [targetMuted ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mic, { className: "w-4 h-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MicOff, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: targetMuted ? "Unmute Microphone" : "Mute Microphone" })]
									}),
									isGuestSeat && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid grid-cols-2 gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => {
												setSelectedSeatModal(null);
												setManageTab("seats");
												setMovingUserId(targetUser.id);
												setIsManageOpen(true);
											},
											className: "h-10 rounded-xl bg-purple-500/20 hover:bg-purple-500/35 text-purple-100 text-xs font-bold flex items-center justify-center gap-1.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRightLeft, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Move Seat" })]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => void handleAssignVip(targetUser.id),
											className: "h-10 rounded-xl bg-amber-400/20 hover:bg-amber-400/30 text-amber-200 text-xs font-bold flex items-center justify-center gap-1.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Assign VIP" })]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid grid-cols-3 gap-2",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												"data-testid": `seat-modal-kick-btn-${targetUser.id}`,
												onClick: () => {
													setSelectedSeatModal(null);
													setKickTarget({
														id: targetUser.id,
														name: targetUser.name,
														avatar: targetUser.avatar || "",
														level: targetUser.level,
														vipLevel: targetUser.vipLevel
													});
												},
												className: "h-10 rounded-xl bg-rose-500/25 hover:bg-rose-500/40 border border-rose-400/40 text-rose-100 text-xs font-bold flex items-center justify-center gap-1",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ban, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Kick" })]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												"data-testid": `seat-modal-block-btn-${targetUser.id}`,
												onClick: () => void handleBlockFromRoom(targetUser),
												className: "h-10 rounded-xl bg-red-600/25 hover:bg-red-600/40 border border-red-400/40 text-red-100 text-xs font-bold flex items-center justify-center gap-1",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserX, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Block" })]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												"data-testid": "seat-modal-report-btn",
												onClick: () => {
													setSelectedSeatModal(null);
													setReportTarget({
														id: targetUser.id,
														name: targetUser.name,
														avatar: targetUser.avatar || "",
														level: targetUser.level,
														vipLevel: targetUser.vipLevel
													});
												},
												className: "h-10 rounded-xl bg-amber-500/15 hover:bg-amber-500/30 border border-amber-400/35 text-amber-200 text-xs font-bold flex items-center justify-center gap-1",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flag, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Report" })]
											})
										]
									})
								] }),
								canModeratePlatform && (canBanId || canDropBroadcast) && !isSelf && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ModeratorActionPanel, {
									targetUser: {
										id: targetUser.id,
										name: targetUser.name,
										displayId: targetUser.displayId
									},
									currentUserId: currentUser.id,
									partyContext: {
										roomId,
										roomTitle: room.title,
										hostId: room.host.id
									},
									canBanId,
									canDropBroadcast,
									onBroadcastTerminated: () => {
										setSelectedSeatModal(null);
										onClose();
									},
									onToast: showToast,
									compact: true
								}),
								!isSelf && !canModerateUser(targetUser.id) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: `grid ${isVisiblyProtectedStaff(targetUser.id) ? "grid-cols-1" : "grid-cols-2"} gap-2 pt-0.5`,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										"data-testid": "seat-modal-report-btn",
										onClick: () => {
											setSelectedSeatModal(null);
											setReportTarget({
												id: targetUser.id,
												name: targetUser.name,
												avatar: targetUser.avatar || "",
												level: targetUser.level,
												vipLevel: targetUser.vipLevel
											});
										},
										className: "h-10 rounded-xl bg-amber-500/15 hover:bg-amber-500/30 border border-amber-400/35 text-amber-200 text-xs font-bold flex items-center justify-center gap-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flag, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Report" })]
									}), !isVisiblyProtectedStaff(targetUser.id) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										"data-testid": `seat-modal-personal-block-btn-${targetUser.id}`,
										onClick: () => void handlePersonalBlockUser(targetUser),
										className: "h-10 rounded-xl bg-red-600/20 hover:bg-red-600/35 border border-red-400/35 text-red-200 text-xs font-bold flex items-center justify-center gap-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserX, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Block" })]
									})]
								})
							]
						}) : isGuestSeat && canManage && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [
								isLocalModerator && !isHost && !isLocked && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									"data-testid": `mod-direct-join-seat-${seatIdx}`,
									onClick: () => {
										setSelectedSeatModal(null);
										handleTakeSeat(seatIdx);
									},
									className: "w-full h-11 rounded-xl bg-gradient-to-r from-[#8B20FF] to-[#FA26A0] text-white text-xs font-extrabold flex items-center justify-center gap-2 shadow",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mic, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isLocalSpeaker ? `Move to Seat #${seatIdx + 1}` : `Join Seat #${seatIdx + 1}` })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => void handleHostToggleLockSeat(seatIdx, !isLocked),
									className: "w-full h-11 rounded-xl bg-white/[0.08] hover:bg-white/[0.14] text-white text-xs font-bold flex items-center justify-center gap-2",
									children: [isLocked ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LockOpen, { className: "w-4 h-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isLocked ? "Unlock Seat" : "Lock Seat" })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => {
										setSelectedSeatModal(null);
										openInviteDrawer("audience", seatIdx);
									},
									className: "w-full h-11 rounded-xl bg-[#8B20FF] text-white text-xs font-bold flex items-center justify-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserPlus, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Invite Listener to Seat #", seatIdx + 1] })]
								})
							]
						})]
					})
				});
			})(),
			isParticipantsOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-50 bg-black/65 backdrop-blur-sm flex items-end sm:items-center justify-center",
				onClick: () => setIsParticipantsOpen(false),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "w-full max-w-md max-h-[76dvh] bg-[#160A2D]/95 backdrop-blur-xl border-t sm:border border-purple-300/25 rounded-t-3xl sm:rounded-3xl flex flex-col overflow-hidden",
					onClick: (e) => e.stopPropagation(),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "px-4 py-3 border-b border-purple-300/15 flex items-center justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
							className: "text-sm font-extrabold text-white",
							children: [
								"Online Viewers (",
								onlineCount,
								")"
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setIsParticipantsOpen(false),
							className: "min-h-[38px] min-w-[38px] rounded-xl bg-white/[0.08] flex items-center justify-center",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex-1 overflow-y-auto p-3.5 space-y-2",
						children: participants.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							"data-testid": `viewer-row-${p.user.id}`,
							role: "button",
							tabIndex: 0,
							onClick: () => {
								setIsParticipantsOpen(false);
								if (p.user.id === currentUser.id) onSelectUser?.(p.user);
								else setSelectedUserModal(p.user);
							},
							onKeyDown: (e) => {
								if (e.key === "Enter" || e.key === " ") {
									e.preventDefault();
									setIsParticipantsOpen(false);
									if (p.user.id === currentUser.id) onSelectUser?.(p.user);
									else setSelectedUserModal(p.user);
								}
							},
							className: "flex items-center justify-between gap-2 p-2.5 rounded-2xl bg-white/[0.05] hover:bg-white/[0.11] border border-purple-300/15 cursor-pointer transition-colors",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2.5 min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "w-9 h-9 rounded-full bg-purple-600/40 overflow-hidden flex items-center justify-center text-xs font-bold shrink-0",
									children: p.user.avatar ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
										src: p.user.avatar,
										alt: p.user.name,
										className: "w-full h-full object-cover"
									}) : getInitial(p.user.name)
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-1.5 flex-wrap",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs font-bold text-white truncate",
												children: p.user.name
											}),
											moderatorIdsSet.has(p.user.id) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ModBadge, { size: "xs" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StaffRoleTag, {
												userId: p.user.id,
												badge: p.user.publicStaffBadge,
												size: "xs"
											})
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-[10px] text-purple-200/65 capitalize",
										children: [
											p.role === "host" ? "Host" : p.role === "vip" ? "VIP Speaker" : p.role === "guest" && p.seatIndex !== null ? `Guest Seat #${p.seatIndex + 1}` : "Listener",
											" · ",
											"LV.",
											typeof p.user.level === "number" ? p.user.level : 1
										]
									})]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-1 shrink-0 flex-wrap justify-end",
								onClick: (e) => e.stopPropagation(),
								children: [
									p.user.id !== currentUser.id && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => openInboxForUser(p.user),
										className: "px-2 py-1.5 rounded-xl bg-white/[0.08] hover:bg-white/[0.16] text-[10px] font-bold text-purple-100 flex items-center gap-1",
										title: "Send Private Inbox Message",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, { className: "w-3 h-3" })
									}),
									canManage && p.role === "listener" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => void handleHostInvite(p.user.id),
										className: "px-2 py-1.5 rounded-xl bg-[#8B20FF]/35 hover:bg-[#8B20FF]/55 text-[10px] font-bold text-purple-100",
										children: "Invite"
									}),
									isHost && p.user.id !== room.host.id && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										"data-testid": `participant-mod-btn-${p.user.id}`,
										onClick: () => void handleToggleModerator(p.user),
										className: `px-2 py-1.5 rounded-xl text-[10px] font-bold ${moderatorIdsSet.has(p.user.id) ? "bg-cyan-500/25 text-cyan-200 border border-cyan-400/40" : "bg-white/10 text-cyan-200 hover:bg-cyan-500/20"}`,
										children: moderatorIdsSet.has(p.user.id) ? "Unmod" : "Mod"
									}),
									canModerateUser(p.user.id) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										"data-testid": `participant-kick-btn-${p.user.id}`,
										onClick: () => {
											setIsParticipantsOpen(false);
											setKickTarget({
												id: p.user.id,
												name: p.user.name,
												avatar: p.user.avatar || "",
												level: p.user.level,
												vipLevel: p.user.vipLevel
											});
										},
										className: "px-2 py-1.5 rounded-xl bg-rose-500/20 hover:bg-rose-500/35 text-[10px] font-bold text-rose-200",
										children: "Kick"
									})
								]
							})]
						}, p.user.id))
					})]
				})
			}),
			isExitConfirmOpen && isHost && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-50 bg-black/65 backdrop-blur-sm flex items-end sm:items-center justify-center",
				onClick: () => setIsExitConfirmOpen(false),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "w-full max-w-sm bg-[#160A2D]/95 backdrop-blur-xl border-t sm:border border-purple-300/25 rounded-t-3xl sm:rounded-3xl p-5 space-y-3",
					onClick: (e) => e.stopPropagation(),
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "text-sm font-extrabold text-white text-center",
							children: "Leave Party Room?"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-purple-200/70 text-center",
							children: "Minimize to keep your live voice active, or end the party room for everyone."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2 pt-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => {
									setIsExitConfirmOpen(false);
									onMinimize();
								},
								className: "w-full h-11 rounded-xl bg-white/10 hover:bg-white/15 text-white text-xs font-bold",
								children: "Minimize Room"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => void handleCleanExit(true),
								"data-testid": "party-confirm-end-btn",
								className: "w-full h-11 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold",
								children: "End Party Room"
							})]
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GiftShopModal, {
				isOpen: isGiftShopOpen,
				onClose: () => setIsGiftShopOpen(false),
				currentUser,
				recipientUser: giftTargetUser || room.host,
				seatedRecipients,
				onSendGift: handleSendRoomGift,
				onOpenWallet
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PartyInboxDrawer, {
				isOpen: isInboxOpen,
				onClose: () => {
					setIsInboxOpen(false);
					setInboxTargetUser(null);
				},
				currentUser,
				conversations: inboxConversations,
				participants,
				initialTargetUser: inboxTargetUser
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PartyYouTubeMusicDrawer, {
				isOpen: isMusicOpen,
				onClose: () => setIsMusicOpen(false),
				roomId,
				actorId: currentUser.id,
				canManage,
				musicState,
				livePositionSec: musicProgress.pos,
				liveDurationSec: musicProgress.dur,
				isLocalMusicMuted,
				localVolumePercent: localMusicVolume,
				autoplayBlocked: musicAutoplayBlocked,
				onToggleLocalMusicMute: () => setIsLocalMusicMuted((m) => !m),
				onChangeLocalVolume: (pct) => {
					setLocalMusicVolume(pct);
					if (pct > 0 && isLocalMusicMuted) setIsLocalMusicMuted(false);
				},
				onUnlockAutoplay: () => ytAudioRef.current?.unlockPlayback(),
				onMusicControl: handleMusicControl,
				onToast: showToast
			}),
			selectedUserModal && (() => {
				const u = selectedUserModal;
				const isSelfModal = u.id === currentUser.id;
				const pRecord = participants.find((p) => p.user.id === u.id);
				const isTargetHost = u.id === room.host.id;
				const isTargetVip = vipUser?.id === u.id;
				const targetGuestSeatIdx = guestSeats.findIndex((s) => s?.id === u.id);
				const isTargetSeated = isTargetVip || targetGuestSeatIdx >= 0;
				const targetMuted = isUserMuted(u.id);
				const targetRoleLabel = isTargetHost ? "HOST" : isTargetVip ? "VIP Speaker" : targetGuestSeatIdx >= 0 ? `Guest Seat #${targetGuestSeatIdx + 1}` : pRecord?.role === "listener" ? "Listener" : "Viewer";
				return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "fixed inset-0 z-50 bg-black/65 backdrop-blur-sm flex items-end sm:items-center justify-center",
					onClick: () => setSelectedUserModal(null),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						"data-testid": "party-user-action-sheet",
						className: "w-full max-w-sm bg-[#160A2D]/95 backdrop-blur-xl border-t sm:border border-purple-300/25 rounded-t-3xl sm:rounded-3xl p-4 space-y-3",
						onClick: (e) => e.stopPropagation(),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2.5 min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: u.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(u.name)}`,
									alt: u.name,
									className: "w-10 h-10 rounded-full object-cover ring-2 ring-purple-300/60 shrink-0"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-1.5 flex-wrap",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
												className: "text-sm font-extrabold text-white truncate",
												children: u.name
											}),
											moderatorIdsSet.has(u.id) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ModBadge, { size: "xs" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StaffRoleTag, {
												userId: u.id,
												badge: u.publicStaffBadge,
												size: "xs"
											})
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-[11px] text-purple-200/75",
										children: [
											targetRoleLabel,
											" · LV.",
											typeof u.level === "number" ? u.level : 1,
											(u.vipLevel || 0) > 0 ? ` · VIP ${u.vipLevel}` : ""
										]
									})]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setSelectedUserModal(null),
								className: "min-h-[36px] min-w-[36px] rounded-xl bg-white/[0.08] flex items-center justify-center",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2 max-h-[65dvh] overflow-y-auto pr-0.5",
							children: [
								!isSelfModal && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid grid-cols-2 gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										"data-testid": "user-modal-follow-btn",
										onClick: () => void handleFollowToggle(u),
										className: `h-10 rounded-xl border text-xs font-bold flex items-center justify-center gap-1.5 transition-colors ${isFollowingTarget(u) ? "bg-emerald-500/20 border-emerald-400/45 text-emerald-200 hover:bg-emerald-500/30" : "bg-[#8B20FF]/30 border-[#C084FC]/50 text-white hover:bg-[#8B20FF]/45"}`,
										children: isFollowingTarget(u) ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserCheck, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Following" })] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserPlus, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Follow" })] })
									}), onSelectUser && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										"data-testid": "user-modal-profile-btn",
										onClick: () => {
											setSelectedUserModal(null);
											onSelectUser(u);
										},
										className: "h-10 rounded-xl bg-white/[0.08] hover:bg-white/[0.14] border border-white/10 text-white text-xs font-bold flex items-center justify-center gap-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "w-3.5 h-3.5 text-purple-200" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Visit Profile" })]
									})]
								}),
								!isSelfModal && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid grid-cols-3 gap-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => {
												setSelectedUserModal(null);
												setGiftTargetUser(u);
												setIsGiftShopOpen(true);
											},
											className: "h-10 rounded-xl bg-gradient-to-r from-[#8B20FF] to-[#FA26A0] text-white text-xs font-bold flex items-center justify-center gap-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gift, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Gift" })]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											"data-testid": "user-modal-inbox-btn",
											onClick: () => {
												setSelectedUserModal(null);
												openInboxForUser(u);
											},
											className: "h-10 rounded-xl bg-purple-500/25 hover:bg-purple-500/40 text-white text-xs font-bold flex items-center justify-center gap-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "DM" })]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => {
												setSelectedUserModal(null);
												handleInsertMention(u.id, u.name);
											},
											className: "h-10 rounded-xl bg-white/[0.08] hover:bg-white/[0.14] text-cyan-200 text-xs font-bold flex items-center justify-center gap-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AtSign, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Tag" })]
										})
									]
								}),
								canManage && !isTargetHost && !isTargetSeated && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid grid-cols-2 gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => {
											setSelectedUserModal(null);
											handleHostInvite(u.id);
										},
										className: "h-10 rounded-xl bg-[#8B20FF]/35 hover:bg-[#8B20FF]/55 border border-purple-300/30 text-white text-xs font-bold flex items-center justify-center gap-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserPlus, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Invite to Seat" })]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => {
											setSelectedUserModal(null);
											handleAssignVip(u.id);
										},
										className: "h-10 rounded-xl bg-amber-400/20 hover:bg-amber-400/35 border border-amber-300/30 text-amber-200 text-xs font-bold flex items-center justify-center gap-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Assign VIP" })]
									})]
								}),
								canModerateUser(u.id) && isTargetSeated && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid grid-cols-2 gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => {
											setSelectedUserModal(null);
											handleHostRemoveSpeaker(u.id);
										},
										className: "h-10 rounded-xl bg-amber-500/20 hover:bg-amber-500/35 border border-amber-400/35 text-amber-100 text-xs font-bold flex items-center justify-center gap-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserMinus, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Remove Seat" })]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => {
											setSelectedUserModal(null);
											handleHostMuteSpeaker(u.id, !targetMuted);
										},
										className: "h-10 rounded-xl bg-white/[0.08] hover:bg-white/[0.14] text-white text-xs font-bold flex items-center justify-center gap-1.5",
										children: [targetMuted ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mic, { className: "w-3.5 h-3.5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MicOff, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: targetMuted ? "Unmute" : "Mute Mic" })]
									})]
								}),
								isHost && u.id !== room.host.id && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => void handleToggleModerator(u),
									className: "w-full h-10 rounded-xl bg-cyan-500/20 hover:bg-cyan-500/35 border border-cyan-400/40 text-cyan-100 text-xs font-bold flex items-center justify-center gap-1.5",
									children: moderatorIdsSet.has(u.id) ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldOff, { className: "w-4 h-4" }), "Remove Permanent Moderator"] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "w-4 h-4" }),
										"Make Permanent Moderator (",
										roomModerators.length,
										"/",
										10,
										")"
									] })
								}),
								canModeratePlatform && (canBanId || canDropBroadcast) && !isSelfModal && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ModeratorActionPanel, {
									targetUser: {
										id: u.id,
										name: u.name,
										displayId: u.displayId
									},
									currentUserId: currentUser.id,
									partyContext: {
										roomId,
										roomTitle: room.title,
										hostId: room.host.id
									},
									canBanId,
									canDropBroadcast,
									onBroadcastTerminated: () => {
										setSelectedUserModal(null);
										onClose();
									},
									onToast: showToast,
									compact: true
								}),
								canModerateUser(u.id) ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid grid-cols-3 gap-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											"data-testid": `user-modal-kick-btn-${u.id}`,
											onClick: () => {
												setSelectedUserModal(null);
												setKickTarget({
													id: u.id,
													name: u.name,
													avatar: u.avatar || "",
													level: u.level,
													vipLevel: u.vipLevel
												});
											},
											className: "h-10 rounded-xl bg-rose-500/25 hover:bg-rose-500/40 border border-rose-400/40 text-rose-100 text-xs font-bold flex items-center justify-center gap-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ban, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Kick" })]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											"data-testid": `user-modal-block-btn-${u.id}`,
											onClick: () => void handleBlockFromRoom(u),
											className: "h-10 rounded-xl bg-red-600/25 hover:bg-red-600/40 border border-red-400/40 text-red-100 text-xs font-bold flex items-center justify-center gap-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserX, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Block" })]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											"data-testid": "user-modal-report-btn",
											onClick: () => {
												setSelectedUserModal(null);
												setReportTarget({
													id: u.id,
													name: u.name,
													avatar: u.avatar || "",
													level: u.level,
													vipLevel: u.vipLevel
												});
											},
											className: "h-10 rounded-xl bg-amber-500/15 hover:bg-amber-500/30 border border-amber-400/35 text-amber-200 text-xs font-bold flex items-center justify-center gap-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flag, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Report" })]
										})
									]
								}) : !isSelfModal ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: `grid ${isVisiblyProtectedStaff(u.id) ? "grid-cols-1" : "grid-cols-2"} gap-2`,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										"data-testid": "user-modal-report-btn",
										onClick: () => {
											setSelectedUserModal(null);
											setReportTarget({
												id: u.id,
												name: u.name,
												avatar: u.avatar || "",
												level: u.level,
												vipLevel: u.vipLevel
											});
										},
										className: "h-10 rounded-xl bg-amber-500/15 hover:bg-amber-500/30 border border-amber-400/35 text-amber-200 text-xs font-bold flex items-center justify-center gap-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flag, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Report" })]
									}), !isVisiblyProtectedStaff(u.id) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										"data-testid": `user-modal-personal-block-btn-${u.id}`,
										onClick: () => void handlePersonalBlockUser(u),
										className: "h-10 rounded-xl bg-red-600/20 hover:bg-red-600/35 border border-red-400/35 text-red-200 text-xs font-bold flex items-center justify-center gap-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserX, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Block" })]
									})]
								}) : null
							]
						})]
					})
				});
			})(),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PartyKickDurationModal, {
				target: kickTarget,
				isSubmitting: isKickSubmitting,
				onClose: () => setKickTarget(null),
				onConfirmKick: (duration) => void handleConfirmKick(duration)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PartyReportUserModal, {
				target: reportTarget,
				isSubmitting: isReportSubmitting,
				onClose: () => setReportTarget(null),
				onSubmitReport: (reason, details) => void handleSubmitReport(reason, details)
			})
		]
	});
};
export { PartyRoomScreen };
