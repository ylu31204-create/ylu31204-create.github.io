const { stripHTML } = require('hexo-util');
hexo.extend.generator.register('local-search', locals => ({
  path: 'search.json',
  data: JSON.stringify(locals.posts.sort('date', -1).map(post => ({
    title: post.title,
    path: post.path,
    text: post.tags.map(t=>t.name).join(' ') + ' ' + post.categories.map(c => c.name).join(' ') + ' ' + (post.description || '') + ' ' + stripHTML(post.content)
  })))
}));
const {createHash}=require('node:crypto');
hexo.extend.helper.register('threadKey', post=>createHash('sha256').update(post.path).digest('hex').slice(0,16));
hexo.extend.helper.register('wordCount', post=>(stripHTML(post.content||'').match(/[\u3400-\u9fff]|[a-zA-Z0-9]+/g)||[]).length);
hexo.extend.helper.register('tone', name=>Array.from(name).reduce((v,c)=>v+c.codePointAt(0),0)%6);
hexo.extend.generator.register('articles-info', locals=>({
  path:'articles.json',data:JSON.stringify(locals.posts.sort('date',-1).map(p=>({path:p.path,title:p.title,
  key:createHash('sha256').update(p.path).digest('hex').slice(0,16)})))
}));
