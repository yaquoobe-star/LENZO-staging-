import { r as __toESM } from "./rolldown-runtime-SbdDWaPq.js";
import { $n as require_react, Dt as LockOpen, Et as Lock, Hn as Ban, Ot as LoaderCircle, Yn as ArrowLeft, ht as Mic } from "./vendor-icons-BIibHCqH.js";
import { $t as formatBanCountdown, d as SELECTABLE_PARTY_SEAT_COUNTS, f as getRequiredLevelForGuestSeats, h as sanitizeUserLevel, p as isGuestSeatLayoutUnlocked, u as partyRoomService } from "./index-Bmt4YRX6.js";
import { n as DEFAULT_PARTY_THEME_ID, t as PartyThemePicker } from "./PartyThemePicker-DoNSviM_.js";
import { t as require_jsx_runtime } from "./vendor-react-Be9Enso3.js";
// src/components/screens/CreatePartyRoomScreen.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var CATEGORIES = [
	"Party",
	"Music",
	"Chat",
	"Game",
	"Friendship",
	"Dance"
];
var CreatePartyRoomScreen = ({ currentUser, isAdmin = false, onClose, onRoomCreated }) => {
	const hostLevel = sanitizeUserLevel(currentUser.level);
	const [title, setTitle] = (0, import_react.useState)(`${currentUser.name}'s Party`);
	const [category, setCategory] = (0, import_react.useState)("Party");
	const [guestSeatCount, setGuestSeatCount] = (0, import_react.useState)(8);
	const [seatLockNotice, setSeatLockNotice] = (0, import_react.useState)(null);
	const [allowJoin, setAllowJoin] = (0, import_react.useState)(false);
	const [announcement, setAnnouncement] = (0, import_react.useState)("");
	const [themeId, setThemeId] = (0, import_react.useState)(DEFAULT_PARTY_THEME_ID);
	const [customBackgroundImage, setCustomBackgroundImage] = (0, import_react.useState)("");
	const [isCreating, setIsCreating] = (0, import_react.useState)(false);
	const [errorMsg, setErrorMsg] = (0, import_react.useState)(null);
	const isPartyBanned = Boolean(currentUser.partyBannedUntil && currentUser.partyBannedUntil > Date.now());
	const partyBanRemaining = isPartyBanned ? formatBanCountdown(currentUser.partyBannedUntil) : "";
	const handleCreate = async (e) => {
		e.preventDefault();
		if (isCreating) return;
		if (currentUser.partyBannedUntil && currentUser.partyBannedUntil > Date.now()) {
			setErrorMsg(`Your Party Room is banned (${formatBanCountdown(currentUser.partyBannedUntil)}). ${currentUser.partyBanReason || "Please wait until the ban expires."}`);
			return;
		}
		if (!isGuestSeatLayoutUnlocked(guestSeatCount, hostLevel, isAdmin)) {
			const reqLvl = getRequiredLevelForGuestSeats(guestSeatCount);
			setErrorMsg(`${guestSeatCount} Guest Seats auto-unlocks at Level ${reqLvl} (Your Level: LV.${hostLevel}).`);
			return;
		}
		const cleanTitle = title.trim() || `${currentUser.name}'s Party`;
		setIsCreating(true);
		setErrorMsg(null);
		try {
			onRoomCreated(await partyRoomService.createRoom({
				host: currentUser,
				title: cleanTitle,
				category,
				guestSeatCount,
				maxSeats: guestSeatCount,
				allowJoin,
				announcement: announcement.trim(),
				coverImage: currentUser.avatar || "",
				themeId,
				customBackgroundImage: themeId === "custom" ? customBackgroundImage : ""
			}));
		} catch (err) {
			setErrorMsg(err?.message || "Could not start Party Room. Please try again.");
			setIsCreating(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-dvh-screen w-full bg-gradient-to-b from-[#130826] via-[#0E061D] to-[#080312] text-white flex flex-col",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
			className: "sticky top-0 z-30 h-14 px-4 bg-[#120724]/85 backdrop-blur-md border-b border-purple-300/15 flex items-center justify-between",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: onClose,
					className: "min-h-[44px] min-w-[44px] -ml-2 flex items-center justify-center rounded-xl text-white/80 hover:text-white hover:bg-white/10 transition-colors",
					"aria-label": "Back",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "w-5 h-5" })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-base font-bold tracking-tight",
					children: "Start Lenzo Party"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-11" })
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			onSubmit: handleCreate,
			className: "flex-1 w-full max-w-xl mx-auto px-4 pt-5 pb-28 space-y-6",
			children: [
				isPartyBanned && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "p-3.5 rounded-2xl bg-rose-950/75 border border-rose-500/50 text-rose-100 text-xs flex items-start gap-2.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ban, { className: "w-5 h-5 text-rose-400 shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1 min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "font-extrabold text-rose-200",
							children: [
								"Party Room Temporarily Banned (",
								partyBanRemaining,
								")"
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] text-rose-100/85 leading-relaxed",
							children: currentUser.partyBanReason || "Your Party Room access was restricted by Lenzo Party Moderation for 24 hours."
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-3.5 p-4 rounded-2xl bg-white/[0.06] backdrop-blur-md border border-purple-300/20",
					children: [currentUser.avatar ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: currentUser.avatar,
						alt: currentUser.name,
						className: "w-14 h-14 rounded-2xl object-cover ring-2 ring-[#FA26A0]/60 shrink-0"
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "w-14 h-14 rounded-2xl bg-gradient-to-br from-[#8B20FF] to-[#FA26A0] flex items-center justify-center text-lg font-black shrink-0",
						children: currentUser.name.charAt(0).toUpperCase()
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0 flex-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							htmlFor: "party-room-title",
							className: "block text-[11px] font-semibold uppercase tracking-wider text-purple-200/70 mb-1",
							children: "Room Title"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							id: "party-room-title",
							type: "text",
							maxLength: 70,
							value: title,
							onChange: (e) => setTitle(e.target.value),
							placeholder: "Give your party room a title",
							className: "w-full bg-transparent text-base font-bold text-white placeholder:text-white/35 focus:outline-none border-b border-purple-300/20 focus:border-[#C084FC] pb-1 transition-colors"
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "space-y-2.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-xs font-semibold uppercase tracking-wider text-purple-200/70",
						children: "Category"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid grid-cols-3 gap-2",
						children: CATEGORIES.map((cat) => {
							return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setCategory(cat),
								className: `min-h-[44px] px-3 rounded-xl text-xs font-bold border transition-colors ${category === cat ? "bg-[#8B20FF]/80 border-[#C084FC] text-white shadow-[0_0_16px_rgba(139,32,255,0.35)]" : "bg-white/[0.05] border-purple-300/15 text-white/75 hover:bg-white/10"}`,
								children: cat
							}, cat);
						})
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "space-y-2.5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-xs font-semibold uppercase tracking-wider text-purple-200/70",
								children: "Guest Seats"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-xs font-semibold text-purple-200/80 tabular-nums",
								children: [
									"Host + VIP + ",
									guestSeatCount,
									" Guests · LV.",
									hostLevel
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid grid-cols-4 gap-2",
							children: SELECTABLE_PARTY_SEAT_COUNTS.map((count) => {
								const selected = guestSeatCount === count;
								const requiredLevel = getRequiredLevelForGuestSeats(count);
								const unlocked = isGuestSeatLayoutUnlocked(count, hostLevel, isAdmin);
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									"data-testid": `create-seat-layout-${count}`,
									onClick: () => {
										if (!unlocked) {
											setSeatLockNotice(`${count} Guest Seats auto-unlocks at Level ${requiredLevel} (Your Level: LV.${hostLevel}).`);
											return;
										}
										setSeatLockNotice(null);
										setGuestSeatCount(count);
									},
									className: `relative min-h-[60px] rounded-xl border flex flex-col items-center justify-center transition-all ${!unlocked ? "bg-white/[0.03] border-white/10 text-white/45 cursor-not-allowed" : selected ? "bg-[#9333EA]/30 border-[#C084FC] text-white shadow-[0_0_16px_rgba(192,132,252,0.28)]" : "bg-white/[0.05] border-purple-300/15 text-white/75 hover:bg-white/10"}`,
									children: [
										!unlocked && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "absolute -top-1.5 right-1 px-1.5 py-[1px] rounded-full bg-amber-500/25 border border-amber-400/50 text-[8px] font-black text-amber-200 flex items-center gap-0.5",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "w-2 h-2" }),
												"LV.",
												requiredLevel
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-sm font-black tabular-nums",
											children: count
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[10px] text-purple-200/70",
											children: unlocked ? "Seats" : "Locked"
										})
									]
								}, count);
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-[11px] text-purple-200/60",
							children: [
								"4 & 8 Guest Seats are open for all hosts. 12 Seats auto-unlocks at ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-amber-300 font-bold",
									children: "LV.10"
								}),
								", 16 Seats at ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-amber-300 font-bold",
									children: "LV.15"
								}),
								"."
							]
						}),
						seatLockNotice && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "px-3 py-2 rounded-xl bg-amber-500/15 border border-amber-400/35 text-[11px] text-amber-200 flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "w-3.5 h-3.5 shrink-0 text-amber-300" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: seatLockNotice })]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "space-y-2.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-xs font-semibold uppercase tracking-wider text-[#9E97AA]",
						children: "Guest Seat Access"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-2 gap-2.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setAllowJoin(true),
							className: `min-h-[56px] p-3 rounded-2xl border text-left flex items-center gap-3 transition-colors ${allowJoin ? "bg-emerald-500/15 border-emerald-400/70 text-white" : "bg-[#140D20] border-white/10 text-white/70"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LockOpen, { className: "w-5 h-5 text-emerald-400 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-xs font-bold",
									children: "Open Seats"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-[11px] text-white/55 truncate",
									children: "Tap any seat to join"
								})]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setAllowJoin(false),
							className: `min-h-[56px] p-3 rounded-2xl border text-left flex items-center gap-3 transition-colors ${!allowJoin ? "bg-amber-500/15 border-amber-400/70 text-white" : "bg-[#140D20] border-white/10 text-white/70"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "w-5 h-5 text-amber-400 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-xs font-bold",
									children: "Host Approval"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-[11px] text-white/55 truncate",
									children: "Approve seat requests"
								})]
							})]
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "space-y-2.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-xs font-semibold uppercase tracking-wider text-purple-200/70",
						children: "Room Theme & Background"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PartyThemePicker, {
						selectedThemeId: themeId,
						customBackgroundImage,
						compact: true,
						onSelectTheme: (nextId, customUrl) => {
							setThemeId(nextId);
							setCustomBackgroundImage(nextId === "custom" ? customUrl || "" : "");
						}
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "space-y-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
						htmlFor: "party-room-announcement",
						className: "block text-xs font-semibold uppercase tracking-wider text-[#9E97AA]",
						children: "Room Notice (Optional)"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
						id: "party-room-announcement",
						rows: 2,
						maxLength: 240,
						value: announcement,
						onChange: (e) => setAnnouncement(e.target.value),
						placeholder: "Welcome message or room rules...",
						className: "w-full rounded-2xl bg-[#140D20] border border-white/10 px-3.5 py-2.5 text-sm text-white placeholder:text-white/35 focus:outline-none focus:border-[#FA26A0] resize-none"
					})]
				}),
				errorMsg && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "p-3 rounded-xl bg-rose-500/15 border border-rose-500/40 text-xs text-rose-200",
					children: errorMsg
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "fixed bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-[#090611] via-[#090611]/95 to-transparent",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "max-w-xl mx-auto",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "submit",
							disabled: isCreating || isPartyBanned,
							className: "w-full h-12 rounded-2xl bg-gradient-to-r from-[#8B20FF] to-[#FA26A0] hover:brightness-110 active:scale-[0.98] disabled:opacity-50 text-white font-bold text-sm flex items-center justify-center gap-2 shadow-lg shadow-[#FA26A0]/25 transition-all",
							children: isPartyBanned ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ban, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
								"Party Banned (",
								partyBanRemaining,
								")"
							] })] }) : isCreating ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-4 h-4 animate-spin" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Starting Party Room..." })] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mic, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Start Party Room" })] })
						})
					})
				})
			]
		})]
	});
};
export { CreatePartyRoomScreen };
