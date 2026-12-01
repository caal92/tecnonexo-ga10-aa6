"use strict";
const toggle=document.querySelector('.menu-toggle');
const menu=document.querySelector('#menu');
if(toggle && menu){
  toggle.addEventListener('click',()=>{
    const open=toggle.getAttribute('aria-expanded')!=='true';
    toggle.setAttribute('aria-expanded',String(open));
    toggle.setAttribute('aria-label',open?'Cerrar menú':'Abrir menú');
    menu.classList.toggle('open',open);
  });
}
const filters=document.querySelectorAll('[data-filter]');
filters.forEach(button=>button.addEventListener('click',()=>{
  const filter=button.dataset.filter;
  let count=0;
  document.querySelectorAll('[data-category]').forEach(product=>{
    const visible=filter==='todos'||product.dataset.category===filter;
    product.hidden=!visible;
    if(visible) count++;
  });
  filters.forEach(item=>item.setAttribute('aria-pressed',String(item===button)));
  const label=document.querySelector('#product-count');
  if(label)label.textContent=`${count} ${count===1?'producto':'productos'}`;
}));
