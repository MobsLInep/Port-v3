import { useEffect, useRef, useState } from "react";
import "./Sections.css";

/* ================= ABOUT (plum) ================= */
export function About() {
  return (
    <section className="about" id="about">
      <div className="about__top">
        <p className="section-label" data-reveal>
          <img src="/assets/images/about/aster.svg" alt="" /> About me
          <img src="/assets/images/about/aster.svg" alt="" />
        </p>
        <h2 className="about__head font-editorial" data-letters>
          I build AI that does real work, from security agents to the tools they call.
        </h2>
      </div>

      <div className="about__torn" data-reveal>
        <img src="/assets/images/about/about-flow.webp" alt="Flow shedding behind a cylinder, rendered from my lattice-Boltzmann simulator" data-parallax="6" />
      </div>

      <p className="about__mission font-editorial" data-reveal>
        Right now I build the tool-calling layer of a security agent at SwiftSafe, and ship open source on the side.
      </p>
    </section>
  );
}

/* ================= CRAFTING LEGACIES (cream) ========= */
export function Crafting() {
  return (
    <>
      <section className="crafting" id="crafting">
        <h2 className="crafting__title font-thunder" data-letters>
          Building<br />Intelligence
        </h2>
        <div className="crafting__meta">
          <p data-reveal>
            B.Tech in Data Science &amp; AI at IIIT Naya Raipur (CGPA 9/10).
            Cybersecurity AI/ML research intern at SwiftSafe, building the agent
            orchestration layer of an automated security-investigation platform —
            plus MCP tooling, realtime CRDT apps and on-device ML on the side.
          </p>
          <p className="crafting__quote font-editorial" data-reveal>
            Lately I care most about making agents dependable: tools they can trust,
            outputs they can verify, and failures that are easy to see.
          </p>
        </div>
      </section>
    </>
  );
}

/* ================= WORKS (green) ================= */
type Project = {
  name: string;
  desc: string;
  field: string;
  date: string;
  tags: string[];
  links: { label: string; url: string }[];
  /** Terminal-style cover lines — fallback when no cover image exists yet. */
  cover: string[];
  img?: string;
  alt?: string;
};

