import { Component } from '@angular/core';

@Component({
  selector: 'app-casa-forma-fixed-nav',
  standalone: true,
  template: `
<header dir="ltr" class="fixed z-50 inset-x-0 top-0 border-y border-stone-300 bg-[#fffdf9] text-[#262a24]"><div class="mx-auto flex min-h-16 max-w-[90rem] items-center justify-between gap-3 px-4 text-sm lg:gap-7 lg:px-7"><a href="#overview" (click)="navigate($event, 'Collection')" class="inline-flex shrink-0 items-center gap-2.5 text-2xl tracking-[-.06em] font-serif">CASA FORMA</a><nav aria-label="Primary" class="hidden items-center gap-8 lg:flex"><a href="#collection" (click)="navigate($event, 'Collection')" [attr.aria-current]="selected === 'Collection' ? 'page' : null" class="inline-flex items-center whitespace-nowrap transition-colors border-b-2 border-transparent py-1 hover:border-stone-300 aria-[current=page]:border-current">Collection</a><a href="#spaces" (click)="navigate($event, 'Spaces')" [attr.aria-current]="selected === 'Spaces' ? 'page' : null" class="inline-flex items-center whitespace-nowrap transition-colors border-b-2 border-transparent py-1 hover:border-stone-300 aria-[current=page]:border-current">Spaces</a><a href="#journal" (click)="navigate($event, 'Journal')" [attr.aria-current]="selected === 'Journal' ? 'page' : null" class="inline-flex items-center whitespace-nowrap transition-colors border-b-2 border-transparent py-1 hover:border-stone-300 aria-[current=page]:border-current">Journal</a><a href="#stockists" (click)="navigate($event, 'Stockists')" [attr.aria-current]="selected === 'Stockists' ? 'page' : null" class="inline-flex items-center whitespace-nowrap transition-colors border-b-2 border-transparent py-1 hover:border-stone-300 aria-[current=page]:border-current">Stockists</a></nav><div class="flex items-center gap-2"><a href="#book-a-visit" (click)="navigate($event, 'Book a visit')" [attr.aria-current]="selected === 'Book a visit' ? 'page' : null" class="inline-flex items-center whitespace-nowrap transition-colors hidden min-h-10 px-5 font-semibold sm:inline-flex border border-current rounded-full">Book a visit</a><button #menu type="button" aria-label="Open menu" [attr.aria-expanded]="drawer.open" (click)="drawer.showModal()" class="grid size-11 shrink-0 place-items-center lg:hidden"><svg aria-hidden="true" viewBox="0 0 24 24" class="size-5 fill-none stroke-current stroke-2"><path d="M3 8h18M7 15h14"/></svg></button></div></div><dialog #drawer aria-label="CASA FORMA menu" (close)="menu.focus()" (window:resize)="dismissDesktop(drawer, menu)" (click)="dismissBackdrop($event, drawer)" class="fixed inset-y-0 right-0 left-auto m-0 h-dvh max-h-none w-[min(86vw,23rem)] max-w-none overflow-y-auto border-0 p-5 transition-transform duration-300 starting:translate-x-full motion-reduce:transition-none backdrop:bg-black/55 bg-[#fffdf9] text-[#262a24]"><div class="flex items-center justify-between border-b border-current/25 pb-3"><strong class="text-xl">CASA FORMA</strong><button type="button" autofocus aria-label="Close menu" (click)="drawer.close()" class="size-11 cursor-pointer text-3xl">×</button></div><nav aria-label="Mobile" class="grid"><a href="#collection" (click)="navigate($event, 'Collection'); drawer.close()" [attr.aria-current]="selected === 'Collection' ? 'page' : null" class="inline-flex items-center whitespace-nowrap transition-colors border-b border-current/20 py-4 font-semibold">Collection</a><a href="#spaces" (click)="navigate($event, 'Spaces'); drawer.close()" [attr.aria-current]="selected === 'Spaces' ? 'page' : null" class="inline-flex items-center whitespace-nowrap transition-colors border-b border-current/20 py-4 font-semibold">Spaces</a><a href="#journal" (click)="navigate($event, 'Journal'); drawer.close()" [attr.aria-current]="selected === 'Journal' ? 'page' : null" class="inline-flex items-center whitespace-nowrap transition-colors border-b border-current/20 py-4 font-semibold">Journal</a><a href="#stockists" (click)="navigate($event, 'Stockists'); drawer.close()" [attr.aria-current]="selected === 'Stockists' ? 'page' : null" class="inline-flex items-center whitespace-nowrap transition-colors border-b border-current/20 py-4 font-semibold">Stockists</a><a href="#book-a-visit" (click)="navigate($event, 'Book a visit'); drawer.close()" [attr.aria-current]="selected === 'Book a visit' ? 'page' : null" class="inline-flex items-center whitespace-nowrap transition-colors border-b border-current/20 py-4 font-semibold">Book a visit</a></nav></dialog></header>
  `,
})
export class CasaFormaFixedNavComponent {
selected = 'Collection';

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
window = window;
}
