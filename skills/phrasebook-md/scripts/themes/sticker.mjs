// Sticker: sunny yellow, black outlines, hard offset shadows. A loud, friendly travel-sticker look.

const SUN = '#ffd23f';
const INK = '#16120a';
const CORAL = '#ff5a36';

export default {
  id: 'sticker',
  label: 'Sticker',
  mood: 'Sunny yellow, thick black outlines and hard shadows. Loud and friendly.',
  fonts: ['Bricolage+Grotesque:opsz,wght@12..96,500;12..96,700;12..96,800', 'Instrument+Sans:wght@400;500;700'],
  css: `
.theme-sticker{--paper:${SUN};--ink:${INK};--accent:#c2300f;--muted:#4a4126;--rule:rgba(22,18,10,.2);--tint:#fff0b5;--display:"Bricolage Grotesque","Noto Sans",system-ui,sans-serif;--body:"Instrument Sans","Noto Sans",system-ui,sans-serif;--tx:"Bricolage Grotesque"}
.theme-sticker .pg-title{font-weight:800;letter-spacing:-.02em}
.theme-sticker .pg-head .ico{background:#fff;border:.5mm solid ${INK};color:${INK};box-shadow:.7mm .7mm 0 ${INK}}
.theme-sticker .pg-kicker{color:${INK}}
.theme-sticker .pg-body{padding:0 .9mm .9mm 0}
.theme-sticker .ph{background:#fff;border:.5mm solid ${INK};border-radius:2.2mm;padding:.5em .8em;margin-bottom:.55em;box-shadow:.8mm .8mm 0 ${INK}}
.theme-sticker .ph:last-child{border-bottom:.5mm solid ${INK}}
.theme-sticker .ph-text{font-weight:800}
.theme-sticker .ph-sound{font-weight:700;font-style:normal}
.theme-sticker .pg-foot{color:${INK}}
.theme-sticker .toc li{border-bottom:.3mm solid ${INK}}
.theme-sticker .toc-dots{display:none}
.theme-sticker .toc-n{margin-inline-start:auto;background:${INK};color:${SUN};padding:0 .5em;border-radius:1mm}
.theme-sticker .howto{background:#fff;border:.5mm solid ${INK};border-radius:2mm;box-shadow:.8mm .8mm 0 ${INK}}
.theme-sticker.pg-cover{padding:calc(var(--k)*11mm) calc(var(--k)*9mm) calc(var(--k)*9mm);background-image:radial-gradient(rgba(22,18,10,.1) .35mm,transparent .4mm);background-size:3mm 3mm}
.theme-sticker .cv-eyebrow{order:0;display:inline-block;align-self:flex-start;background:${INK};color:${SUN};font-weight:700;letter-spacing:.2em;text-transform:uppercase;font-size:.78em;padding:.4em .8em;border-radius:5em;margin-bottom:1.1em}
.theme-sticker .cv-title{order:1;font-size:3.9em;font-weight:800;line-height:.92;letter-spacing:-.035em}
.theme-sticker .cv-sub{order:2;margin-top:.9em;font-size:1.15em;font-weight:500}
.theme-sticker .cv-art{position:absolute;right:calc(var(--k)*7mm);bottom:calc(var(--k)*30mm);width:calc(var(--k)*34mm);color:${INK};background:#fff;border-radius:50%;padding:calc(var(--k)*3mm);border:.6mm solid ${INK};box-shadow:1.1mm 1.1mm 0 ${INK};transform:rotate(10deg);z-index:3}
.theme-sticker .cv-stamp{display:block;width:100%;color:${CORAL}}
.theme-sticker .cv-langs{align-self:flex-start;background:#fff;border:.6mm solid ${INK};border-radius:3mm;padding:.5em 1em;font-weight:800;font-size:1.1em;box-shadow:1mm 1mm 0 ${INK};margin-bottom:calc(var(--k)*8mm)}
.theme-sticker .cv-langs i{font-style:normal;color:${CORAL}}
.theme-sticker .cv-band{height:0}
.theme-sticker.pg-back{justify-content:flex-start;padding-top:calc(var(--k)*22mm);gap:calc(var(--k)*9mm)}
.theme-sticker .bk-text{background:#fff;border:.6mm solid ${INK};border-radius:3mm;padding:1.1em 1.2em;box-shadow:1mm 1mm 0 ${INK}}
.theme-sticker .bk-title{font-family:var(--display);font-weight:800;font-size:1.6em;line-height:1.05}
.theme-sticker .bk-note{margin-top:.7em}
.theme-sticker .bk-foot{margin-top:1em;font-weight:700}
.theme-sticker .bk-made{margin-top:auto;font-size:.8em;letter-spacing:.2em;text-transform:uppercase}
.theme-sticker.pg-back .cv-art{position:static;width:calc(var(--k)*24mm)}
.theme-sticker .sh-head{border-bottom-width:.8mm}
.theme-sticker .sh-title{font-weight:800}
.theme-sticker .sh-set-name{color:${INK};border-bottom-color:${INK};font-weight:800}
.theme-sticker.pg-sheet .ph{box-shadow:none;border-width:.35mm;padding:.3em .6em;margin-bottom:.35em}
.theme-sticker.fc{padding:calc(var(--k)*5mm) calc(var(--k)*6mm)}
.theme-sticker .fc-say,.theme-sticker .fc-text{font-weight:800}
.theme-sticker.fc-back{background:#fff}
.theme-sticker .fc-top{color:${INK}}
`,
};
