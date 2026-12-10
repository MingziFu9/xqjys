// DATA={title,sub,key,question,left,right,seats:[{who,color,short,long}],evid:[..],forum}
(function(){const D=window.DATA;document.title=D.title;const K='deb-'+D.key;
let st;try{st=JSON.parse(localStorage.getItem(K))}catch(e){}st=st||{pre:50,post:50,read:[],claim:'',evid:'',reason:'',q:''};const save=()=>{try{localStorage.setItem(K,JSON.stringify(st))}catch(e){}};
document.body.innerHTML=`<h1>${D.title}</h1><p class="sub">${D.sub||'先表态，再听各方发言、看证据，然后写出论证，最后再表态，并生成可以发到课程论坛的帖子。'}</p><div id="steps" style="display:flex;gap:4px;margin:8px 0"></div><div class="card" id="stage"></div><div class="row"><button id="prev">上一步</button><span style="flex:1"></span><button class="primary" id="next">下一步</button></div>`;
const names=['1 初始立场','2 各方发言','3 证据','4 写出论证','5 再次表态','6 生成帖子'];let k=0;
const desc=v=>v<=20?'强烈倾向“'+D.left+'”':v<50?'偏向“'+D.left+'”':v===50?'居中':v<80?'偏向“'+D.right+'”':'强烈倾向“'+D.right+'”';
const sl=(key,l)=>`<p>${l}</p><input type="range" min="0" max="100" step="10" value="${st[key]}" id="sl" style="width:100%"><div style="display:flex;justify-content:space-between;font-size:13px;color:#607d8b"><span>${D.left}</span><span>居中</span><span>${D.right}</span></div><p class="muted" id="slv"></p>`;
function render(){steps.innerHTML=names.map((n,i)=>`<div style="flex:1;text-align:center;padding:4px;border-radius:4px;font-size:13px;background:${i===k?'#558b2f;color:#fff':i<k?'#c5e1a5':'#eceff1'}">${n}</div>`).join('');let h='';
 if(k===0)h='<h3>先凭直觉表个态</h3>'+sl('pre',D.question);
 if(k===1)h='<h3>听各方发言</h3><p class="muted">点击每张卡片展开，全部读完才能进入下一步。</p>'+D.seats.map((s,i)=>`<div class="seat" data-i="${i}" style="border-left:5px solid ${s.color};padding:8px 12px;margin:8px 0;background:#fff;border-radius:4px;cursor:pointer"><b style="color:${s.color}">${s.who}</b>：${s.short}<div style="display:${st.read.includes(i)?'block':'none'};margin-top:6px">${s.long}</div></div>`).join('');
 if(k===2)h='<h3>看看证据</h3><ul>'+D.evid.map(e=>`<li>${e}</li>`).join('')+'</ul><p class="muted">注意区分“史实”和“评价”。</p>';
 if(k===3)h=`<h3>用“主张—证据—推理”写出你的论证</h3><p><b>主张</b>：我认为……</p><textarea id="claim">${st.claim}</textarea><p><b>证据</b>：我的依据是……</p><textarea id="evid">${st.evid}</textarea><p><b>推理</b>：这些证据能支持我的主张，是因为……</p><textarea id="reason">${st.reason}</textarea><p><b>我想问同学的一个问题</b>：</p><textarea id="q">${st.q}</textarea>`;
 if(k===4)h='<h3>再表一次态</h3>'+sl('post','读完发言、写完论证后，你现在的立场是？')+`<p>你一开始的立场：<b>${desc(st.pre)}</b>。</p>`;
 if(k===5){const m=st.post-st.pre;const post=`【${D.title}】\n我的立场：${desc(st.post)}（初始：${desc(st.pre)}${m?'，讨论后有变化':'，讨论后没有改变'}）\n主张：${st.claim||'（未填写）'}\n证据：${st.evid||'（未填写）'}\n推理：${st.reason||'（未填写）'}\n我想问大家：${st.q||'（未填写）'}`;
  h=`<h3>生成论坛帖子</h3><p>复制下面的文字，发到学习网课程论坛${D.forum?'的讨论主题“'+D.forum+'”':''}，并至少回复一位同学：指出对方最有力的一条证据，再提出一个追问。</p><pre id="post" style="white-space:pre-wrap;background:#263238;color:#eceff1;padding:10px;border-radius:6px;font-family:inherit">${post.replace(/</g,'&lt;')}</pre><button class="primary" id="copy">复制帖子</button> <button id="reset">清空重来</button>`}
 stage.innerHTML=h;const s=document.getElementById('sl');if(s){const key=k===0?'pre':'post',f=()=>{st[key]=+s.value;slv.textContent='当前：'+desc(st[key]);save()};s.oninput=f;f()}
 stage.querySelectorAll('.seat').forEach(d=>d.onclick=()=>{const i=+d.dataset.i;if(!st.read.includes(i))st.read.push(i);save();render()});
 ['claim','evid','reason','q'].forEach(id=>{const t=document.getElementById(id);if(t)t.oninput=()=>{st[id]=t.value;save();gate()}});
 const c=document.getElementById('copy');if(c)c.onclick=()=>{try{navigator.clipboard.writeText(post.textContent).then(()=>c.textContent='已复制',()=>c.textContent='请手动选中复制')}catch(e){c.textContent='请手动选中复制'}};
 const r=document.getElementById('reset');if(r)r.onclick=()=>{try{localStorage.removeItem(K)}catch(e){}location.reload()};
 prev.disabled=k===0;next.style.display=k===5?'none':'';gate()}
function gate(){next.disabled=(k===1&&st.read.length<D.seats.length)||(k===3&&!st.claim.trim())}
prev.onclick=()=>{k--;render()};next.onclick=()=>{k++;render()};render()})();
