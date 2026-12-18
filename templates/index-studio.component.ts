import { Component } from '@angular/core';

@Component({
  selector: 'app-index-studio',
  standalone: true,
  template: `
<div class='&#64;container w-full min-w-0 text-[#181817] bg-[#f6f5f0] text-left [direction:ltr] font-[family-name:Arial,sans-serif] text-[16px] leading-[1.45] font-normal'><section aria-label='Index Studio Enquiries' class='relative isolate overflow-hidden p-[clamp(24px,4.5cqw,66px)] block items-center justify-between gap-6 flex-wrap py-[3.5cqw] &#64;max-[551px]:p-5.5'><div class='flex items-center justify-between gap-2.5 [border-bottom:1px_solid_#bdbcb7] pb-4.5 text-[13px] &#64;max-[551px]:text-[11px]'><small class='block tracking-[.14em] uppercase font-[family-name:Arial,sans-serif] text-[11px] leading-[1.4] font-bold &#64;max-[551px]:text-[9px]'>Index Studio®</small><span class='before:inline-block before:w-[8px] before:h-[8px] before:rounded-[50%] before:bg-[#45945a] before:mr-[7px]'>Available for new projects</span></div><a href='mailto:studio&#64;index.example' class='group flex justify-between items-center gap-2.5 min-h-[44px] p-[2.5cqw_0_0] no-underline [color:inherit] [background:none] rounded-none [transition:transform_.2s] shrink-0 font-[family-name:Arial,sans-serif] text-[14px] leading-[1.3] font-bold focus-visible:[outline:3px_solid_currentColor] focus-visible:[outline-offset:3px] motion-safe:hover:[transform:translateY(-3px)] &#64;max-[551px]:pt-5.5'><h2 class='m-0 tracking-[-.083em] text-balance font-[family-name:Arial] text-[length:13cqw] leading-[.95] font-medium &#64;max-[551px]:text-[length:15cqw]'>Let’s talk.</h2><svg viewBox='0 0 100 100' fill='none' aria-hidden='true' focusable='false' class='block w-[12cqw] h-auto bg-[#ff5727] rounded-[50%] p-[1.5cqw] [transition:transform_.25s] motion-safe:group-hover:[transform:rotate(45deg)]'><path d='M24 76L76 24M24 24H76V76' stroke='currentColor' stroke-width='6'></path></svg></a></section></div>
  `,
})
export class IndexStudioComponent {
}
