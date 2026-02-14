import { useState, useEffect, useCallback, useMemo, useRef } from "react";

/* ==================================================================
   CONTENT
================================================================== */
const CONTENT = {
  sweet: {
    reasons: [
      { emoji: "\uD83E\uDEB4", text: "The way you adore me especially when I'm brushing my teeth", color: "#FF6B9D" },
      { emoji: "\uD83D\uDCAA", text: "The way you watch my push-up video relentlessly", color: "#FF8FA3" },
      { emoji: "\uD83E\uDD2D", text: "The sweet giggles you make... but not with the mouth \uD83D\uDE1C", color: "#C9184A" },
    ],
    memories: [
      { title: "The Day Everything Changed", subtitle: "Bangalore \u2022 First Meeting",
        text: "I saw you step out in that oobs dress, and time literally stopped. The car ride, the nervous smiles, the butterflies \u2014 I knew right then, my life was never going to be the same.",
        emoji: "\uD83D\uDE97", accent: "#FF6D00" },
      { title: "Our First Night", subtitle: "When You Opened That Door...",
        text: "You opened the door and I could see it in your eyes \u2014 you couldn't wait anymore. Neither could I. That moment? It's tattooed on my heart forever. \uD83D\uDE0F",
        emoji: "\uD83D\uDEAA", accent: "#E91E63" },
    ],
    hiddenMemory: null,
    intro: { greeting: "Hey Chellakutty...", subtitle: "I made something just for you this Valentine's Day.", cta: "Open My Heart \uD83D\uDC8C" },
    finale: {
      p1: "From the moment I saw you in Bangalore, to every laugh, every look, every quiet moment we share \u2014 you are the best thing that ever happened to me.",
      p2: "You make me want to be better. You make ordinary days feel extraordinary. And those giggles? They're the soundtrack to my happiest moments.",
      closing: "I love you endlessly. Happy Valentine's Day. \uD83D\uDC9D",
    },
  },
  flirty: {
    reasons: [
      { emoji: "\uD83E\uDEB4", text: "The way you stare at me brushing my teeth like I'm the hottest man alive... I see you, Chellakutty \uD83D\uDE0F", color: "#FF6B9D" },
      { emoji: "\uD83D\uDCAA", text: "You 'accidentally' replaying my push-up videos... baby, I flex harder when I know you're watching \uD83D\uDCAA\uD83D\uDD25", color: "#FF8FA3" },
      { emoji: "\uD83E\uDD2D", text: "Those giggles that come from... somewhere else. That sound is my absolute weakness and you know it \uD83D\uDE08", color: "#C9184A" },
    ],
    memories: [
      { title: "The Day You Wrecked Me", subtitle: "Bangalore \u2022 First Meeting",
        text: "That oobs dress? You knew exactly what you were doing. The car ride was torture \u2014 trying to act cool while my heart was doing backflips. You had me from the first second.",
        emoji: "\uD83D\uDD25", accent: "#FF6D00" },
      { title: "That Door. That Look.", subtitle: "Our First Night",
        text: "When you opened that door, the look in your eyes said everything words couldn't. We both knew what was about to happen. Best. Night. Ever. \uD83D\uDE0F\uD83D\uDD25",
        emoji: "\uD83D\uDEAA", accent: "#E91E63" },
    ],
    hiddenMemory: null,
    intro: { greeting: "Hey Chellakutty...", subtitle: "I made something dangerous for you this Valentine's Day.", cta: "Unlock My Heart \uD83D\uDD13" },
    finale: {
      p1: "From the moment you destroyed me in Bangalore, to every stolen glance, every touch that says more than words \u2014 you are the most intoxicating thing that ever happened to me.",
      p2: "You drive me crazy in the best way. You make my heart race and my mind go blank. And those looks you give me? I'm never, ever getting over them.",
      closing: "I'm dangerously, hopelessly, endlessly yours. Happy Valentine's Day. \uD83D\uDD25\uD83D\uDC9D",
    },
  },
};

const TEASE_LINES = [
  "Did it hurt when you fell from heaven? Because your knees look fine to me \uD83D\uDE0F",
  "I'd let you steal all the blanket... if you keep me warm instead \uD83D\uDD25",
  "You in that oobs dress lives rent-free in my head \uD83E\uDDE0\uD83D\uDCA5",
  "I wrote this app because you broke my brain and I had to do something \uD83E\uDD2F",
  "You're the reason I do push-ups. Gotta keep impressing you, na? \uD83D\uDCAA",
  "Warning: Looking at you causes heart palpitations \u2764\uFE0F\u200D\uD83D\uDD25",
  "My type? Steals blankets, giggles dangerously \uD83E\uDD2D",
  "If loving you is wrong, I don't want to be right \uD83D\uDE08",
  "You + me + that door moment = my favorite memory on repeat \uD83D\uDD01",
  "I flex harder at the gym knowing you'll watch the video later \uD83D\uDE4A",
  "Roses are red, violets are blue, I can't write poetry but I CAN build you an app \uD83D\uDC85",
  "Your giggles are my notification sound. The special one. \uD83D\uDD14\uD83D\uDC97",
];

