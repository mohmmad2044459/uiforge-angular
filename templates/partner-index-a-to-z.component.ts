import { Component } from '@angular/core';

@Component({
  selector: 'app-partner-index-a-to-z',
  standalone: true,
  template: `
<section class="min-w-0 bg-[#f5f0e4] text-[#332e27] p-6 sm:p-10 " ><h2 class="font-serif text-4xl leading-none tracking-tight sm:text-6xl" >Partner index</h2><div class="mt-6 grid gap-3 sm:grid-cols-3" ><div class="border-t pt-4" ><p class="font-mono text-xs uppercase tracking-[.14em]" >F</p><span class="font-semibold text-2xl" >Forma</span></div><div class="border-t pt-4" ><p class="font-mono text-xs uppercase tracking-[.14em]" >M</p><span class="font-serif text-2xl" >Moss Press</span></div><div class="border-t pt-4" ><p class="font-mono text-xs uppercase tracking-[.14em]" >N</p><span class="font-mono tracking-widest text-2xl" >NORTHLINE</span></div><div class="border-t pt-4" ><p class="font-mono text-xs uppercase tracking-[.14em]" >Q</p><span class="font-black tracking-tighter text-2xl" >Quarry</span></div><div class="border-t pt-4" ><p class="font-mono text-xs uppercase tracking-[.14em]" >S</p><span class="font-serif italic text-2xl" >Stitch & Loom</span></div><div class="border-t pt-4" ><p class="font-mono text-xs uppercase tracking-[.14em]" >T</p><span class="font-bold text-2xl" >Tandem</span></div></div></section>
  `,
})
export class PartnerIndexAToZComponent {
}
