import { useState, useEffect, useRef, useCallback } from "react";
import emailjs from '@emailjs/browser';

/* ═══════════════════════════════════════════
   PIXELIS STUDIO V2 — LUXURY REFINED EDITION
   Direction: Dark luxury, copper & emerald
   ═══════════════════════════════════════════ */

const C = {
  void: "#08090C",
  obsidian: "#0D0F14",
  onyx: "#12141B",
  slate: "#1A1D27",
  graphite: "#252833",
  mist: "#6B7394",
  silver: "#9BA3C2",
  pearl: "#D4D9ED",
  white: "#F0F2FA",
  emerald: "#2DD4A0",
  emeraldDark: "#1AAF82",
  emeraldGlow: "rgba(45,212,160,0.15)",
  copper: "#D4875A",
  copperLight: "#E8A87C",
  copperGlow: "rgba(212,135,90,0.12)",
};

const FONTS = `@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;0,800;1,400;1,500&family=Outfit:wght@300;400;500;600;700&display=swap');`;

/* ─── HOOKS ─── */
function useInView(t = 0.12) {
  const ref = useRef(null);
  const [v, setV] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setV(true); obs.disconnect(); } }, { threshold: t });
    obs.observe(el);
    return () => obs.disconnect();
  }, [t]);
  return [ref, v];
}

function useMouseParallax(intensity = 0.02) {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  useEffect(() => {
    const h = (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * intensity;
      const y = (e.clientY / window.innerHeight - 0.5) * intensity;
      setPos({ x, y });
    };
    window.addEventListener("mousemove", h);
    return () => window.removeEventListener("mousemove", h);
  }, [intensity]);
  return pos;
}

/* ─── COMPONENTS ─── */
function Reveal({ children, delay = 0, y = 50, className = "", style = {} }) {
  const [ref, visible] = useInView();
  return (
    <div ref={ref} className={className} style={{
      opacity: visible ? 1 : 0,
      transform: visible ? "translateY(0)" : `translateY(${y}px)`,
      transition: `opacity 0.9s cubic-bezier(.16,1,.3,1) ${delay}s, transform 0.9s cubic-bezier(.16,1,.3,1) ${delay}s`,
      ...style,
    }}>{children}</div>
  );
}

function GrainOverlay() {
  return <div style={{
    position: "fixed", inset: 0, zIndex: 9999, pointerEvents: "none", opacity: 0.028,
    backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
  }} />;
}

function FloatingOrb({ color, size, top, left, delay = 0 }) {
  return <div style={{
    position: "absolute", width: size, height: size, top, left,
    background: `radial-gradient(circle, ${color} 0%, transparent 70%)`,
    borderRadius: "50%", filter: "blur(60px)", opacity: 0.6,
    animation: `orbFloat 12s ease-in-out ${delay}s infinite alternate`,
    pointerEvents: "none",
  }} />;
}

