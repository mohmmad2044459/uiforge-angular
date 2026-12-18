import { Component } from '@angular/core';

@Component({
  selector: 'app-letter-of-recommendation',
  standalone: true,
  template: `
<section class="min-w-0 bg-[#f5f0e4] text-[#332e27] p-6 sm:p-10 " ><div class="mx-auto max-w-2xl border-t border-current pt-5" ><p class="font-mono text-xs uppercase tracking-[.14em]" >Client correspondence</p><blockquote class="my-6 font-serif text-3xl italic" >“The indexing work gave our entire collection a second life.”</blockquote><cite class="block text-right text-sm" >Lena Moss, Archive Director</cite></div></section>
  `,
})
export class LetterOfRecommendationComponent {
}
