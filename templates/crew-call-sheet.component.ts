import { Component } from '@angular/core';

@Component({
  selector: 'app-crew-call-sheet',
  standalone: true,
  template: `
<section class="min-w-0 bg-[#1c282a] text-[#f8eed9] p-6 sm:p-10 " ><p class="font-mono text-xs uppercase tracking-[.14em]" >Production / crew</p><h2 class="font-serif text-4xl leading-none tracking-tight sm:text-6xl" >Call sheet</h2><div class="flex flex-wrap items-baseline justify-between gap-3 border-t border-current/25 py-3" ><b class="font-semibold" >Mara Vale</b><span class="text-sm" >Design director</span></div><div class="flex flex-wrap items-baseline justify-between gap-3 border-t border-current/25 py-3" ><b class="font-semibold" >Jon Reed</b><span class="text-sm" >Editorial lead</span></div><div class="flex flex-wrap items-baseline justify-between gap-3 border-t border-current/25 py-3" ><b class="font-semibold" >Inez Cole</b><span class="text-sm" >Studio manager</span></div></section>
  `,
})
export class CrewCallSheetComponent {
}
