import {
  React,
  jsxRuntime as w,
  ReactDOM,
  StarIcon,
  WalletIcon,
} from "./template-runtime.js";
const tiktokLogo = new URL("../images/tiktok.png", import.meta.url).href;
const appleLogo = new URL("../images/apple.png", import.meta.url).href;
const offer = new URL("https://linkthem.net/?offer_id=5660&aff_id=17017");
const source = new URLSearchParams(location.search).get("source");
if (source) offer.searchParams.set("source", source);
const languages = {
  en: {
    headline1: "Earn Money",
    headline2: "for Scrolling",
    subtitle: "Turn your screen time into cash.",
    earningsPill: "Earn up to",
    earningsPillAmount: "£1,300 / Week",
    ageTitle: "How old are you?",
    age18Plus: "I'm 18 years or older",
    age18PlusDesc: "Apple Pay",
    age18PlusPayments: "",
    ageUnder18: "I'm under 18",
    ageUnder18Desc: "Participation is open to ages 18 and up.",
    calculatorTitle: "EARNINGS CALCULATOR",
    hoursPerDay: "Hrs/Day",
    weekly: "WEEKLY",
    monthly: "MONTHLY",
    calculatorDisclaimer: "*Estimate based on average user earnings",
    howToStart: "HOW TO GET STARTED",
    step1Title: "Add the wallet pass",
    step1Desc: "Add EarnCashUp to Apple Wallet on the next page.",
    step1Button: "Get the wallet pass",
    step2Title: "Register & Unlock Offers",
    step2Desc: "Create a free account and complete",
    step2Highlight: "2 offers",
    step2DescEnd: ' to unlock the TikTok "Scroll & Earn" feature.',
    step2Badge: "IMPORTANT",
    step3Title: "Get paid with Apple Pay",
    step3Desc: "Receive up to €500 after the offers are reviewed.",
    platforms: "Apple Wallet",
    rating: "4.8",
    ratingCount: "251k Reviews",
    ctaButton: "Get the wallet pass",
    notAffiliated: "Ages 18 and up. Independent of TikTok. Results may vary.",
  },
  nl: {
    headline1: "Word Betaald",
    headline2: "voor het scrollen",
    subtitle: "Maak van je schermtijd geld.",
    earningsPill: "Verdien tot",
    earningsPillAmount: "1.500€ / Week",
    ageTitle: "Hoe oud ben je?",
    age18Plus: "Ik ben 18 jaar of ouder",
    age18PlusDesc: "Apple Pay",
    age18PlusPayments: "",
    ageUnder18: "Ik ben jonger dan 18",
    ageUnder18Desc: "Deelname vanaf 18 jaar.",
    calculatorTitle: "VERDIENST-CALCULATOR",
    hoursPerDay: "Uur/Dag",
    weekly: "WEKELIJKS",
    monthly: "MAANDELIJKS",
    calculatorDisclaimer:
      "*Schatting op basis van gemiddelde gebruikersinkomsten",
    howToStart: "ZO BEGIN JE",
    step1Title: "Voeg de walletpas toe",
    step1Desc: "Voeg EarnCashUp op de volgende pagina toe aan Apple Wallet.",
    step1Button: "Haal de walletpas",
    step2Title: "Registreren & Aanbiedingen Vrijspelen",
    step2Desc: "Erledige",
    step2Highlight: "2 Upgaven",
    step2DescEnd: " un de Instelling warrt sofort aktiviert – dat lohnt sik!",
    step2Badge: "BELANGRIJK",
    step3Title: "Ontvang je uitbetaling met Apple Pay",
    step3Desc: "Ontvang tot € 500 nadat de aanbiedingen zijn gecontroleerd.",
    platforms: "Apple Wallet",
    rating: "4.8",
    ratingCount: "251k Beoordelingen",
    ctaButton: "Haal de walletpas",
    notAffiliated: "Vanaf 18 jaar. Onafhankelijk van TikTok. Resultaten kunnen variëren.",
  },
  de: {
    headline1: "Verdiene Geld",
    headline2: "fürs Scrollen",
    subtitle: "Verwandle deine Bildschirmzeit in Geld.",
    earningsPill: "Verdiene bis zu",
    earningsPillAmount: "1.500€ / Woche",
    ageTitle: "Wie alt bist du?",
    age18Plus: "Ich bin 18 Jahre oder älter",
    age18PlusDesc: "Apple Pay",
    age18PlusPayments: "",
    ageUnder18: "Ich bin unter 18",
    ageUnder18Desc: "Teilnahme ab 18 Jahren.",
    calculatorTitle: "VERDIENST-RECHNER",
    hoursPerDay: "Std/Tag",
    weekly: "WÖCHENTLICH",
    monthly: "MONATLICH",
    calculatorDisclaimer:
      "*Schätzung basierend auf durchschnittlichen Nutzerverdiensten",
    howToStart: "SO STARTEST DU",
    step1Title: "Wallet-Pass hinzufügen",
    step1Desc: "Füge EarnCashUp auf der nächsten Seite zu Apple Wallet hinzu.",
    step1Button: "Wallet-Pass holen",
    step2Title: "Einstellung freischalten:",
    step2Desc: "Erledige",
    step2Highlight: "2 Aufgaben",
    step2DescEnd:
      " und die Einstellung wird automatisch aktiviert – es lohnt sich!",
    step2Badge: "WICHTIG",
    step3Title: "Auszahlung mit Apple Pay erhalten",
    step3Desc: "Bis zu 500 € nach Prüfung der Angebote erhalten.",
    platforms: "Apple Wallet",
    rating: "4.8",
    ratingCount: "251k Bewertungen",
    ctaButton: "Wallet-Pass holen",
    notAffiliated: "Ab 18 Jahren. Unabhängig von TikTok. Ergebnisse können variieren.",
  },
};
const yE = [
    { hours: 1, weekly: 188, monthly: 808 },
    { hours: 2, weekly: 376, monthly: 1616 },
    { hours: 3, weekly: 564, monthly: 2424 },
    { hours: 4, weekly: 752, monthly: 3232 },
    { hours: 5, weekly: 940, monthly: 4040 },
  ],
  wE = [
    { hours: 1, weekly: 160, monthly: 690 },
    { hours: 2, weekly: 320, monthly: 1380 },
    { hours: 3, weekly: 480, monthly: 2070 },
    { hours: 4, weekly: 640, monthly: 2760 },
    { hours: 5, weekly: 800, monthly: 3450 },
  ];