const PROJECTS: Project[] = [
  { name: "mcpgen",
    desc: "CLI + web tool that turns any OpenAPI 3.x spec, GraphQL schema or Express/Fastify codebase into a deployable, type-safe Model Context Protocol server — then installs, compiles, boots and smoke-tests it, auto-repairing failures with a model in the loop.",
    field: "Agentic AI · Developer Tools", date: "May–Jun 2026",
    tags: ["MCP", "TypeScript", "Zod", "LLM Tool Calling"],
    links: [
      { label: "GitHub", url: "https://github.com/MobsLInep/mcpgen" },
      { label: "npm", url: "https://www.npmjs.com/package/mcpgenx" },
    ],
    img: "/assets/images/projects/mcpgen/cover.webp",
    alt: "mcpgen turns an OpenAPI spec into a typed MCP server: a Petstore OpenAPI sheet, the generated TypeScript tool with its Zod input schema, and a card showing the generated server passed install, build, boot and smoke-test.",
    cover: ["$ npx mcpgenx ./openapi.yaml", "› parsing spec → operations", "› generating tools with zod schemas", "› install · compile · boot · smoke-test", "✓ mcp server ready"] },
  { name: "Forge",
    desc: "Self-hostable realtime issue tracker with multiplayer boards and live presence. Rust (Axum) backend with Yjs/Hocuspocus CRDT sync over PostgreSQL and Redis, AI triage that turns messy notes into prioritised, labelled issues, shipped as web (Docker) and desktop (Tauri 2) apps.",
    field: "Realtime Systems · Full Stack", date: "May–Jun 2026",
    tags: ["Rust", "Axum", "CRDT", "React", "Tauri"],
    links: [
      { label: "GitHub", url: "https://github.com/MobsLInep/forge" },
      { label: "Live", url: "https://forge-91t6.onrender.com" },
    ],
    img: "/assets/images/projects/forge/cover.webp",
    alt: "Forge's realtime board with Todo and In Progress columns, where a teammate's live presence ring highlights the card they are editing, overlapped by the Brain-dump panel that turns a messy note into triaged issues.",
    cover: ["forge ▸ board: launch-q3", "● 3 collaborators online", "↳ ai-triage: \"login breaks on safari\"", "  → bug · P1 · blocks #128", "✓ synced via yjs crdt"] },
  { name: "ScanForge",
    desc: "Privacy-first Android document scanner: realtime OpenCV edge detection, perspective correction and enhancement filters, on-device ML Kit OCR across five scripts, searchable password-protected PDFs and AES-256-GCM encrypted backups. No data leaves the device by default.",
    field: "Android · On-device ML", date: "May–Jun 2026",
    tags: ["Kotlin", "Jetpack Compose", "OpenCV", "ML Kit"],
    links: [{ label: "GitHub", url: "https://github.com/MobsLInep/ScanForge" }],
    img: "/assets/images/projects/scanforge/cover.webp",
    alt: "ScanForge pipeline: a tilted photo of a bilingual English and Hindi document outlined by an amber edge-detection frame, then the same page flattened with teal boxes marking each line of recognised OCR text.",
    cover: ["scan ▸ edges detected (4 corners)", "› deskew · shadow removal", "› ocr: latin, devanagari, zh, ja, ko", "› export: searchable pdf 🔒", "✓ 0 bytes sent off-device"] },
  { name: "Plant Disease Diffusion",
    desc: "Mask-guided diffusion framework simulating plant disease progression with environmental conditioning, progressive mask irregularisation and fungicide-intervention modelling — with zero healthy-tissue modification across samples.",
    field: "Vision · Generative AI", date: "Jan–Feb 2026",
    tags: ["Diffusion", "Computer Vision", "PyTorch"],
    links: [{ label: "GitHub", url: "https://github.com/MobsLInep/Agricultural-Conversational-Image-Editing" }],
    img: "/assets/images/projects/plant-diffusion/cover.webp",
    alt: "Real outputs from the mask-guided diffusion pipeline: a healthy leaf, then three diffusion steps with lesions, each above the gold lesion mask that confined that step's edit.",
    cover: ["t=0  ░░░░░░░░  healthy", "t=1  ░░▒░░░░░  onset", "t=2  ░▒▓▒░░░░  spread", "t=3  ░▒▓▓▒░░░  + humidity", "✓ FID 43.2 · IoU 94.7%"] },
  { name: "TrackMania RL Agent",
    desc: "Deep RL (DQN) agent driving TrackMania Nations Forever through a custom Gymnasium environment fed by live telemetry, with checkpoint-based rewards that punish crashes and favour fast, smooth runs.",
    field: "Deep Reinforcement Learning", date: "Dec 2025–Feb 2026",
    tags: ["Deep RL", "DQN", "Gymnasium"],
    links: [{ label: "GitHub", url: "https://github.com/MobsLInep/TMNF-RL-basic" }],
    img: "/assets/images/projects/trackmania-rl/cover.webp",
    alt: "Top-down plan of a TrackMania track drawn from the project's checkpoint coordinates, with numbered checkpoint gates, the agent's driving line, the observation vector [x, z, v, c, dx, dz], five discrete action keys and the checkpoint, finish and crash rewards.",
    cover: ["env ▸ tmnf live telemetry", "obs: speed · heading · track pos", "reward  + checkpoint reached", "reward  − crash penalty ✗", "✓ dqn policy checkpointed"] },
];