/* ==================================================================
   CSS
================================================================== */
const STYLES = `
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  @keyframes floatUp {
    0% { transform: translateY(0) rotate(0deg); opacity: 0; }
    10% { opacity: var(--heart-opacity, 0.3); }
    90% { opacity: var(--heart-opacity, 0.3); }
    100% { transform: translateY(-100vh) rotate(360deg); opacity: 0; }
  }
  @keyframes fadeInUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
  @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
  @keyframes pulse { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.15); } }
  @keyframes heartbeat { 0%, 100% { transform: scale(1); } 15% { transform: scale(1.15); } 30% { transform: scale(1); } 45% { transform: scale(1.1); } 60% { transform: scale(1); } }
  @keyframes sparkle { 0% { transform: translate(0,0) scale(1); opacity: 1; } 100% { transform: translate(var(--tx,0px),var(--ty,0px)) scale(0); opacity: 0; } }
  @keyframes lockPulse { 0%, 100% { transform: scale(1); box-shadow: 0 0 0 0 rgba(255,107,157,0.4); } 50% { transform: scale(1.05); box-shadow: 0 0 20px 5px rgba(255,107,157,0.3); } }
  @keyframes slideUpToast { 0% { transform: translateX(-50%) translateY(30px); opacity: 0; } 15% { transform: translateX(-50%) translateY(0); opacity: 1; } 85% { transform: translateX(-50%) translateY(0); opacity: 1; } 100% { transform: translateX(-50%) translateY(30px); opacity: 0; } }
  @keyframes popIn { 0% { transform: scale(0) rotate(-10deg); opacity: 0; } 70% { transform: scale(1.1) rotate(2deg); opacity: 1; } 100% { transform: scale(1) rotate(0deg); opacity: 1; } }
  @keyframes collectHeart { 0% { transform: scale(1); opacity: 1; } 50% { transform: scale(1.5); opacity: 0.8; } 100% { transform: scale(0) translateY(-40px); opacity: 0; } }
  @keyframes shimmer { 0% { background-position: -200% center; } 100% { background-position: 200% center; } }

  .glow-orb { position: fixed; border-radius: 50%; filter: blur(80px); pointer-events: none; z-index: 0; }

  .cta-btn {
    font-family: 'Lora',Georgia,serif; font-weight: 600;
    background: linear-gradient(135deg,#FF6B9D,#C9184A); color: #fff;
    border: none; border-radius: 50px; cursor: pointer;
    box-shadow: 0 4px 25px rgba(201,24,74,0.4);
    -webkit-tap-highlight-color: transparent; user-select: none;
  }
  .cta-btn:active { transform: scale(0.96) !important; }

  .nav-btn {
    font-family: 'Lora',Georgia,serif; background: rgba(255,255,255,0.08);
    color: rgba(255,255,255,0.7); border: 1px solid rgba(255,255,255,0.15);
    border-radius: 50px; cursor: pointer; -webkit-tap-highlight-color: transparent;
  }
  .nav-btn:active { background: rgba(255,255,255,0.15); color: #fff; }

  .reason-card {
    transition: background 0.4s ease, border 0.4s ease;
    -webkit-tap-highlight-color: transparent;
    overflow-wrap: break-word; word-break: break-word;
  }

  .naughty-toggle {
    position: fixed; top: 1rem; right: 1rem; z-index: 200;
    display: flex; align-items: center; gap: 0.5rem;
    background: rgba(0,0,0,0.5); backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px);
    border: 1px solid rgba(255,255,255,0.1); border-radius: 30px;
    padding: 0.4rem 0.9rem; font-size: 0.75rem; color: rgba(255,255,255,0.5);
    font-family: 'Lora',Georgia,serif; cursor: pointer;
    -webkit-tap-highlight-color: transparent; user-select: none; transition: all 0.3s ease;
  }
  .naughty-toggle.active { border-color: rgba(255,107,157,0.4); background: rgba(201,24,74,0.2); color: rgba(255,255,255,0.8); }
  .toggle-track { width: 36px; height: 20px; border-radius: 10px; background: rgba(255,255,255,0.15); position: relative; transition: background 0.3s ease; }
  .toggle-track.active { background: rgba(255,107,157,0.5); }
  .toggle-knob { width: 16px; height: 16px; border-radius: 50%; background: #fff; position: absolute; top: 2px; left: 2px; transition: transform 0.3s ease; box-shadow: 0 1px 4px rgba(0,0,0,0.3); }
  .toggle-knob.active { transform: translateX(16px); }

  .toast {
    position: fixed; bottom: 5rem; left: 50%; transform: translateX(-50%);
    background: rgba(0,0,0,0.85); backdrop-filter: blur(15px); -webkit-backdrop-filter: blur(15px);
    border: 1px solid rgba(255,107,157,0.3); border-radius: 16px; padding: 0.8rem 1.4rem;
    color: #fff; font-family: 'Lora',Georgia,serif; font-size: 0.9rem; text-align: center;
    max-width: 320px; width: calc(100% - 3rem); z-index: 300;
    animation: slideUpToast 3s ease-in-out forwards; pointer-events: none;
  }

  .kiss-meter-bar { position: fixed; top: 0; left: 0; right: 0; height: 3px; z-index: 150; pointer-events: none; background: rgba(255,255,255,0.05); }
  .kiss-meter-fill { height: 100%; border-radius: 0 2px 2px 0; background: linear-gradient(90deg,#FF6B9D,#C9184A,#FF6B9D); background-size: 200% 100%; animation: shimmer 2s linear infinite; transition: width 0.4s ease; }
  .kiss-meter-label { position: fixed; top: 6px; right: 1rem; z-index: 151; font-family: 'Lora',Georgia,serif; font-size: 0.7rem; color: rgba(255,255,255,0.35); pointer-events: none; }

  .collectible-heart { position: fixed; z-index: 5; cursor: pointer; font-size: 28px; pointer-events: auto; -webkit-tap-highlight-color: transparent; filter: drop-shadow(0 0 8px rgba(255,107,157,0.6)); }
  .collectible-heart:active { transform: scale(1.3); }
  .collectible-heart.collected { animation: collectHeart 0.4s ease-out forwards; pointer-events: none; }

  .reward-overlay { position: fixed; inset: 0; z-index: 500; background: rgba(0,0,0,0.7); backdrop-filter: blur(8px); -webkit-backdrop-filter: blur(8px); display: flex; align-items: center; justify-content: center; animation: fadeIn 0.4s ease; }
  .reward-card { background: linear-gradient(160deg,rgba(201,24,74,0.3),rgba(26,0,17,0.9)); border: 1.5px solid rgba(255,107,157,0.3); border-radius: 28px; padding: 2.5rem 1.5rem; text-align: center; max-width: 340px; width: 90%; animation: popIn 0.5s cubic-bezier(0.22,1,0.36,1); }

  .lock-btn { display: inline-flex; align-items: center; justify-content: center; width: 48px; height: 48px; border-radius: 50%; background: rgba(255,255,255,0.06); border: 1.5px solid rgba(255,255,255,0.12); cursor: pointer; font-size: 1.3rem; -webkit-tap-highlight-color: transparent; user-select: none; transition: all 0.3s ease; }
  .lock-btn.pressing { animation: lockPulse 0.8s ease-in-out infinite; }
  .lock-btn.unlocked { background: rgba(255,107,157,0.15); border-color: rgba(255,107,157,0.4); }

  .scene { min-height: 100vh; min-height: 100dvh; display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 1.25rem; position: relative; z-index: 1; }
  @media (min-width: 420px) { .scene { padding: 2rem; } }
`;

