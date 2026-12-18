import { Component } from '@angular/core';

@Component({
  selector: 'app-imprint-testimonial-card',
  standalone: true,
  template: `
<figure class="w-full max-w-sm rounded-bl-[3rem] border-l-4 border-violet-700 bg-violet-100 p-6 text-violet-950" ><blockquote class="font-serif text-3xl leading-tight" >“The details held up from the first sketch to handover.”</blockquote><figcaption class="mt-5 border-t border-violet-300 pt-3 text-sm font-bold" >Ari · Project lead</figcaption></figure>
  `,
})
export class ImprintTestimonialCardComponent {
}
