import { Component } from '@angular/core';

@Component({
  selector: 'app-night-service-map',
  standalone: true,
  template: `
<section class="min-w-0 bg-[#1c282a] text-[#f8eed9] p-6 sm:p-10 grid gap-1 sm:grid-cols-3" ><div class="min-w-0 rounded-xl p-5 bg-[#acccba] text-black sm:col-span-3" ><h2 class="font-semibold text-2xl tracking-tight" >Night services</h2><p class="mt-3 max-w-prose text-sm leading-relaxed" >Weekend timetable · eastbound after midnight</p></div><div class="rounded-xl border border-white/20 p-4" ><p class="font-mono text-xs uppercase tracking-[.14em]" >Line A</p><h2 class="my-4 text-3xl font-mono" >00:17</h2><p class="mt-3 max-w-prose text-sm leading-relaxed" >East Quay</p></div><div class="rounded-xl border border-white/20 p-4" ><p class="font-mono text-xs uppercase tracking-[.14em]" >Line C</p><h2 class="my-4 text-3xl font-mono" >00:24</h2><p class="mt-3 max-w-prose text-sm leading-relaxed" >Market Cross</p></div><div class="rounded-xl border border-white/20 p-4" ><p class="font-mono text-xs uppercase tracking-[.14em]" >Line J</p><h2 class="my-4 text-3xl font-mono" >00:42</h2><p class="mt-3 max-w-prose text-sm leading-relaxed" >Harbour Gate</p></div></section>
  `,
})
export class NightServiceMapComponent {
}
