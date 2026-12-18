import { Component } from '@angular/core';

@Component({
  selector: 'app-production-partners-credit-block',
  standalone: true,
  template: `
<section class="flow-root min-w-0 bg-[#2a1f31] text-[#f6e8f5]"><div class="p-5 sm:p-8"><p class="text-xs font-bold uppercase tracking-widest text-violet-200">Production partners</p><ul class="mt-3 grid grid-cols-2 divide-x divide-white/20 border-y border-white/20 py-3 sm:grid-cols-4"><li class="p-2 text-center font-serif text-2xl italic">Northlight</li><li class="p-2 text-center font-mono text-lg font-black">KILN+CO</li><li class="p-2 text-center text-xl font-black tracking-tighter">fieldwork</li><li class="p-2 text-center font-serif text-xl tracking-wider">RELAY</li></ul></div></section>
  `,
})
export class ProductionPartnersCreditBlockComponent {
}
