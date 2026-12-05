// I Don't Stand for This — shared page script: bigger text, quiet mode, pictures that answer taps and keys.
// Pages add their own tap handlers with DS.on.<element id> = function(el, x, y, count){...}
(function(){
'use strict';
var h=document.documentElement,store={get:function(k){try{return localStorage.getItem(k);}catch(e){return null;}},set:function(k,v){try{v?localStorage.setItem(k,v):localStorage.removeItem(k);}catch(e){}}};
var DS=window.DS={on:{},store:store};

function toggle(id,cls,key,after){var b=document.getElementById(id);if(!b)return;
  var set=function(on){h.classList.toggle(cls,on);b.setAttribute('aria-pressed',String(on));store.set(key,on?'1':'');if(after)after(on);};
  set(store.get(key)==='1');b.addEventListener('click',function(){set(!h.classList.contains(cls));});}

// quiet: every picture stops and the decorations leave; it stays that way on every page until turned off
function still(on){var list=window.__anidoodle||[];list.forEach(function(c){try{on?c.pause():c.play();}catch(e){}});}
DS.still=still;
toggle('bigger','big','big');
toggle('quiet','quiet','quiet',function(on){still(on);});

function press(el,name){var root=el.closest('[data-art]')||document,b=root.querySelector('[data-anidoodle="'+name+'"]');if(b)b.click();}
DS.press=press;
var taps={};
function tap(el,x,y){if(!el)return;var id=el.id;taps[id]=(taps[id]||0)+1;if(DS.on[id])DS.on[id](el,x,y,taps[id]);}
document.addEventListener('pointerdown',function(e){if(e.target.tagName!=='CANVAS'||!e.isTrusted)return;var el=e.target.closest('ani-doodle');if(!el)return;var r=e.target.getBoundingClientRect();tap(el,(e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height);},true);
// the keyboard reaches every picture: Enter or Space taps its middle
document.addEventListener('keydown',function(e){if(e.target.tagName!=='CANVAS'||(e.key!=='Enter'&&e.key!==' '))return;e.preventDefault();var cv=e.target,r=cv.getBoundingClientRect(),o={bubbles:true,clientX:r.left+r.width/2,clientY:r.top+r.height/2,pointerType:'mouse'};cv.dispatchEvent(new PointerEvent('pointerdown',o));cv.dispatchEvent(new PointerEvent('pointerup',o));tap(cv.closest('ani-doodle'),.5,.5);});
if(window.customElements)customElements.whenDefined('ani-doodle').then(function(){setTimeout(function(){
  document.querySelectorAll('ani-doodle canvas').forEach(function(cv){cv.tabIndex=0;});
  if(h.classList.contains('quiet'))still(true);
},0);});
})();
