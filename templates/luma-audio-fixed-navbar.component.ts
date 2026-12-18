import { Component } from '@angular/core';

@Component({
  selector: 'app-luma-audio-fixed-navbar',
  standalone: true,
  template: `
<header dir="ltr" class="fixed z-50 inset-x-0 top-0 bg-[#251e35] text-[#f9f2ff]"><div class="mx-auto flex min-h-[70px] max-w-[90rem] items-center justify-between gap-3 px-4 lg:gap-7 lg:px-8"><a href="#listen" (click)="navigate($event, 'Listen')" [attr.aria-current]="selected === 'Listen' ? 'page' : null" class="inline-flex min-h-11 items-center whitespace-nowrap font-bold tracking-tighter text-2xl gap-2"><span aria-hidden="true">≋</span>Luma Audio</a><div class="hidden h-7 w-px bg-white/25 lg:block"></div><nav aria-label="Primary" class="hidden items-center gap-5 lg:flex"><a href="#listen" (click)="navigate($event, 'Listen')" [attr.aria-current]="selected === 'Listen' ? 'page' : null" class="inline-flex min-h-11 items-center whitespace-nowrap text-sm font-medium hover:underline underline-offset-4 aria-[current=page]:underline">Listen</a><a href="#schedule" (click)="navigate($event, 'Schedule')" [attr.aria-current]="selected === 'Schedule' ? 'page' : null" class="inline-flex min-h-11 items-center whitespace-nowrap text-sm font-medium hover:underline underline-offset-4 aria-[current=page]:underline">Schedule</a><a href="#archive" (click)="navigate($event, 'Archive')" [attr.aria-current]="selected === 'Archive' ? 'page' : null" class="inline-flex min-h-11 items-center whitespace-nowrap text-sm font-medium hover:underline underline-offset-4 aria-[current=page]:underline">Archive</a></nav><div class="ml-auto flex items-center gap-2"><a href="#play-live" (click)="navigate($event, 'Play live')" [attr.aria-current]="selected === 'Play live' ? 'page' : null" class="inline-flex min-h-11 items-center whitespace-nowrap hidden px-5 text-sm font-semibold sm:inline-flex rounded-full bg-[#ebc5ff] text-[#34203e]">Play live</a><button #menu type="button" aria-label="Open menu" [attr.aria-expanded]="drawer.open" (click)="drawer.showModal()" class="grid size-11 shrink-0 place-items-center rounded-full hover:bg-current/10 lg:hidden"><svg aria-hidden="true" viewBox="0 0 24 24" class="size-5 fill-none stroke-current stroke-2"><path d="M3 8h18M7 15h14"/></svg></button></div></div><dialog #drawer aria-label="Luma Audio menu" (close)="menu.focus()" (window:resize)="dismissDesktop(drawer, menu)" (click)="dismissBackdrop($event, drawer)" class="fixed inset-y-0 right-0 left-auto m-0 h-dvh max-h-none w-[min(86vw,23rem)] max-w-none overflow-y-auto border-0 p-5 transition-transform duration-300 starting:translate-x-full motion-reduce:transition-none backdrop:bg-black/55 bg-[#251e35] text-[#f9f2ff]"><div class="flex items-center justify-between border-b border-current/25 pb-3"><strong class="text-xl">Luma Audio</strong><button type="button" autofocus aria-label="Close menu" (click)="drawer.close()" class="size-11 cursor-pointer text-3xl">×</button></div><nav aria-label="Mobile" class="grid"><a href="#listen" (click)="navigate($event, 'Listen'); drawer.close()" [attr.aria-current]="selected === 'Listen' ? 'page' : null" class="inline-flex min-h-11 items-center whitespace-nowrap border-b border-current/20 py-4 font-semibold">Listen</a><a href="#schedule" (click)="navigate($event, 'Schedule'); drawer.close()" [attr.aria-current]="selected === 'Schedule' ? 'page' : null" class="inline-flex min-h-11 items-center whitespace-nowrap border-b border-current/20 py-4 font-semibold">Schedule</a><a href="#archive" (click)="navigate($event, 'Archive'); drawer.close()" [attr.aria-current]="selected === 'Archive' ? 'page' : null" class="inline-flex min-h-11 items-center whitespace-nowrap border-b border-current/20 py-4 font-semibold">Archive</a><a href="#play-live" (click)="navigate($event, 'Play live'); drawer.close()" [attr.aria-current]="selected === 'Play live' ? 'page' : null" class="inline-flex min-h-11 items-center whitespace-nowrap border-b border-current/20 py-4 font-semibold">Play live</a></nav></dialog></header>
  `,
})
export class LumaAudioFixedNavbarComponent {
selected = 'Listen';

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
