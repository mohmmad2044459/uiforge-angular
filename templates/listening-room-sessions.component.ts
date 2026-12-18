import { Component } from '@angular/core';

@Component({
  selector: 'app-listening-room-sessions',
  standalone: true,
  template: `
<section class="min-w-0 bg-[#f5f0e4] text-[#332e27] p-6 sm:p-10 grid gap-2 sm:grid-cols-5" ><div class="grid place-items-center rounded-xl bg-[#cac2e1] p-7 sm:col-span-2" ><div class="grid size-28 place-items-center rounded-full border-[12px] border-double border-stone-600 bg-black" ><div class="size-7 rounded-full bg-[#d0a869]" ></div></div></div><div class="rounded-xl bg-[#f2ead9] p-6 sm:col-span-3" ><p class="font-mono text-xs uppercase tracking-[.14em]" >Listening Room</p><h2 class="font-serif text-4xl leading-none tracking-tight sm:text-6xl" >Side B.</h2><p class="mt-3 max-w-prose text-sm leading-relaxed" >A guided listening session with the archive team.</p></div><div class="min-w-0 rounded-xl p-5 bg-[#d7decf] sm:col-span-3" ><h2 class="font-semibold text-2xl tracking-tight" >Thursday, 19:30</h2><p class="mt-3 max-w-prose text-sm leading-relaxed" >Room Two, ground floor.</p></div><div class="min-w-0 rounded-xl p-5 bg-[#f0cba8] sm:col-span-2" ><h2 class="font-semibold text-2xl tracking-tight" >32 seats</h2><p class="mt-3 max-w-prose text-sm leading-relaxed" >Book at the counter.</p></div></section>
  `,
})
export class ListeningRoomSessionsComponent {
}
