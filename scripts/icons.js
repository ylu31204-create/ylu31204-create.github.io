const {icons}=require('lucide');
function element([tag,attrs,children=[]]){
  return '<'+tag+' '+Object.entries(attrs).map(([k,v])=>k+'="'+v+'"').join(' ')+'>'+children.map(element).join('')+'</'+tag+'>';
}
hexo.extend.helper.register('glyph',name=>element(icons[name]).replace('<svg ','<svg aria-hidden="true" class="ic" '));
