import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { ArrowDown, ArrowRight, ArrowUpRight, Gift, Heart, Menu, Pause, Play, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { birthday, type Memory } from "@/lib/birthday-content";

export const Route = createFileRoute("/")({
  component: BirthdayPage,
});

const nav = [
  ["Home", "home"],
  ["Memories", "memories"],
  ["Journey", "journey"],
  ["Reasons", "reasons"],
  ["Promises", "promises"],
  ["Surprises", "surprises"],
  ["Open When", "open-when"],
  ["Letter", "letter"],
  ["Wish", "wish"],
] as const;

// Deterministic values so server and client render the same markup.
const floatingHearts = Array.from({ length: 16 }, (_, i) => ({
  left: (i * 37) % 100,
  delay: (i * 1.3) % 9,
  duration: 9 + (i % 5) * 2,
  size: 14 + ((i * 7) % 22),
  glyph: i % 3 === 0 ? "✦" : "♥",
}));

const confetti = Array.from({ length: 28 }, (_, i) => ({
  x: Math.round(Math.cos((i / 28) * Math.PI * 2) * (120 + (i % 4) * 30)),
  y: Math.round(Math.sin((i / 28) * Math.PI * 2) * (90 + (i % 3) * 30)) - 60,
  glyph: ["♥", "✦", "✿", "♡", "✧"][i % 5],
}));

function scrollTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
}

function SectionTitle({ kicker, title, subtitle }: { kicker: string; title: ReactNode; subtitle?: string }) {
  return (
    <div className="section-heading reveal">
      <span className="eyebrow">{kicker}</span>
      <h2 className="display-title">{title}</h2>
      {subtitle && <p>{subtitle}</p>}
    </div>
  );
}

function Polaroid({ memory, index }: { memory: Memory; index: number }) {
  return (
    <figure className={`polaroid polaroid-${index % 5} reveal`} style={{ "--i": index } as CSSProperties}>
      <div className="photo-wrap">
        {memory.image ? (
          <img src={memory.image} alt={memory.alt} loading="lazy" style={{ objectPosition: memory.position }} />
        ) : (
          <div className="photo-placeholder" role="img" aria-label={memory.alt}>
            <Heart size={34} strokeWidth={1.2} />
            <span>us ♡</span>
          </div>
        )}
      </div>
      <figcaption>
        <span>{memory.caption}</span>
        {memory.date && <small>{memory.date}</small>}
      </figcaption>
    </figure>
  );
}

