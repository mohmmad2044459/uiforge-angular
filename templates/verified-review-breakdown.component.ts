import { Component } from '@angular/core';

@Component({
  selector: 'app-verified-review-breakdown',
  standalone: true,
  styles: [".uf-verified-review-breakdown {\n  container: uf-verified-review-breakdown / inline-size;\n  width: 100%;\n  min-width: 0;\n  font: 400 16px/1.5 Inter, \"Segoe UI\", sans-serif;\n}\n.uf-verified-review-breakdown, .uf-verified-review-breakdown *, .uf-verified-review-breakdown *::before, .uf-verified-review-breakdown *::after { box-sizing: border-box; }\n.uf-verified-review-breakdown :where(h1,h2,h3,p,figure,blockquote,dl,dd,ul,ol) { margin: 0; }\n.uf-verified-review-breakdown :where(ul,ol) { padding: 0; list-style: none; }\n.uf-verified-review-breakdown :where(img) { display: block; max-width: 100%; }\n.uf-verified-review-breakdown :where(a) { color: inherit; text-decoration: none; }\n.uf-verified-review-breakdown :where(button,input,select) { font: inherit; }\n.uf-verified-review-breakdown :where(button,summary) { cursor: pointer; }\n.uf-verified-review-breakdown :where(summary) { list-style: none; }\n.uf-verified-review-breakdown summary::-webkit-details-marker { display: none; }\n.uf-verified-review-breakdown :where(a,button,summary,input,select):focus-visible { outline: 2px solid currentColor; outline-offset: 4px; }\n.uf-verified-review-breakdown [hidden] { display: none !important; }\n@media (prefers-reduced-motion: reduce) {\n  .uf-verified-review-breakdown *, .uf-verified-review-breakdown *::before, .uf-verified-review-breakdown *::after { animation-duration: .01ms !important; transition-duration: .01ms !important; scroll-behavior: auto !important; }\n}\n\n.uf-verified-review-breakdown { background:#edf0e6; color:#243627; }\n.uf-verified-review-breakdown .review-panel { padding:clamp(15px,4.5cqw,54px); }\n.uf-verified-review-breakdown header p { color:#4b674b; text-transform:uppercase; font:700 11px/1.55 ui-monospace,monospace; letter-spacing:.08em; }\n.uf-verified-review-breakdown h2 { font:500 clamp(32px,5.8cqw,62px)/.95 Georgia,serif; letter-spacing:-.058em; margin:5px 0 15px; }\n.uf-verified-review-breakdown .body { display:grid; grid-template-columns:minmax(0,.78fr) minmax(0,1.22fr); gap:13px; }\n.uf-verified-review-breakdown .rating { background:#e0eacb; border:1px solid #a8bb9a; align-self:start; padding:clamp(12px,3cqw,27px); }\n.uf-verified-review-breakdown .rating strong { font-size:clamp(37px,7cqw,70px); line-height:.92; letter-spacing:-.085em; }\n.uf-verified-review-breakdown .rating span, .uf-verified-review-breakdown .rating p { color:#455c45; font-size:12px; }\n.uf-verified-review-breakdown dl { margin-top:11px; }\n.uf-verified-review-breakdown dl div, .uf-verified-review-breakdown dd { display:flex; gap:6px; align-items:center; }\n.uf-verified-review-breakdown dd { flex:1; } .uf-verified-review-breakdown dd span { min-width:2ch; text-align:end; }\n.uf-verified-review-breakdown dt { white-space:nowrap; font-size:12px; }\n.uf-verified-review-breakdown meter { width:100%; height:9px; accent-color:#47734e; }\n.uf-verified-review-breakdown meter::-webkit-meter-bar { background:#c4d5b8; border:0; border-radius:0; }\n.uf-verified-review-breakdown meter::-webkit-meter-optimum-value { background:#47734e; border-radius:0; }\n.uf-verified-review-breakdown .reviews { background:#fafbf5; padding:clamp(10px,2.5cqw,24px); border:1px solid #bfcab6; }\n.uf-verified-review-breakdown .filter { display:flex; align-items:center; justify-content:space-between; gap:6px; font-weight:700; font-size:13px; }\n.uf-verified-review-breakdown select { border:1px solid #82977f; background:#fff; color:#304734; border-radius:3px; min-height:34px; padding:3px; font-size:12px; }\n.uf-verified-review-breakdown article { border-top:1px solid #c4cdbd; padding-block:8px; margin-top:8px; }\n.uf-verified-review-breakdown article div { display:flex; justify-content:space-between; flex-wrap:wrap; gap:3px 8px; color:#44624a; font-size:11px; }\n.uf-verified-review-breakdown h3 { font-size:16px; line-height:1.13; margin:6px 0 3px; }\n.uf-verified-review-breakdown article p { font-size:13px; color:#435747; } .uf-verified-review-breakdown article strong { font-size:12px; }\n.uf-verified-review-breakdown .visually-hidden { position:absolute; width:1px; height:1px; padding:0; overflow:hidden; clip-path:inset(50%); white-space:nowrap; }\n@container uf-verified-review-breakdown (max-width: 560px) { .uf-verified-review-breakdown .body { grid-template-columns:1fr; } }"],
  template: `
<div class="uf-verified-review-breakdown">
<section class="review-panel"><header><p>Field notebook</p><h2>Customer reviews</h2></header>
  <div class="body"><aside class="rating"><div><strong>4.7</strong><span> out of 5</span></div><p>Based on 96 reviews</p><dl>
    @for (rating of ratings; track rating.score) {<div><dt>{{ rating.score }}★</dt><dd><meter min="0" max="96" [value]="rating.count" [attr.aria-label]="rating.score + ' star reviews'"></meter><span>{{ rating.count }}</span></dd></div>}
  </dl></aside>
  <div class="reviews"><div class="filter"><label for="uf-review-filter">Filter ratings</label><select id="uf-review-filter" (change)="filter = $any($event.target).value"><option value="all">All ratings</option><option value="5">5 stars</option><option value="4">4 stars</option><option value="3">3 stars</option></select></div>
    <p class="visually-hidden" aria-live="polite">{{ visibleReviews.length }} sample reviews</p>
    @for (review of visibleReviews; track review.name) {<article><div><span>{{ review.score }} / 5</span><span>Verified purchase</span></div><h3>{{ review.title }}</h3><p>{{ review.body }}</p><strong>{{ review.name }}</strong></article>}
  </div></div>
</section>
</div>
  `,
})
export class VerifiedReviewBreakdownComponent {
filter = 'all';
readonly ratings = [
  {score: 5, count: 76}, {score: 4, count: 15}, {score: 3, count: 3},
  {score: 2, count: 1}, {score: 1, count: 1}
];
private readonly reviews = [
  { score: 5, title: 'Finally lays flat', body: 'I write across both pages and the middle never pushes back.', name: 'Mira T.' },
  { score: 4, title: 'Good paper, small pocket', body: 'The paper handles a fountain pen well. I wish the back pocket held a little more.', name: 'Alex R.' },
  { score: 3, title: 'A little heavier than expected', body: 'Great at my desk, but I reach for the smaller notebook when travelling.', name: 'Jordan S.' }
];

get visibleReviews() {
  return this.filter === 'all' ? this.reviews : this.reviews.filter(review => String(review.score) === this.filter);
}
}
