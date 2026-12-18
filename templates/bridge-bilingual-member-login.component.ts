import { Component } from '@angular/core';
import { afterNextRender, DestroyRef, ElementRef, inject } from '@angular/core';

@Component({
  selector: 'app-bridge-bilingual-member-login',
  standalone: true,
  template: `
<section class="@container bg-[#eeeae2] p-3 text-zinc-900 @md:p-6" data-mode="bilingual" lang="ar" dir="rtl"><div class="mx-auto grid max-w-5xl overflow-hidden rounded-2xl border border-black/10 bg-[#fffefb] @2xl:grid-cols-2"><div class="@2xl:order-2 relative isolate min-h-48 overflow-hidden @2xl:min-h-[26rem] bg-[#273f62] text-[#eef3fd]" aria-hidden="true"><div class="absolute inset-0 grid place-items-center"><div class="relative"><div class="flex items-end justify-center gap-2"><div class="w-8 rounded-t-full bg-current h-12"></div><div class="w-8 rounded-t-full bg-current h-20"></div><div class="w-8 rounded-t-full bg-current h-16"></div><div class="w-8 rounded-t-full bg-current h-24"></div></div></div></div><div class="absolute bottom-5 start-6 text-sm font-semibold tracking-wide">جسر | Bridge</div></div><div class="@2xl:order-1 mx-auto w-full max-w-md self-center px-5 py-8 @2xl:p-10"><div class="flex items-center justify-between gap-2"><p class="text-sm font-semibold tracking-wide">جسر | Bridge</p><button class="rounded-full border border-stone-300 px-3 py-1 text-xs" type="button" data-language>English</button></div><h2 class="mb-6 mt-3 text-3xl font-semibold tracking-tight @2xl:text-4xl" data-title>دخول الأعضاء</h2><form class="grid gap-4" method="dialog"><div class="grid gap-1.5"><label class="block text-sm font-medium" for="bridge-bilingual-member-login-username" data-label="username">اسم المستخدم</label><input id="bridge-bilingual-member-login-username" name="username" type="text" autocomplete="username" required class="min-h-11 w-full rounded-lg border border-stone-300 bg-white px-3 py-2 text-base text-zinc-900 outline-offset-2 focus:outline-2 " maxlength="100" dir="auto" autocapitalize="none" spellcheck="false"></div><div class="grid gap-1.5"><label class="block text-sm font-medium" for="bridge-bilingual-member-login-password" data-label="password">كلمة المرور</label><div class="relative"><input id="bridge-bilingual-member-login-password" name="password" type="password" autocomplete="current-password" required class="min-h-11 w-full rounded-lg border border-stone-300 bg-white px-3 py-2 text-base text-zinc-900 outline-offset-2 focus:outline-2 pe-16" ><button class="absolute inset-y-0 end-0 px-3 text-xs font-semibold underline-offset-2 hover:underline" type="button" data-show aria-pressed="false">إظهار</button></div></div><button class="mt-1 min-h-11 rounded-lg px-4 py-3 text-sm font-bold text-white bg-[#2f4d74]" type="submit" data-submit>تسجيل الدخول</button><p class="text-sm text-stone-600" role="status" hidden></p></form></div></div></section>
  `,
})
export class BridgeBilingualMemberLoginComponent {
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
