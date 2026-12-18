import { Component } from '@angular/core';

@Component({
  selector: 'app-vortex-arena-gaming',
  standalone: true,
  template: `
<section class="relative isolate overflow-hidden bg-[#0a0a12] px-5 py-12 text-white sm:px-10 sm:py-20">
  <div class="absolute -top-10 -right-24 -z-10 h-[140%] w-2/3 skew-x-[-12deg] bg-linear-to-br from-red-600 to-fuchsia-700 opacity-90"></div>
  <div class="absolute -top-10 right-[18%] -z-10 h-[140%] w-8 skew-x-[-12deg] bg-cyan-400"></div>
  <div class="grid items-center gap-10 lg:grid-cols-[1.2fr_.8fr]">
    <div>
      <p class="font-mono text-xs font-bold tracking-[.2em] text-cyan-300 uppercase">Season 07 · Ranked is live</p>
      <h2 class="mt-3 text-[clamp(3rem,9vw,7.5rem)] leading-[.85] font-black tracking-tighter uppercase italic">Enter the<br>arena.</h2>
      <p class="mt-5 max-w-lg text-base text-slate-300 sm:text-lg">Fast tactical combat and a ranked ladder that remembers every win.</p>
      <div class="mt-7 flex flex-wrap items-center gap-5">
        <a (click)="jump($event)" href="#play" class="-skew-x-12 bg-cyan-400 px-8 py-3 font-black text-black uppercase shadow-[0_0_30px_rgb(34_211_238/.6)] transition hover:bg-white"><span class="inline-block skew-x-12">Play free</span></a>
        <a (click)="jump($event)" href="#trailer" class="text-sm font-bold uppercase underline underline-offset-4">Watch trailer</a>
      </div>
    </div>
    <ul class="grid gap-4 rounded-xl border border-white/15 bg-black/45 p-5 backdrop-blur">
      <li><b class="text-sm font-black tracking-wider text-cyan-300 uppercase">Tactical squads</b><p class="mt-1 text-sm text-slate-300">Plan together and win rounds.</p></li>
      <li><b class="text-sm font-black tracking-wider text-fuchsia-300 uppercase">Ranked ladder</b><p class="mt-1 text-sm text-slate-300">Every match counts toward your rank.</p></li>
      <li><b class="text-sm font-black tracking-wider text-red-300 uppercase">Crafted maps</b><p class="mt-1 text-sm text-slate-300">Arenas built for big comebacks.</p></li>
    </ul>
  </div>
</section>
  `,
})
export class VortexArenaGamingComponent {
  protected jump(event: MouseEvent): void {
    const link = event.currentTarget as HTMLAnchorElement;
    const id = link.getAttribute('href')?.slice(1);
    const target = id && link.ownerDocument.getElementById(id);
    if (!target) return;
    event.preventDefault();
    target.scrollIntoView({ block: 'nearest', inline: 'start' });
  }

}