/* ─── NAVBAR ─── */
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", h); return () => window.removeEventListener("scroll", h);
  }, []);

  const links = ["Services", "Processus", "Tarif", "Contact"];
  const ids = ["services", "process", "pricing", "contact"];

  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 1000,
      background: scrolled ? "rgba(8,9,12,0.88)" : "transparent",
      backdropFilter: scrolled ? "blur(24px) saturate(1.4)" : "none",
      borderBottom: scrolled ? `1px solid rgba(45,212,160,0.06)` : "none",
      transition: "all 0.5s cubic-bezier(.16,1,.3,1)", padding: scrolled ? "14px 0" : "24px 0",
    }}>
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 32px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <a href="#" style={{ textDecoration: "none", display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{
            width: 40, height: 40, borderRadius: 10, position: "relative", overflow: "hidden",
            background: `linear-gradient(135deg, ${C.emerald}, ${C.copper})`,
          }}>
            <div style={{
              position: "absolute", inset: 2, borderRadius: 8, background: C.void,
              display: "flex", alignItems: "center", justifyContent: "center",
              fontFamily: "'Playfair Display', serif", fontSize: 20, fontWeight: 700,
              background: `linear-gradient(135deg, ${C.obsidian} 40%, ${C.slate})`,
              color: C.emerald,
            }}>P</div>
          </div>
          <span style={{ fontFamily: "'Playfair Display', serif", fontSize: 20, fontWeight: 600, letterSpacing: "-0.01em" }}>
            <span style={{ color: C.pearl }}>Pixelis</span>
            <span style={{ color: C.copper }}> Studio</span>
          </span>
        </a>

        <div className="dsk-nav" style={{ display: "flex", gap: 36, alignItems: "center" }}>
          {links.map((l, i) => (
            <a key={l} href={`#${ids[i]}`} style={{
              color: C.mist, textDecoration: "none", fontSize: 13.5, fontWeight: 500,
              fontFamily: "'Outfit', sans-serif", letterSpacing: "0.04em", textTransform: "uppercase",
              transition: "color 0.3s", position: "relative", padding: "4px 0",
            }}
              onMouseOver={e => e.target.style.color = C.emerald}
              onMouseOut={e => e.target.style.color = C.mist}
            >{l}</a>
          ))}
          <a href="#contact" style={{
            padding: "11px 28px", borderRadius: 8, textDecoration: "none",
            fontFamily: "'Outfit', sans-serif", fontSize: 13.5, fontWeight: 600,
            letterSpacing: "0.04em", textTransform: "uppercase",
            color: C.void, background: `linear-gradient(135deg, ${C.emerald}, ${C.emeraldDark})`,
            boxShadow: `0 0 24px ${C.emeraldGlow}, 0 4px 12px rgba(0,0,0,0.3)`,
            transition: "all 0.3s",
          }}
            onMouseOver={e => { e.target.style.transform = "translateY(-2px)"; e.target.style.boxShadow = `0 0 40px ${C.emeraldGlow}, 0 8px 24px rgba(0,0,0,0.4)`; }}
            onMouseOut={e => { e.target.style.transform = "none"; e.target.style.boxShadow = `0 0 24px ${C.emeraldGlow}, 0 4px 12px rgba(0,0,0,0.3)`; }}
          >Devis gratuit</a>
        </div>

        <button className="mob-burger" onClick={() => setMenuOpen(!menuOpen)} style={{
          display: "none", background: "none", border: "none", cursor: "pointer", padding: 8, zIndex: 10,
        }}>
          <div style={{ width: 26, display: "flex", flexDirection: "column", gap: 6 }}>
            <span style={{ height: 2, background: C.emerald, borderRadius: 2, transition: "all 0.3s", transform: menuOpen ? "rotate(45deg) translate(5.5px,5.5px)" : "none" }} />
            <span style={{ height: 2, background: C.pearl, borderRadius: 2, transition: "all 0.3s", opacity: menuOpen ? 0 : 1 }} />
            <span style={{ height: 2, background: C.copper, borderRadius: 2, transition: "all 0.3s", transform: menuOpen ? "rotate(-45deg) translate(5.5px,-5.5px)" : "none" }} />
          </div>
        </button>
      </div>

      {menuOpen && (
        <div style={{
          position: "absolute", top: "100%", left: 0, right: 0,
          background: "rgba(8,9,12,0.96)", backdropFilter: "blur(24px)",
          padding: "24px 32px", borderTop: `1px solid rgba(45,212,160,0.08)`,
        }}>
          {links.map((l, i) => (
            <a key={l} href={`#${ids[i]}`} onClick={() => setMenuOpen(false)} style={{
              display: "block", color: C.silver, textDecoration: "none", fontSize: 16,
              fontFamily: "'Outfit', sans-serif", padding: "12px 0",
              borderBottom: `1px solid rgba(255,255,255,0.04)`,
            }}>{l}</a>
          ))}
        </div>
      )}
    </nav>
  );
}


