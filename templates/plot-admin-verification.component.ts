import { Component } from '@angular/core';
import { afterNextRender, DestroyRef, ElementRef, inject } from '@angular/core';

@Component({
  selector: 'app-plot-admin-verification',
  standalone: true,
  template: `
<section class="@container bg-[#eeeae2] p-3 text-zinc-900 @md:p-6" data-mode="verify"><div class="mx-auto max-w-lg overflow-hidden rounded-2xl border border-stone-300 bg-[#fffefb] shadow-sm"><div class="relative isolate min-h-32 overflow-hidden @2xl:min-h-48 bg-[#302743] text-[#eee2ff]" aria-hidden="true"><div class="absolute inset-0 grid place-items-center"><div class="relative"><div class="grid grid-cols-3 gap-2"><div class="size-6 rounded-md bg-current"></div><div class="size-6 rounded-md border border-current/50"></div><div class="size-6 rounded-md border border-current/50"></div><div class="size-6 rounded-md bg-current"></div><div class="size-6 rounded-md border border-current/50"></div><div class="size-6 rounded-md bg-current"></div><div class="size-6 rounded-md border border-current/50"></div><div class="size-6 rounded-md border border-current/50"></div><div class="size-6 rounded-md bg-current"></div></div></div></div><div class="absolute bottom-5 start-6 text-sm font-semibold tracking-wide">Plot Console</div></div><div class="mx-auto w-full max-w-md self-center px-5 py-8 @2xl:p-10"><div class="flex items-center justify-between gap-2"><p class="text-sm font-semibold tracking-wide">Plot Console</p></div><h2 class="mb-6 mt-3 text-3xl font-semibold tracking-tight @2xl:text-4xl" data-title>Verify access</h2><form class="grid gap-4" method="dialog"><div class="flex flex-wrap gap-1 rounded-xl bg-stone-100 p-1"><button class="flex-1 rounded-lg px-3 py-2 text-sm aria-pressed:bg-white aria-pressed:font-semibold aria-pressed:shadow-sm" type="button" data-option="0" aria-pressed="true">Authenticator</button><button class="flex-1 rounded-lg px-3 py-2 text-sm aria-pressed:bg-white aria-pressed:font-semibold aria-pressed:shadow-sm" type="button" data-option="1" aria-pressed="false">Recovery code</button></div><div class="grid gap-1.5"><label class="block text-sm font-medium" for="plot-admin-verification-username" data-label="username">Username</label><input id="plot-admin-verification-username" name="username" type="text" autocomplete="username" required class="min-h-11 w-full rounded-lg border border-stone-300 bg-white px-3 py-2 text-base text-zinc-900 outline-offset-2 focus:outline-2 " maxlength="100" dir="auto" autocapitalize="none" spellcheck="false"></div><div class="grid gap-4" data-group="0"><div class="grid gap-1.5"><label class="block text-sm font-medium" for="plot-admin-verification-pin" data-label="pin">Verification code</label><input id="plot-admin-verification-pin" name="pin" type="text" autocomplete="one-time-code" required class="min-h-11 w-full rounded-lg border border-stone-300 bg-white px-3 py-2 text-base text-zinc-900 outline-offset-2 focus:outline-2 " inputmode="numeric" pattern="[0-9]{6}" minlength="6" maxlength="6" placeholder="6 digits"></div></div><div class="grid gap-4" data-group="1" hidden inert><div class="grid gap-1.5"><label class="block text-sm font-medium" for="plot-admin-verification-backup" data-label="backup">Recovery code</label><input id="plot-admin-verification-backup" name="backup" type="text" autocomplete="off" required class="min-h-11 w-full rounded-lg border border-stone-300 bg-white px-3 py-2 text-base text-zinc-900 outline-offset-2 focus:outline-2 " maxlength="64"></div></div><button class="mt-1 min-h-11 rounded-lg px-4 py-3 text-sm font-bold text-white bg-[#5f4174]" type="submit" data-submit>Verify</button><a class="justify-self-start text-sm underline underline-offset-4" href="/account/help">Account help</a><p class="text-sm text-stone-600" role="status" hidden></p></form></div></div></section>
  `,
})
export class PlotAdminVerificationComponent {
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
