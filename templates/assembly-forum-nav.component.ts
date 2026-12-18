import { Component } from '@angular/core';

@Component({
  selector: 'app-assembly-forum-nav',
  standalone: true,
  template: `
<header dir="ltr" class="fixed z-50 inset-x-0 top-0 border-b border-current/20 bg-[#191c28] text-[#f1f3fd]"><div class="mx-auto flex min-h-[68px] max-w-[90rem] items-center gap-3 px-4 lg:px-7"><a href="#home" class="inline-flex shrink-0 items-center gap-2 text-2xl tracking-tight font-bold" (click)="navigate($event, 'Home')"><span aria-hidden="true">◈</span>Relay</a><div class="ml-auto flex items-center gap-3 lg:gap-5"><div class="relative hidden lg:block"><details class="group"><summary class="cursor-pointer rounded px-2 py-2">Products</summary><div class="absolute inset-x-3 top-full z-10 grid grid-cols-3 gap-4 rounded-b-2xl border border-violet-200 bg-white p-5 shadow-xl"><div class="grid content-start gap-2"><p class="text-xs font-bold uppercase tracking-widest text-violet-700">Build</p><a href="#workflows" class="inline-flex min-h-10 items-center rounded-sm px-1.5 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 " (click)="navigate($event, 'Workflows')">Workflows</a><a href="#webhooks" class="inline-flex min-h-10 items-center rounded-sm px-1.5 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 " (click)="navigate($event, 'Webhooks')">Webhooks</a></div><div class="grid content-start gap-2"><p class="text-xs font-bold uppercase tracking-widest text-violet-700">Operate</p><a href="#monitoring" class="inline-flex min-h-10 items-center rounded-sm px-1.5 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 " (click)="navigate($event, 'Monitoring')">Monitoring</a><a href="#event-history" class="inline-flex min-h-10 items-center rounded-sm px-1.5 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 " (click)="navigate($event, 'Event history')">Event history</a></div><p class="rounded-xl bg-violet-100 p-4">Read the workflow quickstart to ship your first integration.</p></div></details></div><nav aria-label="Primary" class="hidden items-center gap-3 text-sm font-medium xl:gap-6 lg:flex"><a href="#integrations" class="inline-flex min-h-11 items-center whitespace-nowrap underline-offset-4 hover:underline" (click)="navigate($event, 'Integrations')">Integrations</a><a href="#developers" class="inline-flex min-h-11 items-center whitespace-nowrap underline-offset-4 hover:underline" (click)="navigate($event, 'Developers')">Developers</a><a href="#pricing" class="inline-flex min-h-11 items-center whitespace-nowrap underline-offset-4 hover:underline" (click)="navigate($event, 'Pricing')">Pricing</a></nav><a href="#start-building" class="hidden shrink-0 items-center rounded-full bg-[#b7c7ff] px-4 py-2.5 text-sm font-semibold text-slate-950 lg:inline-flex" (click)="navigate($event, 'Start building')">Start building</a><button #menu type="button" class="inline-flex min-h-11 items-center gap-2 rounded-full border border-current/20 px-3 text-sm lg:hidden" aria-haspopup="dialog" aria-controls="assembly-forum-nav-menu" aria-expanded="false" [attr.aria-expanded]="drawer.open" (click)="drawer.showModal()">Menu <span class="text-xl leading-none" aria-hidden="true">≡</span></button></div></div><dialog #drawer id="assembly-forum-nav-menu" aria-label="Relay menu" dir="ltr" (close)="menu.focus()" (window:resize)="dismissDesktop(drawer, menu)" (click)="dismissBackdrop($event, drawer)" class="fixed inset-y-0 right-0 left-auto m-0 h-dvh max-h-none w-[min(86vw,23rem)] max-w-none translate-x-0 overflow-y-auto border-0 p-0 shadow-2xl transition-transform duration-300 backdrop:bg-black/55 starting:translate-x-full motion-reduce:transition-none lg:hidden bg-[#191c28] text-[#f1f3fd]">
<div class="flex min-h-18 items-center justify-between gap-3 border-b border-current/20 px-5"><strong class="text-lg">Relay</strong><button type="button" autofocus (click)="drawer.close()" class="min-h-11 rounded-sm px-3 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 bg-[#5435b2] text-white">Close <span aria-hidden="true">×</span></button></div>
<nav aria-label="Mobile" class="grid px-5 py-3"><a href="#products" (click)="navigate($event, 'Products'); drawer.close()" class="flex min-h-14 items-center justify-between border-b border-current/20 py-2 font-semibold hover:underline focus-visible:outline-2">Products <span aria-hidden="true">→</span></a><a href="#integrations" (click)="navigate($event, 'Integrations'); drawer.close()" class="flex min-h-14 items-center justify-between border-b border-current/20 py-2 font-semibold hover:underline focus-visible:outline-2">Integrations <span aria-hidden="true">→</span></a><a href="#developers" (click)="navigate($event, 'Developers'); drawer.close()" class="flex min-h-14 items-center justify-between border-b border-current/20 py-2 font-semibold hover:underline focus-visible:outline-2">Developers <span aria-hidden="true">→</span></a><a href="#pricing" (click)="navigate($event, 'Pricing'); drawer.close()" class="flex min-h-14 items-center justify-between border-b border-current/20 py-2 font-semibold hover:underline focus-visible:outline-2">Pricing <span aria-hidden="true">→</span></a><a href="#start-building" (click)="navigate($event, 'Start building'); drawer.close()" class="flex min-h-14 items-center justify-between border-b border-current/20 py-2 font-semibold hover:underline focus-visible:outline-2">Start building <span aria-hidden="true">→</span></a></nav></dialog><p role="status" hidden [hidden]="!selected" [textContent]="selected" class="px-4 py-2 text-xs"></p></header>
  `,
})
export class AssemblyForumNavComponent {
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
