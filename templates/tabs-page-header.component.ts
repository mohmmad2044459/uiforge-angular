import { Component } from '@angular/core';

@Component({
  selector: 'app-tabs-page-header',
  standalone: true,
  template: `
<header class="bg-[#0f1520] px-5 pt-8 text-white sm:px-10"><div class="mx-auto max-w-6xl"><nav aria-label="Breadcrumb" class="text-xs font-semibold text-slate-400"><a href="#" class="hover:text-white">Projects</a> <span aria-hidden="true">/</span> <span class="text-slate-200">Platform</span></nav>
<div class="mt-3 flex flex-wrap items-center justify-between gap-4"><div class="flex items-center gap-4"><h1 class="text-3xl font-extrabold tracking-tight sm:text-4xl">Settings</h1><div class="flex -space-x-2" aria-hidden="true"><i class="size-8 rounded-full border-2 border-[#0f1520] bg-linear-to-br from-sky-400 to-indigo-500"></i><i class="size-8 rounded-full border-2 border-[#0f1520] bg-linear-to-br from-pink-400 to-rose-500"></i><i class="size-8 rounded-full border-2 border-[#0f1520] bg-linear-to-br from-amber-300 to-orange-500"></i><i class="size-8 rounded-full border-2 border-[#0f1520] bg-linear-to-br from-emerald-300 to-teal-500"></i></div></div><div class="flex gap-2"><a (click)="jump($event)" href="#share" class="rounded-xl border border-white/15 px-4 py-2 text-sm font-semibold transition hover:bg-white/10">Share</a><a (click)="jump($event)" href="#save" class="rounded-xl bg-sky-400 px-4 py-2 text-sm font-extrabold text-slate-950 transition hover:bg-sky-300">Save changes</a></div></div>
<div role="tablist" aria-label="Settings sections" class="mt-6 flex gap-7 overflow-x-auto border-b border-white/10"><button type="button" role="tab" [attr.aria-selected]="tab === 0" (click)="tab = 0" class="-mb-px border-b-2 border-transparent pb-3 text-sm font-semibold whitespace-nowrap text-slate-400 transition hover:text-white aria-selected:border-sky-400 aria-selected:text-white">General</button><button type="button" role="tab" [attr.aria-selected]="tab === 1" (click)="tab = 1" class="-mb-px border-b-2 border-transparent pb-3 text-sm font-semibold whitespace-nowrap text-slate-400 transition hover:text-white aria-selected:border-sky-400 aria-selected:text-white">Team</button><button type="button" role="tab" [attr.aria-selected]="tab === 2" (click)="tab = 2" class="-mb-px border-b-2 border-transparent pb-3 text-sm font-semibold whitespace-nowrap text-slate-400 transition hover:text-white aria-selected:border-sky-400 aria-selected:text-white">Billing</button><button type="button" role="tab" [attr.aria-selected]="tab === 3" (click)="tab = 3" class="-mb-px border-b-2 border-transparent pb-3 text-sm font-semibold whitespace-nowrap text-slate-400 transition hover:text-white aria-selected:border-sky-400 aria-selected:text-white">Notifications</button></div></div></header>
  `,
})
export class TabsPageHeaderComponent {
  tab = 0;
  protected jump(event: MouseEvent): void {
    const link = event.currentTarget as HTMLAnchorElement;
    const id = link.getAttribute('href')?.slice(1);
    const target = id && link.ownerDocument.getElementById(id);
    if (!target) return;
    event.preventDefault();
    target.scrollIntoView({ block: 'nearest', inline: 'start' });
  }

}