export function Works() {
  return (
    <section className="works" id="works">
      <span className="works__watermark font-thunder" aria-hidden data-parallax="12">Works</span>

      <header className="works__head" data-reveal>
        <p className="section-label section-label--gold">
          <img src="/assets/images/works/motif.svg" alt="" /> Works
        </p>
        <h2 className="works__title font-editorial" data-letters>Featured Projects</h2>
      </header>

      <div className="works__list">
        {PROJECTS.map((p, i) => (
          <article className="work" key={p.name} data-reveal>
            {p.img ? (
              <a className="work__media work__shot" href={p.links[0].url} target="_blank" rel="noreferrer">
                <img src={p.img} alt={p.alt ?? p.name} loading="lazy" />
              </a>
            ) : (
              <a className="work__media work__cover" href={p.links[0].url} target="_blank" rel="noreferrer"
                 aria-label={`${p.name} on ${p.links[0].label}`}>
                <span className="work__cover-bar" aria-hidden><i /><i /><i /></span>
                <pre className="work__cover-term" aria-hidden>
                  {p.cover.map((l, j) => (
                    <span key={j} className={l.startsWith("✓") ? "ok" : l.includes("✗") ? "bad" : undefined}>{l}{"\n"}</span>
                  ))}
                </pre>
                <span className="work__cover-no font-thunder" aria-hidden>0{i + 1}</span>
              </a>
            )}
            <div className="work__info">
              <h3 className="work__name font-editorial">{p.name}</h3>
              <ul className="work__tags">
                {p.tags.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
              <p className="work__desc">{p.desc}</p>
              <div className="work__links">
                {p.links.map((l) => (
                  <a key={l.label} href={l.url} target="_blank" rel="noreferrer">{l.label} <span aria-hidden>↗</span></a>
                ))}
              </div>
              <p className="work__meta">
                <span className="work__meta-text"><span>{p.date}</span> <span className="work__meta-sep">✦</span> <span>{p.field}</span></span>
                <span className="work__meta-no">0{i + 1}</span>
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

/* ================= PHILOSOPHY (cream) ================= */
export function Philosophy() {
  return (
    <section className="phil" id="philosophy">
      <img className="phil__motif" src="/assets/images/phil/motif.svg" alt="" />
      <p className="section-label section-label--dark" data-reveal>My philosophy</p>
      <blockquote className="phil__quote font-editorial" data-reveal>
        Stay curious, and ask the obvious question early. I would rather be
        wrong in a room that lets me learn than right in one that stops listening.
        Theatre taught me to listen, photography taught me to notice, and both
        taught me that the small details are usually the whole story.
      </blockquote>
    </section>
  );
}

/* ================= SERVICES (cream) ================= */
const SERVICES = ["Models", "Agents", "Pipelines", "Research", "Systems"];

export function Services() {
  return (
    <section className="services" id="services">
      <p className="services__what" data-reveal>What I work on ✦✦✦</p>

      <div className="services__stack">
        <h2 className="services__list font-thunder">
          {SERVICES.map((s) => (
            <span key={s} data-letters>{s}</span>
          ))}
        </h2>
        <span className="services__provided font-editorial">Focus</span>
      </div>

      <p className="services__note" data-reveal>
        Python and PyTorch for models; TypeScript, Rust and Kotlin for the systems
        around them — agentic AI and MCP tooling, RAG, diffusion and RL, realtime
        backends and on-device apps, from first experiment to shipped product.
      </p>
    </section>
  );
}

/* ================= PLAYBOOK (sand) ================= */
type Tile = { src: string; repo: string; caption: string; alt: string };

const PLAYBOOK: Tile[] = [
  { src: "/assets/images/playbook-own/01.webp", repo: "https://github.com/MobsLInep/LGM-fluid-simulator", caption: "Vortex shedding · LGM fluid simulator", alt: "Three snapshots of swirling flow shedding behind a cylinder, from my lattice-Boltzmann fluid simulator" },
  { src: "/assets/images/playbook-own/02.webp", repo: "https://github.com/MobsLInep/Advance-adaptive-honeypot", caption: "Interaction levels · adaptive SSH honeypot", alt: "Honeypot interaction levels 0 to 3: recon, limited, full, vulnerable" },
  { src: "/assets/images/playbook-own/03.webp", repo: "https://github.com/MobsLInep/TMNF-RL-basic", caption: "Checkpoint path · TrackMania RL", alt: "Path of the nine checkpoints and finish line the TrackMania reinforcement-learning agent drives" },
  { src: "/assets/images/playbook-own/04.webp", repo: "https://github.com/MobsLInep/3d-Ellipse-visualisation-using-hand-gestures", caption: "Gesture-driven 3D ellipse", alt: "Long-exposure trace of a 3D ellipse driven by hand gestures, over a perspective grid" },
  { src: "/assets/images/playbook-own/05.webp", repo: "https://github.com/MobsLInep/forge", caption: "AI triage · Forge", alt: "A messy note turned into four triaged issues with priorities, labels and dependencies by Forge" },
  { src: "/assets/images/playbook-own/06.webp", repo: "https://github.com/MobsLInep/TMNF-RL-basic", caption: "Reward shaping · TrackMania RL", alt: "The TrackMania agent's reward table, from +100 for the finish line to −5 for wall climbing" },
  { src: "/assets/images/playbook-own/07.webp", repo: "https://github.com/MobsLInep/LGM-fluid-simulator", caption: "Speed isolines · LGM fluid simulator", alt: "Topographic contour lines of flow speed behind a cylinder" },
  { src: "/assets/images/playbook-own/08.webp", repo: "https://github.com/MobsLInep/Agricultural-Conversational-Image-Editing", caption: "Lesion masks · plant disease diffusion", alt: "Disease lesion masks from three diffusion steps overlaid on a leaf outline" },
  { src: "/assets/images/playbook-own/09.webp", repo: "https://github.com/MobsLInep/graph2text-aml", caption: "Graph encoders vs MLP · graph2text-aml", alt: "Dot plot comparing six graph-encoder variants on test AUC-PR, with the no-graph MLP control highlighted" },
  { src: "/assets/images/playbook-own/10.webp", repo: "https://github.com/MobsLInep/Advance-adaptive-honeypot", caption: "Decoy filesystem · adaptive SSH honeypot", alt: "Directory tree of the honeypot's decoy filesystem" },
  { src: "/assets/images/playbook-own/11.webp", repo: "https://github.com/MobsLInep/ScanForge", caption: "Five OCR scripts · ScanForge", alt: "The words Latin, देवनागरी, 中文, 日本語 and 한국어: the five scripts ScanForge reads on device" },
  { src: "/assets/images/playbook-own/12.webp", repo: "https://github.com/MobsLInep/Advance-adaptive-honeypot", caption: "Dual validation · adaptive SSH honeypot", alt: "PASS, BLOCK, MODIFY: the honeypot's dual-validation decisions" },
  { src: "/assets/images/playbook-own/13.webp", repo: "https://github.com/MobsLInep/LGM-fluid-simulator", caption: "D2Q9 lattice · LGM fluid simulator", alt: "Diagram of the D2Q9 lattice's nine velocity directions with their weights" },
  { src: "/assets/images/playbook-own/14.webp", repo: "https://github.com/MobsLInep/LGM-fluid-simulator", caption: "Five cylinders · LGM fluid simulator", alt: "Swirl patterns interfering between cylinders in a lattice-Boltzmann simulation" },
  { src: "/assets/images/playbook-own/15.webp", repo: "https://github.com/MobsLInep/Navier-Stokes-Fluid-Sim-p5", caption: "Stable fluids · Navier–Stokes sim", alt: "Smoke-like density field flowing around a sphere, from a stable-fluids simulation" },
  { src: "/assets/images/playbook-own/16.webp", repo: "https://github.com/MobsLInep/mcpgen", caption: "Self-verification loop · mcpgen", alt: "mcpgen's self-verification loop: install, build, boot, smoke-test, repair" },
];

/** Hover preview geometry: the tile grows ~1.7x around its centre, but is
 *  clamped (and scaled down if needed) so it always stays fully on screen. */
const ZOOM = 1.7;
const EDGE = 24;
type Box = { left: number; top: number; width: number; height: number };
type Zoom = { tile: Tile; from: Box; to: Box; open: boolean };

function zoomTarget(r: DOMRect): Box {
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const s = Math.max(1, Math.min(ZOOM, (vw - EDGE * 2) / r.width, (vh - EDGE * 2) / r.height));
  const width = r.width * s;
  const height = r.height * s;
  const clamp = (v: number, lo: number, hi: number) => Math.min(Math.max(v, lo), hi);
  return {
    left: clamp(r.left + r.width / 2 - width / 2, EDGE, vw - EDGE - width),
    top: clamp(r.top + r.height / 2 - height / 2, EDGE, vh - EDGE - height),
    width,
    height,
  };
}

export function Playbook() {
  const [zoom, setZoom] = useState<Zoom | null>(null);
  const closeTimer = useRef<number>();
  const canHover = useRef(false);

  useEffect(() => {
    canHover.current = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    // any scroll invalidates the preview's position: drop it immediately
    const drop = () => setZoom(null);
    window.addEventListener("scroll", drop, { passive: true });
    window.addEventListener("resize", drop);
    return () => {
      window.removeEventListener("scroll", drop);
      window.removeEventListener("resize", drop);
      window.clearTimeout(closeTimer.current);
    };
  }, []);

  const open = (tile: Tile, el: HTMLElement) => {
    if (!canHover.current) return;
    window.clearTimeout(closeTimer.current);
    const r = el.getBoundingClientRect();
    const from = { left: r.left, top: r.top, width: r.width, height: r.height };
    setZoom({ tile, from, to: zoomTarget(r), open: false });
    // next frame: transition from the tile's box to the enlarged box
    requestAnimationFrame(() => requestAnimationFrame(() => setZoom((z) => (z ? { ...z, open: true } : z))));
  };

  const close = () => {
    setZoom((z) => (z ? { ...z, open: false } : z));
    closeTimer.current = window.setTimeout(() => setZoom(null), 320);
  };

  const box = zoom ? (zoom.open ? zoom.to : zoom.from) : null;

  return (
    <section className="playbook" id="playbook">
      <header className="playbook__head" data-reveal>
        <h2 className="playbook__title font-playground" data-letters>Playbook</h2>
        <p className="playbook__sub">experiments with models, agents, simulations and the occasional rabbit hole</p>
      </header>

      <div className="playbook__marquee">
        <div className={`playbook__track${zoom ? " is-paused" : ""}`}>
          {[...PLAYBOOK, ...PLAYBOOK].map((t, i) => {
            const dup = i >= PLAYBOOK.length;
            return (
              <a
                className="playbook__item"
                key={i}
                href={t.repo}
                target="_blank"
                rel="noreferrer"
                aria-hidden={dup || undefined}
                tabIndex={dup ? -1 : undefined}
                onMouseEnter={(e) => open(t, e.currentTarget)}
              >
                <img src={t.src} alt={dup ? "" : `${t.alt} (opens the GitHub repo)`} loading="lazy" />
              </a>
            );
          })}
        </div>
      </div>

      {zoom && box && (
        <a
          className={`playbook__zoom${zoom.open ? " is-open" : ""}`}
          href={zoom.tile.repo}
          target="_blank"
          rel="noreferrer"
          style={{ left: box.left, top: box.top, width: box.width, height: box.height }}
          onMouseLeave={close}
          aria-label={`${zoom.tile.caption}: open the GitHub repo`}
        >
          <img src={zoom.tile.src} alt="" />
          <span className="playbook__zoom-cap">
            <span>{zoom.tile.caption}</span>
            <span>View repo ↗</span>
          </span>
        </a>
      )}
    </section>
  );
}
