import { Component } from '@angular/core';

@Component({
  selector: 'app-ledger-nine-fintech',
  standalone: true,
  template: `
<section class="relative isolate grid items-center gap-10 overflow-hidden bg-[#050816] px-5 py-12 text-slate-100 sm:px-10 sm:py-20 lg:grid-cols-[1fr_.95fr]">
  <span class="absolute -top-24 right-0 -z-10 size-96 rounded-full bg-indigo-600/30 blur-3xl"></span>
  <div>
    <p class="font-mono text-xs font-bold tracking-[.16em] text-indigo-300 uppercase">Ledger Nine · Business banking</p>
    <h2 class="mt-3 text-[clamp(2.4rem,6vw,5.2rem)] leading-[.98] font-extrabold tracking-tighter">Money that<br><em class="bg-linear-to-r from-indigo-300 via-fuchsia-300 to-cyan-200 bg-clip-text not-italic text-transparent">moves with you.</em></h2>
    <p class="mt-4 max-w-lg text-base text-slate-400 sm:text-lg">Accounts, cards and payroll in one place, with live insight on every dinar.</p>
    <div class="mt-6 flex flex-wrap gap-3"><a (click)="jump($event)" href="#open" class="rounded-xl bg-white px-6 py-3 text-sm font-bold text-slate-900 transition hover:-translate-y-1">Open an account</a><a (click)="jump($event)" href="#pricing" class="rounded-xl border border-white/25 px-6 py-3 text-sm font-semibold hover:bg-white/10">See pricing</a></div>
  </div>
  <div class="relative" aria-hidden="true">
    <div class="rounded-3xl bg-linear-to-br from-indigo-400 via-fuchsia-400 to-cyan-300 p-px">
      <div class="rounded-[calc(1.5rem-1px)] bg-[#0b1024] p-5">
        <div class="flex items-start justify-between"><div><small class="text-xs text-slate-400">Total balance</small><b class="block text-3xl font-extrabold tracking-tight">JD 128,430</b></div><span class="rounded-full bg-emerald-400/15 px-3 py-1 text-xs font-bold text-emerald-300">+12.4%</span></div>
        <svg viewBox="0 0 300 90" class="mt-4 w-full"><defs><linearGradient id="l9" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#818cf8" stop-opacity=".5"/><stop offset="1" stop-color="#818cf8" stop-opacity="0"/></linearGradient></defs><path d="M0 70 C30 60 50 75 80 50 S130 55 160 35 S220 45 250 20 S285 25 300 10 V90 H0Z" fill="url(#l9)"/><path d="M0 70 C30 60 50 75 80 50 S130 55 160 35 S220 45 250 20 S285 25 300 10" fill="none" stroke="#a5b4fc" stroke-width="3"/></svg>
        <div class="mt-3 flex justify-between border-t border-white/10 pt-3 text-sm"><span class="text-slate-400">Payroll · March</span><b>−JD 18,200</b></div>
        <div class="flex justify-between border-t border-white/10 pt-3 mt-3 text-sm"><span class="text-slate-400">Client payment</span><b class="text-emerald-300">+JD 9,500</b></div>
      </div>
    </div>
    <div class="absolute -top-4 -right-2 animate-[bounce_6s_ease-in-out_infinite] rounded-2xl bg-white px-4 py-2 text-xs font-bold text-slate-900 shadow-xl sm:-right-6">🔒 Bank-grade security</div>
  </div>
</section>
  `,
})
export class LedgerNineFintechComponent {
  protected jump(event: MouseEvent): void {
    const link = event.currentTarget as HTMLAnchorElement;
    const id = link.getAttribute('href')?.slice(1);
    const target = id && link.ownerDocument.getElementById(id);
    if (!target) return;
    event.preventDefault();
    target.scrollIntoView({ block: 'nearest', inline: 'start' });
  }

}
