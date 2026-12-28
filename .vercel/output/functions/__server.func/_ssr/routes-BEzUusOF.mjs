import { r as __toESM } from "../_runtime.mjs";
import { Wt as require_react, y as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as Linkedin, c as ArrowUpRight, i as Mail, l as ArrowLeft, n as Sun, o as Instagram, r as Moon, s as Github } from "../_libs/lucide-react.mjs";
import { a as subscribeTheme, i as setTheme, n as getServerTheme, r as getTheme } from "./router-BD-hbEsx.mjs";
// node_modules/.nitro/vite/services/ssr/assets/routes-BEzUusOF.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var avatar_default = "/assets/avatar-CTtc1aEB.jpg";
var profile = {
	name: "Andy Casas",
	location: "San Francisco",
	availability: "Open for select work",
	bio: "I design and build software that stays out of the way. Pacing, type, and the last ten percent.",
	now: "Sketching a neighborhood guide and rereading The Mezzanine."
};
var links = [
	{
		id: "visit",
		index: "01",
		title: "Book a conversation",
		hint: "Thirty minutes, a few mornings a month",
		featured: true
	},
	{
		id: "work",
		index: "02",
		title: "Selected work",
		hint: "Three recent projects"
	},
	{
		id: "notes",
		index: "03",
		title: "Field notes",
		hint: "Short writing on making things"
	},
	{
		id: "reading",
		index: "04",
		title: "Currently reading",
		hint: "What is open on the desk"
	},
	{
		id: "letter",
		index: "05",
		title: "The Sunday letter",
		hint: "One idea, every other week"
	}
];
var projects = [
	{
		year: "2025",
		title: "Harbor",
		blurb: "Scheduling for a three-person ceramics studio. Fewer screens, one daily list, and a door schedule people actually check."
	},
	{
		year: "2024",
		title: "Northline",
		blurb: "Signage and a pocket map for a Sunday market on the Embarcadero. Type you can read in fog."
	},
	{
		year: "2023",
		title: "Field Kit",
		blurb: "A note app that opens onto a blank page and stays there. No streaks, no sidebar, no applause."
	}
];
var notes = [
	{
		kicker: "Note 12",
		title: "Loud interfaces cost attention",
		blurb: "A badge does not deserve a color just because the data changed. Most of the time, quiet is the feature."
	},
	{
		kicker: "Note 09",
		title: "Paper, still",
		blurb: "I keep a notebook for decisions that should not ship yet. If it survives a week on paper, it can become software."
	},
	{
		kicker: "Note 04",
		title: "Walking without the camera",
		blurb: "One rule for the city: look first. The waterfront is worse when every block is a thing to post."
	}
];
var books = [
	{
		title: "The Mezzanine",
		author: "Nicholson Baker",
		note: "A lunch hour, examined until it becomes a whole architecture."
	},
	{
		title: "In Praise of Shadows",
		author: "Jun'ichirō Tanizaki",
		note: "Dim rooms, lacquer, and the case for not lighting everything."
	},
	{
		title: "The Design of Everyday Things",
		author: "Don Norman",
		note: "The doors were never the point. The point is who gets blamed."
	}
];
var sections = {
	visit: {
		title: "Book a conversation",
		lede: "A half hour to look at something you are making. I keep a few mornings open — Tuesday and Thursday, Pacific time."
	},
	work: {
		title: "Selected work",
		lede: "Independent work from the last three years. Small clients, finished things, nothing padded to look bigger."
	},
	notes: {
		title: "Field notes",
		lede: "Notes from the studio. They stay short on purpose."
	},
	reading: {
		title: "Currently reading",
		lede: "Three books that are actually open, not a pile I mean to get to."
	},
	letter: {
		title: "The Sunday letter",
		lede: "One idea every other Sunday. No growth thread, no list of links you did not ask for."
	}
};
var socials = [
	{
		label: "Instagram",
		href: "https://www.instagram.com",
		icon: Instagram
	},
	{
		label: "X",
		href: "https://x.com",
		icon: XIcon
	},
	{
		label: "LinkedIn",
		href: "https://www.linkedin.com",
		icon: Linkedin
	},
	{
		label: "GitHub",
		href: "https://github.com",
		icon: Github
	}
];
function BioPage() {
	const [active, setActive] = (0, import_react.useState)(null);
	const introPlayed = (0, import_react.useRef)(false);
	const backRef = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		if (!active) return;
		backRef.current?.focus();
		const onKey = (event) => {
			if (event.key === "Escape") setActive(null);
		};
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, [active]);
	const animateHome = !introPlayed.current;
	(0, import_react.useEffect)(() => {
		introPlayed.current = true;
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "watermark-frame",
		"aria-hidden": "true",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "watermark",
			children: "AC"
		})
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
		className: "stage",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "column",
			children: active ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Detail, {
				section: active,
				backRef,
				onBack: () => setActive(null)
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Home$1, {
				animate: animateHome,
				onOpen: setActive
			})
		})
	})] });
}
function Home$1({ animate, onOpen }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: animate ? "rise" : void 0,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "avail",
					children: profile.availability
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ThemeToggle, {})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "mt-6 flex flex-col items-center text-center",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "avatar-wrap",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: avatar_default,
							alt: "Illustrated portrait of Andy Casas",
							width: 512,
							height: 512,
							className: "avatar"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "status",
							"aria-hidden": "true"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "name mt-5",
						children: profile.name
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-sm text-muted",
						children: profile.location
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "bio mt-3 max-w-xs",
						children: profile.bio
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "now mt-3 max-w-xs",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Now " }), profile.now]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
				className: "mt-6 flex items-center justify-center gap-2",
				"aria-label": "Social",
				children: [socials.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
					className: "icon-btn",
					href: item.href,
					target: "_blank",
					rel: "noreferrer",
					"aria-label": item.label,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(item.icon, {
						className: "size-5",
						strokeWidth: 1.75,
						"aria-hidden": "true"
					})
				}, item.label)), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "icon-btn",
					"aria-label": "Email",
					onClick: () => onOpen("letter"),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, {
						className: "size-5",
						strokeWidth: 1.75,
						"aria-hidden": "true"
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-6 flex flex-col gap-3",
				children: links.map((link) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					className: link.featured ? "link link-featured" : "link",
					onClick: () => onOpen(link.id),
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "idx",
							children: link.index
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "copy",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "title",
								children: link.title
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "hint",
								children: link.hint
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {
							className: "arrow",
							strokeWidth: 1.75,
							"aria-hidden": "true"
						})
					]
				}) }, link.id))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "foot mt-8 text-center",
				children: "San Francisco · personal landing"
			})
		]
	});
}
function Detail({ section, onBack, backRef }) {
	const copy = sections[section];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "detail-rise",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					ref: backRef,
					type: "button",
					className: "back-btn",
					onClick: onBack,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, {
						className: "size-4",
						strokeWidth: 1.75,
						"aria-hidden": "true"
					}), "All links"]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ThemeToggle, {})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "section-title mt-6",
				children: copy.title
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "lede mt-3",
				children: copy.lede
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-6",
				children: [
					section === "visit" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VisitForm, {}) : null,
					section === "work" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WorkList, {}) : null,
					section === "notes" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NotesList, {}) : null,
					section === "reading" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReadingList, {}) : null,
					section === "letter" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LetterForm, {}) : null
				]
			})
		]
	});
}
function WorkList() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "stack",
		children: projects.map((project) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
			className: "card",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-baseline justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: project.title }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "year",
					children: project.year
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2",
				children: project.blurb
			})]
		}, project.title))
	});
}
function NotesList() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "stack",
		children: notes.map((note) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
			className: "card",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "kicker",
					children: note.kicker
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-1",
					children: note.title
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2",
					children: note.blurb
				})
			]
		}, note.title))
	});
}
function ReadingList() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
		className: "reading",
		children: books.map((book) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: book.title }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1",
				children: book.author
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1",
				children: book.note
			})
		] }, book.title))
	});
}
function VisitForm() {
	const [name, setName] = (0, import_react.useState)("");
	const [note, setNote] = (0, import_react.useState)("");
	const [error, setError] = (0, import_react.useState)("");
	const [saved, setSaved] = (0, import_react.useState)("");
	(0, import_react.useEffect)(() => {
		try {
			const raw = localStorage.getItem("casas-visit");
			if (!raw) return;
			const parsed = JSON.parse(raw);
			if (parsed.name) setSaved(parsed.name);
		} catch {}
	}, []);
	function onSubmit(event) {
		event.preventDefault();
		const trimmed = name.trim();
		if (trimmed.length < 2) {
			setError("Add a name so I know who the morning is for.");
			return;
		}
		const payload = {
			name: trimmed,
			note: note.trim()
		};
		try {
			localStorage.setItem("casas-visit", JSON.stringify(payload));
		} catch {}
		setError("");
		setSaved(trimmed);
	}
	if (saved) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "card",
		role: "status",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", { children: [
			"Noted, ",
			saved,
			"."
		] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-2",
			children: "Tuesday morning is penciled in on this device. I’ll reply from the studio."
		})]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
		className: "stack",
		onSubmit,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "chip-row",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "chip",
					children: "Tue · 9–11am PT"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "chip",
					children: "Thu · 9–11am PT"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "field",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Name" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					className: "input",
					name: "name",
					autoComplete: "name",
					value: name,
					onChange: (event) => setName(event.target.value),
					placeholder: "Your name"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "field",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "What are you making?" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
					className: "input",
					name: "note",
					value: note,
					onChange: (event) => setNote(event.target.value),
					placeholder: "A sentence is enough"
				})]
			}),
			error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "form-error",
				role: "alert",
				children: error
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "submit",
				className: "submit",
				children: "Request a morning"
			})
		]
	});
}
function LetterForm() {
	const [email, setEmail] = (0, import_react.useState)("");
	const [error, setError] = (0, import_react.useState)("");
	const [saved, setSaved] = (0, import_react.useState)("");
	(0, import_react.useEffect)(() => {
		try {
			const existing = localStorage.getItem("casas-letter");
			if (existing) setSaved(existing);
		} catch {}
	}, []);
	function onSubmit(event) {
		event.preventDefault();
		const trimmed = email.trim();
		if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
			setError("That email looks incomplete.");
			return;
		}
		try {
			localStorage.setItem("casas-letter", trimmed);
		} catch {}
		setError("");
		setSaved(trimmed);
	}
	if (saved) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "card",
		role: "status",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "You’re on the list." }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "mt-2",
			children: [
				"The next letter goes out on a Sunday, to ",
				saved,
				"."
			]
		})]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
		className: "stack",
		onSubmit,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "field",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Email" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					className: "input",
					type: "email",
					name: "email",
					autoComplete: "email",
					inputMode: "email",
					value: email,
					onChange: (event) => setEmail(event.target.value),
					placeholder: "you@domain.com"
				})]
			}),
			error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "form-error",
				role: "alert",
				children: error
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "submit",
				className: "submit",
				children: "Send me the letter"
			})
		]
	});
}
function ThemeToggle() {
	const isDark = (0, import_react.useSyncExternalStore)(subscribeTheme, getTheme, getServerTheme) === "dark";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type: "button",
		className: "theme-btn",
		"aria-pressed": isDark,
		"aria-label": isDark ? "Switch to light theme" : "Switch to dark theme",
		onClick: () => setTheme(isDark ? "light" : "dark"),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: "theme-icon",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: isDark ? "float on" : "float off",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sun, {
					className: "size-5",
					strokeWidth: 1.75,
					"aria-hidden": "true"
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: isDark ? "off" : "on",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Moon, {
					className: "size-5",
					strokeWidth: 1.75,
					"aria-hidden": "true"
				})
			})]
		})
	});
}
function XIcon({ className }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
		viewBox: "0 0 24 24",
		className,
		"aria-hidden": "true",
		fill: "currentColor",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M14.23 10.16 22.98 1h-2.07l-7.59 7.95L7.15 1H1l9.18 12.34L1 23h2.07l8.03-8.4L16.85 23H23L14.23 10.16Zm-2.84 2.97-.93-1.2-7.4-9.72h3.18l5.97 7.72.93 1.2 7.77 10.2h-3.18l-6.34-8.2Z" })
	});
}
function Home() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BioPage, {});
}
export { Home as component };
