import { Component } from '@angular/core';

@Component({
  selector: 'app-publisher-front-list',
  standalone: true,
  template: `
<section class="min-w-0 bg-[#f5f0e4] text-[#332e27] p-6 sm:p-10 grid gap-3 sm:grid-cols-[2fr_1fr]" ><div class="grid items-center gap-4 rounded-xl bg-[#e9bd9a] p-5 sm:row-span-2 sm:grid-cols-[1fr_2fr]" ><div class="border-l-4 border-black/30 bg-[#692f34] p-4 font-serif text-3xl italic text-white" >Still<br>Water</div><div class="" ><p class="font-mono text-xs uppercase tracking-[.14em]" >Forthcoming</p><h2 class="my-2 font-serif text-3xl" >Still Water</h2><p class="mt-3 max-w-prose text-sm leading-relaxed" >An essay collection by Lena Park.</p></div></div><div class="min-w-0 rounded-xl p-5 bg-[#e8ddc5]" ><h2 class="font-semibold text-2xl tracking-tight" >May 14</h2><p class="mt-3 max-w-prose text-sm leading-relaxed" >Publication day</p></div><div class="min-w-0 rounded-xl p-5 bg-[#d7d8c6]" ><h2 class="font-semibold text-2xl tracking-tight" >Rights desk</h2><p class="mt-3 max-w-prose text-sm leading-relaxed" >World English</p></div></section>
  `,
})
export class PublisherFrontListComponent {
}
