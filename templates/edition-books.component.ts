import { Component } from '@angular/core';

@Component({
  selector: 'app-edition-books',
  standalone: true,
  template: `
<section class="@container min-w-0 overflow-hidden bg-[#ece7df] text-[#372b2c]" role="region" aria-roledescription="carousel" aria-label="New on the shelf"><div class="flex flex-wrap items-baseline justify-between gap-3 border-b border-current/20 px-5 py-4"><h2 class="font-semibold tracking-tight">New on the shelf</h2><p class="text-xs font-medium">Edition Books</p></div><div class="min-w-0 touch-pan-y outline-offset-[-3px]" id="edition-books-slides" tabindex="0" aria-label="Slides" (keydown.arrowleft)="step(-1, $event)" (keydown.arrowright)="step(1, $event)" (touchstart)="startSwipe($event)" (touchcancel)="cancelSwipe()" (touchend)="endSwipe($event)"><div class="min-w-0" role="group" aria-roledescription="slide" aria-label="1 / 3" [hidden]="index !== 0"><div class="grid min-w-0 items-stretch items-center gap-7 p-7 @xl:grid-cols-2"><div class="mx-auto flex min-h-64 w-44 max-w-full -rotate-3 flex-col justify-between border-l-[7px] border-black/25 px-4 py-5 shadow-xl bg-[#723543] text-[#fce5be]"><p class="text-[10px] tracking-widest">FOLIO PRESS</p><p class="font-serif text-3xl leading-none">Small Hours</p><div class="mt-4 h-12 rounded-t-full border-2 border-current" aria-hidden="true"></div></div><div class=""><p class="text-xs font-bold uppercase tracking-[0.16em]">Fiction</p><h3 class="mt-4 font-serif text-4xl leading-[1.02] tracking-[-0.045em] @xl:text-6xl">Small Hours</h3><p class="mt-4 max-w-sm text-sm leading-6">Three neighbours, one building, and the secrets they keep.</p></div></div></div><div class="min-w-0" role="group" aria-roledescription="slide" aria-label="2 / 3" hidden [hidden]="index !== 1"><div class="grid min-w-0 items-stretch items-center gap-7 p-7 @xl:grid-cols-2"><div class="mx-auto flex min-h-64 w-44 max-w-full -rotate-3 flex-col justify-between border-l-[7px] border-black/25 px-4 py-5 shadow-xl bg-[#264e45] text-[#f3d98f]"><p class="text-[10px] tracking-widest">FOLIO PRESS</p><p class="font-serif text-3xl leading-none">On Common Ground</p><div class="mt-4 h-12 rounded-t-full border-2 border-current" aria-hidden="true"></div></div><div class=""><p class="text-xs font-bold uppercase tracking-[0.16em]">Essays</p><h3 class="mt-4 font-serif text-4xl leading-[1.02] tracking-[-0.045em] @xl:text-6xl">On Common Ground</h3><p class="mt-4 max-w-sm text-sm leading-6">Notes on the spaces we share and how we inhabit them.</p></div></div></div><div class="min-w-0" role="group" aria-roledescription="slide" aria-label="3 / 3" hidden [hidden]="index !== 2"><div class="grid min-w-0 items-stretch items-center gap-7 p-7 @xl:grid-cols-2"><div class="mx-auto flex min-h-64 w-44 max-w-full -rotate-3 flex-col justify-between border-l-[7px] border-black/25 px-4 py-5 shadow-xl bg-[#3b456c] text-[#f4d5c8]"><p class="text-[10px] tracking-widest">FOLIO PRESS</p><p class="font-serif text-3xl leading-none">The Quiet Index</p><div class="mt-4 h-12 rounded-t-full border-2 border-current" aria-hidden="true"></div></div><div class=""><p class="text-xs font-bold uppercase tracking-[0.16em]">Poetry</p><h3 class="mt-4 font-serif text-4xl leading-[1.02] tracking-[-0.045em] @xl:text-6xl">The Quiet Index</h3><p class="mt-4 max-w-sm text-sm leading-6">A collection of poems on memory and place.</p></div></div></div></div><div class="flex items-center justify-between gap-4 border-t border-current/20 px-5 py-2"><span class="font-mono text-xs tabular-nums" aria-live="polite" aria-atomic="true" data-count>Slide {{ index + 1 }} / 3</span><div class="flex gap-2"><button class="grid size-11 cursor-pointer place-items-center rounded-full border border-current/40 text-xl transition hover:bg-current/10 focus-visible:outline-2" type="button" aria-label="Previous slide" aria-controls="edition-books-slides" (click)="step(-1)">←</button><button class="grid size-11 cursor-pointer place-items-center rounded-full border border-current/40 text-xl transition hover:bg-current/10 focus-visible:outline-2" type="button" aria-label="Next slide" aria-controls="edition-books-slides" (click)="step(1)">→</button></div></div></section>
  `,
})
export class EditionBooksComponent {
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
