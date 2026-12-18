import { Component } from '@angular/core';

@Component({
  selector: 'app-orbit-product-hero',
  standalone: true,
  template: `
<section class="grid items-center gap-8 overflow-hidden bg-[radial-gradient(circle_at_78%_45%,#1b3a6b,#060b18_62%)] px-5 py-12 text-sky-50 sm:px-10 sm:py-20 lg:grid-cols-[1.05fr_.95fr]">
  <div>
    <p class="font-mono text-xs font-bold tracking-[.16em] text-sky-300 uppercase">Nova Platform · Data infrastructure</p>
    <h2 class="mt-3 text-[clamp(2.3rem,6vw,5.4rem)] leading-[.96] font-extrabold tracking-tighter">Everything in<br>perfect orbit.</h2>
    <p class="mt-4 max-w-lg text-base text-slate-300 sm:text-lg">Connect every source and keep your data moving in one clean loop, so your team can focus on decisions.</p>
    <div class="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
      <a (click)="jump($event)" href="#trial" class="rounded-xl bg-linear-to-br from-sky-400 to-indigo-500 px-6 py-3 text-sm font-bold shadow-[0_10px_34px_rgb(56_189_248/.4)]">Try it free →</a>
      <a (click)="jump($event)" href="#docs" class="text-sm font-semibold underline underline-offset-4">Read the docs</a>
    </div>
  </div>
  <div aria-hidden="true" class="relative mx-auto aspect-square w-full max-w-[26rem]">
    <div class="absolute inset-[36%] animate-[pulse_4s_ease-in-out_infinite] rounded-full bg-[radial-gradient(circle_at_35%_30%,#a5f3fc,#2563eb_60%,#1e1b4b)] shadow-[0_0_70px_#38bdf8aa]"></div>
    <div class="absolute inset-[24%] animate-[spin_12s_linear_infinite] rounded-full border border-dashed border-sky-300/35"><i class="absolute -top-1.5 left-1/2 size-3 rounded-full bg-sky-300 shadow-[0_0_16px_#7dd3fc]"></i></div>
    <div class="absolute inset-[11%] animate-[spin_21s_linear_infinite_reverse] rounded-full border border-dashed border-sky-300/35"><i class="absolute -top-1.5 left-1/2 size-3 rounded-full bg-sky-300 shadow-[0_0_16px_#7dd3fc]"></i><i class="absolute -bottom-1.5 left-1/2 size-3 rounded-full bg-fuchsia-300 shadow-[0_0_16px_#f0abfc]"></i></div>
    <div class="absolute inset-0 animate-[spin_34s_linear_infinite] rounded-full border border-dashed border-sky-300/35"><i class="absolute -top-1.5 left-1/2 size-3 rounded-full bg-emerald-300 shadow-[0_0_16px_#6ee7b7]"></i></div>
  </div>
</section>
  `,
})
export class OrbitProductHeroComponent {
  protected jump(event: MouseEvent): void {
    const link = event.currentTarget as HTMLAnchorElement;
    const id = link.getAttribute('href')?.slice(1);
    const target = id && link.ownerDocument.getElementById(id);
    if (!target) return;
    event.preventDefault();
    target.scrollIntoView({ block: 'nearest', inline: 'start' });
  }

}
