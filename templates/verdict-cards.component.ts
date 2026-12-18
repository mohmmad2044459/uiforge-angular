import { Component } from '@angular/core';

@Component({
  selector: 'app-verdict-cards',
  standalone: true,
  template: `
<div class="uf-verdict-cards &#64;container w-full min-w-0 bg-[#1e1b4b] text-white"><section class="mx-auto max-w-5xl p-5 &#64;2xl:p-14"><h2 class="mb-6 text-3xl font-extrabold leading-none tracking-tight &#64;2xl:mb-9 &#64;2xl:text-5xl">The short answers</h2><dl class="grid gap-4 &#64;xl:grid-cols-2 &#64;2xl:gap-5"><div class="rounded-3xl bg-white p-6 text-[#1e1b4b]"><span class="inline-block -rotate-2 rounded-full px-4 py-1 text-sm font-extrabold bg-[#d1fae5] text-[#065f46]">Yes</span><dt class="mt-4 text-xl font-bold leading-tight tracking-tight">Is there a free trial?</dt><dd class="mt-1.5 text-sm text-[#4c4a7a]">Fourteen days with every feature. No card needed.</dd></div><div class="rounded-3xl bg-white p-6 text-[#1e1b4b]"><span class="inline-block -rotate-2 rounded-full px-4 py-1 text-sm font-extrabold bg-[#e0e7ff] text-[#3730a3]">Anytime</span><dt class="mt-4 text-xl font-bold leading-tight tracking-tight">Can I cancel?</dt><dd class="mt-1.5 text-sm text-[#4c4a7a]">Cancel in one click from Billing. No calls, no forms.</dd></div><div class="rounded-3xl bg-white p-6 text-[#1e1b4b]"><span class="inline-block -rotate-2 rounded-full px-4 py-1 text-sm font-extrabold bg-[#ffe4e6] text-[#9f1239]">No</span><dt class="mt-4 text-xl font-bold leading-tight tracking-tight">Do you store my card?</dt><dd class="mt-1.5 text-sm text-[#4c4a7a]">Payments go through our processor. We never see card numbers.</dd></div><div class="rounded-3xl bg-white p-6 text-[#1e1b4b]"><span class="inline-block -rotate-2 rounded-full px-4 py-1 text-sm font-extrabold bg-[#fef3c7] text-[#92400e]">Day 15</span><dt class="mt-4 text-xl font-bold leading-tight tracking-tight">When does billing start?</dt><dd class="mt-1.5 text-sm text-[#4c4a7a]">Your first charge lands the day after your trial ends.</dd></div></dl></section></div>
  `,
})
export class VerdictCardsComponent {
}
