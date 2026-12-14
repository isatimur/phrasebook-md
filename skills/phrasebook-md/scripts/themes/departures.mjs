// Departures: an airport board. Charcoal paper, amber type, monospaced, split-flap rows.

const BG = '#14171c';
const AMBER = '#ffb81c';
const TEXT = '#f2eee2';

export default {
  id: 'departures',
  label: 'Departures board',
  mood: 'Charcoal and amber, monospaced, like an airport board. Crisp and technical.',
  fonts: ['IBM+Plex+Mono:wght@400;500;600;700', 'IBM+Plex+Sans+Condensed:wght@400;500;600'],
  css: `
.theme-departures{--paper:${BG};--ink:${TEXT};--accent:${AMBER};--muted:#97a0ad;--rule:#2d333c;--tint:#1d222a;--display:"IBM Plex Mono","Noto Sans Mono",ui-monospace,monospace;--body:"IBM Plex Sans Condensed","Noto Sans",system-ui,sans-serif;--tx:"IBM Plex Sans Condensed"}
.theme-departures .pg-title,.theme-departures .sh-title,.theme-departures .fc-say{text-transform:uppercase;letter-spacing:.04em;font-weight:700}
.theme-departures .pg-title{font-size:1.6em}
.theme-departures .pg-head{padding:.7em .8em;background:${AMBER};color:${BG};margin:0 calc(var(--k)*-8mm) 1em;padding-inline:calc(var(--k)*8mm)}
.theme-departures .pg-head .ico,.theme-departures .pg-kicker,.theme-departures .pg-title{color:${BG}}
.theme-departures .ph{padding:.5em 0;border-bottom:.2mm dashed #3a424d}
.theme-departures .ph-say{font-family:var(--display);font-size:.78em;text-transform:uppercase;letter-spacing:.06em}
.theme-departures .ph-text{font-weight:600;color:#fff}
.theme-departures .ph-sound{font-family:var(--display);font-style:normal;font-size:.8em}
.theme-departures .folio{color:${AMBER};font-family:var(--display)}
.theme-departures .toc-name{font-family:var(--display);text-transform:uppercase;letter-spacing:.04em;font-size:.9em}
.theme-departures .howto{border-left-color:${AMBER}}
.theme-departures.pg-cover{padding:calc(var(--k)*9mm) calc(var(--k)*8mm) calc(var(--k)*8mm);background-image:repeating-linear-gradient(0deg,rgba(255,255,255,.035) 0 .25mm,transparent .25mm 9mm)}
.theme-departures .cv-eyebrow{font-family:var(--display);color:${AMBER};font-size:.85em;letter-spacing:.3em;text-transform:uppercase;padding-bottom:.7em;border-bottom:.6mm solid ${AMBER}}
.theme-departures .cv-title{margin-top:calc(var(--k)*14mm);font-family:var(--display);font-size:3.2em;line-height:1;font-weight:700;text-transform:uppercase;letter-spacing:-.01em;color:#fff}
.theme-departures .cv-sub{margin-top:1em;font-family:var(--display);color:${AMBER};font-size:1em;text-transform:uppercase;letter-spacing:.08em}
.theme-departures .cv-art{position:absolute;right:calc(var(--k)*8mm);bottom:calc(var(--k)*40mm);width:calc(var(--k)*22mm);color:${AMBER};opacity:.9;transform:rotate(14deg)}
.theme-departures .cv-stamp{display:block;width:100%}
.theme-departures .cv-langs{font-family:var(--display);font-size:1.05em;font-weight:700;text-transform:uppercase;letter-spacing:.08em;padding:.7em .9em;background:#222831;border-left:1.2mm solid ${AMBER};margin-bottom:calc(var(--k)*4mm)}
.theme-departures .cv-langs i{font-style:normal;color:${AMBER}}
.theme-departures .cv-band{height:calc(var(--k)*5mm);background:repeating-linear-gradient(90deg,${AMBER} 0 4mm,transparent 4mm 5.5mm)}
.theme-departures.pg-back{justify-content:flex-start;padding-top:calc(var(--k)*24mm);gap:calc(var(--k)*8mm)}
.theme-departures .bk-title{font-family:var(--display);text-transform:uppercase;color:${AMBER};font-size:1.45em;letter-spacing:.04em;font-weight:700}
.theme-departures .bk-note{margin-top:.8em;color:var(--muted)}
.theme-departures .bk-foot{margin-top:1.2em;font-family:var(--display)}
.theme-departures .bk-made{margin-top:auto;font-family:var(--display);font-size:.72em;letter-spacing:.2em;text-transform:uppercase;color:var(--muted)}
.theme-departures.pg-back .cv-art{position:static;width:calc(var(--k)*22mm);transform:none}
.theme-departures .sh-head{border-bottom-color:${AMBER}}
.theme-departures .sh-set-name{font-family:var(--display);text-transform:uppercase;letter-spacing:.05em;font-size:1.05em}
.theme-departures .sh-foot{border-top-color:#2d333c}
.theme-departures .fc-top{font-family:var(--display)}
.theme-departures .fc-text{color:#fff}
.theme-departures.fc{border-left:calc(var(--k)*2.5mm) solid ${AMBER}}
`,
};
