// DATA={title,sub,cats:[..],items:[[text,catIndex,explain,hint],..],n,tip}
(function(){const D=window.DATA;document.title=D.title;
document.body.innerHTML=`<h1>${D.title}</h1><p class="sub">${D.sub}</p><div class="row"><span id="prog"></span><span style="flex:1"></span><b id="score"></b></div><div class="card" id="q"></div>`;
let set,i,score,hint,done,log;
function start(){set=D.items.slice().sort(()=>Math.random()-.5).slice(0,D.n||8);i=0;score=0;log=[];show()}
function show(){hint=false;done=false;const q=set[i];
 prog.textContent=`第 ${i+1} / ${set.length} 题`;document.getElementById('score').textContent='得分 '+score;
 document.getElementById('q').innerHTML=`<div style="font-size:17px;background:#fffde7;border-left:5px solid #fbc02d;padding:10px 14px;border-radius:4px">${q[0]}</div><div class="opts row" style="margin-top:10px">${D.cats.map((c,j)=>`<button data-j="${j}">${c}</button>`).join('')}</div>${q[3]?'<div style="margin-top:6px"><button id="hb">💡 看提示（得分减半）</button></div>':''}<div id="fb"></div>`;
 document.querySelectorAll('.opts button').forEach(b=>b.onclick=()=>ans(+b.dataset.j));
 const hb=document.getElementById('hb');if(hb)hb.onclick=()=>{if(done)return;hint=true;fb.innerHTML=`<p class="muted">提示：${q[3]}</p>`}}
function ans(j){if(done)return;done=true;const q=set[i],ok=j===q[1];if(ok)score+=hint?5:10;log.push([q[1],ok]);
 document.querySelectorAll('.opts button').forEach(b=>{b.disabled=true;if(+b.dataset.j===q[1])b.classList.add('on')});
 fb.innerHTML=`<p class="${ok?'ok':'bad'}">${ok?'答对了！':'正确答案：'+D.cats[q[1]]}</p><p>${q[2]}</p><button class="primary" id="nx">${i+1<set.length?'下一题':'查看结果'}</button>`;
 document.getElementById('score').textContent='得分 '+score;nx.onclick=()=>{i++;i<set.length?show():end()}}
function end(){const pct=Math.round(score/(set.length*10)*100);const by={};log.forEach(([c,ok])=>{by[c]=by[c]||[0,0];by[c][1]++;if(ok)by[c][0]++});
 document.getElementById('q').innerHTML=`<h2 style="margin:0">得分 ${score}（${pct}%）</h2><p>${pct>=90?'掌握得很好。':pct>=70?'不错，大部分都分清了。':'建议回到正文再看一遍，然后重做。'}</p><p><b>分类统计：</b>${Object.entries(by).map(([k,v])=>`${D.cats[k]} ${v[0]}/${v[1]}`).join('；')}</p>${D.tip?`<p class="muted">${D.tip}</p>`:''}<button class="primary" id="ag">再来一轮</button>`;ag.onclick=start}
start()})();
