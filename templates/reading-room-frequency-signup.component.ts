import { Component } from '@angular/core';

@Component({
  selector: 'app-reading-room-frequency-signup',
  standalone: true,
  template: `
<section class="flow-root min-w-0 bg-[#dce3f0] text-[#2a3954]"><div class="grid gap-4 p-5 sm:grid-cols-[.9fr_1fr] sm:p-8"><div><p class="text-xs font-bold uppercase tracking-widest">Reading room dispatch</p><h2 class="mt-2 font-serif text-4xl leading-none tracking-tight sm:text-5xl">A letter worth keeping</h2><p class="mt-3 max-w-md text-sm leading-relaxed">New essays and independent publications from the reading room.</p></div><form class="grid gap-3 border-current/25 sm:border-l sm:pl-4" (submit)="join($event)"><label class="grid gap-1 text-sm font-bold">Email <input required type="email" autocomplete="email" class="w-full min-w-0 rounded-md border border-current/30 bg-transparent px-3 py-2 text-sm outline-offset-2" placeholder="name@example.com"></label><fieldset class="flex flex-wrap gap-3 text-xs"><legend class="font-bold">Frequency</legend><label><input checked name="frequency" type="radio"> Weekly</label><label><input name="frequency" type="radio"> Monthly</label></fieldset><button class="justify-self-start rounded bg-[#34466e] px-3 py-2 text-sm font-bold text-white">Subscribe</button><p role="status" [textContent]="status" class="py-2 text-sm font-semibold"></p></form></div></section>
  `,
})
export class ReadingRoomFrequencySignupComponent {
status = ''; join(event: Event): void { event.preventDefault(); this.status = 'Subscription details checked in this preview.'; }
}