/* ==================================================================
   FLOATING HEARTS (memoized)
================================================================== */
function FloatingHearts({ count = 20, onCollect }) {
  const heartData = useMemo(() => {
    const chars = ["\u2665", "\u2661", "\u2764\uFE0F", "\uD83D\uDC95"];
    return Array.from({ length: count }, (_, i) => ({
      size: 10 + Math.random() * 25, left: Math.random() * 100,
      delay: Math.random() * 8, duration: 6 + Math.random() * 8,
      opacity: 0.15 + Math.random() * 0.35, hue: 340 + Math.random() * 30,
      light: 55 + Math.random() * 25, char: chars[i % chars.length],
    }));
  }, [count]);

  const collectibles = useMemo(() =>
    Array.from({ length: 6 }, (_, i) => ({
      id: i, left: 8 + Math.random() * 84, delay: 2 + i * 2.5, duration: 12 + Math.random() * 5,
    })), []);

  const [collected, setCollected] = useState({});

  const handleCollect = (id) => {
    if (collected[id]) return;
    setCollected(prev => ({ ...prev, [id]: true }));
    if (onCollect) onCollect();
  };

  return (
    <>
      {heartData.map((d, i) => (
        <span key={"bg" + i} style={{
          position: "fixed", left: d.left + "%", bottom: "-40px", fontSize: d.size + "px",
          color: `hsl(${d.hue},80%,${d.light}%)`, "--heart-opacity": d.opacity, opacity: 0,
          animation: `floatUp ${d.duration}s ease-in ${d.delay}s infinite`,
          pointerEvents: "none", zIndex: 0, filter: "blur(0.5px)",
        }}>{d.char}</span>
      ))}
      {collectibles.map(c => {
        const done = !!collected[c.id];
        return (
          <span key={"col" + c.id}
            className={"collectible-heart" + (done ? " collected" : "")}
            onClick={() => handleCollect(c.id)}
            style={{
              left: c.left + "%", bottom: "-40px", "--heart-opacity": "0.85", opacity: 0,
              animation: done ? "collectHeart 0.4s ease-out forwards"
                : `floatUp ${c.duration}s ease-in ${c.delay}s infinite`,
            }}>{"\uD83D\uDC96"}</span>
        );
      })}
    </>
  );
}

