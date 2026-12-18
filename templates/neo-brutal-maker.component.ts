import { Component } from '@angular/core';

@Component({
  selector: 'app-neo-brutal-maker',
  standalone: true,
  template: `
<section class="bg-[#ffe14d] px-5 py-10 text-black sm:px-10 sm:py-16">
  <div class="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-2">
    <div>
      <span class="inline-block -rotate-3 border-4 border-black bg-[#ff6b9d] px-3 py-1 text-sm font-black uppercase shadow-[4px_4px_0_#000]">Open for projects</span>
      <h2 class="mt-6 text-[clamp(2.8rem,9vw,7rem)] leading-[.85] font-black tracking-tighter uppercase">Make it <span class="bg-black px-2 text-[#ffe14d]">loud.</span></h2>
      <p class="mt-5 max-w-lg text-base font-semibold sm:text-lg">Websites and brands with zero beige. Built fast, shipped bold, remembered.</p>
      <div class="mt-7 flex flex-wrap gap-4">
        <a (click)="jump($event)" href="#work" class="border-4 border-black bg-white px-5 py-3 font-black uppercase shadow-[6px_6px_0_#000] transition hover:translate-x-1 hover:translate-y-1 hover:shadow-none">See work</a>
        <a (click)="jump($event)" href="#hire" class="border-4 border-black bg-black px-5 py-3 font-black text-[#ffe14d] uppercase shadow-[6px_6px_0_#ff6b9d] transition hover:translate-x-1 hover:translate-y-1 hover:shadow-none">Hire me</a>
      </div>
    </div>
    <div class="grid grid-cols-2 gap-5">
      <div class="rotate-2 border-4 border-black bg-[#6ee7ff] p-5 shadow-[8px_8px_0_#000]"><b class="block text-3xl font-black uppercase">Brands</b><span class="text-sm font-semibold">Logos and voices people remember.</span></div>
      <div class="-rotate-2 translate-y-4 border-4 border-black bg-white p-5 shadow-[8px_8px_0_#000]"><b class="block text-3xl font-black uppercase">Websites</b><span class="text-sm font-semibold">Fast, bold pages that convert.</span></div>
      <div class="col-span-2 -rotate-1 border-4 border-black bg-[#ff6b9d] p-5 shadow-[8px_8px_0_#000]"><b class="block text-2xl font-black uppercase sm:text-3xl">“Best decision we made all year.”</b><span class="text-sm font-bold">— Happy client</span></div>
    </div>
  </div>
</section>
  `,
})
export class NeoBrutalMakerComponent {
  protected jump(event: MouseEvent): void {
    const link = event.currentTarget as HTMLAnchorElement;
    const id = link.getAttribute('href')?.slice(1);
    const target = id && link.ownerDocument.getElementById(id);
    if (!target) return;
    event.preventDefault();
    target.scrollIntoView({ block: 'nearest', inline: 'start' });
  }

}
