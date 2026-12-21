import {Component,inject,signal} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {PortfolioI18n} from './i18n';

@Component({
  selector:'portfolio-contact',standalone:true,imports:[FormsModule],
  template:`
    <form class="contact-form" (ngSubmit)="submit()" novalidate aria-labelledby="contact-form-title">
      <h3 id="contact-form-title">{{ t('Cuéntame qué tienes en mente') }}</h3>
      <p>{{ t('Prepara una consulta, una propuesta de proyecto o una oportunidad profesional. Las tecnologías, la organización, el alcance y los adjuntos son opcionales.') }}</p>
      <nav class="contact-steps" [attr.aria-label]="t('Pasos del contacto')">
        @for(label of steps;track label;let index=$index){<button type="button" [attr.aria-current]="step()===index?'step':null" [class.selected]="step()===index" (click)="go(index)">{{index+1}} · {{t(label)}}</button>}
      </nav>
      @if(step()===0){
        <fieldset><legend>{{t('¿Sobre qué te gustaría conversar?')}}</legend><div class="contact-options">@for(option of topics;track option.id){<button type="button" [attr.aria-pressed]="topic===option.id" [class.selected]="topic===option.id" (click)="topic=option.id">{{t(option.label)}}</button>}</div></fieldset>
        <fieldset><legend>{{t('Tecnologías o servicios de interés')}} <small>{{t('Opcional')}}</small></legend><div class="contact-options">@for(tool of tools;track tool.id){<button type="button" [attr.aria-pressed]="selected.includes(tool.id)" [class.selected]="selected.includes(tool.id)" (click)="toggle(tool.id)">{{t(tool.label)}}</button>}</div></fieldset>
        <label>{{t('Alcance o plazo aproximado')}} <small>{{t('Opcional')}}</small><input name="scope" [(ngModel)]="scope" maxlength="200" /></label>
        <div class="contact-footer"><button class="contact-primary" type="button" (click)="go(1)">{{t('Continuar')}} →</button><span>{{t('Puedes continuar sin seleccionar tecnologías.')}}</span></div>
      }
      @if(step()===1){
        <label>{{t('Tu mensaje')}} <textarea name="message" [(ngModel)]="message" minlength="20" maxlength="6000" rows="7" required [attr.aria-invalid]="attempted()&&message.trim().length<20"></textarea></label>
        <p class="contact-hint">{{t('Describe lo que necesitas, el objetivo y cualquier detalle útil.')}} {{message.length}} / 6000</p>
        <label>{{t('Adjuntar documentos o imágenes')}} <small>{{t('Opcional')}}</small><input type="file" multiple accept=".pdf,.docx,.txt,.png,.jpg,.jpeg" (change)="chooseFiles($event)" /></label>
        <p class="contact-hint">{{t('Hasta 2 archivos, de 1 MB cada uno. PDF, Word (.docx), TXT, PNG o JPG.')}}</p>
        <ul class="contact-files">@for(file of files();track $index;let index=$index){<li><span>{{file.name}}</span><button type="button" (click)="removeFile(index)">{{t('Quitar archivo')}}</button></li>}</ul>
        <div class="contact-footer"><button type="button" (click)="go(0)">← {{t('Volver')}}</button><button type="button" class="contact-primary" (click)="go(2)">{{t('Continuar')}} →</button></div>
      }
      @if(step()===2){
        <div class="contact-fields"><label>{{t('Tu nombre')}}<input name="name" [(ngModel)]="name" autocomplete="name" maxlength="100" required /></label><label>{{t('Tu correo para responderte')}}<input name="email" [(ngModel)]="email" type="email" autocomplete="email" maxlength="254" required /></label></div>
        <label>{{t('Organización o empresa')}} <small>{{t('Opcional')}}</small><input name="company" [(ngModel)]="company" autocomplete="organization" maxlength="150" /></label>
        <div class="contact-summary"><strong>{{t('Resumen de tu consulta')}}</strong><p>{{t(topicLabel())}}</p><p>{{selectedLabels() || t('Sin tecnologías seleccionadas')}}</p><p>{{files().length}} {{t('archivos adjuntos')}}</p><button type="button" (click)="go(0)">{{t('Editar selección')}}</button></div>
        <label class="contact-consent"><input name="consent" type="checkbox" [(ngModel)]="consent" required /><span>{{t('Autorizo usar estos datos y adjuntos para responder a mi consulta.')}}</span></label>
        <details><summary>{{t('Privacidad de esta consulta')}}</summary><p>{{t('La información se enviará al correo de Donato para atender tu solicitud. No se publicará en el portafolio ni se utilizará para campañas. Los adjuntos se procesan para el envío y no se guardan en la página.')}}</p></details>
        @if(!ready()){<p class="contact-unavailable" role="status">{{t('El envío del formulario no está disponible en este momento. Puedes pedirle al asistente otra vía de contacto.')}}</p>}
        <div class="contact-footer"><button type="button" (click)="go(1)" [disabled]="sending()">← {{t('Volver')}}</button><button type="submit" class="contact-primary" [disabled]="sending()||!ready()||sent()||uncertain()">{{t(sending()?'Enviando…':'Enviar consulta')}}</button></div>
      }
      <label class="contact-trap" aria-hidden="true">Website<input name="website" [(ngModel)]="website" tabindex="-1" autocomplete="off" /></label>
      @if(error()){<p class="contact-error" role="alert">{{t(error())}}</p>}
      @if(sent()){<div class="contact-success" role="status"><strong>{{t('Tu mensaje fue aceptado para entrega.')}}</strong><p>{{t('Gracias por escribir. Donato podrá responder al correo que indicaste.')}}</p><code>{{receipt()}}</code></div>}
    </form>
  `,
  styleUrl:'./contact-form.css'
})
export class ContactForm {
  private readonly i18n=inject(PortfolioI18n);t(text:string){return this.i18n.t(text);}
  readonly steps=['Interés','Mensaje','Tus datos'];
  readonly topics=[{id:'question',label:'Consulta'},{id:'proposal',label:'Propuesta de proyecto'},{id:'opportunity',label:'Oportunidad profesional'},{id:'collaboration',label:'Colaboración'}];
  readonly tools=[{id:'angular',label:'Angular / Frontend'},{id:'dotnet',label:'.NET / MVC'},{id:'sql',label:'SQL Server'},{id:'teradata',label:'Teradata / DWH'},{id:'azure',label:'Azure / Cloud'},{id:'ai',label:'IA / AI'},{id:'automation',label:'Automatización'},{id:'other',label:'Otro'}];
  readonly step=signal(0);readonly files=signal<File[]>([]);readonly error=signal('');readonly ready=signal(false);readonly sending=signal(false);readonly sent=signal(false);readonly uncertain=signal(false);readonly attempted=signal(false);readonly receipt=signal('');
  name='';email='';company='';scope='';message='';topic='question';selected:string[]=[];consent=false;website='';private requestId=crypto.randomUUID();
  constructor(){void fetch('/api/contact/options').then(r=>r.ok?r.json():null).then(data=>this.ready.set(data?.ready===true)).catch(()=>{});}
  topicLabel(){return this.topics.find(x=>x.id===this.topic)!.label;}
  selectedLabels(){return this.tools.filter(x=>this.selected.includes(x.id)).map(x=>this.t(x.label)).join(' · ');}
  toggle(id:string){this.selected=this.selected.includes(id)?this.selected.filter(x=>x!==id):[...this.selected,id];}
  go(step:number){this.error.set('');if(step===2&&this.message.trim().length<20){this.step.set(1);this.attempted.set(true);this.error.set('Escribe un mensaje de al menos 20 caracteres.');return;}this.step.set(step);}
  chooseFiles(event:Event){const input=event.target as HTMLInputElement;const picked=Array.from(input.files??[]);input.value='';if(picked.length+this.files().length>2||picked.some(x=>x.size>1_048_576||!x.size)){this.error.set('Revisa el límite: 2 archivos de hasta 1 MB cada uno.');return;}if(picked.some(x=>!(/\.(pdf|docx|txt|png|jpe?g)$/i.test(x.name)))){this.error.set('Ese tipo de archivo no está permitido.');return;}this.error.set('');this.files.update(current=>[...current,...picked]);}
  removeFile(index:number){this.files.update(current=>current.filter((_,i)=>i!==index));}
  async submit(){
    if(this.sending()||this.sent()||this.uncertain())return;
    this.attempted.set(true);this.error.set('');
    if(this.name.trim().length<2||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.email.trim())||this.message.trim().length<20||!this.consent){this.error.set('Revisa tu nombre, correo, mensaje y autorización de contacto.');return;}
    if(!this.ready()){this.error.set('El envío del formulario no está disponible en este momento. Puedes pedirle al asistente otra vía de contacto.');return;}
    const data=new FormData();for(const [key,value]of Object.entries({requestId:this.requestId,name:this.name.trim(),email:this.email.trim(),message:this.message.trim(),company:this.company.trim(),scope:this.scope.trim(),topic:this.topic,consent:String(this.consent),website:this.website}))data.append(key,value);for(const id of this.selected)data.append('tools',id);for(const file of this.files())data.append('files',file,file.name);
    this.sending.set(true);
    try{const response=await fetch('/api/contact',{method:'POST',body:data,signal:AbortSignal.timeout(70_000)});const result=await response.json().catch(()=>({}));if(response.ok&&result.state==='accepted'){this.sent.set(true);this.receipt.set(result.reference);this.files.set([]);return;}const code=result.error;if(code==='send_uncertain'||code==='processing'){this.uncertain.set(true);this.error.set('No se pudo confirmar el envío. Evita reenviar la consulta; pide al asistente otra vía de contacto.');}else if(code==='file_size')this.error.set('Revisa el límite: 2 archivos de hasta 1 MB cada uno.');else if(code==='file_type')this.error.set('Ese tipo de archivo no está permitido.');else if(code==='invalid_fields')this.error.set('Revisa tu nombre, correo, mensaje y autorización de contacto.');else if(response.status===429)this.error.set('Hay demasiados intentos. Espera unos minutos antes de volver a enviar.');else this.error.set('No se pudo enviar la consulta. Conservamos tu texto en esta pantalla para que puedas revisarlo.');}
    catch{this.uncertain.set(true);this.error.set('No se pudo confirmar el envío. Evita reenviar la consulta; pide al asistente otra vía de contacto.');}
    finally{this.sending.set(false);}
  }
}
