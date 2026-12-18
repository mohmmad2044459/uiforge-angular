import { Component } from '@angular/core';

@Component({
  selector: 'app-glossary-letter-index',
  standalone: true,
  template: `
<section class="bg-[#e9edf0] px-5 py-14 text-slate-900 sm:px-10 sm:py-20"><div class="mx-auto max-w-4xl"><header class=" mb-8 max-w-2xl"><p class="font-mono text-xs font-bold tracking-[.2em] uppercase text-slate-500">Glossary</p><h2 class="mt-2 text-[clamp(2.2rem,5.5vw,4.2rem)] leading-none font-extrabold tracking-tighter text-slate-900">The terms you'll see.</h2></header><nav aria-label="Letters" class="mb-6 flex flex-wrap gap-2"><a (click)="jump($event)" href="#gl-A" class="grid size-11 place-items-center rounded-xl bg-white font-extrabold shadow-sm ring-1 ring-slate-200 transition hover:bg-slate-900 hover:text-white">A</a><a (click)="jump($event)" href="#gl-C" class="grid size-11 place-items-center rounded-xl bg-white font-extrabold shadow-sm ring-1 ring-slate-200 transition hover:bg-slate-900 hover:text-white">C</a><a (click)="jump($event)" href="#gl-W" class="grid size-11 place-items-center rounded-xl bg-white font-extrabold shadow-sm ring-1 ring-slate-200 transition hover:bg-slate-900 hover:text-white">W</a></nav><section id="gl-A" class="scroll-mt-6 grid gap-4 border-t border-slate-300 py-6 sm:grid-cols-[6rem_1fr]"><h3 class="font-serif text-7xl leading-none text-slate-300">A</h3><dl class="grid gap-4"><div><dt class="text-lg font-bold">Access role</dt><dd class="text-slate-600">What a person is allowed to read or change.</dd></div><div><dt class="text-lg font-bold">API key</dt><dd class="text-slate-600">A credential a connected app uses to identify itself.</dd></div></dl></section><section id="gl-C" class="scroll-mt-6 grid gap-4 border-t border-slate-300 py-6 sm:grid-cols-[6rem_1fr]"><h3 class="font-serif text-7xl leading-none text-slate-300">C</h3><dl class="grid gap-4"><div><dt class="text-lg font-bold">Collection</dt><dd class="text-slate-600">Related items grouped in one place.</dd></div><div><dt class="text-lg font-bold">Component</dt><dd class="text-slate-600">A reusable piece of an interface.</dd></div></dl></section><section id="gl-W" class="scroll-mt-6 grid gap-4 border-t border-slate-300 py-6 sm:grid-cols-[6rem_1fr]"><h3 class="font-serif text-7xl leading-none text-slate-300">W</h3><dl class="grid gap-4"><div><dt class="text-lg font-bold">Workspace</dt><dd class="text-slate-600">A shared area for a team's projects.</dd></div></dl></section></div></section>
  `,
})
export class GlossaryLetterIndexComponent {
  protected jump(event: MouseEvent): void {
    const link = event.currentTarget as HTMLAnchorElement;
    const id = link.getAttribute('href')?.slice(1);
    const target = id && link.ownerDocument.getElementById(id);
    if (!target) return;
    event.preventDefault();
    target.scrollIntoView({ block: 'nearest', inline: 'start' });
  }

}
