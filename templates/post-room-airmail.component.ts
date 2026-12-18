import { Component } from '@angular/core';

@Component({
  selector: 'app-post-room-airmail',
  standalone: true,
  template: `
<section class="min-w-0 bg-[#d4e0e5] p-6 text-[#304954]" ><div class="mx-auto grid max-w-3xl gap-4 border-4 border-dashed border-[#ac5a47] bg-[#fff5dd] p-6 sm:grid-cols-2" ><div class="" ><p class="font-mono text-xs uppercase tracking-[.14em]" >Air mail / fortnightly</p><h2 class="mt-3 font-serif text-3xl italic" >Letters from the quay.</h2></div><form (submit)="submit($event)" class="mt-4 flex flex-wrap items-end gap-2" ><label class="grid min-w-0 flex-1 gap-1 text-xs font-semibold" >Email address<input required name="email" autocomplete="email" type="email" class="w-full rounded-md border border-black/30 bg-white px-3 py-2.5 text-gray-950"></label><button class="rounded-md border border-current px-4 py-2 font-semibold" type="submit">Sign up</button><p class="basis-full text-sm" role="status" hidden data-form-message>Your address is ready to subscribe.</p></form></div></section>
  `,
})
export class PostRoomAirmailComponent {
  protected submit(event: Event): void {
    event.preventDefault();
    const form = event.currentTarget as HTMLFormElement;
    const message = form.querySelector<HTMLElement>('[data-form-message]');
    if (message) message.hidden = false;
  }

}
