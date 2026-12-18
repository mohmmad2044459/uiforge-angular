import { Component } from '@angular/core';

@Component({
  selector: 'app-department-contacts',
  standalone: true,
  template: `
<section class="min-w-0 bg-[#f5f0e4] text-[#332e27] p-6 sm:p-10 " ><h2 class="font-serif text-4xl leading-none tracking-tight sm:text-6xl" >Find your person</h2><details class="border-b border-current/30 py-3" open><summary class="cursor-pointer font-semibold" >Design</summary><p class="mt-3 max-w-prose text-sm leading-relaxed" >Mara Vale · Design director</p></details><details class="border-b border-current/30 py-3" ><summary class="cursor-pointer font-semibold" >Editorial</summary><p class="mt-3 max-w-prose text-sm leading-relaxed" >Jon Reed · Editorial lead</p></details><details class="border-b border-current/30 py-3" ><summary class="cursor-pointer font-semibold" >Operations</summary><p class="mt-3 max-w-prose text-sm leading-relaxed" >Inez Cole · Studio manager</p></details></section>
  `,
})
export class DepartmentContactsComponent {
}
