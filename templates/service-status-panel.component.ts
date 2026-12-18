import { Component } from '@angular/core';

@Component({
  selector: 'app-service-status-panel',
  standalone: true,
  template: `
<section class="bg-[#0e141c] px-5 py-14 text-white sm:px-10 sm:py-20"><div class="mx-auto grid max-w-5xl gap-6 lg:grid-cols-[1.3fr_.7fr]"><div><p class="font-mono text-xs font-bold tracking-[.2em] text-sky-300 uppercase">Support center</p><h2 class="mt-2 text-[clamp(2.4rem,5vw,4rem)] leading-none font-extrabold tracking-tighter">See what's working.</h2>
<div role="group" aria-label="Status view" class="mt-6 flex w-fit gap-1 rounded-full bg-white/10 p-1 text-sm font-bold"><button type="button" [attr.aria-pressed]="view === 0" (click)="view = 0" class="rounded-full px-5 py-2 transition aria-pressed:bg-white aria-pressed:text-slate-900">Overview</button><button type="button" [attr.aria-pressed]="view === 1" (click)="view = 1" class="rounded-full px-5 py-2 transition aria-pressed:bg-white aria-pressed:text-slate-900">Maintenance</button></div>
<div class="mt-5 rounded-3xl border border-white/10 bg-white/5 p-5"><ul [hidden]="view !== 0"><li class="flex items-center justify-between gap-3 border-t border-white/10 py-4 first:border-0"><b>Workspace</b><span class="rounded-full px-3 py-1 text-xs font-bold bg-emerald-400/15 text-emerald-300">Operational</span></li><li class="flex items-center justify-between gap-3 border-t border-white/10 py-4 first:border-0"><b>Notifications</b><span class="rounded-full px-3 py-1 text-xs font-bold bg-emerald-400/15 text-emerald-300">Operational</span></li><li class="flex items-center justify-between gap-3 border-t border-white/10 py-4 first:border-0"><b>File previews</b><span class="rounded-full px-3 py-1 text-xs font-bold bg-amber-400/15 text-amber-300">Monitoring</span></li></ul><div [hidden]="view !== 1" class="grid gap-3"><div class="rounded-2xl bg-white/5 p-4"><b>Preview cache refresh</b><p class="mt-1 text-sm text-slate-400">Runs during the weekly maintenance window.</p></div><div class="rounded-2xl bg-white/5 p-4"><b>Where are notices posted?</b><p class="mt-1 text-sm text-slate-400">Check the status page before filing a ticket.</p></div></div></div></div>
<aside class="self-end rounded-3xl bg-linear-to-br from-sky-500 to-indigo-600 p-6 shadow-2xl shadow-sky-900/30"><span class="grid size-12 place-items-center rounded-2xl bg-white/20"><svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6"><path stroke-linecap="round" stroke-linejoin="round" d="M2.25 12.76c0 1.6 1.123 2.994 2.707 3.227 1.087.16 2.185.283 3.293.369V21l4.076-4.076a1.526 1.526 0 0 1 1.037-.443 48.282 48.282 0 0 0 5.68-.494c1.584-.233 2.707-1.626 2.707-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0 0 12 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018Z"/></svg></span><h3 class="mt-4 text-xl font-extrabold">Still seeing an issue?</h3><p class="mt-2 text-sm text-white/85">Tell us the service and when you first noticed it.</p><a (click)="jump($event)" href="#support" class="mt-5 block rounded-xl bg-white px-4 py-3 text-center text-sm font-extrabold text-indigo-700 transition hover:bg-sky-100">Open a request</a></aside></div></section>
  `,
})
export class ServiceStatusPanelComponent {
  view = 0;
  protected jump(event: MouseEvent): void {
    const link = event.currentTarget as HTMLAnchorElement;
    const id = link.getAttribute('href')?.slice(1);
    const target = id && link.ownerDocument.getElementById(id);
    if (!target) return;
    event.preventDefault();
    target.scrollIntoView({ block: 'nearest', inline: 'start' });
  }

}
