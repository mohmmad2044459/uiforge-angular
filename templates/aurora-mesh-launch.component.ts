import { Component } from '@angular/core';

@Component({
  selector: 'app-aurora-mesh-launch',
  standalone: true,
  template: `
<section class="relative isolate grid min-h-[28rem] place-items-center overflow-hidden bg-[#07060f] px-5 py-16 text-center text-white sm:min-h-[40rem]">
  <i class="absolute -left-24 -top-24 -z-10 size-96 animate-[pulse_6s_ease-in-out_infinite] rounded-full bg-violet-600 opacity-70 blur-3xl"></i>
  <i class="absolute -right-20 top-10 -z-10 size-80 animate-[pulse_7s_ease-in-out_infinite] rounded-full bg-cyan-500 opacity-70 blur-3xl"></i>
  <i class="absolute -bottom-32 left-1/3 -z-10 size-80 animate-[pulse_8s_ease-in-out_infinite] rounded-full bg-pink-500 opacity-70 blur-3xl"></i>
  <div class="mx-auto max-w-4xl">
    <p class="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs backdrop-blur"><span class="size-2 rounded-full bg-teal-300 shadow-[0_0_12px_#5eead4]"></span>New · Version 2.0 is live</p>
    <h2 class="mt-5 text-balance text-[clamp(2.2rem,7vw,6rem)] leading-none font-extrabold tracking-tighter">Ship ideas at the <em class="bg-linear-to-r from-violet-300 via-cyan-300 to-pink-300 bg-clip-text not-italic text-transparent">speed of light.</em></h2>
    <p class="mx-auto mt-4 max-w-2xl text-base text-violet-100/80 sm:text-lg">One workspace for planning, building and launching, so your whole team moves in the same direction.</p>
    <div class="mt-7 flex flex-wrap justify-center gap-3">
      <a (click)="jump($event)" href="#start" class="rounded-full bg-white px-6 py-3 text-sm font-bold text-[#0b0a1a] shadow-[0_0_0_6px_rgb(255_255_255/.12),0_12px_40px_rgb(124_58_237/.6)] transition hover:-translate-y-1">Start free →</a>
      <a (click)="jump($event)" href="#demo" class="rounded-full border border-white/35 px-6 py-3 text-sm font-semibold transition hover:bg-white/10">Watch demo</a>
    </div>
  </div>
</section>
  `,
})
export class AuroraMeshLaunchComponent {
  protected jump(event: MouseEvent): void {
    const link = event.currentTarget as HTMLAnchorElement;
    const id = link.getAttribute('href')?.slice(1);
    const target = id && link.ownerDocument.getElementById(id);
    if (!target) return;
    event.preventDefault();
    target.scrollIntoView({ block: 'nearest', inline: 'start' });
  }

}
