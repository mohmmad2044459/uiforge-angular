import { Component } from '@angular/core';

@Component({
  selector: 'app-night-support',
  standalone: true,
  template: `
<section dir='ltr' lang='en' class='grid items-center gap-8 p-6 md:grid-cols-2 md:p-12 bg-zinc-950 text-white'><aside><span aria-hidden='true' class='text-8xl text-sky-200'>∞</span><h2 class='text-4xl font-semibold tracking-tight md:text-5xl'>Need a hand?</h2><p class='mt-3'>Send us a note. We’ll reply by email.</p></aside><form (submit)="submit($event)" method='post' action='/api/contact/night-support' class='grid gap-4'><label class='min-w-0 text-sm'>Email address<input type='email' name='email' placeholder='you&#64;example.com' autocomplete='email' required class='mt-1 w-full rounded-lg border border-zinc-700 bg-zinc-900 p-3'></label><label class='min-w-0 text-sm'>Subject<input name='subject' placeholder='What’s this about?' required class='mt-1 w-full rounded-lg border border-zinc-700 bg-zinc-900 p-3'></label><label class='min-w-0 text-sm'>Message<textarea rows='2' name='message' placeholder='Describe the issue…' required class='mt-1 w-full rounded-lg border border-zinc-700 bg-zinc-900 p-3'></textarea></label><button type='submit' class='px-6 py-3 font-semibold rounded-lg bg-sky-200 text-black justify-self-start'>Contact support</button></form></section>
  `,
})
export class NightSupportComponent {
  protected submit(event: Event): void {
    event.preventDefault();
    const form = event.currentTarget as HTMLFormElement;
    const message = form.querySelector<HTMLElement>('[data-form-message]');
    if (message) message.hidden = false;
  }

}
