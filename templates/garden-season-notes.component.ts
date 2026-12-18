import { Component } from '@angular/core';

@Component({
  selector: 'app-garden-season-notes',
  standalone: true,
  template: `
<section class="bg-gradient-to-br from-violet-100 via-stone-50 to-teal-100 px-5 py-16 text-center text-zinc-900"><p class="font-mono text-xs uppercase tracking-widest">Dispatch / Every Thursday</p><h2 class="mx-auto mt-5 max-w-lg text-4xl font-semibold tracking-tight sm:text-6xl">A good week<br>for a long read.</h2><p class="mx-auto mt-4 max-w-sm text-sm text-zinc-600">One studio visit, one essay and something worth keeping for the weekend.</p><form (submit)="$event.preventDefault(); joined = true" class="mx-auto mt-7 flex max-w-md flex-wrap gap-2 rounded-2xl bg-white p-2 shadow-sm"><input required type="email" aria-label="Email address" placeholder="Email address" class="min-w-0 flex-[1_1_10rem] rounded-xl px-3 py-2"><button class="grow rounded-xl bg-teal-300 px-4 py-2 font-medium text-teal-950">Join the list →</button></form><p aria-live="polite" class="mt-4 text-xs text-zinc-700" [textContent]="joined ? 'Thanks for reading. Your email was accepted in this demo.' : 'A five-minute read. Delivered weekly.'">A five-minute read. Delivered weekly.</p></section>
  `,
})
export class GardenSeasonNotesComponent {
joined = false;
}