/* ─── HERO ─── */
function Hero() {
  return (
    <section style={{
      minHeight: "100vh", display: "flex", alignItems: "center", position: "relative",
      overflow: "hidden", background: C.void,
    }}>
      {/* Static grid */}
      <div style={{
        position: "absolute", inset: 0, opacity: 0.03,
        backgroundImage: `linear-gradient(${C.emerald} 1px, transparent 1px), linear-gradient(90deg, ${C.emerald} 1px, transparent 1px)`,
        backgroundSize: "80px 80px",
      }} />

      {/* Static gradient blobs */}
      <div style={{
        position: "absolute", top: "-15%", right: "10%", width: "45vw", height: "45vw",
        background: `radial-gradient(circle, ${C.emeraldGlow} 0%, transparent 70%)`,
        borderRadius: "50%", filter: "blur(80px)", opacity: 0.5, pointerEvents: "none",
      }} />
      <div style={{
        position: "absolute", bottom: "-10%", left: "-5%", width: "35vw", height: "35vw",
        background: `radial-gradient(circle, ${C.copperGlow} 0%, transparent 70%)`,
        borderRadius: "50%", filter: "blur(80px)", opacity: 0.4, pointerEvents: "none",
      }} />

      {/* Thin decorative line */}
      <div style={{
        position: "absolute", top: "50%", left: 0, right: 0, height: 1,
        background: `linear-gradient(90deg, transparent, rgba(45,212,160,0.06), transparent)`,
      }} />

      <div style={{
        maxWidth: 860, margin: "0 auto", padding: "160px 32px 120px",
        position: "relative", zIndex: 2, textAlign: "center",
      }}>
        <div style={{ marginBottom: 36 }}>
          <div style={{
            display: "inline-flex", alignItems: "center", gap: 10, padding: "8px 18px",
            background: `linear-gradient(135deg, rgba(45,212,160,0.08), rgba(212,135,90,0.06))`,
            border: `1px solid rgba(45,212,160,0.12)`, borderRadius: 50,
          }}>
            <div style={{ width: 6, height: 6, borderRadius: "50%", background: C.emerald, boxShadow: `0 0 12px ${C.emerald}` }} />
            <span style={{ fontFamily: "'Outfit', sans-serif", fontSize: 12, color: C.emerald, fontWeight: 600, letterSpacing: "0.1em" }}>
              DISPONIBLE POUR NOUVEAUX PROJETS
            </span>
          </div>
        </div>

        <h1 style={{
          fontFamily: "'Playfair Display', serif", fontSize: "clamp(40px, 6vw, 76px)",
          fontWeight: 700, lineHeight: 1.08, letterSpacing: "-0.03em", marginBottom: 28,
        }}>
          <span style={{ color: C.pearl }}>Votre entreprise m&eacute;rite</span><br />
          <span style={{ color: C.pearl }}>un site </span>
          <span style={{ position: "relative", display: "inline-block" }}>
            <span style={{
              background: `linear-gradient(135deg, ${C.emerald}, ${C.copperLight})`,
              WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
            }}>&agrave; la hauteur</span>
            <svg style={{ position: "absolute", bottom: -4, left: 0, width: "100%", height: 10 }} viewBox="0 0 200 10">
              <path d="M2 7 C50 1, 150 1, 198 7" stroke={C.copper} strokeWidth="2" fill="none" strokeLinecap="round" opacity="0.4" />
            </svg>
          </span>
          <br />
          <span style={{
            fontStyle: "italic", fontWeight: 400, color: C.mist, fontSize: "clamp(34px, 5vw, 64px)",
          }}>de vos ambitions.</span>
        </h1>

        <p style={{
          fontFamily: "'Outfit', sans-serif", fontSize: 18, color: C.mist,
          lineHeight: 1.8, maxWidth: 560, margin: "0 auto 44px",
        }}>
          Nous concevons des vitrines digitales sur-mesure qui donnent envie
          &agrave; vos visiteurs de vous contacter. Design premium, SEO int&eacute;gr&eacute;, r&eacute;sultats mesurables.
        </p>

        <div style={{
          display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap", marginBottom: 56,
        }}>
          <a href="#contact" style={{
            padding: "16px 40px", borderRadius: 10, textDecoration: "none",
            fontFamily: "'Outfit', sans-serif", fontSize: 16, fontWeight: 600,
            color: C.void, background: `linear-gradient(135deg, ${C.emerald}, ${C.emeraldDark})`,
            boxShadow: `0 0 30px ${C.emeraldGlow}, 0 8px 20px rgba(0,0,0,0.4)`,
            transition: "all 0.3s",
            display: "inline-flex", alignItems: "center", gap: 10,
          }}
            onMouseOver={e => { e.target.style.transform = "translateY(-2px)"; e.target.style.boxShadow = `0 0 40px rgba(45,212,160,0.2), 0 12px 28px rgba(0,0,0,0.5)`; }}
            onMouseOut={e => { e.target.style.transform = "none"; e.target.style.boxShadow = `0 0 30px ${C.emeraldGlow}, 0 8px 20px rgba(0,0,0,0.4)`; }}
          >
            Demander un devis <span style={{ fontSize: 18 }}>&rarr;</span>
          </a>
          <a href="#services" style={{
            padding: "16px 40px", borderRadius: 10, textDecoration: "none",
            fontFamily: "'Outfit', sans-serif", fontSize: 16, fontWeight: 500,
            color: C.pearl, background: "rgba(255,255,255,0.04)",
            border: `1px solid rgba(255,255,255,0.1)`,
            transition: "all 0.3s",
          }}
            onMouseOver={e => { e.target.style.background = "rgba(255,255,255,0.08)"; e.target.style.borderColor = "rgba(45,212,160,0.2)"; }}
            onMouseOut={e => { e.target.style.background = "rgba(255,255,255,0.04)"; e.target.style.borderColor = "rgba(255,255,255,0.1)"; }}
          >
            D&eacute;couvrir nos services
          </a>
        </div>

        {/* Experience line */}
        <div style={{
          display: "inline-flex", alignItems: "center", gap: 14,
          padding: "16px 28px", borderRadius: 14,
          background: `linear-gradient(135deg, rgba(45,212,160,0.04), rgba(212,135,90,0.04))`,
          border: `1px solid rgba(255,255,255,0.05)`,
        }}>
          <div style={{
            width: 40, height: 40, borderRadius: 10, flexShrink: 0,
            background: `linear-gradient(135deg, rgba(45,212,160,0.12), rgba(212,135,90,0.12))`,
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 18,
          }}>✦</div>
          <p style={{
            fontFamily: "'Outfit', sans-serif", fontSize: 14, color: C.silver,
            lineHeight: 1.55, textAlign: "left",
          }}>
            Plus de <span style={{ color: C.emerald, fontWeight: 600 }}>10 ans d&apos;expertise</span> en marketing digital
            &amp; cr&eacute;ation de sites web au service des entreprises.
          </p>
        </div>
      </div>

      {/* Bottom fade */}
      <div style={{
        position: "absolute", bottom: 0, left: 0, right: 0, height: 200,
        background: `linear-gradient(transparent, ${C.obsidian})`,
        pointerEvents: "none",
      }} />
    </section>
  );
}


