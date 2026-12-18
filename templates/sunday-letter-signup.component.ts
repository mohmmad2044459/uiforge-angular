import { Component } from '@angular/core';

@Component({
  selector: 'app-sunday-letter-signup',
  standalone: true,
  styles: [".uf-sunday-letter-signup {\n  container: uf-sunday-letter-signup / inline-size;\n  width: 100%;\n  min-width: 0;\n  font: 400 16px/1.5 Inter, \"Segoe UI\", sans-serif;\n}\n.uf-sunday-letter-signup, .uf-sunday-letter-signup *, .uf-sunday-letter-signup *::before, .uf-sunday-letter-signup *::after { box-sizing: border-box; }\n.uf-sunday-letter-signup :where(h1,h2,h3,p,figure,blockquote,dl,dd,ul,ol) { margin: 0; }\n.uf-sunday-letter-signup :where(ul,ol) { padding: 0; list-style: none; }\n.uf-sunday-letter-signup :where(img) { display: block; max-width: 100%; }\n.uf-sunday-letter-signup :where(a) { color: inherit; text-decoration: none; }\n.uf-sunday-letter-signup :where(button,input,select) { font: inherit; }\n.uf-sunday-letter-signup :where(button,summary) { cursor: pointer; }\n.uf-sunday-letter-signup :where(summary) { list-style: none; }\n.uf-sunday-letter-signup summary::-webkit-details-marker { display: none; }\n.uf-sunday-letter-signup :where(a,button,summary,input,select):focus-visible { outline: 2px solid currentColor; outline-offset: 4px; }\n.uf-sunday-letter-signup [hidden] { display: none !important; }\n@media (prefers-reduced-motion: reduce) {\n  .uf-sunday-letter-signup *, .uf-sunday-letter-signup *::before, .uf-sunday-letter-signup *::after { animation-duration: .01ms !important; transition-duration: .01ms !important; scroll-behavior: auto !important; }\n}\n\n.uf-sunday-letter-signup { background:#e8e7fa; color:#292552; }\n.uf-sunday-letter-signup .mail { padding:clamp(20px,5.5cqw,64px); display:grid; grid-template-columns:minmax(0,1.15fr) minmax(0,.85fr); gap:clamp(14px,5cqw,56px); align-items:center; }\n.uf-sunday-letter-signup .eyebrow { font:700 12px/1.55 ui-monospace,monospace; text-transform:uppercase; letter-spacing:.11em; color:#4a438f; }\n.uf-sunday-letter-signup h2 { font:500 clamp(35px,6.5cqw,75px)/.94 Georgia,serif; letter-spacing:-.058em; margin:13px 0; }\n.uf-sunday-letter-signup .copy > p:last-of-type { max-width:37ch; color:#4e4a6e; }\n.uf-sunday-letter-signup form { margin-top:19px; }\n.uf-sunday-letter-signup form label { display:block; font-size:12px; font-weight:750; margin-bottom:5px; }\n.uf-sunday-letter-signup form div { display:flex; gap:4px; flex-wrap:wrap; }\n.uf-sunday-letter-signup input { width:0; flex:1 1 135px; border:1px solid #8077a8; background:#faf8ff; min-height:44px; padding:7px 11px; color:inherit; border-radius:3px; }\n.uf-sunday-letter-signup button { background:#3b3276; color:#fff; border:0; padding:8px 13px; min-height:44px; border-radius:3px; font-weight:700; }\n.uf-sunday-letter-signup button:hover { background:#514591; }\n.uf-sunday-letter-signup .illustration { aspect-ratio:1.12; max-height:360px; position:relative; isolation:isolate; background:repeating-linear-gradient(135deg,#a39ace53 0 1px,transparent 1px 9px); }\n.uf-sunday-letter-signup .letter { position:absolute; width:55%; left:23%; top:8%; height:72%; background:#fdf9e9; border:1px solid #a397c1; padding:9% 8%; transform:rotate(-10deg); box-shadow:0 9px 18px #4e3f8836; }\n.uf-sunday-letter-signup .letter strong { font:700 clamp(16px,4.3cqw,44px)/.9 Georgia,serif; letter-spacing:-.05em; display:block; margin-bottom:8%; }\n.uf-sunday-letter-signup .letter i { display:block; height:1px; width:80%; background:#afa4bb; margin-bottom:8%; }\n.uf-sunday-letter-signup .envelope { position:absolute; width:72%; bottom:9%; left:14%; height:54%; background:conic-gradient(from 56deg at 50% 62%,#6154a5 0 68deg,#7b6abe 68deg 174deg,#4c408c 174deg 248deg,transparent 248deg); filter:drop-shadow(0 7px 5px #3b326555); }\n@container uf-sunday-letter-signup (max-width: 650px) { .uf-sunday-letter-signup .mail { grid-template-columns:1fr; } .uf-sunday-letter-signup .illustration { width:min(100%,330px); } }"],
  template: `
<div class="uf-sunday-letter-signup">
<section class="mail">
  <div class="copy"><p class="eyebrow">The Sunday Letter</p><h2>A good read for a quiet morning.</h2><p>One story from the desk, three worthwhile links, and a note from the editor. Every Sunday.</p>
    <form (submit)="submit($event)" action="/subscribe" method="post"><label for="uf-sunday-email">Email address</label><div><input id="uf-sunday-email" type="email" name="email" placeholder="you&#64;example.com" autocomplete="email" required><button type="submit">Subscribe <span aria-hidden="true">↗</span></button></div></form>
  </div>
  <div class="illustration" aria-hidden="true"><span class="letter"><strong>Sunday<br>Letter</strong><i></i><i></i><i></i></span><span class="envelope"></span></div>
</section>
</div>
  `,
})
export class SundayLetterSignupComponent {
  protected submit(event: Event): void {
    event.preventDefault();
    const form = event.currentTarget as HTMLFormElement;
    const message = form.querySelector<HTMLElement>('[data-form-message]');
    if (message) message.hidden = false;
  }

}
