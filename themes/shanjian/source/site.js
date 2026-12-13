const $=q=>document.querySelector(q);
const $$=q=>[...document.querySelectorAll(q)];
$('#mode').onclick=()=>{
  const mode=document.documentElement.dataset.mode==='dark'?'light':'dark';
  document.documentElement.dataset.mode=mode;
  try{localStorage.mode=mode}catch{}
};
$('#menu').onclick=()=>$('#menu').setAttribute('aria-expanded',$('#nav').classList.toggle('open'));
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'){$('#nav').classList.remove('open');$('#menu').setAttribute('aria-expanded','false')}
 if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();$('#search').click()}
});
for(const node of $$('.prose .highlight,.prose>pre')){
 const btn=document.createElement('button');btn.className='copy';btn.textContent='复制';
 const code=(node.querySelector('td.code pre')||node).innerText;
 btn.onclick=async()=>{try{await navigator.clipboard.writeText(code);btn.textContent='已复制'}catch{btn.textContent='请选择复制'}
 setTimeout(()=>btn.textContent='复制',1600)};
 node.append(btn);
}
const progress=$('#progress');
progress.onclick=()=>window.scrollTo({top:0,behavior:'smooth'});
const tocLinks=$$('.sticky .toc a');
function scrollState(){
 progress.hidden=scrollY<90;
 progress.textContent=Math.min(100,Math.round(100*scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)))+'%';
 let active=tocLinks[0];
 for(const a of tocLinks)if(document.getElementById(decodeURIComponent(a.hash.slice(1)))?.getBoundingClientRect().top<140)active=a;
 for(const a of tocLinks)a.classList.toggle('here',active===a);
}
addEventListener('scroll',scrollState,{passive:true});scrollState();
for(const btn of $$('[data-rank]'))btn.onclick=()=>{
 for(const b of $$('[data-rank]'))b.classList.toggle('active',btn===b);
 for(const ol of $$('.ranking ol'))ol.hidden=ol.id!==btn.dataset.rank;
};
const repo='ylu31204-create/ylu31204-create.github.io';
const api='https://api.github.com/repos/'+repo+'/issues';
async function json(url){
 const res=await fetch(url,{signal:AbortSignal.timeout(6500),referrerPolicy:'no-referrer'});
 if(!res.ok)throw Error(String(res.status));return res.json();
}
function rank(posts){
 for(const p of posts){
  const heart=$('.engage[data-key="'+p.key+'"] b');
  const views=$('[data-views="'+p.key+'"]');
  if(heart&&p.issue)heart.textContent=p.likes;
  if(views&&Number.isFinite(p.views)){views.hidden=false;views.title='上次发布时的阅读次数';views.querySelector('b').textContent=p.views}
 }
 if(!$('#featured'))return;
 for(const key of ['likes','featured']){
   const ol=$('#'+key);
   const metric=key==='likes'?'likes':'views';
   const rows=posts.filter(p=>Number.isFinite(p[metric])&&p[metric]>0).sort((a,b)=>b[metric]-a[metric]).slice(0,8);
   if(!rows.length){
     if(key==='likes')ol.textContent='暂无点赞';
     if(key==='featured')$('[data-rank="featured"]').textContent='精选文章';
     continue;
   }
   if(key==='featured'){
     $('[data-rank="featured"]').textContent='热门文章';
     ol.title='按上次发布时的阅读次数排列';
   }
   ol.replaceChildren();
   for(const p of rows){
     const li=document.createElement('li'),link=document.createElement('a'),num=document.createElement('small');
     link.href='/'+p.path;link.title=link.textContent=p.title;num.textContent=p[metric];
     li.append(link,num);ol.append(li);
   }
 }
}
async function interactive(){
 if(!$('.ranking'))return;
 const posts=await json('/articles.json');rank(posts);
 const discussion=$('#discussion');
 const here=posts.find(p=>p.key===discussion?.dataset.key);
 if(here?.issue){
   const link=discussion.querySelector('a');
   link.href='https://github.com/'+repo+'/issues/'+here.issue;
   link.textContent='在 GitHub 评论或点赞 ↗';
   json(api+'/'+here.issue+'/comments?per_page=50').then(rows=>{
     for(const comment of rows){
       const p=document.createElement('p'),b=document.createElement('b');
       b.textContent=comment.user.login+' · '+comment.created_at.slice(0,10);
       p.append(b,'\n'+comment.body);$('#comments').append(p);
     }
   }).catch(()=>$('#comments').textContent='请在 GitHub 查看评论。');
 }
 if(document.body.dataset.comments==='true'){
   json(api+'?state=all&per_page=100&sort=updated').then(rows=>{
     for(const p of posts){
       const row=rows.find(i=>i.number===p.issue);
       if(row)p.likes=row.reactions.heart+row.reactions['+1'];
     }
     rank(posts);
   }).catch(()=>{});
 }
}
interactive().catch(()=>{});
