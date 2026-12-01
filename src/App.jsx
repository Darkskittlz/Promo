import { useEffect, useMemo, useState } from "react";
import ProfileStarfield from "./ProfileStarfield.jsx";

const PROFILE_ID = "699e486408e61a687b7dd11e";
const PROFILE_URL = `https://cosmate.app/profile/${PROFILE_ID}`;

const THEMES = {
   obsidian: {
      name: "Obsidian Void",
      accent: "#e879f9",
      glow: "rgba(232, 121, 249, 0.35)",
      bg: "radial-gradient(circle at 50% 0%, rgba(168, 85, 247, 0.24), transparent 55%), #09090b",
      surface: "rgba(24, 24, 28, 0.92)",
   },
   lavender: {
      name: "Mystic Lavender",
      accent: "#c084fc",
      glow: "rgba(192, 132, 252, 0.35)",
      bg: "radial-gradient(circle at 50% 0%, rgba(192, 132, 252, 0.32), transparent 55%), #160d29",
      surface: "rgba(38, 20, 76, 0.9)",
   },
   sky: {
      name: "Aoba Sky",
      accent: "#38bdf8",
      glow: "rgba(56, 189, 248, 0.35)",
      bg: "radial-gradient(circle at 50% 0%, rgba(56, 189, 248, 0.28), transparent 55%), #08192b",
      surface: "rgba(12, 46, 78, 0.9)",
   },
   sakura: {
      name: "Sakura Glow",
      accent: "#f472b6",
      glow: "rgba(244, 114, 182, 0.35)",
      bg: "radial-gradient(circle at 50% 0%, rgba(244, 114, 182, 0.3), transparent 55%), #220b1b",
      surface: "rgba(64, 15, 44, 0.9)",
   },
};

const FEATURES = [
   {
      tag: "01 • 10% PLATFORM CUT",
      title: "Keep 90% — Half of OnlyFans’ Cut",
      image: "/payout.png",
      imageAlt: "Cosmate payout screen showing creator earnings",
      body: "Traditional platforms skim up to 20% of what you earn. Cosmate only takes a 10% platform fee so you keep 90% of your hard-earned revenue.",
   },
   {
      tag: "02 • MYSPACE-STYLE CUSTOMIZATION",
      title: "Customizable Profiles Like Myspace",
      video: "/profileCustomize.mp4",
      imageAlt: "Customizable Cosmate creator profile showcase",
      body: "Make your page unmistakably yours instead of a cookie-cutter template—style your vibe, switch themes, and express your persona your way.",
   },
   {
      tag: "03 • COSMATE OF THE MONTH",
      title: "Monthly Spotlight at the Top of the Site",
      image: "/cosmateOfTheMonth.png",
      imageAlt: "Cosmate of the Month spotlight feature",
      body: "Every new month, a new Cosmate is chosen to claim top billing at the top of the website—putting fresh faces and standout creators front and center.",
   },
   {
      tag: "04 • ADULT-FRIENDLY",
      title: "Built to Be Adult-Friendly",
      image: "/adult.png",
      body: "Create and monetize adult-friendly content without walking on eggshells around sudden policy whiplash or arbitrary takedowns.",
   },
   {
      tag: "05 • INSTANT CASHOUTS",
      title: "Instant Cashouts — No 2–3 Day Wait",
      image: "/maxPayout.png",
      imageAlt: "Instant creator cashout interface",
      body: "Skip the 2–3 day bank clearing limbo. Access your payouts fast instead of waiting around for traditional payment rails to catch up.",
   },
   {
      tag: "06 • DETAILED ANALYTICS",
      title: "Detailed Analytics Across Time & Revenue",
      image: "/analytics.png",
      imageAlt:
         "Cosmate analytics chart showing Posts, Messages, Timeouts, Followers, and USDC revenue",
      body: "Track Week, Month, Year, and All-Time trends across Posts, Messages, Timeouts, Followers, and Post, Message, and Timeout Revenue in USDC.",
   },
   {
      tag: "07 • PRICING FREEDOM & MASS DMs",
      title: "Charge As Much As You Want & Mass Message",
      image: "/massMessaging.png",
      imageAlt:
         "Cosmate Compose Message interface with locked media previews, pricing, and recipient groups",
      body: "Set your own value on posts, messages, and access—and schedule locked media drops or targeted mass messages to followers and custom groups.",
   },
   {
      tag: "08 • QUEUE PAGE",
      title: "Visual Calendar Queue Page",
      image: "/queue.png",
      imageAlt:
         "Cosmate November 2026 calendar queue showing scheduled posts and queued items",
      body: "Plan and schedule ahead on a clean calendar view—organize Mass Messages, Posts, and Queued drops so your feed stays active even when you’re offline.",
   },
   {
      tag: "09 • DECENTRALIZED & PRIVATE",
      title: "Decentralized, Private & Dollar-to-USDC",
      image: "/checkoutReceipt.png",
      imageAlt: "Cosmate USDC payment and checkout receipt",
      body: "Built around privacy and decentralization using US Dollar Coin (USDC)—convert dollars to USDC for more private, direct payouts without traditional middlemen.",
   },
];

