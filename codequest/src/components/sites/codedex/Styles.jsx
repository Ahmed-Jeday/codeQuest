import React from "react";

export default function Styles() {
  return (
    <style>{`
@import url("https://fonts.googleapis.com/css2?family=Mulish:wght@400;600;700&family=Pixelify+Sans:wght@400;600;700&display=swap");

:root {
  --bg: #030617;
  --panel: #0b1022;
  --bubble: #1e293b;
  --ink: #f8fafc;
  --muted: #cbd5e1;
  --line: #334155;
  --border: #334155;
  --blue: #14adff;
  --yellow: #facc15;
  --pixel: "Pixelify Sans", "Courier New", monospace;
  --sans: "Mulish", system-ui, sans-serif;
}
* { box-sizing: border-box; }
body { margin: 0; background: var(--bg); color: var(--ink); font-family: var(--sans); }
.page { min-height: 100vh; background: var(--bg); }

/* ---------- Bannière ---------- */
.sale-banner { position: relative; overflow: hidden; display: flex; justify-content: center; align-items: center; min-height: 43px; padding: 6px 44px;
  background: radial-gradient(ellipse at 50% 0, #32205c, #120c2c 55%, #070519); border-bottom: 1px solid #5b4b73; }
.sale-banner .sky { position: absolute; top: 0; bottom: 0; pointer-events: none; }
.sale-banner .sky-left { left: 0; right: 80%; }
.sale-banner .sky-right { left: 80%; right: 0; }
.sale-banner .flake { position: absolute; top: -10px; animation: snow linear infinite; }
@keyframes snow {
  0% { transform: translateY(-10px); opacity: 0; }
  15% { opacity: .8; }
  100% { transform: translateY(60px) rotate(180deg); opacity: 0; }
}
.sale-banner .inner, .sale-banner .message, .sale-banner .actions { display: flex; align-items: center; justify-content: center; flex-wrap: wrap; gap: 10px; }
.sale-banner .inner { position: relative; z-index: 1; column-gap: 16px; }
.sale-banner .eyebrow { display: inline-flex; align-items: center; gap: 6px; font: 600 12px var(--pixel); letter-spacing: 1.5px; text-transform: uppercase; }
.sale-banner .dot { width: 3px; height: 3px; background: #64748b; }
.sale-banner .headline { margin: 0; font-size: 13px; color: #e2e8f0; }
.sale-banner .headline strong { font: 700 16px var(--pixel); color: var(--yellow); margin-right: 2px; }
.sale-banner .use-code { font-size: 12px; color: #a5a0c8; }
.sale-banner .code { display: inline-flex; align-items: center; gap: 8px; padding: 4px 9px; background: #070519; color: #fff; border: 1px dashed #64748b; font: 700 12px var(--pixel); letter-spacing: 1px; }
.sale-banner .code-icon { display: inline-flex; color: #c4b5fd; }
.sale-banner .code-icon svg { width: 13px; height: 13px; }
.sale-banner .cta { text-decoration: none; }
.sale-banner .cta-face { display: inline-flex; align-items: center; gap: 6px; padding: 4px 10px; border-radius: 3px; background: #c4b5fd; color: #1e1b4b; box-shadow: 0 2px 0 #8b5cf6; font: 600 12px var(--pixel); }
.sale-banner .close { position: absolute; z-index: 2; right: 18px; top: 50%; transform: translateY(-50%); display: flex; background: none; border: 0; cursor: pointer; }
.sale-banner .close svg { width: 16px; height: 16px; }

/* ---------- Header ---------- */
.global-header { position: sticky; top: 0; z-index: 50; background: var(--bg); border-bottom: 1px solid var(--line); }
.inner-header-container { max-width: 1400px; height: 51px; margin: 0 auto; padding: 0 20px; display: flex; align-items: center; gap: 16px; }
.logo { margin: 0; }
.global-logo { display: flex; align-items: center; gap: 10px; color: #fff; text-decoration: none; font: 700 21px var(--pixel); }
.logo-image { width: 17px; height: 20px; }
.header-right { flex: 1; display: flex; align-items: center; justify-content: space-between; }
.nav-container-links, .nav-user-actions { display: flex; align-items: center; gap: 10px; }
.nav-container-links a { text-decoration: none; }
.nav-container-links button, .icon-container { display: inline-flex; align-items: center; gap: 4px; padding: 6px 8px; background: none; border: 0; color: #e2e8f0; font: 700 13px var(--sans); cursor: pointer; }
.nav-container-links button:hover, .icon-container:hover { color: var(--blue); }
.nav-container-links svg { width: 16px; height: 16px; }
.nav-container-links svg path, .icon-container svg { fill: #94a3b8; }
.icon-container svg { width: 18px; height: 18px; }
.user-profile-image { display: block; width: 33px; height: 33px; margin: 0 14px 0 6px; border-radius: 50%; border: 2px solid var(--line); background: #be185d; object-fit: cover; font-size: 0; }
.btn-join { padding: 7px 13px; border: 0; border-radius: 4px; background: var(--yellow); color: #1c1917; box-shadow: 0 3px 0 #a16207; font: 600 13px var(--pixel); cursor: pointer; }
.nes-pointer { cursor: pointer; }
button.nes-pointer:active { transform: translateY(2px); }

/* Titre absent de la capture (gardé pour les lecteurs d'écran) */
.main h1 { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }

/* ---------- Grille : contenu + carte profil ---------- */
.dashboard { width: min(1152px, calc(100% - 48px)); max-width: none; margin: 0 auto; padding: 48px 0 60px; display: grid; grid-template-columns: minmax(0, 1fr) 320px; column-gap: 64px; align-items: start; }
.main-col, .sidebar { display: flex; flex-direction: column; gap: 32px; min-width: 0; }
.computer-message, .community, .projects { min-width: 0; }
.computer-message { display: flex; align-items: center; gap: 30px; padding-left: 10px; }
.dashboard .user-card { width: 100%; padding: 22px 20px 18px; border: 1px solid var(--line); border-radius: 6px; background: var(--bg); font-family: var(--sans); }

.computer-image img { display: block; width: 62px; }
.message-bubble { position: relative; flex: 1; padding: 13px; background: var(--bubble); border: 2px solid #475569; border-radius: 6px; }
.triangle-arrow { position: absolute; left: -18px; top: calc(50% - 6px); transform: rotate(-90deg); }
.triangle-arrow path:first-of-type { fill: var(--bubble); }
.typewriter { margin: 0; font: 400 15px/1.4 var(--pixel); color: #f1f5f9; }

/* ---------- Carte profil ---------- */
.user-card .user-meta { gap: 16px; margin-bottom: 20px; }
.user-card .username { font-size: 15px; }
.user-card .level, .user-card .edit-link { font-size: 12px; }
.user-card .user-avatar { width: 34px; height: 40px; }
.user-card .stats { gap: 16px; margin-bottom: 20px; }
.user-card .stat-item { gap: 10px; }
.user-card .svg-container, .user-card .svg-container svg, .user-card .svg-container img { width: 24px; height: 24px; }
.user-card .copy .num { font: 700 13px var(--pixel); }
.user-card .copy .text { font-size: 12px; }
.user-card .view-profile-btn { padding: 7px; border: 2px solid #475569; border-radius: 4px; background: var(--bg); box-shadow: 0 3px 0 #334155; font: 600 14px var(--pixel); }

.btn-primary { padding: 9px 18px; border: 0; border-radius: 4px; background: var(--blue); color: #fff; box-shadow: 0 3px 0 #0369a1; font: 600 15px var(--pixel); }

/* ---------- Communauté ---------- */
.label-wrapper, .title-row { display: flex; justify-content: space-between; align-items: center; gap: 12px; margin-bottom: 14px; }
.label-wrapper label, .title-row > p { margin: 0; font: 400 21px var(--pixel); }
.label-wrapper a, .title-row a { color: var(--blue); text-decoration: none; font-size: 13px; font-weight: 700; }
.all { margin: 0; }
.post-carousel { position: relative; }
.post-viewport { overflow: hidden; padding: 4px 0 8px; }
.post-track { display: flex; gap: 16px; transform: translateX(-256px); }
.post-link { flex: 0 0 300px; color: inherit; text-decoration: none; }
.post-card { height: 100%; display: flex; flex-direction: column; background: var(--panel); border: 1px solid var(--line); border-radius: 6px; overflow: hidden; }
.post-header { display: flex; align-items: center; gap: 16px; padding: 14px 14px 0; }
.post-images { position: relative; display: flex; }
.post-images .author { width: 34px; height: 34px; object-fit: cover; }
.post-images .channel { position: absolute; width: 20px; height: 20px; right: -7px; bottom: -5px; }
.author-name { display: flex; gap: 5px; margin: 0; font-size: 13px; font-weight: 700; }
.author-name span:last-child, .community-name { color: #94a3b8; font-weight: 400; }
.community-name { display: inline-flex; align-items: center; gap: 5px; font-size: 12px; }
.community-name svg path { fill: #94a3b8; }
.post-title { margin: 0; padding: 12px 14px; font-size: 14px; font-weight: 700; }
.post-media img { display: block; width: 100%; height: 150px; object-fit: cover; }
.post-body p { margin: 0; padding: 12px 14px 0; font-size: 13px; color: var(--muted); }
.post-footer { display: flex; gap: 8px; margin-top: auto; padding: 14px; }
.post-action { display: inline-flex; align-items: center; gap: 6px; padding: 5px 9px; background: transparent; border: 1px solid var(--line); border-radius: 4px; color: var(--muted); }
.post-icon { width: 16px; height: 16px; }
.button-num { margin: 0; font-size: 12px; }
.carousel-arrow { position: absolute; top: 50%; z-index: 3; width: 32px; height: 36px; transform: translateY(-50%); background: var(--panel); color: #fff; border: 2px solid #475569; border-radius: 4px; font-size: 22px; }
.carousel-arrow.prev { left: 4px; }
.carousel-arrow.next { right: 4px; }

/* ---------- Projets ---------- */
.project-card-container { display: grid; grid-template-columns: repeat(auto-fill, minmax(240px, 1fr)); gap: 16px; }
.project-link { color: inherit; text-decoration: none; }
.project-card { height: 100%; overflow: hidden; background: var(--panel); border: 1px solid var(--line); border-radius: 6px; }
.project-image img { display: block; width: 100%; aspect-ratio: 16 / 9; object-fit: cover; }
.project-content { padding: 14px; }
.project-label { margin: 0; font-size: 12px; color: #94a3b8; }
.project-title { margin: 4px 0 12px; font: 600 16px var(--pixel); }
.project-tags, .diff-tag { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
.tag { padding: 3px 8px; border-radius: 4px; font-size: 11px; font-weight: 700; }
.blue-tag { background: #0c4a6e; color: #bae6fd; }
.diff-tag { font-size: 11px; color: var(--muted); }
.diff-tag p { margin: 0; }

/* ---------- Mise en page tableau de bord ---------- */
.sale-banner { min-height: 52px; }
.inner-header-container { height: 61px; max-width: 1280px; padding: 0 64px; }
.global-logo { font-size: 26px; }
.logo-image { width: 20px; height: 24px; }
.nav-container-links button { font-size: 15px; padding: 8px 12px; }
.user-profile-image { width: 40px; height: 40px; }
.btn-join { font-size: 16px; padding: 10px 17px; }
.computer-image img { width: 72px; }
.message-bubble { padding: 16px; }
.typewriter { font-size: 18px; }
.user-card .username { font-size: 18px; }
.user-card .copy .num { font-size: 16px; }
.user-card .copy .text { font-size: 14px; }
.label-wrapper label, .title-row > p { font-size: 24px; }

.section-title { margin: 0 0 20px; font: 400 26px var(--pixel); }
.course-card { min-height: 274px; padding: 30px; border: 1px solid var(--line); border-radius: 6px;
  background: linear-gradient(90deg, rgba(3,6,23,.8), rgba(3,6,23,.1)),
    url("/sites/codedex/images/courses/java-banner.webp") center / cover, var(--panel); }
.progress-row, .course-actions { display: flex; align-items: center; gap: 16px; }
.progress-row progress { width: 115px; height: 10px; accent-color: var(--blue); }
.course-label { margin: 24px 0 8px; font-size: 12px; letter-spacing: 1px; color: var(--muted); }
.course-title { margin: 0; font: 700 26px var(--pixel); }
.course-next { margin: 8px 0 24px; font-size: 15px; color: var(--muted); }
.course-actions { flex-wrap: wrap; }
.course-actions a { color: var(--muted); text-decoration: none; }
.course-actions .btn-primary { color: #fff; }

.wrapped-card { padding: 24px; text-align: center; font-size: 13px; border: 1px solid var(--line);
  border-radius: 6px; background: linear-gradient(#0b1022, #2e2466); }
.wrapped-kicker { margin: 0; font: 600 11px var(--pixel); letter-spacing: 2px; }
.wrapped-title { margin: 10px 0; font: 700 32px/1.1 var(--pixel); }
.wrapped-title span { font-size: 52px; color: #c4b5fd; }
.wrapped-btn { width: 100%; padding: 10px; border: 0; border-radius: 4px;
  background: var(--yellow); font: 600 15px var(--pixel); }

/* ---------- Responsive & accessibilité ---------- */
a:focus-visible, button:focus-visible { outline: 2px solid var(--blue); outline-offset: 2px; }
@media (max-width: 900px) {
  .nav-container-links { display: none; }
  .header-right { justify-content: flex-end; }
  .dashboard { grid-template-columns: minmax(0, 1fr); }
  .inner-header-container { padding: 0 24px; }
}
@media (max-width: 640px) {
  .inner-header-container { padding: 0 16px; }
  .logo-text, .icon-container, .triangle-arrow { display: none; }
  .computer-message { gap: 12px; padding-left: 0; }
  .dashboard { width: calc(100% - 32px); padding-top: 28px; }
  .main-col, .sidebar { gap: 24px; }
  .course-card { padding: 22px; }
  .typewriter { font-size: 15px; }
  .post-viewport { container-type: inline-size; }
  .post-link { flex-basis: 100cqw; }
  .post-track { transform: translateX(calc(-100cqw - 16px)); }
}
@media (prefers-reduced-motion: reduce) {
  .sale-banner .flake { animation: none; }
}
    `}</style>
  );
}