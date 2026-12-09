/* Prices on the works pages: a "See price" button under each work reveals that work's price. */
(function(){
  var P={"I":"$10,000","II":"Sold","III":"$6,000","IV":"$4,000","V":"$6,000","VI":"On request","VII":"$20,000","VIII":"On request","IX":"$1,500","X":"$3,300","XI":"$5,000","XII":"$4,500","XIII":"$2,400","XIV":"$1,200","XV":"$10,000","XVI":"$5,000"};
  var open={};
  var mono="font-family:'Space Mono',monospace;font-size:clamp(11px,1.5vh,13px);letter-spacing:0.12em;text-transform:uppercase;";
  function render(){
    document.querySelectorAll('[data-price-slot]').forEach(function(el){
      var v=el.getAttribute('data-price-slot');
      if(!open[el.getAttribute('data-price-key')]){el.innerHTML='<button type="button" data-see-price style="'+mono+'background:none;border:1px solid #6d675c;color:#e9e3d6;padding:7px 12px;cursor:pointer;">See price</button>';return;}
      if(v==='Sold'){el.innerHTML='<span style="'+mono+'color:#e9e3d6;"><span style="display:inline-block;width:8px;height:8px;border-radius:50%;background:#c0392b;margin-right:8px;vertical-align:1px;"></span>Sold</span>';return;}
      var inq=v==='On request';
      el.innerHTML='<span style="'+mono+'color:#f0eadd;letter-spacing:0.08em;">'+v+'</span>'+(inq?' <a href="mailto:gallery@ccjasper.nyc?subject=Price%20inquiry%20%E2%80%94%20Death%20Is%20a%20Door" style="'+mono+'color:#7fa39b;margin-left:10px;text-decoration:none;">Inquire&nbsp;→</a>':' <span style="'+mono+'color:#8f887c;margin-left:10px;letter-spacing:0.06em;text-transform:none;">plus tax</span> <a href="mailto:gallery@ccjasper.nyc?subject=Inquiry%20%E2%80%94%20Death%20Is%20a%20Door" style="'+mono+'color:#7fa39b;margin-left:10px;text-decoration:none;">Inquire&nbsp;→</a>');
    });
  }
  function init(){
    document.querySelectorAll('article').forEach(function(a){
      var num=[].find.call(a.querySelectorAll('div'),function(d){return d.children.length===0&&/^[IVX]+$/.test(d.textContent.trim());});if(!num)return;
      var k=num.textContent.trim();if(!P[k]||a.querySelector('[data-price-slot]'))return;
      var h=a.querySelector('h3');if(!h)return;var med=h.nextElementSibling;if(!med)return;
      var slot=document.createElement('div');slot.setAttribute('data-price-slot',P[k]);slot.setAttribute('data-price-key',k);slot.style.marginTop='clamp(10px,1.8vh,16px)';
      med.parentNode.insertBefore(slot,med.nextSibling);
    });
    render();
  }
  var bound=false;
  function boot(){ init(); if(bound)return; bound=true;
    var t;new MutationObserver(function(){clearTimeout(t);t=setTimeout(function(){var need=[].some.call(document.querySelectorAll('article'),function(a){return a.querySelector('h3')&&!a.querySelector('[data-price-slot]');});if(need)init();},120);}).observe(document.documentElement,{childList:true,subtree:true});
    document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-see-price]');if(!b)return;e.preventDefault();e.stopPropagation();var sl=b.closest('[data-price-slot]');if(sl)open[sl.getAttribute('data-price-key')]=true;render();},true);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();
