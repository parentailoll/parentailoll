'use strict';
const menu=document.querySelector('#menu'),nav=document.querySelector('#navlinks');
function closeMenu(){nav.classList.remove('open');menu.setAttribute('aria-expanded','false')}
menu.addEventListener('click',()=>menu.setAttribute('aria-expanded',String(nav.classList.toggle('open'))));nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()});
const buttons=[...document.querySelectorAll('[data-filter]')],products=[...document.querySelectorAll('.product')],search=document.querySelector('#search'),count=document.querySelector('#count'),empty=document.querySelector('#empty');let selected='All';
function filter(){const query=search.value.trim().toLowerCase();let n=0;for(const p of products){const show=(selected==='All'||p.dataset.category===selected)&&p.textContent.toLowerCase().includes(query);p.hidden=!show;if(show)n++}count.textContent=`${n} ${n===1?'category':'categories'}`;empty.hidden=n!==0;}
buttons.forEach(b=>b.addEventListener('click',()=>{selected=b.dataset.filter;buttons.forEach(x=>x.setAttribute('aria-pressed',String(x===b)));filter()}));search.addEventListener('input',filter);
