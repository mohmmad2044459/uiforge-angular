import { Component } from '@angular/core';

@Component({
  selector: 'app-bridge-language-switch-nav',
  standalone: true,
  template: `
<header dir="ltr" (window:scroll)="updateScroll($event)" [attr.data-scrolled]="scrolled" class="fixed z-50 inset-x-3 top-3 mx-auto max-w-7xl rounded-2xl border border-black/10 shadow-sm bg-[#fbfaf4] text-[#272b27] data-[scrolled=true]:bg-[#fbfaf4]/80 data-[scrolled=true]:backdrop-blur-xl"><div class="mx-auto flex min-h-[68px] max-w-[90rem] items-center gap-3 px-4 lg:px-7"><div class="flex-1"><button #menu type="button" class="inline-flex min-h-11 items-center gap-2 rounded-full border border-current/20 px-3 text-sm lg:hidden" aria-haspopup="dialog" aria-controls="bridge-language-switch-nav-menu" aria-expanded="false" [attr.aria-expanded]="drawer.open" (click)="drawer.showModal()">Menu <span class="text-xl leading-none" aria-hidden="true">≡</span></button><nav aria-label="Primary" class="hidden items-center gap-3 text-sm font-medium xl:gap-6 lg:flex"><a href="#projects" class="inline-flex min-h-11 items-center whitespace-nowrap underline-offset-4 hover:underline" (click)="navigate($event, 'Projects')">Projects</a><a href="#practice" class="inline-flex min-h-11 items-center whitespace-nowrap underline-offset-4 hover:underline" (click)="navigate($event, 'Practice')">Practice</a><a href="#journal" class="inline-flex min-h-11 items-center whitespace-nowrap underline-offset-4 hover:underline" (click)="navigate($event, 'Journal')">Journal</a><a href="#contact" class="inline-flex min-h-11 items-center whitespace-nowrap underline-offset-4 hover:underline" (click)="navigate($event, 'Contact')">Contact</a></nav></div><a href="#home" class="inline-flex shrink-0 items-center gap-2 text-2xl tracking-tight font-serif" (click)="navigate($event, 'Home')">Unit 04</a><div class="flex flex-1 justify-end"></div></div><dialog #drawer id="bridge-language-switch-nav-menu" aria-label="Unit 04 menu" dir="ltr" (close)="menu.focus()" (window:resize)="dismissDesktop(drawer, menu)" (click)="dismissBackdrop($event, drawer)" class="fixed inset-y-0 right-0 left-auto m-0 h-dvh max-h-none w-[min(86vw,23rem)] max-w-none translate-x-0 overflow-y-auto border-0 p-0 shadow-2xl transition-transform duration-300 backdrop:bg-black/55 starting:translate-x-full motion-reduce:transition-none lg:hidden bg-[#fbfaf4] text-[#272b27]">
<div class="flex min-h-18 items-center justify-between gap-3 border-b border-current/20 px-5"><strong class="text-lg">Unit 04</strong><button type="button" autofocus (click)="drawer.close()" class="min-h-11 rounded-sm px-3 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 bg-[#2d2d27] text-white">Close <span aria-hidden="true">×</span></button></div>
<nav aria-label="Mobile" class="grid px-5 py-3"><a href="#projects" (click)="navigate($event, 'Projects'); drawer.close()" class="flex min-h-14 items-center justify-between border-b border-current/20 py-2 font-semibold hover:underline focus-visible:outline-2">Projects <span aria-hidden="true">→</span></a><a href="#practice" (click)="navigate($event, 'Practice'); drawer.close()" class="flex min-h-14 items-center justify-between border-b border-current/20 py-2 font-semibold hover:underline focus-visible:outline-2">Practice <span aria-hidden="true">→</span></a><a href="#journal" (click)="navigate($event, 'Journal'); drawer.close()" class="flex min-h-14 items-center justify-between border-b border-current/20 py-2 font-semibold hover:underline focus-visible:outline-2">Journal <span aria-hidden="true">→</span></a><a href="#contact" (click)="navigate($event, 'Contact'); drawer.close()" class="flex min-h-14 items-center justify-between border-b border-current/20 py-2 font-semibold hover:underline focus-visible:outline-2">Contact <span aria-hidden="true">→</span></a></nav></dialog><p role="status" hidden [hidden]="!selected" [textContent]="selected" class="px-4 py-2 text-xs"></p></header>
  `,
})
export class BridgeLanguageSwitchNavComponent {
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
