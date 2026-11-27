// menu na telefonie
(function(){
 var m=document.getElementById('menuTel'),o=document.getElementById('menuOtw'),z=document.getElementById('menuZam');
 function pokaz(t){m.classList.toggle('otw',t);o.setAttribute('aria-expanded',t);document.body.style.overflow=t?'hidden':''}
 o.addEventListener('click',function(){pokaz(true)});z.addEventListener('click',function(){pokaz(false)});
 m.querySelectorAll('nav a').forEach(function(a){a.addEventListener('click',function(){pokaz(false)})});
 document.addEventListener('keydown',function(e){if(e.key==='Escape')pokaz(false)});
})();
// galeria: strzalki + przeciaganie mysza
(function(){
 var t=document.getElementById('tor');if(!t)return;
 function krok(){var k=t.querySelector('.ap');return k?k.getBoundingClientRect().width+22:360}
 document.querySelectorAll('.strzalki button').forEach(function(b){b.addEventListener('click',function(){t.scrollBy({left:krok()*+b.dataset.kier,behavior:'smooth'})})});
 var x0,s0,ruch=false,wcis=false;
 t.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse')return;wcis=true;ruch=false;x0=e.clientX;s0=t.scrollLeft});
 window.addEventListener('pointermove',function(e){if(!wcis)return;var d=e.clientX-x0;if(Math.abs(d)>5){ruch=true;t.classList.add('ciag')}if(ruch)t.scrollLeft=s0-d});
 window.addEventListener('pointerup',function(){if(!wcis)return;wcis=false;if(ruch){t.classList.remove('ciag');var k=krok();t.scrollTo({left:Math.round(t.scrollLeft/k)*k,behavior:'smooth'})}});
 t.addEventListener('click',function(e){if(ruch){e.preventDefault();ruch=false}},true);
})();
// pasek rezerwacji po przewinieciu pierwszego ekranu
(function(){
 var p=document.getElementById('pasek'),h=document.querySelector('.hero,.ph'),k=document.getElementById('kontakt')||document.querySelector('.stopka');
 if(!('IntersectionObserver' in window))return;var poza=false,wKontakcie=false;
 function ust(){p.classList.toggle('wid',poza&&!wKontakcie)}
 new IntersectionObserver(function(e){poza=!e[0].isIntersecting;ust()}).observe(h);
 new IntersectionObserver(function(e){wKontakcie=e[0].isIntersecting;ust()},{rootMargin:'0px 0px -40% 0px'}).observe(k);
})();
// formularz pokazowy
(function(){
 var f=document.getElementById('form'),s=document.getElementById('temat');if(!f)return;var q=new URLSearchParams(location.search);if(q.get('temat'))s.value=q.get('temat');
 document.querySelectorAll('[data-temat]').forEach(function(a){a.addEventListener('click',function(){s.value=a.dataset.temat})});
 f.addEventListener('submit',function(e){e.preventDefault();document.getElementById('ok').style.display='block'});
})();

// wyszukiwarka: przekierowanie do systemu IdoBooking z terminem, liczba osob i miejscowoscia
(function(){
 function d(x){return x.toISOString().slice(0,10)}
 document.querySelectorAll('form.szukaj').forEach(function(f){
  var od=f.querySelector('[name=od]'),dd=f.querySelector('[name=do]'),t=new Date();
  od.min=d(t);var j=new Date(t.getTime()+864e5);dd.min=d(j);
  od.addEventListener('change',function(){if(!od.value)return;var n=new Date(od.value);n.setDate(n.getDate()+1);dd.min=d(n);if(!dd.value||dd.value<=od.value)dd.value=d(n)});
  f.addEventListener('submit',function(e){e.preventDefault();
   if(!od.value||!dd.value){(od.value?dd:od).focus();return}
   var u=f.dataset.ido.replace('/book-now/','/widget/booking/defaultchoice')+'/start_date/'+od.value+'/end_date/'+dd.value+'/persons-adult/'+f.querySelector('[name=os]').value;
   var m=f.querySelector('[name=m]');if(m&&m.value)u+='/loc_city/'+encodeURIComponent(m.value);
   window.open(u+'/from_own_button/1','_blank','noopener')});
 });
})();
// filtry listy apartamentow
(function(){
 var s=document.getElementById('siatka');if(!s)return;
 var karty=[].slice.call(s.querySelectorAll('.ap')),fm=document.getElementById('fM'),fo=document.getElementById('fOs'),lic=document.getElementById('licznik'),pu=document.getElementById('pusto');
 var q=new URLSearchParams(location.search);if(q.get('m'))fm.value=q.get('m');
 function odm(n){return n==1?'apartament':(n%10>=2&&n%10<=4&&(n%100<10||n%100>=20))?'apartamenty':'apartamentów'}
 function f(){var c=[].slice.call(document.querySelectorAll('.chip[aria-pressed=true]')).map(function(b){return b.dataset.c}),n=0;
  karty.forEach(function(k){var ok=(!fm.value||k.dataset.m==fm.value)&&(+k.dataset.os>=+fo.value)&&c.every(function(x){return (' '+k.dataset.cechy+' ').indexOf(' '+x+' ')>=0});k.hidden=!ok;if(ok)n++});
  lic.textContent='Pokazujemy '+n+' '+odm(n)+(n<karty.length?' z '+karty.length:'');pu.style.display=n?'none':'block'}
 document.querySelectorAll('.chip').forEach(function(b){b.addEventListener('click',function(){b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!='true');f()})});
 fm.addEventListener('change',f);fo.addEventListener('change',f);f();
})();
// galeria apartamentu w powiekszeniu
(function(){
 var g=document.getElementById('gal');if(!g)return;
 var lb=document.getElementById('lb'),im=lb.querySelector('img'),lc=lb.querySelector('.lic'),zd=JSON.parse(g.dataset.zdjecia),i=0;
 function pok(n){i=(n+zd.length)%zd.length;im.src=zd[i][0];im.alt=zd[i][1];lc.textContent=(i+1)+' / '+zd.length}
 g.querySelectorAll('button').forEach(function(b){b.addEventListener('click',function(){pok(+b.dataset.i);lb.classList.add('otw');document.body.style.overflow='hidden'})});
 function zam(){lb.classList.remove('otw');document.body.style.overflow=''}
 lb.querySelector('.x').addEventListener('click',zam);lb.querySelector('.p').addEventListener('click',function(){pok(i-1)});lb.querySelector('.n').addEventListener('click',function(){pok(i+1)});
 document.addEventListener('keydown',function(e){if(!lb.classList.contains('otw'))return;if(e.key=='Escape')zam();if(e.key=='ArrowLeft')pok(i-1);if(e.key=='ArrowRight')pok(i+1)});
 var x0=null;lb.addEventListener('touchstart',function(e){x0=e.touches[0].clientX},{passive:true});lb.addEventListener('touchend',function(e){if(x0===null)return;var dx=e.changedTouches[0].clientX-x0;if(Math.abs(dx)>50)pok(i+(dx<0?1:-1));x0=null});
})();
