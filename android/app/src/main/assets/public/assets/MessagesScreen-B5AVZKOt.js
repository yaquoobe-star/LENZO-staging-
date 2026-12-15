import { r as __toESM } from "./rolldown-runtime-SbdDWaPq.js";
import { $ as Radio, $n as require_react, An as Check, H as ShieldAlert, It as Image, K as Send, M as Smile, Ot as LoaderCircle, Q as Receipt, S as Trash2, Un as BadgeCheck, V as ShieldCheck, Vn as BellOff, Yn as ArrowLeft, _n as CornerUpLeft, bn as Coins, cn as EllipsisVertical, ct as Pause, d as Users, ht as Mic, it as Phone, j as Sparkles, jn as CheckCheck, k as Star, kn as ChevronDown, l as Video, lt as Paperclip, nn as FileText, nt as Play, p as UserX, q as Search, r as X, rt as Pin, st as PenLine, tt as Plus, vn as Copy, vt as MessageCircle } from "./vendor-icons-BIibHCqH.js";
import { $r as sendChatMessage, A as subscribeActiveAgencies, Gr as buildDirectChatId, Ir as uploadUserImage, Jr as editChatMessage, Jt as blockedRecordToUserProfile, Kr as deleteChatForUser, Qr as searchUsersForChat, Xr as pinChatMessage, Yr as markDirectChatRead, Zr as reactToChatMessage, b as buildWhatsAppUrl, ei as starChatMessage, g as CoinSlipOrderModal, ii as syncPublicProfile, ni as subscribeChatMessages, qr as deleteChatMessage, ri as subscribeUserDirectConversations, ti as subscribeChatClearedAt, z as transferCoinsFromAgency } from "./index-Bmt4YRX6.js";
import { t as require_jsx_runtime } from "./vendor-react-Be9Enso3.js";
// src/components/screens/MessagesScreen.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var QUICK_EMOJIS = [
	"❤️",
	"👍",
	"🔥",
	"😂",
	"😮",
	"😢",
	"🙏"
];
var AGENCY_COIN_CARDS = [
	1e3,
	5e3,
	1e4,
	25e3,
	5e4,
	1e5
];
var MessagesScreen = ({ currentUser, conversations: initialConversations, onNavigate, onSelectUser, onOpenGiftShop, activeChatUser: initialActiveUser, onCloseChat, blockedUsers: persistedBlockedRecords = [], blockedByUserIds = [], onBlockUser, onUnblockUser, embedded = false, onCloseDrawer }) => {
	const [activeTab, setActiveTab] = (0, import_react.useState)("all");
	const [callToast, setCallToast] = (0, import_react.useState)(null);
	const [inboxToast, setInboxToast] = (0, import_react.useState)(null);
	const [conversationsList, setConversationsList] = (0, import_react.useState)(() => initialConversations.map((c) => ({
		...c,
		type: c.type || "direct"
	})));
	const [coinSellerAgencies, setCoinSellerAgencies] = (0, import_react.useState)([]);
	const [showAgencyCoinTray, setShowAgencyCoinTray] = (0, import_react.useState)(true);
	const [customCoinInput, setCustomCoinInput] = (0, import_react.useState)("");
	const [isSendingCoinCard, setIsSendingCoinCard] = (0, import_react.useState)(false);
	const [isSlipModalOpen, setIsSlipModalOpen] = (0, import_react.useState)(false);
	const [isUploadingChatImage, setIsUploadingChatImage] = (0, import_react.useState)(false);
	const [imageLightboxUrl, setImageLightboxUrl] = (0, import_react.useState)(null);
	const chatImageInputRef = (0, import_react.useRef)(null);
	const [showOwnerQuickSend, setShowOwnerQuickSend] = (0, import_react.useState)(false);
	const [ownerSendAmount, setOwnerSendAmount] = (0, import_react.useState)("");
	const [ownerSendPin, setOwnerSendPin] = (0, import_react.useState)("");
	const [ownerSendNote, setOwnerSendNote] = (0, import_react.useState)("");
	const [isOwnerSendingCoins, setIsOwnerSendingCoins] = (0, import_react.useState)(false);
	const [selectedConversation, setSelectedConversation] = (0, import_react.useState)(() => {
		if (initialActiveUser) return {
			id: buildDirectChatId(currentUser.id, initialActiveUser.id),
			user: initialActiveUser,
			lastMessage: "Started conversation",
			timestamp: "Just now",
			unreadCount: 0,
			isOnline: true,
			type: "direct"
		};
		return null;
	});
	(0, import_react.useEffect)(() => {
		if (!initialActiveUser) return;
		const chatId = buildDirectChatId(currentUser.id, initialActiveUser.id);
		setSelectedConversation({
			id: chatId,
			user: initialActiveUser,
			lastMessage: "Direct Inbox",
			timestamp: "Just now",
			unreadCount: 0,
			isOnline: true,
			type: "direct"
		});
		setShowAgencyCoinTray(true);
	}, [initialActiveUser?.id, currentUser.id]);
	const initialConversationsRef = (0, import_react.useRef)(initialConversations);
	initialConversationsRef.current = initialConversations;
	(0, import_react.useEffect)(() => {
		if (!currentUser?.id || currentUser.id === "user_current_01") return;
		syncPublicProfile(currentUser);
		const unsubAgencies = subscribeActiveAgencies("coin_seller", setCoinSellerAgencies);
		const unsubDirectConvs = subscribeUserDirectConversations(currentUser.id, (liveConvs) => {
			setConversationsList((prev) => {
				const groupConvs = prev.filter((c) => c.type === "group");
				const map = /* @__PURE__ */ new Map();
				liveConvs.forEach((c) => map.set(c.id, c));
				initialConversationsRef.current.forEach((c) => {
					const normalizedId = c.type === "group" ? c.id : buildDirectChatId(currentUser.id, c.user.id);
					if (!map.has(normalizedId) && c.type !== "group") map.set(normalizedId, {
						...c,
						id: normalizedId,
						type: "direct"
					});
				});
				return [...Array.from(map.values()), ...groupConvs];
			});
		});
		return () => {
			unsubAgencies();
			unsubDirectConvs();
		};
	}, [currentUser.id]);
	const [searchQuery, setSearchQuery] = (0, import_react.useState)("");
	const searchInputRef = (0, import_react.useRef)(null);
	const [searchedUsers, setSearchedUsers] = (0, import_react.useState)([]);
	const [isSearchingUsers, setIsSearchingUsers] = (0, import_react.useState)(false);
	const [messages, setMessages] = (0, import_react.useState)([]);
	const [activeChatClearedAt, setActiveChatClearedAt] = (0, import_react.useState)(0);
	(0, import_react.useEffect)(() => {
		if (!selectedConversation) {
			setMessages([]);
			setActiveChatClearedAt(0);
			return;
		}
		setActiveChatClearedAt(selectedConversation.clearedAtMillis || 0);
		if (selectedConversation.type !== "group" && currentUser?.id) {
			markDirectChatRead(selectedConversation.id, currentUser.id);
			setConversationsList((prev) => prev.map((c) => c.id === selectedConversation.id && c.unreadCount > 0 ? {
				...c,
				unreadCount: 0
			} : c));
		}
		const unsubscribeMsgs = subscribeChatMessages(selectedConversation.id, (firestoreMsgs) => {
			setMessages(firestoreMsgs);
			if (selectedConversation.type !== "group" && currentUser?.id) {
				const latest = firestoreMsgs[firestoreMsgs.length - 1];
				if (latest && latest.senderId !== currentUser.id) markDirectChatRead(selectedConversation.id, currentUser.id);
			}
		});
		const unsubscribeClearedAt = selectedConversation.type !== "group" && currentUser?.id ? subscribeChatClearedAt(selectedConversation.id, currentUser.id, (clearedAt) => {
			setActiveChatClearedAt(clearedAt);
		}) : () => {};
		return () => {
			unsubscribeMsgs();
			unsubscribeClearedAt();
		};
	}, [selectedConversation?.id, currentUser.id]);
	const [inputText, setInputText] = (0, import_react.useState)("");
	const [replyingTo, setReplyingTo] = (0, import_react.useState)(null);
	const [editingMessageId, setEditingMessageId] = (0, import_react.useState)(null);
	const [isAttachmentOpen, setIsAttachmentOpen] = (0, import_react.useState)(false);
	const [activeMessageActionId, setActiveMessageActionId] = (0, import_react.useState)(null);
	const [deleteConfirmModal, setDeleteConfirmModal] = (0, import_react.useState)(null);
	const [isDeletingMessage, setIsDeletingMessage] = (0, import_react.useState)(false);
	const [deleteChatConfirmModal, setDeleteChatConfirmModal] = (0, import_react.useState)(null);
	const [isDeletingChat, setIsDeletingChat] = (0, import_react.useState)(false);
	const [isRecordingVoice, setIsRecordingVoice] = (0, import_react.useState)(false);
	const [recordingSeconds, setRecordingSeconds] = (0, import_react.useState)(0);
	const recordingTimerRef = (0, import_react.useRef)(null);
	const [playingAudioId, setPlayingAudioId] = (0, import_react.useState)(null);
	const [isCreateGroupOpen, setIsCreateGroupOpen] = (0, import_react.useState)(false);
	const [newGroupName, setNewGroupName] = (0, import_react.useState)("");
	const [newGroupDesc, setNewGroupDesc] = (0, import_react.useState)("");
	const [selectedGroupMembers, setSelectedGroupMembers] = (0, import_react.useState)([]);
	const [messageRequests, setMessageRequests] = (0, import_react.useState)([]);
	const [localBlockedUsers, setLocalBlockedUsers] = (0, import_react.useState)([]);
	const blockedUsers = persistedBlockedRecords.length > 0 || onBlockUser ? persistedBlockedRecords.map(blockedRecordToUserProfile) : localBlockedUsers;
	const blockedUserIdSet = new Set(blockedUsers.map((u) => u.id));
	const blockedByIdSet = new Set(blockedByUserIds);
	const activeDirectUserId = selectedConversation && selectedConversation.type !== "group" ? selectedConversation.user.id : null;
	const isSelectedBlockedByMe = Boolean(activeDirectUserId && blockedUserIdSet.has(activeDirectUserId));
	const isSelectedBlockedMe = Boolean(activeDirectUserId && blockedByIdSet.has(activeDirectUserId));
	const isSelectedChatBlocked = isSelectedBlockedByMe || isSelectedBlockedMe;
	const activeChatAgency = selectedConversation && selectedConversation.type !== "group" ? coinSellerAgencies.find((a) => a.ownerUid === selectedConversation.user.id) || null : null;
	const myOwnedCoinAgency = coinSellerAgencies.find((a) => a.ownerUid === currentUser.id) || null;
	const activeAgencyWaHref = activeChatAgency ? buildWhatsAppUrl(activeChatAgency.whatsappNumber, `Salam ${activeChatAgency.name} (${activeChatAgency.agencyCode})! I am contacting you from Lenzo Party In-App Inbox. My Name: ${currentUser.name} | Lenzo ID: ${currentUser.displayId || currentUser.id.slice(0, 8)}. I want to buy Lenzo Coins.`) : "";
	const messagesEndRef = (0, import_react.useRef)(null);
	const scrollToBottom = () => {
		messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
	};
	const showTransientToast = (text) => {
		if (selectedConversation) {
			setCallToast(text);
			setTimeout(() => setCallToast(null), 2600);
		} else {
			setInboxToast(text);
			setTimeout(() => setInboxToast(null), 2600);
		}
	};
	(0, import_react.useEffect)(() => {
		const trimmed = searchQuery.trim();
		if (!trimmed) {
			setSearchedUsers([]);
			setIsSearchingUsers(false);
			return;
		}
		let cancelled = false;
		setIsSearchingUsers(true);
		const timer = setTimeout(async () => {
			try {
				const seedUsers = [];
				conversationsList.forEach((c) => {
					if (c.type !== "group" && c.user?.id) seedUsers.push(c.user);
				});
				coinSellerAgencies.forEach((a) => {
					if (!a.ownerUid) return;
					seedUsers.push({
						id: a.ownerUid,
						displayId: a.ownerDisplayId || a.agencyCode || `LP${a.ownerUid.slice(0, 6).toUpperCase()}`,
						name: a.name || a.ownerName || "Coin Seller Agency",
						username: `@${String(a.agencyCode || a.ownerUid.slice(0, 6)).toLowerCase()}`,
						avatar: a.ownerAvatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(a.name || "Agency")}&background=8B20FF&color=fff`,
						bio: "",
						level: 10,
						vipLevel: 0,
						isVIP: false,
						coins: 0,
						diamonds: 0,
						followersCount: 0,
						followingCount: 0,
						fansCount: "0",
						likesCount: "0"
					});
				});
				const results = await searchUsersForChat(trimmed, currentUser.id, seedUsers);
				if (cancelled) return;
				const filtered = results.filter((u) => !blockedUserIdSet.has(u.id) && !blockedByIdSet.has(u.id));
				setSearchedUsers(filtered);
			} catch {
				if (!cancelled) setSearchedUsers([]);
			} finally {
				if (!cancelled) setIsSearchingUsers(false);
			}
		}, 220);
		return () => {
			cancelled = true;
			clearTimeout(timer);
		};
	}, [
		searchQuery,
		currentUser.id,
		conversationsList.length,
		coinSellerAgencies.length
	]);
	const handleStartChatWithUser = (targetUser) => {
		if (!targetUser?.id || targetUser.id === currentUser.id) return;
		const chatId = buildDirectChatId(currentUser.id, targetUser.id);
		const convToOpen = conversationsList.find((c) => c.id === chatId) || {
			id: chatId,
			type: "direct",
			user: {
				...targetUser,
				displayId: targetUser.displayId || `LP${targetUser.id.slice(0, 6).toUpperCase()}`
			},
			lastMessage: "Start chatting now",
			timestamp: "Just now",
			unreadCount: 0,
			isOnline: true
		};
		setSearchQuery("");
		setSearchedUsers([]);
		setSelectedConversation(convToOpen);
	};
	(0, import_react.useEffect)(() => {
		if (selectedConversation) scrollToBottom();
	}, [messages, selectedConversation]);
	const handleSendMessage = async (e) => {
		if (e) e.preventDefault();
		if (!inputText.trim() || !selectedConversation) return;
		if (isSelectedChatBlocked) {
			setCallToast(isSelectedBlockedByMe ? "Unblock this user to send messages." : "You cannot send messages to this user.");
			setTimeout(() => setCallToast(null), 2600);
			return;
		}
		if (editingMessageId) {
			await editChatMessage(selectedConversation.id, editingMessageId, inputText.trim());
			setMessages((prev) => prev.map((m) => m.id === editingMessageId ? {
				...m,
				text: inputText.trim(),
				isEdited: true
			} : m));
			setEditingMessageId(null);
			setInputText("");
			return;
		}
		const tempMsgId = `m_${Date.now()}`;
		const newMsg = {
			id: tempMsgId,
			senderId: currentUser.id,
			senderName: currentUser.name,
			senderAvatar: currentUser.avatar,
			senderVip: currentUser.vipLevel,
			text: inputText.trim(),
			timestamp: (/* @__PURE__ */ new Date()).toLocaleTimeString([], {
				hour: "2-digit",
				minute: "2-digit"
			}),
			createdAtMillis: Date.now(),
			status: "sent",
			type: "text",
			replyTo: replyingTo || void 0
		};
		setMessages((prev) => [...prev, newMsg]);
		setInputText("");
		setReplyingTo(null);
		const savedDocId = await sendChatMessage(selectedConversation.id, {
			text: newMsg.text,
			senderId: currentUser.id,
			senderName: currentUser.name,
			senderAvatar: currentUser.avatar,
			senderDisplayId: currentUser.displayId || `LP${currentUser.id.slice(0, 6).toUpperCase()}`,
			senderVip: currentUser.vipLevel,
			recipientId: activeDirectUserId || void 0,
			recipientName: activeChatAgency?.name || selectedConversation.user.name,
			recipientAvatar: activeChatAgency?.ownerAvatar || selectedConversation.user.avatar,
			recipientDisplayId: selectedConversation.user.displayId || `LP${selectedConversation.user.id.slice(0, 6).toUpperCase()}`,
			type: "text",
			replyTo: replyingTo || void 0
		});
		if (savedDocId) setMessages((prev) => prev.map((m) => m.id === tempMsgId ? {
			...m,
			id: savedDocId
		} : m));
		setConversationsList((prev) => {
			if (prev.some((c) => c.id === selectedConversation.id)) return prev.map((c) => c.id === selectedConversation.id ? {
				...c,
				lastMessage: newMsg.text,
				timestamp: "Just now"
			} : c);
			return [{
				...selectedConversation,
				lastMessage: newMsg.text,
				timestamp: "Just now"
			}, ...prev];
		});
	};
	const handleSendCoinRequestCard = async (coinsCount, customNote) => {
		if (!selectedConversation || !activeChatAgency || isSelectedChatBlocked) return;
		const cleanCoins = Math.floor(Number(coinsCount));
		if (!Number.isFinite(cleanCoins) || cleanCoins <= 0) {
			setCallToast("Please enter a valid number of coins.");
			setTimeout(() => setCallToast(null), 2200);
			return;
		}
		const buyerIdLabel = currentUser.displayId || currentUser.id.slice(0, 8);
		const noteText = (customNote || "").trim() || `Salam ${activeChatAgency.name}! Mujhe ${cleanCoins.toLocaleString()} coins chahiye. Please share payment details.`;
		const cardPayload = {
			coins: cleanCoins,
			agencyId: activeChatAgency.id,
			agencyName: activeChatAgency.name,
			agencyCode: activeChatAgency.agencyCode,
			buyerDisplayId: buyerIdLabel,
			note: noteText
		};
		const tempMsg = {
			id: `coin_${Date.now()}`,
			senderId: currentUser.id,
			senderName: currentUser.name,
			senderAvatar: currentUser.avatar,
			senderVip: currentUser.vipLevel,
			text: noteText,
			timestamp: (/* @__PURE__ */ new Date()).toLocaleTimeString([], {
				hour: "2-digit",
				minute: "2-digit"
			}),
			createdAtMillis: Date.now(),
			status: "sent",
			type: "coin_request",
			coinRequest: cardPayload
		};
		setIsSendingCoinCard(true);
		setMessages((prev) => [...prev, tempMsg]);
		await sendChatMessage(selectedConversation.id, {
			text: noteText,
			senderId: currentUser.id,
			senderName: currentUser.name,
			senderAvatar: currentUser.avatar,
			senderDisplayId: buyerIdLabel,
			senderVip: currentUser.vipLevel,
			recipientId: activeChatAgency.ownerUid,
			recipientName: activeChatAgency.name,
			recipientAvatar: activeChatAgency.ownerAvatar || selectedConversation.user.avatar,
			recipientDisplayId: activeChatAgency.ownerDisplayId || activeChatAgency.agencyCode,
			type: "coin_request",
			coinRequest: cardPayload
		});
		setCustomCoinInput("");
		setIsSendingCoinCard(false);
		setCallToast(`Coin request card (${cleanCoins.toLocaleString()} coins) sent to ${activeChatAgency.name}!`);
		setTimeout(() => setCallToast(null), 2600);
	};
	const handleOwnerQuickSendCoins = async (e) => {
		e.preventDefault();
		if (!myOwnedCoinAgency || !selectedConversation || selectedConversation.type === "group") return;
		const buyer = selectedConversation.user;
		if (!buyer?.id || buyer.id === currentUser.id) return;
		const cleanAmount = Math.floor(Number(ownerSendAmount));
		if (!Number.isFinite(cleanAmount) || cleanAmount <= 0) {
			setCallToast("Enter a valid coin amount greater than 0.");
			setTimeout(() => setCallToast(null), 2600);
			return;
		}
		if (!/^\d{4,5}$/.test(ownerSendPin.trim())) {
			setCallToast("Enter your 4 or 5 digit Agency Transfer PIN.");
			setTimeout(() => setCallToast(null), 2600);
			return;
		}
		setIsOwnerSendingCoins(true);
		const res = await transferCoinsFromAgency({
			agencyId: myOwnedCoinAgency.id,
			recipient: {
				uid: buyer.id,
				fullName: buyer.name || "Lenzo User",
				username: buyer.username || "@user",
				displayId: buyer.displayId || buyer.id.slice(0, 8),
				email: buyer.email || "",
				avatar: buyer.avatar || "",
				coins: buyer.coins || 0,
				level: typeof buyer.level === "number" ? buyer.level : 0
			},
			amount: cleanAmount,
			pin: ownerSendPin.trim(),
			note: ownerSendNote.trim() || "In-App Agency Inbox Coin Order"
		});
		setIsOwnerSendingCoins(false);
		if (!res.success) {
			setCallToast(res.error || "Coin transfer failed.");
			setTimeout(() => setCallToast(null), 3200);
			return;
		}
		const confirmText = `✅ ${myOwnedCoinAgency.name} sent ${cleanAmount.toLocaleString()} real Coins to your Gifting Wallet!${ownerSendNote.trim() ? ` Note: ${ownerSendNote.trim()}` : ""}`;
		await sendChatMessage(selectedConversation.id, {
			text: confirmText,
			senderId: currentUser.id,
			senderName: myOwnedCoinAgency.name || currentUser.name,
			senderAvatar: myOwnedCoinAgency.ownerAvatar || currentUser.avatar,
			senderDisplayId: myOwnedCoinAgency.agencyCode || currentUser.displayId || currentUser.id.slice(0, 8),
			recipientId: buyer.id,
			recipientName: buyer.name,
			recipientAvatar: buyer.avatar,
			recipientDisplayId: buyer.displayId || buyer.id.slice(0, 8),
			type: "text"
		});
		setOwnerSendAmount("");
		setOwnerSendPin("");
		setOwnerSendNote("");
		setShowOwnerQuickSend(false);
		setCallToast(`${cleanAmount.toLocaleString()} real Coins credited to ${buyer.name}'s wallet!`);
		setTimeout(() => setCallToast(null), 3200);
	};
	const handleChatImageFileSelected = async (e) => {
		const file = e.target.files?.[0];
		if (!file || !selectedConversation || isSelectedChatBlocked) return;
		if (!file.type.startsWith("image/")) {
			setCallToast("Please select an image file (JPG, PNG, WebP).");
			setTimeout(() => setCallToast(null), 2400);
			return;
		}
		if (file.size > 12582912) {
			setCallToast("Image must be smaller than 12 MB.");
			setTimeout(() => setCallToast(null), 2400);
			return;
		}
		setIsUploadingChatImage(true);
		setIsAttachmentOpen(false);
		try {
			const uploadedUrl = await uploadUserImage(file, "payment_slips");
			const caption = activeChatAgency ? "📷 Payment Slip Screenshot" : "📷 Photo";
			const tempImgId = `img_${Date.now()}`;
			const msg = {
				id: tempImgId,
				senderId: currentUser.id,
				senderName: currentUser.name,
				senderAvatar: currentUser.avatar,
				text: caption,
				timestamp: (/* @__PURE__ */ new Date()).toLocaleTimeString([], {
					hour: "2-digit",
					minute: "2-digit"
				}),
				createdAtMillis: Date.now(),
				status: "sent",
				type: "image",
				mediaUrl: uploadedUrl
			};
			setMessages((prev) => [...prev, msg]);
			const savedImgId = await sendChatMessage(selectedConversation.id, {
				text: caption,
				senderId: currentUser.id,
				senderName: currentUser.name,
				senderAvatar: currentUser.avatar,
				senderDisplayId: currentUser.displayId || `LP${currentUser.id.slice(0, 6).toUpperCase()}`,
				recipientId: activeDirectUserId || void 0,
				recipientName: activeChatAgency?.name || selectedConversation.user.name,
				recipientAvatar: activeChatAgency?.ownerAvatar || selectedConversation.user.avatar,
				recipientDisplayId: selectedConversation.user.displayId || `LP${selectedConversation.user.id.slice(0, 6).toUpperCase()}`,
				type: "image",
				mediaUrl: uploadedUrl
			});
			if (savedImgId) setMessages((prev) => prev.map((m) => m.id === tempImgId ? {
				...m,
				id: savedImgId
			} : m));
		} catch (err) {
			setCallToast(err?.message || "Failed to upload image. Please try again.");
			setTimeout(() => setCallToast(null), 2800);
		} finally {
			setIsUploadingChatImage(false);
			if (chatImageInputRef.current) chatImageInputRef.current.value = "";
		}
	};
	const handleStartVoiceRecord = () => {
		if (isSelectedChatBlocked) return;
		setIsRecordingVoice(true);
		setRecordingSeconds(0);
		recordingTimerRef.current = setInterval(() => {
			setRecordingSeconds((s) => s + 1);
		}, 1e3);
	};
	const handleStopAndSendVoice = async () => {
		if (recordingTimerRef.current) clearInterval(recordingTimerRef.current);
		setIsRecordingVoice(false);
		if (!selectedConversation || isSelectedChatBlocked) return;
		const duration = Math.max(recordingSeconds, 2);
		const waveform = Array.from({ length: 16 }, () => Math.floor(Math.random() * 65) + 35);
		const tempVoiceId = `v_${Date.now()}`;
		const voiceMsg = {
			id: tempVoiceId,
			senderId: currentUser.id,
			senderName: currentUser.name,
			senderAvatar: currentUser.avatar,
			text: "Voice note",
			timestamp: (/* @__PURE__ */ new Date()).toLocaleTimeString([], {
				hour: "2-digit",
				minute: "2-digit"
			}),
			createdAtMillis: Date.now(),
			status: "sent",
			type: "voice",
			voiceDuration: duration,
			voiceWaveform: waveform
		};
		setMessages((prev) => [...prev, voiceMsg]);
		const savedVoiceId = await sendChatMessage(selectedConversation.id, {
			text: "🎤 Voice message",
			senderId: currentUser.id,
			senderName: currentUser.name,
			senderAvatar: currentUser.avatar,
			senderDisplayId: currentUser.displayId || `LP${currentUser.id.slice(0, 6).toUpperCase()}`,
			recipientId: activeDirectUserId || void 0,
			recipientName: activeChatAgency?.name || selectedConversation.user.name,
			recipientAvatar: activeChatAgency?.ownerAvatar || selectedConversation.user.avatar,
			recipientDisplayId: selectedConversation.user.displayId || `LP${selectedConversation.user.id.slice(0, 6).toUpperCase()}`,
			type: "voice",
			voiceDuration: duration,
			voiceWaveform: waveform
		});
		if (savedVoiceId) setMessages((prev) => prev.map((m) => m.id === tempVoiceId ? {
			...m,
			id: savedVoiceId
		} : m));
	};
	const handleCancelVoiceRecord = () => {
		if (recordingTimerRef.current) clearInterval(recordingTimerRef.current);
		setIsRecordingVoice(false);
		setRecordingSeconds(0);
	};
	const handleSendMedia = async (type) => {
		if (!selectedConversation || isSelectedChatBlocked) return;
		setIsAttachmentOpen(false);
		let mediaUrl = "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=600&auto=format&fit=crop&q=80";
		let text = "📷 Photo";
		if (type === "room_invite") {
			const tempInvId = `inv_${Date.now()}`;
			const inviteMsg = {
				id: tempInvId,
				senderId: currentUser.id,
				senderName: currentUser.name,
				senderAvatar: currentUser.avatar,
				text: "Join my party room!",
				timestamp: (/* @__PURE__ */ new Date()).toLocaleTimeString([], {
					hour: "2-digit",
					minute: "2-digit"
				}),
				createdAtMillis: Date.now(),
				status: "sent",
				type: "room_invite",
				roomInvite: {
					roomId: `room_${currentUser.id}`,
					title: `${currentUser.name}'s Party Room`,
					category: "Party",
					hostName: currentUser.name,
					hostAvatar: currentUser.avatar
				}
			};
			setMessages((prev) => [...prev, inviteMsg]);
			const savedInvId = await sendChatMessage(selectedConversation.id, {
				text: "🎉 Party Room Invitation",
				senderId: currentUser.id,
				senderName: currentUser.name,
				senderAvatar: currentUser.avatar,
				senderDisplayId: currentUser.displayId || `LP${currentUser.id.slice(0, 6).toUpperCase()}`,
				recipientId: activeDirectUserId || void 0,
				recipientName: activeChatAgency?.name || selectedConversation.user.name,
				recipientAvatar: activeChatAgency?.ownerAvatar || selectedConversation.user.avatar,
				recipientDisplayId: selectedConversation.user.displayId || `LP${selectedConversation.user.id.slice(0, 6).toUpperCase()}`,
				type: "room_invite",
				roomInvite: inviteMsg.roomInvite
			});
			if (savedInvId) setMessages((prev) => prev.map((m) => m.id === tempInvId ? {
				...m,
				id: savedInvId
			} : m));
			return;
		}
		const tempMediaId = `m_${Date.now()}`;
		const msg = {
			id: tempMediaId,
			senderId: currentUser.id,
			senderName: currentUser.name,
			senderAvatar: currentUser.avatar,
			text,
			timestamp: (/* @__PURE__ */ new Date()).toLocaleTimeString([], {
				hour: "2-digit",
				minute: "2-digit"
			}),
			createdAtMillis: Date.now(),
			status: "sent",
			type,
			mediaUrl
		};
		setMessages((prev) => [...prev, msg]);
		const savedMediaId = await sendChatMessage(selectedConversation.id, {
			text,
			senderId: currentUser.id,
			senderName: currentUser.name,
			senderAvatar: currentUser.avatar,
			senderDisplayId: currentUser.displayId || `LP${currentUser.id.slice(0, 6).toUpperCase()}`,
			recipientId: activeDirectUserId || void 0,
			recipientName: activeChatAgency?.name || selectedConversation.user.name,
			recipientAvatar: activeChatAgency?.ownerAvatar || selectedConversation.user.avatar,
			recipientDisplayId: selectedConversation.user.displayId || `LP${selectedConversation.user.id.slice(0, 6).toUpperCase()}`,
			type,
			mediaUrl
		});
		if (savedMediaId) setMessages((prev) => prev.map((m) => m.id === tempMediaId ? {
			...m,
			id: savedMediaId
		} : m));
	};
	const handleReactToMessage = async (msgId, emoji) => {
		if (!selectedConversation) return;
		setActiveMessageActionId(null);
		setMessages((prev) => prev.map((m) => {
			if (m.id !== msgId) return m;
			let reactions = m.reactions ? [...m.reactions] : [];
			const existingIdx = reactions.findIndex((r) => r.userId === currentUser.id);
			if (existingIdx >= 0) {
				if (reactions[existingIdx].emoji === emoji) reactions.splice(existingIdx, 1);
				else reactions[existingIdx] = {
					emoji,
					userId: currentUser.id,
					userName: currentUser.name
				};
			} else reactions.push({
				emoji,
				userId: currentUser.id,
				userName: currentUser.name
			});
			return {
				...m,
				reactions
			};
		}));
		await reactToChatMessage(selectedConversation.id, msgId, emoji, currentUser.id, currentUser.name);
	};
	const handleDeleteMessage = async (mode) => {
		if (!selectedConversation || !deleteConfirmModal || isDeletingMessage) return;
		const msgId = deleteConfirmModal.id;
		const chatId = selectedConversation.id;
		setIsDeletingMessage(true);
		if (mode === "for_everyone") setMessages((prev) => prev.map((m) => m.id === msgId ? {
			...m,
			text: "🚫 This message was deleted",
			type: "text",
			deletedForEveryone: true,
			isPinned: false,
			mediaUrl: void 0,
			voiceWaveform: void 0,
			voiceDuration: void 0,
			coinRequest: void 0,
			roomInvite: void 0
		} : m));
		else setMessages((prev) => prev.map((m) => m.id === msgId ? {
			...m,
			deletedForUsers: [...m.deletedForUsers || [], currentUser.id]
		} : m));
		const res = await deleteChatMessage(chatId, msgId, mode, currentUser.id);
		setIsDeletingMessage(false);
		setDeleteConfirmModal(null);
		if (res.success) {
			if (mode === "for_everyone") setConversationsList((prev) => prev.map((c) => c.id === chatId ? {
				...c,
				lastMessage: "🚫 This message was deleted"
			} : c));
			showTransientToast(mode === "for_everyone" ? "Message deleted for everyone" : "Message deleted for you");
		} else showTransientToast(res.error || "Could not delete message. Please try again.");
	};
	const handleConfirmDeleteChat = async () => {
		if (!deleteChatConfirmModal || isDeletingChat) return;
		const targetConv = deleteChatConfirmModal;
		setIsDeletingChat(true);
		if (targetConv.type === "group") {
			setConversationsList((prev) => prev.filter((c) => c.id !== targetConv.id));
			if (selectedConversation?.id === targetConv.id) {
				setSelectedConversation(null);
				setMessages([]);
				if (onCloseChat) onCloseChat();
			}
			setIsDeletingChat(false);
			setDeleteChatConfirmModal(null);
			setInboxToast("Group chat deleted");
			setTimeout(() => setInboxToast(null), 2600);
			return;
		}
		const res = await deleteChatForUser(targetConv.id, currentUser.id, targetConv.user?.id);
		setIsDeletingChat(false);
		setDeleteChatConfirmModal(null);
		if (res.success) {
			setConversationsList((prev) => prev.filter((c) => c.id !== targetConv.id));
			if (selectedConversation?.id === targetConv.id) {
				setActiveChatClearedAt(res.clearedAtMillis);
				setSelectedConversation(null);
				setMessages([]);
				if (onCloseChat) onCloseChat();
			}
			setInboxToast(`Chat with ${targetConv.user.name} deleted`);
			setTimeout(() => setInboxToast(null), 2600);
		} else showTransientToast(res.error || "Could not delete chat. Please try again.");
	};
	const handleTogglePin = async (msg) => {
		if (!selectedConversation) return;
		const nextPinned = !msg.isPinned;
		setMessages((prev) => prev.map((m) => m.id === msg.id ? {
			...m,
			isPinned: nextPinned
		} : m));
		setActiveMessageActionId(null);
		await pinChatMessage(selectedConversation.id, msg.id, nextPinned);
	};
	const handleToggleStar = async (msg) => {
		if (!selectedConversation) return;
		const nextStarred = !msg.isStarred;
		setMessages((prev) => prev.map((m) => m.id === msg.id ? {
			...m,
			isStarred: nextStarred
		} : m));
		setActiveMessageActionId(null);
		await starChatMessage(selectedConversation.id, msg.id, nextStarred);
	};
	const handleCopyText = (text) => {
		navigator.clipboard?.writeText(text);
		setActiveMessageActionId(null);
	};
	const handleAcceptRequest = (req) => {
		setMessageRequests((prev) => prev.filter((r) => r.id !== req.id));
		setConversationsList((prev) => [{
			...req,
			isRequest: false
		}, ...prev]);
		setSelectedConversation({
			...req,
			isRequest: false
		});
	};
	const handleDeleteRequest = (reqId) => {
		setMessageRequests((prev) => prev.filter((r) => r.id !== reqId));
	};
	const handleBlockFromRequest = async (req) => {
		setMessageRequests((prev) => prev.filter((r) => r.id !== req.id));
		if (onBlockUser) await onBlockUser(req.user);
		else setLocalBlockedUsers((prev) => prev.some((u) => u.id === req.user.id) ? prev : [...prev, req.user]);
	};
	const handleUnblockUser = async (userId, userName) => {
		if (onUnblockUser) await onUnblockUser(userId, userName);
		else setLocalBlockedUsers((prev) => prev.filter((u) => u.id !== userId));
	};
	const handleCreateGroup = () => {
		if (!newGroupName.trim()) return;
		const newGroup = {
			id: `grp_${Date.now()}`,
			name: newGroupName.trim(),
			avatar: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=200&auto=format&fit=crop&q=80",
			description: newGroupDesc.trim() || "New party group chat",
			creatorId: currentUser.id,
			adminIds: [currentUser.id],
			moderatorIds: [],
			memberIds: [currentUser.id, ...selectedGroupMembers],
			membersCount: selectedGroupMembers.length + 1,
			privacy: "public",
			onlyAdminsCanMessage: false,
			createdAt: (/* @__PURE__ */ new Date()).toISOString(),
			updatedAt: (/* @__PURE__ */ new Date()).toISOString()
		};
		const newConv = {
			id: `conv_${newGroup.id}`,
			type: "group",
			group: newGroup,
			user: currentUser,
			lastMessage: "Group created",
			timestamp: "Just now",
			unreadCount: 0,
			isOnline: true
		};
		setConversationsList([newConv, ...conversationsList]);
		setIsCreateGroupOpen(false);
		setNewGroupName("");
		setNewGroupDesc("");
		setSelectedGroupMembers([]);
		setSelectedConversation(newConv);
	};
	const getFilteredConversations = () => {
		return conversationsList.filter((conv) => {
			if (conv.type !== "group") {
				const uid = conv.user?.id;
				if (uid && (blockedUserIdSet.has(uid) || blockedByIdSet.has(uid))) return false;
			}
			const qLower = searchQuery.trim().toLowerCase();
			const qHandle = qLower.replace(/^@/, "");
			if (!(!qLower || (conv.type === "group" ? (conv.group?.name || "").toLowerCase().includes(qLower) : (conv.user.name || "").toLowerCase().includes(qLower) || (conv.user.displayId || "").toLowerCase().includes(qLower) || (conv.user.username || "").toLowerCase().replace(/^@/, "").includes(qHandle) || (conv.user.id || "").toLowerCase().includes(qLower)))) return false;
			if (activeTab === "all") return !conv.isArchived;
			if (activeTab === "personal") return conv.type !== "group" && !conv.isArchived;
			if (activeTab === "groups") return conv.type === "group" && !conv.isArchived;
			if (activeTab === "archived") return !!conv.isArchived;
			return true;
		});
	};
	const visibleMessages = messages.filter((m) => {
		if (m.deletedForUsers?.includes(currentUser.id)) return false;
		if (activeChatClearedAt > 0 && (m.createdAtMillis || 0) <= activeChatClearedAt) return false;
		return true;
	});
	const pinnedMessage = visibleMessages.find((m) => m.isPinned && !m.deletedForEveryone);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: embedded ? "w-full h-full bg-[#080511] text-white flex flex-col overflow-hidden" : "w-full min-h-dvh-screen bg-[#080511] text-white pb-24 md:pb-8 flex flex-col",
		children: [
			!selectedConversation ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: `sticky top-0 z-30 bg-[#0c0718]/95 backdrop-blur-xl border-b border-white/[0.08] px-4 ${embedded ? "pt-3 pb-2.5" : "safe-pt-3 pb-3"}`,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "max-w-3xl mx-auto space-y-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => embedded && onCloseDrawer ? onCloseDrawer() : onNavigate("home"),
									className: "w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors",
									"aria-label": embedded ? "Close Inbox" : "Back",
									children: embedded ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-5 h-5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "w-5 h-5" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
									className: "text-lg sm:text-xl font-black bg-gradient-to-r from-white via-purple-200 to-[#F328D5] bg-clip-text text-transparent flex items-center gap-2",
									children: embedded ? "Party Inbox" : "Chats & Inbox"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[11px] text-[#A59AB8]",
									children: embedded ? "Reply while staying live in Party Room" : "Instant WhatsApp-style real-time messaging"
								})] })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => {
										searchInputRef.current?.focus();
										searchInputRef.current?.scrollIntoView({
											behavior: "smooth",
											block: "center"
										});
									},
									"aria-label": "Search user by name or ID",
									title: "Search user by name or ID",
									className: "w-9 h-9 rounded-xl bg-white/10 hover:bg-white/20 border border-white/10 flex items-center justify-center text-white active:scale-95 transition-all",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "w-4 h-4 text-[#F328D5]" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									onClick: () => setIsCreateGroupOpen(true),
									className: "flex items-center gap-1.5 px-3 py-2 rounded-xl bg-gradient-to-r from-[#8B20FF] to-[#F328D5] text-white text-xs font-bold shadow-[0_4px_12px_rgba(243,40,213,0.35)] active:scale-95 transition-all",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "New Group" })]
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => searchInputRef.current?.focus(),
									"aria-label": "Focus chat search",
									className: "absolute left-3 top-1/2 -translate-y-1/2 p-1 text-[#A59AB8] hover:text-[#F328D5] transition-colors",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "w-4 h-4" })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									ref: searchInputRef,
									type: "text",
									value: searchQuery,
									onChange: (e) => setSearchQuery(e.target.value),
									placeholder: "Search user by name, @username, or ID to message...",
									className: "w-full bg-[#140b25] border border-white/15 rounded-2xl pl-10 pr-10 py-2.5 text-xs text-white placeholder-[#8e82a3] focus:outline-none focus:border-[#F328D5] transition-colors"
								}),
								searchQuery && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setSearchQuery(""),
									"aria-label": "Clear search",
									className: "absolute right-3 top-1/2 -translate-y-1/2 p-1 text-gray-400 hover:text-white",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
								})
							]
						}),
						inboxToast && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "px-3.5 py-2 rounded-xl bg-[#8B20FF]/25 border border-[#F328D5]/35 text-[11px] font-bold text-white text-center",
							children: inboxToast
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex items-center gap-1.5 overflow-x-auto no-scrollbar pt-1",
							children: [
								{
									id: "all",
									label: "All Chats",
									count: conversationsList.filter((c) => !c.isArchived).length
								},
								{
									id: "personal",
									label: "Personal",
									count: conversationsList.filter((c) => c.type !== "group" && !c.isArchived).length
								},
								{
									id: "groups",
									label: "Groups",
									count: conversationsList.filter((c) => c.type === "group" && !c.isArchived).length
								},
								{
									id: "requests",
									label: "Requests",
									count: messageRequests.length,
									isAlert: messageRequests.length > 0
								},
								{
									id: "archived",
									label: "Archived",
									count: conversationsList.filter((c) => c.isArchived).length
								},
								{
									id: "blocked",
									label: "Blocked",
									count: blockedUsers.length
								}
							].map((tab) => {
								const isSelected = activeTab === tab.id;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									onClick: () => setActiveTab(tab.id),
									className: `flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${isSelected ? "bg-gradient-to-r from-[#8B20FF] to-[#F328D5] text-white shadow-[0_4px_12px_rgba(243,40,213,0.4)]" : "bg-[#150d24] text-[#A59AB8] hover:text-white hover:bg-[#1f1336] border border-white/[0.06]"}`,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: tab.label }), tab.count > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: `px-1.5 py-0.2 rounded-full text-[9px] font-black ${tab.isAlert ? "bg-[#F328D5] text-white animate-pulse" : isSelected ? "bg-white/20 text-white" : "bg-white/10 text-[#A59AB8]"}`,
										children: tab.count
									})]
								}, tab.id);
							})
						})
					]
				})
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: embedded ? selectedConversation ? "flex-1 min-h-0 w-full p-2 flex flex-col overflow-hidden" : "flex-1 min-h-0 w-full px-3 py-2.5 overflow-y-auto" : "flex-1 max-w-3xl mx-auto w-full px-3.5 sm:px-4 py-3",
				children: selectedConversation ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: embedded ? "flex flex-col flex-1 min-h-0 h-full bg-[#120a22] rounded-2xl border border-white/10 overflow-hidden shadow-2xl relative" : "flex flex-col h-[calc(100dvh-96px-var(--safe-bottom))] sm:h-[85vh] bg-[#120a22] rounded-3xl border border-white/10 overflow-hidden shadow-2xl relative safe-pt-2 sm:pt-0",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-3 sm:p-3.5 bg-[#1b1031] border-b border-white/[0.08] flex items-center justify-between gap-2 z-20",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2 sm:gap-3 flex-1 min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									onClick: () => {
										setSelectedConversation(null);
										if (onCloseChat) onCloseChat();
									},
									className: "w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors shrink-0",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "w-4 h-4" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									onClick: () => {
										if (selectedConversation.type !== "group") onSelectUser(selectedConversation.user);
									},
									className: "flex items-center gap-2 cursor-pointer group min-w-0 flex-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "relative shrink-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
											src: selectedConversation.type === "group" ? selectedConversation.group?.avatar : selectedConversation.user.avatar,
											alt: selectedConversation.type === "group" ? selectedConversation.group?.name : selectedConversation.user.name,
											className: "w-9 h-9 sm:w-10 sm:h-10 rounded-full object-cover border border-[#F328D5]/50"
										}), selectedConversation.type !== "group" && selectedConversation.isOnline && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute bottom-0 right-0 w-3 h-3 rounded-full bg-emerald-500 border-2 border-[#120a22]" })]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0 flex-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
											className: "text-sm font-bold text-white group-hover:text-[#F328D5] transition-colors truncate flex items-center gap-1.5",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "truncate",
													children: selectedConversation.type === "group" ? selectedConversation.group?.name : activeChatAgency?.name || selectedConversation.user.name
												}),
												activeChatAgency && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BadgeCheck, { className: "w-4 h-4 text-emerald-400 shrink-0" }),
												!activeChatAgency && selectedConversation.user.isVIP && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-[10px] text-amber-400 font-extrabold shrink-0",
													children: "👑"
												})
											]
										}), activeChatAgency ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-1.5 flex-wrap mt-0.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "px-1.5 py-0.5 rounded bg-amber-500/20 border border-amber-400/40 text-[#FFC84A] text-[9px] font-black uppercase",
												children: "Official Coin Seller"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[10px] font-mono text-emerald-300 font-bold",
												children: activeChatAgency.agencyCode
											})]
										}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[10px] text-[#A59AB8] truncate flex items-center gap-1.5",
											children: selectedConversation.type === "group" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [selectedConversation.group?.membersCount || 10, " members"] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "font-mono text-[#FFC84A] font-semibold",
													children: ["ID: ", selectedConversation.user.displayId || `LP${selectedConversation.user.id.slice(0, 6).toUpperCase()}`]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "•" }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: selectedConversation.isOnline ? "Online" : "Offline" })
											] })
										})]
									})]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-1 sm:gap-1.5 shrink-0",
								children: [
									activeChatAgency && activeAgencyWaHref && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
										href: activeAgencyWaHref,
										target: "_blank",
										rel: "noopener noreferrer",
										className: "px-2.5 py-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-[#051B0E] text-[11px] font-black flex items-center gap-1 shadow-md transition-all",
										title: "Contact Agency on WhatsApp",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "w-3.5 h-3.5 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "hidden xs:inline",
											children: "WhatsApp"
										})]
									}),
									!isSelectedChatBlocked && !activeChatAgency && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											onClick: () => onOpenGiftShop(selectedConversation.user),
											className: "p-2 rounded-xl bg-gradient-to-r from-[#F328D5]/20 to-[#8B20FF]/20 text-[#F328D5] hover:bg-[#F328D5]/30 transition-colors",
											title: "Send Gift",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-4 h-4" })
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											onClick: () => {
												setCallToast("Audio call request sent.");
												setTimeout(() => setCallToast(null), 2500);
											},
											className: "p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors",
											title: "Audio Call",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { className: "w-4 h-4" })
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											onClick: () => {
												setCallToast("Video call request sent.");
												setTimeout(() => setCallToast(null), 2500);
											},
											className: "p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors",
											title: "Video Call",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Video, { className: "w-4 h-4" })
										})
									] }),
									selectedConversation.type !== "group" && selectedConversation.user.id !== currentUser.id && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										onClick: async () => {
											if (isSelectedBlockedByMe) {
												await handleUnblockUser(selectedConversation.user.id, selectedConversation.user.name);
												setCallToast(`Unblocked ${selectedConversation.user.name}`);
											} else if (onBlockUser) {
												await onBlockUser(selectedConversation.user);
												setCallToast(`Blocked ${selectedConversation.user.name}`);
											} else {
												setLocalBlockedUsers((prev) => prev.some((u) => u.id === selectedConversation.user.id) ? prev : [...prev, selectedConversation.user]);
												setCallToast(`Blocked ${selectedConversation.user.name}`);
											}
											setTimeout(() => setCallToast(null), 2500);
										},
										className: `p-2 rounded-xl transition-colors ${isSelectedBlockedByMe ? "bg-emerald-500/20 text-emerald-300 hover:bg-emerald-500/30" : "bg-rose-500/15 text-rose-300 hover:bg-rose-500/25"}`,
										title: isSelectedBlockedByMe ? "Unblock User" : "Block User",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserX, { className: "w-4 h-4" })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setDeleteChatConfirmModal(selectedConversation),
										className: "p-2 rounded-xl bg-rose-500/15 text-rose-300 hover:bg-rose-500/25 transition-colors",
										title: "Delete Chat",
										"aria-label": "Delete Chat",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-4 h-4" })
									})
								]
							})]
						}),
						callToast && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "px-4 py-1.5 bg-[#8B20FF]/25 border-b border-[#F328D5]/30 text-[11px] font-bold text-white text-center",
							children: callToast
						}),
						pinnedMessage && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "px-4 py-2 bg-[#251542] border-b border-purple-500/20 flex items-center justify-between text-xs text-purple-200",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2 truncate",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pin, { className: "w-3.5 h-3.5 text-[#F328D5] shrink-0" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-bold text-[#F328D5]",
										children: "Pinned:"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "truncate",
										children: pinnedMessage.text
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: () => handleTogglePin(pinnedMessage),
								className: "text-[10px] text-gray-400 hover:text-white shrink-0 ml-2",
								children: "Unpin"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							onClick: () => {
								if (activeMessageActionId) setActiveMessageActionId(null);
							},
							className: "flex-1 overflow-y-auto p-4 space-y-3.5 bg-gradient-to-b from-[#100720] via-[#120a22] to-[#0c0617]",
							children: [
								visibleMessages.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "h-full flex flex-col items-center justify-center text-center py-12 text-[#8e82a3]",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "w-10 h-10 opacity-35 mb-2 text-[#F328D5]" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs font-bold text-white/80",
											children: "No messages yet"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[11px] mt-1",
											children: "Send a message to start chatting!"
										})
									]
								}),
								visibleMessages.map((msg) => {
									const isMe = msg.senderId === currentUser.id;
									const isDeleted = Boolean(msg.deletedForEveryone);
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: `flex flex-col group ${isMe ? "items-end" : "items-start"}`,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: `relative max-w-[85%] sm:max-w-[75%] flex items-start gap-1.5 ${isMe ? "flex-row-reverse" : "flex-row"}`,
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													onClick: (e) => {
														e.stopPropagation();
														if (msg.type === "text" || isDeleted) setActiveMessageActionId(activeMessageActionId === msg.id ? null : msg.id);
													},
													className: `rounded-2xl p-3 shadow-md cursor-pointer ${isMe ? "bg-gradient-to-tr from-[#6918c7] to-[#b3149d] text-white rounded-br-xs" : "bg-[#1e1335] border border-white/10 text-white rounded-bl-xs"}`,
													children: [
														selectedConversation.type === "group" && !isMe && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
															className: "text-[10px] font-black text-[#F328D5] mb-1",
															children: msg.senderName
														}),
														!isDeleted && msg.replyTo && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "mb-2 p-2 rounded-xl bg-black/30 border-l-2 border-[#F328D5] text-[11px]",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
																className: "font-bold text-[#F328D5]",
																children: msg.replyTo.senderName
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
																className: "text-[#d8cfeb] truncate",
																children: msg.replyTo.text
															})]
														}),
														isDeleted ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
															className: "text-xs md:text-sm leading-relaxed italic text-white/55",
															children: "🚫 This message was deleted"
														}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
															msg.type === "voice" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																className: "flex items-center gap-3 py-1 min-w-[200px]",
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
																	onClick: () => setPlayingAudioId(playingAudioId === msg.id ? null : msg.id),
																	className: "w-8 h-8 rounded-full bg-white text-[#6918c7] flex items-center justify-center hover:scale-105 transition-transform",
																	children: playingAudioId === msg.id ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pause, { className: "w-4 h-4 fill-current" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "w-4 h-4 fill-current ml-0.5" })
																}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																	className: "flex-1 space-y-1",
																	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
																		className: "flex items-center gap-1 h-6",
																		children: (msg.voiceWaveform || [
																			40,
																			70,
																			90,
																			60,
																			80,
																			50,
																			95,
																			70,
																			45,
																			80
																		]).map((h, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																			style: { height: `${h}%` },
																			className: `w-1 rounded-full transition-all ${playingAudioId === msg.id ? "bg-amber-300 animate-pulse" : "bg-white/60"}`
																		}, i))
																	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																		className: "text-[9px] text-white/70",
																		children: ["0:", msg.voiceDuration || 12]
																	})]
																})]
															}),
															msg.type === "image" && msg.mediaUrl && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																className: "rounded-xl overflow-hidden mb-1.5",
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
																	src: msg.mediaUrl,
																	alt: msg.text || "attachment",
																	onClick: () => setImageLightboxUrl(msg.mediaUrl || null),
																	className: "w-full max-h-60 object-cover rounded-xl cursor-pointer hover:opacity-95 transition-opacity"
																}), msg.text && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
																	className: "text-[11px] text-white/85 mt-1",
																	children: msg.text
																})]
															}),
															msg.type === "coin_request" && msg.coinRequest && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																className: "p-3 rounded-2xl bg-gradient-to-br from-[#2B1749] via-[#1B0D33] to-[#2F1538] border border-amber-400/55 space-y-2 min-w-[215px]",
																children: [
																	/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																		className: "flex items-center justify-between gap-2",
																		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																			className: "inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-amber-500/25 border border-amber-400/45 text-[#FFC84A] text-[9px] font-black uppercase tracking-wider",
																			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Coins, { className: "w-3 h-3" }), "Coin Request Card"]
																		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																			className: "text-[10px] font-mono font-bold text-emerald-300",
																			children: msg.coinRequest.agencyCode
																		})]
																	}),
																	/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																		className: "py-1",
																		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																			className: "text-xl font-black font-mono text-[#FFC84A] tabular-nums leading-none",
																			children: [Number(msg.coinRequest.coins || 0).toLocaleString(), " Coins"]
																		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
																			className: "text-[10px] text-[#D8CEE8] mt-1 font-mono",
																			children: ["Buyer ID: ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
																				className: "text-white",
																				children: msg.coinRequest.buyerDisplayId
																			})]
																		})]
																	}),
																	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
																		className: "text-[11px] text-white/90 leading-snug",
																		children: msg.coinRequest.note || msg.text
																	}),
																	activeChatAgency && isMe && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
																		type: "button",
																		onClick: () => setIsSlipModalOpen(true),
																		className: "w-full py-1.5 px-2.5 rounded-xl bg-gradient-to-r from-[#FFC84A] to-[#F59E0B] text-[#090611] text-[11px] font-black flex items-center justify-center gap-1.5 shadow active:scale-95 transition-transform",
																		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Receipt, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Send Payment Slip" })]
																	}),
																	myOwnedCoinAgency && !isMe && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
																		type: "button",
																		onClick: () => {
																			setOwnerSendAmount(String(msg.coinRequest?.coins || ""));
																			setShowOwnerQuickSend(true);
																		},
																		className: "w-full py-2 px-2.5 rounded-xl bg-emerald-500 text-black text-[11px] font-black flex items-center justify-center gap-1.5 shadow active:scale-95 transition-transform",
																		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
																			"Send ",
																			Number(msg.coinRequest.coins || 0).toLocaleString(),
																			" Coins Now"
																		] })]
																	})
																]
															}),
															msg.type === "room_invite" && msg.roomInvite && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																className: "p-3 rounded-2xl bg-black/40 border border-purple-500/40 space-y-2.5",
																children: [
																	/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																		className: "flex items-center gap-2",
																		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Radio, { className: "w-4 h-4 text-[#F328D5] animate-pulse" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																			className: "text-[10px] font-extrabold uppercase text-[#F328D5] tracking-wide",
																			children: "Party Room Invitation"
																		})]
																	}),
																	/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																		className: "flex items-center gap-2.5",
																		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
																			src: msg.roomInvite.hostAvatar,
																			alt: msg.roomInvite.hostName,
																			className: "w-8 h-8 rounded-full border border-white/20"
																		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																			className: "min-w-0",
																			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
																				className: "text-xs font-bold text-white truncate",
																				children: msg.roomInvite.title
																			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
																				className: "text-[10px] text-gray-300",
																				children: ["Host: ", msg.roomInvite.hostName]
																			})]
																		})]
																	}),
																	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
																		onClick: () => onNavigate("rooms"),
																		className: "w-full py-1.5 rounded-xl bg-gradient-to-r from-[#8B20FF] to-[#F328D5] text-white text-xs font-bold shadow-md hover:opacity-90 active:scale-95 transition-all",
																		children: "Join Stage"
																	})
																]
															}),
															msg.type === "text" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
																className: "text-xs md:text-sm leading-relaxed text-white",
																children: msg.text
															})
														] }),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "flex items-center justify-end gap-1 mt-1 text-[9px] text-white/70",
															children: [
																msg.isStarred && !isDeleted && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, { className: "w-2.5 h-2.5 text-amber-300 fill-amber-300" }),
																msg.isEdited && !isDeleted && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																	className: "text-[8px] italic",
																	children: "edited"
																}),
																/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: msg.timestamp }),
																isMe && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																	className: "ml-0.5",
																	children: msg.status === "read" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CheckCheck, { className: "w-3 h-3 text-cyan-300 stroke-[2.5]" }) : msg.status === "delivered" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CheckCheck, { className: "w-3 h-3 text-white/70" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-3 h-3 text-white/60" })
																})
															]
														})
													]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													onClick: (e) => {
														e.stopPropagation();
														setActiveMessageActionId(activeMessageActionId === msg.id ? null : msg.id);
													},
													"aria-label": "Message actions",
													className: "mt-1 w-7 h-7 rounded-full bg-white/[0.06] hover:bg-white/15 flex items-center justify-center text-[#A59AB8] hover:text-white shrink-0 transition-colors",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EllipsisVertical, { className: "w-3.5 h-3.5" })
												}),
												activeMessageActionId === msg.id && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													onClick: (e) => e.stopPropagation(),
													className: `absolute top-9 ${isMe ? "right-0" : "left-0"} z-30 w-48 rounded-2xl bg-[#1d1033] border border-white/15 p-1.5 shadow-2xl space-y-1 animate-in fade-in`,
													children: [!isDeleted && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
															className: "flex items-center justify-between px-2 py-1 border-b border-white/10",
															children: QUICK_EMOJIS.map((em) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
																type: "button",
																onClick: () => handleReactToMessage(msg.id, em),
																className: "hover:scale-125 transition-transform text-sm",
																children: em
															}, em))
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
															type: "button",
															onClick: () => {
																setReplyingTo({
																	id: msg.id,
																	senderName: msg.senderName,
																	text: msg.text,
																	type: msg.type
																});
																setActiveMessageActionId(null);
															},
															className: "w-full flex items-center gap-2 px-2.5 py-2 rounded-xl hover:bg-white/10 text-xs text-white",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CornerUpLeft, { className: "w-3.5 h-3.5 text-blue-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Reply" })]
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
															type: "button",
															onClick: () => handleCopyText(msg.text),
															className: "w-full flex items-center gap-2 px-2.5 py-2 rounded-xl hover:bg-white/10 text-xs text-white",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "w-3.5 h-3.5 text-emerald-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Copy Text" })]
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
															type: "button",
															onClick: () => handleToggleStar(msg),
															className: "w-full flex items-center gap-2 px-2.5 py-2 rounded-xl hover:bg-white/10 text-xs text-white",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, { className: `w-3.5 h-3.5 ${msg.isStarred ? "text-amber-400 fill-amber-400" : "text-amber-400"}` }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: msg.isStarred ? "Unstar" : "Star Message" })]
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
															type: "button",
															onClick: () => handleTogglePin(msg),
															className: "w-full flex items-center gap-2 px-2.5 py-2 rounded-xl hover:bg-white/10 text-xs text-white",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pin, { className: "w-3.5 h-3.5 text-[#F328D5]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: msg.isPinned ? "Unpin" : "Pin Message" })]
														}),
														isMe && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
															type: "button",
															onClick: () => {
																setEditingMessageId(msg.id);
																setInputText(msg.text);
																setActiveMessageActionId(null);
															},
															className: "w-full flex items-center gap-2 px-2.5 py-2 rounded-xl hover:bg-white/10 text-xs text-white",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PenLine, { className: "w-3.5 h-3.5 text-cyan-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Edit Message" })]
														})
													] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
														type: "button",
														onClick: () => {
															setDeleteConfirmModal(msg);
															setActiveMessageActionId(null);
														},
														className: "w-full flex items-center gap-2 px-2.5 py-2 rounded-xl bg-rose-500/10 hover:bg-rose-500/25 text-xs font-bold text-rose-400",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Delete Message" })]
													})]
												})
											]
										}), !isDeleted && msg.reactions && msg.reactions.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: `flex items-center gap-1 -mt-1.5 ${isMe ? "justify-end pr-9" : "justify-start pl-2"}`,
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#180b2a] border border-white/20 text-[10px] shadow-lg",
												children: [Array.from(new Set(msg.reactions.map((r) => r.emoji))).map((em) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: em }, em)), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "font-bold text-white text-[9px]",
													children: msg.reactions.length
												})]
											})
										})]
									}, msg.id);
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { ref: messagesEndRef })
							]
						}),
						replyingTo && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "px-4 py-2 bg-[#1b1031] border-t border-white/10 flex items-center justify-between text-xs animate-in slide-in-from-bottom-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2 truncate",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CornerUpLeft, { className: "w-3.5 h-3.5 text-[#F328D5]" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "font-bold text-[#F328D5]",
										children: [
											"Replying to ",
											replyingTo.senderName,
											":"
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-gray-300 truncate",
										children: replyingTo.text
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: () => setReplyingTo(null),
								className: "p-1 text-gray-400 hover:text-white",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-3.5 h-3.5" })
							})]
						}),
						editingMessageId && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "px-4 py-2 bg-amber-500/20 border-t border-amber-500/30 flex items-center justify-between text-xs",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PenLine, { className: "w-3.5 h-3.5 text-amber-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-bold text-amber-300",
									children: "Editing Message"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: () => {
									setEditingMessageId(null);
									setInputText("");
								},
								className: "p-1 text-gray-400 hover:text-white",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-3.5 h-3.5" })
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							ref: chatImageInputRef,
							type: "file",
							accept: "image/*",
							onChange: handleChatImageFileSelected,
							className: "hidden"
						}),
						activeChatAgency && !isSelectedChatBlocked && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "bg-[#180C2E] border-t border-amber-400/30 px-3 py-2 space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => setShowAgencyCoinTray((prev) => !prev),
									className: "flex items-center gap-1.5 text-[11px] font-black text-[#FFC84A]",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Coins, { className: "w-3.5 h-3.5 shrink-0" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "In-App Coin Purchase Cards" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: `w-3.5 h-3.5 transition-transform ${showAgencyCoinTray ? "rotate-180" : ""}` })
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-1.5 shrink-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => setIsSlipModalOpen(true),
										className: "px-2.5 py-1 rounded-lg bg-gradient-to-r from-[#FFC84A] to-[#F59E0B] text-[#090611] text-[10px] font-black flex items-center gap-1 shadow",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Receipt, { className: "w-3 h-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Send Slip" })]
									}), activeAgencyWaHref && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
										href: activeAgencyWaHref,
										target: "_blank",
										rel: "noopener noreferrer",
										className: "px-2 py-1 rounded-lg bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 text-[10px] font-black flex items-center gap-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "w-3 h-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "WA" })]
									})]
								})]
							}), showAgencyCoinTray && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5",
									children: AGENCY_COIN_CARDS.map((coinsAmt) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										disabled: isSendingCoinCard,
										onClick: () => void handleSendCoinRequestCard(coinsAmt),
										className: "shrink-0 px-2.5 py-1.5 rounded-xl bg-gradient-to-br from-amber-500/20 to-[#8B20FF]/25 hover:from-amber-500/35 hover:to-[#F328D5]/35 border border-amber-400/40 text-left active:scale-95 transition-all disabled:opacity-50",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "block text-[11px] font-mono font-black text-[#FFC84A] leading-tight",
											children: ["🪙 ", coinsAmt.toLocaleString()]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "block text-[9px] text-[#E5D4FA] font-bold",
											children: "Tap to Request"
										})]
									}, coinsAmt))
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "number",
										min: 1,
										value: customCoinInput,
										onChange: (e) => setCustomCoinInput(e.target.value),
										placeholder: "Custom coins (e.g. 7500)...",
										className: "flex-1 min-w-0 bg-black/40 border border-white/15 focus:border-[#FFC84A] rounded-xl px-3 py-1.5 text-[11px] font-mono text-white placeholder-[#9B8DB5] outline-none"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										disabled: isSendingCoinCard || !customCoinInput.trim(),
										onClick: () => void handleSendCoinRequestCard(Number(customCoinInput)),
										className: "px-3 py-1.5 rounded-xl bg-gradient-to-r from-[#8B20FF] to-[#F328D5] text-white text-[11px] font-black shrink-0 disabled:opacity-45 active:scale-95 transition-all",
										children: "Request Coins"
									})]
								})]
							})]
						}),
						myOwnedCoinAgency && !activeChatAgency && selectedConversation.type !== "group" && selectedConversation.user.id !== currentUser.id && !isSelectedChatBlocked && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "bg-[#121D1A] border-t border-emerald-400/35 px-3 py-2 space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => setShowOwnerQuickSend((prev) => !prev),
									className: "flex items-center gap-1.5 text-[11px] font-black text-emerald-300",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Coins, { className: "w-3.5 h-3.5 text-[#FFC84A] shrink-0" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
											"Send Real Coins to ",
											selectedConversation.user.name,
											" (Agency Bal:",
											" ",
											(myOwnedCoinAgency.coinBalance || 0).toLocaleString(),
											")"
										] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: `w-3.5 h-3.5 transition-transform ${showOwnerQuickSend ? "rotate-180" : ""}` })
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-[10px] font-mono text-[#FFC84A] shrink-0",
									children: ["ID: ", selectedConversation.user.displayId || selectedConversation.user.id.slice(0, 8)]
								})]
							}), showOwnerQuickSend && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
								onSubmit: handleOwnerQuickSendCoins,
								className: "space-y-2 pt-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid grid-cols-2 gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "number",
										min: 1,
										max: myOwnedCoinAgency.coinBalance,
										required: true,
										value: ownerSendAmount,
										onChange: (e) => setOwnerSendAmount(e.target.value),
										placeholder: "Coins amount",
										className: "w-full bg-black/50 border border-white/15 focus:border-[#FFC84A] rounded-xl px-3 py-2 text-xs font-mono font-bold text-[#FFC84A] outline-none"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "password",
										inputMode: "numeric",
										maxLength: 5,
										required: true,
										value: ownerSendPin,
										onChange: (e) => setOwnerSendPin(e.target.value.replace(/[^0-9]/g, "").slice(0, 5)),
										placeholder: "4–5 Digit PIN",
										className: "w-full bg-black/50 border border-amber-400/40 focus:border-[#FFC84A] rounded-xl px-3 py-2 text-xs font-mono tracking-[0.25em] text-white outline-none"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										maxLength: 120,
										value: ownerSendNote,
										onChange: (e) => setOwnerSendNote(e.target.value),
										placeholder: "Note (e.g. EasyPaisa slip verified)",
										className: "flex-1 min-w-0 bg-black/45 border border-white/15 rounded-xl px-3 py-2 text-xs text-white outline-none"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "submit",
										disabled: isOwnerSendingCoins,
										className: "px-4 py-2 rounded-xl bg-gradient-to-r from-[#FFC84A] to-[#F59E0B] text-black text-xs font-black shrink-0 disabled:opacity-50 active:scale-95 transition-transform",
										children: isOwnerSendingCoins ? "Sending..." : "Send Coins"
									})]
								})]
							})]
						}),
						isAttachmentOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-3 bg-[#1d1033] border-t border-white/10 grid grid-cols-4 gap-2 animate-in slide-in-from-bottom-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => chatImageInputRef.current?.click(),
									className: "flex flex-col items-center gap-1.5 p-2 rounded-2xl bg-white/5 hover:bg-white/10 text-white transition-colors",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "w-10 h-10 rounded-2xl bg-gradient-to-tr from-pink-500 to-rose-500 flex items-center justify-center",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Image, { className: "w-5 h-5 text-white" })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[10px] font-semibold",
										children: activeChatAgency ? "Slip Photo" : "Gallery"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => handleSendMedia("room_invite"),
									className: "flex flex-col items-center gap-1.5 p-2 rounded-2xl bg-white/5 hover:bg-white/10 text-white transition-colors",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "w-10 h-10 rounded-2xl bg-gradient-to-tr from-purple-600 to-indigo-600 flex items-center justify-center",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Radio, { className: "w-5 h-5 text-white" })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[10px] font-semibold",
										children: "Room Invite"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => handleSendMedia("file"),
									className: "flex flex-col items-center gap-1.5 p-2 rounded-2xl bg-white/5 hover:bg-white/10 text-white transition-colors",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "w-10 h-10 rounded-2xl bg-gradient-to-tr from-cyan-500 to-blue-500 flex items-center justify-center",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "w-5 h-5 text-white" })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[10px] font-semibold",
										children: "Document"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => activeChatAgency ? setIsSlipModalOpen(true) : onOpenGiftShop(selectedConversation.user),
									className: "flex flex-col items-center gap-1.5 p-2 rounded-2xl bg-white/5 hover:bg-white/10 text-white transition-colors",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "w-10 h-10 rounded-2xl bg-gradient-to-tr from-amber-500 to-yellow-500 flex items-center justify-center",
										children: activeChatAgency ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Receipt, { className: "w-5 h-5 text-black" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-5 h-5 text-white" })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[10px] font-semibold",
										children: activeChatAgency ? "Slip Form" : "Virtual Gift"
									})]
								})
							]
						}),
						isSelectedChatBlocked ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-3.5 bg-rose-950/35 border-t border-rose-500/30 flex items-center justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2.5 min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserX, { className: "w-4 h-4 text-rose-400 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-rose-200 font-medium truncate",
									children: isSelectedBlockedByMe ? `You blocked ${selectedConversation.user.name}. Unblock to message or interact.` : "You cannot message or interact with this user."
								})]
							}), isSelectedBlockedByMe && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: () => handleUnblockUser(selectedConversation.user.id, selectedConversation.user.name),
								className: "shrink-0 px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-bold text-white border border-white/15 transition-colors",
								children: "Unblock"
							})]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "p-3 bg-[#170e28] border-t border-white/[0.08] flex items-center gap-2",
							children: isRecordingVoice ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex-1 flex items-center justify-between px-3 py-2 rounded-2xl bg-rose-950/40 border border-rose-500/40",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-3 h-3 rounded-full bg-rose-500 animate-ping" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-xs font-bold text-rose-300",
										children: ["Recording 0:", recordingSeconds < 10 ? `0${recordingSeconds}` : recordingSeconds]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										onClick: handleCancelVoiceRecord,
										className: "px-2.5 py-1 rounded-lg bg-white/10 text-xs text-gray-300 hover:text-white",
										children: "Cancel"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										onClick: handleStopAndSendVoice,
										className: "p-1.5 rounded-lg bg-rose-500 text-white hover:bg-rose-600",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { className: "w-4 h-4" })
									})]
								})]
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setIsAttachmentOpen(!isAttachmentOpen),
									className: "p-2 rounded-full hover:bg-white/10 text-[#A59AB8] hover:text-white transition-colors",
									title: "Attachments / Slip Photo",
									children: isUploadingChatImage ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-5 h-5 text-[#FFC84A] animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Paperclip, { className: "w-5 h-5" })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
									onSubmit: handleSendMessage,
									className: "flex-1 flex items-center relative",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										value: inputText,
										onChange: (e) => setInputText(e.target.value),
										placeholder: activeChatAgency ? `Write to ${activeChatAgency.name} (e.g. Mujhe 10,000 coins chahiye)...` : "Type a message...",
										className: "w-full bg-[#201337] border border-white/10 rounded-2xl pl-4 pr-10 py-2.5 text-xs text-white placeholder-[#786c8f] focus:outline-none focus:border-[#F328D5] transition-colors"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setInputText((prev) => prev + " 💕"),
										className: "absolute right-3 text-[#A59AB8] hover:text-white",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Smile, { className: "w-4 h-4" })
									})]
								}),
								inputText.trim() ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => handleSendMessage(),
									className: "w-10 h-10 rounded-2xl bg-gradient-to-tr from-[#8B20FF] to-[#F328D5] flex items-center justify-center text-white shadow-lg active:scale-95 transition-all",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { className: "w-4 h-4" })
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: handleStartVoiceRecord,
									className: "w-10 h-10 rounded-2xl bg-white/10 hover:bg-white/20 flex items-center justify-center text-[#F328D5] transition-colors",
									title: "Hold to record voice message",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mic, { className: "w-5 h-5" })
								})
							] })
						})
					]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-3",
					children: [
						activeTab === "requests" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "p-3 rounded-2xl bg-purple-950/30 border border-purple-500/20 text-xs text-[#d8cfeb]",
								children: "Messages from people who are not in your mutual friends list. Open requests will not reveal your read receipt until accepted."
							}), messageRequests.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "p-12 text-center text-[#8e82a3]",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, { className: "w-12 h-12 stroke-[1.2] opacity-40 mx-auto mb-2 text-[#F328D5]" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm font-bold text-white",
										children: "No Message Requests"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs mt-1",
										children: "You’re all caught up!"
									})
								]
							}) : messageRequests.map((req) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "p-3.5 rounded-2xl bg-[#140b25] border border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-3 min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
										src: req.user.avatar,
										alt: req.user.name,
										className: "w-12 h-12 rounded-full object-cover border border-[#F328D5]/50"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h4", {
												className: "text-sm font-bold text-white truncate flex items-center gap-2",
												children: [req.user.name, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "text-[10px] px-1.5 py-0.5 rounded bg-purple-500/20 text-purple-300",
													children: ["Lv.", req.user.level]
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs text-[#b8accf] truncate mt-0.5",
												children: req.lastMessage
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[10px] text-gray-500",
												children: req.timestamp
											})
										]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2 w-full sm:w-auto",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											onClick: () => handleAcceptRequest(req),
											className: "flex-1 sm:flex-initial px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 text-white text-xs font-bold shadow-md hover:opacity-90 active:scale-95 transition-all",
											children: "Accept"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											onClick: () => handleDeleteRequest(req.id),
											className: "px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/15 text-xs text-gray-300 hover:text-white",
											children: "Delete"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											onClick: () => handleBlockFromRequest(req),
											className: "px-3 py-1.5 rounded-xl bg-rose-500/20 hover:bg-rose-500/30 text-xs text-rose-300",
											children: "Block"
										})
									]
								})]
							}, req.id))]
						}),
						activeTab === "blocked" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "p-3 rounded-2xl bg-rose-950/20 border border-rose-500/20 text-xs text-rose-200",
								children: "Blocked contacts will no longer be able to message you or invite you to audio rooms and live battles."
							}), blockedUsers.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "p-12 text-center text-[#8e82a3]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserX, { className: "w-12 h-12 stroke-[1.2] opacity-40 mx-auto mb-2 text-rose-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm font-bold text-white",
									children: "No Blocked Contacts"
								})]
							}) : blockedUsers.map((u) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "p-3.5 rounded-2xl bg-[#140b25] border border-white/10 flex items-center justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
										src: u.avatar,
										alt: u.name,
										className: "w-10 h-10 rounded-full object-cover grayscale"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
										className: "text-sm font-bold text-white",
										children: u.name
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-[10px] text-gray-500",
										children: ["ID: ", u.displayId]
									})] })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									onClick: () => handleUnblockUser(u.id, u.name),
									className: "px-3.5 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-bold text-white transition-colors",
									children: "Unblock"
								})]
							}, u.id))]
						}),
						searchQuery.trim().length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-2xl bg-[#130a24] border border-[#F328D5]/30 p-3 space-y-2.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "w-3.5 h-3.5 text-[#F328D5]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-xs font-black text-white",
										children: [
											"People Found (",
											searchedUsers.length,
											")"
										]
									})]
								}), isSearchingUsers && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "inline-flex items-center gap-1 text-[10px] text-[#A59AB8]",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-3 h-3 animate-spin text-[#F328D5]" }), "Searching..."]
								})]
							}), !isSearchingUsers && searchedUsers.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs text-[#9b8eb3] py-2 text-center",
								children: [
									"No user found matching \"",
									searchQuery.trim(),
									"\". Try another name or ID."
								]
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "space-y-2 max-h-72 overflow-y-auto pr-0.5",
								children: searchedUsers.map((foundUser) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									onClick: () => handleStartChatWithUser(foundUser),
									className: "p-2.5 rounded-xl bg-[#1b0f32] hover:bg-[#231440] border border-white/10 hover:border-[#F328D5]/50 flex items-center justify-between gap-2.5 cursor-pointer transition-all",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2.5 min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
											src: foundUser.avatar,
											alt: foundUser.name,
											className: "w-11 h-11 rounded-full object-cover border border-[#F328D5]/45 shrink-0"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "min-w-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-1.5 flex-wrap",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
													className: "text-xs sm:text-sm font-bold text-white truncate",
													children: foundUser.name
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "px-1.5 py-0.5 rounded bg-purple-500/20 text-purple-200 text-[9px] font-bold shrink-0",
													children: ["Lv.", foundUser.level || 0]
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-2 mt-0.5 flex-wrap",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "px-1.5 py-0.5 rounded bg-amber-500/15 border border-amber-400/35 text-[#FFC84A] text-[10px] font-mono font-bold",
													children: ["ID: ", foundUser.displayId || `LP${foundUser.id.slice(0, 6).toUpperCase()}`]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-[10px] text-[#A59AB8] truncate",
													children: foundUser.username
												})]
											})]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: (e) => {
											e.stopPropagation();
											handleStartChatWithUser(foundUser);
										},
										className: "shrink-0 px-3 py-2 rounded-xl bg-gradient-to-r from-[#8B20FF] to-[#F328D5] text-white text-[11px] font-black flex items-center gap-1 shadow-md active:scale-95 transition-transform",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Message" })]
									})]
								}, foundUser.id))
							})]
						}),
						activeTab !== "requests" && activeTab !== "blocked" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "space-y-2",
							children: getFilteredConversations().length === 0 ? searchQuery.trim().length > 0 && searchedUsers.length > 0 ? null : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "p-12 text-center text-[#8e82a3]",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "w-12 h-12 stroke-[1.2] opacity-40 mx-auto mb-2 text-[#F328D5]" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm font-bold text-white",
										children: "No Conversations Found"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs mt-1",
										children: "Search any user by name or ID above to start messaging, or create a new group!"
									})
								]
							}) : getFilteredConversations().map((conv) => {
								const isGroup = conv.type === "group";
								const matchedAgency = !isGroup ? coinSellerAgencies.find((a) => a.ownerUid === conv.user.id) || null : null;
								const title = isGroup ? conv.group?.name : matchedAgency?.name || conv.user.name;
								const avatar = isGroup ? conv.group?.avatar : matchedAgency?.ownerAvatar || conv.user.avatar;
								const userDisplayId = !isGroup ? conv.user.displayId || `LP${conv.user.id.slice(0, 6).toUpperCase()}` : "";
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									onClick: () => setSelectedConversation(conv),
									className: "p-3.5 rounded-2xl bg-[#130a24] border border-white/[0.06] hover:border-[#F328D5]/50 hover:bg-[#1a0f30] transition-all cursor-pointer flex items-center justify-between gap-2 group",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-3 min-w-0 flex-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "relative shrink-0",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
													src: avatar,
													alt: title,
													className: "w-12 h-12 rounded-full object-cover border border-[#F328D5]/40"
												}),
												!isGroup && conv.isOnline && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute bottom-0 right-0 w-3 h-3 rounded-full bg-emerald-500 border-2 border-[#130a24]" }),
												isGroup && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "absolute bottom-0 right-0 p-0.5 rounded-full bg-[#8B20FF] border-2 border-[#130a24]",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "w-2.5 h-2.5 text-white" })
												})
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "min-w-0 flex-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-1.5 flex-wrap",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
														className: "text-sm font-bold text-white group-hover:text-[#F328D5] transition-colors truncate",
														children: title
													}),
													!isGroup && userDisplayId && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "text-[10px] font-mono text-[#FFC84A]/85 shrink-0",
														children: ["ID:", userDisplayId]
													}),
													matchedAgency && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "px-1.5 py-0.5 rounded bg-amber-500/20 border border-amber-400/40 text-[#FFC84A] text-[9px] font-black uppercase shrink-0",
														children: "Coin Seller"
													}),
													conv.isPinned && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pin, { className: "w-3 h-3 text-[#F328D5]" }),
													conv.isMuted && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BellOff, { className: "w-3 h-3 text-gray-400" })
												]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs text-[#A59AB8] truncate mt-0.5 max-w-[190px] sm:max-w-md",
												children: conv.lastMessage
											})]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2 shrink-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex flex-col items-end gap-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[10px] text-[#8e82a3]",
												children: conv.timestamp
											}), conv.unreadCount > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "px-2 py-0.5 rounded-full text-[10px] font-black bg-gradient-to-r from-[#8B20FF] to-[#F328D5] text-white shadow-md",
												children: conv.unreadCount
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: (e) => {
												e.stopPropagation();
												setDeleteChatConfirmModal(conv);
											},
											"aria-label": `Delete chat with ${title}`,
											title: "Delete Chat",
											className: "w-9 h-9 rounded-xl bg-rose-500/10 hover:bg-rose-500/25 border border-rose-500/20 flex items-center justify-center text-rose-400 hover:text-rose-300 active:scale-95 transition-all",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-4 h-4" })
										})]
									})]
								}, conv.id);
							})
						})
					]
				})
			}),
			deleteConfirmModal && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				onClick: () => !isDeletingMessage && setDeleteConfirmModal(null),
				className: "fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					onClick: (e) => e.stopPropagation(),
					className: "w-full max-w-sm rounded-3xl bg-[#190e2d] border border-white/15 p-5 space-y-4 shadow-2xl",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "w-10 h-10 rounded-2xl bg-rose-500/20 border border-rose-500/35 flex items-center justify-center text-rose-400 shrink-0",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-5 h-5" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "text-base font-bold text-white",
							children: "Delete Message?"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-gray-300",
							children: "Choose how you want to delete this message."
						})] })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2 pt-1",
						children: [
							deleteConfirmModal.senderId === currentUser.id && !deleteConfirmModal.deletedForEveryone && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								disabled: isDeletingMessage,
								onClick: () => handleDeleteMessage("for_everyone"),
								className: "w-full py-3 rounded-xl bg-gradient-to-r from-rose-600 to-pink-600 text-white text-xs font-bold hover:opacity-90 active:scale-95 transition-all disabled:opacity-50",
								children: isDeletingMessage ? "Deleting..." : "Delete for Everyone"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								disabled: isDeletingMessage,
								onClick: () => handleDeleteMessage("for_me"),
								className: "w-full py-3 rounded-xl bg-white/10 hover:bg-white/15 text-white text-xs font-bold transition-colors disabled:opacity-50",
								children: isDeletingMessage ? "Deleting..." : "Delete for Me"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								disabled: isDeletingMessage,
								onClick: () => setDeleteConfirmModal(null),
								className: "w-full py-2.5 rounded-xl text-xs text-gray-400 hover:text-white",
								children: "Cancel"
							})
						]
					})]
				})
			}),
			deleteChatConfirmModal && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				onClick: () => !isDeletingChat && setDeleteChatConfirmModal(null),
				className: "fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					onClick: (e) => e.stopPropagation(),
					className: "w-full max-w-sm rounded-3xl bg-[#190e2d] border border-white/15 p-5 space-y-4 shadow-2xl",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: deleteChatConfirmModal.type === "group" ? deleteChatConfirmModal.group?.avatar : deleteChatConfirmModal.user.avatar,
								alt: deleteChatConfirmModal.type === "group" ? deleteChatConfirmModal.group?.name : deleteChatConfirmModal.user.name,
								className: "w-12 h-12 rounded-full object-cover border border-rose-500/40 shrink-0"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "text-base font-bold text-white truncate",
									children: "Delete Chat?"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-[#c7badc] truncate",
									children: deleteChatConfirmModal.type === "group" ? deleteChatConfirmModal.group?.name : deleteChatConfirmModal.user.name
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-gray-300 leading-relaxed",
							children: "This will remove the conversation from your inbox and permanently clear its messages from your view."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2 pt-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								disabled: isDeletingChat,
								onClick: () => setDeleteChatConfirmModal(null),
								className: "flex-1 py-3 rounded-xl bg-white/10 hover:bg-white/15 text-xs font-bold text-white transition-colors disabled:opacity-50",
								children: "Cancel"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								disabled: isDeletingChat,
								onClick: handleConfirmDeleteChat,
								className: "flex-1 py-3 rounded-xl bg-gradient-to-r from-rose-600 to-pink-600 text-white text-xs font-black hover:opacity-90 active:scale-95 transition-all disabled:opacity-50 flex items-center justify-center gap-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isDeletingChat ? "Deleting..." : "Delete Chat" })]
							})]
						})
					]
				})
			}),
			isCreateGroupOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "w-full max-w-md rounded-3xl bg-[#170c2a] border border-white/15 p-5 space-y-4 shadow-2xl",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between pb-2 border-b border-white/10",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
								className: "text-base font-black text-white flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "w-5 h-5 text-[#F328D5]" }), "Create Group Chat"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: () => setIsCreateGroupOpen(false),
								className: "text-gray-400 hover:text-white",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-5 h-5" })
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "text-xs font-bold text-gray-300",
									children: "Group Name"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									value: newGroupName,
									onChange: (e) => setNewGroupName(e.target.value),
									placeholder: "e.g. VIP Singers Club",
									className: "w-full bg-[#201337] border border-white/10 rounded-xl px-3.5 py-2 text-xs text-white mt-1 focus:outline-none focus:border-[#F328D5]"
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "text-xs font-bold text-gray-300",
									children: "Description"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
									rows: 2,
									value: newGroupDesc,
									onChange: (e) => setNewGroupDesc(e.target.value),
									placeholder: "What is this group about?",
									className: "w-full bg-[#201337] border border-white/10 rounded-xl px-3.5 py-2 text-xs text-white mt-1 focus:outline-none focus:border-[#F328D5]"
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "text-xs font-bold text-gray-300",
									children: [
										"Add Friends (",
										selectedGroupMembers.length,
										" selected)"
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "max-h-40 overflow-y-auto space-y-1.5 mt-1.5 pr-1",
									children: conversationsList.filter((c) => c.type !== "group" && c.user.id !== currentUser.id).length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] text-[#B9AECF] py-3 text-center",
										children: "Start a conversation with friends first to invite them into a group."
									}) : conversationsList.filter((c) => c.type !== "group" && c.user.id !== currentUser.id).map((c) => {
										const u = c.user;
										const isSelected = selectedGroupMembers.includes(u.id);
										return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											onClick: () => {
												setSelectedGroupMembers((prev) => isSelected ? prev.filter((id) => id !== u.id) : [...prev, u.id]);
											},
											className: `p-2 rounded-xl border flex items-center justify-between cursor-pointer transition-colors ${isSelected ? "bg-purple-900/40 border-[#F328D5]" : "bg-[#201337] border-white/5 hover:border-white/20"}`,
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
													src: u.avatar,
													alt: u.name,
													className: "w-8 h-8 rounded-full object-cover"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-xs font-bold text-white",
													children: u.name
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: `w-5 h-5 rounded-md flex items-center justify-center border ${isSelected ? "bg-[#F328D5] border-[#F328D5]" : "border-white/30"}`,
												children: isSelected && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-3.5 h-3.5 text-white stroke-[3]" })
											})]
										}, u.id);
									})
								})] })
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: handleCreateGroup,
							disabled: !newGroupName.trim(),
							className: "w-full py-3 rounded-xl bg-gradient-to-r from-[#8B20FF] via-[#F328D5] to-[#c415f5] text-white text-xs font-black shadow-lg disabled:opacity-50 active:scale-95 transition-all",
							children: "Create Group Now"
						})
					]
				})
			}),
			activeChatAgency && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CoinSlipOrderModal, {
				isOpen: isSlipModalOpen,
				onClose: () => setIsSlipModalOpen(false),
				agency: activeChatAgency,
				currentUser
			}),
			imageLightboxUrl && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "fixed inset-0 z-[60] bg-black/95 flex items-center justify-center p-4",
				onClick: () => setImageLightboxUrl(null),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => setImageLightboxUrl(null),
					"aria-label": "Close Image Preview",
					className: "absolute top-6 right-5 w-10 h-10 rounded-full bg-white/15 text-white flex items-center justify-center",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-5 h-5" })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: imageLightboxUrl,
					alt: "Chat Attachment Preview",
					className: "max-w-full max-h-[84vh] rounded-2xl object-contain border border-white/15 shadow-2xl",
					onClick: (e) => e.stopPropagation()
				})]
			})
		]
	});
};
export { MessagesScreen };
