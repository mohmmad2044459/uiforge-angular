import { Component } from '@angular/core';

@Component({
  selector: 'app-ink-type-studio',
  standalone: true,
  template: `
<section class="bg-[#f3efe6] px-5 py-6 text-[#1d1b17] sm:px-10 sm:py-10">
  <div class="flex flex-wrap justify-between gap-x-4 gap-y-1 text-xs font-semibold"><strong>Studio Kōan</strong><span>Brand &amp; motion · Amman</span><a (click)="jump($event)" href="#contact" class="underline underline-offset-4">Say hello ↗</a></div>
  <h2 class="my-8 border-y-2 border-[#1d1b17] py-4 text-[clamp(3.4rem,15vw,12.5rem)] leading-[.9] font-black tracking-tighter text-transparent transition-colors duration-300 [-webkit-text-stroke:2px_#1d1b17] hover:text-[#e4572e] sm:my-12">We make<br>brands move ✦</h2>
  <div class="grid items-center gap-4 sm:grid-cols-[1.4fr_auto] sm:gap-10">
    <p class="max-w-xl text-base sm:text-lg">An independent studio shaping identities, websites and films for ambitious companies across the region.</p>
    <a (click)="jump($event)" href="#work" class="justify-self-start rounded-full bg-[#1d1b17] px-6 py-3 text-sm font-bold text-[#f3efe6] transition hover:bg-[#e4572e]">See the work ↗</a>
  </div>
</section>
  `,
})
export class InkTypeStudioComponent {
  protected jump(event: MouseEvent): void {
    const link = event.currentTarget as HTMLAnchorElement;
    const id = link.getAttribute('href')?.slice(1);
    const target = id && link.ownerDocument.getElementById(id);
    if (!target) return;
    event.preventDefault();
    target.scrollIntoView({ block: 'nearest', inline: 'start' });
  }

}
