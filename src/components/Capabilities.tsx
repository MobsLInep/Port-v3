import type { ReactNode } from "react";
import { Brain, Eye, Waves, Database, Zap, Network, Shield, Smartphone } from "lucide-react";
import "./Capabilities.css";

type Cap = { t: string; d: string; icon: ReactNode };

const CAPABILITIES: Cap[] = [
  { t: "Agentic AI & MCP", d: "Tool-calling agents, multi-step orchestration and generated MCP servers that expose real APIs to LLMs.", icon: <Network /> },
  { t: "RAG & LLMs", d: "Retrieval pipelines, fine-tuning and evaluation that ground LLMs in real knowledge bases.", icon: <Database /> },
  { t: "Generative AI & Diffusion", d: "Mask-guided, conditioned diffusion for controllable, measurable image generation.", icon: <Waves /> },
  { t: "Deep & Reinforcement Learning", d: "PyTorch models and DQN agents trained in custom Gymnasium environments.", icon: <Brain /> },
  { t: "Computer Vision & OCR", d: "OpenCV pipelines and on-device ML Kit OCR across five scripts.", icon: <Eye /> },
  { t: "AI for Security", d: "Honeypots, malware and network analysis, sandboxed execution and threat intelligence.", icon: <Shield /> },
  { t: "Realtime Systems", d: "Rust (Axum) backends, CRDT sync over Postgres and Redis, JWT/Argon2 auth.", icon: <Zap /> },
  { t: "Apps & Full Stack", d: "React, Tauri desktop and Kotlin/Jetpack Compose Android apps, shipped end to end.", icon: <Smartphone /> },
];

const STACK = [
  "Python", "PyTorch", "TensorFlow", "Hugging Face", "Scikit-Learn", "Gymnasium",
  "OpenCV", "TypeScript", "Rust", "Axum", "Kotlin", "Jetpack Compose", "C++",
  "React", "Tauri", "Node.js", "FastAPI", "GraphQL", "MCP", "PostgreSQL",
  "Redis", "Vector DBs", "Docker", "Linux", "Git",
];

function trackGlow(e: React.MouseEvent<HTMLElement>) {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
}

export default function Capabilities() {
  return (
    <section className="caps" id="capabilities">
      <header className="caps__head">
        <p className="section-label" data-reveal>
          <span className="caps__aster">✦</span> What I do
        </p>
        <h2 className="caps__title font-thunder" data-reveal>Capabilities</h2>
      </header>

      <div className="caps__grid">
        {CAPABILITIES.map((c, i) => (
          <article className="cap" key={c.t} data-reveal onMouseMove={trackGlow}>
            <span className="cap__glow" aria-hidden />
            <span className="cap__line cap__line--top" aria-hidden />
            <div className="cap__row">
              <span className="cap__no">{String(i + 1).padStart(2, "0")}</span>
              <span className="cap__icon" aria-hidden>{c.icon}</span>
            </div>
            <h3 className="cap__title">{c.t}</h3>
            <p className="cap__desc">{c.d}</p>
            <span className="cap__line cap__line--bot" aria-hidden />
          </article>
        ))}
      </div>

      <div className="caps__stack" aria-label="Tools and frameworks">
        <p className="caps__stack-label" data-reveal>Toolbox</p>
        <div className="caps__marquee">
          <div className="caps__track">
            {[...STACK, ...STACK].map((s, i) => (
              <span className="caps__chip" key={i}>{s}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