/* ─── SERVICE ICONS (larger) ─── */
function SvcIcon({ type, color, size = 34 }) {
  const props = { width: size, height: size, viewBox: "0 0 28 28", fill: "none", stroke: color, strokeWidth: "1.4", strokeLinecap: "round", strokeLinejoin: "round" };
  const icons = {
    brush: <svg {...props}><path d="M5 20c0-2 2-3.5 4.5-3.5 1.8 0 2.8-1 3.5-2.5l7-9c.8-1 2.2-.6 2.6.5l.8 2.5c.3 1.1-.2 2.2-.9 2.7L13 17c-1.3 1.3-1.8 2.8-1.8 4.5V23c0 1-1 1.8-1.8 1.8H7.2C5.6 24.8 5 23.5 5 22.2V20z"/><circle cx="8.5" cy="21.5" r="1.2" fill={color} opacity="0.4" stroke="none"/></svg>,
    devices: <svg {...props}><rect x="2" y="5" width="17" height="12" rx="1.5"/><path d="M6 21h7M9.5 17v4"/><rect x="21" y="10" width="5.5" height="10" rx="1.2"/><path d="M23.2 17.5h1" strokeWidth="1"/></svg>,
    search: <svg {...props}><circle cx="12" cy="12" r="7"/><path d="M17 17l6 6"/><path d="M9 12h6M12 9v6" strokeWidth="1.2" opacity="0.45"/></svg>,
    bolt: <svg {...props}><path d="M15.5 3L7 15h6l-1.5 10L22 13h-6l1.5-10z"/></svg>,
    shield: <svg {...props}><path d="M14 2L4 7v6c0 6.3 4.2 12 10 13.5 5.8-1.5 10-7.2 10-13.5V7L14 2z"/><path d="M9.5 14l3 3 5.5-5.5"/></svg>,
    chart: <svg {...props}><path d="M3 25V10l5 6 6-10 5 7 6-8v20H3z" fill={color} opacity="0.08" stroke="none"/><path d="M3 25V10l5 6 6-10 5 7 6-8"/><path d="M3 25h24" opacity="0.3"/></svg>,
  };
  return icons[type] || null;
}

