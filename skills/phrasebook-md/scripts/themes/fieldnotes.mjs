// Field notes: kraft cover, ruled cream pages, slab serif and a handwritten pronunciation line.

const KRAFT = '#c9a977';
const PAGE = '#f4ecd6';
const INK = '#2b2a24';
const GREEN = '#2f6a4d';

export default {
  id: 'fieldnotes',
  label: 'Field notes',
  mood: 'Kraft cover, ruled cream pages, slab serif and a handwritten pronunciation line.',
  fonts: ['Zilla+Slab:wght@500;600;700', 'Karla:wght@400;500;700', 'Caveat:wght@500;700'],
  css: `
.theme-fieldnotes{--paper:${PAGE};--ink:${INK};--accent:${GREEN};--muted:#6b6657;--rule:#cfd8c9;--tint:#e9e2c8;--display:"Zilla Slab","Noto Serif",Georgia,serif;--body:"Karla","Noto Sans",system-ui,sans-serif;--tx:"Zilla Slab";
  background-image:repeating-linear-gradient(0deg,transparent 0 6.2mm,rgba(70,120,160,.22) 6.2mm 6.4mm)}
.theme-fieldnotes .pg-head,.theme-fieldnotes .pg-foot,.theme-fieldnotes .toc li,.theme-fieldnotes .ph,.theme-fieldnotes .sh-head,.theme-fieldnotes .sh-set-name,.theme-fieldnotes .sh-foot,.theme-fieldnotes .fc-top,.theme-fieldnotes .fc-body,.theme-fieldnotes .fc-side,.theme-fieldnotes .bk-title,.theme-fieldnotes .bk-note,.theme-fieldnotes .bk-foot,.theme-fieldnotes .bk-made{background-color:var(--paper)}
.theme-fieldnotes .pg-title{font-weight:700}
.theme-fieldnotes .pg-head .ico{border-radius:.3em;border-style:dashed}
.theme-fieldnotes .ph{border-bottom-style:dashed}
.theme-fieldnotes .ph-say{font-family:var(--body)}
.theme-fieldnotes .ph-sound{font-family:"Caveat","Bradley Hand",cursive;font-style:normal;font-weight:700;font-size:1.25em;line-height:1;color:${GREEN}}
.theme-fieldnotes .folio{font-family:var(--display)}
.theme-fieldnotes.pg-cover{background:${KRAFT};background-image:radial-gradient(circle at 25% 20%,rgba(255,255,255,.3),transparent 60%),repeating-linear-gradient(88deg,rgba(90,60,20,.06) 0 .4mm,transparent .4mm 1.3mm);padding:calc(var(--k)*16mm) calc(var(--k)*10mm) 0 calc(var(--k)*15mm);color:${INK}}
.theme-fieldnotes.pg-cover::before{content:"";position:absolute;top:0;bottom:0;left:0;width:calc(var(--k)*7mm);background:#1f1d19;box-shadow:inset -.6mm 0 0 rgba(255,255,255,.12)}
.theme-fieldnotes .cv-top{background:${PAGE};border:.3mm solid ${INK};padding:calc(var(--k)*8mm) calc(var(--k)*6mm);box-shadow:.8mm .8mm 0 rgba(0,0,0,.16);flex:0 0 auto;max-height:calc(var(--k)*70mm)}
.theme-fieldnotes .cv-title{order:1;font-size:2.75em;line-height:1;font-weight:700;border-bottom:.5mm solid ${INK};padding-bottom:.25em}
.theme-fieldnotes .cv-eyebrow{order:0;font-size:.8em;letter-spacing:.3em;text-transform:uppercase;font-weight:700;color:${GREEN};margin-bottom:.8em}
.theme-fieldnotes .cv-sub{order:2;margin-top:.7em;font-family:"Caveat","Bradley Hand",cursive;font-size:1.7em;line-height:1;color:${GREEN}}
.theme-fieldnotes .cv-art{position:absolute;right:calc(var(--k)*8mm);bottom:calc(var(--k)*16mm);width:calc(var(--k)*28mm);color:#7a2f20;transform:rotate(-14deg);opacity:.85;mix-blend-mode:multiply}
.theme-fieldnotes .cv-stamp{display:block;width:100%}
.theme-fieldnotes .cv-langs{margin-top:calc(var(--k)*8mm);align-self:flex-start;font-family:"Caveat","Bradley Hand",cursive;font-size:1.9em;font-weight:700;line-height:1;color:${INK}}
.theme-fieldnotes .cv-langs i{font-style:normal;color:#7a2f20}
.theme-fieldnotes .cv-band{height:calc(var(--k)*14mm);margin-left:calc(var(--k)*-8mm)}
.theme-fieldnotes.pg-back{justify-content:flex-start;padding-top:calc(var(--k)*24mm);gap:calc(var(--k)*9mm)}
.theme-fieldnotes .bk-title{font-family:var(--display);font-weight:700;font-size:1.8em;line-height:1.1}
.theme-fieldnotes .bk-note{margin-top:.8em;color:var(--muted)}
.theme-fieldnotes .bk-foot{margin-top:1.2em;font-family:"Caveat","Bradley Hand",cursive;font-size:1.6em;line-height:1.1}
.theme-fieldnotes .bk-made{margin-top:auto;font-size:.8em;letter-spacing:.2em;text-transform:uppercase;color:var(--muted)}
.theme-fieldnotes.pg-back .cv-art{position:static;width:calc(var(--k)*22mm);color:${GREEN};transform:rotate(6deg)}
.theme-fieldnotes .sh-title,.theme-fieldnotes .sh-set-name{font-weight:700}
.theme-fieldnotes .fc-sound{font-family:"Caveat","Bradley Hand",cursive;font-style:normal;font-weight:700;font-size:1.5em}
.theme-fieldnotes.fc{background-image:repeating-linear-gradient(0deg,transparent 0 6mm,rgba(70,120,160,.2) 6mm 6.2mm)}
`,
};
