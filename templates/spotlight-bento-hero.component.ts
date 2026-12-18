import { Component } from '@angular/core';

@Component({
  selector: 'app-spotlight-bento-hero',
  standalone: true,
  template: `
<section class="bg-[#0c0f14] px-5 py-10 text-slate-100 sm:px-10 sm:py-16">
  <p class="font-mono text-xs font-bold tracking-[.16em] text-green-300 uppercase">Pulse Analytics</p>
  <h2 class="mt-3 text-[clamp(2.3rem,6.6vw,5.5rem)] leading-[.95] font-extrabold tracking-tighter">Clarity for<br>every decision.</h2>
  <p class="mt-4 mb-8 max-w-2xl text-base text-slate-400 sm:text-lg">Bring all your data into one clear picture and get alerted the moment something needs attention.</p>
  <div class="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
    <article class="relative flex min-h-56 flex-col justify-end overflow-hidden rounded-3xl border border-white/10 bg-[#10261a] p-6 sm:col-span-2 lg:row-span-2">
      <span class="absolute top-1/2 left-1/2 aspect-square w-[160%] -translate-x-1/2 -translate-y-1/2 animate-[spin_7s_linear_infinite] bg-[conic-gradient(from_0deg,transparent_0_55%,#22c55e_78%,transparent)] opacity-50"></span>
      <span class="absolute inset-0.5 rounded-[1.35rem] bg-[#0f2216]"></span>
      <div class="relative"><b class="block text-3xl leading-tight font-extrabold tracking-tight text-green-300 sm:text-5xl">One view of everything.</b><p class="mt-3 max-w-md text-sm text-slate-400 sm:text-base">Every team works from the same story.</p></div>
    </article>
    <article class="rounded-3xl border border-white/10 bg-[#141922] p-6 transition hover:-translate-y-1 hover:border-green-300/50"><b class="text-xl font-extrabold tracking-tight">Live dashboards</b><p class="mt-2 text-sm text-slate-400">Charts that refresh on their own.</p></article>
    <article class="rounded-3xl border border-white/10 bg-[#141922] p-6 transition hover:-translate-y-1 hover:border-green-300/50"><b class="text-xl font-extrabold tracking-tight">Smart alerts</b><p class="mt-2 text-sm text-slate-400">A quiet nudge when something changes.</p></article>
    <article class="rounded-3xl border border-white/10 bg-[#141922] p-6 transition hover:-translate-y-1 hover:border-green-300/50 sm:col-span-2"><b class="text-xl font-extrabold tracking-tight">Secure by default</b><p class="mt-2 text-sm text-slate-400">Encrypted, audited and permission-aware.</p></article>
  </div>
</section>
  `,
})
export class SpotlightBentoHeroComponent {
}
