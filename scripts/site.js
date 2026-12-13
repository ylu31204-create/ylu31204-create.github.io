const { stripHTML } = require('hexo-util');
hexo.extend.generator.register('local-search', locals => ({
  path: 'search.json',
  data: JSON.stringify(locals.posts.sort('date', -1).map(post => ({
    title: post.title,
    path: post.path,
    text: post.categories.map(c => c.name).join(' ') + ' ' + (post.description || '') + ' ' + stripHTML(post.content)
  })))
}));
