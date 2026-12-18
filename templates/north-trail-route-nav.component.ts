import { Component } from '@angular/core';

@Component({
  selector: 'app-north-trail-route-nav',
  standalone: true,
  template: `
<header dir="ltr" class="fixed z-50 inset-x-0 top-0 border-b border-current/20 bg-[#fff8e8] text-[#323b31]"><div class="mx-auto flex min-h-[68px] max-w-[90rem] items-center gap-3 px-4 lg:px-7"><a href="#home" class="inline-flex shrink-0 items-center gap-2 text-2xl tracking-tight font-serif" (click)="navigate($event, 'Home')"><span aria-hidden="true">▤</span>West Hall</a><div class="ml-auto flex items-center gap-3 lg:gap-5"><nav aria-label="Primary" class="hidden items-center gap-3 text-sm font-medium xl:gap-6 lg:flex"><a href="#visit" class="inline-flex min-h-11 items-center whitespace-nowrap underline-offset-4 hover:underline" (click)="navigate($event, 'Visit')">Visit</a><a href="#borrow" class="inline-flex min-h-11 items-center whitespace-nowrap underline-offset-4 hover:underline" (click)="navigate($event, 'Borrow')">Borrow</a><a href="#research" class="inline-flex min-h-11 items-center whitespace-nowrap underline-offset-4 hover:underline" (click)="navigate($event, 'Research')">Research</a><a href="#events" class="inline-flex min-h-11 items-center whitespace-nowrap underline-offset-4 hover:underline" (click)="navigate($event, 'Events')">Events</a></nav><a href="#get-a-card" class="hidden shrink-0 items-center rounded-full bg-[#395b47] px-4 py-2.5 text-sm font-semibold text-white lg:inline-flex" (click)="navigate($event, 'Get a card')">Get a card</a><button #menu type="button" class="inline-flex min-h-11 items-center gap-2 rounded-full border border-current/20 px-3 text-sm lg:hidden" aria-haspopup="dialog" aria-controls="north-trail-route-nav-menu" aria-expanded="false" [attr.aria-expanded]="drawer.open" (click)="drawer.showModal()">Menu <span class="text-xl leading-none" aria-hidden="true">≡</span></button></div></div><dialog #drawer id="north-trail-route-nav-menu" aria-label="West Hall menu" dir="ltr" (close)="menu.focus()" (window:resize)="dismissDesktop(drawer, menu)" (click)="dismissBackdrop($event, drawer)" class="fixed inset-y-0 right-0 left-auto m-0 h-dvh max-h-none w-[min(86vw,23rem)] max-w-none translate-x-0 overflow-y-auto border-0 p-0 shadow-2xl transition-transform duration-300 backdrop:bg-black/55 starting:translate-x-full motion-reduce:transition-none lg:hidden bg-[#fff8e8] text-[#323b31]">
<div class="flex min-h-18 items-center justify-between gap-3 border-b border-current/20 px-5"><strong class="text-lg">West Hall</strong><button type="button" autofocus (click)="drawer.close()" class="min-h-11 rounded-sm px-3 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 bg-[#1b455b] text-white">Close <span aria-hidden="true">×</span></button></div>
<nav aria-label="Mobile" class="grid px-5 py-3"><a href="#visit" (click)="navigate($event, 'Visit'); drawer.close()" class="flex min-h-14 items-center justify-between border-b border-current/20 py-2 font-semibold hover:underline focus-visible:outline-2">Visit <span aria-hidden="true">→</span></a><a href="#borrow" (click)="navigate($event, 'Borrow'); drawer.close()" class="flex min-h-14 items-center justify-between border-b border-current/20 py-2 font-semibold hover:underline focus-visible:outline-2">Borrow <span aria-hidden="true">→</span></a><a href="#research" (click)="navigate($event, 'Research'); drawer.close()" class="flex min-h-14 items-center justify-between border-b border-current/20 py-2 font-semibold hover:underline focus-visible:outline-2">Research <span aria-hidden="true">→</span></a><a href="#events" (click)="navigate($event, 'Events'); drawer.close()" class="flex min-h-14 items-center justify-between border-b border-current/20 py-2 font-semibold hover:underline focus-visible:outline-2">Events <span aria-hidden="true">→</span></a><a href="#get-a-card" (click)="navigate($event, 'Get a card'); drawer.close()" class="flex min-h-14 items-center justify-between border-b border-current/20 py-2 font-semibold hover:underline focus-visible:outline-2">Get a card <span aria-hidden="true">→</span></a></nav></dialog><p role="status" hidden [hidden]="!selected" [textContent]="selected" class="px-4 py-2 text-xs"></p></header>
  `,
})
export class NorthTrailRouteNavComponent {
selected = '';

navigate(event: Event, destination: string): void {
event.preventDefault();
this.selected = destination;
const target = event.currentTarget;
if (target instanceof HTMLElement) {
const disclosure = target.closest('details');
if (disclosure) disclosure.open = false;
}
}
dismissDesktop(drawer: HTMLDialogElement, trigger: HTMLButtonElement): void {
if (drawer.open && getComputedStyle(trigger).display === 'none') drawer.close();
}
dismissBackdrop(event: MouseEvent, drawer: HTMLDialogElement): void {
if (event.target !== drawer) return;
const bounds = drawer.getBoundingClientRect();
if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) drawer.close();
}
}
