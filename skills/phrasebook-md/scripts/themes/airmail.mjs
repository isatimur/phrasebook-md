// Airmail: cream paper, navy ink, red and blue air-mail stripes, a stamp. The default theme.

const PAPER = '#f5ead3';
const INK = '#13213f';
const RED = '#c0392b';
const BLUE = '#2c4f94';

export default {
  id: 'airmail',
  label: 'Airmail',
  mood: 'Cream paper, navy ink, a red stamp and air-mail stripes. Warm and old-fashioned.',
  fonts: ['Fraunces:opsz,wght@9..144,500;9..144,700;9..144,800', 'Source+Sans+3:wght@400;600;700'],
  css: `
.theme-airmail{--paper:${PAPER};--ink:${INK};--accent:${RED};--muted:#5d6577;--rule:#d8c9a8;--tint:#eddfc0;--display:"Fraunces","Noto Serif",Georgia,serif;--body:"Source Sans 3","Noto Sans",system-ui,sans-serif;--tx:"Fraunces";
  background-image:radial-gradient(circle at 18% 12%,rgba(255,255,255,.55),transparent 55%),radial-gradient(circle at 90% 95%,rgba(150,110,50,.13),transparent 60%),repeating-linear-gradient(0deg,rgba(120,90,40,.035) 0 .3mm,transparent .3mm .9mm)}
.theme-airmail .pg-title{font-weight:800;letter-spacing:-.01em}
.theme-airmail .pg-head{padding-bottom:.7em;border-bottom:.3mm solid ${INK}}
.theme-airmail .ph-text{font-weight:700}
.theme-airmail .ph-sound{font-family:var(--display);font-size:.9em}
.theme-airmail .folio{font-family:var(--display)}
.theme-airmail.pg-cover{padding:calc(var(--k)*13mm) calc(var(--k)*9mm) 0}
.theme-airmail .cv-title{font-size:3.7em;font-weight:800;line-height:.98;letter-spacing:-.012em;order:1}
.theme-airmail .cv-title::after{content:"";display:block;width:62%;height:.3em;margin-top:.4em;border-top:.12em solid ${RED};border-bottom:.05em solid ${RED};border-radius:50%/100%;transform:rotate(-1.5deg)}
.theme-airmail .cv-eyebrow{order:2;margin-top:1.6em;font-size:.9em;letter-spacing:.34em;text-transform:uppercase;color:${INK};font-weight:600;font-family:var(--display)}
.theme-airmail .cv-sub{order:3;margin-top:.7em;font-size:1.1em;color:var(--muted);font-style:italic}
.theme-airmail .cv-art{position:absolute;right:calc(var(--k)*8mm);bottom:calc(var(--k)*30mm);width:calc(var(--k)*30mm);color:${RED};transform:rotate(-12deg);opacity:.88;mix-blend-mode:multiply;z-index:3}
.theme-airmail .cv-stamp{display:block;width:100%}
.theme-airmail.pg-cover::before{content:"";position:absolute;left:0;right:0;bottom:calc(var(--k)*9mm);height:calc(var(--k)*58mm);background:repeating-linear-gradient(118deg,${BLUE} 0 .3mm,transparent .3mm 1.05mm);clip-path:polygon(0 66%,12% 50%,26% 60%,45% 12%,58% 38%,72% 26%,86% 44%,100% 38%,100% 100%,0 100%);opacity:.82}
.theme-airmail.pg-cover::after{content:"";position:absolute;left:0;right:0;bottom:calc(var(--k)*9mm);height:calc(var(--k)*20mm);background:repeating-linear-gradient(0deg,${BLUE} 0 .3mm,transparent .3mm 1.1mm);clip-path:polygon(0 70%,10% 55%,22% 68%,34% 50%,50% 64%,66% 46%,84% 62%,100% 52%,100% 100%,0 100%);opacity:.9}
.theme-airmail .cv-langs{margin-bottom:calc(var(--k)*3mm);align-self:flex-start;background:${PAPER};padding:.35em .9em;border:.25mm solid ${INK};font-size:.95em;font-weight:600;letter-spacing:.04em}
.theme-airmail .cv-langs i{font-style:normal;color:${RED}}
.theme-airmail .cv-band{height:calc(var(--k)*9mm);margin:0 calc(var(--k)*-9mm);background:repeating-linear-gradient(135deg,${RED} 0 4.2mm,#fff 4.2mm 8.4mm,${BLUE} 8.4mm 12.6mm,#fff 12.6mm 16.8mm)}
.theme-airmail.pg-back{padding-top:calc(var(--k)*22mm);justify-content:flex-start;gap:calc(var(--k)*10mm)}
.theme-airmail .bk-title{font-family:var(--display);font-weight:800;font-size:1.9em;line-height:1.1}
.theme-airmail .bk-note{margin-top:.8em;color:var(--muted)}
.theme-airmail .bk-foot{margin-top:1.4em;font-style:italic}
.theme-airmail .bk-made{margin-top:auto;font-size:.8em;letter-spacing:.2em;text-transform:uppercase;color:var(--muted)}
.theme-airmail.pg-back .cv-art{position:static;width:calc(var(--k)*26mm);transform:rotate(8deg)}
.theme-airmail .sh-title,.theme-airmail .sh-set-name{font-weight:800}
.theme-airmail .fc-say{font-weight:700}
.theme-airmail.fc{border-top:calc(var(--k)*3mm) solid transparent;border-image:repeating-linear-gradient(135deg,${RED} 0 3mm,#fff 3mm 6mm,${BLUE} 6mm 9mm,#fff 9mm 12mm) 12}
`,
};
