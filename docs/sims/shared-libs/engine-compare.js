// DATA={title,sub,key,cols:[..],dims:[..],cells:{col:[..]},prompt}
(function(){const D=window.DATA;document.title=D.title;const LS={g(k){try{return localStorage.getItem(k)}catch(e){return null}},s(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
document.body.innerHTML=`<h1>${D.title}</h1><p class="sub">${D.sub||'选两项并排比较。打开“先猜后看”，先在心里回答，再点击揭开格子。'}</p><div class="row">A：<span id="pa"></span></div><div class="row">B：<span id="pb"></span></div><div class="row"><label><input type="checkbox" id="guess"> 先猜后看模式</label><span class="muted" id="rev"></span></div><div id="tbl"></div><div class="card"><b>我的一句话总结：</b>${D.prompt||'这两者最根本的不同在于……'}<textarea id="sum"></textarea><span class="muted">内容只保存在你自己的浏览器里。</span></div>
<style>table{border-collapse:collapse;width:100%;background:#fff;margin-top:10px}th,td{border:1px solid #dcedc8;padding:8px;vertical-align:top;text-align:left}th{background:#f1f8e9;width:110px}td.hide{color:transparent;background:repeating-linear-gradient(45deg,#f5f5f5,#f5f5f5 6px,#eee 6px,#eee 12px);cursor:pointer}</style>`;
let A=D.cols[0],B=D.cols[1],rev=new Set();
function pick(id,cur,set){const el=document.getElementById(id);el.innerHTML=D.cols.map(p=>`<button class="${p===cur?'on':''}" data-p="${p}">${p}</button>`).join('');el.querySelectorAll('button').forEach(b=>b.onclick=()=>{set(b.dataset.p);rev.clear();render()})}
function render(){pick('pa',A,v=>A=v);pick('pb',B,v=>B=v);const g=guess.checked;let h=`<table><tr><th>维度</th><th>${A}</th><th>${B}</th></tr>`;
 D.dims.forEach((d,i)=>{h+=`<tr><th>${d}</th>`;[A,B].forEach((p,j)=>{const id=i+'-'+j,hid=g&&!rev.has(id);h+=`<td class="${hid?'hide':''}" data-id="${id}">${hid?'点击揭开':D.cells[p][i]}</td>`});h+='</tr>'});
 tbl.innerHTML=h+'</table>'+(A===B?'<p class="bad">请选择两个不同的对象。</p>':'');
 document.querySelectorAll('td.hide').forEach(td=>td.onclick=()=>{rev.add(td.dataset.id);render()});
 document.getElementById('rev').textContent=g?`已揭开 ${rev.size} / ${D.dims.length*2} 格`:'';
 const k=(D.key||D.title)+'|'+A+'|'+B;sum.value=LS.g(k)||'';sum.oninput=()=>LS.s(k,sum.value)}
guess.onchange=()=>{rev.clear();render()};render()})();
