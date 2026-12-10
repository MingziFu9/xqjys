// DATA={title,sub,items:[[text,cat(0史实1评价2有争议),explain],..]}
(function(){const D=window.DATA,C=['史实','评价','有争议或需要限定'];document.title=D.title;
document.body.innerHTML=`<h1>${D.title}</h1><p class="sub">${D.sub||'分清三类话：<b>史实</b>（可查证）、<b>评价</b>（后人的判断）、<b>有争议或需要限定</b>（学界看法不一，或原话说得太满）。'}</p><div class="row"><span id="prog"></span><span style="flex:1"></span><b id="score"></b></div><div class="card" id="q"></div>`;
let order,i,right,miss;
function start(){order=D.items.map((_,k)=>k).sort(()=>Math.random()-.5);i=0;right=0;miss=[0,0,0];show()}
function show(){if(i>=order.length)return end();const s=D.items[order[i]];prog.textContent=`第 ${i+1} / ${order.length} 句`;score.textContent='答对 '+right;
 q.innerHTML=`<div style="font-size:17px;background:#fffde7;border-left:5px solid #fbc02d;padding:10px 14px;border-radius:4px">${s[0]}</div><div class="opts row" style="margin-top:10px">${C.map((c,j)=>`<button data-j="${j}">${c}</button>`).join('')}</div><div id="fb"></div>`;
 document.querySelectorAll('.opts button').forEach(b=>b.onclick=()=>{const ok=+b.dataset.j===s[1];ok?right++:miss[s[1]]++;
  document.querySelectorAll('.opts button').forEach(x=>{x.disabled=true;if(+x.dataset.j===s[1])x.classList.add('on')});
  fb.innerHTML=`<p class="${ok?'ok':'bad'}">${ok?'判断正确。':'这句话属于：'+C[s[1]]+'。'}</p><p>${s[2]}</p><button class="primary" id="nx">${i+1<order.length?'下一句':'查看结果'}</button>`;score.textContent='答对 '+right;nx.onclick=()=>{i++;show()}})}
function end(){const w=miss.indexOf(Math.max(...miss));q.innerHTML=`<h2 style="margin:0">答对 ${right} / ${order.length}</h2><p>${Math.max(...miss)>0?`你最容易看漏的是“<b>${C[w]}</b>”这一类。`:'全部正确！'}</p><p><b>写作时的三条规矩：</b>史实要能说出依据；评价要写明“谁认为”；“第一”“最”“导致”这类词下笔前先想想要不要限定。</p><button class="primary" id="ag">再做一遍</button>`;prog.textContent='';score.textContent='';ag.onclick=start}
start()})();
