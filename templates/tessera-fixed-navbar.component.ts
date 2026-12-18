import { Component } from '@angular/core';

@Component({
  selector: 'app-tessera-fixed-navbar',
  standalone: true,
  template: `
<header dir="ltr" class="fixed z-50 inset-x-0 top-0 border-b border-[#decfc2] bg-[#fff9f2] text-[#462e2b]"><div class="mx-auto flex min-h-[70px] max-w-[90rem] items-center justify-between gap-3 px-4 lg:gap-7 lg:px-8"><div class="flex items-center gap-3"><a href="#objects" (click)="navigate($event, 'Objects')" [attr.aria-current]="selected === 'Objects' ? 'page' : null" class="inline-flex min-h-11 items-center whitespace-nowrap font-serif text-3xl tracking-tight gap-2"><span aria-hidden="true">❖</span>Tessera</a></div><div class="ml-auto flex items-center gap-7"><nav aria-label="Primary" class="hidden items-center gap-5 lg:flex"><a href="#objects" (click)="navigate($event, 'Objects')" [attr.aria-current]="selected === 'Objects' ? 'page' : null" class="inline-flex min-h-11 items-center whitespace-nowrap text-sm font-medium hover:underline underline-offset-4 aria-[current=page]:underline">Objects</a><a href="#textiles" (click)="navigate($event, 'Textiles')" [attr.aria-current]="selected === 'Textiles' ? 'page' : null" class="inline-flex min-h-11 items-center whitespace-nowrap text-sm font-medium hover:underline underline-offset-4 aria-[current=page]:underline">Textiles</a><a href="#glass" (click)="navigate($event, 'Glass')" [attr.aria-current]="selected === 'Glass' ? 'page' : null" class="inline-flex min-h-11 items-center whitespace-nowrap text-sm font-medium hover:underline underline-offset-4 aria-[current=page]:underline">Glass</a></nav><a href="#bag-(0)" (click)="navigate($event, 'Bag (0)')" [attr.aria-current]="selected === 'Bag (0)' ? 'page' : null" class="inline-flex min-h-11 items-center whitespace-nowrap hidden px-5 text-sm font-semibold sm:inline-flex border-l border-current/25">Bag (0)</a><button #menu type="button" aria-label="Open menu" [attr.aria-expanded]="drawer.open" (click)="drawer.showModal()" class="grid size-11 shrink-0 place-items-center rounded-full hover:bg-current/10 lg:hidden"><svg aria-hidden="true" viewBox="0 0 24 24" class="size-5 fill-none stroke-current stroke-2"><path d="M3 8h18M7 15h14"/></svg></button></div></div><dialog #drawer aria-label="Tessera menu" (close)="menu.focus()" (window:resize)="dismissDesktop(drawer, menu)" (click)="dismissBackdrop($event, drawer)" class="fixed inset-y-0 right-0 left-auto m-0 h-dvh max-h-none w-[min(86vw,23rem)] max-w-none overflow-y-auto border-0 p-5 transition-transform duration-300 starting:translate-x-full motion-reduce:transition-none backdrop:bg-black/55 bg-[#fff9f2] text-[#462e2b]"><div class="flex items-center justify-between border-b border-current/25 pb-3"><strong class="text-xl">Tessera</strong><button type="button" autofocus aria-label="Close menu" (click)="drawer.close()" class="size-11 cursor-pointer text-3xl">×</button></div><nav aria-label="Mobile" class="grid"><a href="#objects" (click)="navigate($event, 'Objects'); drawer.close()" [attr.aria-current]="selected === 'Objects' ? 'page' : null" class="inline-flex min-h-11 items-center whitespace-nowrap border-b border-current/20 py-4 font-semibold">Objects</a><a href="#textiles" (click)="navigate($event, 'Textiles'); drawer.close()" [attr.aria-current]="selected === 'Textiles' ? 'page' : null" class="inline-flex min-h-11 items-center whitespace-nowrap border-b border-current/20 py-4 font-semibold">Textiles</a><a href="#glass" (click)="navigate($event, 'Glass'); drawer.close()" [attr.aria-current]="selected === 'Glass' ? 'page' : null" class="inline-flex min-h-11 items-center whitespace-nowrap border-b border-current/20 py-4 font-semibold">Glass</a><a href="#bag-(0)" (click)="navigate($event, 'Bag (0)'); drawer.close()" [attr.aria-current]="selected === 'Bag (0)' ? 'page' : null" class="inline-flex min-h-11 items-center whitespace-nowrap border-b border-current/20 py-4 font-semibold">Bag (0)</a></nav></dialog></header>
  `,
})
export class TesseraFixedNavbarComponent {
selected = 'Objects';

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
