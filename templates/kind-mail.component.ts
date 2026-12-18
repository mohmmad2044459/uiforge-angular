import { Component } from '@angular/core';

@Component({
  selector: 'app-kind-mail',
  standalone: true,
  template: `
<section dir='ltr' lang='en' class='grid items-center gap-8 p-6 md:grid-cols-2 md:p-12 bg-rose-50 text-rose-950'><aside class='text-center'><span aria-hidden='true' class='text-7xl text-rose-500'>✉</span><h2 class='text-5xl font-serif italic'>Say hello!</h2><p class='mt-3'>Questions, ideas or just a friendly note.</p></aside><form (submit)="submit($event)" method='post' action='/api/contact/kind-mail' class='grid gap-4'><div class='grid gap-4 sm:grid-cols-2'><label class='min-w-0 text-sm'>Full name<input name='name' placeholder='Your name' autocomplete='name' required class='mt-1 w-full rounded-lg border border-black/15 bg-white p-3'></label><label class='min-w-0 text-sm'>Email address<input type='email' name='email' placeholder='you&#64;example.com' autocomplete='email' required class='mt-1 w-full rounded-lg border border-black/15 bg-white p-3'></label></div><label class='min-w-0 text-sm'>Message<textarea rows='2' name='message' placeholder='How can we help?' required class='mt-1 w-full rounded-lg border border-black/15 bg-white p-3'></textarea></label><button type='submit' class='px-6 py-3 font-semibold rounded-full bg-rose-800 text-white'>Send my note</button></form></section>
  `,
})
export class KindMailComponent {
  protected submit(event: Event): void {
    event.preventDefault();
    const form = event.currentTarget as HTMLFormElement;
    const message = form.querySelector<HTMLElement>('[data-form-message]');
    if (message) message.hidden = false;
  }

}
