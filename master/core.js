/* shared by the customer page and the master app */
var DIG='۰۱۲۳۴۵۶۷۸۹',CAT=[['all','سب'],['plant','پودے'],['hand','ہاتھ کا کام'],['food','بیکنگ'],['home','سجاوٹ'],['other','دوسری چیزیں']],ST=['نیا','تصدیق شدہ','تیار','روانہ','مل گیا','منسوخ'],PAY=['ڈیلیوری پر نقد','جاز کیش / ایزی پیسہ'];
var BACK='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg>',PIC={},view=null,T=0;
function $(s){return document.querySelector(s)}
function ur(n){return String(n).replace(/\d/g,function(d){return DIG[+d]})}
function rs(n){return ur(String(Math.round(n)).replace(/\B(?=(\d{3})+$)/g,','))+' روپے'}
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function lat(s){return String(s).replace(/[۰-۹]/g,function(d){return DIG.indexOf(d)}).replace(/[٠-٩]/g,function(d){return '٠١٢٣٤٥٦٧٨٩'.indexOf(d)})}
function num(s){return +lat(s).replace(/[^\d.]/g,'')||0}
function get(k,d){try{var v=localStorage.getItem('duk.'+k);return v===null?d:JSON.parse(v)}catch(e){return d}}
function put(k,v){try{localStorage.setItem('duk.'+k,JSON.stringify(v))}catch(e){/* storage off or full */}}
function rid(n){var a=new Uint8Array(n),o='';crypto.getRandomValues(a);for(var i=0;i<n;i++)o+='abcdefghijklmnopqrstuvwxyz234567'[a[i]&31];return o}
function wa(n){n=lat(n).replace(/\D/g,'');return n[0]==='0'&&n[1]!=='0'?'92'+n.slice(1):n.replace(/^00/,'')}
function toast(m){var t=$('#toast');t.textContent=m;t.hidden=false;clearTimeout(T);T=setTimeout(function(){t.hidden=true},3200)}
function api(o){if(!window.DUKAN_API)return Promise.reject(new Error('دکان جلد کھل رہی ہے، تھوڑے دن بعد دوبارہ دیکھیں'));var c=new AbortController(),t=setTimeout(function(){c.abort()},40000);return fetch(window.DUKAN_API,{method:'POST',body:JSON.stringify(o),signal:c.signal}).then(function(r){return r.json()}).then(function(r){clearTimeout(t);if(!r.ok){var e=new Error(r.err);e.auth=r.auth;e.say=1;throw e}return r},function(){clearTimeout(t);throw new Error('انٹرنیٹ نہیں مل رہا، دوبارہ کوشش کریں')})}
function face(x,c){var p=PIC[x.id];return '<div class="ph has'+(c?' '+c:'')+'" data-face="'+x.id+'">'+(p?'<img class="on" alt="" src="'+p.d+'">':'<span class="nopic">🛍</span>')+'</div>'}
/* pictures come after the list, six at a time, and stay on the phone until they change */
function pics(items,ask){var w=items.filter(function(x){if(!x.v)return false;var p=PIC[x.id]||get('p.'+x.id,null);if(p&&p.v===x.v){PIC[x.id]=p;return false}return true}).map(function(x){return x.id});faces();
 (function go(){if(!w.length)return;api(ask(w.splice(0,6))).then(function(r){Object.keys(r.pics).forEach(function(k){PIC[k]=r.pics[k];put('p.'+k,r.pics[k])});faces();go()},function(){/* the bag stays */})})()}
function faces(){[].forEach.call(document.querySelectorAll('[data-face]'),function(d){var p=PIC[d.dataset.face],i=d.querySelector('img');if(p&&(!i||i.getAttribute('src')!==p.d))d.innerHTML='<img class="on" alt="" src="'+p.d+'">'})}
function tot(o){return o.it.reduce(function(a,i){return a+i.p*i.q},0)+o.del}
function items(o){return o.it.map(function(i){return esc(i.n)+' × '+ur(i.q)}).join('، ')}
function trk(o){return o.s===5?'':'<div class="trk">'+ST.slice(0,5).map(function(s,i){return '<i class="'+(i<=o.s?'on':'')+'">'+s+'</i>'}).join('')+'</div>'}
function when(t){var d=new Date(t);return ur(d.getDate()+'/'+(d.getMonth()+1))}
/* pages over the list; the phone's back button closes them */
function page(h,b,fn){var p=$('#pg'),was=!p.hidden;p.innerHTML='<div class="ptop"><button data-back aria-label="واپس">'+BACK+'</button><h2>'+h+'</h2></div>'+b;p.hidden=false;p.scrollTop=0;view=fn||null;if(!was)history.pushState({p:1},'');faces()}
function close(){if(!$('#pg').hidden)history.back()}
window.addEventListener('popstate',function(){$('#pg').hidden=true;view=null;if(window.shut)shut()});
function busy(b,on){if(!b)return;b.disabled=on;if(on){b.dataset.t=b.innerHTML;b.textContent='ٹھہریں…'}else if(b.dataset.t)b.innerHTML=b.dataset.t}
