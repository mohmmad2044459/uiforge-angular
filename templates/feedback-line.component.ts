import { Component } from '@angular/core';

@Component({
  selector: 'app-feedback-line',
  standalone: true,
  template: `
<section dir='ltr' lang='en' class='bg-amber-50 p-6 md:p-12 text-stone-900'><div class='mx-auto max-w-2xl'><h2 class='flex items-center justify-between text-3xl font-bold mb-6'>How was it? <span aria-hidden='true' class='rounded-full bg-yellow-300 px-2 text-4xl'>☺</span></h2><form (submit)="submit($event)" method='post' action='/api/contact/feedback-line' class='grid gap-4'><div class='grid gap-4 sm:grid-cols-2'><label class='min-w-0 text-sm'>Your experience<select name='rating' required class='mt-1 w-full rounded-lg border border-black/15 bg-white p-3'><option value=''>Select…</option><option>Excellent</option><option>Good</option><option>Okay</option><option>Poor</option></select></label><label class='min-w-0 text-sm'>Email (optional)<input type='email' name='email' placeholder='you&#64;example.com' autocomplete='email' class='mt-1 w-full rounded-lg border border-black/15 bg-white p-3'></label></div><label class='min-w-0 text-sm'>Your feedback<textarea rows='2' name='message' placeholder='What stood out to you?' required class='mt-1 w-full rounded-lg border border-black/15 bg-white p-3'></textarea></label><button type='submit' class='px-6 py-3 font-semibold rounded-full bg-black text-white justify-self-start'>Send feedback</button></form></div></section>
  `,
})
export class FeedbackLineComponent {
  protected submit(event: Event): void {
    event.preventDefault();
    const form = event.currentTarget as HTMLFormElement;
    const message = form.querySelector<HTMLElement>('[data-form-message]');
    if (message) message.hidden = false;
  }

}
