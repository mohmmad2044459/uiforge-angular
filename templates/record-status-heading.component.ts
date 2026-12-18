import { Component } from '@angular/core';

@Component({
  selector: 'app-record-status-heading',
  standalone: true,
  template: `
<header class="bg-[#eef3e6] px-5 py-8 text-[#27331f] sm:px-10"><div class="mx-auto max-w-5xl"><div class="flex flex-wrap items-center justify-between gap-3"><p class="font-mono text-xs font-bold tracking-widest uppercase">Planning · Case 2026-418</p><span class="inline-flex items-center gap-2 rounded-full bg-emerald-200 px-3 py-1 text-xs font-bold text-emerald-900"><i class="size-2 rounded-full bg-emerald-600"></i>Under review</span></div>
<h1 class="mt-3 font-serif text-4xl leading-none tracking-tight sm:text-5xl">Hawthorn Lane access permit</h1><p class="mt-2 text-sm text-[#27331f]/70">Planning office · Updated today</p>
<ol aria-label="Progress" class="mt-7 flex flex-col gap-4 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-black/5 sm:flex-row sm:items-center"><li class="flex flex-1 items-center gap-3"><span class="grid size-9 shrink-0 place-items-center rounded-full text-sm font-bold bg-emerald-600 text-white"><svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-5"><path stroke-linecap="round" stroke-linejoin="round" d="m4.5 12.75 6 6 9-13.5"/></svg></span><span class="text-sm font-semibold text-slate-900">Submitted</span></li><li class="flex flex-1 items-center gap-3"><span class="grid size-9 shrink-0 place-items-center rounded-full text-sm font-bold bg-white text-emerald-700 ring-4 ring-emerald-200">2</span><span class="text-sm font-semibold text-slate-900">Under review</span></li><li class="flex flex-1 items-center gap-3"><span class="grid size-9 shrink-0 place-items-center rounded-full text-sm font-bold bg-white text-slate-400 ring-1 ring-slate-300">3</span><span class="text-sm font-semibold text-slate-400">Approved</span></li></ol></div></header>
  `,
})
export class RecordStatusHeadingComponent {
}
