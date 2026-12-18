import { Component } from '@angular/core';

@Component({
  selector: 'app-studio-nami-fixed-navbar',
  standalone: true,
  template: `
<header dir="ltr" (window:scroll)="onScroll($event)" [attr.data-scrolled]="scrolled" class="fixed z-50 inset-x-3 top-3 mx-auto max-w-7xl rounded-full shadow-sm bg-[#eef6f5] text-[#193f48] data-[scrolled=true]:bg-[#eef6f5]/75 data-[scrolled=true]:backdrop-blur-xl"><div class="mx-auto flex min-h-[70px] max-w-[90rem] items-center justify-between gap-3 px-4 lg:gap-7 lg:px-8"><div class="flex items-center gap-5"><a href="#say-hello" (click)="navigate($event, 'Say hello')" [attr.aria-current]="selected === 'Say hello' ? 'page' : null" class="inline-flex min-h-11 items-center whitespace-nowrap hidden px-5 text-sm font-semibold sm:inline-flex rounded-full border border-[#41646b]">Say hello</a><nav aria-label="Primary" class="hidden items-center gap-5 lg:flex"><a href="#work" (click)="navigate($event, 'Work')" [attr.aria-current]="selected === 'Work' ? 'page' : null" class="inline-flex min-h-11 items-center whitespace-nowrap text-sm font-medium hover:underline underline-offset-4 aria-[current=page]:underline">Work</a><a href="#approach" (click)="navigate($event, 'Approach')" [attr.aria-current]="selected === 'Approach' ? 'page' : null" class="inline-flex min-h-11 items-center whitespace-nowrap text-sm font-medium hover:underline underline-offset-4 aria-[current=page]:underline">Approach</a><a href="#people" (click)="navigate($event, 'People')" [attr.aria-current]="selected === 'People' ? 'page' : null" class="inline-flex min-h-11 items-center whitespace-nowrap text-sm font-medium hover:underline underline-offset-4 aria-[current=page]:underline">People</a></nav><button #menu type="button" aria-label="Open menu" [attr.aria-expanded]="drawer.open" (click)="drawer.showModal()" class="grid size-11 shrink-0 place-items-center rounded-full hover:bg-current/10 lg:hidden"><svg aria-hidden="true" viewBox="0 0 24 24" class="size-5 fill-none stroke-current stroke-2"><path d="M3 8h18M7 15h14"/></svg></button></div><a href="#work" (click)="navigate($event, 'Work')" [attr.aria-current]="selected === 'Work' ? 'page' : null" class="inline-flex min-h-11 items-center whitespace-nowrap text-2xl tracking-tight font-semibold gap-2"><span aria-hidden="true">◒</span>Studio Nami</a></div><dialog #drawer aria-label="Studio Nami menu" (close)="menu.focus()" (window:resize)="dismissDesktop(drawer, menu)" (click)="dismissBackdrop($event, drawer)" class="fixed inset-y-0 right-0 left-auto m-0 h-dvh max-h-none w-[min(86vw,23rem)] max-w-none overflow-y-auto border-0 p-5 transition-transform duration-300 starting:translate-x-full motion-reduce:transition-none backdrop:bg-black/55 bg-[#eef6f5] text-[#193f48]"><div class="flex items-center justify-between border-b border-current/25 pb-3"><strong class="text-xl">Studio Nami</strong><button type="button" autofocus aria-label="Close menu" (click)="drawer.close()" class="size-11 cursor-pointer text-3xl">×</button></div><nav aria-label="Mobile" class="grid"><a href="#work" (click)="navigate($event, 'Work'); drawer.close()" [attr.aria-current]="selected === 'Work' ? 'page' : null" class="inline-flex min-h-11 items-center whitespace-nowrap border-b border-current/20 py-4 font-semibold">Work</a><a href="#approach" (click)="navigate($event, 'Approach'); drawer.close()" [attr.aria-current]="selected === 'Approach' ? 'page' : null" class="inline-flex min-h-11 items-center whitespace-nowrap border-b border-current/20 py-4 font-semibold">Approach</a><a href="#people" (click)="navigate($event, 'People'); drawer.close()" [attr.aria-current]="selected === 'People' ? 'page' : null" class="inline-flex min-h-11 items-center whitespace-nowrap border-b border-current/20 py-4 font-semibold">People</a><a href="#say-hello" (click)="navigate($event, 'Say hello'); drawer.close()" [attr.aria-current]="selected === 'Say hello' ? 'page' : null" class="inline-flex min-h-11 items-center whitespace-nowrap border-b border-current/20 py-4 font-semibold">Say hello</a></nav></dialog></header>
  `,
})
export class StudioNamiFixedNavbarComponent {
selected = 'Work';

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
