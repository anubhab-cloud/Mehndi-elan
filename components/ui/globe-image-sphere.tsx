"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, useAnimationFrame, useInView, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { LightboxModal, type LightboxItem } from "@/components/ui/LightboxModal";

/* A 3D Fibonacci-spiral sphere of Mehndi Élan's past bridal & contemporary
   henna works. Drag to spin, release to coast, or click any frame to inspect
   it in full resolution. */

const GROUND = "#23080D";
const ACCENT = "#E8C86D";

interface PortfolioFrame {
  src: string;
  title: string;
  category: string;
  alt: string;
}

const PORTFOLIO_CATALOG: PortfolioFrame[] = [
  {
    src: "/images/gallery-bridal.png",
    title: "Royal Bridal Majesty",
    category: "Bridal",
    alt: "Full Bridal Mehndi — Intricate Rajasthani patterns on both hands with gold bangles",
  },
  {
    src: "/images/hero-hands.png",
    title: "Heritage Bridal Hands",
    category: "Bridal",
    alt: "Intricate bridal mehndi on hands with gold bangles by Mehndi Élan",
  },
  {
    src: "/images/gallery-arabic.png",
    title: "Arabic Floral Trails",
    category: "Arabic",
    alt: "Arabic Mehndi — Flowing floral patterns on forearm with elegant vine motifs",
  },
  {
    src: "/images/gallery-indo-arabic.png",
    title: "Indo-Arabic Peacock Fusion",
    category: "Indo-Arabic",
    alt: "Indo-Arabic Fusion Mehndi — Traditional peacock motifs with Arabic fills",
  },
  {
    src: "/images/gallery-minimal.png",
    title: "Modern Minimalist Lace",
    category: "Minimal",
    alt: "Minimal Mehndi — Delicate geometric patterns on hand",
  },
  {
    src: "/images/gallery-festival.png",
    title: "Festive Mandala",
    category: "Festival",
    alt: "Festival Mehndi — Mandala centerpiece with floral borders for Diwali and Eid",
  },
  {
    src: "/images/hero.png",
    title: "Bridal Elegance Close-Up",
    category: "Bridal",
    alt: "Luxury Bridal Mehndi — Close-up of intricate bridal henna on hands with gold jewellery",
  },
  {
    src: "/images/card-1.png",
    title: "Rajasthani Dulhan Detail",
    category: "Bridal",
    alt: "Intricate traditional bridal henna patterns",
  },
  {
    src: "/images/card-2.png",
    title: "Contemporary Vine Accents",
    category: "Arabic",
    alt: "Delicate modern Arabic henna accents",
  },
  {
    src: "/images/card-3.png",
    title: "Celebration Symmetry",
    category: "Festival",
    alt: "Traditional mandala designs for celebrations",
  },
];

// 56 evenly spaced frames on the Fibonacci sphere
const SPHERE_FRAMES: (PortfolioFrame & { id: string })[] = Array.from(
  { length: 56 },
  (_, i) => {
    const base = PORTFOLIO_CATALOG[i % PORTFOLIO_CATALOG.length];
    return {
      ...base,
      id: `sphere-frame-${i + 1}`,
    };
  }
);

const RADIUS = 272;
const WIDTH = 64;
const HEIGHT = 86;
const TEMPO = 7;
const TILT_START = -14;

const GOLDEN = Math.PI * (3 - Math.sqrt(5));
const RAD = Math.PI / 180;

const PLACES = SPHERE_FRAMES.map((frame, i) => {
  const y = 1 - (i / (SPHERE_FRAMES.length - 1)) * 2;
  const r = Math.sqrt(Math.max(0, 1 - y * y));
  const angle = GOLDEN * i;
  const x = Math.cos(angle) * r;
  const z = Math.sin(angle) * r;
  return {
    ...frame,
    x,
    y,
    z,
    lon: (Math.atan2(x, z) * 180) / Math.PI,
    lat: (Math.asin(y) * 180) / Math.PI,
  };
});

