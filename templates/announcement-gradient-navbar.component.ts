import { Component } from '@angular/core';

@Component({
  selector: 'app-announcement-gradient-navbar',
  standalone: true,
  template: `
<header class="text-slate-900"><div class="bg-linear-to-r from-fuchsia-600 via-violet-600 to-indigo-600 px-4 py-2 text-center text-sm font-semibold text-white"><a (click)="jump($event)" href="#new" class="inline-flex items-center gap-2 hover:underline">New: the autumn release is here <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-4"><path stroke-linecap="round" stroke-linejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3"/></svg></a></div>
<div class="border-b border-slate-200 bg-white"><div class="mx-auto flex max-w-6xl items-center justify-between gap-6 px-5 py-4"><a href="#" class="flex items-center gap-2 text-lg font-extrabold tracking-tight"><b class="grid size-9 place-items-center rounded-xl bg-linear-to-br from-fuchsia-500 to-indigo-600 text-white">N</b>Nimbus</a><nav aria-label="Main" class="hidden md:block"><ul class="flex items-center gap-8 text-sm font-semibold text-slate-600"><li><a (click)="jump($event)" href="#product" class="relative py-2 after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:origin-left after:scale-x-0 after:bg-violet-600 after:transition hover:after:scale-x-100">Product</a></li><li><a (click)="jump($event)" href="#pricing" class="relative py-2 after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:origin-left after:scale-x-0 after:bg-violet-600 after:transition hover:after:scale-x-100">Pricing</a></li><li><a (click)="jump($event)" href="#customers" class="relative py-2 after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:origin-left after:scale-x-0 after:bg-violet-600 after:transition hover:after:scale-x-100">Customers</a></li><li><a (click)="jump($event)" href="#blog" class="relative py-2 after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:origin-left after:scale-x-0 after:bg-violet-600 after:transition hover:after:scale-x-100">Blog</a></li></ul></nav><div class="flex items-center gap-2"><a (click)="jump($event)" href="#signin" class="hidden rounded-xl px-4 py-2 text-sm font-bold transition hover:bg-slate-100 sm:block">Sign in</a><a (click)="jump($event)" href="#start" class="rounded-xl bg-slate-900 px-4 py-2 text-sm font-bold text-white transition hover:bg-violet-700">Get started</a></div></div></div></header>
  `,
})
export class AnnouncementGradientNavbarComponent {
  protected jump(event: MouseEvent): void {
    const link = event.currentTarget as HTMLAnchorElement;
    const id = link.getAttribute('href')?.slice(1);
    const target = id && link.ownerDocument.getElementById(id);
    if (!target) return;
    event.preventDefault();
    target.scrollIntoView({ block: 'nearest', inline: 'start' });
  }

}
