import { Component } from '@angular/core';
import { afterNextRender, DestroyRef, ElementRef, inject } from '@angular/core';

@Component({
  selector: 'app-assembly-ticket-access',
  standalone: true,
  template: `
<section class="@container bg-[#eeeae2] p-3 text-zinc-900 @md:p-6" data-mode="ticket"><div class="mx-auto grid max-w-5xl overflow-hidden rounded-2xl border border-black/10 bg-[#fffefb] @2xl:grid-cols-2"><div class="relative isolate min-h-48 overflow-hidden @2xl:min-h-[26rem] bg-[#e8ba65] text-[#422d22]" aria-hidden="true"><div class="absolute inset-0 grid place-items-center"><div class="relative"><div class="rotate-[-5deg] rounded-md border border-current px-6 py-5 shadow-lg"><p class="border-b border-dashed border-current pb-4 font-mono text-lg tracking-widest">ADMIT ONE</p><div class="mt-4 flex h-5 gap-1"><div class="w-1 bg-current"></div><div class="w-0.5 bg-current"></div><div class="w-2 bg-current"></div><div class="w-1 bg-current"></div><div class="w-0.5 bg-current"></div><div class="w-2 bg-current"></div><div class="w-1 bg-current"></div><div class="w-0.5 bg-current"></div><div class="w-2 bg-current"></div><div class="w-1 bg-current"></div><div class="w-0.5 bg-current"></div><div class="w-2 bg-current"></div><div class="w-1 bg-current"></div><div class="w-0.5 bg-current"></div><div class="w-2 bg-current"></div><div class="w-1 bg-current"></div><div class="w-0.5 bg-current"></div><div class="w-2 bg-current"></div></div></div></div></div><div class="absolute bottom-5 start-6 text-sm font-semibold tracking-wide">Assembly</div></div><div class="mx-auto w-full max-w-md self-center px-5 py-8 @2xl:p-10"><div class="flex items-center justify-between gap-2"><p class="text-sm font-semibold tracking-wide">Assembly</p></div><h2 class="mb-6 mt-3 text-3xl font-semibold tracking-tight @2xl:text-4xl" data-title>Find your ticket</h2><form class="grid gap-4" method="dialog"><div class="grid gap-1.5"><label class="block text-sm font-medium" for="assembly-ticket-access-username" data-label="username">Username</label><input id="assembly-ticket-access-username" name="username" type="text" autocomplete="username" required class="min-h-11 w-full rounded-lg border border-stone-300 bg-white px-3 py-2 text-base text-zinc-900 outline-offset-2 focus:outline-2 " maxlength="100" dir="auto" autocapitalize="none" spellcheck="false"></div><div class="grid gap-1.5"><label class="block text-sm font-medium" for="assembly-ticket-access-reference" data-label="reference">Ticket reference</label><input id="assembly-ticket-access-reference" name="reference" type="text" autocomplete="off" required class="min-h-11 w-full rounded-lg border border-stone-300 bg-white px-3 py-2 text-base text-zinc-900 outline-offset-2 focus:outline-2 " ></div><div class="grid gap-1.5"><label class="block text-sm font-medium" for="assembly-ticket-access-surname" data-label="surname">Surname</label><input id="assembly-ticket-access-surname" name="surname" type="text" autocomplete="family-name" required class="min-h-11 w-full rounded-lg border border-stone-300 bg-white px-3 py-2 text-base text-zinc-900 outline-offset-2 focus:outline-2 " ></div><button class="mt-1 min-h-11 rounded-lg px-4 py-3 text-sm font-bold text-white bg-[#584032]" type="submit" data-submit>Find ticket</button><p class="text-sm text-stone-600" role="status" hidden></p></form></div></div></section>
  `,
})
export class AssemblyTicketAccessComponent {
constructor(){
 const host=inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
 const destroy=inject(DestroyRef);
 afterNextRender(()=>{
 const scene=host.querySelector<HTMLElement>('[data-mode]');
 if(!scene)return;

const events=new AbortController();
const opts={signal:events.signal};
const mode=scene.dataset['mode'];
const form=scene.querySelector('form')!;
const status=form.querySelector<HTMLElement>('[role=status]')!;
const submit=form.querySelector<HTMLButtonElement>('[data-submit]')!;
let ar=scene.lang==='ar';
const clear=()=>{status.hidden=true;status.textContent='';};
const groups=form.querySelectorAll<HTMLElement>('[data-group]');
const choices=form.querySelectorAll<HTMLButtonElement>('[data-option]');
const select=(index:number)=>{
 groups.forEach((group,i)=>{group.hidden=i!==index;group.inert=i!==index;group.querySelectorAll<HTMLInputElement>('input').forEach(input=>input.disabled=i!==index);});
 choices.forEach((button,i)=>button.setAttribute('aria-pressed',String(i===index)));
 if(mode==='account')submit.textContent=index?'Create account':'Sign in';
 clear();
};
select(0);
choices.forEach((button,i)=>button.addEventListener('click',()=>select(i),opts));
form.addEventListener('input',clear,opts);
form.querySelectorAll<HTMLButtonElement>('[data-show]').forEach(button=>button.addEventListener('click',()=>{
 const input=button.parentElement!.querySelector('input')!;
 const show=input.type==='password';input.type=show?'text':'password';
 button.setAttribute('aria-pressed',String(show));
 button.textContent=ar?(show?'إخفاء':'إظهار'):(show?'Hide':'Show');
},opts));
const pin=form.querySelector<HTMLInputElement>('[name=pin]');
if(pin){form.querySelectorAll<HTMLButtonElement>('[data-key]').forEach(button=>button.addEventListener('click',()=>{
 const key=button.dataset['key']!;
 pin.value=key==='Clear'?'':key==='Delete'?pin.value.slice(0,-1):(pin.value+key).slice(0,4);clear();
},opts));}
const lang=scene.querySelector<HTMLButtonElement>('[data-language]');
if(lang)lang.addEventListener('click',()=>{
 ar=!ar;scene.lang=ar?'ar':'en';scene.dir=ar?'rtl':'ltr';lang.textContent=ar?'English':'العربية';
 scene.querySelector('[data-title]')!.textContent=ar?'دخول الأعضاء':'Member access';
 form.querySelector('[data-label=username]')!.textContent=ar?'اسم المستخدم':'Username';
 form.querySelector('[data-label=password]')!.textContent=ar?'كلمة المرور':'Password';
 const show=form.querySelector('input[name=password]')!.getAttribute('type')==='text';
 form.querySelector('[data-show]')!.textContent=ar?(show?'إخفاء':'إظهار'):(show?'Hide':'Show');
 submit.textContent=ar?'تسجيل الدخول':'Sign in';clear();
},opts);
form.addEventListener('submit',event=>{
 event.preventDefault();if(!form.reportValidity())return;
 status.textContent=ar?'معاينة فقط. لم تُرسَل بيانات الدخول.':'Preview only. No account data was sent.';
 status.hidden=false;
},opts);
destroy.onDestroy(()=>events.abort());
 });
}
}
