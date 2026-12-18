import { Component } from '@angular/core';

@Component({
  selector: 'app-district-radio-tabbar',
  standalone: true,
  template: `
<header dir="ltr" class="fixed z-50 inset-x-0 top-0 border-b border-current/20 bg-[#192b32] text-[#f7fbf8]"><div class="mx-auto flex min-h-[68px] max-w-[90rem] items-center gap-3 px-4 lg:px-7"><a href="#home" class="inline-flex shrink-0 items-center gap-2 text-2xl tracking-tight font-bold" (click)="navigate($event, 'Home')"><span aria-hidden="true">▣</span>Semaphore</a><div class="ml-auto flex items-center gap-3 lg:gap-5"><div class="relative hidden lg:block"><form (submit)="search($event, query.value)" class="ml-auto hidden items-center gap-2 md:flex"><label class="sr-only" for="semaphore-search">Search docs</label><input #query required id="semaphore-search" class="w-32 rounded-md border border-white/20 bg-white/5 px-2 py-2 text-sm outline-offset-2 xl:w-48" placeholder="Search docs"><button class="rounded-md bg-white/15 px-3 py-2 text-xs" type="submit">Search</button></form></div><nav aria-label="Primary" class="hidden items-center gap-3 text-sm font-medium xl:gap-6 lg:flex"><a href="#api-status" class="inline-flex min-h-11 items-center whitespace-nowrap underline-offset-4 hover:underline" (click)="navigate($event, 'API status')">API status</a><a href="#docs" class="inline-flex min-h-11 items-center whitespace-nowrap underline-offset-4 hover:underline" (click)="navigate($event, 'Docs')">Docs</a><a href="#guides" class="inline-flex min-h-11 items-center whitespace-nowrap underline-offset-4 hover:underline" (click)="navigate($event, 'Guides')">Guides</a><a href="#api-reference" class="inline-flex min-h-11 items-center whitespace-nowrap underline-offset-4 hover:underline" (click)="navigate($event, 'API Reference')">API Reference</a></nav><a href="#release-notes" class="hidden shrink-0 items-center rounded-full bg-[#b5ded2] px-4 py-2.5 text-sm font-semibold text-slate-950 lg:inline-flex" (click)="navigate($event, 'Release notes')">Release notes</a><button #menu type="button" class="inline-flex min-h-11 items-center gap-2 rounded-full border border-current/20 px-3 text-sm lg:hidden" aria-haspopup="dialog" aria-controls="district-radio-tabbar-menu" aria-expanded="false" [attr.aria-expanded]="drawer.open" (click)="drawer.showModal()">Menu <span class="text-xl leading-none" aria-hidden="true">≡</span></button></div></div><dialog #drawer id="district-radio-tabbar-menu" aria-label="Semaphore menu" dir="ltr" (close)="menu.focus()" (window:resize)="dismissDesktop(drawer, menu)" (click)="dismissBackdrop($event, drawer)" class="fixed inset-y-0 right-0 left-auto m-0 h-dvh max-h-none w-[min(86vw,23rem)] max-w-none translate-x-0 overflow-y-auto border-0 p-0 shadow-2xl transition-transform duration-300 backdrop:bg-black/55 starting:translate-x-full motion-reduce:transition-none lg:hidden bg-[#192b32] text-[#f7fbf8]">
<div class="flex min-h-18 items-center justify-between gap-3 border-b border-current/20 px-5"><strong class="text-lg">Semaphore</strong><button type="button" autofocus (click)="drawer.close()" class="min-h-11 rounded-sm px-3 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 bg-[#9be4d3] text-[#112423]">Close <span aria-hidden="true">×</span></button></div>
<nav aria-label="Mobile" class="grid px-5 py-3"><a href="#start" (click)="navigate($event, 'Start'); drawer.close()" class="flex min-h-14 items-center justify-between border-b border-current/20 py-2 font-semibold hover:underline focus-visible:outline-2">Start <span aria-hidden="true">→</span></a><a href="#guides" (click)="navigate($event, 'Guides'); drawer.close()" class="flex min-h-14 items-center justify-between border-b border-current/20 py-2 font-semibold hover:underline focus-visible:outline-2">Guides <span aria-hidden="true">→</span></a><a href="#api" (click)="navigate($event, 'API'); drawer.close()" class="flex min-h-14 items-center justify-between border-b border-current/20 py-2 font-semibold hover:underline focus-visible:outline-2">API <span aria-hidden="true">→</span></a><a href="#changelog" (click)="navigate($event, 'Changelog'); drawer.close()" class="flex min-h-14 items-center justify-between border-b border-current/20 py-2 font-semibold hover:underline focus-visible:outline-2">Changelog <span aria-hidden="true">→</span></a><a href="#api-status" (click)="navigate($event, 'API status'); drawer.close()" class="flex min-h-14 items-center justify-between border-b border-current/20 py-2 font-semibold hover:underline focus-visible:outline-2">API status <span aria-hidden="true">→</span></a></nav></dialog><p role="status" hidden [hidden]="!selected" [textContent]="selected" class="px-4 py-2 text-xs"></p></header>
  `,
})
export class DistrictRadioTabbarComponent {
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
search(event: Event, value: string): void { event.preventDefault(); this.selected = 'Docs search: ' + value.trim(); }
}
