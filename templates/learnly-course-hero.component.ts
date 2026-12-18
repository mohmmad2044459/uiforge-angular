import { Component } from '@angular/core';

@Component({
  selector: 'app-learnly-course-hero',
  standalone: true,
  template: `
<section class="relative isolate grid items-center gap-10 overflow-hidden bg-[#fff7ed] px-5 py-10 text-slate-800 sm:px-10 sm:py-16 lg:grid-cols-2">
  <span class="absolute -top-20 -left-16 -z-10 size-72 rounded-full bg-amber-200/70 blur-2xl"></span>
  <span class="absolute right-0 -bottom-24 -z-10 size-80 rounded-full bg-indigo-200/70 blur-2xl"></span>
  <div>
    <p class="inline-block rounded-full bg-indigo-100 px-4 py-1 text-xs font-bold text-indigo-700">🎓 New cohort starts Monday</p>
    <h2 class="mt-4 text-[clamp(2.4rem,6vw,5.2rem)] leading-[.98] font-extrabold tracking-tight">Learn a skill that <span class="underline decoration-amber-400 decoration-8 underline-offset-4">changes</span> your career.</h2>
    <p class="mt-4 max-w-lg text-base text-slate-600 sm:text-lg">Live classes, real projects and mentors who answer the same day.</p>
    <div class="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3"><a (click)="jump($event)" href="#join" class="rounded-2xl bg-indigo-600 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-indigo-600/30 transition hover:-translate-y-1">Join a class →</a><span class="text-sm font-semibold text-slate-600">No experience needed</span></div>
  </div>
  <div class="relative mx-auto w-full max-w-md" aria-hidden="true">
    <div class="rotate-2 rounded-3xl bg-white p-4 shadow-2xl shadow-indigo-900/10">
      <div class="grid h-36 place-items-center rounded-2xl bg-linear-to-br from-indigo-400 to-fuchsia-400 text-6xl">💻</div>
      <b class="mt-4 block text-lg">Front-end Foundations</b><span class="text-sm text-slate-500">Live classes with a mentor</span>
      <div class="mt-3 flex -space-x-2"><i class="size-8 rounded-full border-2 border-white bg-amber-300"></i><i class="size-8 rounded-full border-2 border-white bg-pink-300"></i><i class="size-8 rounded-full border-2 border-white bg-sky-300"></i><i class="grid size-8 place-items-center rounded-full border-2 border-white bg-slate-100 text-[10px] font-bold">+</i></div>
    </div>
    <div class="absolute -right-2 -bottom-6 flex animate-[bounce_6s_ease-in-out_infinite] items-center gap-3 rounded-2xl bg-white p-3 shadow-xl sm:-right-6"><span class="grid size-10 place-items-center rounded-full bg-emerald-100 text-lg">✓</span><span class="text-xs font-semibold">New lesson<br>unlocked</span></div>
  </div>
</section>
  `,
})
export class LearnlyCourseHeroComponent {
  protected jump(event: MouseEvent): void {
    const link = event.currentTarget as HTMLAnchorElement;
    const id = link.getAttribute('href')?.slice(1);
    const target = id && link.ownerDocument.getElementById(id);
    if (!target) return;
    event.preventDefault();
    target.scrollIntoView({ block: 'nearest', inline: 'start' });
  }

}
