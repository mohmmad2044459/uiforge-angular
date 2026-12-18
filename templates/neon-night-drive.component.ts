import { Component } from '@angular/core';

@Component({
  selector: 'app-neon-night-drive',
  standalone: true,
  template: `
<section class="relative isolate grid min-h-[30rem] content-start overflow-hidden bg-linear-to-b from-[#10002b] via-[#3a0a5c] to-[#ff3d8b] text-white sm:min-h-[42rem]">
  <div class="absolute bottom-[30%] left-1/2 -z-10 aspect-square w-[min(40vw,24rem)] -translate-x-1/2 rounded-full bg-linear-to-b from-yellow-300 to-[#ff3d8b] [mask-image:linear-gradient(#000_52%,transparent_52%_58%,#000_58%_68%,transparent_68%_75%,#000_75%_83%,transparent_83%_91%,#000_91%)]"></div>
  <div class="absolute -inset-x-1/2 bottom-0 -z-10 h-[38%] origin-bottom [background:linear-gradient(#ff7ab8aa_1px,transparent_1px)_0_0/100%_40px,linear-gradient(90deg,#ff7ab8aa_1px,transparent_1px)_0_0/60px_100%] [transform:perspective(320px)_rotateX(62deg)]"></div>
  <div class="px-5 pt-10 text-center sm:pt-16">
    <p class="font-mono text-xs font-bold tracking-[.2em] text-pink-200 uppercase">Night Drive Festival · 2027</p>
    <h2 class="mt-3 text-[clamp(2.8rem,10vw,8rem)] leading-[.88] font-black tracking-tighter uppercase italic [text-shadow:0_0_24px_#ff3d8b,0_0_70px_#7c3aed]">Run the<br>neon road.</h2>
    <p class="mx-auto mt-4 max-w-xl text-base text-pink-50 sm:text-lg">Dance on the waterfront as the sun goes down. Music, food and art all night long.</p>
    <a (click)="jump($event)" href="#tickets" class="mt-5 inline-block -skew-x-6 bg-yellow-300 px-6 py-3 font-extrabold text-[#2a0a3d] shadow-[6px_6px_0_#ff3d8b] transition hover:translate-x-1 hover:translate-y-1 hover:shadow-none">Get tickets ↗</a>
  </div>
  <div class="absolute inset-x-0 bottom-0 flex flex-wrap justify-between gap-x-6 gap-y-1 bg-[#0b0220]/85 px-5 py-3 font-mono text-xs font-bold uppercase backdrop-blur sm:px-10"><span>14 Aug</span><span>Aqaba Waterfront</span><span>Live all night</span></div>
</section>
  `,
})
export class NeonNightDriveComponent {
  protected jump(event: MouseEvent): void {
    const link = event.currentTarget as HTMLAnchorElement;
    const id = link.getAttribute('href')?.slice(1);
    const target = id && link.ownerDocument.getElementById(id);
    if (!target) return;
    event.preventDefault();
    target.scrollIntoView({ block: 'nearest', inline: 'start' });
  }

}
