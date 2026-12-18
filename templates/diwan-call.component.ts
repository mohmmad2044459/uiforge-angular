import { Component } from '@angular/core';

@Component({
  selector: 'app-diwan-call',
  standalone: true,
  template: `
<section dir='rtl' lang='ar' class='grid items-center gap-8 p-6 md:grid-cols-2 md:p-12 bg-green-50 text-emerald-950'><aside><div aria-hidden='true' class='mb-4 text-3xl'>☎</div><h2 class='text-4xl font-bold'>خلّينا نحكي</h2><p class='mt-3'>اكتب اسمك ورقمك، وبنتواصل معك خلال الدوام.</p></aside><form (submit)="submit($event)" method='post' action='/api/contact/diwan-call' class='grid gap-4'><div class='grid gap-4 sm:grid-cols-2'><label class='min-w-0 text-sm'>الاسم<input name='name' placeholder='اسمك الكامل' autocomplete='name' required class='mt-1 w-full rounded-lg border border-black/15 bg-white p-3'></label><label class='min-w-0 text-sm'>رقم الموبايل<input type='tel' name='tel' placeholder='07X XXX XXXX' autocomplete='tel' required dir='ltr' pattern='[+]?[0-9 ]&#123;7,18&#125;' class='mt-1 w-full rounded-lg border border-black/15 bg-white p-3'></label></div><label class='min-w-0 text-sm'>الموضوع (اختياري)<input name='subject' placeholder='كيف بنقدر نساعدك؟' class='mt-1 w-full rounded-lg border border-black/15 bg-white p-3'></label><button type='submit' class='px-6 py-3 font-semibold rounded-lg bg-emerald-900 text-white'>اطلب مكالمة</button></form></section>
  `,
})
export class DiwanCallComponent {
  protected submit(event: Event): void {
    event.preventDefault();
    const form = event.currentTarget as HTMLFormElement;
    const message = form.querySelector<HTMLElement>('[data-form-message]');
    if (message) message.hidden = false;
  }

}
