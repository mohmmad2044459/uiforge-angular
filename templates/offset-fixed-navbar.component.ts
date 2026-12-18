import { Component } from '@angular/core';

@Component({
  selector: 'app-offset-fixed-navbar',
  standalone: true,
  template: `
<header dir="ltr" class="fixed z-50 inset-x-0 top-0 border-t-4 border-[#a9372e] border-b bg-[#fffdf7] text-[#22211f]"><div class="mx-auto flex min-h-[70px] max-w-[90rem] items-center justify-between gap-3 px-4 lg:gap-7 lg:px-8"><div class="flex flex-1"><nav aria-label="Primary" class="hidden items-center gap-5 lg:flex"><a href="#stories" (click)="navigate($event, 'Stories')" [attr.aria-current]="selected === 'Stories' ? 'page' : null" class="inline-flex min-h-11 items-center whitespace-nowrap text-sm font-medium hover:underline underline-offset-4 aria-[current=page]:underline">Stories</a><a href="#editions" (click)="navigate($event, 'Editions')" [attr.aria-current]="selected === 'Editions' ? 'page' : null" class="inline-flex min-h-11 items-center whitespace-nowrap text-sm font-medium hover:underline underline-offset-4 aria-[current=page]:underline">Editions</a><a href="#contributors" (click)="navigate($event, 'Contributors')" [attr.aria-current]="selected === 'Contributors' ? 'page' : null" class="inline-flex min-h-11 items-center whitespace-nowrap text-sm font-medium hover:underline underline-offset-4 aria-[current=page]:underline">Contributors</a></nav><button #menu type="button" aria-label="Open menu" [attr.aria-expanded]="drawer.open" (click)="drawer.showModal()" class="grid size-11 shrink-0 place-items-center rounded-full hover:bg-current/10 lg:hidden"><svg aria-hidden="true" viewBox="0 0 24 24" class="size-5 fill-none stroke-current stroke-2"><path d="M3 8h18M7 15h14"/></svg></button></div><a href="#stories" (click)="navigate($event, 'Stories')" [attr.aria-current]="selected === 'Stories' ? 'page' : null" class="inline-flex min-h-11 items-center whitespace-nowrap font-serif font-black tracking-tighter text-4xl gap-2">Offset</a><div class="flex flex-1 justify-end"><a href="#subscribe" (click)="navigate($event, 'Subscribe')" [attr.aria-current]="selected === 'Subscribe' ? 'page' : null" class="inline-flex min-h-11 items-center whitespace-nowrap hidden px-5 text-sm font-semibold sm:inline-flex bg-[#a9372e] text-white">Subscribe</a></div></div><dialog #drawer aria-label="Offset menu" (close)="menu.focus()" (window:resize)="dismissDesktop(drawer, menu)" (click)="dismissBackdrop($event, drawer)" class="fixed inset-y-0 right-0 left-auto m-0 h-dvh max-h-none w-[min(86vw,23rem)] max-w-none overflow-y-auto border-0 p-5 transition-transform duration-300 starting:translate-x-full motion-reduce:transition-none backdrop:bg-black/55 bg-[#fffdf7] text-[#22211f]"><div class="flex items-center justify-between border-b border-current/25 pb-3"><strong class="text-xl">Offset</strong><button type="button" autofocus aria-label="Close menu" (click)="drawer.close()" class="size-11 cursor-pointer text-3xl">×</button></div><nav aria-label="Mobile" class="grid"><a href="#stories" (click)="navigate($event, 'Stories'); drawer.close()" [attr.aria-current]="selected === 'Stories' ? 'page' : null" class="inline-flex min-h-11 items-center whitespace-nowrap border-b border-current/20 py-4 font-semibold">Stories</a><a href="#editions" (click)="navigate($event, 'Editions'); drawer.close()" [attr.aria-current]="selected === 'Editions' ? 'page' : null" class="inline-flex min-h-11 items-center whitespace-nowrap border-b border-current/20 py-4 font-semibold">Editions</a><a href="#contributors" (click)="navigate($event, 'Contributors'); drawer.close()" [attr.aria-current]="selected === 'Contributors' ? 'page' : null" class="inline-flex min-h-11 items-center whitespace-nowrap border-b border-current/20 py-4 font-semibold">Contributors</a><a href="#subscribe" (click)="navigate($event, 'Subscribe'); drawer.close()" [attr.aria-current]="selected === 'Subscribe' ? 'page' : null" class="inline-flex min-h-11 items-center whitespace-nowrap border-b border-current/20 py-4 font-semibold">Subscribe</a></nav></dialog></header>
  `,
})
export class OffsetFixedNavbarComponent {
selected = 'Stories';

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
