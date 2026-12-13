const box = document.querySelector('dialog');
const input = box.querySelector('input');
const hits = document.querySelector('#hits');
let posts;
function showMatches() {
  if (!posts) return;
  const q = input.value.trim().toLowerCase();
  hits.replaceChildren();
  for (const p of posts) {
    if (!(p.title + ' ' + p.text).toLowerCase().includes(q)) continue;
    const link = document.createElement('a');
    link.href = '/' + p.path;
    link.textContent = p.title;
    hits.append(link);
  }
  if (!hits.childElementCount) hits.textContent = '没有匹配的文章，换个关键词试试。';
}
document.querySelector('#search').onclick = async () => {
  box.showModal();
  input.select();
  if (!posts) {
    hits.textContent = '读取文章中…';
    try {
      const response = await fetch('/search.json');
      posts = await response.json();
    } catch {
      hits.textContent = '暂时无法搜索，请稍后重试。';
      return;
    }
  }
  showMatches();
};
input.oninput = showMatches;
box.onclick = e => { if (e.target === box) box.close(); };
