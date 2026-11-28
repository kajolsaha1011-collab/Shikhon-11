/* শিখন ভল্ট · পারফরম্যান্স স্তর
   ডিজাইন একই থাকে; শুধু কম-শক্তির ফোনে (যেমন Galaxy A50s) ভারী GPU ব্লার বন্ধ করে স্ক্রল মসৃণ রাখে।
   - দুর্বল ডিভাইস শুরুতেই ধরা পড়ে (RAM/কোর), অথবা স্ক্রল করার সময় ফ্রেম-ড্রপ মেপে নিজে থেকে "lite" হয়।
   - সিদ্ধান্ত মনে রাখা হয়, তাই পরের বার শুরু থেকেই মসৃণ।
   - জোর করতে চাইলে: localStorage 'shikhon-lite' = '1' (সবসময় lite) অথবা '0' (সবসময় পূর্ণ ডিজাইন)। */
(function(){
var d=document,root=d.documentElement;
function get(k){try{return localStorage.getItem(k)}catch(e){return null}}
function set(k,v){try{localStorage.setItem(k,v)}catch(e){}}

var force=get('shikhon-lite');          /* '1' | '0' | null */
var tier=get('shikhon-tier');           /* 'lite' | 'full' | null */
var mem=navigator.deviceMemory||8,cores=navigator.hardwareConcurrency||8;
var weak=mem<=4||cores<=4;

if(force==='1'||(force!=='0'&&(tier==='lite'||(!tier&&weak))))root.classList.add('lite');

/* স্ক্রল চলাকালীন ছোট্ট ক্লাস: অ্যানিমেশন থামিয়ে GPU হালকা রাখে */
var st=0,sc=false;
function scrollEnd(){sc=false;st=0;root.classList.remove('scrolling')}
/* স্ক্রল চলার সময় ফ্রেম-সময় মাপা (শুধু যদি এখনো সিদ্ধান্ত না হয়ে থাকে) */
var measuring=force===null&&!tier&&!root.classList.contains('lite'),
    dts=[],last=0,looping=false;
function loop(t){
  if(!sc||d.hidden){looping=false;last=0;return}
  if(last){var dt=t-last;if(dt<400)dts.push(dt)}
  last=t;
  if(dts.length>=90){decide();looping=false;return}
  requestAnimationFrame(loop)}
function decide(){
  measuring=false;
  var bad=0;for(var i=0;i<dts.length;i++)if(dts[i]>26)bad++;
  var ratio=bad/dts.length;
  if(ratio>.22){root.classList.add('lite');set('shikhon-tier','lite')}
  else set('shikhon-tier','full')}
window.addEventListener('scroll',function(){
  if(!sc){sc=true;root.classList.add('scrolling');
    if(measuring&&!looping){looping=true;last=0;requestAnimationFrame(loop)}}
  clearTimeout(st);st=setTimeout(scrollEnd,140)},{passive:true});
})();