/* ==================================================================
   SMALL COMPONENTS
================================================================== */
function NaughtyToggle({ isOn, onToggle }) {
  return (
    <div className={"naughty-toggle" + (isOn ? " active" : "")} onClick={onToggle}>
      <span>{isOn ? "\uD83D\uDE08 Spicy" : "\uD83D\uDE07 Sweet"}</span>
      <div className={"toggle-track" + (isOn ? " active" : "")}>
        <div className={"toggle-knob" + (isOn ? " active" : "")} />
      </div>
    </div>
  );
}

function KissMeter({ percent }) {
  if (percent <= 0) return null;
  return (
    <>
      <div className="kiss-meter-bar">
        <div className="kiss-meter-fill" style={{ width: percent + "%" }} />
      </div>
      <div className="kiss-meter-label">{"\uD83D\uDC8B " + Math.round(percent) + "%"}</div>
    </>
  );
}

function RewardModal({ onClose }) {
  return (
    <div className="reward-overlay" onClick={onClose}>
      <div className="reward-card" onClick={e => e.stopPropagation()}>
        <div style={{ fontSize: "3.5rem", marginBottom: "1rem" }}>{"\uD83D\uDC8B"}</div>
        <h3 style={{ fontFamily: "'Playfair Display',Georgia,serif", fontSize: "1.4rem", color: "#fff", marginBottom: "0.5rem" }}>Congratulations!</h3>
        <p style={{ fontFamily: "'Lora',Georgia,serif", fontSize: "0.95rem", color: "rgba(255,255,255,0.8)", lineHeight: 1.6, marginBottom: "1.5rem" }}>
          You've collected enough love to redeem:</p>
        <p style={{ fontFamily: "'Playfair Display',Georgia,serif", fontSize: "1.1rem", color: "#FF6B9D", fontStyle: "italic", marginBottom: "2rem", lineHeight: 1.5 }}>
          1 Real Kiss from Santhosh {"\uD83D\uDC8B"}<br />(no expiry, unlimited refills)</p>
        <button className="cta-btn" onClick={onClose} style={{ padding: "0.9rem 2rem", fontSize: "1rem", marginBottom: "0.8rem", display: "block", width: "100%" }}>
          Redeem NOW {"\uD83D\uDC8B\uD83D\uDD25"}</button>
        <button className="nav-btn" onClick={onClose} style={{ padding: "0.7rem 1.8rem", fontSize: "0.85rem", display: "block", width: "100%", marginTop: "0.5rem" }}>
          Redeem Later {"\uD83D\uDE0F"}</button>
      </div>
    </div>
  );
}

/* Toast: rendered with key on parent to force remount + restart animation */
function Toast({ text }) {
  return <div className="toast">{text}</div>;
}

