const fs=require('node:fs');
const repo='ylu31204-create/ylu31204-create.github.io';
const host='ylu31204-create.github.io';
const articles=JSON.parse(fs.readFileSync('public/articles.json','utf8'));
const config=fs.readFileSync('public/index.html','utf8');
async function gh(path,body){
 const res=await fetch('https://api.github.com/repos/'+repo+path,{
   method:body?'POST':'GET',headers:{Authorization:'Bearer '+process.env.GH_TOKEN,Accept:'application/vnd.github+json'},
   body:body?JSON.stringify(body):undefined,signal:AbortSignal.timeout(18000)});
 if(!res.ok)throw Error('GitHub '+res.status);
 return res.json();
}
async function main(){
 if(process.env.GITHUB_REPOSITORY!==repo)throw Error('Unexpected target');
 if(config.includes('data-comments="true"')){
   const issues=[];
   for(let n=1;;n++){
     const rows=await gh('/issues?state=all&per_page=100&page='+n);
     issues.push(...rows);
     if(rows.length<100)break;
   }
   for(const post of articles){
     const marker='<!-- post:'+post.key+' -->';
     let issue=issues.find(i=>!i.pull_request&&i.user.login==='github-actions[bot]'&&i.body?.includes(marker));
     if(!issue){
       issue=await gh('/issues',{title:'文章讨论 · '+post.title.replaceAll('@','＠').slice(0,130),
         body:marker+'\n\n[阅读原文](https://'+host+'/'+encodeURI(post.path)+')\n\n欢迎在下方评论。喜欢这篇文章，可以给本条内容添加 ❤️ 或 👍 表情。'});
     }
     post.issue=issue.number;
     post.likes=issue.reactions.heart+issue.reactions['+1'];
     post.comments=issue.comments;
   }
 }
 if(config.includes('data-counter="true"')){
   const queue=[...articles];
   async function readStats(){
     while(queue.length){
       const p=queue.shift();
       try{
         const r=await fetch('https://hits.sh/api/urns/'+host+'/'+encodeURI(p.path.replace(/\/$/,'')),{signal:AbortSignal.timeout(4500)});
         if(r.ok)p.views=(await r.json()).total;
         else if(r.status===404)p.views=0;
       }catch{console.log('统计暂不可用',p.key)}
     }
   }
   await Promise.all(Array.from({length:4},readStats));
 }
 fs.writeFileSync('public/articles.json',JSON.stringify(articles));
}
main().catch(e=>{console.error(e.message);process.exitCode=1});
