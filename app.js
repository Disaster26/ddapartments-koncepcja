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
 var p=document.getElementById('pasek'),h=document.querySelector('.hero'),k=document.getElementById('kontakt');
 if(!('IntersectionObserver' in window))return;var poza=false,wKontakcie=false;
 function ust(){p.classList.toggle('wid',poza&&!wKontakcie)}
 new IntersectionObserver(function(e){poza=!e[0].isIntersecting;ust()}).observe(h);
 new IntersectionObserver(function(e){wKontakcie=e[0].isIntersecting;ust()},{rootMargin:'0px 0px -40% 0px'}).observe(k);
})();
// formularz pokazowy
(function(){
 var f=document.getElementById('form'),s=document.getElementById('temat');
 document.querySelectorAll('[data-temat]').forEach(function(a){a.addEventListener('click',function(){s.value=a.dataset.temat})});
 f.addEventListener('submit',function(e){e.preventDefault();document.getElementById('ok').style.display='block'});
})();
