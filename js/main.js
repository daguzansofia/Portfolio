(function(){
  'use strict';
  // onglets Formation / Expérience
  var tabs=[].slice.call(document.querySelectorAll('.tab'));
  tabs.forEach(function(t){t.addEventListener('click',function(){
    tabs.forEach(function(x){var sel=x===t;x.setAttribute('aria-selected',sel);
      document.getElementById(x.getAttribute('aria-controls')).hidden=!sel;});});});

  // apparition progressive au scroll
  var els=[].slice.call(document.querySelectorAll('.reveal'));
  els.forEach(function(el,i){el.style.setProperty('--d',(i%3)*0.09+'s');});
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(en){
      if(en.isIntersecting){en.target.classList.add('in');io.unobserve(en.target);}});},{threshold:.1});
    els.forEach(function(el){io.observe(el);});
  }else{els.forEach(function(el){el.classList.add('in');});}

  // effet d'onde au clic sur les boutons
  document.addEventListener('click',function(ev){
    var btn=ev.target.closest('.b');if(!btn)return;
    var r=btn.getBoundingClientRect(),s=Math.max(r.width,r.height),sp=document.createElement('span');
    sp.className='ripple';sp.style.width=sp.style.height=s+'px';
    sp.style.left=(ev.clientX-r.left-s/2)+'px';sp.style.top=(ev.clientY-r.top-s/2)+'px';
    btn.appendChild(sp);setTimeout(function(){sp.remove();},600);
  });

  // « Voir plus » : ouvre le texte du projet dans une fenêtre
  document.querySelectorAll('[data-modal]').forEach(function(a){
    a.addEventListener('click',function(ev){
      var d=document.getElementById(a.getAttribute('data-modal'));
      if(d&&d.showModal){ev.preventDefault();d.showModal();}
    });
  });
  document.querySelectorAll('.pmodal').forEach(function(d){
    d.addEventListener('click',function(ev){if(ev.target===d||ev.target.closest('.mclose'))d.close();});
  });

  // légère inclinaison 3D des vignettes projets
  document.querySelectorAll('.pcard .pimg').forEach(function(c){
    c.addEventListener('mousemove',function(e){var r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
      c.style.transform='perspective(700px) rotateX('+(-y*7)+'deg) rotateY('+(x*9)+'deg)';});
    c.addEventListener('mouseleave',function(){c.style.transform='';});
  });
})();
