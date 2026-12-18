import { Component } from '@angular/core';

@Component({
  selector: 'app-festival-credit-roll',
  standalone: true,
  template: `
<section class="bg-[#f1e8d6] p-5 text-[#453b2b] sm:p-9"><h2 class="border-b border-current/35 pb-4 font-serif text-4xl tracking-tight">Made in good company.</h2><ul class="mt-4 grid grid-cols-2 gap-px bg-current/20 sm:grid-cols-3"><li class="grid min-h-19 place-items-center bg-[#f1e8d6] px-3 py-3 text-center font-serif text-2xl italic">Westfold</li><li class="grid min-h-19 place-items-center bg-[#f1e8d6] px-3 py-3 text-center text-lg font-medium lowercase tracking-tight">form &amp; field</li><li class="grid min-h-19 place-items-center bg-[#f1e8d6] px-3 py-3 text-center font-mono text-sm uppercase tracking-widest">Silt Press</li><li class="grid min-h-19 place-items-center bg-[#f1e8d6] px-3 py-3 text-center font-serif text-2xl">Morrow</li><li class="grid min-h-19 place-items-center bg-[#f1e8d6] px-3 py-3 text-center text-lg font-bold tracking-[0.18em]">LINEA</li><li class="grid min-h-19 place-items-center bg-[#f1e8d6] px-3 py-3 text-center text-lg font-semibold italic">Our Bench</li></ul></section>
  `,
})
export class FestivalCreditRollComponent {
}
