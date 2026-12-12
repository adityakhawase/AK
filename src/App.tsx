import { Component, useEffect, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { playlist, resolveMusicPath } from "./music/playlist";
import { AnimatePresence, MotionConfig, motion, useReducedMotion } from "motion/react";
import { Example as BlackHole } from "./blackhole/index";

const CONTACT = {
  name: "Aditya Khawase",
  title: "Video Editor | Thumbnail Designer | Digital Creative",
  email: "tadi7206@gmail.com",
  instagramHandle: "@knockback.gg",
  instagram: "https://www.instagram.com/knockback.gg/",
  discord: "knockback_69",
  youtubeHandle: "@Knockbackkk",
  youtube: "https://www.youtube.com/@Knockbackkk",
  githubHandle: "adityakhawase",
  github: "https://github.com/adityakhawase",
};

class RenderErrorBoundary extends Component<
  { children: ReactNode; label: string },
  { error: string | null }
> {
  state = { error: null as string | null };
  static getDerivedStateFromError(error: unknown) {
    return { error: error instanceof Error ? error.message : "Renderer failed to start." };
  }
  render() {
    if (this.state.error) {
      return (
        <div className="fallback" role="alert">
          <div className="fallback-card">
            <p className="fallback-kicker">WebGPU unavailable</p>
            <h1 className="fallback-title">{this.props.label}</h1>
            <p className="fallback-body">
              This view needs a browser with WebGPU enabled. <code>{this.state.error}</code>
            </p>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

function IconMail() {
  return (<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M4 6h16v12H4z"/><path d="m22 7-9.4 6.5a1 1 0 0 1-1.2 0L2 7"/></svg>);
}
function IconInstagram() {
  return (<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.3" cy="6.7" r="1" fill="currentColor" stroke="none"/></svg>);
}
function IconYouTube() {
  return (<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M23 12s0-3.2-.4-4.7a3 3 0 0 0-2.1-2.1C19 4.8 12 4.8 12 4.8s-7 0-8.5.4a3 3 0 0 0-2.1 2.1C1 8.8 1 12 1 12s0 3.2.4 4.7a3 3 0 0 0 2.1 2.1c1.5.4 8.5.4 8.5.4s7 0 8.5-.4a3 3 0 0 0 2.1-2.1c.4-1.5.4-4.7.4-4.7ZM9.8 15.5v-7l5.6 3.5-5.6 3.5Z"/></svg>);
}
function IconGitHub() {
  return (<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.61-3.37-1.18-3.37-1.18-.45-1.15-1.11-1.46-1.11-1.46-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.9 1.53 2.35 1.09 2.92.83.09-.65.35-1.09.64-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02A9.56 9.56 0 0 1 12 6.8c.85 0 1.7.11 2.5.33 1.9-1.29 2.74-1.02 2.74-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.74c0 .26.18.58.69.48A10 10 0 0 0 12 2Z"/></svg>);
}
function IconDiscord() {
  return (<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M20.3 4.7A19.8 19.8 0 0 0 15.4 3c-.22.39-.47.9-.64 1.32a18.2 18.2 0 0 0-5.52 0c-.17-.42-.43-.94-.65-1.32a19.7 19.7 0 0 0-4.9 1.7C.58 9.35-.26 13.88.16 18.35A19.9 19.9 0 0 0 6.2 21.4c.49-.66.93-1.36 1.3-2.1-.72-.27-1.4-.6-2.05-.99.17-.13.34-.26.5-.4 3.96 1.83 8.25 1.83 12.16 0 .17.14.34.27.5.4-.65.39-1.34.72-2.06.99.37.74.8 1.44 1.3 2.1a19.9 19.9 0 0 0 6.05-3.05c.5-5.18-.85-9.67-3.6-13.65ZM8.52 15.6c-1.18 0-2.15-1.08-2.15-2.42 0-1.33.95-2.42 2.15-2.42 1.2 0 2.17 1.09 2.15 2.42 0 1.34-.95 2.42-2.15 2.42Zm6.96 0c-1.18 0-2.15-1.08-2.15-2.42 0-1.33.95-2.42 2.15-2.42 1.2 0 2.17 1.09 2.15 2.42 0 1.34-.94 2.42-2.15 2.42Z"/></svg>);
}
function IconArrow() {
  return (<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>);
}

function CopyDiscord() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT.discord);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      // Fallback: user can still see/select the username.
      setCopied(false);
    }
  };
  return (
    <button type="button" className="social-link social-link-btn" onClick={copy} aria-label="Copy Discord username">
      <IconDiscord />
      <span>{copied ? "Copied!" : CONTACT.discord}</span>
      <span className="copy-pill">{copied ? "Copied" : "Copy"}</span>
    </button>
  );
}

const SERVICES = [
  { title: "Video Editing", desc: "YouTube long-form, Shorts, Reels, gaming/Minecraft, cinematic edits, montages, transitions, motion blur, text animation, color grading, audio enhancement, and story-driven pacing.", tags: ["Premiere Pro", "DaVinci Resolve", "FFmpeg"] },
  { title: "Thumbnail Design", desc: "Scroll-stopping YouTube, Minecraft, and gaming thumbnails with clean composition, strong typography, subject isolation, and mobile-readable clarity.", tags: ["Photopea", "Typography", "Composition"] },
  { title: "Short-Form Content", desc: "Hooks, captions, and tight pacing for Shorts, Reels, stream highlights, and podcast clips — formatted to hold attention from the first second.", tags: ["Shorts", "Reels", "Captions"] },
  { title: "Creative Tech", desc: "AI-assisted clipping/transcription workflows, livestream production, FFmpeg media processing, and technical problem-solving for modern creator workflows.", tags: ["AI workflows", "Automation", "Linux"] },
];

const TOOLS = [
  { group: "Video & Media", items: ["Adobe Premiere Pro", "DaVinci Resolve", "FFmpeg", "GPU Screen Recorder"] },
  { group: "Design", items: ["Photopea"] },
  { group: "AI & Automation", items: ["OpenAI-compatible AI tools", "PeakCut", "OpenShorts", "Whisper / Parakeet workflows", "Local AI tools"] },
  { group: "Dev & Tech", items: ["VS Code", "Git & GitHub", "Python", "JavaScript", "Java", "Linux / Fedora", "Roblox Studio / Rojo"] },
];

const WORKFLOW = [
  { n: "01", title: "Understand", desc: "Understand the idea, audience, goal, and requirements." },
  { n: "02", title: "Create", desc: "Build the edit or visual concept with intent." },
  { n: "03", title: "Refine", desc: "Improve pacing, visuals, sound, composition, and details." },
  { n: "04", title: "Deliver", desc: "Deliver the final polished project, ready to publish." },
];

const WHY = ["Attention to detail", "Creative thinking", "Understanding of gaming & YouTube content", "Mobile-friendly visual design", "Focus on quality and presentation", "Willingness to learn and experiment", "Understanding of modern content formats", "Technical problem-solving abilities", "Commitment to improving every project"];

type Project = {
  title: string;
  category: string;
  desc: string;
  youtube?: string;
  youtubeId?: string;
  isShort?: boolean;
  image?: string;
  comingSoon?: boolean;
  videoUrl?: string;
  platform?: "youtube" | "instagram";
  localVideo?: string;
};

const PROJECTS: Project[] = [
  {
    title: "Gaming Montage",
    category: "Gaming Video Editing",
    youtube: "https://youtu.be/tQGshrQjuFU",
    youtubeId: "tQGshrQjuFU",
    desc: "Gaming montage showcasing editing, transitions, synchronization, and visual effects.",
  },
  {
    title: "Minecraft Edit",
    category: "Minecraft Video Editing",
    youtube: "https://www.youtube.com/shorts/NrPCUFQnX4A",
    youtubeId: "NrPCUFQnX4A",
    isShort: true,
    desc: "Minecraft editing with engaging pacing and creative visual presentation.",
  },
  {
    title: "Promotional Video",
    category: "Promotional Content",
    youtube: "https://youtube.com/shorts/S_U1sxBxzio",
    youtubeId: "S_U1sxBxzio",
    isShort: true,
    desc: "Promotional video editing focused on visual presentation and engagement.",
  },
  {
    title: "Shorts & Reels Format",
    category: "Short-form Video Editing",
    youtube: "https://www.youtube.com/shorts/EKQwTpuRZEw",
    youtubeId: "EKQwTpuRZEw",
    isShort: true,
    desc: "Vertical content editing optimized for short-form platforms.",
  },
  {
    title: "Minecraft Thumbnail Design",
    category: "YouTube Thumbnail Design",
    image: "/minecraft-thumbnail.jpeg",
    desc: "Minecraft YouTube thumbnail design featuring bold typography, character composition, and vibrant visuals.",
  },
  {
    title: "Cinematic Editing",
    category: "Cinematic Video Editing",
    localVideo: "/cinematic-techno-part-1.mp4",
    videoUrl: "https://www.instagram.com/reel/Dg0NBU4qE4R/?utm_source=ig_web_copy_link",
    image: "/cinematic-techno-part-1-thumb.jpg",
    platform: "instagram",
    isShort: false,
    desc: "Cinematic editing experiments and visual storytelling.",
  },
];

function youtubeThumb(id: string) {
  return `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
}
function youtubeEmbed(id: string, muted: boolean) {
  const params = new URLSearchParams({
    autoplay: "1",
    mute: muted ? "1" : "0",
    controls: "0",
    rel: "0",
    modestbranding: "1",
    playsinline: "1",
    loop: "1",
    playlist: id,
    iv_load_policy: "3",
    enablejsapi: "1",
  });
  return `https://www.youtube.com/embed/${id}?${params.toString()}`;
}


function ProjectsGrid() {
  const [active, setActive] = useState<Project | null>(null);
  const [anchor, setAnchor] = useState<DOMRect | null>(null);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [volume, setVolume] = useState(70);
  const closeTimer = useRef<number | null>(null);
  const canHover = typeof window !== "undefined" && window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  const clearClose = () => {
    if (closeTimer.current) { window.clearTimeout(closeTimer.current); closeTimer.current = null; }
  };
  const scheduleClose = () => {
    clearClose();
    closeTimer.current = window.setTimeout(() => { setActive(null); setAnchor(null); }, 250);
  };
  const open = (project: Project, el: HTMLElement) => {
    if (!canHover || (!project.youtubeId && !(project.platform === "instagram" && project.videoUrl) && !project.localVideo)) return;
    clearClose();
    setActive(project);
    setAnchor(el.getBoundingClientRect());
  };

  useEffect(() => () => clearClose(), []);
  useEffect(() => {
    if (!active) return;
    const onScroll = () => { clearClose(); setActive(null); setAnchor(null); };
    const onResize = () => { /* anchor will be stale; close to avoid misplacement */ clearClose(); setActive(null); setAnchor(null); };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onResize); };
  }, [active]);

  return (
    <div className="projects-grid-wrap">
      <div className="projects-grid">
        {PROJECTS.map((p, i) => (
          <Reveal key={p.title} delay={i * 0.08}>
            <ProjectCard
              project={p}
              onHoverStart={open}
              onHoverEnd={scheduleClose}
            />
          </Reveal>
        ))}
      </div>
      <AnimatePresence>
        {active && anchor && (active.youtubeId || (active.platform === "instagram" && active.videoUrl) || active.localVideo) && (
          <FloatingPreview
            key={active.title}
            project={active}
            anchor={anchor}
            onEnter={clearClose}
            onLeave={scheduleClose}
            soundEnabled={soundEnabled}
            volume={volume}
            onEnableSound={() => setSoundEnabled(true)}
            onToggleSound={() => setSoundEnabled((v) => !v)}
            onVolumeChange={(v) => { setVolume(v); if (v > 0) setSoundEnabled(true); }}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

function FloatingPreview({ project, anchor, onEnter, onLeave, soundEnabled, volume, onEnableSound, onToggleSound, onVolumeChange }: {
  project: Project; anchor: DOMRect; onEnter: () => void; onLeave: () => void;
  soundEnabled: boolean; volume: number; onEnableSound: () => void; onToggleSound: () => void; onVolumeChange: (v: number) => void;
}) {
  const margin = 16;
  const gap = 14;
  const isShort = Boolean(project.isShort);
  const nav = document.querySelector('.nav') as HTMLElement | null;
  const navBottom = (nav?.getBoundingClientRect().bottom ?? 72) + 12;
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const maxW = vw - margin * 2;
  const maxH = vh - navBottom - margin;

  // Base sizes
  let width = isShort ? 300 : 420;
  let mediaH = isShort ? Math.round(width * 16 / 9) : Math.round(width * 9 / 16);
  const controlsH = 64; // reserved for controls bar
  let totalH = mediaH + controlsH;

  // Scale down if needed
  const maxTotalH = Math.min(maxH, vh - 140);
  if (totalH > maxTotalH) {
    const scale = maxTotalH / totalH;
    width = Math.floor(width * scale);
    mediaH = Math.floor(mediaH * scale);
    totalH = mediaH + controlsH;
  }
  if (width > maxW) {
    const scale = maxW / width;
    width = Math.floor(width * scale);
    mediaH = Math.floor(mediaH * scale);
    totalH = mediaH + controlsH;
  }

  // Positioning: prefer right, then left, then below, then above
  let left = anchor.right + gap;
  let top = anchor.top;
  const fitsRight = left + width <= vw - margin;
  const fitsLeft = anchor.left - gap - width >= margin;
  const fitsBelow = anchor.bottom + gap + totalH <= vh - margin;
  const fitsAbove = anchor.top - gap - totalH >= navBottom;

  if (fitsRight) {
    left = anchor.right + gap;
    top = anchor.top + anchor.height / 2 - totalH / 2;
  } else if (fitsLeft) {
    left = anchor.left - gap - width;
    top = anchor.top + anchor.height / 2 - totalH / 2;
  } else if (fitsBelow) {
    left = anchor.left + anchor.width / 2 - width / 2;
    top = anchor.bottom + gap;
  } else if (fitsAbove) {
    left = anchor.left + anchor.width / 2 - width / 2;
    top = anchor.top - gap - totalH;
  } else {
    // fallback: place below nav, centered on card
    left = anchor.left + anchor.width / 2 - width / 2;
    top = navBottom;
  }

  // Clamp to viewport
  if (left + width > vw - margin) left = vw - margin - width;
  if (left < margin) left = margin;
  if (top + totalH > vh - margin) top = vh - margin - totalH;
  if (top < navBottom) top = navBottom;

  const iframeRef = useRef<HTMLIFrameElement | HTMLVideoElement | null>(null);
  const muted = !soundEnabled;

  const post = (func: string, args: unknown[] = []) => {
    const el = iframeRef.current as HTMLIFrameElement | null;
    const win = el?.contentWindow;
    if (!win) return;
    win.postMessage(JSON.stringify({ event: "command", func, args }), "*");
  };

  useEffect(() => {
    const local = iframeRef.current as HTMLVideoElement | null;
    if (project.localVideo && local && "volume" in local) {
      local.muted = muted;
      local.volume = Math.max(0, Math.min(1, volume / 100));
      void local.play().catch(() => {});
      return;
    }
    const t = window.setTimeout(() => {
      if (muted) {
        post("mute");
      } else {
        post("unMute");
        post("setVolume", [volume]);
        post("playVideo");
      }
    }, 600);
    return () => window.clearTimeout(t);
  }, [project.youtubeId, project.localVideo, muted, volume]);

  const popup = (
    <motion.div
      className={`floating-preview ${isShort ? "is-short" : ""}`}
      style={{ left, top, width }}
      initial={{ opacity: 0, scale: 0.95, y: 8 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96, y: 8 }}
      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
    >
      <div className="floating-preview-media" style={{ height: mediaH }}>
        {project.localVideo ? (
          <video
            ref={iframeRef as any}
            className="floating-preview-iframe floating-preview-video"
            src={project.localVideo}
            autoPlay
            muted={muted}
            loop
            playsInline
            controls={false}
          />
        ) : (
          <iframe
            ref={iframeRef as any}
            className="floating-preview-iframe"
            src={project.youtubeId ? youtubeEmbed(project.youtubeId, muted) : `${project.videoUrl?.split("?")[0]}embed/`}
            title={`${project.title} preview`}
            allow="autoplay; encrypted-media; picture-in-picture; clipboard-write"
          />
        )}
        <div className="floating-preview-top">
          <span className="project-preview-category">{project.category}</span>
        </div>
      </div>

      <div className="floating-preview-controls">
        {(project.youtubeId || project.localVideo) ? (
          <div className="floating-audio-controls" onClick={(e) => e.stopPropagation()}>
            {!soundEnabled ? (
              <button type="button" className="audio-btn audio-btn-primary" onClick={() => { onEnableSound(); setTimeout(() => { post("unMute"); post("setVolume", [volume]); post("playVideo"); }, 50); }}>
                <span aria-hidden="true">🔊</span> Enable sound
              </button>
            ) : (
              <div className="audio-row">
                <button type="button" className="audio-btn" onClick={() => {
                  const local = iframeRef.current as HTMLVideoElement | null;
                  if (project.localVideo && local && "volume" in local) { local.muted = soundEnabled; }
                  onToggleSound();
                  if (soundEnabled) post("mute"); else { post("unMute"); post("playVideo"); }
                }} aria-label={soundEnabled ? "Mute" : "Unmute"}>
                  {soundEnabled ? "🔊" : "🔇"}
                </button>
                <input
                  className="audio-slider"
                  type="range"
                  min={0}
                  max={100}
                  value={volume}
                  onChange={(e) => {
                    const v = Number(e.target.value);
                    onVolumeChange(v);
                    const local = iframeRef.current as HTMLVideoElement | null;
                    if (project.localVideo && local && "volume" in local) {
                      local.muted = v === 0;
                      local.volume = Math.max(0, Math.min(1, v / 100));
                      void local.play().catch(() => {});
                      return;
                    }
                    post("setVolume", [v]);
                    if (v === 0) { post("mute"); } else { post("unMute"); post("playVideo"); }
                  }}
                  aria-label="Preview volume"
                />
              </div>
            )}
          </div>
        ) : <div />}

        {(project.youtube || project.videoUrl) && (
          <a
            className="watch-btn floating-watch-btn"
            href={project.youtube || project.videoUrl}
            target="_blank"
            rel="noreferrer noopener"
            aria-label={`Watch ${project.title} full on ${project.platform === "instagram" ? "Instagram" : "YouTube"}`}
          >
            {project.platform === "instagram" ? (
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.3" cy="6.7" r="1" fill="currentColor" stroke="none"/></svg>
            ) : (
              <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M23 12s0-3.2-.4-4.7a3 3 0 0 0-2.1-2.1C19 4.8 12 4.8 12 4.8s-7 0-8.5.4a3 3 0 0 0-2.1 2.1C1 8.8 1 12 1 12s0 3.2.4 4.7a3 3 0 0 0 2.1 2.1c1.5.4 8.5.4 8.5.4s7 0 8.5-.4a3 3 0 0 0 2.1-2.1c.4-1.5.4-4.7.4-4.7ZM9.8 15.5v-7l5.6 3.5-5.6 3.5Z"/></svg>
            )}
          </a>
        )}
      </div>
    </motion.div>
  );

  return createPortal(popup, document.body);
}

function ProjectCard({ project, onHoverStart, onHoverEnd }: { project: Project; onHoverStart: (project: Project, el: HTMLElement) => void; onHoverEnd: () => void }) {
  const isImage = Boolean(project.image);
  const thumb = project.youtubeId ? youtubeThumb(project.youtubeId) : project.image;

  return (
    <motion.article
      layout
      className="project-card"
      onMouseEnter={(e) => onHoverStart(project, e.currentTarget as HTMLElement)}
      onMouseLeave={onHoverEnd}
      whileHover={{ y: -4 }}
      transition={{ type: "spring", stiffness: 280, damping: 24, mass: 0.8 }}
    >
      <div className={`project-media ${project.isShort ? "is-short" : ""} ${isImage ? "is-image" : ""}`}>
        {thumb ? (
          <img
            src={thumb}
            alt={`${project.title} preview`}
            className="project-thumb"
            loading="lazy"
            draggable={false}
          />
        ) : (
          <div className="project-placeholder project-placeholder-empty">
            <span className="project-placeholder-label">{project.category}</span>
            <span className="project-placeholder-note">Coming soon</span>
          </div>
        )}

        <div className="project-overlay" aria-hidden="true" />
        <div className="project-preview-meta">
          <span className="project-preview-category">{project.category}</span>
          {project.comingSoon && <span className="project-coming-soon">Coming Soon</span>}
        </div>

        {(project.youtube || project.videoUrl) && (
          <a
            className="watch-btn"
            href={project.youtube || project.videoUrl}
            target="_blank"
            rel="noreferrer noopener"
            onClick={(e) => e.stopPropagation()}
            aria-label={`Watch ${project.title} full on ${project.platform === "instagram" ? "Instagram" : "YouTube"}`}
          >
            {project.platform === "instagram" ? (
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.3" cy="6.7" r="1" fill="currentColor" stroke="none"/></svg>
            ) : (
              <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M23 12s0-3.2-.4-4.7a3 3 0 0 0-2.1-2.1C19 4.8 12 4.8 12 4.8s-7 0-8.5.4a3 3 0 0 0-2.1 2.1C1 8.8 1 12 1 12s0 3.2.4 4.7a3 3 0 0 0 2.1 2.1c1.5.4 8.5.4 8.5.4s7 0 8.5-.4a3 3 0 0 0 2.1-2.1c.4-1.5.4-4.7.4-4.7ZM9.8 15.5v-7l5.6 3.5-5.6 3.5Z"/></svg>
            )}
          </a>
        )}
      </div>

      <div className="project-body">
        <p className="project-category">{project.category}</p>
        <h3 className="project-title">{project.title}</h3>
        <p className="project-desc">{project.desc}</p>
      </div>
    </motion.article>
  );
}

function ServiceCard({ service }: { service: { title: string; desc: string; tags: string[] } }) {
  const [open, setOpen] = useState(false);
  return (
    <motion.article
      layout
      className="service-card"
      onClick={() => setOpen((v) => !v)}
      onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setOpen((v) => !v); } }}
      tabIndex={0}
      role="button"
      aria-expanded={open}
      whileHover={{ y: -4, scale: 1.01 }}
      whileTap={{ scale: 0.985 }}
      animate={{ scale: open ? 1.01 : 1 }}
      transition={{ type: "spring", stiffness: 280, damping: 24, mass: 0.8 }}
    >
      <div className="service-top">
        <h3 className="service-title">{service.title}</h3>
        <span className="panel-toggle" aria-hidden="true">{open ? "−" : "+"}</span>
      </div>
      <p className="service-desc">{service.desc}</p>
      <AnimatePresence initial={false}>
        {open && (
          <motion.p
            key="extra"
            initial={{ opacity: 0, height: 0, scale: 0.96, y: -8, filter: "blur(6px)" }}
            animate={{ opacity: 1, height: "auto", scale: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, height: 0, scale: 0.96, y: -8, filter: "blur(6px)" }}
            transition={{ type: "spring", stiffness: 320, damping: 28, mass: 0.9 }}
            className="service-extra"
          >
            Available for freelance, collaborations, and creator projects. Reach out with your idea and I’ll help shape it into a polished result.
          </motion.p>
        )}
      </AnimatePresence>
      <div className="tag-row">
        {service.tags.map((tag) => <span key={tag} className="tag">{tag}</span>)}
      </div>
    </motion.article>
  );
}


function Reveal({ children, delay = 0, y = 20, className = "" }: { children: ReactNode; delay?: number; y?: number; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.75, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
function NameSwap() {
  const [hovered, setHovered] = useState(false);
  const canHover = typeof window !== "undefined" && window.matchMedia("(hover: hover)").matches;
  return (
    <span
      className="hero-name name-swap"
      tabIndex={0}
      role="text"
      aria-label="Aditya Khawase"
      onMouseEnter={() => { if (canHover) setHovered(true); }}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => { if (canHover) setHovered(true); }}
      onBlur={() => setHovered(false)}
    >
      <span className="name-swap-sizer" aria-hidden="true">{CONTACT.name.toUpperCase()}</span>
      <span className={`name-swap-text ${hovered ? "is-hidden" : "is-visible"}`} aria-hidden={hovered}>
        {CONTACT.name.toUpperCase()}
      </span>
      <span className={`name-swap-text name-swap-alt ${hovered ? "is-visible" : "is-hidden"}`} aria-hidden={!hovered}>
        KNOCKBACK
      </span>
    </span>
  );
}

function formatTime(sec = 0) {
  if (!Number.isFinite(sec) || sec < 0) return "0:00";
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${String(s).padStart(2, "0")}`;
}


function SpotifyWidget() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [volume] = useState(0.6);
  const [error, setError] = useState<string | null>(null);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const shouldPlayRef = useRef(false);
  const track = playlist[index];

  useEffect(() => { shouldPlayRef.current = playing; }, [playing]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = volume;
  }, [volume]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !track) return;
    audio.src = resolveMusicPath(track.src);
    audio.load();
    setProgress(0);
    setDuration(0);
    setError(null);
    if (shouldPlayRef.current) {
      void audio.play().catch(() => {
        setPlaying(false);
        shouldPlayRef.current = false;
        setError("Could not play this track.");
      });
    }
  }, [index]); // eslint-disable-line react-hooks/exhaustive-deps

  const togglePlay = async () => {
    const audio = audioRef.current;
    if (!audio || !track) return;
    if (playing) { audio.pause(); return; }
    try {
      if (!audio.src) { audio.src = resolveMusicPath(track.src); audio.load(); }
      await audio.play();
      setError(null);
    } catch {
      setPlaying(false);
      shouldPlayRef.current = false;
      setError("Playback failed. Check audio file.");
    }
  };
  const next = (auto = false) => {
    if (!playlist.length) return;
    if (auto) shouldPlayRef.current = true;
    setIndex((i) => (i + 1) % playlist.length);
  };
  const prev = () => {
    if (!playlist.length) return;
    if (playing) shouldPlayRef.current = true;
    setIndex((i) => (i - 1 + playlist.length) % playlist.length);
  };

  const art = track?.artwork ? resolveMusicPath(track.artwork) : "";
  const artistImg = track?.artistImage ? resolveMusicPath(track.artistImage) : "";
  const pct = duration > 0 ? Math.min(100, (progress / duration) * 100) : 0;

  return (
    <div className="spotify-nav">
      <div className="music-banner" aria-label="Music player">
        <div className="music-banner-bg" aria-hidden="true">
          {art && <img key={art} src={art} alt="" className="music-banner-bg-img" />}
          <div className="music-banner-overlay" />
        </div>

        <div className="music-banner-inner">
          <div className="music-banner-art">
            {art ? <img key={art + "-cover"} src={art} alt="" className="music-banner-cover" /> : <span className="music-banner-cover music-banner-cover-fallback" />}
          </div>

          <div className="music-banner-meta">
            <span className="music-banner-label">Now Playing</span>
            <span className="music-banner-title">{track ? track.title : "No songs added"}</span>
            <span className="music-banner-artist">
              {artistImg && <img src={artistImg} alt="" className="music-banner-artist-img" loading="lazy" />}
              <span>{error ? error : (track ? `${track.artist}${track.album ? ` • ${track.album}` : ""}${track.year ? ` • ${track.year}` : ""}` : "Add tracks in src/music/playlist.ts")}</span>
            </span>
          </div>

          <span className={`spotify-eq music-banner-eq ${playing ? "is-playing" : ""}`} aria-hidden="true"><span /><span /><span /></span>

          <div className="music-inline-controls music-banner-controls">
            <button type="button" className="music-btn" onClick={prev} aria-label="Previous track">⏮</button>
            <button type="button" className="music-btn music-btn-main" onClick={togglePlay} aria-label={playing ? "Pause" : "Play"}>{playing ? "⏸" : "▶"}</button>
            <button type="button" className="music-btn" onClick={() => next(playing)} aria-label="Next track">⏭</button>
          </div>
        </div>
        <div className="music-banner-progress" aria-hidden="true"><span className="music-banner-progress-fill" style={{ width: `${pct}%` }} /></div>
      </div>

      <audio
        ref={audioRef}
        preload="metadata"
        onEnded={() => {
          if (!playlist.length) return;
          shouldPlayRef.current = true;
          setIndex((i) => (i + 1) % playlist.length); // loops to first after last
        }}
        onPlay={() => { setPlaying(true); shouldPlayRef.current = true; }}
        onPause={() => {
          const a = audioRef.current;
          // Ignore pause caused by track end/loading transition; onEnded handles advance.
          if (a && a.ended) return;
          setPlaying(false);
          shouldPlayRef.current = false;
        }}
        onTimeUpdate={(e) => setProgress(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration || 0)}
        onError={() => { if (track) { setError("Audio file could not be loaded."); setPlaying(false); shouldPlayRef.current = false; } }}
      />
    </div>
  );
}
export function App() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
    <div className="site">
      <div className="global-bg" aria-hidden="true">
        <RenderErrorBoundary label="Black Hole">
          <BlackHole />
        </RenderErrorBoundary>
      </div>
      <header className={`nav ${scrolled ? "nav-scrolled" : ""}`}>
        <a className="brand" href="#top" aria-label="Aditya Khawase home">
          <span className="brand-mark">AK</span>
          <span className="brand-name">{CONTACT.name}</span>
        </a>
        <div className="nav-center">
          <SpotifyWidget />
        </div>
        <nav className="nav-links" aria-label="Primary">
          <a href="#work">Work</a>
          <a href="#services">Services</a>
          <a href="#about">About</a>
          <a href="#contact" className="nav-cta">Hire Me</a>
        </nav>
      </header>

      <main id="top">
        <section className="hero" aria-label="Introduction">
          <div className="hero-copy">
            <motion.p className="eyebrow" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}>Video Editor / Thumbnail Designer / Digital Creative</motion.p>
            <h1 className="hero-title">
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}>
                <NameSwap />
              </motion.div>
              <motion.span className="hero-line" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.85, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}>Turning Ideas Into <em>Visual Experiences.</em></motion.span>
            </h1>
            <motion.p className="hero-sub" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.75, delay: 0.48, ease: [0.22, 1, 0.36, 1] }}>
              Video editing, thumbnail design, and creative digital production that helps content stand out.
            </motion.p>
            <motion.div className="hero-actions" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.62, ease: [0.22, 1, 0.36, 1] }}>
              <a className="btn btn-primary" href="#work">Explore My Work <IconArrow /></a>
              <a className="btn btn-secondary" href="#contact">Let&apos;s Work Together</a>
            </motion.div>
            <motion.div className="hero-meta" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.82, ease: [0.22, 1, 0.36, 1] }}>
              <span>Gaming &amp; YouTube content</span>
              <span className="dot" aria-hidden="true" />
              <span>Edits that hold attention</span>
              <span className="dot" aria-hidden="true" />
              <span>Thumbnails that get clicks</span>
            </motion.div>
          </div>
          <a className="scroll-hint" href="#work" aria-label="Scroll to work">
            <span>Scroll</span>
            <span className="scroll-line" aria-hidden="true" />
          </a>
        </section>

        <section id="work" className="section section-dark">
          <div className="section-inner">
            <Reveal className="section-head">
              <p className="eyebrow">Selected Work</p>
              <h2 className="section-title">Projects that put the <em>visuals first.</em></h2>
              <p className="section-lead">Placeholders for now — replace these with your real edits, thumbnails, and creative work. Real work should be the main attraction.</p>
            </Reveal>
            <ProjectsGrid />
            <p className="projects-note">No fake clients, stats, or testimonials — only real work will be shown here.</p>
          </div>
        </section>

        <section id="services" className="section">
          <div className="section-inner">
            <Reveal className="section-head">
              <p className="eyebrow">Services</p>
              <h2 className="section-title">Creative services built for <em>attention.</em></h2>
              <p className="section-lead">From raw footage to a finished visual — edits, thumbnails, and content made to stand out.</p>
            </Reveal>
            <div className="services-grid">
              {SERVICES.map((s, i) => (
                <Reveal key={s.title} delay={i * 0.1}>
                  <ServiceCard service={s} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="about" className="section section-dark">
          <div className="section-inner about-grid">
            <Reveal>
              <p className="eyebrow">About</p>
              <h2 className="section-title">Creative by instinct. <em>Technical by choice.</em></h2>
            </Reveal>
            <Reveal delay={0.1} className="about-copy">
              <p>I&apos;m Aditya Khawase, a passionate digital creative interested in video editing, graphic design, gaming content, and technology.</p>
              <p>I enjoy turning raw footage into polished videos, creating visually compelling thumbnails, and experimenting with new creative workflows.</p>
              <p>My interests extend beyond editing into AI-powered media production, automation, and digital development. I&apos;m constantly learning, experimenting, and improving my creative skills to deliver better visual experiences.</p>
              <p className="about-quote">&ldquo;I don&apos;t just edit videos. I create experiences, tell stories, and turn ideas into visuals that capture attention.&rdquo;</p>
            </Reveal>
          </div>
        </section>

        <section id="tools" className="section">
          <div className="section-inner">
            <Reveal className="section-head">
              <p className="eyebrow">Software &amp; Toolkit</p>
              <h2 className="section-title">The tools behind the <em>work.</em></h2>
              <p className="section-lead">A practical, honest toolkit — used where it fits the project, not just listed for show.</p>
            </Reveal>
            <div className="tools-grid">
              {TOOLS.map((g, i) => (
                <Reveal key={g.group} delay={i * 0.1}>
                  <div className="tool-group">
                    <h3 className="tool-group-title">{g.group}</h3>
                    <ul className="tool-list">
                      {g.items.map((item) => <li key={item} className="tool-item">{item}</li>)}
                    </ul>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="process" className="section section-dark">
          <div className="section-inner">
            <Reveal className="section-head">
              <p className="eyebrow">Creative Workflow</p>
              <h2 className="section-title">A simple process. <em>A polished result.</em></h2>
            </Reveal>
            <div className="workflow-grid">
              {WORKFLOW.map((step, i) => (
                <Reveal key={step.n} delay={i * 0.1}>
                  <div className="workflow-step">
                    <span className="workflow-n">{step.n}</span>
                    <h3 className="workflow-title">{step.title}</h3>
                    <p className="workflow-desc">{step.desc}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="section">
          <div className="section-inner why-grid">
            <Reveal>
              <p className="eyebrow">Why Work With Me</p>
              <h2 className="section-title">Built for creators who care about <em>quality.</em></h2>
              <p className="section-lead">I bring creative taste, technical skill, and a real understanding of what makes gaming and YouTube content work.</p>
            </Reveal>
            <ul className="why-list">
              {WHY.map((w, i) => (
                <Reveal key={w} delay={i * 0.05} y={12}>
                  <li className="why-item"><span className="why-check" aria-hidden="true" />{w}</li>
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        <section id="contact" className="section section-contact">
          <div className="section-inner contact-grid">
            <Reveal>
              <p className="eyebrow">Contact</p>
              <h2 className="section-title">Let&apos;s create something <em>worth watching.</em></h2>
              <p className="section-lead">Have a video, thumbnail, or creative project in mind? I&apos;m always interested in exploring new ideas and creating something impactful.</p>
              <div className="contact-actions">
                <a className="btn btn-primary" href={`mailto:${CONTACT.email}`}>Hire Me <IconArrow /></a>
                <a className="btn btn-secondary" href={`mailto:${CONTACT.email}`}>Email Me</a>
              </div>
              <div className="social-list">
                <a className="social-link" href={`mailto:${CONTACT.email}`}><IconMail /><span>{CONTACT.email}</span></a>
                <a className="social-link" href={CONTACT.instagram} target="_blank" rel="noreferrer noopener"><IconInstagram /><span>{CONTACT.instagramHandle}</span></a>
                <a className="social-link" href={CONTACT.youtube} target="_blank" rel="noreferrer noopener"><IconYouTube /><span>{CONTACT.youtubeHandle}</span></a>
                <a className="social-link" href={CONTACT.github} target="_blank" rel="noreferrer noopener"><IconGitHub /><span>{CONTACT.githubHandle}</span></a>
                <CopyDiscord />
              </div>
            </Reveal>

            <Reveal delay={0.12}>
            <form className="contact-form" action={`mailto:${CONTACT.email}`} method="post" encType="text/plain">
              <label className="field">
                <span>Name</span>
                <input name="name" type="text" autoComplete="name" placeholder="Your name" />
              </label>
              <label className="field">
                <span>Email</span>
                <input name="email" type="email" autoComplete="email" placeholder="you@example.com" />
              </label>
              <label className="field">
                <span>Service required</span>
                <select name="service" defaultValue="">
                  <option value="" disabled>Select a service</option>
                  <option>Video Editing</option>
                  <option>Thumbnail Design</option>
                  <option>Short-Form Content</option>
                  <option>Other</option>
                </select>
              </label>
              <label className="field">
                <span>Project description</span>
                <textarea name="message" rows={5} placeholder="Tell me about your project, style, and timeline..." />
              </label>
              <label className="field">
                <span>Budget <span className="muted">(optional)</span></span>
                <input name="budget" type="text" placeholder="Your budget range" />
              </label>
              <button type="submit" className="btn btn-primary btn-submit">Send Inquiry <IconArrow /></button>
              <p className="form-note">This form opens your email app (mailto). For a fully automated submission, connect a form backend later.</p>
            </form>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="footer-inner">
          <div>
            <p className="footer-brand">{CONTACT.name}</p>
            <p className="footer-tag">Video editing, thumbnail design, and creative digital production.</p>
          </div>
          <div className="footer-links">
            <a href={CONTACT.instagram} target="_blank" rel="noreferrer noopener">Instagram</a>
            <a href={CONTACT.youtube} target="_blank" rel="noreferrer noopener">YouTube</a>
            <a href={CONTACT.github} target="_blank" rel="noreferrer noopener">GitHub</a>
            <a href={`mailto:${CONTACT.email}`}>Email</a>
          </div>
        </div>
        <p className="footer-copy">© {new Date().getFullYear()} {CONTACT.name}. Crafted with care.</p>
      </footer>
    </div>
    </MotionConfig>
  );
}
