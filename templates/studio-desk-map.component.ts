import { Component } from '@angular/core';

@Component({
  selector: 'app-studio-desk-map',
  standalone: true,
  template: `
<section class="min-w-0 bg-[#e4e8d5] p-6 text-[#30422d]" ><p class="font-mono text-xs uppercase tracking-[.14em]" >Meet the studio</p><div class="mt-5 grid gap-3 sm:grid-cols-[2fr_1fr_1fr]" ><div class="border-l-4 border-[#7b8a61] bg-white/60 p-4" ><p class="font-mono text-xs uppercase tracking-[.14em]" >Desk 1</p><h2 class="my-4 font-serif text-2xl" >Mara Vale</h2><p class="mt-3 max-w-prose text-sm leading-relaxed" >Design director</p></div><div class="border-l-4 border-[#7b8a61] bg-white/60 p-4" ><p class="font-mono text-xs uppercase tracking-[.14em]" >Desk 2</p><h2 class="my-4 font-serif text-2xl" >Jon Reed</h2><p class="mt-3 max-w-prose text-sm leading-relaxed" >Editorial lead</p></div><div class="border-l-4 border-[#7b8a61] bg-white/60 p-4" ><p class="font-mono text-xs uppercase tracking-[.14em]" >Desk 3</p><h2 class="my-4 font-serif text-2xl" >Inez Cole</h2><p class="mt-3 max-w-prose text-sm leading-relaxed" >Studio manager</p></div></div></section>
  `,
})
export class StudioDeskMapComponent {
}
