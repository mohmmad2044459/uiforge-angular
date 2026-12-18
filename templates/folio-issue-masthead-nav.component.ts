import { Component } from '@angular/core';

@Component({
  selector: 'app-folio-issue-masthead-nav',
  standalone: true,
  template: `
<header dir="ltr" class="fixed inset-x-0 top-0 z-50 bg-[#fffaf8] text-[#441b37]"><div class="grid grid-cols-[1fr_auto_1fr] min-h-16 items-center gap-3 border-b-2 border-[#d63c65] px-4 lg:gap-6 lg:px-8"><div class="flex items-center"><button #menu type="button" aria-label="Open menu" aria-haspopup="dialog" [attr.aria-expanded]="drawer.open" (click)="drawer.showModal()" class="grid size-11 shrink-0 cursor-pointer place-items-center rounded-md text-2xl lg:hidden">☰</button><nav aria-label="Primary" class="hidden items-center gap-4 text-sm font-semibold lg:flex"><a href="#today" class="cursor-pointer underline-offset-4 hover:underline focus-visible:outline-2 px-1 py-3" (click)="navigate($event, 'Today')" [class.underline]="selected === 'Today'">Today</a><a href="#dispatches" class="cursor-pointer underline-offset-4 hover:underline focus-visible:outline-2 px-1 py-3" (click)="navigate($event, 'Dispatches')" [class.underline]="selected === 'Dispatches'">Dispatches</a><a href="#culture" class="cursor-pointer underline-offset-4 hover:underline focus-visible:outline-2 px-1 py-3" (click)="navigate($event, 'Culture')" [class.underline]="selected === 'Culture'">Culture</a><a href="#archive" class="cursor-pointer underline-offset-4 hover:underline focus-visible:outline-2 px-1 py-3" (click)="navigate($event, 'Archive')" [class.underline]="selected === 'Archive'">Archive</a></nav></div><div class="justify-self-center"><a href="#home" class="cursor-pointer underline-offset-4 hover:underline focus-visible:outline-2 inline-flex items-center gap-2 whitespace-nowrap text-2xl font-bold tracking-tighter lg:text-3xl" (click)="navigate($event, 'Home')" [class.underline]="selected === 'Home'"><span aria-hidden="true" class="text-[#d63c65]">▰</span>Sunday Ledger</a></div><div class="justify-self-end"><a href="#subscribe" class="cursor-pointer underline-offset-4 hover:underline focus-visible:outline-2 hidden px-4 py-2.5 text-sm font-bold lg:inline-flex bg-[#d63c65] text-white rounded" (click)="navigate($event, 'Subscribe')" [class.underline]="selected === 'Subscribe'">Subscribe</a></div></div><dialog #drawer aria-label="Sunday Ledger menu" (close)="menu.focus()" (window:resize)="dismissDesktop(drawer, menu)" (click)="dismissBackdrop($event, drawer)" class="fixed inset-y-0 right-0 left-auto m-0 h-dvh max-h-none w-[min(86vw,23rem)] max-w-none overflow-y-auto border-0 p-5 transition-transform duration-300 starting:translate-x-full motion-reduce:transition-none backdrop:bg-black/55 bg-[#fffaf8] text-[#441b37]"><div class="flex items-center justify-between border-b border-current/25 pb-3"><strong class="text-xl">Sunday Ledger</strong><button type="button" autofocus aria-label="Close menu" (click)="drawer.close()" class="size-11 cursor-pointer text-3xl">×</button></div><nav aria-label="Mobile" class="grid"><a href="#today" class="cursor-pointer underline-offset-4 hover:underline focus-visible:outline-2 border-b border-current/20 py-4 font-semibold" (click)="navigate($event, 'Today'); drawer.close()" [class.underline]="selected === 'Today'">Today</a><a href="#dispatches" class="cursor-pointer underline-offset-4 hover:underline focus-visible:outline-2 border-b border-current/20 py-4 font-semibold" (click)="navigate($event, 'Dispatches'); drawer.close()" [class.underline]="selected === 'Dispatches'">Dispatches</a><a href="#culture" class="cursor-pointer underline-offset-4 hover:underline focus-visible:outline-2 border-b border-current/20 py-4 font-semibold" (click)="navigate($event, 'Culture'); drawer.close()" [class.underline]="selected === 'Culture'">Culture</a><a href="#archive" class="cursor-pointer underline-offset-4 hover:underline focus-visible:outline-2 border-b border-current/20 py-4 font-semibold" (click)="navigate($event, 'Archive'); drawer.close()" [class.underline]="selected === 'Archive'">Archive</a><a href="#subscribe" class="cursor-pointer underline-offset-4 hover:underline focus-visible:outline-2 border-b border-current/20 py-4 font-semibold" (click)="navigate($event, 'Subscribe'); drawer.close()" [class.underline]="selected === 'Subscribe'">Subscribe</a></nav></dialog></header>
  `,
})
export class FolioIssueMastheadNavComponent {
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