/* ─── SERVICES ─── */
function Services() {
  const services = [
    { icon: "brush", title: "Design Sur-Mesure", desc: "Chaque pixel est pensé pour refléter votre marque et captiver vos prospects dès la première seconde.", isEmerald: true },
    { icon: "devices", title: "Responsive Premium", desc: "Une expérience impeccable du mobile au 4K. Chaque breakpoint est travaillé avec précision.", isEmerald: false },
    { icon: "search", title: "SEO & Visibilité", desc: "Architecture technique et contenu optimisés pour dominer les résultats de recherche sur votre marché.", isEmerald: true },
    { icon: "bolt", title: "Performance Extrême", desc: "Score Lighthouse 95+. Des sites ultra-rapides qui retiennent vos visiteurs et plaisent à Google.", isEmerald: false },
    { icon: "shield", title: "Maintenance & Évolution", desc: "Mises à jour de sécurité, sauvegardes quotidiennes et évolutions continues de votre site.", isEmerald: true },
    { icon: "chart", title: "Analytics & Conversion", desc: "Tracking avancé et optimisation continue pour maximiser chaque visite en opportunité business.", isEmerald: false },
  ];

  return (
    <section id="services" style={{ background: C.obsidian, padding: "120px 32px", position: "relative" }}>
      <div style={{
        position: "absolute", top: 0, left: "50%", transform: "translateX(-50%)",
        width: 1, height: 80, background: `linear-gradient(${C.emerald}40, transparent)`,
      }} />

      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <Reveal>
          <div style={{ textAlign: "center", marginBottom: 72 }}>
            <span style={{
              fontFamily: "'Outfit', sans-serif", fontSize: 12, fontWeight: 600,
              color: C.copper, letterSpacing: "0.2em",
            }}>NOS EXPERTISES</span>
            <h2 style={{
              fontFamily: "'Playfair Display', serif", fontSize: "clamp(30px, 4.2vw, 48px)",
              color: C.pearl, marginTop: 16, fontWeight: 700, letterSpacing: "-0.02em",
            }}>
              L'excellence à chaque<br />
              <span style={{ fontStyle: "italic", color: C.emerald }}>étape du projet</span>
            </h2>
          </div>
        </Reveal>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 18 }}>
          {services.map((s, i) => {
            const color = s.isEmerald ? C.emerald : C.copper;
            const glow = s.isEmerald ? C.emeraldGlow : C.copperGlow;
            return (
              <Reveal key={i} delay={i * 0.07}>
                <div style={{
                  background: `linear-gradient(160deg, ${C.onyx}, ${C.slate}60)`,
                  borderRadius: 18, padding: "40px 28px 36px",
                  border: `1px solid rgba(255,255,255,0.04)`,
                  transition: "all 0.45s cubic-bezier(.16,1,.3,1)",
                  cursor: "default", textAlign: "center", height: "100%",
                  display: "flex", flexDirection: "column", alignItems: "center",
                }}
                  onMouseOver={e => {
                    e.currentTarget.style.borderColor = `${color}28`;
                    e.currentTarget.style.transform = "translateY(-6px)";
                    e.currentTarget.style.boxShadow = `0 24px 50px rgba(0,0,0,0.3), 0 0 30px ${glow}`;
                  }}
                  onMouseOut={e => {
                    e.currentTarget.style.borderColor = "rgba(255,255,255,0.04)";
                    e.currentTarget.style.transform = "none";
                    e.currentTarget.style.boxShadow = "none";
                  }}
                >
                  {/* Large icon container */}
                  <div style={{
                    width: 68, height: 68, borderRadius: 18, marginBottom: 22,
                    background: glow,
                    border: `1px solid ${color}20`,
                    display: "flex", alignItems: "center", justifyContent: "center",
                  }}>
                    <SvcIcon type={s.icon} color={color} size={34} />
                  </div>

                  <h3 style={{
                    fontFamily: "'Playfair Display', serif", fontSize: 20,
                    color: C.pearl, marginBottom: 14, fontWeight: 600,
                  }}>{s.title}</h3>

                  {/* Separator */}
                  <div style={{
                    width: 32, height: 1, marginBottom: 14,
                    background: `linear-gradient(90deg, transparent, ${color}40, transparent)`,
                  }} />

                  <p style={{
                    fontFamily: "'Outfit', sans-serif", fontSize: 14, color: C.mist,
                    lineHeight: 1.75, maxWidth: 260,
                  }}>{s.desc}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}


/* ─── PRICING ─── */
function Pricing() {
  const features = [
    "Site one-page entièrement responsive",
    "Design professionnel sur-mesure",
    "Formulaire de contact intégré",
    "Hébergement première année inclus",
    "Certificat SSL (site sécurisé)",
    "Optimisation vitesse & mobile",
    "Livraison sous 2 semaines",
  ];

  return (
    <section id="pricing" style={{
      background: `linear-gradient(180deg, ${C.obsidian}, ${C.void})`,
      padding: "120px 32px", position: "relative", overflow: "hidden",
    }}>
      <FloatingOrb color={C.emeraldGlow} size="35vw" top="10%" left="65%" />
      <FloatingOrb color={C.copperGlow} size="25vw" top="60%" left="-5%" delay={3} />

      <div style={{ maxWidth: 620, margin: "0 auto", position: "relative", zIndex: 1 }}>
        <Reveal>
          <div style={{ textAlign: "center", marginBottom: 56 }}>
            <span style={{ fontFamily: "'Outfit', sans-serif", fontSize: 12, fontWeight: 600, color: C.emerald, letterSpacing: "0.2em" }}>INVESTISSEMENT</span>
            <h2 style={{
              fontFamily: "'Playfair Display', serif", fontSize: "clamp(30px, 4.2vw, 48px)",
              color: C.pearl, marginTop: 16, fontWeight: 700, letterSpacing: "-0.02em",
            }}>
              Une offre <span style={{ fontStyle: "italic", color: C.emerald }}>claire & efficace</span>
            </h2>
            <p style={{
              fontFamily: "'Outfit', sans-serif", fontSize: 16, color: C.mist,
              lineHeight: 1.7, marginTop: 16, maxWidth: 480, margin: "16px auto 0",
            }}>
              Tout ce dont votre entreprise a besoin pour se lancer en ligne, sans complexité inutile.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <div style={{
            background: `linear-gradient(160deg, ${C.slate}, ${C.onyx})`,
            borderRadius: 24, padding: "48px 44px", position: "relative", overflow: "hidden",
            border: `1px solid rgba(45,212,160,0.12)`,
            boxShadow: `0 40px 80px rgba(0,0,0,0.35), 0 0 50px ${C.emeraldGlow}`,
          }}>
            {/* Glow */}
            <div style={{
              position: "absolute", top: -80, right: -80, width: 200, height: 200,
              background: `radial-gradient(circle, ${C.emeraldGlow} 0%, transparent 70%)`,
              pointerEvents: "none",
            }} />
            <div style={{
              position: "absolute", bottom: -60, left: -60, width: 160, height: 160,
              background: `radial-gradient(circle, ${C.copperGlow} 0%, transparent 70%)`,
              pointerEvents: "none",
            }} />

            <div style={{ textAlign: "center", marginBottom: 36, position: "relative" }}>
              <h3 style={{ fontFamily: "'Outfit', sans-serif", fontSize: 13, fontWeight: 700, color: C.emerald, letterSpacing: "0.15em", marginBottom: 16 }}>
                FORMULE ESSENTIEL
              </h3>
              <div style={{ display: "flex", alignItems: "baseline", justifyContent: "center", gap: 6, marginBottom: 8 }}>
                <span style={{ fontFamily: "'Playfair Display', serif", fontSize: 64, fontWeight: 700, color: C.pearl, lineHeight: 1 }}>990</span>
                <span style={{ fontFamily: "'Outfit', sans-serif", fontSize: 22, color: C.mist }}>€</span>
              </div>
              <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: 14, color: C.mist }}>
                Paiement unique · Sans abonnement
              </p>
            </div>

            <div style={{
              width: "100%", height: 1, marginBottom: 32,
              background: `linear-gradient(90deg, transparent, rgba(45,212,160,0.15), transparent)`,
            }} />

            <div style={{ display: "flex", flexDirection: "column", gap: 18, marginBottom: 40 }}>
              {features.map((f, i) => (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: 14 }}>
                  <div style={{
                    width: 24, height: 24, borderRadius: 8, flexShrink: 0,
                    background: `${C.emerald}15`,
                    border: `1px solid ${C.emerald}25`,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: 11, color: C.emerald,
                  }}>✓</div>
                  <span style={{ fontFamily: "'Outfit', sans-serif", fontSize: 15, color: C.silver }}>{f}</span>
                </div>
              ))}
            </div>

            <a href="#contact" style={{
              display: "block", textAlign: "center", padding: "18px", borderRadius: 12,
              textDecoration: "none", fontFamily: "'Outfit', sans-serif", fontSize: 16, fontWeight: 700,
              background: `linear-gradient(135deg, ${C.emerald}, ${C.emeraldDark})`,
              color: C.void, letterSpacing: "0.02em",
              boxShadow: `0 0 30px ${C.emeraldGlow}, 0 8px 20px rgba(0,0,0,0.3)`,
              transition: "all 0.4s cubic-bezier(.16,1,.3,1)",
            }}
              onMouseOver={e => { e.target.style.transform = "translateY(-3px)"; e.target.style.boxShadow = `0 0 50px rgba(45,212,160,0.25), 0 12px 30px rgba(0,0,0,0.4)`; }}
              onMouseOut={e => { e.target.style.transform = "none"; e.target.style.boxShadow = `0 0 30px ${C.emeraldGlow}, 0 8px 20px rgba(0,0,0,0.3)`; }}
            >
              Démarrer mon projet →
            </a>
          </div>
        </Reveal>

        <Reveal delay={0.3}>
          <p style={{
            textAlign: "center", marginTop: 28, fontFamily: "'Outfit', sans-serif",
            fontSize: 13, color: C.mist, fontStyle: "italic",
          }}>
            Besoin de plus ? Chaque projet est unique — contactez-nous pour une offre personnalisée.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

/* ─── PROCESS ─── */
function Process() {
  const steps = [
    { num: "01", title: "Échange & Brief", desc: "Appel découverte gratuit. On comprend votre vision, vos objectifs, votre marché.", color: C.emerald },
    { num: "02", title: "Maquette & Direction", desc: "Création de la maquette visuelle. Vous validez chaque détail avant le développement.", color: C.copper },
    { num: "03", title: "Développement", desc: "Construction pixel-perfect de votre site. Suivi en temps réel, itérations rapides.", color: C.emerald },
    { num: "04", title: "Lancement & Suivi", desc: "Mise en ligne, formation complète et accompagnement post-lancement inclus.", color: C.copperLight },
  ];

  return (
    <section id="process" style={{ background: C.obsidian, padding: "120px 32px", position: "relative" }}>
      <div style={{ maxWidth: 1000, margin: "0 auto" }}>
        <Reveal>
          <div style={{ textAlign: "center", marginBottom: 80 }}>
            <span style={{ fontFamily: "'Outfit', sans-serif", fontSize: 12, fontWeight: 600, color: C.emerald, letterSpacing: "0.2em" }}>MÉTHODOLOGIE</span>
            <h2 style={{
              fontFamily: "'Playfair Display', serif", fontSize: "clamp(30px, 4.2vw, 48px)",
              color: C.pearl, marginTop: 16, fontWeight: 700, letterSpacing: "-0.02em",
            }}>
              Un processus <span style={{ fontStyle: "italic", color: C.copper }}>éprouvé</span>
            </h2>
          </div>
        </Reveal>

        <div style={{ position: "relative" }}>
          {/* Vertical line */}
          <div style={{
            position: "absolute", left: 32, top: 0, bottom: 0, width: 1,
            background: `linear-gradient(180deg, ${C.emerald}30, ${C.copper}30, transparent)`,
          }} className="process-line" />

          {steps.map((s, i) => (
            <Reveal key={i} delay={i * 0.12}>
              <div style={{
                display: "flex", gap: 32, marginBottom: i < 3 ? 48 : 0, alignItems: "flex-start",
                paddingLeft: 0,
              }}>
                <div style={{
                  width: 64, height: 64, borderRadius: 16, flexShrink: 0,
                  background: `linear-gradient(160deg, ${C.slate}, ${C.onyx})`,
                  border: `1px solid ${s.color}20`,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontFamily: "'Playfair Display', serif", fontSize: 22, fontWeight: 700,
                  color: s.color, position: "relative", zIndex: 1,
                  boxShadow: `0 0 20px ${s.color === C.emerald || s.color === C.emeraldDark ? C.emeraldGlow : C.copperGlow}`,
                }}>{s.num}</div>
                <div style={{ paddingTop: 8 }}>
                  <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 24, color: C.pearl, marginBottom: 8, fontWeight: 600 }}>{s.title}</h3>
                  <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: 15, color: C.mist, lineHeight: 1.75, maxWidth: 480 }}>{s.desc}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}


/* ─── CTA + CONTACT ─── */
function Contact() {
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState(null);
  const [focused, setFocused] = useState(null);
  const [form, setForm] = useState({
    from_name: "",
    from_email: "",
    phone: "",
    company: "",
    message: "",
  });

  const handleChange = (field) => (e) => {
    setForm({ ...form, [field]: e.target.value });
  };

  const handleSubmit = () => {
    // Vérification basique
    if (!form.from_name || !form.from_email || !form.message) {
      setError("Merci de remplir au minimum votre nom, email et message.");
      return;
    }

    setSending(true);
    setError(null);

    emailjs.send(
      "service_wl7kenj",      // ← Remplace par ton Service ID EmailJS
      "template_xxdq522",     // ← Remplace par ton Template ID EmailJS
      form,
      "y03Bpe8jHglSN-xtP"        // ← Remplace par ta Public Key EmailJS
    )
    .then(() => {
      setSent(true);
      setSending(false);
    })
    .catch((err) => {
      console.error("Erreur EmailJS:", err);
      setError("Une erreur est survenue. Réessayez ou contactez-nous directement par email.");
      setSending(false);
    });
  };

  const inputStyle = (id) => ({
    width: "100%", padding: "14px 18px", borderRadius: 10,
    border: `1px solid ${focused === id ? C.emerald + "50" : "rgba(255,255,255,0.06)"}`,
    fontFamily: "'Outfit', sans-serif", fontSize: 14, color: C.pearl,
    outline: "none", transition: "all 0.3s", boxSizing: "border-box",
    background: "rgba(255,255,255,0.03)", backdropFilter: "blur(4px)",
    boxShadow: focused === id ? `0 0 20px ${C.emeraldGlow}` : "none",
  });

  return (
    <section id="contact" style={{
      background: `linear-gradient(180deg, ${C.obsidian}, ${C.void})`,
      padding: "120px 32px", position: "relative", overflow: "hidden",
    }}>
      <div style={{ maxWidth: 720, margin: "0 auto", position: "relative", zIndex: 1 }}>
        <Reveal>
          <div style={{ textAlign: "center", marginBottom: 56 }}>
            <span style={{ fontFamily: "'Outfit', sans-serif", fontSize: 12, fontWeight: 600, color: C.emerald, letterSpacing: "0.2em" }}>CONTACT</span>
            <h2 style={{
              fontFamily: "'Playfair Display', serif", fontSize: "clamp(30px, 4.2vw, 48px)",
              color: C.pearl, marginTop: 16, fontWeight: 700, marginBottom: 16,
            }}>
              Donnons vie à <span style={{ fontStyle: "italic", color: C.emerald }}>votre projet</span>
            </h2>
            <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: 16, color: C.mist, lineHeight: 1.7 }}>
              Devis personnalisé sous 24h · Gratuit & sans engagement
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          {!sent ? (
            <div style={{
              background: `linear-gradient(160deg, ${C.onyx}, ${C.slate}40)`,
              borderRadius: 24, padding: "44px 40px",
              border: `1px solid rgba(255,255,255,0.05)`,
              boxShadow: `0 40px 80px rgba(0,0,0,0.3)`,
              backdropFilter: "blur(12px)",
            }}>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 18, marginBottom: 18 }}>
                {[
                  { id: "from_name", label: "Nom complet", ph: "Jean Dupont" },
                  { id: "from_email", label: "Email professionnel", ph: "jean@entreprise.fr" },
                  { id: "phone", label: "Téléphone", ph: "06 12 34 56 78" },
                  { id: "company", label: "Entreprise", ph: "Nom de votre société" },
                ].map(f => (
                  <div key={f.id}>
                    <label style={{
                      fontFamily: "'Outfit', sans-serif", fontSize: 12, fontWeight: 600,
                      color: C.silver, marginBottom: 8, display: "block", letterSpacing: "0.06em",
                    }}>{f.label}</label>
                    <input
                      placeholder={f.ph}
                      value={form[f.id]}
                      onChange={handleChange(f.id)}
                      style={inputStyle(f.id)}
                      onFocus={() => setFocused(f.id)}
                      onBlur={() => setFocused(null)}
                    />
                  </div>
                ))}
              </div>
              <div style={{ marginBottom: 24 }}>
                <label style={{
                  fontFamily: "'Outfit', sans-serif", fontSize: 12, fontWeight: 600,
                  color: C.silver, marginBottom: 8, display: "block", letterSpacing: "0.06em",
                }}>Décrivez votre projet</label>
                <textarea
                  placeholder="Parlez-nous de votre activité et de vos objectifs..."
                  rows={4}
                  value={form.message}
                  onChange={handleChange("message")}
                  style={{ ...inputStyle("message"), resize: "vertical" }}
                  onFocus={() => setFocused("message")}
                  onBlur={() => setFocused(null)}
                />
              </div>

              {error && (
                <p style={{
                  fontFamily: "'Outfit', sans-serif", fontSize: 13, color: "#E8A87C",
                  marginBottom: 16, textAlign: "center",
                }}>{error}</p>
              )}

              <button onClick={handleSubmit} disabled={sending} style={{
                width: "100%", padding: "16px", borderRadius: 12, border: "none",
                background: sending
                  ? C.graphite
                  : `linear-gradient(135deg, ${C.emerald}, ${C.emeraldDark})`,
                color: sending ? C.mist : C.void,
                fontFamily: "'Outfit', sans-serif", fontSize: 15, fontWeight: 700,
                cursor: sending ? "wait" : "pointer", letterSpacing: "0.02em",
                boxShadow: sending ? "none" : `0 0 30px ${C.emeraldGlow}, 0 8px 20px rgba(0,0,0,0.3)`,
                transition: "all 0.4s cubic-bezier(.16,1,.3,1)",
                opacity: sending ? 0.7 : 1,
              }}>
                {sending ? "Envoi en cours..." : "Envoyer ma demande →"}
              </button>
            </div>
          ) : (
            <div style={{
              background: `linear-gradient(160deg, ${C.onyx}, ${C.slate}40)`,
              borderRadius: 24, padding: "72px 40px", textAlign: "center",
              border: `1px solid rgba(45,212,160,0.1)`,
              boxShadow: `0 0 60px ${C.emeraldGlow}`,
            }}>
              <div style={{
                width: 72, height: 72, borderRadius: 20, margin: "0 auto 24px",
                background: `linear-gradient(135deg, ${C.emerald}20, ${C.emeraldDark}20)`,
                border: `1px solid ${C.emerald}30`,
                display: "flex", alignItems: "center", justifyContent: "center", fontSize: 32,
              }}>✓</div>
              <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 30, color: C.pearl, marginBottom: 12 }}>
                Message envoyé !
              </h3>
              <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: 16, color: C.mist, lineHeight: 1.7 }}>
                Nous reviendrons vers vous sous 24h avec un devis personnalisé.
              </p>
            </div>
          )}
        </Reveal>
      </div>
    </section>
  );
}

