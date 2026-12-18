import { Component } from '@angular/core';

@Component({
  selector: 'app-terra-office-fixed-nav',
  standalone: true,
  template: `
<header dir="ltr" (window:scroll)="scrolled=window.scrollY>12" [attr.data-scrolled]="scrolled" class="fixed z-50 inset-x-3 top-3 mx-auto max-w-7xl rounded-full border border-[#dddccc] shadow-sm bg-[#faf6ee] text-[#252d25] data-[scrolled=true]:bg-[#faf6ee]/75 data-[scrolled=true]:backdrop-blur-xl"><div class="mx-auto flex min-h-16 max-w-[90rem] items-center justify-between gap-3 px-4 text-sm lg:gap-7 lg:px-7"><a href="#overview" (click)="navigate($event, 'Overview')" class="inline-flex shrink-0 items-center gap-2.5 text-lg font-semibold tracking-tight"><span class="grid size-10 place-items-center rounded-full bg-[#2f4234] font-serif text-2xl italic text-[#faf5df]">t.</span>Terra Office</a><nav aria-label="Primary" class="hidden items-center gap-1 lg:flex"><a href="#overview" (click)="navigate($event, 'Overview')" [attr.aria-current]="selected === 'Overview' ? 'page' : null" class="inline-flex items-center whitespace-nowrap transition-colors rounded-full px-4 py-2 hover:bg-black/5 aria-[current=page]:bg-[#e5e4d7]">Overview</a><a href="#work" (click)="navigate($event, 'Work')" [attr.aria-current]="selected === 'Work' ? 'page' : null" class="inline-flex items-center whitespace-nowrap transition-colors rounded-full px-4 py-2 hover:bg-black/5 aria-[current=page]:bg-[#e5e4d7]">Work</a><a href="#practice" (click)="navigate($event, 'Practice')" [attr.aria-current]="selected === 'Practice' ? 'page' : null" class="inline-flex items-center whitespace-nowrap transition-colors rounded-full px-4 py-2 hover:bg-black/5 aria-[current=page]:bg-[#e5e4d7]">Practice</a><a href="#contact" (click)="navigate($event, 'Contact')" [attr.aria-current]="selected === 'Contact' ? 'page' : null" class="inline-flex items-center whitespace-nowrap transition-colors rounded-full px-4 py-2 hover:bg-black/5 aria-[current=page]:bg-[#e5e4d7]">Contact</a></nav><div class="flex items-center gap-2"><a href="#start-a-project" (click)="navigate($event, 'Start a project')" [attr.aria-current]="selected === 'Start a project' ? 'page' : null" class="inline-flex items-center whitespace-nowrap transition-colors hidden min-h-10 px-5 font-semibold sm:inline-flex bg-[#ae5235] text-white rounded-full">Start a project</a><button #menu type="button" aria-label="Open menu" [attr.aria-expanded]="drawer.open" (click)="drawer.showModal()" class="grid size-11 shrink-0 place-items-center rounded-full bg-[#27362c] text-white"><svg aria-hidden="true" viewBox="0 0 24 24" class="size-5 fill-none stroke-current stroke-2"><path d="M3 8h18M7 15h14"/></svg></button></div></div><dialog #drawer aria-label="Terra Office menu" (close)="menu.focus()" (window:resize)="dismissDesktop(drawer, menu)" (click)="dismissBackdrop($event, drawer)" class="fixed inset-y-0 right-0 left-auto m-0 h-dvh max-h-none w-[min(86vw,23rem)] max-w-none overflow-y-auto border-0 p-5 transition-transform duration-300 starting:translate-x-full motion-reduce:transition-none backdrop:bg-black/55 bg-[#faf6ee] text-[#252d25]"><div class="flex items-center justify-between border-b border-current/25 pb-3"><strong class="text-xl">Terra Office</strong><button type="button" autofocus aria-label="Close menu" (click)="drawer.close()" class="size-11 cursor-pointer text-3xl">×</button></div><nav aria-label="Mobile" class="grid"><a href="#overview" (click)="navigate($event, 'Overview'); drawer.close()" [attr.aria-current]="selected === 'Overview' ? 'page' : null" class="inline-flex items-center whitespace-nowrap transition-colors border-b border-current/20 py-4 font-semibold">Overview</a><a href="#work" (click)="navigate($event, 'Work'); drawer.close()" [attr.aria-current]="selected === 'Work' ? 'page' : null" class="inline-flex items-center whitespace-nowrap transition-colors border-b border-current/20 py-4 font-semibold">Work</a><a href="#practice" (click)="navigate($event, 'Practice'); drawer.close()" [attr.aria-current]="selected === 'Practice' ? 'page' : null" class="inline-flex items-center whitespace-nowrap transition-colors border-b border-current/20 py-4 font-semibold">Practice</a><a href="#contact" (click)="navigate($event, 'Contact'); drawer.close()" [attr.aria-current]="selected === 'Contact' ? 'page' : null" class="inline-flex items-center whitespace-nowrap transition-colors border-b border-current/20 py-4 font-semibold">Contact</a><a href="#start-a-project" (click)="navigate($event, 'Start a project'); drawer.close()" [attr.aria-current]="selected === 'Start a project' ? 'page' : null" class="inline-flex items-center whitespace-nowrap transition-colors border-b border-current/20 py-4 font-semibold">Start a project</a></nav></dialog></header>
  `,
})
export class TerraOfficeFixedNavComponent {
selected = 'Overview';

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
