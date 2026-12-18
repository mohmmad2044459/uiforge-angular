import { Component } from '@angular/core';

@Component({
  selector: 'app-papertrail-icon-rail',
  standalone: true,
  template: `
<section class="flow-root min-w-0 bg-[#e6e6ff] text-[#2e2a52]"><div class="grid min-h-57 grid-cols-[4.25rem_1fr]"><nav aria-label="Workspace" class="grid grid-rows-[1fr_auto] gap-4 bg-[#30284f] p-2 text-white"><div class="grid content-start gap-2"><button type="button" aria-label="Home" [attr.aria-current]="index === 0 ? 'page' : null" class="grid size-11 place-items-center rounded-xl text-xl hover:bg-white/10 aria-current:bg-[#afadff] aria-current:text-[#282144]" (click)="index = 0">⌂</button><button type="button" aria-label="Files" [attr.aria-current]="index === 1 ? 'page' : null" class="grid size-11 place-items-center rounded-xl text-xl hover:bg-white/10 aria-current:bg-[#afadff] aria-current:text-[#282144]" (click)="index = 1">▤</button><button type="button" aria-label="Activity" [attr.aria-current]="index === 2 ? 'page' : null" class="grid size-11 place-items-center rounded-xl text-xl hover:bg-white/10 aria-current:bg-[#afadff] aria-current:text-[#282144]" (click)="index = 2">☷</button></div><button type="button" class="min-h-10 rounded-md px-3 text-sm font-bold focus-visible:outline-2 focus-visible:outline-offset-3 bg-[#514773] text-white" aria-label="Preferences" (click)="index = 3">⚙</button></nav><main class="grid content-center gap-2 p-4 md:p-8"><div  [hidden]="index !== 0"><h2 class="text-3xl font-black tracking-tighter">Workspace home</h2><p class="mt-2 text-sm">Choose a section in the rail.</p></div><div hidden [hidden]="index !== 1"><h2 class="text-3xl font-black tracking-tighter">Files</h2><p class="mt-2 text-sm">Drafts and shared files appear here.</p></div><div hidden [hidden]="index !== 2"><h2 class="text-3xl font-black tracking-tighter">Activity</h2><p class="mt-2 text-sm">Review recent edits and mentions.</p></div><div hidden [hidden]="index !== 3"><h2 class="text-3xl font-black tracking-tighter">Preferences</h2><p class="mt-2 text-sm">Update your workspace defaults.</p></div></main></div></section>
  `,
})
export class PapertrailIconRailComponent {
index = 0;
}