/* ─── FOOTER ─── */
function Footer() {
  return (
    <footer style={{
      background: C.void, padding: "64px 32px 32px",
      borderTop: `1px solid rgba(255,255,255,0.03)`,
    }}>
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 40, marginBottom: 48 }}>
          <div style={{ maxWidth: 300 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
              <div style={{
                width: 36, height: 36, borderRadius: 9, position: "relative", overflow: "hidden",
                background: `linear-gradient(135deg, ${C.emerald}, ${C.copper})`,
              }}>
                <div style={{
                  position: "absolute", inset: 2, borderRadius: 7,
                  background: C.void, display: "flex", alignItems: "center", justifyContent: "center",
                  fontFamily: "'Playfair Display', serif", fontSize: 17, fontWeight: 700, color: C.emerald,
                }}>P</div>
              </div>
              <span style={{ fontFamily: "'Playfair Display', serif", fontSize: 18 }}>
                <span style={{ color: C.pearl }}>Pixelis</span>
                <span style={{ color: C.copper }}> Studio</span>
              </span>
            </div>
            <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: 14, color: C.mist, lineHeight: 1.7 }}>
              Agence web premium spécialisée dans la création de sites vitrines pour PME & TPE.
            </p>
          </div>

          <div>
            <h4 style={{ fontFamily: "'Outfit', sans-serif", fontSize: 12, fontWeight: 700, color: C.pearl, marginBottom: 18, letterSpacing: "0.1em" }}>NAVIGATION</h4>
            {["Services", "Processus", "Tarif", "Contact"].map(l => (
              <a key={l} href="#" style={{
                display: "block", fontFamily: "'Outfit', sans-serif", fontSize: 14,
                color: C.mist, textDecoration: "none", marginBottom: 12, transition: "color 0.3s",
              }}
                onMouseOver={e => e.target.style.color = C.emerald}
                onMouseOut={e => e.target.style.color = C.mist}
              >{l}</a>
            ))}
          </div>

          <div>
            <h4 style={{ fontFamily: "'Outfit', sans-serif", fontSize: 12, fontWeight: 700, color: C.pearl, marginBottom: 18, letterSpacing: "0.1em" }}>CONTACT</h4>
            <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: 14, color: C.mist, lineHeight: 2.2 }}>
              <div>✉ pixelis.studio75@gmail.com</div>
              <div>☏ 06 16 90 60 06</div>
            </div>
          </div>
        </div>

        <div style={{ borderTop: `1px solid rgba(255,255,255,0.03)`, paddingTop: 24, textAlign: "center" }}>
          <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: 12, color: "rgba(107,115,148,0.5)" }}>
            © 2026 Pixelis Studio · Tous droits réservés
          </p>
        </div>
      </div>
    </footer>
  );
}

