import { Component } from '@angular/core';

@Component({
  selector: 'app-rainwork-project-tree',
  standalone: true,
  template: `
<section class="flow-root min-w-0 bg-[#1b2524] text-[#e5f2ea]"><div class="grid divide-y divide-white/20 sm:grid-cols-[16rem_1fr] sm:divide-x sm:divide-y-0"><aside class="p-4"><p class="mb-3 text-xs font-bold uppercase tracking-widest text-emerald-200">Rainwork / Projects</p><nav aria-label="Projects" class="grid gap-2 font-mono text-sm"><details open class="rounded-md bg-white/8 p-2"><summary class="cursor-pointer font-bold">Expeditions</summary><div class="mt-2 grid gap-1 border-l border-emerald-200/35 pl-2"><button type="button" class="rounded px-2 py-2 text-left hover:bg-white/10 aria-current:bg-emerald-800" [attr.aria-current]="index === 0 ? 'page' : null" (click)="index = 0">Field notes</button><button type="button" class="rounded px-2 py-2 text-left hover:bg-white/10 aria-current:bg-emerald-800" [attr.aria-current]="index === 1 ? 'page' : null" (click)="index = 1">Route library</button><button type="button" class="rounded px-2 py-2 text-left hover:bg-white/10 aria-current:bg-emerald-800" [attr.aria-current]="index === 2 ? 'page' : null" (click)="index = 2">Weather report</button></div></details><details class="rounded-md bg-white/8 p-2"><summary class="cursor-pointer font-bold">Archived</summary><div class="mt-2 pl-3 text-xs">2024 survey</div></details></nav></aside><main class="p-6"><div  [hidden]="index !== 0"><h2 class="text-2xl font-bold tracking-tight">Field notes</h2><p class="mt-3 text-sm text-emerald-100">14 reports waiting for review.</p></div><div hidden [hidden]="index !== 1"><h2 class="text-2xl font-bold tracking-tight">Route library</h2><p class="mt-3 text-sm text-emerald-100">4 published routes and 2 drafts.</p></div><div hidden [hidden]="index !== 2"><h2 class="text-2xl font-bold tracking-tight">Weather report</h2><p class="mt-3 text-sm text-emerald-100">Updated at 07:00.</p></div></main></div></section>
  `,
})
export class RainworkProjectTreeComponent {
index = 0;
}