function BirthdayPage() {
  const { nickname, age, yearsTogether } = birthday;
  const [menuOpen, setMenuOpen] = useState(false);
  const [openGift, setOpenGift] = useState<number | null>(null);
  const [finalOpen, setFinalOpen] = useState(false);
  const [candlesOut, setCandlesOut] = useState(false);
  const [musicPlaying, setMusicPlaying] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [openNotes, setOpenNotes] = useState<number[]>([]);
  const audioRef = useRef<HTMLAudioElement>(null);
  const gift = openGift !== null ? birthday.gifts[openGift] : null;

  // Scroll-driven effects: progress bar, solid header, hero parallax.
  useEffect(() => {
    const root = document.documentElement;
    let raf = 0;
    function update() {
      const max = root.scrollHeight - window.innerHeight;
      root.style.setProperty("--progress", String(max > 0 ? window.scrollY / max : 0));
      root.style.setProperty("--sy", String(Math.min(window.scrollY, window.innerHeight)));
      setScrolled(window.scrollY > 40);
    }
    function onScroll() {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    }
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  // Little heart sparkles that follow the mouse (desktop only, respects reduced motion).
  useEffect(() => {
    if (!matchMedia("(pointer: fine)").matches || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let last = 0;
    function onMove(e: PointerEvent) {
      const now = performance.now();
      if (now - last < 70) return;
      last = now;
      const s = document.createElement("span");
      s.className = "cursor-sparkle";
      s.textContent = Math.random() > 0.5 ? "♥" : "✦";
      s.style.left = `${e.clientX}px`;
      s.style.top = `${e.clientY}px`;
      document.body.appendChild(s);
      s.addEventListener("animationend", () => s.remove());
    }
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        }),
      { threshold: 0.12 },
    );
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpenGift(null);
        setFinalOpen(false);
        setMenuOpen(false);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    document.body.style.overflow = openGift !== null || finalOpen || menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [openGift, finalOpen, menuOpen]);

  function toggleMusic() {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) audio.play().then(() => setMusicPlaying(true)).catch(() => setMusicPlaying(false));
    else {
      audio.pause();
      setMusicPlaying(false);
    }
  }

  function closeModal() {
    setOpenGift(null);
    setFinalOpen(false);
  }

  return (
    <div className="birthday-site">
      <div className="intro-curtain" aria-hidden="true">
        <span className="curtain-heart">♥</span>
        <span className="curtain-text">for my {nickname}</span>
      </div>
      <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
        <span className="scroll-progress" aria-hidden="true" />
        <a className="wordmark" href="#home" onClick={() => setMenuOpen(false)} aria-label={`For ${nickname}, back to top`}>
          <span className="logo-heart">♥</span>
          <span>
            for {nickname.toLowerCase()}
            <span className="wordmark-dot">.</span>
          </span>
        </a>
        <nav className="desktop-nav" aria-label="Main navigation">
          {nav.map(([label, id]) => (
            <a key={id} href={`#${id}`}>
              {label}
            </a>
          ))}
        </nav>
        <Button variant="ghost" size="icon" className="mobile-menu-button" onClick={() => setMenuOpen(true)} aria-label="Open menu">
          <Menu size={22} />
        </Button>
      </header>

      {menuOpen && (
        <div className="mobile-menu-backdrop" onClick={() => setMenuOpen(false)}>
          <nav className="mobile-menu" aria-label="Mobile navigation" onClick={(e) => e.stopPropagation()}>
            <div className="mobile-menu-top">
              <span>for {nickname.toLowerCase()} ♥</span>
              <Button variant="ghost" size="icon" onClick={() => setMenuOpen(false)} aria-label="Close menu">
                <X />
              </Button>
            </div>
            {nav.map(([label, id], i) => (
              <a href={`#${id}`} key={id} onClick={() => setMenuOpen(false)}>
                <small>0{i + 1}</small>
                {label}
                <ArrowUpRight size={18} />
              </a>
            ))}
          </nav>
        </div>
      )}

      <main>
        <section id="home" className="hero">
          <img className="hero-image" src={birthday.heroImage} alt="" aria-hidden="true" fetchPriority="high" />
          <div className="hero-wash" />
          <div className="hero-glow hero-glow-one" />
          <div className="hero-glow hero-glow-two" />
          <div className="floating-hearts" aria-hidden="true">
            {floatingHearts.map((h, i) => (
              <span
                key={i}
                style={
                  {
                    left: `${h.left}%`,
                    fontSize: `${h.size}px`,
                    animationDelay: `${h.delay}s`,
                    animationDuration: `${h.duration}s`,
                  } as CSSProperties
                }
              >
                {h.glyph}
              </span>
            ))}
          </div>
          <div className="hero-content">
            <span className="hero-badge hero-in" style={{ "--d": "2.3s" } as CSSProperties}>
              <span className="hero-badge-age">{age}</span> TODAY IS ALL ABOUT YOU ✦
            </span>
            <h1>
              <span className="line">
                <span style={{ "--d": "2.45s" } as CSSProperties}>Happy Birthday,</span>
              </span>
              <span className="line">
                <span style={{ "--d": "2.65s" } as CSSProperties}>
                  <em>{nickname}</em>
                  <span className="hero-heart">♥</span>
                </span>
              </span>
            </h1>
            <p className="hero-in" style={{ "--d": "2.9s" } as CSSProperties}>
              Today the whole internet should pause for you, but this little corner is all yours. Every word, every page,
              every heart here was made for the girl who owns mine.
            </p>
            <div className="hero-actions hero-in" style={{ "--d": "3.1s" } as CSSProperties}>
              <Button className="pill-button hero-cta" onClick={() => scrollTo("intro")}>
                Begin your surprise <ArrowRight size={16} />
              </Button>
              <span className="hero-note handwritten">made with all my heart ♡</span>
            </div>
          </div>
          <a className="scroll-cue" href="#intro" aria-label="Scroll to the note">
            <ArrowDown size={18} />
          </a>
        </section>

        <div className="marquee" aria-hidden="true">
          <div className="marquee-track">
            {Array.from({ length: 2 }, (_, k) => (
              <span key={k}>
                {Array.from({ length: 4 }, () => `Happy Birthday, ${nickname} ♥ ${age} and glowing ✦ My forever ♥ `).join("")}
              </span>
            ))}
          </div>
        </div>

        <section id="intro" className="intro-section section-pad">
          <div className="intro-inner reveal">
            <div className="intro-spark">♥</div>
            <span className="eyebrow">A NOTE BEFORE WE BEGIN</span>
            <h2>
              Before you scroll, <em>my love…</em>
            </h2>
            <p>
              For {yearsTogether} years you've been the calm in my chaos and the brightest part of my days. I wanted to give
              you something you could come back to whenever you miss me: a little home for us, filled with the things my
              heart keeps wanting to tell you.
            </p>
            <div className="handwritten intro-signoff">Take your time. It's all for you. ♡</div>
            <Button variant="outline" className="outline-button" onClick={() => scrollTo("memories")}>
              Open our memories <ArrowRight size={16} />
            </Button>
          </div>
        </section>

        <section className="stats-strip" aria-label="Us, in numbers">
          {[
            [String(age), "years of you"],
            [yearsTogether, "years of us, so far"],
            ["1", "girl for me"],
            ["∞", "the love left to give"],
          ].map(([value, label], i) => (
            <div className="stat reveal" key={label} style={{ "--i": i } as CSSProperties}>
              <strong>{value}</strong>
              <span>{label}</span>
            </div>
          ))}
        </section>

        <section id="memories" className="memories-section section-pad">
          <div className="content-width">
            <SectionTitle
              kicker="CHAPTER 01 / OUR STORY"
              title="Moments I Keep Close"
              subtitle="Little frames of a love story I never want to stop living."
            />
            <div className="memories-grid">
              {birthday.memories.map((memory, i) => (
                <Polaroid key={i} memory={memory} index={i} />
              ))}
            </div>
            <p className="memories-footer handwritten">Still writing us, one beautiful day at a time. ♡</p>
          </div>
        </section>

        <section id="journey" className="journey-section section-pad">
          <div className="content-width">
            <SectionTitle
              kicker="CHAPTER 02 / OUR JOURNEY"
              title={
                <>
                  How we got <em>here</em>
                </>
              }
              subtitle="Every step of the way, it was always leading to you."
            />
            <ol className="timeline">
              {birthday.journey.map((step, i) => (
                <li className={`timeline-item reveal ${i % 2 ? "is-right" : ""}`} key={step.title} style={{ "--i": 0 } as CSSProperties}>
                  <span className="timeline-dot">{i === birthday.journey.length - 1 ? "∞" : "♥"}</span>
                  <div className="timeline-card">
                    <small>{step.when}</small>
                    <h3>{step.title}</h3>
                    <p>{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="about-you" className="about-section section-pad">
          <div className="about-inner reveal">
            <span className="eyebrow">IF YOU EVER WONDER WHAT YOU ARE TO ME</span>
            <h2>The answer is always the same:</h2>
            <div className="impossible">
              my home<span>.</span>
            </div>
            <p>The place my heart runs to, no matter where I am. And you go by many names:</p>
            <div className="word-cloud">
              {["My Fatto", "Cutiepie", "Wifey", "Sweetheart", "Bestie", "My No. 1", "Perfectionist", "My Forever"].map(
                (word, i) => (
                  <span key={word} style={{ "--i": i } as CSSProperties}>{word}</span>
                ),
              )}
            </div>
          </div>
        </section>

        <section id="reasons" className="love-section section-pad">
          <div className="content-width">
            <SectionTitle
              kicker="CHAPTER 03 / ALL THE REASONS"
              title="Why It Will Always Be You"
              subtitle="A few of the endless reasons, written down so you never forget them."
            />
            <div className="qualities-grid">
              {birthday.qualities.map((quality, i) => (
                <article className="quality-card reveal" key={quality.title} style={{ "--i": i % 3 } as CSSProperties}>
                  <span className="quality-icon">{quality.symbol}</span>
                  <span className="quality-number">0{i + 1}</span>
                  <h3>{quality.title}</h3>
                  <p>{quality.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="wishes" className="wishes-section section-pad">
          <div className="content-width">
            <SectionTitle
              kicker="FOR YOUR NEW YEAR"
              title={
                <>
                  {age} wishes for your <em>{age}nd</em>
                </>
              }
              subtitle="One little dua for every beautiful year of you."
            />
            <div className="wishes-grid">
              {birthday.wishes.map((wish, i) => (
                <span className="wish-chip reveal" key={wish} style={{ "--i": i % 6 } as CSSProperties}>
                  <b>{String(i + 1).padStart(2, "0")}</b>
                  {wish}
                </span>
              ))}
            </div>
          </div>
        </section>

        <section id="promises" className="promises-section section-pad">
          <div className="content-width">
            <SectionTitle
              kicker="CHAPTER 04 / MY WORD TO YOU"
              title={
                <>
                  Promises I'll <em>keep</em>
                </>
              }
              subtitle="Written today, kept for a lifetime."
            />
            <ol className="promises-list">
              {birthday.promises.map((promise, i) => (
                <li className="promise reveal" key={i} style={{ "--i": i } as CSSProperties}>
                  <span className="promise-mark">♥</span>
                  <p>{promise}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="surprises" className="gifts-section section-pad">
          <div className="content-width">
            <SectionTitle
              kicker="CHAPTER 05 / JUST FOR YOU"
              title="Little Surprises"
              subtitle="Tap each one. Every box holds a piece of my heart."
            />
            <div className="gifts-grid">
              {birthday.gifts.map((g, i) => (
                <button className="gift-item reveal" key={g.label} style={{ "--i": i } as CSSProperties} onClick={() => setOpenGift(i)} aria-label={`Open ${g.label}`}>
                  <span className="gift-art">
                    <span className="gift-lid" />
                    <span className="gift-box">
                      <span className="gift-ribbon" />
                    </span>
                    <span className="gift-bow">{g.icon}</span>
                  </span>
                  <span className="gift-label">
                    {g.label}
                    <ArrowUpRight size={17} />
                  </span>
                  <small>GIFT 0{i + 1}</small>
                </button>
              ))}
            </div>
          </div>
        </section>

        <section id="open-when" className="openwhen-section section-pad">
          <div className="content-width">
            <SectionTitle
              kicker="KEEP THESE FOR LATER"
              title={
                <>
                  Open when<em>…</em>
                </>
              }
              subtitle="Little notes for the moments I can't be right there with you."
            />
            <div className="openwhen-grid">
              {birthday.openWhen.map((item, i) => {
                const open = openNotes.includes(i);
                return (
                  <button
                    className="envelope reveal"
                    key={item.when}
                    style={{ "--i": i % 3 } as CSSProperties}
                    aria-pressed={open}
                    aria-label={`Open when ${item.when}`}
                    onClick={() => setOpenNotes((prev) => (open ? prev.filter((n) => n !== i) : [...prev, i]))}
                  >
                    <span className="envelope-inner">
                      <span className="envelope-front">
                        <span className="envelope-seal">♥</span>
                        <small>OPEN WHEN</small>
                        <strong>{item.when}</strong>
                        <em>tap to open</em>
                      </span>
                      <span className="envelope-back">
                        <span>{item.note}</span>
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        <section id="letter" className="letter-section section-pad">
          <div className="content-width">
            <SectionTitle kicker="CHAPTER 06 / FROM MY HEART" title="A Letter For You" subtitle="The words I carry with me every day." />
            <div className="letter-paper reveal">
              <div className="letter-top">
                <span>FOR MY {nickname.toUpperCase()}</span>
                <Heart size={18} strokeWidth={1.3} />
              </div>
              <div className="letter-copy">
                {birthday.letter.map((paragraph, i) => (
                  <p key={i} style={{ "--i": i } as CSSProperties}>{paragraph}</p>
                ))}
              </div>
              <span className="letter-seal">♥</span>
            </div>
          </div>
        </section>

        <section id="wish" className="cake-section section-pad">
          <div className="cake-content reveal">
            <span className="eyebrow">MAKE A WISH</span>
            <h2>
              Make a wish, <em>birthday girl</em>
            </h2>
            <p>Close your eyes and wish for anything. Mine came true the day I met you.</p>

            <div
              className={`cake-illustration ${candlesOut ? "candles-out" : ""}`}
              role="img"
              aria-label={candlesOut ? "Birthday cake with blown-out candles" : "Birthday cake with lit candles"}
            >
              <div className="cake-topper">{age}</div>
              <div className="candles">
                {[0, 1, 2].map((i) => (
                  <span className="candle" key={i}>
                    <span className="flame" />
                    <span className="smoke">∿</span>
                  </span>
                ))}
              </div>
              <div className="cake-top" />
              <div className="cake-body">
                <span className="cake-detail">♥</span>
              </div>
              <div className="cake-plate" />
              {candlesOut && (
                <div className="confetti" aria-hidden="true">
                  {confetti.map((c, i) => (
                    <span key={i} style={{ "--x": `${c.x}px`, "--y": `${c.y}px` } as CSSProperties}>
                      {c.glyph}
                    </span>
                  ))}
                </div>
              )}
            </div>

            <Button className="pill-button" onClick={() => setCandlesOut((v) => !v)}>
              {candlesOut ? "Light them again" : "Blow out the candles"}
              <span aria-hidden="true">✧</span>
            </Button>

            {candlesOut && (
              <div className="wish-result" role="status">
                <strong>Your wish is safe with the stars. ♡</strong>
                <p>And I pray Allah grants it, and that I get to watch it come true beside you.</p>
              </div>
            )}
          </div>
        </section>

        <section className="final-section section-pad">
          <div className="final-content reveal">
            <span className="eyebrow">THE LAST PAGE… OR IS IT?</span>
            <div className="final-ornament">♥</div>
            <h2>
              One More <em>Surprise…</em>
            </h2>
            <p>Because one day could never be enough to celebrate you.</p>
            <Button className="pill-button final-button" onClick={() => setFinalOpen(true)}>
              Open your final gift <Gift size={18} />
            </Button>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <span className="footer-mark">♥</span>
        <p>Made with all my love, for my {nickname}.</p>
        <span>HAPPY {age}ND BIRTHDAY ✦ YOURS, FOREVER</span>
      </footer>

      {birthday.musicSrc && (
        <div className="music-control">
          <audio ref={audioRef} src={birthday.musicSrc} loop preload="none" onPause={() => setMusicPlaying(false)} />
          <button onClick={toggleMusic} aria-label={musicPlaying ? "Pause music" : "Play music"}>
            {musicPlaying ? <Pause size={18} /> : <Play size={18} />}
          </button>
        </div>
      )}

      {(gift || finalOpen) && (
        <div className="modal-overlay" onClick={closeModal}>
          <div
            className="surprise-modal"
            role="dialog"
            aria-modal="true"
            aria-label={finalOpen ? "Final birthday surprise" : gift?.title}
            onClick={(e) => e.stopPropagation()}
          >
            <Button variant="ghost" size="icon" className="modal-close" onClick={closeModal} aria-label="Close surprise">
              <X size={20} />
            </Button>
            <div className="confetti modal-burst" aria-hidden="true">
              {confetti.map((c, i) => (
                <span key={i} style={{ "--x": `${c.x}px`, "--y": `${c.y}px` } as CSSProperties}>
                  {c.glyph}
                </span>
              ))}
            </div>
            <div className="modal-sparkles" aria-hidden="true">
              ✦ &nbsp; ♥ &nbsp; ✧
            </div>
            <span className="eyebrow">{finalOpen ? "FOR YOU, ALWAYS" : "A LITTLE SOMETHING FOR YOU"}</span>
            <div className="modal-symbol">{finalOpen ? "♥" : gift?.icon}</div>
            <h2>{finalOpen ? `Happy Birthday, ${nickname}!` : gift?.title}</h2>
            <p>{finalOpen ? birthday.finalMessage : gift?.message}</p>
            {finalOpen && (
              <Button
                className="pill-button"
                onClick={() => {
                  setFinalOpen(false);
                  setCandlesOut(false);
                  scrollTo("home");
                }}
              >
                Replay the journey ↺
              </Button>
            )}
            <span className="modal-bottom">WITH ALL MY LOVE ♥</span>
          </div>
        </div>
      )}
    </div>
  );
}
