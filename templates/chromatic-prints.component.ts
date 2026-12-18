import { Component } from '@angular/core';

@Component({
  selector: 'app-chromatic-prints',
  standalone: true,
  template: `
<section class="@container min-w-0 overflow-hidden bg-[#faf8f4] text-[#292527]" role="region" aria-roledescription="carousel" aria-label="Studio print series"><div class="flex flex-wrap items-baseline justify-between gap-3 border-b border-current/20 px-5 py-4"><h2 class="font-semibold tracking-tight">Studio print series</h2><p class="text-xs font-medium">Chromatic Prints</p></div><div class="min-w-0 touch-pan-y outline-offset-[-3px]" id="chromatic-prints-slides" tabindex="0" aria-label="Slides" (keydown.arrowleft)="step(-1, $event)" (keydown.arrowright)="step(1, $event)" (touchstart)="startSwipe($event)" (touchcancel)="cancelSwipe()" (touchend)="endSwipe($event)"><div class="min-w-0" role="group" aria-roledescription="slide" aria-label="1 / 3" [hidden]="index !== 0"><div class="grid min-w-0 items-stretch items-center gap-7 bg-stone-200/60 p-6 @xl:grid-cols-2"><div class="mx-auto flex h-56 w-48 max-w-full items-center justify-center gap-1 overflow-hidden border-8 border-white shadow-lg bg-violet-900" aria-hidden="true"><div class="size-28 rounded-full bg-yellow-200"></div><div class="-ml-12 mt-16 size-24 rounded-full border-[16px] border-pink-300"></div></div><div class=""><p class="text-xs font-bold uppercase tracking-[0.16em]">No. 01</p><h3 class="mt-4 font-serif text-4xl leading-[1.02] tracking-[-0.045em] @xl:text-6xl">Counterform</h3><p class="mt-4 max-w-sm text-sm leading-6">An arrangement of cut circles in violet and butter yellow.</p><p class="mt-5 text-xs">Archival paper / 40 × 50 cm</p></div></div></div><div class="min-w-0" role="group" aria-roledescription="slide" aria-label="2 / 3" hidden [hidden]="index !== 1"><div class="grid min-w-0 items-stretch items-center gap-7 bg-stone-200/60 p-6 @xl:grid-cols-2"><div class="mx-auto flex h-56 w-48 max-w-full items-center justify-center gap-1 overflow-hidden border-8 border-white shadow-lg bg-[#191931]" aria-hidden="true"><div class="h-40 w-32 rounded-t-full border-[21px] border-orange-300"></div></div><div class=""><p class="text-xs font-bold uppercase tracking-[0.16em]">No. 02</p><h3 class="mt-4 font-serif text-4xl leading-[1.02] tracking-[-0.045em] @xl:text-6xl">Night Portal</h3><p class="mt-4 max-w-sm text-sm leading-6">An architectural arch in midnight and coral.</p><p class="mt-5 text-xs">Archival paper / 40 × 50 cm</p></div></div></div><div class="min-w-0" role="group" aria-roledescription="slide" aria-label="3 / 3" hidden [hidden]="index !== 2"><div class="grid min-w-0 items-stretch items-center gap-7 bg-stone-200/60 p-6 @xl:grid-cols-2"><div class="mx-auto flex h-56 w-48 max-w-full items-center justify-center gap-1 overflow-hidden border-8 border-white shadow-lg bg-blue-800" aria-hidden="true"><div class="h-40 w-6 -skew-x-12 bg-emerald-200"></div><div class="h-40 w-6 -skew-x-12 bg-emerald-200"></div><div class="h-40 w-6 -skew-x-12 bg-emerald-200"></div><div class="h-40 w-6 -skew-x-12 bg-emerald-200"></div></div><div class=""><p class="text-xs font-bold uppercase tracking-[0.16em]">No. 03</p><h3 class="mt-4 font-serif text-4xl leading-[1.02] tracking-[-0.045em] @xl:text-6xl">Tidal Rhythm</h3><p class="mt-4 max-w-sm text-sm leading-6">A rhythmic study in cobalt and mint.</p><p class="mt-5 text-xs">Archival paper / 40 × 50 cm</p></div></div></div></div><div class="flex items-center justify-between gap-4 border-t border-current/20 px-5 py-2"><span class="font-mono text-xs tabular-nums" aria-live="polite" aria-atomic="true" data-count>Slide {{ index + 1 }} / 3</span><div class="flex gap-2"><button class="grid size-11 cursor-pointer place-items-center rounded-full border border-current/40 text-xl transition hover:bg-current/10 focus-visible:outline-2" type="button" aria-label="Previous slide" aria-controls="chromatic-prints-slides" (click)="step(-1)">←</button><button class="grid size-11 cursor-pointer place-items-center rounded-full border border-current/40 text-xl transition hover:bg-current/10 focus-visible:outline-2" type="button" aria-label="Next slide" aria-controls="chromatic-prints-slides" (click)="step(1)">→</button></div></div></section>
  `,
})
export class ChromaticPrintsComponent {
index = 0;
private touchStart: Touch | undefined;
step(direction: number, event?: Event): void {
event?.preventDefault();
this.index = (this.index + direction + 3) % 3;
}
startSwipe(event: TouchEvent): void {
this.touchStart = event.touches.length === 1 ? event.touches[0] : undefined;
}
endSwipe(event: TouchEvent): void {
const start = this.touchStart;
this.touchStart = undefined;
const end = event.changedTouches[0];
if (!start || !end || start.identifier !== end.identifier) return;
const dx = end.clientX - start.clientX;
const dy = end.clientY - start.clientY;
if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy)) this.step(dx < 0 ? 1 : -1);
}
cancelSwipe(): void { this.touchStart = undefined; }
}