function LandingPage({ locale }) {
  const t = languages[locale];
  const [page, setPage] = React.useState(1);
  const [hoursIndex, setHoursIndex] = React.useState(0);
  const currency = locale === "en" ? "£" : "€";
  const estimate = (locale === "en" ? wE : yE)[hoursIndex];
  function showSteps() {
    setPage(2);
    window.scrollTo({ top: 0, behavior: "instant" });
  }
  const header = w.jsxs("header", {
    className: "brand-row",
    children: [
      w.jsx("img", { className: "tiktok-mark", src: tiktokLogo, alt: "TikTok" }),
      w.jsx("span", { className: "brand-divider", "aria-hidden": true, children: "×" }),
      w.jsxs("span", {
        className: "pay-mark",
        children: [
          w.jsx("img", { src: appleLogo, alt: "Apple" }),
          w.jsx("span", { children: "Pay" }),
        ],
      }),
    ],
  });
  return w.jsxs("div", {
    className:
      "min-h-screen min-h-[100dvh] bg-background flex flex-col max-w-md mx-auto relative font-landing-body",
    style: { minHeight: "-webkit-fill-available" },
    children: [
      page === 1
        ? w.jsxs("div", {
            className: "flex flex-col flex-1 px-5 pb-6",
            children: [
              header,
              w.jsxs("div", {
                className: "mt-7 text-center",
                children: [
                  w.jsx("h1", {
                    className: `font-landing-heading text-foreground leading-[1.1] tracking-tight font-black text-4xl`,
                    children: t.headline1,
                  }),
                  w.jsx("h1", {
                    className:
                      "font-landing-heading leading-[1.1] tracking-tight font-black",
                    children: w.jsx("span", {
                      className: `text-gradient text-4xl`,
                      children: t.headline2,
                    }),
                  }),
                  w.jsx("p", {
                    className: "text-[13px] text-muted-foreground mt-2",
                    children: t.subtitle,
                  }),
                ],
              }),
              w.jsx("div", {
                className: "mt-5 flex justify-center",
                children: w.jsxs("div", {
                  className:
                    "inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full bg-card border border-card-border/50",
                  children: [
                    w.jsx("span", {
                      className: "text-[13px] text-muted-foreground",
                      children: t.earningsPill,
                    }),
                    w.jsx("span", {
                      className: "text-[14px] font-bold text-primary",
                      children: t.earningsPillAmount,
                    }),
                    w.jsx("div", {
                      "aria-hidden": true,
                      className:
                        "w-5 h-5 rounded-full border border-muted-foreground/30 flex items-center justify-center",
                      children: w.jsx("div", {
                        className: "w-2 h-2 rounded-full bg-muted-foreground/40",
                      }),
                    }),
                  ],
                }),
              }),
              w.jsxs("div", {
                className: "mt-8",
                children: [
                  w.jsx("h2", {
                    className:
                      "text-[18px] font-bold text-foreground text-center mb-4",
                    children: t.ageTitle,
                  }),
                  w.jsxs("div", {
                    className: "space-y-2.5",
                    children: [
                      w.jsxs("button", {
                        onClick: showSteps,
                        className:
                          "w-full flex items-center justify-between p-4 rounded-2xl bg-card border border-card-border/50 text-left transition-all active:scale-[0.98] hover:border-primary/30",
                        children: [
                          w.jsxs("div", {
                            className: "pr-4",
                            children: [
                              w.jsx("p", {
                                className:
                                  "text-[15px] font-bold text-foreground",
                                children: t.age18Plus,
                              }),
                              w.jsxs("p", {
                                className:
                                  "text-[12px] text-muted-foreground mt-0.5",
                                children: [
                                  w.jsx("span", {
                                    className: "text-primary font-semibold",
                                    children: t.age18PlusDesc,
                                  }),
                                  t.age18PlusPayments,
                                ],
                              }),
                            ],
                          }),
                          w.jsx("div", {
                            className:
                              "w-6 h-6 rounded-full border-2 border-muted-foreground/30 flex-shrink-0",
                          }),
                        ],
                      }),
                      w.jsxs("button", {
                        onClick: showSteps,
                        className:
                          "w-full flex items-center justify-between p-4 rounded-2xl bg-card border border-card-border/50 text-left transition-all active:scale-[0.98] hover:border-primary/30",
                        children: [
                          w.jsxs("div", {
                            className: "pr-4",
                            children: [
                              w.jsx("p", {
                                className:
                                  "text-[15px] font-bold text-foreground",
                                children: t.ageUnder18,
                              }),
                              w.jsx("p", {
                                className:
                                  "text-[12px] text-muted-foreground mt-0.5",
                                children: t.ageUnder18Desc,
                              }),
                            ],
                          }),
                          w.jsx("div", {
                            className:
                              "w-6 h-6 rounded-full border-2 border-muted-foreground/30 flex-shrink-0",
                          }),
                        ],
                      }),
                    ],
                  }),
                ],
              }),
              w.jsx("div", {
                className: "mt-8",
                children: w.jsxs("div", {
                  className:
                    "rounded-2xl bg-card border border-card-border/50 p-5",
                  children: [
                    w.jsxs("div", {
                      className: "flex items-center justify-between mb-4",
                      children: [
                        w.jsx("span", {
                          className:
                            "text-[11px] font-bold text-muted-foreground tracking-[0.15em]",
                          children: t.calculatorTitle,
                        }),
                        w.jsxs("span", {
                          className: "text-[13px]",
                          children: [
                            w.jsx("span", {
                              className: "text-primary font-bold",
                              children: estimate.hours,
                            }),
                            w.jsxs("span", {
                              className: "text-muted-foreground",
                              children: [" ", t.hoursPerDay],
                            }),
                          ],
                        }),
                      ],
                    }),
                    w.jsx("input", {
                      type: "range",
                      "aria-label": t.hoursPerDay,
                      min: "0",
                      max: "4",
                      step: "1",
                      value: hoursIndex,
                      onChange: (k) => setHoursIndex(parseInt(k.target.value)),
                      className: `w-full h-1 bg-muted rounded-full appearance-none cursor-pointer mb-5
                    [&::-webkit-slider-thumb]:appearance-none
                    [&::-webkit-slider-thumb]:w-5
                    [&::-webkit-slider-thumb]:h-5
                    [&::-webkit-slider-thumb]:rounded-full
                    [&::-webkit-slider-thumb]:bg-foreground
                    [&::-webkit-slider-thumb]:cursor-pointer
                    [&::-webkit-slider-thumb]:shadow-[0_0_10px_rgba(255,255,255,0.3)]
                  `,
                    }),
                    w.jsxs("div", {
                      className: "flex justify-between",
                      children: [
                        w.jsxs("div", {
                          className: "text-center",
                          children: [
                            w.jsx("p", {
                              className:
                                "text-[10px] text-muted-foreground tracking-[0.15em] mb-1",
                              children: t.weekly,
                            }),
                            w.jsxs("p", {
                              className: "text-[28px] font-bold text-primary",
                              children: [currency, estimate.weekly],
                            }),
                          ],
                        }),
                        w.jsxs("div", {
                          className: "text-center",
                          children: [
                            w.jsx("p", {
                              className:
                                "text-[10px] text-muted-foreground tracking-[0.15em] mb-1",
                              children: t.monthly,
                            }),
                            w.jsxs("p", {
                              className: "text-[32px] font-bold text-primary",
                              children: [currency, estimate.monthly],
                            }),
                          ],
                        }),
                      ],
                    }),
                    w.jsx("p", {
                      className:
                        "text-[9px] text-muted-foreground text-center mt-4",
                      children: t.calculatorDisclaimer,
                    }),
                  ],
                }),
              }),
              w.jsx("div", { className: "flex-1 min-h-4" }),
              w.jsxs("div", {
                className: "flex items-center justify-center gap-2 mb-4 pb-16",
                children: [
                  w.jsx("div", {
                    className: "flex",
                    children: [1, 2, 3, 4, 5].map((k) =>
                      w.jsx(
                        StarIcon,
                        {
                          className: "w-4 h-4 text-yellow-400 fill-yellow-400",
                        },
                        k,
                      ),
                    ),
                  }),
                  w.jsx("span", {
                    className: "text-[13px] font-bold text-foreground",
                    children: t.rating,
                  }),
                  w.jsxs("span", {
                    className: "text-[11px] text-muted-foreground",
                    children: ["· ", t.ratingCount],
                  }),
                ],
              }),
            ],
          })
        : w.jsxs("div", {
            className: "flex flex-col flex-1 px-5 pb-6",
            children: [
              header,
              w.jsxs("div", {
                className: "mt-7 text-center",
                children: [
                  w.jsx("h1", {
                    className: `font-landing-heading text-foreground leading-[1.1] tracking-tight font-black text-4xl`,
                    children: t.headline1,
                  }),
                  w.jsx("h1", {
                    className:
                      "font-landing-heading leading-[1.1] tracking-tight font-black",
                    children: w.jsx("span", {
                      className: `text-gradient text-4xl`,
                      children: t.headline2,
                    }),
                  }),
                  w.jsx("p", {
                    className: "text-[13px] text-muted-foreground mt-2",
                    children: t.subtitle,
                  }),
                ],
              }),
              w.jsx("div", {
                className: "mt-5 flex justify-center",
                children: w.jsxs("div", {
                  className:
                    "inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full bg-card border border-card-border/50",
                  children: [
                    w.jsx("span", {
                      className: "text-[13px] text-muted-foreground",
                      children: t.earningsPill,
                    }),
                    w.jsx("span", {
                      className: "text-[14px] font-bold text-primary",
                      children: t.earningsPillAmount,
                    }),
                    w.jsx("div", {
                      "aria-hidden": true,
                      className:
                        "w-5 h-5 rounded-full border border-muted-foreground/30 flex items-center justify-center",
                      children: w.jsx("div", {
                        className: "w-2 h-2 rounded-full bg-muted-foreground/40",
                      }),
                    }),
                  ],
                }),
              }),
              w.jsx("p", {
                className:
                  "text-[10px] tracking-[0.2em] uppercase text-muted-foreground font-bold text-center mt-7 mb-4",
                children: t.howToStart,
              }),
              w.jsxs("div", {
                className: "space-y-2.5",
                children: [
                  w.jsx("div", {
                    className:
                      "rounded-2xl bg-card border border-card-border/50 p-4",
                    children: w.jsxs("div", {
                      className: "flex items-start gap-3.5",
                      children: [
                        w.jsx("div", {
                          className:
                            "step-number w-10 h-10 rounded-full flex items-center justify-center text-[15px] font-bold flex-shrink-0 mt-0.5",
                          children: "1",
                        }),
                        w.jsxs("div", {
                          children: [
                            w.jsx("p", {
                              className:
                                "text-[16px] font-bold text-foreground",
                              children: t.step1Title,
                            }),
                            w.jsx("p", {
                              className:
                                "text-[12px] text-muted-foreground mt-1 leading-relaxed",
                              children: t.step1Desc,
                            }),
                            w.jsx("a", {
                              href: offer.href,
                              rel: "sponsored",
                              className:
                                "inline-block mt-3 px-4 py-2 rounded-xl border border-primary/40 bg-primary/[0.08] text-[11px] font-bold text-primary tracking-[0.1em] transition-all active:scale-[0.97] disabled:opacity-60",
                              children: t.step1Button,
                            }),
                          ],
                        }),
                      ],
                    }),
                  }),
                  w.jsxs("div", {
                    className:
                      "rounded-2xl bg-card border-2 border-primary/40 p-4 relative ring-1 ring-primary/10",
                    children: [
                      w.jsx("div", {
                        className:
                          "absolute -top-2.5 right-4 px-2.5 py-0.5 rounded-md bg-primary text-[9px] font-bold text-primary-foreground tracking-[0.1em]",
                        children: t.step2Badge,
                      }),
                      w.jsxs("div", {
                        className: "flex items-start gap-3.5",
                        children: [
                          w.jsx("div", {
                            className:
                              "step-number w-10 h-10 rounded-full flex items-center justify-center text-[15px] font-bold flex-shrink-0 mt-0.5",
                            children: "2",
                          }),
                          w.jsxs("div", {
                            children: [
                              w.jsx("p", {
                                className:
                                  "text-[16px] font-bold text-foreground",
                                children: t.step2Title,
                              }),
                              w.jsxs("p", {
                                className:
                                  "text-[13px] text-muted-foreground mt-1 leading-relaxed",
                                children: [
                                  t.step2Desc,
                                  " ",
                                  w.jsx("span", {
                                    className: "text-primary font-bold",
                                    children: t.step2Highlight,
                                  }),
                                  t.step2DescEnd,
                                ],
                              }),
                            ],
                          }),
                        ],
                      }),
                    ],
                  }),
                  w.jsx("div", {
                    className:
                      "rounded-2xl bg-card border border-card-border/50 p-4",
                    children: w.jsxs("div", {
                      className: "flex items-start gap-3.5",
                      children: [
                        w.jsx("div", {
                          className:
                            "step-number w-10 h-10 rounded-full flex items-center justify-center text-[15px] font-bold flex-shrink-0 mt-0.5",
                          children: "3",
                        }),
                        w.jsxs("div", {
                          children: [
                            w.jsx("p", {
                              className:
                                "text-[16px] font-bold text-foreground",
                              children: t.step3Title,
                            }),
                            w.jsxs("p", {
                              className:
                                "text-[12px] text-muted-foreground mt-1 leading-relaxed",
                              children: t.step3Desc,
                            }),
                          ],
                        }),
                      ],
                    }),
                  }),
                ],
              }),
              w.jsx("div", { className: "flex-1 min-h-4" }),
              w.jsxs("div", {
                className: "mt-6",
                children: [
                  w.jsx("p", {
                    className:
                      "text-[11px] text-muted-foreground text-center mb-3",
                    children: t.platforms,
                  }),
                  w.jsxs("div", {
                    className: "flex items-center justify-center gap-2 mb-3",
                    children: [
                      w.jsx("div", {
                        className: "flex",
                        children: [1, 2, 3, 4, 5].map((k) =>
                          w.jsx(
                            StarIcon,
                            {
                              className:
                                "w-4 h-4 text-yellow-400 fill-yellow-400",
                            },
                            k,
                          ),
                        ),
                      }),
                      w.jsx("span", {
                        className: "text-[13px] font-bold text-foreground",
                        children: t.rating,
                      }),
                      w.jsxs("span", {
                        className: "text-[11px] text-muted-foreground",
                        children: ["· ", t.ratingCount],
                      }),
                    ],
                  }),
                  w.jsx("p", {
                    className: "footer-note",
                    children: t.notAffiliated,
                  }),
                  w.jsx("div", { className: "pb-16" }),
                ],
              }),
            ],
          }),
      page === 2 &&
        w.jsx("div", {
          className:
            "fixed bottom-0 left-0 right-0 px-5 pb-5 pt-3 bg-gradient-to-t from-background via-background/95 to-transparent z-50 max-w-md mx-auto",
          children: w.jsx("a", {
            href: offer.href,
            rel: "sponsored",
            className:
              "offer-cta w-full py-4 rounded-2xl text-[15px] font-bold flex items-center justify-center gap-2 active:scale-[0.98] transition-transform",
            children: w.jsxs(w.Fragment, {
              children: [
                w.jsx(WalletIcon, { className: "w-5 h-5" }),
                t.ctaButton,
              ],
            }),
          }),
        }),
    ],
  });
}
const locale = document.documentElement.lang;
ReactDOM(document.getElementById("root")).render(
  w.jsx(LandingPage, { locale }),
);
