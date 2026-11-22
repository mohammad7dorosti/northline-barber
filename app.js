'use strict';
// Stable IDs keep presentation separate from future database records.
const services = [
  {id:'classic-haircut',name:'Classic Haircut',description:'A timeless cut, tailored to your features and the way you wear it.',duration:30,category:'barber',icon:'scissors'},
  {id:'skin-fade',name:'Skin Fade',description:'Seamless transitions. Clean edges. Precision in every detail.',duration:45,category:'barber',icon:'clipper'},
  {id:'beard-trim',name:'Beard Trim',description:'Thoughtful shaping and a clean finish for a beard that feels like you.',duration:20,category:'barber',icon:'razor'},
  {id:'haircut-beard',name:'Haircut + Beard Combo',description:'The complete refresh. A considered cut and a perfectly balanced beard.',duration:60,category:'barber',icon:'scissors'},
  {id:'head-shoulder',name:'Head & Shoulder Massage',description:'Release the day’s tension. A focused moment of calm for head and shoulders.',duration:30,category:'massage',icon:'massage'},
  {id:'back-massage',name:'Relaxing Back Massage',description:'Unwind, ease tightness, and leave with a little less on your shoulders.',duration:45,category:'massage',icon:'leaf'}
];
// All profile details below are demo content. Replace alongside assets before launch.
const staff = [
  {id:'mohammad',name:'Mohammad',role:'Barber',category:'barber',bio:'An eye for balance and a careful approach to the details that make a cut your own.',experience:8,age:29,country:'Iran',specialty:'Classic cuts & scissor work',photo:'mohammad.jpg'},
  {id:'abdullah',name:'Abdullah',role:'Barber',category:'barber',bio:'Clean lines, seamless blends, and a fresh finish that works beyond the chair.',experience:6,age:28,country:'Oman',specialty:'Skin fades & modern styling',photo:'abdullah.jpg'},
  {id:'ali',name:'Ali',role:'Barber',category:'barber',bio:'A thoughtful listener with a steady hand for precise shaping and considered grooming.',experience:7,age:30,country:'Iran',specialty:'Beard shaping & sharp contours',photo:'ali.jpg'},
  {id:'amir',name:'Amir',role:'Massage Therapist',category:'massage',bio:'A calm presence and an attentive approach, with each session shaped around your comfort.',experience:5,age:31,country:'Iran',specialty:'Back, head & shoulder relaxation',photo:'amir.jpg'}
];
const paths = {
  scissors:'<circle cx="6" cy="7" r="3"/><circle cx="6" cy="21" r="3"/><path d="m8.5 8.5 16 15M8.5 19.5 25 4M15 14l10 10"/>',
  clipper:'<rect x="8" y="9" width="14" height="17" rx="4"/><path d="M7 9h16V4H7zM11 4v5m4-5v5m4-5v5m-6 7h4"/>',
  razor:'<path d="m5 9 17-5 3 8-17 5zM8 17l4 9 14-6M8 10l12-3"/>',
  massage:'<path d="M11 14c-4-1-7 0-7 3 0 5 5 9 11 9h6c4 0 6-3 6-6V10c0-3-4-3-4 0v6M23 13V6c0-3-4-3-4 0v7m0-3V5c0-3-4-3-4 0v9m0-4V7c0-3-4-3-4 0v10"/>',
  leaf:'<path d="M25 4C11 3 4 9 5 18c1 9 13 12 18 3 3-5 2-11 2-17ZM5 27 21 10M13 19l-1-6m1 6h6"/>',
  phone:'<path d="m7 4 5 6-3 4c2 4 4 6 8 8l4-3 6 4c-1 5-5 7-10 4C9 23 3 16 3 9c0-3 1-4 4-5Z"/>',
  whatsapp:'<path d="M26 15A11 11 0 0 1 10 25l-7 2 2-7A11 11 0 1 1 26 15Z"/><path d="m10 9 3 4-2 2 4 4 2-2 4 3c-2 4-6 1-9-2s-5-7-2-9Z"/>',
  instagram:'<rect x="4" y="4" width="22" height="22" rx="6"/><circle cx="15" cy="15" r="5"/><circle cx="22" cy="8" r=".8"/>'
};
function icon(name){return `<svg viewBox="0 0 30 30" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name]}</svg>`;}
const serviceSelect=document.querySelector('#service');
const staffSelect=document.querySelector('#staff-member');
const timeSelect=document.querySelector('#time');
document.querySelector('#service-grid').innerHTML=services.map(s=>`<button class="service-card" type="button" data-service="${s.id}" aria-label="Choose ${s.name}"><span class="service-icon">${icon(s.icon)}</span><h3>${s.name}</h3><p>${s.description}</p><span class="duration">${s.duration} MINUTES</span></button>`).join('');
document.querySelector('#team-grid').innerHTML=staff.map(s=>`<button class="team-card" type="button" data-staff="${s.id}" aria-pressed="false" aria-label="Highlight ${s.name}, ${s.role}"><div class="portrait"><img src="assets/${s.photo}" alt="Illustrative portrait for ${s.name}; replace with actual staff photo" loading="lazy"><span class="role-tag">${s.role}</span></div><div class="team-info"><h3>${s.name}</h3><p>${s.bio}</p><div class="team-meta"><span>${s.experience} years’ experience</span><span>Age ${s.age}</span><span>${s.country}</span></div><span class="specialty">${s.specialty}</span><span class="selection-hint">CLICK TO HIGHLIGHT</span></div></button>`).join('');
services.forEach(s=>serviceSelect.add(new Option(s.name,s.id)));
function updateStaff(){
  const previous=staffSelect.value;
  const category=services.find(s=>s.id===serviceSelect.value)?.category;
  staffSelect.replaceChildren(new Option('Choose your specialist',''));
  staff.filter(s=>!category||s.category===category).forEach(s=>staffSelect.add(new Option(`${s.name} — ${s.role}`,s.id)));
  if([...staffSelect.options].some(o=>o.value===previous)) staffSelect.value=previous;
}
updateStaff(); serviceSelect.addEventListener('change',updateStaff);
// Future availability adapters can populate these collections and rerender slots.
// These are UI hooks only, not authoritative availability or double-booking protection.
const availability={disabledDates:new Set(),disabledSlots:new Set()};
function renderTimeSlots(){
  const previous=timeSelect.value;
  timeSelect.replaceChildren(new Option('Choose a time',''));
  for(let hour=10;hour<=20;hour++) for(const minute of ['00','30']){
    if(hour===20&&minute==='30')continue;
    const value=`${String(hour).padStart(2,'0')}:${minute}`;
    const option=new Option(`${hour>12?hour-12:hour}:${minute} ${hour>=12?'PM':'AM'}`,value);
    option.disabled=availability.disabledSlots.has(`${staffSelect.value}|${dateInput.value}|${value}`);
    timeSelect.add(option);
  }
  if([...timeSelect.options].some(o=>o.value===previous&&!o.disabled))timeSelect.value=previous;
}
const dateInput=document.querySelector('#date');
function todayLocal(){const d=new Date();return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;}
function validateDate(){
  dateInput.min=todayLocal();
  const error=dateInput.value&&dateInput.value<dateInput.min?'Please choose today or a future date.':availability.disabledDates.has(dateInput.value)?'This date is unavailable. Please choose another date.':'';
  dateInput.setCustomValidity(error);
  document.querySelector('#date-error').textContent=error;
  dateInput.setAttribute('aria-invalid',String(Boolean(error)));
  return !error;
}
dateInput.setAttribute('aria-describedby','date-error');
validateDate();renderTimeSlots();
dateInput.addEventListener('input',()=>{validateDate();renderTimeSlots();});
dateInput.addEventListener('focus',validateDate);
dateInput.addEventListener('invalid',validateDate);
staffSelect.addEventListener('change',renderTimeSlots);
serviceSelect.addEventListener('change',renderTimeSlots);
document.querySelectorAll('.service-card').forEach(card=>card.addEventListener('click',()=>{
  serviceSelect.value=card.dataset.service;updateStaff();renderTimeSlots();
  document.querySelector('#booking').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});
}));
const teamCards=[...document.querySelectorAll('.team-card')];
function highlight(card){teamCards.forEach(c=>{const selected=c===card;c.classList.toggle('is-selected',selected);c.setAttribute('aria-pressed',String(selected));c.querySelector('.selection-hint').textContent=selected?'A LITTLE MORE PERSONAL':'CLICK TO HIGHLIGHT';});}
teamCards.forEach(card=>card.addEventListener('click',()=>highlight(card.classList.contains('is-selected')?null:card)));
document.addEventListener('click',event=>{if(!event.target.closest('.team-card'))highlight(null);});
document.addEventListener('keydown',event=>{if(event.key==='Escape')highlight(null);});
const menuToggle=document.querySelector('.menu-toggle'),nav=document.querySelector('#nav');
menuToggle.addEventListener('click',()=>{const open=nav.classList.toggle('is-open');menuToggle.setAttribute('aria-expanded',String(open));});
nav.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{nav.classList.remove('is-open');menuToggle.setAttribute('aria-expanded','false');}));
document.addEventListener('click',e=>{if(!e.target.closest('.header')){nav.classList.remove('is-open');menuToggle.setAttribute('aria-expanded','false');}});
document.querySelectorAll('[data-icon]').forEach(el=>el.innerHTML=icon(el.dataset.icon));
document.querySelector('#year').textContent=new Date().getFullYear();
const form=document.querySelector('#booking-form'),dialog=document.querySelector('#booking-preview');
form.addEventListener('submit',event=>{
  event.preventDefault();
  validateDate();
  const nameInput=form.elements.full_name,phoneInput=form.elements.phone;
  nameInput.setCustomValidity(nameInput.value.trim().length<2?'Please enter your full name.':'');
  phoneInput.setCustomValidity(/^\+?[\d\s()-]{7,25}$/.test(phoneInput.value.trim())&&phoneInput.value.replace(/\D/g,'').length>=7?'':'Please enter a valid phone number.');
  if(!form.reportValidity())return;
  const service=services.find(s=>s.id===serviceSelect.value),person=staff.find(s=>s.id===staffSelect.value);
  if(!service||!person||service.category!==person.category)return;
  const selectedTime=timeSelect.selectedOptions[0];
  if(!selectedTime||selectedTime.disabled)return;
  // UI-only payload: never transmitted, stored, or treated as a confirmed booking.
  const payload=Object.fromEntries(new FormData(form));
  const rows=[['Service',service.name],['Specialist',person.name],['Date',new Date(payload.preferred_date+'T12:00:00').toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'})],['Time',selectedTime.text],['Name',payload.full_name.trim()],['Phone',payload.phone.trim()]];
  const container=document.querySelector('#preview-details');container.replaceChildren();
  rows.forEach(([label,value])=>{const row=document.createElement('div'),dt=document.createElement('dt'),dd=document.createElement('dd');dt.textContent=label;dd.textContent=value;row.append(dt,dd);container.append(row);});
  dialog.showModal();
});
['full_name','phone'].forEach(name=>form.elements[name].addEventListener('input',()=>form.elements[name].setCustomValidity('')));
document.querySelector('.dialog-close').addEventListener('click',()=>dialog.close());
document.querySelector('.dialog-done').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',e=>{const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();});
