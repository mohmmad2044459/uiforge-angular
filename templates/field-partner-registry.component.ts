import { Component } from '@angular/core';

@Component({
  selector: 'app-field-partner-registry',
  standalone: true,
  template: `
<section class="bg-[#e1e9db] px-6 py-8 text-[#263b2a] sm:px-10"><div class="grid gap-6 sm:grid-cols-[2fr_3fr]"><div class=""><p class="font-mono text-xs uppercase tracking-[.15em]">Our suppliers</p><h2 class="mt-3 font-serif text-5xl tracking-tight">Made nearby.</h2></div><div class=""><div class="flex flex-wrap items-baseline justify-between gap-2 border-t border-current/30 py-3"><strong class="font-medium">Kiln & Ash</strong><span class="font-mono text-xs">Ceramics / Porto</span></div><div class="flex flex-wrap items-baseline justify-between gap-2 border-t border-current/30 py-3"><strong class="font-medium">Threadline</strong><span class="font-mono text-xs">Textiles / Braga</span></div><div class="flex flex-wrap items-baseline justify-between gap-2 border-t border-current/30 py-3"><strong class="font-medium">Bench No. 6</strong><span class="font-mono text-xs">Oak / Aveiro</span></div></div></div></section>
  `,
})
export class FieldPartnerRegistryComponent {
}
