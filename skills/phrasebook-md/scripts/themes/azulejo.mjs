// Azulejo: white glazed tile and cobalt blue. A tile border, a high-contrast display serif.

const TILE = '#fbfaf5';
const COBALT = '#1d3f9b';

export default {
  id: 'azulejo',
  label: 'Azulejo',
  mood: 'Glazed white and cobalt blue with a tile border. Bright and graphic.',
  fonts: ['DM+Serif+Display', 'DM+Sans:wght@400;500;700'],
  css: `
.theme-azulejo{--paper:${TILE};--ink:#16244f;--accent:${COBALT};--muted:#5d6a8f;--rule:#d3daf0;--tint:#e8ecf8;--display:"DM Serif Display","Noto Serif",Georgia,serif;--body:"DM Sans","Noto Sans",system-ui,sans-serif;--tx:"DM Serif Display"}
.theme-azulejo .pg-title{font-weight:400;letter-spacing:.005em}
.theme-azulejo .ph-text{font-weight:400;font-size:1.65em}
.theme-azulejo .ph-sound{font-family:var(--body);font-style:normal;font-weight:500;letter-spacing:.03em}
.theme-azulejo .pg-head{border-bottom:.8mm double ${COBALT};padding-bottom:.7em}
.theme-azulejo .folio{font-family:var(--display);font-weight:400}
.theme-azulejo.pg-set,.theme-azulejo.pg-contents,.theme-azulejo.pg-notes{border-inline:calc(var(--k)*2mm) solid ${COBALT};padding-inline:calc(var(--k)*9mm)}
.theme-azulejo.pg-cover,.theme-azulejo.pg-back{background-color:${COBALT};color:#fff;--ink:#fff;--accent:#cfdaff;--muted:#cfdaff;padding:calc(var(--k)*9mm)}
.theme-azulejo.pg-cover{background-image:radial-gradient(circle at 50% 50%,transparent 0 24%,rgba(255,255,255,.14) 25% 27%,transparent 28% 100%),radial-gradient(circle at 0 0,rgba(255,255,255,.14) 0 12%,transparent 13%),radial-gradient(circle at 100% 0,rgba(255,255,255,.14) 0 12%,transparent 13%),radial-gradient(circle at 0 100%,rgba(255,255,255,.14) 0 12%,transparent 13%),radial-gradient(circle at 100% 100%,rgba(255,255,255,.14) 0 12%,transparent 13%);background-size:calc(var(--k)*20mm) calc(var(--k)*20mm)}
.theme-azulejo.pg-cover::before{content:"";position:absolute;inset:calc(var(--k)*5mm);border:.4mm solid #fff;pointer-events:none}
.theme-azulejo .cv-top{background:${TILE};color:#16244f;margin:calc(var(--k)*8mm) calc(var(--k)*3mm) 0;padding:calc(var(--k)*8mm) calc(var(--k)*6mm);flex:0 0 auto;max-height:calc(var(--k)*76mm);text-align:center;align-items:center;box-shadow:0 0 0 .8mm ${COBALT},0 0 0 1.3mm #fff}
.theme-azulejo .cv-title{order:1;font-size:3em;line-height:1.02;font-weight:400;color:${COBALT}}
.theme-azulejo .cv-eyebrow{order:0;font-size:.78em;letter-spacing:.3em;text-transform:uppercase;font-weight:700;color:#16244f;margin-bottom:1em}
.theme-azulejo .cv-sub{order:2;margin-top:.8em;color:#5d6a8f;font-size:1.05em}
.theme-azulejo .cv-art{position:absolute;left:50%;bottom:calc(var(--k)*22mm);width:calc(var(--k)*30mm);transform:translateX(-50%);color:#fff;opacity:.95}
.theme-azulejo .cv-stamp{display:block;width:100%}
.theme-azulejo .cv-langs{justify-content:center;font-weight:700;letter-spacing:.1em;text-transform:uppercase;font-size:.9em;margin-bottom:calc(var(--k)*6mm)}
.theme-azulejo .cv-langs i{font-style:normal}
.theme-azulejo .cv-band{height:0}
.theme-azulejo.pg-back{justify-content:center;gap:calc(var(--k)*8mm)}
.theme-azulejo .bk-title{font-family:var(--display);font-size:2em;line-height:1.08}
.theme-azulejo .bk-note{margin-top:.8em}
.theme-azulejo .bk-foot{margin-top:1.2em;font-style:italic}
.theme-azulejo .bk-made{font-size:.78em;letter-spacing:.2em;text-transform:uppercase}
.theme-azulejo.pg-back .cv-art{position:static;transform:none;width:calc(var(--k)*24mm)}
.theme-azulejo.pg-sheet{border:calc(var(--k)*3mm) solid ${COBALT}}
.theme-azulejo .sh-title{font-weight:400;color:${COBALT}}
.theme-azulejo .sh-set-name{font-weight:400}
.theme-azulejo .fc-say,.theme-azulejo .fc-text{font-weight:400;color:${COBALT}}
.theme-azulejo.fc{border:calc(var(--k)*2mm) solid ${COBALT}}
.theme-azulejo.fc-back{background:${COBALT};--ink:#fff;--accent:#cfdaff;--muted:#cfdaff}
.theme-azulejo.fc-back .fc-text{color:#fff}
`,
};
