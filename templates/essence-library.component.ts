import { Component } from '@angular/core';

@Component({
  selector: 'app-essence-library',
  standalone: true,
  template: `
<section class="@container min-w-0 overflow-hidden bg-[#202225] text-[#f2e6d1]" role="region" aria-roledescription="carousel" aria-label="The fragrance cabinet"><div class="flex flex-wrap items-baseline justify-between gap-3 border-b border-current/20 px-5 py-4"><h2 class="font-semibold tracking-tight">The fragrance cabinet</h2><p class="text-xs font-medium">Essence Library</p></div><div class="min-w-0 touch-pan-y outline-offset-[-3px]" id="essence-library-slides" tabindex="0" aria-label="Slides" (keydown.arrowleft)="step(-1, $event)" (keydown.arrowright)="step(1, $event)" (touchstart)="startSwipe($event)" (touchcancel)="cancelSwipe()" (touchend)="endSwipe($event)"><div class="min-w-0" role="group" aria-roledescription="slide" aria-label="1 / 3" [hidden]="index !== 0"><div class="grid min-w-0 items-stretch items-center gap-8 p-8 @xl:grid-cols-[1fr_1.1fr]"><div class="grid min-h-56 place-items-center rounded-t-full bg-[#494541]"><div class="mx-auto grid w-40 justify-items-center" aria-hidden="true"><div class="h-10 w-16 rounded-t-md bg-neutral-900 ring-1 ring-white/25"></div><div class="grid h-36 w-32 place-items-center rounded-t-3xl rounded-b-md border-x-8 border-black/15 shadow-2xl bg-amber-700"><div class="w-24 bg-[#f8edda] py-3 text-center text-stone-900"><p class="text-xs tracking-widest">ESSENCE</p><p class="mt-2 font-serif italic">Woody</p></div></div></div></div><div class=""><p class="text-xs font-bold uppercase tracking-[0.16em]">Woody</p><h3 class="mt-4 font-serif text-4xl leading-[1.02] tracking-[-0.045em] @xl:text-6xl">Bois de Nuit</h3><p class="mt-4 max-w-sm text-sm leading-6">Cedar, black tea and a soft amber base.</p><p class="mt-5 text-xs">Eau de parfum / 50 ml</p></div></div></div><div class="min-w-0" role="group" aria-roledescription="slide" aria-label="2 / 3" hidden [hidden]="index !== 1"><div class="grid min-w-0 items-stretch items-center gap-8 p-8 @xl:grid-cols-[1fr_1.1fr]"><div class="grid min-h-56 place-items-center rounded-t-full bg-[#494541]"><div class="mx-auto grid w-40 justify-items-center" aria-hidden="true"><div class="h-10 w-16 rounded-t-md bg-neutral-900 ring-1 ring-white/25"></div><div class="grid h-36 w-32 place-items-center rounded-t-3xl rounded-b-md border-x-8 border-black/15 shadow-2xl bg-orange-400"><div class="w-24 bg-[#f8edda] py-3 text-center text-stone-900"><p class="text-xs tracking-widest">ESSENCE</p><p class="mt-2 font-serif italic">Citrus</p></div></div></div></div><div class=""><p class="text-xs font-bold uppercase tracking-[0.16em]">Citrus</p><h3 class="mt-4 font-serif text-4xl leading-[1.02] tracking-[-0.045em] @xl:text-6xl">Néroli Matin</h3><p class="mt-4 max-w-sm text-sm leading-6">Bitter orange, neroli and white musk.</p><p class="mt-5 text-xs">Eau de parfum / 50 ml</p></div></div></div><div class="min-w-0" role="group" aria-roledescription="slide" aria-label="3 / 3" hidden [hidden]="index !== 2"><div class="grid min-w-0 items-stretch items-center gap-8 p-8 @xl:grid-cols-[1fr_1.1fr]"><div class="grid min-h-56 place-items-center rounded-t-full bg-[#494541]"><div class="mx-auto grid w-40 justify-items-center" aria-hidden="true"><div class="h-10 w-16 rounded-t-md bg-neutral-900 ring-1 ring-white/25"></div><div class="grid h-36 w-32 place-items-center rounded-t-3xl rounded-b-md border-x-8 border-black/15 shadow-2xl bg-lime-800"><div class="w-24 bg-[#f8edda] py-3 text-center text-stone-900"><p class="text-xs tracking-widest">ESSENCE</p><p class="mt-2 font-serif italic">Green</p></div></div></div></div><div class=""><p class="text-xs font-bold uppercase tracking-[0.16em]">Green</p><h3 class="mt-4 font-serif text-4xl leading-[1.02] tracking-[-0.045em] @xl:text-6xl">Figue Verte</h3><p class="mt-4 max-w-sm text-sm leading-6">Fig leaf, iris and green wood.</p><p class="mt-5 text-xs">Eau de parfum / 50 ml</p></div></div></div></div><div class="flex items-center justify-between gap-4 border-t border-current/20 px-5 py-2"><span class="font-mono text-xs tabular-nums" aria-live="polite" aria-atomic="true" data-count>Slide {{ index + 1 }} / 3</span><div class="flex gap-2"><button class="grid size-11 cursor-pointer place-items-center rounded-full border border-current/40 text-xl transition hover:bg-current/10 focus-visible:outline-2" type="button" aria-label="Previous slide" aria-controls="essence-library-slides" (click)="step(-1)">←</button><button class="grid size-11 cursor-pointer place-items-center rounded-full border border-current/40 text-xl transition hover:bg-current/10 focus-visible:outline-2" type="button" aria-label="Next slide" aria-controls="essence-library-slides" (click)="step(1)">→</button></div></div></section>
  `,
})
export class EssenceLibraryComponent {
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