const isFuturePost = (post) => {
   if (post?.queued || post?.status === "queued") return true;
   if (!post?.postDate) return false;
   const postTime = new Date(post.postDate).getTime();
   if (Number.isNaN(postTime)) return false;
   return postTime > Date.now();
};

const truncateText = (text, maxLength = 21) =>
   text && text.length > maxLength ? `${text.slice(0, maxLength - 3)}...` : text;

function App() {
   const [activeTheme, setActiveTheme] = useState("obsidian");
   const [votes, setVotes] = useState(3);
   const [viewMode, setViewMode] = useState("card"); // "card" | "iframe"
   const [iframeError, setIframeError] = useState(false);

   // Profile identity fields (Pic, Username, Location)
   const [personaName, setPersonaName] = useState("AliceMeowz");
   const [personaLocation, setPersonaLocation] = useState("Neverland");
   const [personaAvatar, setPersonaAvatar] = useState("/aliceModel.jpg");
   const [isFollowing, setIsFollowing] = useState("");

   const [selectedLabels, setSelectedLabels] = useState([]);
   const [clickedLabel, setClickedLabel] = useState("");
   const [showQueuedPreview, setShowQueuedPreview] = useState(false);

   const theme = THEMES[activeTheme];

   const handleLabelSelect = (label) => {
      setClickedLabel(label);
      setSelectedLabels((prev) =>
         prev.includes(label)
            ? prev.filter((item) => item !== label)
            : [...prev, label],
      );
      setTimeout(() => {
         setClickedLabel((current) => (current === label ? "" : current));
      }, 220);
   };

   return (
      <div
         className="min-h-screen w-full px-5 py-12 text-zinc-100 transition-[background] duration-300"
         style={{
            background: theme.bg,
            "--accent": theme.accent,
            "--glow": theme.glow,
            "--surface": theme.surface,
         }}
      >
         <style>{`
            @keyframes cosmateFloat {
               0%, 100% { transform: translateY(0px); }
               50% { transform: translateY(-7px); }
            }
            @keyframes cosmateRainbow {
               0% { background-position: 0% 50%; }
               50% { background-position: 100% 50%; }
               100% { background-position: 0% 50%; }
            }
            @keyframes cosmateAura {
               0%, 100% { transform: scale(0.97); opacity: 0.8; }
               50% { transform: scale(1.08); opacity: 1; }
            }
            @keyframes cosmateShine {
               0% { left: -65%; }
               55%, 100% { left: 145%; }
            }
            @keyframes cosmateSparkle {
               0%, 100% { transform: scale(0.45) rotate(0deg); opacity: 0.25; }
               50% { transform: scale(1.35) rotate(180deg); opacity: 1; }
            }
            @keyframes cosmateChipBounce {
               0% { transform: scale(1); }
               50% { transform: scale(1.14); }
               100% { transform: scale(1.04); }
            }
         `}</style>

         <div className="mx-auto max-w-5xl">
            {/* HERO & PROFILE SANDBOX */}
            <header className="mb-14 text-center">
               <div className="mb-2 flex justify-center">
                  <img
                     src="/cosmateNoBG.png"
                     alt="Cosmate"
                     className="h-96 w-auto object-contain"
                     style={{
                        filter: "drop-shadow(0 0 24px var(--glow))",
                     }}
                  />
               </div>

               <div className="relative mx-auto mt-4 mb-6 max-w-2xl overflow-visible rounded-2xl">
                  {/* Soft rainbow glow behind the box */}
                  <div
                     aria-hidden="true"
                     className="pointer-events-none absolute -inset-2 rounded-3xl opacity-50 blur-xl"
                     style={{
                        backgroundImage:
                           "linear-gradient(120deg, #ff2a55, #ff9900, #ffee00, #00ff66, #00d2ff, #7b2cbf)",
                     }}
                  />

                  {/* Brighter edge aura right behind the border */}
                  <div
                     aria-hidden="true"
                     className="pointer-events-none absolute -inset-[2px] rounded-2xl opacity-90 blur-sm"
                     style={{
                        backgroundImage:
                           "linear-gradient(120deg, #ff2a55, #ff9900, #ffee00, #00ff66, #00d2ff, #7b2cbf)",
                     }}
                  />

                  {/* Static rainbow border + dark glass card */}
                  <div
                     className="relative z-10 rounded-2xl p-[2px]"
                     style={{
                        backgroundImage:
                           "linear-gradient(120deg, #ff2a55, #ff9900, #ffee00, #00ff66, #00d2ff, #7b2cbf)",
                     }}
                  >
                     <div className="rounded-[14px] bg-[#08080e]/95 px-6 py-5 text-center backdrop-blur-md">
                        <p
                           className="mb-4 text-lg font-extrabold tracking-tight text-white sm:text-xl"
                           style={{
                              textShadow:
                                 "0 0 14px color-mix(in srgb, var(--accent) 45%, transparent)",
                           }}
                        >
                           A content creator platform that puts the needs of the creator
                           first!
                        </p>
                        <p className="mx-auto text-base leading-relaxed text-zinc-300">
                           A customizable cosplay and creator platform combining a 3D
                           anime entry portal, live HTML/CSS profile editors, a batch
                           media Vault, and Top 10 rankings.
                        </p>
                     </div>
                  </div>
               </div>
               <div
                  className="mx-auto max-w-2xl rounded-2xl border border-[var(--accent)] p-6 text-left backdrop-blur-md"
                  style={{
                     background: "var(--surface)",
                     boxShadow: "0 18px 48px rgba(0, 0, 0, 0.5), 0 0 24px var(--glow)",
                  }}
               >
                  {/* Theme Swatches */}
                  <div className="mb-3 border-b border-white/10 pb-2">
                     <div className="flex flex-wrap items-center justify-between gap-3">
                        <span className="text-xl font-bold text-zinc-200">Profile</span>

                        <div className="flex flex-wrap items-center gap-2">
                           {Object.entries(THEMES).map(([key, item]) => {
                              const isSelected = activeTheme === key;
                              return (
                                 <button
                                    key={key}
                                    type="button"
                                    onClick={() => setActiveTheme(key)}
                                    className={`inline-flex cursor-pointer items-center gap-2 rounded-full border px-3 py-1 text-xs font-semibold text-zinc-100 transition duration-150 hover:-translate-y-0.5 ${isSelected
                                          ? "bg-white/15"
                                          : "border-white/15 bg-black/35 hover:border-white/40"
                                       }`}
                                    style={{
                                       borderColor: isSelected ? item.accent : undefined,
                                       boxShadow: isSelected
                                          ? `0 0 14px ${item.accent}`
                                          : undefined,
                                    }}
                                 >
                                    <span
                                       className="h-2.5 w-2.5 shrink-0 rounded-full"
                                       style={{ backgroundColor: item.accent }}
                                    />
                                    <span>{item.name.split(" ")[0]}</span>
                                 </button>
                              );
                           })}
                        </div>
                     </div>

                     <div className="mt-1 flex items-center justify-between">
                        <a
                           href={PROFILE_URL}
                           target="_blank"
                           rel="noopener noreferrer"
                           className="
                              group
                              mt-3
                              inline-flex
                              max-w-full
                              items-center
                              rounded-md
                              border
                              border-white/10
                              bg-black/50
                              transition
                              hover:border-[var(--accent)]
                              hover:bg-black/75
                           "
                        >
                           <code className="truncate font-mono text-xs text-green-400 group-hover:underline">
                              {PROFILE_URL}
                           </code>
                        </a>
                     </div>
                  </div>

                  {/* DEMO PROFILE CARD WITH TSPARTICLES STARFIELD */}
                  <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-[#040406] p-5 sm:p-6">
                     <ProfileStarfield
                        id="cosmate-demo-stars"
                        accentColor={theme.accent}
                     />

                     <div className="relative z-10">
                        {/* Top Row: Large Circular Avatar + Top-Right Flag Badge */}
                        <div className="flex items-start justify-between gap-4">
                           <img
                              src={personaAvatar}
                              alt={personaName || "Alice"}
                              className="
                                 shrink-0
                                 rounded-full
                                 border-2
                                 border-white/25
                                 bg-zinc-900
                                 object-cover
                                 shadow-xl
                                 sm:h-36
                                 sm:w-36
                              "
                           />
                        </div>

                        {/* Name + Gold Tier Pill + Followers Pill */}
                        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                           <div className="flex flex-wrap items-center gap-3">
                              <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                                 {personaName || "Alice"}
                              </h2>

                              <span
                                 className="inline-flex items-center gap-3 rounded-full px-4 py-1.5 text-xs font-bold text-white sm:text-sm"
                                 style={{
                                    background:
                                       "linear-gradient(90deg, #e09f1f 0%, #c88614 100%)",
                                    boxShadow: "0 0 22px rgba(224, 159, 31, 0.45)",
                                 }}
                              >
                                 <span>Gold Tier #1</span>
                                 <span>{votes} Votes</span>
                              </span>
                           </div>

                           <span
                              className="inline-flex items-center rounded-full px-4 py-1.5 text-xs font-semibold text-white sm:text-sm"
                              style={{
                                 background:
                                    "linear-gradient(90deg, #b620c7 0%, #8e18a8 100%)",
                              }}
                           >
                              Followers: 12
                           </span>
                        </div>

                        {/* Follow & Vote Action Pills */}
                        <div className="mt-3 flex flex-wrap items-center gap-2.5">
                           <button
                              type="button"
                              onClick={() => setIsFollowing((prev) => !prev)}
                              className="cursor-pointer rounded-full px-4 py-1.5 text-xs font-bold text-white transition hover:brightness-110 sm:text-sm"
                              style={{
                                 backgroundColor: isFollowing ? "#10b981" : "#059669",
                              }}
                           >
                              {isFollowing
                                 ? `You are Following ${personaName || "Alice"}`
                                 : `Follow ${personaName || "Alice"}`}
                           </button>

                           <button
                              type="button"
                              onClick={() => setVotes((prev) => prev + 1)}
                              className="cursor-pointer rounded-full border border-fuchsia-500 bg-black/70 px-4 py-1.5 text-xs font-extrabold tracking-wide text-white uppercase transition hover:bg-fuchsia-500/20 sm:text-sm"
                           >
                              VOTE FOR {(personaName || "ALICE").toUpperCase()}
                           </button>
                        </div>

                        {/* Location Line */}
                        <div className="mt-3.5 flex items-center gap-2 text-sm text-zinc-100 sm:text-base">
                           <img
                              src="/location-pin.png"
                              alt=""
                              aria-hidden="true"
                              className="h-4 w-4 shrink-0 object-contain"
                           />
                           <span>{personaLocation || "In your pocket <3"}</span>
                        </div>

                        {/* Social Icons Dock */}
                        <div className="mt-4 inline-flex flex-wrap items-center gap-2.5 rounded-2xl border border-white/10 bg-zinc-900/90 px-3.5 py-2.5">
                           <a
                              href="https://discord.com"
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label="Discord"
                              className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-xl transition hover:scale-105"
                           >
                              <img
                                 src="/discord.png"
                                 alt="Discord"
                                 className="h-full w-full object-contain"
                              />
                           </a>
                           <a
                              href="https://instagram.com"
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label="Instagram"
                              className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-xl transition hover:scale-105"
                           >
                              <img
                                 src="/instagram.png"
                                 alt="Instagram"
                                 className="h-full w-full object-contain"
                              />
                           </a>
                           <a
                              href="https://snapchat.com"
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label="Snapchat"
                              className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-xl transition hover:scale-105"
                           >
                              <img
                                 src="/snapchat.png"
                                 alt="Snapchat"
                                 className="h-full w-full object-contain"
                              />
                           </a>
                           <a
                              href="https://x.com"
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label="X"
                              className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-xl transition hover:scale-105"
                           >
                              <img
                                 src="/X.png"
                                 alt="X"
                                 className="h-full w-full object-contain"
                              />
                           </a>
                           <a
                              href="https://youtube.com"
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label="YouTube"
                              className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-xl transition hover:scale-105"
                           >
                              <img
                                 src="/youtube.png"
                                 alt="YouTube"
                                 className="h-full w-full object-contain"
                              />
                           </a>
                        </div>
                     </div>
                  </div>
               </div>
            </header>

            {/* 2x2 FEATURE GRID */}
            <section className="mb-12" aria-label="App features">
               <div className="relative mb-6 w-full overflow-hidden rounded-xl p-[2.5px] shadow-[0_0_24px_rgba(236,72,153,0.35),0_0_40px_rgba(56,189,248,0.2)]">
                  <div
                     aria-hidden="true"
                     className="animate-[rainbowSweep_14s_linear_infinite] pointer-events-none absolute top-0 bottom-0 left-[-200%] w-[300%]"
                     style={{
                        backgroundImage:
                           "repeating-linear-gradient(90deg, #ff2a55 0%, #ff9900 8.33%, #ffee00 16.66%, #00ff66 25%, #00d2ff 33.33%, #7b2cbf 41.66%, #ff2a55 50%, #ff9900 58.33%, #ffee00 66.66%, #00ff66 75%, #00d2ff 83.33%, #7b2cbf 91.66%, #ff2a55 100%)",
                     }}
                  />
                  <h2 className="relative z-10 flex min-h-[70px] w-full items-center justify-center rounded-[10px] bg-[#050508] px-5 py-3 text-center text-sm font-bold tracking-wider text-white uppercase sm:text-base">
                     Platform Features
                  </h2>
               </div>
               <span className="mb-6 inline-block rounded-full border border-white/15 bg-white/5 px-3.5 py-1 text-xs font-extrabold tracking-[0.12em] text-[var(--accent)]">
                  FIRST WAVE CREATOR ONBOARDING
               </span>

               <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {FEATURES.map((item) => (
                     <article
                        key={item.title}
                        className="
                  flex
                  h-[490px]
                  flex-col
                  gap-2.5
                  overflow-hidden
                  rounded-2xl
                  border
                  border-white/10
                  p-6
                  transition
                  duration-200
                  hover:-translate-y-1
                  hover:border-[var(--accent)]
                "
                        style={{ background: "var(--surface)" }}
                     >
                        {item.video ? (
                           <div className="-mx-6 -mt-6 mb-2 overflow-hidden border-b border-white/10 bg-black/60">
                              <video
                                 src={item.video}
                                 poster={item.videoPoster}
                                 autoPlay
                                 loop
                                 muted
                                 playsInline
                                 className="h-auto w-full object-cover object-top"
                              />
                           </div>
                        ) : (
                           item.image && (
                              <div className="-mx-6 -mt-6 mb-2 overflow-hidden border-b border-white/10 bg-black/60">
                                 <img
                                    src={item.image}
                                    alt={item.imageAlt || item.title}
                                    loading="lazy"
                                    className="h-auto w-full object-cover object-top transition duration-300 hover:scale-[1.02]"
                                 />
                              </div>
                           )
                        )}

                        <span className="font-mono text-xs font-bold tracking-wider text-[var(--accent)]">
                           {item.tag}
                        </span>
                        <h3 className="text-xl font-bold text-white">{item.title}</h3>
                        <p className="text-sm leading-relaxed text-zinc-300">
                           {item.body}
                        </p>
                     </article>
                  ))}
               </div>
            </section>

            {/* BOTTOM RAINBOW SPARKLE CTA */}
            <footer className="text-center">
               <div className="relative mt-8 inline-flex items-center justify-center px-14 py-8">
                  <div
                     aria-hidden="true"
                     className="pointer-events-none absolute inset-x-7 inset-y-3 z-0 rounded-full blur-2xl"
                     style={{
                        background:
                           "linear-gradient(90deg, #ff2a6d, #ff9e00, #fff000, #00f5a0, #00d9f5, #b5179e, #ff2a6d)",
                        backgroundSize: "300% 300%",
                        animation:
                           "cosmateRainbow 3.5s linear infinite, cosmateAura 2.2s ease-in-out infinite",
                     }}
                  />

                  <span
                     aria-hidden="true"
                     className="pointer-events-none absolute top-[6%] left-[6%] z-30 text-lg text-white"
                     style={{
                        textShadow:
                           "0 0 8px #ffffff, 0 0 18px #fde047, 0 0 28px #ff2a6d",
                        animation: "cosmateSparkle 1.7s ease-in-out 0s infinite",
                     }}
                  >
                     ✦
                  </span>
                  <span
                     aria-hidden="true"
                     className="pointer-events-none absolute top-[76%] left-[10%] z-30 text-xl text-white"
                     style={{
                        textShadow:
                           "0 0 8px #ffffff, 0 0 18px #fde047, 0 0 28px #ff2a6d",
                        animation: "cosmateSparkle 1.7s ease-in-out 0.35s infinite",
                     }}
                  >
                     ✧
                  </span>
                  <span
                     aria-hidden="true"
                     className="pointer-events-none absolute top-[10%] right-[7%] z-30 text-xl text-white"
                     style={{
                        textShadow:
                           "0 0 8px #ffffff, 0 0 18px #fde047, 0 0 28px #ff2a6d",
                        animation: "cosmateSparkle 1.7s ease-in-out 0.7s infinite",
                     }}
                  >
                     ✦
                  </span>
                  <span
                     aria-hidden="true"
                     className="pointer-events-none absolute top-[74%] right-[9%] z-30 text-lg text-white"
                     style={{
                        textShadow:
                           "0 0 8px #ffffff, 0 0 18px #fde047, 0 0 28px #ff2a6d",
                        animation: "cosmateSparkle 1.7s ease-in-out 1.05s infinite",
                     }}
                  >
                     ★
                  </span>
                  <span
                     aria-hidden="true"
                     className="pointer-events-none absolute top-[42%] left-[1%] z-30 text-base text-white"
                     style={{
                        textShadow:
                           "0 0 8px #ffffff, 0 0 18px #fde047, 0 0 28px #ff2a6d",
                        animation: "cosmateSparkle 1.7s ease-in-out 1.4s infinite",
                     }}
                  >
                     ✧
                  </span>
                  <span
                     aria-hidden="true"
                     className="pointer-events-none absolute top-[44%] right-[1%] z-30 text-base text-white"
                     style={{
                        textShadow:
                           "0 0 8px #ffffff, 0 0 18px #fde047, 0 0 28px #ff2a6d",
                        animation: "cosmateSparkle 1.7s ease-in-out 0.55s infinite",
                     }}
                  >
                     ✦
                  </span>

                  <a
                     href="https://cosmate.app"
                     target="_blank"
                     rel="noopener noreferrer"
                     className="relative z-20 inline-flex items-center justify-center overflow-hidden rounded-full border-2 border-white px-12 py-5 no-underline transition duration-200 hover:scale-105"
                     style={{
                        background:
                           "linear-gradient(115deg, #ff1e56, #ff9a00, #ffee00, #00e676, #00b0ff, #d500f9, #ff1e56)",
                        backgroundSize: "300% 300%",
                        boxShadow:
                           "0 0 30px rgba(255, 255, 255, 0.7), 0 12px 35px rgba(0, 0, 0, 0.55), inset 0 2px 14px rgba(255, 255, 255, 0.85)",
                        animation: "cosmateRainbow 3.5s linear infinite",
                     }}
                  >
                     <span
                        aria-hidden="true"
                        className="pointer-events-none absolute -top-[60%] z-10 h-[220%] w-[45%] rotate-[24deg]"
                        style={{
                           background:
                              "linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.9), transparent)",
                           animation: "cosmateShine 2.4s infinite",
                        }}
                     />
                     <span
                        className="relative z-20 text-lg font-black tracking-wider text-white sm:text-2xl"
                        style={{
                           textShadow: "0 2px 10px rgba(0, 0, 0, 0.75)",
                        }}
                     >
                        🌈 Enter COSMATE.APP ✨
                     </span>
                  </a>
               </div>
            </footer>
         </div>
      </div>
   );
}

export default App;