export function GlobeImageSphere() {
  const reduced = !!useReducedMotion();
  const stage = useRef<HTMLDivElement>(null);
  const sphere = useRef<HTMLDivElement>(null);
  const sheets = useRef<(HTMLButtonElement | null)[]>([]);
  const turn = useRef(-25);
  const tilt = useRef(TILT_START);
  const swing = useRef(0);
  const drags = useRef(false);
  const movedDistance = useRef(0);
  const [takes, setTakes] = useState(false);
  const [mass, setMass] = useState(1);
  const [selectedItem, setSelectedItem] = useState<LightboxItem | null>(null);

  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const observer = new ResizeObserver(([entry]) => {
      const b = entry.contentRect.width;
      const h = entry.contentRect.height;
      setMass(Math.min(1, b / 760, h / 720));
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const viewRef = useRef<HTMLElement>(null);
  const inView = useInView(viewRef, { amount: 0.05 });

  useAnimationFrame((_, delta) => {
    if (!inView || selectedItem) return;
    const dt = Math.min(delta, 50) / 1000;
    if (!reduced) {
      if (drags.current) {
        // Pointer controls rotation while dragging
      } else if (Math.abs(swing.current) > TEMPO) {
        turn.current += swing.current * dt;
        swing.current += (TEMPO - swing.current) * Math.min(1, dt * 1.6);
      } else {
        turn.current += TEMPO * dt;
        swing.current = TEMPO;
      }
    }

    const k = sphere.current;
    if (k) {
      k.style.transform = `rotateX(${tilt.current}deg) rotateY(${turn.current}deg)`;
    }

    const sy = Math.sin(turn.current * RAD);
    const cy = Math.cos(turn.current * RAD);
    const sx = Math.sin(tilt.current * RAD);
    const cx = Math.cos(tilt.current * RAD);
    for (let i = 0; i < PLACES.length; i++) {
      const p = PLACES[i];
      const zy = -p.x * sy + p.z * cy;
      const depth = p.y * sx + zy * cx;
      const el = sheets.current[i];
      if (!el) continue;
      const n = (depth + 1) / 2;
      el.style.opacity = String(0.08 + 0.92 * n * Math.sqrt(n));
    }
  });

  const marker = useRef({ x: 0, y: 0, time: 0 });
  const grab = (e: React.PointerEvent) => {
    if (reduced) return;
    drags.current = true;
    movedDistance.current = 0;
    setTakes(true);
    marker.current = { x: e.clientX, y: e.clientY, time: performance.now() };
  };

  const drag = (e: React.PointerEvent) => {
    if (!drags.current) return;
    const dx = e.clientX - marker.current.x;
    const dy = e.clientY - marker.current.y;
    movedDistance.current += Math.hypot(dx, dy);
    const dt = Math.max(8, performance.now() - marker.current.time);
    turn.current += dx * 0.32;
    tilt.current = Math.max(-52, Math.min(52, tilt.current - dy * 0.22));
    swing.current = (dx * 0.32 * 1000) / dt;
    marker.current = { x: e.clientX, y: e.clientY, time: performance.now() };
  };

  const release = () => {
    drags.current = false;
    setTakes(false);
    swing.current = Math.max(-900, Math.min(900, swing.current));
  };

  const handleFrameClick = (p: (typeof PLACES)[number]) => {
    if (movedDistance.current > 6) return;
    setSelectedItem({
      id: p.id,
      src: p.src,
      alt: p.alt,
      title: p.title,
      category: p.category,
    });
  };

  return (
    <section
      ref={viewRef}
      id="archive-globe"
      aria-labelledby="archive-globe-heading"
      className="relative w-full overflow-hidden"
      style={{
        background: `radial-gradient(circle at 68% 50%, rgba(107, 29, 42, 0.42) 0%, ${GROUND} 68%)`,
      }}
    >
      {/* Top gold hairline */}
      <div
        className="absolute top-0 left-0 right-0 h-px pointer-events-none"
        style={{ background: "linear-gradient(90deg, transparent, rgba(201, 168, 76, 0.4), transparent)" }}
        aria-hidden="true"
      />

      <div className="mx-auto grid w-full max-w-[1400px] grid-cols-1 items-center gap-10 px-6 py-16 md:px-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-6 lg:py-24">
        <div className="relative z-10 max-w-[44ch]">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="font-body text-[11px] font-medium tracking-[0.28em] uppercase"
            style={{ color: ACCENT }}
          >
            Priya Sharma Archive
          </motion.p>
          <motion.h2
            id="archive-globe-heading"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.06 }}
            className="mt-4 max-w-[16ch] font-display text-[clamp(2rem,4.4vw,3.4rem)] leading-[1.08] font-semibold tracking-[-0.02em] text-[#FAF6EE]"
          >
            Twelve years of bespoke bridal artistry, in one place.
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.12 }}
            className="mt-5 max-w-[42ch] font-body text-[15px] leading-relaxed text-[#E8D5B7]/80"
          >
            From intimate Arabic trails to full royal bridal mehndi across London and the UK.
            Every design is hand-drawn with 100% natural, organic henna. Give the sphere a spin —
            click any piece to inspect it up close.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.18 }}
            className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4"
          >
            <Link
              href="/gallery"
              className="btn-gold group inline-flex items-center gap-2"
            >
              Explore Full Gallery
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                strokeWidth={2}
                aria-hidden="true"
              />
            </Link>
            <span className="font-body text-[12.5px] text-[#E8D5B7]/60">
              5,000+ designs created · 56 curated frames
            </span>
          </motion.div>
        </div>

        {/* 3D Interactive Sphere Stage */}
        <div
          ref={stage}
          onPointerDown={grab}
          onPointerMove={drag}
          onPointerUp={release}
          onPointerCancel={release}
          className="relative flex h-[clamp(360px,58vw,640px)] touch-none items-center justify-center select-none"
          style={{
            perspective: "1400px",
            cursor: reduced ? "default" : takes ? "grabbing" : "grab",
          }}
          aria-label="Interactive 3D sphere of Mehndi Élan portfolio designs. Drag to rotate or click any image to enlarge."
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformStyle: "preserve-3d" }}
          >
            <div style={{ transform: `scale(${mass})`, transformStyle: "preserve-3d" }}>
              <div
                ref={sphere}
                style={{
                  transformStyle: "preserve-3d",
                  transform: `rotateX(${TILT_START}deg) rotateY(-25deg)`,
                  width: 1,
                  height: 1,
                }}
              >
                {PLACES.map((p, i) => (
                  <button
                    key={p.id}
                    type="button"
                    ref={(el) => {
                      sheets.current[i] = el;
                    }}
                    onClick={() => handleFrameClick(p)}
                    aria-label={`Inspect ${p.title} (${p.category})`}
                    className="absolute overflow-hidden rounded-sm border border-[#C9A84C]/30 bg-[#3D0E15]/60 p-0 transition-shadow duration-200 hover:border-[#E8C86D] hover:shadow-[0_0_18px_rgba(232,200,109,0.45)] focus-visible:outline-2 focus-visible:outline-[#E8C86D]"
                    style={{
                      width: WIDTH,
                      height: HEIGHT,
                      left: -WIDTH / 2,
                      top: -HEIGHT / 2,
                      transform: `rotateY(${p.lon}deg) rotateX(${-p.lat}deg) translateZ(${RADIUS}px)`,
                      cursor: "pointer",
                    }}
                  >
                    <img
                      src={p.src}
                      alt={p.alt}
                      draggable={false}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover select-none pointer-events-none"
                    />
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom gold hairline */}
      <div
        className="absolute bottom-0 left-0 right-0 h-px pointer-events-none"
        style={{ background: "linear-gradient(90deg, transparent, rgba(201, 168, 76, 0.4), transparent)" }}
        aria-hidden="true"
      />

      <LightboxModal item={selectedItem} onClose={() => setSelectedItem(null)} />
    </section>
  );
}

export default GlobeImageSphere;
