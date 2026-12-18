import { Component } from '@angular/core';

@Component({
  selector: 'app-paloma-fixed-navbar',
  standalone: true,
  template: `
<header dir="ltr" (window:scroll)="onScroll($event)" [attr.data-scrolled]="scrolled" class="fixed z-50 inset-x-3 top-3 mx-auto max-w-6xl rounded-2xl border border-[#d9dccb] bg-[#fcf8ed] text-[#383d29] data-[scrolled=true]:bg-[#fcf8ed]/75 data-[scrolled=true]:backdrop-blur-xl"><div class="mx-auto flex min-h-[70px] max-w-[90rem] items-center justify-between gap-3 px-4 lg:gap-7 lg:px-8"><a href="#rooms" (click)="navigate($event, 'Rooms')" [attr.aria-current]="selected === 'Rooms' ? 'page' : null" class="inline-flex min-h-11 items-center whitespace-nowrap font-serif italic text-3xl gap-2"><span aria-hidden="true">✿</span>Paloma</a><nav aria-label="Primary" class="hidden items-center gap-5 lg:flex"><a href="#rooms" (click)="navigate($event, 'Rooms')" [attr.aria-current]="selected === 'Rooms' ? 'page' : null" class="inline-flex min-h-11 items-center whitespace-nowrap text-sm font-medium hover:underline underline-offset-4 aria-[current=page]:underline">Rooms</a><a href="#dining" (click)="navigate($event, 'Dining')" [attr.aria-current]="selected === 'Dining' ? 'page' : null" class="inline-flex min-h-11 items-center whitespace-nowrap text-sm font-medium hover:underline underline-offset-4 aria-[current=page]:underline">Dining</a><a href="#garden" (click)="navigate($event, 'Garden')" [attr.aria-current]="selected === 'Garden' ? 'page' : null" class="inline-flex min-h-11 items-center whitespace-nowrap text-sm font-medium hover:underline underline-offset-4 aria-[current=page]:underline">Garden</a></nav><div class="flex gap-2"><a href="#reserve-a-room" (click)="navigate($event, 'Reserve a room')" [attr.aria-current]="selected === 'Reserve a room' ? 'page' : null" class="inline-flex min-h-11 items-center whitespace-nowrap hidden px-5 text-sm font-semibold sm:inline-flex rounded-full bg-[#49563a] text-white">Reserve a room</a><button #menu type="button" aria-label="Open menu" [attr.aria-expanded]="drawer.open" (click)="drawer.showModal()" class="grid size-11 shrink-0 place-items-center rounded-full hover:bg-current/10 lg:hidden"><svg aria-hidden="true" viewBox="0 0 24 24" class="size-5 fill-none stroke-current stroke-2"><path d="M3 8h18M7 15h14"/></svg></button></div></div><dialog #drawer aria-label="Paloma menu" (close)="menu.focus()" (window:resize)="dismissDesktop(drawer, menu)" (click)="dismissBackdrop($event, drawer)" class="fixed inset-y-0 right-0 left-auto m-0 h-dvh max-h-none w-[min(86vw,23rem)] max-w-none overflow-y-auto border-0 p-5 transition-transform duration-300 starting:translate-x-full motion-reduce:transition-none backdrop:bg-black/55 bg-[#fcf8ed] text-[#383d29]"><div class="flex items-center justify-between border-b border-current/25 pb-3"><strong class="text-xl">Paloma</strong><button type="button" autofocus aria-label="Close menu" (click)="drawer.close()" class="size-11 cursor-pointer text-3xl">×</button></div><nav aria-label="Mobile" class="grid"><a href="#rooms" (click)="navigate($event, 'Rooms'); drawer.close()" [attr.aria-current]="selected === 'Rooms' ? 'page' : null" class="inline-flex min-h-11 items-center whitespace-nowrap border-b border-current/20 py-4 font-semibold">Rooms</a><a href="#dining" (click)="navigate($event, 'Dining'); drawer.close()" [attr.aria-current]="selected === 'Dining' ? 'page' : null" class="inline-flex min-h-11 items-center whitespace-nowrap border-b border-current/20 py-4 font-semibold">Dining</a><a href="#garden" (click)="navigate($event, 'Garden'); drawer.close()" [attr.aria-current]="selected === 'Garden' ? 'page' : null" class="inline-flex min-h-11 items-center whitespace-nowrap border-b border-current/20 py-4 font-semibold">Garden</a><a href="#reserve-a-room" (click)="navigate($event, 'Reserve a room'); drawer.close()" [attr.aria-current]="selected === 'Reserve a room' ? 'page' : null" class="inline-flex min-h-11 items-center whitespace-nowrap border-b border-current/20 py-4 font-semibold">Reserve a room</a></nav></dialog></header>
  `,
})
export class PalomaFixedNavbarComponent {
selected = 'Rooms';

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
onScroll(event: Event): void { this.scrolled = ((event.currentTarget as Window | null)?.scrollY ?? 0) > 12; }
}
