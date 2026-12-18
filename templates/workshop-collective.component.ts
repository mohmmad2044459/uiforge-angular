import { Component } from '@angular/core';

@Component({
  selector: 'app-workshop-collective',
  standalone: true,
  template: `
<section class="bg-orange-100 px-6 py-12 sm:px-12 sm:py-16 " ><div class="grid gap-5 md:grid-cols-[1fr_2fr]" ><div class="" ><p class="font-mono text-xs font-semibold uppercase tracking-widest" >Our people</p><h2 class="text-4xl font-semibold leading-none tracking-tight sm:text-6xl" >Around one table.</h2></div><div class="grid gap-3" ><article class="border-t border-current/30 pt-3" ><h2 class="text-xl font-bold" >Noor Vale</h2><p class="mt-2 text-sm" >Research and direction</p></article><article class="border-t border-current/30 pt-3" ><h2 class="text-xl font-bold" >Inez Matar</h2><p class="mt-2 text-sm" >Composition and production</p></article><article class="border-t border-current/30 pt-3" ><h2 class="text-xl font-bold" >Ari Solis</h2><p class="mt-2 text-sm" >Documentation and delivery</p></article></div></div></section>
  `,
})
export class WorkshopCollectiveComponent {
}