/* ==================================================================
   SCENE 0: INTRO
================================================================== */
function IntroScene({ onNext, content }) {
  const [phase, setPhase] = useState(0);
  useEffect(() => {
    const t1 = setTimeout(() => setPhase(1), 600);
    const t2 = setTimeout(() => setPhase(2), 1800);
    const t3 = setTimeout(() => setPhase(3), 3200);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
  }, []);

  return (
    <div className="scene" style={{ textAlign: "center" }}>
      <div style={{ opacity: phase >= 1 ? 1 : 0, transform: phase >= 1 ? "translateY(0) scale(1)" : "translateY(30px) scale(0.8)", transition: "all 1.2s cubic-bezier(0.22,1,0.36,1)", fontSize: "clamp(3rem,10vw,6rem)", marginBottom: "0.5rem" }}>
        {"\uD83D\uDC9D"}</div>
      <h1 style={{ fontFamily: "'Playfair Display',Georgia,serif", fontSize: "clamp(1.6rem,6vw,3.2rem)", fontWeight: 700, color: "#fff", opacity: phase >= 2 ? 1 : 0, transform: phase >= 2 ? "translateY(0)" : "translateY(20px)", transition: "all 1s cubic-bezier(0.22,1,0.36,1)", lineHeight: 1.3, textShadow: "0 2px 30px rgba(255,107,157,0.4)" }}>
        {content.intro.greeting}</h1>
      <p style={{ fontFamily: "'Lora',Georgia,serif", fontSize: "clamp(1rem,3.5vw,1.3rem)", color: "rgba(255,255,255,0.75)", maxWidth: "400px", opacity: phase >= 2 ? 1 : 0, transform: phase >= 2 ? "translateY(0)" : "translateY(20px)", transition: "all 1s cubic-bezier(0.22,1,0.36,1) 0.3s", lineHeight: 1.6, marginTop: "0.8rem" }}>
        {content.intro.subtitle}<br />Are you ready?</p>
      <button className="cta-btn" onClick={onNext} style={{ marginTop: "2.5rem", padding: "1rem 2.5rem", fontSize: "clamp(0.95rem,3vw,1.1rem)", opacity: phase >= 3 ? 1 : 0, transform: phase >= 3 ? "translateY(0) scale(1)" : "translateY(15px) scale(0.9)", transition: "all 0.8s cubic-bezier(0.22,1,0.36,1)", pointerEvents: phase >= 3 ? "auto" : "none" }}>
        {content.intro.cta}</button>
    </div>
  );
}

/* ==================================================================
   SCENE 1: REASONS + TEASE (FIXED)
================================================================== */
function ReasonsScene({ onNext, content }) {
  const reasons = content.reasons;
  const [r0, setR0] = useState(false);
  const [r1, setR1] = useState(false);
  const [r2, setR2] = useState(false);
  const revealed = [r0, r1, r2];
  const setters = [setR0, setR1, setR2];
  const allRevealed = r0 && r1 && r2;

  const [toast, setToast] = useState(null);
  const [toastId, setToastId] = useState(0);
  const toastTimer = useRef(null);

  const handleReveal = (i) => { if (!revealed[i]) setters[i](true); };

  const handleTease = () => {
    // Clear any existing timer so rapid taps work
    if (toastTimer.current) clearTimeout(toastTimer.current);
    const line = TEASE_LINES[Math.floor(Math.random() * TEASE_LINES.length)];
    setToastId(p => p + 1);
    setToast(line);
    toastTimer.current = setTimeout(() => setToast(null), 3200);
  };

  useEffect(() => {
    return () => { if (toastTimer.current) clearTimeout(toastTimer.current); };
  }, []);

  return (
    <div className="scene">
      <p style={{ fontFamily: "'Lora',Georgia,serif", fontSize: "clamp(0.8rem,2.5vw,1rem)", color: "rgba(255,255,255,0.5)", textTransform: "uppercase", letterSpacing: "0.15em", marginBottom: "0.5rem", animation: "fadeInUp 0.8s ease-out" }}>
        Tap each to reveal</p>
      <h2 style={{ fontFamily: "'Playfair Display',Georgia,serif", fontSize: "clamp(1.3rem,5vw,2.5rem)", color: "#fff", textAlign: "center", marginBottom: "1.5rem", animation: "fadeInUp 0.8s ease-out", textShadow: "0 2px 20px rgba(255,107,157,0.3)" }}>
        Reasons I Love You, Jasmine</h2>

      <div style={{ display: "flex", flexDirection: "column", gap: "0.85rem", maxWidth: "500px", width: "100%" }}>
        {reasons.map((reason, idx) => {
          const isR = revealed[idx];
          return (
            <div key={idx} className="reason-card" onClick={() => handleReveal(idx)}
              style={{
                background: isR ? `linear-gradient(135deg,${reason.color}22,${reason.color}11)` : "rgba(255,255,255,0.06)",
                border: `1.5px solid ${isR ? reason.color + "55" : "rgba(255,255,255,0.1)"}`,
                borderRadius: "20px", padding: "1.2rem", cursor: isR ? "default" : "pointer",
                backdropFilter: "blur(10px)", WebkitBackdropFilter: "blur(10px)", userSelect: "none",
              }}>
              {isR ? (
                <div style={{ animation: "fadeInUp 0.4s ease-out" }}>
                  <span style={{ fontSize: "1.6rem", display: "block", marginBottom: "0.4rem" }}>{reason.emoji}</span>
                  <p style={{ fontFamily: "'Lora',Georgia,serif", fontSize: "clamp(0.9rem,3.8vw,1.1rem)", color: "#fff", lineHeight: 1.6, margin: 0 }}>
                    {reason.text}</p>
                </div>
              ) : (
                <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "0.8rem", padding: "0.4rem" }}>
                  <span style={{ fontSize: "1.4rem", animation: "pulse 2s ease-in-out infinite" }}>{"\uD83D\uDC97"}</span>
                  <span style={{ fontFamily: "'Lora',Georgia,serif", color: "rgba(255,255,255,0.5)", fontSize: "clamp(0.9rem,3vw,1rem)" }}>
                    Reason #{idx + 1}</span>
                </div>
              )}
            </div>
          );
        })}
      </div>

      <button className="nav-btn" onClick={allRevealed ? handleTease : undefined}
        style={{ marginTop: "1.5rem", padding: "0.7rem 1.5rem", fontSize: "0.9rem", opacity: allRevealed ? 1 : 0.3, transition: "all 0.4s ease", pointerEvents: allRevealed ? "auto" : "none" }}>
        Tease me {"\uD83D\uDE48"}</button>

      <button className="cta-btn" onClick={allRevealed ? onNext : undefined}
        style={{ marginTop: "1rem", padding: "0.9rem 2.2rem", fontSize: "clamp(0.9rem,3vw,1.05rem)", opacity: allRevealed ? 1 : 0, transform: allRevealed ? "translateY(0)" : "translateY(10px)", transition: "opacity 0.5s ease, transform 0.5s ease", pointerEvents: allRevealed ? "auto" : "none" }}>
        But wait, there's more... {"\u2728"}</button>

      {/* KEY on the component forces full remount = animation restart */}
      {toast && <Toast key={toastId} text={toast} />}
    </div>
  );
}

