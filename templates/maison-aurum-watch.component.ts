import { Component } from '@angular/core';

@Component({
  selector: 'app-maison-aurum-watch',
  standalone: true,
  template: `
<section class="relative isolate grid items-center gap-10 overflow-hidden bg-[#0b0a08] px-5 py-12 text-[#f3e9d2] sm:px-10 sm:py-20 lg:grid-cols-2">
  <span class="absolute top-1/2 right-0 -z-10 size-[40rem] -translate-y-1/2 rounded-full bg-[#d4af37]/10 blur-3xl"></span>
  <div>
    <p class="text-xs tracking-[.35em] text-[#d4af37] uppercase">Maison Aurum · Geneva</p>
    <h2 class="mt-4 font-serif text-[clamp(2.6rem,7vw,6rem)] leading-none font-light tracking-tight">Time, <em class="bg-linear-to-r from-[#f7e7a8] via-[#d4af37] to-[#8a6d1d] bg-clip-text not-italic text-transparent">refined.</em></h2>
    <p class="mt-5 max-w-lg text-base text-[#f3e9d2]/70">Hand-finished movements and a case cut from a single block of gold.</p>
    <a (click)="jump($event)" href="#collection" class="mt-7 inline-block border border-[#d4af37] px-7 py-3 text-xs tracking-[.25em] text-[#d4af37] uppercase transition hover:bg-[#d4af37] hover:text-black">View the collection</a>
  </div>
  <div aria-hidden="true" class="relative mx-auto aspect-square w-[min(80%,26rem)] rounded-full border-[10px] border-[#d4af37]/80 bg-[radial-gradient(circle,#1a1712,#050504)] shadow-[0_0_80px_rgb(212_175_55/.25)]">
    <span class="absolute inset-3 rounded-full bg-[repeating-conic-gradient(#d4af37_0_1deg,transparent_1deg_30deg)] [mask-image:radial-gradient(circle,transparent_84%,#000_85%)]"></span>
    <span class="absolute top-[24%] left-1/2 -translate-x-1/2 text-[10px] tracking-[.4em] text-[#d4af37]">AURUM</span>
    <span class="absolute bottom-1/2 left-1/2 h-[22%] w-1 origin-bottom -translate-x-1/2 -rotate-[60deg] rounded bg-[#f3e9d2]"></span>
    <span class="absolute bottom-1/2 left-1/2 h-[34%] w-[3px] origin-bottom -translate-x-1/2 rotate-[60deg] rounded bg-[#f3e9d2]"></span>
    <span class="absolute bottom-1/2 left-1/2 h-[40%] w-px origin-bottom animate-[spin_60s_linear_infinite] bg-red-500"></span>
    <span class="absolute top-1/2 left-1/2 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#d4af37]"></span>
  </div>
</section>
  `,
})
export class MaisonAurumWatchComponent {
  protected jump(event: MouseEvent): void {
    const link = event.currentTarget as HTMLAnchorElement;
    const id = link.getAttribute('href')?.slice(1);
    const target = id && link.ownerDocument.getElementById(id);
    if (!target) return;
    event.preventDefault();
    target.scrollIntoView({ block: 'nearest', inline: 'start' });
  }

}
