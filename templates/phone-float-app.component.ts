import { Component } from '@angular/core';

@Component({
  selector: 'app-phone-float-app',
  standalone: true,
  template: `
<section class="grid items-center gap-8 overflow-hidden bg-linear-to-br from-emerald-50 via-emerald-100 to-emerald-200 px-5 py-10 text-[#052e2b] sm:px-10 sm:py-16 lg:grid-cols-[1fr_.9fr]">
  <div>
    <p class="font-mono text-xs font-bold tracking-[.14em] text-emerald-700 uppercase">Wallet · Money made simple</p>
    <h2 class="mt-3 text-[clamp(2.4rem,6.2vw,5.4rem)] leading-[.98] font-extrabold tracking-tighter">Your money,<br><em class="not-italic text-emerald-600">finally calm.</em></h2>
    <p class="mt-4 max-w-lg text-base text-emerald-900/70 sm:text-lg">Track spending, split bills and save automatically, all in one simple app.</p>
    <div class="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3"><a (click)="jump($event)" href="#app" class="rounded-2xl bg-[#052e2b] px-6 py-3 text-sm font-bold text-emerald-100 shadow-xl shadow-[#052e2b]/30">Download the app ↗</a><a (click)="jump($event)" href="#how" class="text-sm font-semibold underline underline-offset-4">How it works</a></div>
  </div>
  <div aria-hidden="true" class="relative grid place-items-center py-6">
    <div class="aspect-[1/2] w-[min(60%,15rem)] rotate-6 animate-[bounce_6s_ease-in-out_infinite] rounded-[2.2rem] border-[7px] border-[#052e2b] bg-white p-3 shadow-2xl shadow-[#052e2b]/40">
      <div class="mx-auto mb-3 h-2.5 w-1/3 rounded-full bg-[#052e2b]"></div>
      <p class="text-[11px] text-emerald-900/60">Balance<b class="block text-lg font-extrabold text-[#052e2b]">JD 4,280.50</b></p>
      <div class="my-3 flex h-1/3 items-end gap-1.5"><i class="h-[40%] flex-1 rounded-md bg-emerald-400"></i><i class="h-[65%] flex-1 rounded-md bg-emerald-400"></i><i class="h-[50%] flex-1 rounded-md bg-emerald-400"></i><i class="h-[85%] flex-1 rounded-md bg-emerald-400"></i><i class="h-[60%] flex-1 rounded-md bg-emerald-400"></i><i class="h-full flex-1 rounded-md bg-emerald-600"></i></div>
      <div class="flex justify-between border-t border-emerald-100 py-1.5 text-[11px]"><span>Coffee</span><b>−2.40</b></div>
      <div class="flex justify-between border-t border-emerald-100 py-1.5 text-[11px]"><span>Salary</span><b class="text-emerald-600">+1,900</b></div>
    </div>
    <div class="absolute top-[18%] left-0 animate-[bounce_5s_ease-in-out_infinite] rounded-2xl bg-white px-3 py-2 text-xs font-bold shadow-xl">✓ Saved JD 50 today</div>
    <div class="absolute right-0 bottom-[16%] animate-[bounce_7s_ease-in-out_infinite] rounded-2xl bg-white px-3 py-2 text-xs font-bold shadow-xl">Bill split with 3 friends</div>
  </div>
</section>
  `,
})
export class PhoneFloatAppComponent {
  protected jump(event: MouseEvent): void {
    const link = event.currentTarget as HTMLAnchorElement;
    const id = link.getAttribute('href')?.slice(1);
    const target = id && link.ownerDocument.getElementById(id);
    if (!target) return;
    event.preventDefault();
    target.scrollIntoView({ block: 'nearest', inline: 'start' });
  }

}
