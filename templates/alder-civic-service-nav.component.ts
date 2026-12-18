import { Component } from '@angular/core';

@Component({
  selector: 'app-alder-civic-service-nav',
  standalone: true,
  template: `
<header dir="ltr" class="fixed inset-x-0 top-0 z-50 bg-[#121c36] text-[#f6f9ff]"><div class="flex min-h-16 items-center gap-3 border-b-2 border-[#6fe4ff] px-4 lg:gap-6 lg:px-8"><button #menu type="button" aria-label="Open menu" aria-haspopup="dialog" [attr.aria-expanded]="drawer.open" (click)="drawer.showModal()" class="grid size-11 shrink-0 cursor-pointer place-items-center rounded-md text-2xl lg:hidden">☰</button><a href="#download-map" class="cursor-pointer underline-offset-4 hover:underline focus-visible:outline-2 hidden px-4 py-2.5 text-sm font-bold lg:inline-flex bg-[#6fe4ff] text-slate-950 rounded-full" (click)="navigate($event, 'Download map')" [class.underline]="selected === 'Download map'">Download map</a><nav aria-label="Primary" class="hidden items-center gap-4 text-sm font-semibold lg:flex"><a href="#route-map" class="cursor-pointer underline-offset-4 hover:underline focus-visible:outline-2 px-1 py-3" (click)="navigate($event, 'Route Map')" [class.underline]="selected === 'Route Map'">Route Map</a><a href="#trailheads" class="cursor-pointer underline-offset-4 hover:underline focus-visible:outline-2 px-1 py-3" (click)="navigate($event, 'Trailheads')" [class.underline]="selected === 'Trailheads'">Trailheads</a><a href="#conditions" class="cursor-pointer underline-offset-4 hover:underline focus-visible:outline-2 px-1 py-3" (click)="navigate($event, 'Conditions')" [class.underline]="selected === 'Conditions'">Conditions</a><a href="#safety" class="cursor-pointer underline-offset-4 hover:underline focus-visible:outline-2 px-1 py-3" (click)="navigate($event, 'Safety')" [class.underline]="selected === 'Safety'">Safety</a></nav><div class="ml-auto"><a href="#home" class="cursor-pointer underline-offset-4 hover:underline focus-visible:outline-2 inline-flex items-center gap-2 whitespace-nowrap text-2xl font-bold tracking-tighter lg:text-3xl" (click)="navigate($event, 'Home')" [class.underline]="selected === 'Home'"><span aria-hidden="true" class="text-[#6fe4ff]">◭</span>Traverse</a></div></div><dialog #drawer aria-label="Traverse menu" (close)="menu.focus()" (window:resize)="dismissDesktop(drawer, menu)" (click)="dismissBackdrop($event, drawer)" class="fixed inset-y-0 right-0 left-auto m-0 h-dvh max-h-none w-[min(86vw,23rem)] max-w-none overflow-y-auto border-0 p-5 transition-transform duration-300 starting:translate-x-full motion-reduce:transition-none backdrop:bg-black/55 bg-[#121c36] text-[#f6f9ff]"><div class="flex items-center justify-between border-b border-current/25 pb-3"><strong class="text-xl">Traverse</strong><button type="button" autofocus aria-label="Close menu" (click)="drawer.close()" class="size-11 cursor-pointer text-3xl">×</button></div><nav aria-label="Mobile" class="grid"><a href="#route-map" class="cursor-pointer underline-offset-4 hover:underline focus-visible:outline-2 border-b border-current/20 py-4 font-semibold" (click)="navigate($event, 'Route Map'); drawer.close()" [class.underline]="selected === 'Route Map'">Route Map</a><a href="#trailheads" class="cursor-pointer underline-offset-4 hover:underline focus-visible:outline-2 border-b border-current/20 py-4 font-semibold" (click)="navigate($event, 'Trailheads'); drawer.close()" [class.underline]="selected === 'Trailheads'">Trailheads</a><a href="#conditions" class="cursor-pointer underline-offset-4 hover:underline focus-visible:outline-2 border-b border-current/20 py-4 font-semibold" (click)="navigate($event, 'Conditions'); drawer.close()" [class.underline]="selected === 'Conditions'">Conditions</a><a href="#safety" class="cursor-pointer underline-offset-4 hover:underline focus-visible:outline-2 border-b border-current/20 py-4 font-semibold" (click)="navigate($event, 'Safety'); drawer.close()" [class.underline]="selected === 'Safety'">Safety</a><a href="#download-map" class="cursor-pointer underline-offset-4 hover:underline focus-visible:outline-2 border-b border-current/20 py-4 font-semibold" (click)="navigate($event, 'Download map'); drawer.close()" [class.underline]="selected === 'Download map'">Download map</a></nav></dialog></header>
  `,
})
export class AlderCivicServiceNavComponent {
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