/* ─── MAIN APP ─── */
export default function App() {
  return (
    <div style={{ margin: 0, padding: 0, overflowX: "hidden", background: C.void, minHeight: "100vh" }}>
      <style>{FONTS}{`
        * { margin: 0; padding: 0; box-sizing: border-box; }
        html { scroll-behavior: smooth; }
        body { background: ${C.void}; }
        ::selection { background: ${C.emerald}40; color: ${C.pearl}; }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: ${C.void}; }
        ::-webkit-scrollbar-thumb { background: ${C.graphite}; border-radius: 3px; }
        ::-webkit-scrollbar-thumb:hover { background: ${C.emerald}50; }

        @keyframes pulse { 0%, 100% { opacity: 1; transform: scale(1); } 50% { opacity: 0.4; transform: scale(0.85); } }
        @keyframes orbFloat { 0% { transform: translate(0, 0) scale(1); } 100% { transform: translate(30px, -20px) scale(1.1); } }

        @media (max-width: 900px) {
          .dsk-nav { display: none !important; }
          .mob-burger { display: flex !important; }
          .process-line { left: 12px !important; }
        }
        @media (min-width: 901px) {
          .mob-burger { display: none !important; }
        }
      `}</style>
      <GrainOverlay />
      <Navbar />
      <Hero />
      <Services />
      <Process />
      <Pricing />
      <Contact />
      <Footer />
    </div>
  );
}
