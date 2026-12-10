// DATA={title,sub,from,to,step,tracks:[{name,color}],events:[{k:trackIndex,y,t,d}],spans:[{k,from,to,label}],orderPool:[eventIdx..]}
(function(){const D=window.DATA;document.title=D.title;
document.body.innerHTML=`<h1>${D.title}</h1><p class="sub">${D.sub||'点击圆点查看事件详情，然后完成“排序挑战”。'}</p><div class="row"><button class="primary" id="ob">开始“排序挑战”</button></div><div id="tl" style="background:#fff;border:1px solid #dcedc8;border-radius:8px"></div><div class="card" id="detail">点击时间轴上的事件查看详情。</div><div class="card" id="obox" style="display:none"></div>`;
const W=1100,L=120,R=20,ROW=46,TOP=30,x=y=>L+(y-D.from)/(D.to-D.from)*(W-L-R);
function draw(){const H=TOP+D.tracks.length*ROW+30;let s=`<svg viewBox="0 0 ${W} ${H}" width="100%">`;
 for(let y=D.from;y<=D.to;y+=D.step)s+=`<line x1="${x(y)}" y1="${TOP-10}" x2="${x(y)}" y2="${H-24}" stroke="#eceff1"/><text x="${x(y)}" y="${H-8}" font-size="12" text-anchor="middle" fill="#90a4ae">${y<0?'前'+(-y):y}</text>`;
 D.tracks.forEach((p,i)=>{const cy=TOP+i*ROW+16;s+=`<text x="${L-8}" y="${cy+5}" text-anchor="end" font-size="14" fill="${p.color}" font-weight="bold">${p.name}</text><line x1="${L}" y1="${cy}" x2="${W-R}" y2="${cy}" stroke="${p.color}" opacity=".15" stroke-width="3"/>`;
  (D.spans||[]).forEach(sp=>{if(sp.k===i)s+=`<rect x="${x(sp.from)}" y="${cy-7}" width="${x(sp.to)-x(sp.from)}" height="14" rx="7" fill="${p.color}" opacity=".25"/><text x="${x(sp.from)+4}" y="${cy-11}" font-size="11" fill="#78909c">${sp.label||''}</text>`});
  D.events.forEach((e,j)=>{if(e.k===i)s+=`<g class="ev" data-e="${j}" style="cursor:pointer"><circle cx="${x(e.y)}" cy="${cy}" r="7" fill="${p.color}"/></g>`})});
 tl.innerHTML=s+'</svg>';document.querySelectorAll('.ev').forEach(g=>g.onclick=()=>{const e=D.events[+g.dataset.e],p=D.tracks[e.k];detail.innerHTML=`<span class="tag" style="background:${p.color}">${p.name}</span> <b>${e.y<0?'公元前'+(-e.y)+'年':e.y+'年'} · ${e.t}</b><br>${e.d}`})}
let o;ob.onclick=()=>{const pool=(D.orderPool||D.events.map((_,i)=>i)).map(i=>D.events[i]);o={items:pool.sort(()=>Math.random()-.5).slice(0,5),c:[]};ro()};
function ro(){obox.style.display='block';let h='<b>排序挑战：</b>按时间从早到晚依次点击。<div class="row" style="margin-top:6px">'+o.items.map((e,i)=>`<button ${o.c.includes(i)?'disabled class="on"':''} data-i="${i}">${e.t}</button>`).join('')+'</div><ol>'+o.c.map(i=>`<li>${o.items[i].t}</li>`).join('')+'</ol>';
 if(o.c.length===o.items.length){const ys=o.c.map(i=>o.items[i].y),ok=ys.every((y,i)=>!i||y>=ys[i-1]);h+=ok?'<p class="ok">全部正确！</p>':'<p class="bad">顺序有误，正确顺序：</p><ol>'+o.items.slice().sort((a,b)=>a.y-b.y).map(e=>`<li>${e.y<0?'前'+(-e.y):e.y} ${e.t}</li>`).join('')+'</ol>';h+='<button class="primary" id="ag">再来一轮</button>'}
 obox.innerHTML=h;obox.querySelectorAll('button[data-i]').forEach(b=>b.onclick=()=>{o.c.push(+b.dataset.i);ro()});const a=document.getElementById('ag');if(a)a.onclick=()=>ob.click()}
draw()})();
