import { Component } from '@angular/core';

@Component({
  selector: 'app-kiln-roasters',
  standalone: true,
  template: `
<section class="@container min-w-0 overflow-hidden bg-[#2b1c16] text-[#ffedd9]" role="region" aria-roledescription="carousel" aria-label="Single-origin releases"><div class="flex flex-wrap items-baseline justify-between gap-3 border-b border-current/20 px-5 py-4"><h2 class="font-semibold tracking-tight">Single-origin releases</h2><p class="text-xs font-medium">Kiln Roasters</p></div><div class="min-w-0 touch-pan-y outline-offset-[-3px]" id="kiln-roasters-slides" tabindex="0" aria-label="Slides" (keydown.arrowleft)="step(-1, $event)" (keydown.arrowright)="step(1, $event)" (touchstart)="startSwipe($event)" (touchcancel)="cancelSwipe()" (touchend)="endSwipe($event)"><div class="min-w-0" role="group" aria-roledescription="slide" aria-label="1 / 3" [hidden]="index !== 0"><div class="grid min-w-0 items-stretch items-center gap-8 p-8 @xl:grid-cols-[1fr_1fr]"><div class="mx-auto w-40 rotate-3 rounded-t-lg rounded-b-xl border-t-[12px] border-[#482c22] px-4 pb-6 pt-8 shadow-2xl bg-[#fe995c]" aria-hidden="true"><div class="border-y-2 border-[#452b20] py-5 text-[#452b20]"><p class="text-4xl font-black tracking-tighter">KILN</p><p class="mt-4 font-mono text-xs uppercase">Colombia</p></div></div><div class=""><p class="text-xs font-bold uppercase tracking-[0.16em]">Colombia</p><h3 class="mt-4 font-serif text-4xl leading-[1.02] tracking-[-0.045em] @xl:text-6xl">El Mirador</h3><p class="mt-4 max-w-sm text-sm leading-6">Caramel, orange peel and cocoa.</p><p class="mt-6 font-mono text-xs">Whole bean / 250 g</p></div></div></div><div class="min-w-0" role="group" aria-roledescription="slide" aria-label="2 / 3" hidden [hidden]="index !== 1"><div class="grid min-w-0 items-stretch items-center gap-8 p-8 @xl:grid-cols-[1fr_1fr]"><div class="mx-auto w-40 rotate-3 rounded-t-lg rounded-b-xl border-t-[12px] border-[#482c22] px-4 pb-6 pt-8 shadow-2xl bg-[#f6cdea]" aria-hidden="true"><div class="border-y-2 border-[#452b20] py-5 text-[#452b20]"><p class="text-4xl font-black tracking-tighter">KILN</p><p class="mt-4 font-mono text-xs uppercase">Ethiopia</p></div></div><div class=""><p class="text-xs font-bold uppercase tracking-[0.16em]">Ethiopia</p><h3 class="mt-4 font-serif text-4xl leading-[1.02] tracking-[-0.045em] @xl:text-6xl">Bensa</h3><p class="mt-4 max-w-sm text-sm leading-6">Jasmine, red berries and bergamot.</p><p class="mt-6 font-mono text-xs">Whole bean / 250 g</p></div></div></div><div class="min-w-0" role="group" aria-roledescription="slide" aria-label="3 / 3" hidden [hidden]="index !== 2"><div class="grid min-w-0 items-stretch items-center gap-8 p-8 @xl:grid-cols-[1fr_1fr]"><div class="mx-auto w-40 rotate-3 rounded-t-lg rounded-b-xl border-t-[12px] border-[#482c22] px-4 pb-6 pt-8 shadow-2xl bg-[#e6db6b]" aria-hidden="true"><div class="border-y-2 border-[#452b20] py-5 text-[#452b20]"><p class="text-4xl font-black tracking-tighter">KILN</p><p class="mt-4 font-mono text-xs uppercase">Guatemala</p></div></div><div class=""><p class="text-xs font-bold uppercase tracking-[0.16em]">Guatemala</p><h3 class="mt-4 font-serif text-4xl leading-[1.02] tracking-[-0.045em] @xl:text-6xl">Cerro Azul</h3><p class="mt-4 max-w-sm text-sm leading-6">Dark chocolate, almond and plum.</p><p class="mt-6 font-mono text-xs">Whole bean / 250 g</p></div></div></div></div><div class="flex items-center justify-between gap-4 border-t border-current/20 px-5 py-2"><span class="font-mono text-xs tabular-nums" aria-live="polite" aria-atomic="true" data-count>Slide {{ index + 1 }} / 3</span><div class="flex gap-2"><button class="grid size-11 cursor-pointer place-items-center rounded-full border border-current/40 text-xl transition hover:bg-current/10 focus-visible:outline-2" type="button" aria-label="Previous slide" aria-controls="kiln-roasters-slides" (click)="step(-1)">←</button><button class="grid size-11 cursor-pointer place-items-center rounded-full border border-current/40 text-xl transition hover:bg-current/10 focus-visible:outline-2" type="button" aria-label="Next slide" aria-controls="kiln-roasters-slides" (click)="step(1)">→</button></div></div></section>
  `,
})
export class KilnRoastersComponent {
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