/* ==================================================================
   SCENE 2: MEMORIES + SECRET LOCK
================================================================== */
function MemoriesScene({ onNext, content }) {
  const { memories } = content;
  const [currentMem, setCurrentMem] = useState(0);
  const [animKey, setAnimKey] = useState(0);

  const mem = memories[currentMem] || memories[0];
  const isLast = currentMem === memories.length - 1;

  const goMem = (i) => { setAnimKey(k => k + 1); setCurrentMem(i); };

  return (
    <div className="scene">
      <p style={{ fontFamily: "'Lora',Georgia,serif", fontSize: "clamp(0.75rem,2.5vw,0.95rem)", color: "rgba(255,255,255,0.45)", textTransform: "uppercase", letterSpacing: "0.15em", marginBottom: "1.5rem", animation: "fadeInUp 0.35s ease-out" }}>
        Our Moments {"\u267E\uFE0F"}</p>

      <div key={animKey} style={{
        maxWidth: "480px", width: "100%",
        background: "linear-gradient(160deg,rgba(255,255,255,0.08),rgba(255,255,255,0.03))",
        border: `1.5px solid ${mem.accent}33`, borderRadius: "24px", padding: "1.5rem",
        backdropFilter: "blur(15px)", WebkitBackdropFilter: "blur(15px)",
        animation: "fadeInUp 0.35s ease-out", overflowWrap: "break-word",
        boxShadow: `0 8px 40px ${mem.accent}15, inset 0 1px 0 rgba(255,255,255,0.05)`,
      }}>
        <span style={{ fontSize: "2.2rem", display: "block", marginBottom: "0.8rem" }}>{mem.emoji}</span>
        <h3 style={{ fontFamily: "'Playfair Display',Georgia,serif", fontSize: "clamp(1.2rem,4vw,1.8rem)", color: "#fff", margin: "0 0 0.3rem 0", textShadow: `0 2px 15px ${mem.accent}40` }}>
          {mem.title}</h3>
        <p style={{ fontFamily: "'Lora',Georgia,serif", fontSize: "0.8rem", color: mem.accent, margin: "0 0 1rem 0", letterSpacing: "0.05em", opacity: 0.8 }}>
          {mem.subtitle}</p>
        <p style={{ fontFamily: "'Lora',Georgia,serif", fontSize: "clamp(0.9rem,3.5vw,1.1rem)", color: "rgba(255,255,255,0.85)", lineHeight: 1.7, margin: 0 }}>
          {mem.text}</p>
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginTop: "1.5rem" }}>
        <div style={{ display: "flex", gap: "0.6rem" }}>
          {memories.map((_, i) => (
            <button key={i} onClick={() => goMem(i)} style={{
              width: currentMem === i ? "28px" : "10px", height: "10px", borderRadius: "5px",
              background: currentMem === i ? memories[i].accent : "rgba(255,255,255,0.2)",
              border: "none",
              cursor: "pointer", transition: "all 0.4s ease", padding: 0,
              WebkitTapHighlightColor: "transparent",
            }} />
          ))}
        </div>
      </div>

      {isLast ? (
        <button className="cta-btn" onClick={onNext} style={{ marginTop: "2rem", padding: "0.9rem 2.2rem", fontSize: "clamp(0.9rem,3vw,1.05rem)", animation: "fadeInUp 0.35s ease-out" }}>
          One last thing... {"\uD83D\uDC95"}</button>
      ) : (
        <button className="nav-btn" onClick={() => goMem(currentMem + 1)} style={{ marginTop: "2rem", padding: "0.8rem 2rem", fontSize: "1rem", transition: "all 0.3s ease" }}>
          Next Memory {"\u2192"}</button>
      )}
    </div>
  );
}

