import { lazy, Suspense } from "react";
import { Globe } from "lucide-react";
import { useIsMobile } from "../hooks/useIsMobile";
import "./Banner.css";

const Scene3D = lazy(() => import("../three/Scene3D"));

export default function Banner({ ready }: { ready: boolean }) {
  const mobile = useIsMobile();
  return (
    <section className="banner" id="home">

      {/* drifting clouds on their own layer, behind the top oval ring */}
      <div className="banner__3d banner__3d--clouds">
        {ready && (
          <Suspense fallback={null}>
            <Scene3D variant="clouds" />
          </Suspense>
        )}
      </div>

      <picture>
        <source media="(max-width: 768px)" srcSet="/assets/images/banner/oval_mobile_top.svg" />
        <img className="banner__oval banner__oval--top" src="/assets/images/banner/oval_desktop_top.svg" alt="" />
      </picture>

      {/* rotating red flower (mounted after intro), in front of the top oval */}
      <div className="banner__3d">
        {ready && (
          <Suspense fallback={null}>
            <Scene3D variant="flower" compact={mobile} />
          </Suspense>
        )}
      </div>

      {/* thin elliptical ring split top/bottom so the flower sits inside it */}

      <picture>
        <source media="(max-width: 768px)" srcSet="/assets/images/banner/oval_mobile_bot.svg" />
        <img className="banner__oval banner__oval--bot" src="/assets/images/banner/oval_desktop_bot.svg" alt="" />
      </picture>

      {/* viewfinder crosshair markers */}
      <span className="banner__cross banner__cross--a" aria-hidden />
      <span className="banner__cross banner__cross--b" aria-hidden />

      {/* info box under the nav */}
      <div className="banner__infobox">
        <div className="banner__infobox-row banner__infobox-row--title">
          <span className="banner__infobox-title" data-letters>AI / ML Researcher &amp; Engineer</span>
          <Globe className="banner__infobox-icon" />
        </div>
        <div className="banner__infobox-row banner__infobox-row--body">
          <span className="banner__infobox-date">B.Tech &rsquo;28</span>
          <span className="banner__infobox-sub">B.Tech Data Science &amp; AI /<br />IIIT Naya Raipur</span>
        </div>
      </div>

      {/* identity + primary actions */}
      <div className="banner__intro">
        <h1 className="banner__name font-editorial">Shreyansh Samaddar</h1>
        <p className="banner__role">I build AI agents, ML models and the systems around them.</p>
        <div className="banner__ctas">
          <a className="banner__cta banner__cta--solid" href="/files/shreyansh-samaddar-resume.pdf" target="_blank" rel="noreferrer">
            Résumé <span aria-hidden>↗</span>
          </a>
          <a className="banner__cta" href="mailto:shreyanshoct@gmail.com">Email</a>
          <a className="banner__cta" href="https://github.com/MobsLInep" target="_blank" rel="noreferrer">GitHub</a>
        </div>
      </div>

      {/* bottom bar */}
      <div className="banner__progress">
        <span className="banner__progress-bar" />
        <span className="banner__progress-dots">····</span>
      </div>

      <div className="banner__scroll">
        <span className="banner__scroll-label">Scroll down to explore</span>
        <span className="banner__scroll-btn">↓</span>
      </div>
    </section>
  );
}
