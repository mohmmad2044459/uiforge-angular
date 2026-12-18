import { Component } from '@angular/core';

@Component({
  selector: 'app-release-notes-timeline',
  standalone: true,
  template: `
<section class="bg-[#0c1522] px-5 py-14 text-white sm:px-10 sm:py-20"><div class="mx-auto grid max-w-5xl gap-10 lg:grid-cols-[.8fr_1.2fr]"><div><p class="font-mono text-xs font-bold tracking-[.2em] text-sky-300 uppercase">Releases and support</p><h2 class="mt-2 text-[clamp(2.4rem,5vw,4rem)] leading-none font-extrabold tracking-tighter">What changed recently?</h2><p class="mt-4 max-w-xs text-slate-400">Short notes, then the right route for your question.</p></div>
<ol class="relative grid gap-8 before:absolute before:top-2 before:bottom-2 before:left-[5px] before:w-px before:bg-white/15"><li class="relative pl-8"><span class="absolute top-1.5 left-0 size-3 rounded-full bg-sky-400 ring-4 ring-sky-400/20"></span><p class="font-mono text-[11px] tracking-widest text-sky-300 uppercase">Workspace 2.4</p><b class="mt-1 block text-lg">New import screen</b><p class="text-sm text-slate-400">CSV imports show a preview first.</p><a (click)="jump($event)" href="#more" class="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-sky-300 hover:underline">Read more <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-4"><path stroke-linecap="round" stroke-linejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3"/></svg></a></li><li class="relative pl-8"><span class="absolute top-1.5 left-0 size-3 rounded-full bg-sky-400 ring-4 ring-sky-400/20"></span><p class="font-mono text-[11px] tracking-widest text-sky-300 uppercase">Workspace 2.3</p><b class="mt-1 block text-lg">Updated sharing</b><p class="text-sm text-slate-400">Links now show the access level.</p><a (click)="jump($event)" href="#more" class="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-sky-300 hover:underline">Read more <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-4"><path stroke-linecap="round" stroke-linejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3"/></svg></a></li><li class="relative pl-8"><span class="absolute top-1.5 left-0 size-3 rounded-full bg-sky-400 ring-4 ring-sky-400/20"></span><p class="font-mono text-[11px] tracking-widest text-sky-300 uppercase">Need help?</p><b class="mt-1 block text-lg">Report a behavior</b><p class="text-sm text-slate-400">Tell us the version and what you expected.</p><a (click)="jump($event)" href="#more" class="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-sky-300 hover:underline">Read more <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-4"><path stroke-linecap="round" stroke-linejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3"/></svg></a></li></ol></div></section>
  `,
})
export class ReleaseNotesTimelineComponent {
  protected jump(event: MouseEvent): void {
    const link = event.currentTarget as HTMLAnchorElement;
    const id = link.getAttribute('href')?.slice(1);
    const target = id && link.ownerDocument.getElementById(id);
    if (!target) return;
    event.preventDefault();
    target.scrollIntoView({ block: 'nearest', inline: 'start' });
  }

}
