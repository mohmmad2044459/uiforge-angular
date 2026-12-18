import { Component } from '@angular/core';

@Component({
  selector: 'app-ink-press',
  standalone: true,
  template: `
<section dir='ltr' lang='en' class='grid items-center gap-8 p-6 md:grid-cols-2 md:p-12 bg-blue-700 text-white'><aside><small>INK®   /   Press office</small><h2 class='mt-4 text-6xl font-bold tracking-tight'>Get in <br>touch<span class='text-amber-300'>.</span></h2></aside><form (submit)="submit($event)" method='post' action='/api/contact/ink-press' class='grid gap-4'><div class='grid gap-4 sm:grid-cols-2'><label class='min-w-0 text-sm'>Full name<input name='name' placeholder='Your name' autocomplete='name' required class='w-full border-b border-current/30 py-3 placeholder:text-blue-200'></label><label class='min-w-0 text-sm'>Email address<input type='email' name='email' placeholder='you&#64;example.com' autocomplete='email' required class='w-full border-b border-current/30 py-3 placeholder:text-blue-200'></label></div><label class='min-w-0 text-sm'>Your request<textarea rows='2' name='message' placeholder='Tell us what you’re working on…' required class='w-full border-b border-current/30 py-3 placeholder:text-blue-200'></textarea></label><button type='submit' class='px-6 py-3 font-semibold rounded bg-white text-blue-800 justify-self-start'>Send request</button></form></section>
  `,
})
export class InkPressComponent {
  protected submit(event: Event): void {
    event.preventDefault();
    const form = event.currentTarget as HTMLFormElement;
    const message = form.querySelector<HTMLElement>('[data-form-message]');
    if (message) message.hidden = false;
  }

}