/* ==================================================================
   SCENE 3: FINALE
================================================================== */
function FinaleScene({ content, naughtyMode }) {
  const [phase, setPhase] = useState(0);
  const [heartBurst, setHeartBurst] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setPhase(1), 400);
    const t2 = setTimeout(() => setPhase(2), 1500);
    const t3 = setTimeout(() => setPhase(3), 2800);
    const t4 = setTimeout(() => setPhase(4), 4200);
    const t5 = setTimeout(() => setHeartBurst(true), 4500);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); clearTimeout(t4); clearTimeout(t5); };
  }, []);

  const burst = useMemo(() => {
    if (!heartBurst) return null;
    const chars = ["\u2665", "\u2764\uFE0F", "\uD83D\uDC95", "\uD83D\uDC97", "\uD83D\uDC96", "\u2728"];
    return Array.from({ length: 30 }, (_, i) => {
      const a = (i / 30) * 360, d = 80 + Math.random() * 150;
      return <span key={i} style={{ position: "fixed", left: "50%", top: "40%", fontSize: (12 + Math.random() * 20) + "px", animation: "sparkle 1.5s ease-out forwards", "--tx": Math.cos(a * Math.PI / 180) * d + "px", "--ty": Math.sin(a * Math.PI / 180) * d + "px", pointerEvents: "none", zIndex: 50 }}>{chars[i % chars.length]}</span>;
    });
  }, [heartBurst]);

  return (
    <div className="scene" style={{ textAlign: "center" }}>
      {burst}
      <div style={{ opacity: phase >= 1 ? 1 : 0, transform: phase >= 1 ? "scale(1)" : "scale(0.5)", transition: "all 1.2s cubic-bezier(0.22,1,0.36,1)", fontSize: "clamp(3.5rem,12vw,7rem)", marginBottom: "1rem", filter: "drop-shadow(0 0 30px rgba(255,107,157,0.5))", animation: phase >= 1 ? "heartbeat 1.5s ease-in-out infinite" : "none" }}>
        {naughtyMode ? "\uD83D\uDD25" : "\u2764\uFE0F"}</div>
      <h2 style={{ fontFamily: "'Playfair Display',Georgia,serif", fontSize: "clamp(1.4rem,5.5vw,2.8rem)", color: "#fff", opacity: phase >= 2 ? 1 : 0, transform: phase >= 2 ? "translateY(0)" : "translateY(20px)", transition: "all 1s cubic-bezier(0.22,1,0.36,1)", lineHeight: 1.3, textShadow: "0 2px 30px rgba(255,107,157,0.4)", marginBottom: "1rem" }}>
        Jasmine, my Chellakutty...</h2>
      <div style={{ maxWidth: "460px", width: "100%", opacity: phase >= 3 ? 1 : 0, transform: phase >= 3 ? "translateY(0)" : "translateY(15px)", transition: "all 1s cubic-bezier(0.22,1,0.36,1)" }}>
        <p style={{ fontFamily: "'Lora',Georgia,serif", fontSize: "clamp(0.95rem,3.5vw,1.2rem)", color: "rgba(255,255,255,0.85)", lineHeight: 1.8, margin: "0 0 1.5rem 0" }}>{content.finale.p1}</p>
        <p style={{ fontFamily: "'Lora',Georgia,serif", fontSize: "clamp(0.95rem,3.5vw,1.2rem)", color: "rgba(255,255,255,0.85)", lineHeight: 1.8, margin: "0 0 1.5rem 0" }}>{content.finale.p2}</p>
        <p style={{ fontFamily: "'Playfair Display',Georgia,serif", fontSize: "clamp(1.1rem,3.5vw,1.6rem)", color: "#FF6B9D", fontWeight: 700, fontStyle: "italic", margin: 0, textShadow: "0 0 20px rgba(255,107,157,0.3)" }}>{content.finale.closing}</p>
      </div>
      <div style={{ marginTop: "2.5rem", opacity: phase >= 4 ? 1 : 0, transform: phase >= 4 ? "translateY(0)" : "translateY(10px)", transition: "all 0.8s ease 0.3s" }}>
        <p style={{ fontFamily: "'Lora',Georgia,serif", fontSize: "0.9rem", color: "rgba(255,255,255,0.4)", fontStyle: "italic" }}>Forever & always yours,</p>
        <p style={{ fontFamily: "'Playfair Display',Georgia,serif", fontSize: "clamp(1.1rem,3.5vw,1.5rem)", color: "rgba(255,255,255,0.7)", marginTop: "0.3rem" }}>-- Your Santhosh {"\uD83D\uDC95"}</p>
      </div>
      {naughtyMode && phase >= 4 && <p style={{ marginTop: "2rem", fontFamily: "'Lora',Georgia,serif", fontSize: "0.75rem", color: "rgba(255,255,255,0.2)", fontStyle: "italic" }}>For your eyes only {"\uD83D\uDD12"}</p>}
    </div>
  );
}

