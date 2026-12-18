import { Component } from '@angular/core';

@Component({
  selector: 'app-afterlight-pill-gallery-nav',
  standalone: true,
  template: `
<header dir="ltr" (window:scroll)="updateScroll($event)" [attr.data-scrolled]="scrolled" class="fixed z-50 inset-x-3 top-3 mx-auto max-w-7xl rounded-2xl border border-black/10 shadow-sm bg-[#faf5ec] text-[#442f23] data-[scrolled=true]:bg-[#faf5ec]/80 data-[scrolled=true]:backdrop-blur-xl"><div class="mx-auto flex min-h-[68px] max-w-[90rem] items-center gap-3 px-4 lg:px-7"><a href="#home" class="inline-flex shrink-0 items-center gap-2 text-2xl tracking-tight font-serif" (click)="navigate($event, 'Home')">Objects.</a><div class="ml-auto flex items-center gap-3 lg:gap-5"><nav aria-label="Primary" class="hidden items-center gap-3 text-sm font-medium xl:gap-6 lg:flex"><a href="#new-in" class="inline-flex min-h-11 items-center whitespace-nowrap underline-offset-4 hover:underline" (click)="navigate($event, 'New In')">New In</a><a href="#lighting" class="inline-flex min-h-11 items-center whitespace-nowrap underline-offset-4 hover:underline" (click)="navigate($event, 'Lighting')">Lighting</a><a href="#furniture" class="inline-flex min-h-11 items-center whitespace-nowrap underline-offset-4 hover:underline" (click)="navigate($event, 'Furniture')">Furniture</a><a href="#archive" class="inline-flex min-h-11 items-center whitespace-nowrap underline-offset-4 hover:underline" (click)="navigate($event, 'Archive')">Archive</a></nav><a href="#bag-0" class="hidden shrink-0 items-center rounded-full bg-[#76513b] px-4 py-2.5 text-sm font-semibold text-white lg:inline-flex" (click)="navigate($event, 'Bag (0)')">Bag (0)</a><button #menu type="button" class="inline-flex min-h-11 items-center gap-2 rounded-full border border-current/20 px-3 text-sm lg:hidden" aria-haspopup="dialog" aria-controls="afterlight-pill-gallery-nav-menu" aria-expanded="false" [attr.aria-expanded]="drawer.open" (click)="drawer.showModal()">Menu <span class="text-xl leading-none" aria-hidden="true">≡</span></button></div></div><dialog #drawer id="afterlight-pill-gallery-nav-menu" aria-label="Objects. menu" dir="ltr" (close)="menu.focus()" (window:resize)="dismissDesktop(drawer, menu)" (click)="dismissBackdrop($event, drawer)" class="fixed inset-y-0 right-0 left-auto m-0 h-dvh max-h-none w-[min(86vw,23rem)] max-w-none translate-x-0 overflow-y-auto border-0 p-0 shadow-2xl transition-transform duration-300 backdrop:bg-black/55 starting:translate-x-full motion-reduce:transition-none lg:hidden bg-[#faf5ec] text-[#442f23]">
<div class="flex min-h-18 items-center justify-between gap-3 border-b border-current/20 px-5"><strong class="text-lg">Objects.</strong><button type="button" autofocus (click)="drawer.close()" class="min-h-11 rounded-sm px-3 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 bg-[#211f19] text-white">Close <span aria-hidden="true">×</span></button></div>
<nav aria-label="Mobile" class="grid px-5 py-3"><a href="#new-in" (click)="navigate($event, 'New In'); drawer.close()" class="flex min-h-14 items-center justify-between border-b border-current/20 py-2 font-semibold hover:underline focus-visible:outline-2">New In <span aria-hidden="true">→</span></a><a href="#lighting" (click)="navigate($event, 'Lighting'); drawer.close()" class="flex min-h-14 items-center justify-between border-b border-current/20 py-2 font-semibold hover:underline focus-visible:outline-2">Lighting <span aria-hidden="true">→</span></a><a href="#furniture" (click)="navigate($event, 'Furniture'); drawer.close()" class="flex min-h-14 items-center justify-between border-b border-current/20 py-2 font-semibold hover:underline focus-visible:outline-2">Furniture <span aria-hidden="true">→</span></a><a href="#archive" (click)="navigate($event, 'Archive'); drawer.close()" class="flex min-h-14 items-center justify-between border-b border-current/20 py-2 font-semibold hover:underline focus-visible:outline-2">Archive <span aria-hidden="true">→</span></a><a href="#bag-0" (click)="navigate($event, 'Bag (0)'); drawer.close()" class="flex min-h-14 items-center justify-between border-b border-current/20 py-2 font-semibold hover:underline focus-visible:outline-2">Bag (0) <span aria-hidden="true">→</span></a></nav></dialog><p role="status" hidden [hidden]="!selected" [textContent]="selected" class="px-4 py-2 text-xs"></p></header>
  `,
})
export class AfterlightPillGalleryNavComponent {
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
scrolled = false;
updateScroll(event: Event): void { this.scrolled = ((event.currentTarget as Window)?.scrollY ?? 0) > 12; }
}
