import { Component } from '@angular/core';

@Component({
  selector: 'app-facet-studio-fixed-nav',
  standalone: true,
  template: `
<header dir="ltr" (window:scroll)="scrolled=window.scrollY>12" [attr.data-scrolled]="scrolled" class="fixed z-50 inset-x-3 top-2.5 mx-auto max-w-[95rem] rounded-2xl border border-slate-200 bg-white text-[#162039] data-[scrolled=true]:bg-white/75 data-[scrolled=true]:backdrop-blur-xl"><div class="mx-auto flex min-h-16 max-w-[90rem] items-center justify-between gap-3 px-4 text-sm lg:gap-7 lg:px-7"><a href="#overview" (click)="navigate($event, 'Services')" class="inline-flex shrink-0 items-center gap-2.5 text-xl font-extrabold tracking-tight"><span class="grid size-9 rotate-6 place-items-center rounded-xl bg-[#243252] text-xl text-[#d9e2ff]">✳</span>Facet Studio</a><nav aria-label="Primary" class="hidden items-center gap-5 lg:flex"><a href="#services" (click)="navigate($event, 'Services')" [attr.aria-current]="selected === 'Services' ? 'page' : null" class="inline-flex items-center whitespace-nowrap transition-colors px-2 py-2 hover:text-indigo-700 aria-[current=page]:font-bold">Services</a><a href="#projects" (click)="navigate($event, 'Projects')" [attr.aria-current]="selected === 'Projects' ? 'page' : null" class="inline-flex items-center whitespace-nowrap transition-colors px-2 py-2 hover:text-indigo-700 aria-[current=page]:font-bold">Projects</a><a href="#about" (click)="navigate($event, 'About')" [attr.aria-current]="selected === 'About' ? 'page' : null" class="inline-flex items-center whitespace-nowrap transition-colors px-2 py-2 hover:text-indigo-700 aria-[current=page]:font-bold">About</a><a href="#contact" (click)="navigate($event, 'Contact')" [attr.aria-current]="selected === 'Contact' ? 'page' : null" class="inline-flex items-center whitespace-nowrap transition-colors px-2 py-2 hover:text-indigo-700 aria-[current=page]:font-bold">Contact</a></nav><div class="flex items-center gap-2"><a href="#work-with-us" (click)="navigate($event, 'Work with us')" [attr.aria-current]="selected === 'Work with us' ? 'page' : null" class="inline-flex items-center whitespace-nowrap transition-colors hidden min-h-10 px-5 font-semibold sm:inline-flex bg-[#17243d] text-white rounded-xl">Work with us</a><button #menu type="button" aria-label="Open menu" [attr.aria-expanded]="drawer.open" (click)="drawer.showModal()" class="grid size-11 shrink-0 place-items-center lg:hidden"><svg aria-hidden="true" viewBox="0 0 24 24" class="size-5 fill-none stroke-current stroke-2"><path d="M3 8h18M7 15h14"/></svg></button></div></div><dialog #drawer aria-label="Facet Studio menu" (close)="menu.focus()" (window:resize)="dismissDesktop(drawer, menu)" (click)="dismissBackdrop($event, drawer)" class="fixed inset-y-0 right-0 left-auto m-0 h-dvh max-h-none w-[min(86vw,23rem)] max-w-none overflow-y-auto border-0 p-5 transition-transform duration-300 starting:translate-x-full motion-reduce:transition-none backdrop:bg-black/55 bg-white text-[#162039]"><div class="flex items-center justify-between border-b border-current/25 pb-3"><strong class="text-xl">Facet Studio</strong><button type="button" autofocus aria-label="Close menu" (click)="drawer.close()" class="size-11 cursor-pointer text-3xl">×</button></div><nav aria-label="Mobile" class="grid"><a href="#services" (click)="navigate($event, 'Services'); drawer.close()" [attr.aria-current]="selected === 'Services' ? 'page' : null" class="inline-flex items-center whitespace-nowrap transition-colors border-b border-current/20 py-4 font-semibold">Services</a><a href="#projects" (click)="navigate($event, 'Projects'); drawer.close()" [attr.aria-current]="selected === 'Projects' ? 'page' : null" class="inline-flex items-center whitespace-nowrap transition-colors border-b border-current/20 py-4 font-semibold">Projects</a><a href="#about" (click)="navigate($event, 'About'); drawer.close()" [attr.aria-current]="selected === 'About' ? 'page' : null" class="inline-flex items-center whitespace-nowrap transition-colors border-b border-current/20 py-4 font-semibold">About</a><a href="#contact" (click)="navigate($event, 'Contact'); drawer.close()" [attr.aria-current]="selected === 'Contact' ? 'page' : null" class="inline-flex items-center whitespace-nowrap transition-colors border-b border-current/20 py-4 font-semibold">Contact</a><a href="#work-with-us" (click)="navigate($event, 'Work with us'); drawer.close()" [attr.aria-current]="selected === 'Work with us' ? 'page' : null" class="inline-flex items-center whitespace-nowrap transition-colors border-b border-current/20 py-4 font-semibold">Work with us</a></nav></dialog></header>
  `,
})
export class FacetStudioFixedNavComponent {
selected = 'Services';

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