/* ==================================================================
   MAIN APP
================================================================== */
export default function App() {
  const [scene, setScene] = useState(0);
  const [transitioning, setTransitioning] = useState(false);
  const [naughtyMode, setNaughtyMode] = useState(false);
  const [kisses, setKisses] = useState(0);
  const [showReward, setShowReward] = useState(false);
  const [rewardShown, setRewardShown] = useState(false);
  const KISS_GOAL = 6;
  const kissPct = Math.min((kisses / KISS_GOAL) * 100, 100);

  const handleHeartCollect = useCallback(() => setKisses(p => p + 1), []);

  useEffect(() => {
    if (kisses >= KISS_GOAL && !rewardShown) {
      setTimeout(() => { setShowReward(true); setRewardShown(true); }, 500);
    }
  }, [kisses, rewardShown]);

  const content = naughtyMode ? CONTENT.flirty : CONTENT.sweet;

  const goToScene = useCallback((next) => {
    setTransitioning(true);
    setTimeout(() => {
      setScene(next);
      window.scrollTo(0, 0);
      requestAnimationFrame(() => { setTransitioning(false); });
    }, 280);
  }, []);

  const icons = ["\uD83D\uDC8C", "\uD83D\uDC97", "\u2728", "\u2764\uFE0F"];

  let currentScene;
  if (scene === 0) currentScene = <IntroScene onNext={() => goToScene(1)} content={content} />;
  else if (scene === 1) currentScene = <ReasonsScene onNext={() => goToScene(2)} content={content} naughtyMode={naughtyMode} />;
  else if (scene === 2) currentScene = <MemoriesScene onNext={() => goToScene(3)} content={content} />;
  else currentScene = <FinaleScene content={content} naughtyMode={naughtyMode} />;

  return (
    <div style={{
      minHeight: "100vh", minHeight: "100dvh",
      background: naughtyMode
        ? "linear-gradient(135deg,#1a0005 0%,#3d0a1f 25%,#2a0a2e 50%,#3d0a1f 75%,#1a0005 100%)"
        : "linear-gradient(135deg,#1a0011 0%,#2d0a1f 25%,#1a0a2e 50%,#2d0a1f 75%,#1a0011 100%)",
      overflow: "hidden", position: "relative", transition: "background 0.8s ease",
    }}>
      <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;1,400&family=Lora:ital,wght@0,400;0,600;1,400&display=swap" rel="stylesheet" />
      <style>{STYLES}</style>

      <NaughtyToggle isOn={naughtyMode} onToggle={() => setNaughtyMode(p => !p)} />
      <KissMeter percent={kissPct} />
      {showReward && <RewardModal onClose={() => setShowReward(false)} />}

      <div className="glow-orb" style={{ width: "300px", height: "300px", background: "radial-gradient(circle,rgba(201,24,74,0.15),transparent)", top: "10%", left: "10%", animation: "pulse 8s ease-in-out infinite" }} />
      <div className="glow-orb" style={{ width: "250px", height: "250px", background: "radial-gradient(circle,rgba(255,107,157,0.1),transparent)", bottom: "20%", right: "5%", animation: "pulse 10s ease-in-out infinite 2s" }} />
      <div className="glow-orb" style={{ width: "200px", height: "200px", background: "radial-gradient(circle,rgba(120,20,80,0.12),transparent)", top: "50%", left: "50%", transform: "translate(-50%,-50%)", animation: "pulse 12s ease-in-out infinite 4s" }} />

      <FloatingHearts count={scene === 3 ? 40 : 20} onCollect={handleHeartCollect} />

      <div style={{ opacity: transitioning ? 0 : 1, transform: transitioning ? "scale(0.98)" : "scale(1)", transition: "all 0.3s ease" }}>
        {currentScene}
      </div>

      <div style={{ position: "fixed", bottom: "1.5rem", left: "50%", transform: "translateX(-50%)", display: "flex", gap: "0.5rem", zIndex: 100, opacity: 0.4 }}>
        {icons.map((icon, i) => (
          <span key={i} style={{ fontSize: scene === i ? "1rem" : "0.7rem", transition: "all 0.4s ease", filter: scene >= i ? "none" : "grayscale(1)", opacity: scene >= i ? 1 : 0.3 }}>{icon}</span>
        ))}
      </div>
    </div>
  );
}
