import { Component } from '@angular/core';

@Component({
  selector: 'app-free-vs-pro-versus',
  standalone: true,
  template: `
<section class="bg-linear-to-br from-[#eef2ff] to-[#fdf2f8] px-5 py-14 text-slate-900 sm:px-10 sm:py-20"><div class="mx-auto max-w-4xl"><header class="mx-auto text-center mb-8 max-w-2xl"><p class="font-mono text-xs font-bold tracking-[.2em] uppercase text-indigo-600">Pick a side</p><h2 class="mt-2 text-[clamp(2.2rem,5.5vw,4.4rem)] leading-none font-extrabold tracking-tighter text-slate-900">Free or Pro?</h2></header>
<div class="relative grid gap-6 md:grid-cols-2"><article class="rounded-3xl bg-white p-7 shadow-xl shadow-indigo-900/5 ring-1 ring-slate-200"><h3 class="text-xl font-bold">Free</h3><p class="mt-3 text-6xl font-extrabold tracking-tighter">$0</p><div class="my-6"><ul class="grid gap-2 text-sm text-slate-600"><li class="flex items-center gap-2"><svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" class="size-5 shrink-0 text-emerald-500"><path stroke-linecap="round" stroke-linejoin="round" d="m4.5 12.75 6 6 9-13.5"/></svg>One project</li><li class="flex items-center gap-2"><svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" class="size-5 shrink-0 text-emerald-500"><path stroke-linecap="round" stroke-linejoin="round" d="m4.5 12.75 6 6 9-13.5"/></svg>Community help</li><li class="flex items-center gap-2"><svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" class="size-5 shrink-0 text-emerald-500"><path stroke-linecap="round" stroke-linejoin="round" d="m4.5 12.75 6 6 9-13.5"/></svg>Basic exports</li></ul></div><a (click)="jump($event)" href="#free" class="block rounded-xl border border-slate-300 px-4 py-3 text-center text-sm font-bold transition hover:bg-slate-50">Start free</a></article>
<span aria-hidden="true" class="absolute top-1/2 left-1/2 z-10 hidden size-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-slate-900 text-sm font-black text-white ring-8 ring-[#f6f1fb] md:grid">VS</span>
<article class="rounded-3xl bg-linear-to-br from-indigo-600 to-fuchsia-600 p-7 text-white shadow-2xl shadow-fuchsia-600/30"><h3 class="text-xl font-bold">Pro</h3><p class="mt-3"><span class="text-6xl font-extrabold tracking-tighter">$12</span> <span class="text-white/70">/ month</span></p><div class="my-6"><ul class="grid gap-2 text-sm text-white/90"><li class="flex items-center gap-2"><svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" class="size-5 shrink-0 text-amber-300"><path stroke-linecap="round" stroke-linejoin="round" d="m4.5 12.75 6 6 9-13.5"/></svg>Unlimited projects</li><li class="flex items-center gap-2"><svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" class="size-5 shrink-0 text-amber-300"><path stroke-linecap="round" stroke-linejoin="round" d="m4.5 12.75 6 6 9-13.5"/></svg>Priority support</li><li class="flex items-center gap-2"><svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" class="size-5 shrink-0 text-amber-300"><path stroke-linecap="round" stroke-linejoin="round" d="m4.5 12.75 6 6 9-13.5"/></svg>Advanced exports</li></ul></div><a (click)="jump($event)" href="#pro" class="block rounded-xl bg-white px-4 py-3 text-center text-sm font-extrabold text-indigo-700 transition hover:bg-amber-100">Go Pro</a></article></div></div></section>
  `,
})
export class FreeVsProVersusComponent {
  protected jump(event: MouseEvent): void {
    const link = event.currentTarget as HTMLAnchorElement;
    const id = link.getAttribute('href')?.slice(1);
    const target = id && link.ownerDocument.getElementById(id);
    if (!target) return;
    event.preventDefault();
    target.scrollIntoView({ block: 'nearest', inline: 'start' });
  }

}
