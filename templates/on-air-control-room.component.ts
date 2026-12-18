import { Component } from '@angular/core';

@Component({
  selector: 'app-on-air-control-room',
  standalone: true,
  styles: [".uf-on-air-control-room {\n  container: uf-on-air-control-room / inline-size;\n  width: 100%;\n  min-width: 0;\n  font: 400 16px/1.5 Inter, \"Segoe UI\", sans-serif;\n}\n.uf-on-air-control-room, .uf-on-air-control-room *, .uf-on-air-control-room *::before, .uf-on-air-control-room *::after { box-sizing: border-box; }\n.uf-on-air-control-room :where(h1,h2,h3,p,figure,blockquote,dl,dd,ul,ol) { margin: 0; }\n.uf-on-air-control-room :where(ul,ol) { padding: 0; list-style: none; }\n.uf-on-air-control-room :where(img) { display: block; max-width: 100%; }\n.uf-on-air-control-room :where(a) { color: inherit; text-decoration: none; }\n.uf-on-air-control-room :where(button,input,select) { font: inherit; }\n.uf-on-air-control-room :where(button,summary) { cursor: pointer; }\n.uf-on-air-control-room :where(summary) { list-style: none; }\n.uf-on-air-control-room summary::-webkit-details-marker { display: none; }\n.uf-on-air-control-room :where(a,button,summary,input,select):focus-visible { outline: 2px solid currentColor; outline-offset: 4px; }\n.uf-on-air-control-room [hidden] { display: none !important; }\n@media (prefers-reduced-motion: reduce) {\n  .uf-on-air-control-room *, .uf-on-air-control-room *::before, .uf-on-air-control-room *::after { animation-duration: .01ms !important; transition-duration: .01ms !important; scroll-behavior: auto !important; }\n}\n\n.uf-on-air-control-room { background:#1c2025; color:#f6f2eb; }\n.uf-on-air-control-room .desk { padding:clamp(18px,4.5cqw,54px); }\n.uf-on-air-control-room header { display:flex; justify-content:space-between; align-items:end; gap:13px; margin-bottom:22px; }\n.uf-on-air-control-room header p, .uf-on-air-control-room article > p:first-child, .uf-on-air-control-room .monitor p { color:#c7c5c4; font:600 11px/1.5 ui-monospace,monospace; letter-spacing:.09em; text-transform:uppercase; }\n.uf-on-air-control-room h2 { font-size:clamp(27px,5cqw,54px); line-height:1; letter-spacing:-.055em; margin-top:8px; }\n.uf-on-air-control-room .on-air { display:flex; align-items:center; gap:7px; padding:5px 9px; border:1px solid #d95643; color:#ffb7a8; text-transform:uppercase; font:700 12px/1.5 ui-monospace,monospace; white-space:nowrap; }\n.uf-on-air-control-room .on-air b { width:7px; height:7px; border-radius:50%; background:#ff765f; }\n.uf-on-air-control-room .rack { display:grid; grid-template-columns:minmax(0,1.65fr) minmax(0,1fr); gap:10px; }\n.uf-on-air-control-room article { border:1px solid #454a52; background:#24292f; padding:clamp(13px,2.6cqw,28px); }\n.uf-on-air-control-room .channel { grid-row:span 2; }\n.uf-on-air-control-room .channel h3 { color:#ff917b; font-size:clamp(25px,4.3cqw,46px); letter-spacing:-.045em; line-height:1.08; margin-block:5px; }\n.uf-on-air-control-room .host, .uf-on-air-control-room .scale { color:#cfcbca; font-size:12px; }\n.uf-on-air-control-room .equalizer { height:clamp(60px,11cqw,135px); display:flex; align-items:end; gap:clamp(2px,.6cqw,6px); margin-top:18px; border-bottom:1px solid #ab6c62; background:repeating-linear-gradient(0deg,#545054 0 1px,transparent 1px 25%); overflow:hidden; }\n.uf-on-air-control-room .equalizer i { flex:1; height:var(--level); background:linear-gradient(#ff957d,#8b392d); }\n.uf-on-air-control-room .scale { display:flex; justify-content:space-between; margin-top:4px; font-family:ui-monospace,monospace; font-size:10px; }\n.uf-on-air-control-room .queue h3 { font-size:17px; margin-bottom:10px; }\n.uf-on-air-control-room .queue li { padding:7px 0; border-top:1px solid #42454c; font-size:13px; display:flex; gap:8px; }\n.uf-on-air-control-room time { color:#ffad9c; font-family:ui-monospace,monospace; }\n.uf-on-air-control-room .monitor { display:grid; grid-template-columns:1fr 1fr; gap:12px; }\n.uf-on-air-control-room .monitor strong { font-size:clamp(17px,3cqw,31px); letter-spacing:-.04em; white-space:nowrap; }\n.uf-on-air-control-room .monitor small { font-size:11px; letter-spacing:0; color:#cfcbca; }\n@container uf-on-air-control-room (max-width: 590px) { .uf-on-air-control-room .rack { grid-template-columns:1fr; } .uf-on-air-control-room .channel { grid-row:auto; } }\n.uf-on-air-control-room .level-20 { --level:20%; }\n.uf-on-air-control-room .level-29 { --level:29%; }\n.uf-on-air-control-room .level-18 { --level:18%; }\n.uf-on-air-control-room .level-52 { --level:52%; }\n.uf-on-air-control-room .level-62 { --level:62%; }\n.uf-on-air-control-room .level-41 { --level:41%; }\n.uf-on-air-control-room .level-78 { --level:78%; }\n.uf-on-air-control-room .level-94 { --level:94%; }\n.uf-on-air-control-room .level-69 { --level:69%; }\n.uf-on-air-control-room .level-50 { --level:50%; }\n.uf-on-air-control-room .level-64 { --level:64%; }\n.uf-on-air-control-room .level-83 { --level:83%; }\n.uf-on-air-control-room .level-95 { --level:95%; }\n.uf-on-air-control-room .level-73 { --level:73%; }\n.uf-on-air-control-room .level-43 { --level:43%; }\n.uf-on-air-control-room .level-35 { --level:35%; }\n.uf-on-air-control-room .level-56 { --level:56%; }\n.uf-on-air-control-room .level-66 { --level:66%; }\n.uf-on-air-control-room .level-46 { --level:46%; }\n.uf-on-air-control-room .level-93 { --level:93%; }\n.uf-on-air-control-room .level-49 { --level:49%; }\n.uf-on-air-control-room .level-59 { --level:59%; }\n.uf-on-air-control-room .level-34 { --level:34%; }\n.uf-on-air-control-room .level-21 { --level:21%; }\n.uf-on-air-control-room .level-44 { --level:44%; }\n.uf-on-air-control-room .level-30 { --level:30%; }\n.uf-on-air-control-room .level-13 { --level:13%; }"],
  template: `
<div class="uf-on-air-control-room">
<section class="desk">
  <header><div><p>Studio A · Broadcast desk</p><h2>On air control room</h2></div><span class="on-air"><b></b> On air</span></header>
  <div class="rack">
    <article class="channel"><p>Current segment</p><h3>After the Tone</h3><p class="host">With Mara Chen · 18:00–19:00</p><div class="equalizer" aria-hidden="true"><i class="level-20"></i>
<i class="level-29"></i>
<i class="level-18"></i>
<i class="level-52"></i>
<i class="level-62"></i>
<i class="level-41"></i>
<i class="level-78"></i>
<i class="level-94"></i>
<i class="level-69"></i>
<i class="level-50"></i>
<i class="level-64"></i>
<i class="level-83"></i>
<i class="level-95"></i>
<i class="level-73"></i>
<i class="level-43"></i>
<i class="level-35"></i>
<i class="level-56"></i>
<i class="level-78"></i>
<i class="level-66"></i>
<i class="level-46"></i>
<i class="level-69"></i>
<i class="level-93"></i>
<i class="level-78"></i>
<i class="level-43"></i>
<i class="level-49"></i>
<i class="level-59"></i>
<i class="level-34"></i>
<i class="level-21"></i>
<i class="level-44"></i>
<i class="level-30"></i>
<i class="level-18"></i>
<i class="level-13"></i></div><div class="scale"><span>20 Hz</span><span>1 kHz</span><span>20 kHz</span></div></article>
    <article class="queue"><h3>Up next</h3><ol><li><time>19:00</time> Night Window</li><li><time>20:30</time> Guest Selector</li><li><time>22:00</time> Station Close</li></ol></article>
    <article class="monitor"><div><p>Stream bitrate</p><strong>320 <small>kbps</small></strong></div><div><p>Monitor input</p><strong>−12 <small>dB</small></strong></div></article>
  </div>
</section>
</div>
  `,
})
export class OnAirControlRoomComponent {
}
