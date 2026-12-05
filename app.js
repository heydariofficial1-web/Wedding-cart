var env=document.getElementById('envelope');
var screen=document.getElementById('envelopeScreen');
var main=document.getElementById('main');
var opened=false;
function openEnvelope(){
  if(opened) return; opened=true;
  env.classList.add('open');
  setTimeout(function(){
    screen.classList.add('hide');
    main.classList.remove('hidden');
    window.scrollTo(0,0);
  },1600);
}
document.getElementById('openBtn').addEventListener('click',function(e){e.stopPropagation();openEnvelope();});
document.getElementById('sealBtn').addEventListener('click',function(e){e.stopPropagation();openEnvelope();});
env.addEventListener('click',openEnvelope);
// countdown
(function(){
  var el=document.getElementById('countdown');
  var target=new Date('2026-12-18T19:00:00+03:30');
  function fa(n){try{return n.toLocaleString('fa-IR');}catch(e){return n;}}
  function tick(){
    if(!el) return;
    var d=target-new Date();
    if(d<0){el.textContent='🎉 امشب منتظر دیدارتان هستیم — ساعت ۱۹';return;}
    var days=Math.floor(d/86400000);
    var h=Math.floor(d%86400000/3600000);
    var m=Math.floor(d%3600000/60000);
    el.textContent='⏳ '+fa(days)+' روز و '+fa(h)+' ساعت و '+fa(m)+' دقیقه تا جشن مانده';
  }
  tick(); setInterval(tick,30000);
})();
// lightbox
var lb=document.getElementById('lightbox');
function openZoom(){lb.classList.remove('hidden');document.body.style.overflow='hidden';}
function closeZoom(){lb.classList.add('hidden');document.body.style.overflow='';}
document.getElementById('zoomFab').addEventListener('click',function(e){e.stopPropagation();openZoom();});
document.getElementById('fullBtn').addEventListener('click',openZoom);
document.getElementById('cardHolder').addEventListener('click',openZoom);
document.getElementById('lbClose').addEventListener('click',closeZoom);
lb.addEventListener('click',function(e){if(e.target.classList.contains('lb-back')||e.target.classList.contains('lb-scroll'))closeZoom();});
// share
document.getElementById('shareBtn').addEventListener('click',function(){
  var url=location.href;
  if(navigator.share){navigator.share({title:'کارت عروسی محمد و مهسا',text:'دعوت به جشن عروسی — جمعه ۲۷ آذر',url:url}).catch(function(){});}
  else if(navigator.clipboard){navigator.clipboard.writeText(url);alert('لینک دعوت کپی شد ✅');}
  else{prompt('لینک دعوت را کپی کنید:',url);}
});
