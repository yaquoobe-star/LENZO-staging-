import { r as __toESM } from "./rolldown-runtime-SbdDWaPq.js";
import { $n as require_react, Dt as LockOpen, Hn as Ban, V as ShieldCheck, p as UserX, q as Search, r as X } from "./vendor-icons-BIibHCqH.js";
import { t as require_jsx_runtime } from "./vendor-react-Be9Enso3.js";
// src/components/profile/BlockedUsersModal.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var BlockedUsersModal = ({ isOpen, onClose, blockedUsers, onUnblock }) => {
	const [search, setSearch] = (0, import_react.useState)("");
	const [unblockingId, setUnblockingId] = (0, import_react.useState)(null);
	const filtered = (0, import_react.useMemo)(() => {
		const q = search.trim().toLowerCase();
		if (!q) return blockedUsers;
		return blockedUsers.filter((u) => u.blockedUserName.toLowerCase().includes(q) || (u.blockedUserUsername || "").toLowerCase().includes(q) || (u.blockedUserDisplayId || "").toLowerCase().includes(q));
	}, [blockedUsers, search]);
	if (!isOpen) return null;
	const handleUnblockClick = async (record) => {
		if (unblockingId) return;
		setUnblockingId(record.blockedUserId);
		try {
			await onUnblock(record.blockedUserId, record.blockedUserName);
		} finally {
			setUnblockingId(null);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md",
		onClick: onClose,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "w-full max-w-md max-h-[82vh] flex flex-col rounded-3xl bg-[#130824] border border-white/15 shadow-2xl overflow-hidden",
			onClick: (e) => e.stopPropagation(),
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "px-5 py-4 border-b border-white/10 flex items-center justify-between gap-3 bg-gradient-to-r from-[#1E0C3A] to-[#130824]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "w-9 h-9 rounded-2xl bg-rose-500/15 border border-rose-500/35 flex items-center justify-center text-rose-400",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ban, { className: "w-4 h-4" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
							className: "text-sm font-black text-white font-display",
							children: [
								"Blocked Users (",
								blockedUsers.length,
								")"
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] text-[#B9AECF]",
							children: "Blocked users cannot join your streams, rooms, or message you."
						})] })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: onClose,
						"aria-label": "Close Blocked Users",
						className: "w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
					})]
				}),
				blockedUsers.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "px-4 pt-3 pb-2",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "w-4 h-4 text-[#B9AECF] absolute left-3 top-1/2 -translate-y-1/2" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							value: search,
							onChange: (e) => setSearch(e.target.value),
							placeholder: "Search blocked users by name or ID...",
							className: "w-full pl-9 pr-3 py-2 rounded-xl bg-black/35 border border-white/10 text-xs text-white placeholder-[#9B8DB8] focus:outline-none focus:border-rose-400/50"
						})]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex-1 overflow-y-auto p-4 space-y-2.5",
					children: filtered.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "py-12 px-4 text-center space-y-2.5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-400/25 flex items-center justify-center mx-auto text-emerald-400",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "w-6 h-6" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm font-bold text-white",
								children: blockedUsers.length === 0 ? "No Blocked Users" : "No matching blocked users"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-[#B9AECF] max-w-xs mx-auto leading-relaxed",
								children: blockedUsers.length === 0 ? "Users you block from their profile, live stream, room, or messages will appear here so you can manage them anytime." : "Try a different name or Lenzo ID."
							})
						]
					}) : filtered.map((item) => {
						const initials = (item.blockedUserName || "U").slice(0, 2).toUpperCase();
						const isBusy = unblockingId === item.blockedUserId;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between gap-3 p-3 rounded-2xl bg-white/[0.04] border border-white/[0.08]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-3 min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "w-11 h-11 rounded-full overflow-hidden bg-[#241242] border border-rose-400/30 flex items-center justify-center shrink-0",
									children: item.blockedUserAvatar ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
										src: item.blockedUserAvatar,
										alt: item.blockedUserName,
										referrerPolicy: "no-referrer",
										className: "w-full h-full object-cover"
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xs font-black text-rose-200",
										children: initials
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-1.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-xs font-extrabold text-white truncate",
												children: item.blockedUserName
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserX, { className: "w-3 h-3 text-rose-400 shrink-0" })]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-[10px] text-[#B9AECF] font-mono truncate",
											children: item.blockedUserUsername || `ID: ${item.blockedUserDisplayId || item.blockedUserId.slice(0, 8)}`
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "text-[10px] text-[#8E7FA8] mt-0.5",
											children: ["Blocked ", new Date(item.createdAt).toLocaleDateString()]
										})
									]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								disabled: isBusy,
								onClick: () => void handleUnblockClick(item),
								className: "px-3 py-1.5 rounded-xl bg-white/10 hover:bg-emerald-500/20 border border-white/15 hover:border-emerald-400/45 text-[11px] font-bold text-white hover:text-emerald-200 flex items-center gap-1 shrink-0 active:scale-95 transition-all disabled:opacity-50",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LockOpen, { className: "w-3 h-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isBusy ? "..." : "Unblock" })]
							})]
						}, item.id);
					})
				})
			]
		})
	});
};
export { BlockedUsersModal as t };
